var hp=Object.defineProperty;var up=(n,e)=>{for(var t in e)hp(n,t,{get:e[t],enumerable:!0})};var vu=0,yc=1,yu=2;var Qr=1,_u=2,lr=3,Xi=0,yn=1,tn=2,zt=0,cr=1,_c=2,Mc=3,bc=4,$i=5;var Qn=100,Mu=101,bu=102,wu=103,Lo=104,Su=200,ei=201,Eu=202,Tu=203,wc=204,Sc=205,Au=206,Ru=207,Cu=208,Iu=209,Pu=210,Lu=211,Du=212,Fu=213,Nu=214,no=0,io=1,so=2,js=3,ro=4,ao=5,oo=6,lo=7,Ec=0,Uu=1,Ou=2,In=0,Tc=1,Ac=2,Rc=3,Cc=4,Ic=5,Pc=6,Lc=7;var Dc=300,Yi=301,_s=302,Do=303,Fo=304,ea=306,co=1e3,oi=1001,ho=1002,en=1003,ku=1004;var ta=1005;var At=1006,No=1007;var on=1008;var Pn=1009,Fc=1010,Nc=1011,hr=1012,Uo=1013,Ln=1014,Dn=1015,_t=1016,Oo=1017,ko=1018,ur=1020,Uc=35902,Oc=35899,kc=1021,Bc=1022,Yt=1023,li=1026,Zi=1027,na=1028,Bo=1029,fi=1030,zo=1031;var Ho=1033,ia=33776,sa=33777,ra=33778,aa=33779,Vo=35840,Go=35841,Wo=35842,qo=35843,Xo=36196,$o=37492,Yo=37496,Zo=37488,Jo=37489,oa=37490,Ko=37491,jo=37808,Qo=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,la=36285,xl=36286;var Or=2300,uo=2301,eo=2302,fc=2303,dc=2400,pc=2401,mc=2402;var Bu=3200;var zc=0,zu=1,ti="",Tn="srgb",kr="srgb-linear",Br="linear",Tt="srgb";var to=7680;var Hu=519,Vu=512,Gu=513,Wu=514,vl=515,qu=516,Xu=517,yl=518,$u=519,Yu=35044;var Hc="300 es",jn=2e3,zr=2001;function fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zu(){let n=Hr("canvas");return n.style.display="block",n}var Jh={},Qs=null;function Vc(...n){let e="THREE."+n.shift();Qs?Qs("log",e,...n):console.log(e,...n)}function Ju(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ze(...n){n=Ju(n);let e="THREE."+n.shift();if(Qs)Qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Ju(n);let e="THREE."+n.shift();if(Qs)Qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vs(...n){let e=n.join(" ");e in Jh||(Jh[e]=!0,Ze(...n))}function Ku(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ju={[no]:io,[so]:oo,[ro]:lo,[js]:ao,[io]:no,[oo]:so,[lo]:ro,[ao]:js},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,Nr=Math.PI/180,er=180/Math.PI;function fr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function Gc(n,e){return(n%e+e)%e}function pp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mp(n,e,t){return n!==e?(t-n)/(e-n):0}function Ur(n,e,t){return(1-t)*n+t*e}function gp(n,e,t,i){return Ur(n,e,1-Math.exp(-t*i))}function xp(n,e=1){return e-Math.abs(Gc(n,e*2)-e)}function vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _p(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mp(n,e){return n+Math.random()*(e-n)}function bp(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&(Kh=n);let e=Kh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(n){return n*Nr}function Ep(n){return n*er}function Tp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),w=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*w,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*w,o*l);break;case"ZYZ":n.set(c*w,c*p,o*f,o*l);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Wc={DEG2RAD:Nr,RAD2DEG:er,generateUUID:fr,clamp:ct,euclideanModulo:Gc,mapLinear:pp,inverseLerp:mp,lerp:Ur,damp:gp,pingpong:xp,smoothstep:vp,smootherstep:yp,randInt:_p,randFloat:Mp,randFloatSpread:bp,seededRandom:wp,degToRad:Sp,radToDeg:Ep,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Cp,normalize:xn,denormalize:Js},Zc=class Zc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zc.prototype.isVector2=!0;var $e=Zc,Rn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],w=r[a+2],P=r[a+3];if(d!==P||c!==u||l!==p||f!==w){let y=c*u+l*p+f*w+d*P;y<0&&(u=-u,p=-p,w=-w,P=-P,y=-y);let h=1-o;if(y<.9995){let M=Math.acos(y),C=Math.sin(M);h=Math.sin(h*M)/C,o=Math.sin(o*M)/C,c=c*h+u*o,l=l*h+p*o,f=f*h+w*o,d=d*h+P*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+w*o,d=d*h+P*o;let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],w=r[a+3];return e[t]=o*w+f*d+c*p-l*u,e[t+1]=c*w+f*u+l*d-o*p,e[t+2]=l*w+f*p+o*u-c*d,e[t+3]=f*w-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),w=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d-u*p*w;break;case"YXZ":this._x=u*f*d+l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d+u*p*w;break;case"ZXY":this._x=u*f*d-l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d-u*p*w;break;case"ZYX":this._x=u*f*d-l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d+u*p*w;break;case"YZX":this._x=u*f*d+l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d-u*p*w;break;case"XZY":this._x=u*f*d-l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d+u*p*w;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jc=class Jc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jc.prototype.isVector3=!0;var j=Jc,Xl=new j,jh=new Rn,Kc=class Kc{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],w=i[8],P=s[0],y=s[3],h=s[6],M=s[1],C=s[4],S=s[7],R=s[2],A=s[5],D=s[8];return r[0]=a*P+o*M+c*R,r[3]=a*y+o*C+c*A,r[6]=a*h+o*S+c*D,r[1]=l*P+f*M+d*R,r[4]=l*y+f*C+d*A,r[7]=l*h+f*S+d*D,r[2]=u*P+p*M+w*R,r[5]=u*y+p*C+w*A,r[8]=u*h+p*S+w*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,w=t*d+i*u+s*p;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=d*P,e[1]=(s*l-f*i)*P,e[2]=(o*i-s*a)*P,e[3]=u*P,e[4]=(f*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=p*P,e[7]=(i*c-l*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;var je=Kc,$l=new je,Qh=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:e,whitePoint:i,transfer:Br,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:Qh,fromXYZ:eu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),n}var ut=Ip();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Os,fo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=Hr("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Lp=0,Zl=new j,vn=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=At,a=on,o=Yt,c=Pn,l=n.DEFAULT_ANISOTROPY,f=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=fr(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case co:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case co:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Dc;vn.DEFAULT_ANISOTROPY=1;var jc=class jc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],w=c[9],P=c[2],y=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-P)<.01&&Math.abs(w-y)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+P)<.1&&Math.abs(w+y)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,S=(p+1)/2,R=(h+1)/2,A=(f+u)/4,D=(d+P)/4,_=(w+y)/4;return C>S&&C>R?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=D/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=_/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=D/r,s=_/r),this.set(i,s,r,t),this}let M=Math.sqrt((y-w)*(y-w)+(d-P)*(d-P)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(y-w)/M,this.y=(d-P)/M,this.z=(u-f)/M,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jc.prototype.isVector4=!0;var ft=jc,po=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new vn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends po{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vr=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mo=class extends vn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Po=class Po{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=w,h[11]=P,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Po().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ks.setFromMatrixColumn(e,0).length(),r=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,w=o*f,P=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+w*l,t[5]=u-P*l,t[9]=-o*c,t[2]=P-u*l,t[6]=w+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,w=l*f,P=l*d;t[0]=u+P*o,t[4]=w*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-w,t[6]=P+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,w=l*f,P=l*d;t[0]=u-P*o,t[4]=-a*d,t[8]=w+p*o,t[1]=p+w*o,t[5]=a*f,t[9]=P-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,w=o*f,P=o*d;t[0]=c*f,t[4]=w*l-p,t[8]=u*l+P,t[1]=c*d,t[5]=P*l+u,t[9]=p*l-w,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,w=o*c,P=o*l;t[0]=c*f,t[4]=P-u*d,t[8]=w*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+w,t[10]=u-P*d}else if(e.order==="XZY"){let u=a*c,p=a*l,w=o*c,P=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+P,t[5]=a*f,t[9]=p*d-w,t[2]=w*d-p,t[6]=o*f,t[10]=P*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Fp)}lookAt(e,t,i){let s=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ui.crossVectors(i,Sn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ui.crossVectors(i,Sn)),Ui.normalize(),Na.crossVectors(Sn,Ui),s[0]=Ui.x,s[4]=Na.x,s[8]=Sn.x,s[1]=Ui.y,s[5]=Na.y,s[9]=Sn.y,s[2]=Ui.z,s[6]=Na.z,s[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],w=i[2],P=i[6],y=i[10],h=i[14],M=i[3],C=i[7],S=i[11],R=i[15],A=s[0],D=s[4],_=s[8],v=s[12],T=s[1],b=s[5],m=s[9],E=s[13],g=s[2],x=s[6],I=s[10],L=s[14],U=s[3],F=s[7],z=s[11],B=s[15];return r[0]=a*A+o*T+c*g+l*U,r[4]=a*D+o*b+c*x+l*F,r[8]=a*_+o*m+c*I+l*z,r[12]=a*v+o*E+c*L+l*B,r[1]=f*A+d*T+u*g+p*U,r[5]=f*D+d*b+u*x+p*F,r[9]=f*_+d*m+u*I+p*z,r[13]=f*v+d*E+u*L+p*B,r[2]=w*A+P*T+y*g+h*U,r[6]=w*D+P*b+y*x+h*F,r[10]=w*_+P*m+y*I+h*z,r[14]=w*v+P*E+y*L+h*B,r[3]=M*A+C*T+S*g+R*U,r[7]=M*D+C*b+S*x+R*F,r[11]=M*_+C*m+S*I+R*z,r[15]=M*v+C*E+S*L+R*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],w=e[3],P=e[7],y=e[11],h=e[15],M=c*p-l*u,C=o*p-l*d,S=o*u-c*d,R=a*p-l*f,A=a*u-c*f,D=a*d-o*f;return t*(P*M-y*C+h*S)-i*(w*M-y*R+h*A)+s*(w*C-P*R+h*D)-r*(w*S-P*A+y*D)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],w=e[12],P=e[13],y=e[14],h=e[15],M=t*o-i*a,C=t*c-s*a,S=t*l-r*a,R=i*c-s*o,A=i*l-r*o,D=s*l-r*c,_=f*P-d*w,v=f*y-u*w,T=f*h-p*w,b=d*y-u*P,m=d*h-p*P,E=u*h-p*y,g=M*E-C*m+S*b+R*T-A*v+D*_;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=(o*E-c*m+l*b)*x,e[1]=(s*m-i*E-r*b)*x,e[2]=(P*D-y*A+h*R)*x,e[3]=(u*A-d*D-p*R)*x,e[4]=(c*T-a*E-l*v)*x,e[5]=(t*E-s*T+r*v)*x,e[6]=(y*S-w*D-h*C)*x,e[7]=(f*D-u*S+p*C)*x,e[8]=(a*m-o*T+l*_)*x,e[9]=(i*T-t*m-r*_)*x,e[10]=(w*A-P*S+h*M)*x,e[11]=(d*S-f*A-p*M)*x,e[12]=(o*v-a*b-c*_)*x,e[13]=(t*b-i*v+s*_)*x,e[14]=(P*C-w*R-y*M)*x,e[15]=(f*R-d*C+u*M)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,w=r*d,P=a*f,y=a*d,h=o*d,M=c*l,C=c*f,S=c*d,R=i.x,A=i.y,D=i.z;return s[0]=(1-(P+h))*R,s[1]=(p+S)*R,s[2]=(w-C)*R,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(u+h))*A,s[6]=(y+M)*A,s[7]=0,s[8]=(w+C)*D,s[9]=(y-M)*D,s[10]=(1-(u+P))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),c=ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let l=1/a,f=1/o,d=1/c;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=f,Zn.elements[5]*=f,Zn.elements[6]*=f,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,t.setFromRotationMatrix(Zn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),w,P;if(c)w=r/(a-r),P=a*r/(a-r);else if(o===jn)w=-(a+r)/(a-r),P=-2*a*r/(a-r);else if(o===zr)w=-a/(a-r),P=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=w,l[14]=P,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),w,P;if(c)w=1/(a-r),P=a/(a-r);else if(o===jn)w=-2/(a-r),P=-(a+r)/(a-r);else if(o===zr)w=-1/(a-r),P=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=w,l[14]=P,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Po.prototype.isMatrix4=!0;var kt=Po,ks=new j,Zn=new kt,Dp=new j(0,0,0),Fp=new j(1,1,1),Ui=new j,Na=new j,Sn=new j,tu=new kt,nu=new Rn,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return tu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nu.setFromEuler(this),this.setFromQuaternion(nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,iu=new j,Bs=new Rn,xi=new kt,Ua=new j,Pr=new j,Up=new j,Op=new Rn,su=new j(1,0,0),ru=new j(0,1,0),au=new j(0,0,1),ou={type:"added"},kp={type:"removed"},zs={type:"childadded",child:null},Jl={type:"childremoved",child:null},zn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new hi,i=new Rn,s=new j(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new je}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(su,e)}rotateY(e){return this.rotateOnAxis(ru,e)}rotateZ(e){return this.rotateOnAxis(au,e)}translateOnAxis(e,t){return iu.copy(e).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(su,e)}translateY(e){return this.translateOnAxis(ru,e)}translateZ(e){return this.translateOnAxis(au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ua.copy(e):Ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Pr,Ua,this.up):xi.lookAt(Ua,Pr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(xi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ou),zs.child=e,this.dispatchEvent(zs),zs.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kp),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ou),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),w=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),w.length>0&&(i.nodes=w)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new j(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xs=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let P of e.hand.values()){let y=t.getJointPose(P,i),h=this._getHandJoint(l,P);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,w=.005;l.inputState.pinching&&u>p+w?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-w&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Gc(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function i(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ut.workingToColorSpace(fn.copy(this),e),Math.round(ct(fn.r*255,0,255))*65536+Math.round(ct(fn.g*255,0,255))*256+Math.round(ct(fn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Tn){ut.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Oa);let i=Ur(Oi.h,Oa.h,t),s=Ur(Oi.s,Oa.s,t),r=Ur(Oi.l,Oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new at;at.NAMES=Qu;var Gt=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Jn=new j,vi=new j,jl=new j,yi=new j,Hs=new j,Vs=new j,lu=new j,Ql=new j,ec=new j,tc=new j,nc=new ft,ic=new ft,sc=new ft,Hi=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Jn.subVectors(e,t),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Jn.subVectors(s,t),vi.subVectors(i,t),jl.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(vi),c=Jn.dot(jl),l=vi.dot(vi),f=vi.dot(jl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,w=(a*f-o*c)*u;return r.set(1-p-w,w,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yi.x),c.addScaledVector(a,yi.y),c.addScaledVector(o,yi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,i),sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(e,t,i,s){return Jn.subVectors(i,t),vi.subVectors(e,t),Jn.cross(vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Jn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Vs.subVectors(r,i),Ql.subVectors(e,i);let c=Hs.dot(Ql),l=Vs.dot(Ql);if(c<=0&&l<=0)return t.copy(i);ec.subVectors(e,s);let f=Hs.dot(ec),d=Vs.dot(ec);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Hs,a);tc.subVectors(e,r);let p=Hs.dot(tc),w=Vs.dot(tc);if(w>=0&&p<=w)return t.copy(r);let P=p*l-c*w;if(P<=0&&l>=0&&w<=0)return o=l/(l-w),t.copy(i).addScaledVector(Vs,o);let y=f*w-p*d;if(y<=0&&d-f>=0&&p-w>=0)return lu.subVectors(r,s),o=(d-f)/(d-f+(p-w)),t.copy(s).addScaledVector(lu,o);let h=1/(y+P+u);return a=P*h,o=u*h,t.copy(i).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lr),Ba.subVectors(this.max,Lr),Gs.subVectors(e.a,Lr),Ws.subVectors(e.b,Lr),qs.subVectors(e.c,Lr),ki.subVectors(Ws,Gs),Bi.subVectors(qs,Ws),ds.subVectors(Gs,qs);let t=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-ds.y,ds.x,0];return!rc(t,Gs,Ws,qs,Ba)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,Gs,Ws,qs,Ba))?!1:(za.crossVectors(ki,Bi),t=[za.x,za.y,za.z],rc(t,Gs,Ws,qs,Ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new j,new j,new j,new j,new j,new j,new j,new j],Kn=new j,ka=new Vi,Gs=new j,Ws=new j,qs=new j,ki=new j,Bi=new j,ds=new j,Lr=new j,Ba=new j,za=new j,ps=new j;function rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),f=i.dot(ps);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var bi=zp();function zp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Hp(n){Math.abs(n)>65504&&Ze("DataUtils.toHalfFloat(): Value out of range."),n=ct(n,-65504,65504),bi.floatView[0]=n;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function Vp(n){let e=n>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(n&1023)]+bi.exponentTable[e],bi.floatView[0]}var Hn=class{static toHalfFloat(e){return Hp(e)}static fromHalfFloat(e){return Vp(e)}},Xt=new j,Ha=new $e,Gp=0,rn=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ha.fromBufferAttribute(this,t),Ha.applyMatrix3(e),this.setXY(t,Ha.x,Ha.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=xn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),i=xn(i,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Gr=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $t=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wp=new Vi,Dr=new j,ac=new j,sr=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(ac)),this.expandByPoint(Dr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,Bn=new kt,oc=new zn,Xs=new j,En=new Vi,Fr=new Vi,Qt=new j,an=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(En.min,Fr.min),En.expandByPoint(Qt),Qt.addVectors(En.max,Fr.max),En.expandByPoint(Qt)):(En.expandByPoint(Fr.min),En.expandByPoint(Fr.max))}En.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Qt.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(e,l),Qt.add(Xs)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new j,c[_]=new j;let l=new j,f=new j,d=new j,u=new $e,p=new $e,w=new $e,P=new j,y=new j;function h(_,v,T){l.fromBufferAttribute(i,_),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,v),w.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),w.sub(u);let b=1/(p.x*w.y-w.x*p.y);isFinite(b)&&(P.copy(f).multiplyScalar(w.y).addScaledVector(d,-p.y).multiplyScalar(b),y.copy(d).multiplyScalar(p.x).addScaledVector(f,-w.x).multiplyScalar(b),o[_].add(P),o[v].add(P),o[T].add(P),c[_].add(y),c[v].add(y),c[T].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,v=M.length;_<v;++_){let T=M[_],b=T.start,m=T.count;for(let E=b,g=b+m;E<g;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let C=new j,S=new j,R=new j,A=new j;function D(_){R.fromBufferAttribute(s,_),A.copy(R);let v=o[_];C.copy(v),C.sub(R.multiplyScalar(R.dot(v))).normalize(),S.crossVectors(A,v);let b=S.dot(c[_])<0?-1:1;a.setXYZW(_,C.x,C.y,C.z,b)}for(let _=0,v=M.length;_<v;++_){let T=M[_],b=T.start,m=T.count;for(let E=b,g=b+m;E<g;E+=3)D(e.getX(E+0)),D(e.getX(E+1)),D(e.getX(E+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,l=new j,f=new j,d=new j;if(e)for(let u=0,p=e.count;u<p;u+=3){let w=e.getX(u+0),P=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,y),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,w),c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,y),o.add(f),c.add(f),l.add(f),i.setXYZ(w,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,w=0;for(let P=0,y=c.length;P<y;P++){o.isInterleavedBufferAttribute?p=c[P]*o.data.stride+o.offset:p=c[P]*f;for(let h=0;h<f;h++)u[w++]=l[p++]}return new rn(u,f,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new j,Xp=new j,$p=new je,An=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lc.subVectors(i,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$p.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yp=0,ys=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=cr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Sc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new An().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new j,cc=new j,Va=new j,Ga=new j,qr=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cc.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Ga.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Va),o=Ga.dot(this.direction),c=-Ga.dot(Va),l=Ga.lengthSq(),f=Math.abs(1-a*a),d,u,p,w;if(f>0)if(d=a*c-o,u=a*o-c,w=r*f,d>=0)if(u>=-w)if(u<=w){let P=1/f;d*=P,u*=P,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-w?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=w?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cc).addScaledVector(Va,u),p}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,w=t.x-a.x,P=t.y-a.y,y=t.z-a.z,h=i.x-a.x,M=i.y-a.y,C=i.z-a.z,S=Math.abs(c),R=Math.abs(l),A=Math.abs(f),D,_,v,T,b,m,E,g,x,I,L,U;if(S>=R&&S>=A?(v=c,m=d,x=w,U=h,c>=0?(D=l,_=f,T=u,b=p,E=P,g=y,I=M,L=C):(D=f,_=l,T=p,b=u,E=y,g=P,I=C,L=M)):R>=A?(v=l,m=u,x=P,U=M,l>=0?(D=f,_=c,T=p,b=d,E=y,g=w,I=C,L=h):(D=c,_=f,T=d,b=p,E=w,g=y,I=h,L=C)):(v=f,m=p,x=y,U=C,f>=0?(D=c,_=l,T=d,b=u,E=w,g=P,I=h,L=M):(D=l,_=c,T=u,b=d,E=P,g=w,I=M,L=h)),v===0)return null;let F=D/v,z=_/v,B=1/v,q=T-F*m,W=b-z*m,V=E-F*x,$=g-z*x,ee=I-F*U,O=L-z*U,G=ee*$-O*V,J=q*O-W*ee,ce=V*W-$*q;if(s){if(G<0||J<0||ce<0)return null}else if((G<0||J<0||ce<0)&&(G>0||J>0||ce>0))return null;let ie=G+J+ce;if(ie===0)return null;let fe=B*(G*m+J*x+ce*U);return(ie>0?fe<0:fe>0)?null:this.at(fe/ie,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xr=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new kt,ms=new qr,Wa=new sr,hu=new j,qa=new j,Xa=new j,$a=new j,hc=new j,Ya=new j,uu=new j,Za=new j,ot=class extends zn{constructor(e=new an,t=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(hc.fromBufferAttribute(d,e),a?Ya.addScaledVector(hc,f):Ya.addScaledVector(hc.sub(t),f))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Wa.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Wa,hu)===null||ms.origin.distanceToSquared(hu)>(e.far-e.near)**2))&&(cu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(cu),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,P=u.length;w<P;w++){let y=u[w],h=a[y.materialIndex],M=Math.max(y.start,p.start),C=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let S=M,R=C;S<R;S+=3){let A=o.getX(S),D=o.getX(S+1),_=o.getX(S+2);s=Ja(this,h,e,i,l,f,d,A,D,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let w=Math.max(0,p.start),P=Math.min(o.count,p.start+p.count);for(let y=w,h=P;y<h;y+=3){let M=o.getX(y),C=o.getX(y+1),S=o.getX(y+2);s=Ja(this,a,e,i,l,f,d,M,C,S),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,P=u.length;w<P;w++){let y=u[w],h=a[y.materialIndex],M=Math.max(y.start,p.start),C=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let S=M,R=C;S<R;S+=3){let A=S,D=S+1,_=S+2;s=Ja(this,h,e,i,l,f,d,A,D,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let w=Math.max(0,p.start),P=Math.min(c.count,p.start+p.count);for(let y=w,h=P;y<h;y+=3){let M=y,C=y+1,S=y+2;s=Ja(this,a,e,i,l,f,d,M,C,S),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Zp(n,e,t,i,s,r,a,o){let c;if(e.side===yn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Xi,o),c===null)return null;Za.copy(o),Za.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Za);return l<t.near||l>t.far?null:{distance:l,point:Za.clone(),object:n}}function Ja(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,qa),n.getVertexPosition(c,Xa),n.getVertexPosition(l,$a);let f=Zp(n,e,t,i,qa,Xa,$a,uu);if(f){let d=new j;Hi.getBarycoord(uu,qa,Xa,$a,d),s&&(f.uv=Hi.getInterpolatedAttribute(s,o,c,l,d,new $e)),r&&(f.uv1=Hi.getInterpolatedAttribute(r,o,c,l,d,new $e)),a&&(f.normal=Hi.getInterpolatedAttribute(a,o,c,l,d,new j),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new j,materialIndex:0};Hi.getNormal(qa,Xa,$a,u.normal),f.face=u,f.barycoord=d}return f}var Vn=class extends vn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=en,f=en,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=new sr,Jp=new $e(.5,.5),Ka=new j,$r=class{constructor(e=new An,t=new An,i=new An,s=new An,r=new An,a=new An){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],w=r[8],P=r[9],y=r[10],h=r[11],M=r[12],C=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,p-f,h-w,R-M).normalize(),s[1].setComponents(l+a,p+f,h+w,R+M).normalize(),s[2].setComponents(l+o,p+d,h+P,R+C).normalize(),s[3].setComponents(l-o,p-d,h-P,R-C).normalize(),i)s[4].setComponents(c,u,y,S).normalize(),s[5].setComponents(l-c,p-u,h-y,R-S).normalize();else if(s[4].setComponents(l-c,p-u,h-y,R-S).normalize(),t===jn)s[5].setComponents(l+c,p+u,h+y,R+S).normalize();else if(t===zr)s[5].setComponents(c,u,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Jp.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends vn{constructor(e=[],t=Yi,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zr=class extends vn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends vn{constructor(e,t,i=Ln,s,r,a,o=en,c=en,l,f=li,d=1){if(f!==li&&f!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},go=class extends ui{constructor(e,t=Ln,i=Yi,s,r,a=en,o=en,c,l=li){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rr=class n extends an{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;w("z","y","x",-1,-1,i,t,e,a,r,0),w("z","y","x",1,-1,i,t,-e,a,r,1),w("x","z","y",1,1,e,i,t,s,a,2),w("x","z","y",1,-1,e,i,-t,s,a,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function w(P,y,h,M,C,S,R,A,D,_,v){let T=S/D,b=R/_,m=S/2,E=R/2,g=A/2,x=D+1,I=_+1,L=0,U=0,F=new j;for(let z=0;z<I;z++){let B=z*b-E;for(let q=0;q<x;q++){let W=q*T-m;F[P]=W*M,F[y]=B*C,F[h]=g,l.push(F.x,F.y,F.z),F[P]=0,F[y]=0,F[h]=A>0?1:-1,f.push(F.x,F.y,F.z),d.push(q/D),d.push(1-z/_),L+=1}}for(let z=0;z<_;z++)for(let B=0;B<D;B++){let q=u+B+x*z,W=u+B+x*(z+1),V=u+(B+1)+x*(z+1),$=u+(B+1)+x*z;c.push(q,W,$),c.push(W,V,$),U+=6}o.addGroup(p,U,v),p+=U,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Bt=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],w=[],P=[],y=[];for(let h=0;h<f;h++){let M=h*u-a;for(let C=0;C<l;C++){let S=C*d-r;w.push(S,-M,0),P.push(0,0,1),y.push(C/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<o;M++){let C=M+l*h,S=M+l*(h+1),R=M+1+l*(h+1),A=M+1+l*h;p.push(C,S,A),p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new $t(w,3)),this.setAttribute("normal",new $t(P,3)),this.setAttribute("uv",new $t(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ar=class n extends an{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new j,u=new j,p=[],w=[],P=[],y=[];for(let h=0;h<=i;h++){let M=[],C=h/i,S=a+C*o,R=e*Math.cos(S),A=Math.sqrt(e*e-R*R),D=0;h===0&&a===0?D=.5/t:h===i&&c===Math.PI&&(D=-.5/t);for(let _=0;_<=t;_++){let v=_/t,T=s+v*r;d.x=-A*Math.cos(T),d.y=R,d.z=A*Math.sin(T),w.push(d.x,d.y,d.z),u.copy(d).normalize(),P.push(u.x,u.y,u.z),y.push(v+D,1-C),M.push(l++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let C=f[h][M+1],S=f[h][M],R=f[h+1][M],A=f[h+1][M+1];(h!==0||a>0)&&p.push(C,S,A),(h!==i-1||c<Math.PI)&&p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new $t(w,3)),this.setAttribute("normal",new $t(P,3)),this.setAttribute("uv",new $t(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(fu(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let s in i)e[s]=i[s]}return e}function fu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var ef={clone:Ms,merge:dn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xo=class extends dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var vo=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Gi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-i;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,c=2*i-t;break;case mc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,w=(i-t)/(s-t),P=w*w,y=P*w,h=-u*y+2*u*P-u*w,M=(1+u)*y+(-1.5-2*u)*P+(-.5+u)*w+1,C=(-1-p)*y+(1.5+p)*P+.5*w,S=p*y-p*P;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+M*a[l+R]+C*a[c+R]+S*a[d+R];return r}},Mo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},bo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wo=class extends Gi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let w=(i-t)/(s-t),P=1-w;for(let y=0;y!==o;++y)r[y]=a[l+y]*P+a[c+y]*w;return r}let u=o*2,p=e-1;for(let w=0;w!==o;++w){let P=a[l+w],y=a[c+w],h=p*u+w*2,M=d[h],C=d[h+1],S=e*u+w*2,R=f[S],A=f[S+1],D=t0(i,t,M,R,s);r[w]=tf(D,P,C,A,y)}return r}};function tf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function e0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function t0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=tf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=e0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Cn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uc(e.settings)&&(i.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case uo:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return uo;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uc(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let w=0;w!==i;++w){let P=t[d+w];if(P!==t[u+w]||P!==t[p+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=uo;var Wi=class extends Cn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Or;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="color";var Eo=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Eo.prototype.ValueTypeName="number";var To=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Kr=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Cn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Or;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Cn{constructor(e,t,i,s){super(e,t,i,s)}};Ao.prototype.ValueTypeName="vector";var Ro=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],w=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Ro,Co=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Co.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=new j,Qa=new Rn,ai=new j,Si=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ja,Qa,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new j,pu=new $e,mu=new $e,Jt=class extends Si{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ei=class extends Si{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=-90,Zs=1,or=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new Jt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new Jt(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},Io=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xc="\\[\\]\\.:\\/",n0=new RegExp("["+Xc+"]","g"),$c="[^"+Xc+"]",i0="[^"+Xc.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",$c),r0=/(WCOD+)?/.source.replace("WCOD",i0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),l0=new RegExp("^"+s0+r0+a0+o0+"$"),c0=["material","materials","bones","map"],gc=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=l0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=gc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fy=new Float32Array(1);var gu=new kt,jr=class{constructor(e,t,i=0,s=1/0){this.ray=new qr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gu),this}intersectObject(e,t=!0,i=[]){return xc(e,this,i,t),i.sort(xu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,i,t);return i.sort(xu),i}};function xu(n,e){return n.distance-e.distance}function xc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],e,t,!0)}}var Qc=class Qc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Qc.prototype.isMatrix2=!0;var vc=Qc;function Yc(n,e,t,i){let s=h0(i);switch(t){case kc:return n*e;case na:return n*e/s.components*s.byteLength;case Bo:return n*e/s.components*s.byteLength;case fi:return n*e*2/s.components*s.byteLength;case zo:return n*e*2/s.components*s.byteLength;case Bc:return n*e*3/s.components*s.byteLength;case Yt:return n*e*4/s.components*s.byteLength;case Ho:return n*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Go:case qo:return Math.max(n,16)*Math.max(e,8)/4;case Vo:case Wo:return Math.max(n,8)*Math.max(e,8)/2;case Xo:case $o:case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Yo:case oa:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case fl:case dl:case pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case la:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(n){switch(n){case Pn:case Fc:return{byteLength:1,components:1};case hr:case Nc:case _t:return{byteLength:2,components:1};case Oo:case ko:return{byteLength:2,components:4};case Ln:case Uo:case Dn:return{byteLength:4,components:1};case Uc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ef(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f0(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,w)=>p.start-w.start);let u=0;for(let p=1;p<d.length;p++){let w=d[u],P=d[p];P.start<=w.start+w.count+1?w.count=Math.max(w.count,P.start+P.count-w.start):(++u,d[u]=P)}d.length=u+1;for(let p=0,w=d.length;p<w;p++){let P=d[p];n.bufferSubData(l,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M0=`#ifdef USE_BATCHING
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
#endif`,b0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rm=`#ifdef USE_ENVMAP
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
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Um=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:F0,color_vertex:N0,common:U0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:k0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:$0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:rm,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:_m,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:wm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Fm,normal_vertex:Nm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:Hm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:qm,dithering_pars_fragment:Xm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:vg,depth_vert:yg,depth_frag:_g,distance_vert:Mg,distance_frag:bg,equirect_vert:wg,equirect_frag:Sg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Fg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Og,meshphysical_frag:kg,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:Hg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:qg,sprite_frag:Xg},Re={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new j},probesMax:{value:new j},probesResolution:{value:new j}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},pi={basic:{uniforms:dn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:dn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:dn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:dn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:dn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new at(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:dn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:dn([Re.points,Re.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:dn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:dn([Re.common,Re.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:dn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:dn([Re.sprite,Re.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:dn([Re.common,Re.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:dn([Re.lights,Re.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};pi.physical={uniforms:dn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var _l={r:0,b:0,g:0},$g=new kt,Tf=new je;Tf.set(-1,0,0,0,1,0,0,0,1);function Yg(n,e,t,i,s,r){let a=new at(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let S=M.backgroundBlurriness>0;C=e.get(C,S)}return C}function w(M){let C=!1,S=p(M);S===null?y(a,o):S&&S.isColor&&(y(S,1),C=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(M,C){let S=p(C);S&&(S.isCubeTexture||S.mapping===ea)?(l===void 0&&(l=new ot(new rr(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Ms(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tf),l.material.toneMapped=ut.getTransfer(S.colorSpace)!==Tt,(f!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ot(new Bt(2,2),new dt({name:"BackgroundMaterial",uniforms:Ms(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ut.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function y(M,C){M.getRGB(_l,qc(n)),t.buffers.color.setClear(_l.r,_l.g,_l.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,y(a,o)},render:w,addToRenderList:P,dispose:h}}function Zg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,m,E,g,x){let I=!1,L=d(b,g,E,m);r!==L&&(r=L,l(r.object)),I=p(b,g,E,x),I&&w(b,g,E,x),x!==null&&e.update(x,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,S(b,m,E,g),x!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function d(b,m,E,g){let x=g.wireframe===!0,I=i[m.id];I===void 0&&(I={},i[m.id]=I);let L=b.isInstancedMesh===!0?b.id:0,U=I[L];U===void 0&&(U={},I[L]=U);let F=U[E.id];F===void 0&&(F={},U[E.id]=F);let z=F[x];return z===void 0&&(z=u(c()),F[x]=z),z}function u(b){let m=[],E=[],g=[];for(let x=0;x<t;x++)m[x]=0,E[x]=0,g[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:m,enabledAttributes:E,attributeDivisors:g,object:b,attributes:{},index:null}}function p(b,m,E,g){let x=r.attributes,I=m.attributes,L=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let B=x[F],q=I[F];if(q===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),B===void 0||B.attribute!==q||q&&B.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==g}function w(b,m,E,g){let x={},I=m.attributes,L=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let B=I[F];B===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));let q={};q.attribute=B,B&&B.data&&(q.data=B.data),x[F]=q,L++}r.attributes=x,r.attributesNum=L,r.index=g}function P(){let b=r.newAttributes;for(let m=0,E=b.length;m<E;m++)b[m]=0}function y(b){h(b,0)}function h(b,m){let E=r.newAttributes,g=r.enabledAttributes,x=r.attributeDivisors;E[b]=1,g[b]===0&&(n.enableVertexAttribArray(b),g[b]=1),x[b]!==m&&(n.vertexAttribDivisor(b,m),x[b]=m)}function M(){let b=r.newAttributes,m=r.enabledAttributes;for(let E=0,g=m.length;E<g;E++)m[E]!==b[E]&&(n.disableVertexAttribArray(E),m[E]=0)}function C(b,m,E,g,x,I,L){L===!0?n.vertexAttribIPointer(b,m,E,x,I):n.vertexAttribPointer(b,m,E,g,x,I)}function S(b,m,E,g){P();let x=g.attributes,I=E.getAttributes(),L=m.defaultAttributeValues;for(let U in I){let F=I[U];if(F.location>=0){let z=x[U];if(z===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(z=b.instanceColor)),z!==void 0){let B=z.normalized,q=z.itemSize,W=e.get(z);if(W===void 0)continue;let V=W.buffer,$=W.type,ee=W.bytesPerElement,O=$===n.INT||$===n.UNSIGNED_INT||z.gpuType===Uo;if(z.isInterleavedBufferAttribute){let G=z.data,J=G.stride,ce=z.offset;if(G.isInstancedInterleavedBuffer){for(let ie=0;ie<F.locationSize;ie++)h(F.location+ie,G.meshPerAttribute);b.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ie=0;ie<F.locationSize;ie++)y(F.location+ie);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ie=0;ie<F.locationSize;ie++)C(F.location+ie,q/F.locationSize,$,B,J*ee,(ce+q/F.locationSize*ie)*ee,O)}else{if(z.isInstancedBufferAttribute){for(let G=0;G<F.locationSize;G++)h(F.location+G,z.meshPerAttribute);b.isInstancedMesh!==!0&&g._maxInstanceCount===void 0&&(g._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<F.locationSize;G++)y(F.location+G);n.bindBuffer(n.ARRAY_BUFFER,V);for(let G=0;G<F.locationSize;G++)C(F.location+G,q/F.locationSize,$,B,q*ee,q/F.locationSize*G*ee,O)}}else if(L!==void 0){let B=L[U];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}M()}function R(){v();for(let b in i){let m=i[b];for(let E in m){let g=m[E];for(let x in g){let I=g[x];for(let L in I)f(I[L].object),delete I[L];delete g[x]}}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let m=i[b.id];for(let E in m){let g=m[E];for(let x in g){let I=g[x];for(let L in I)f(I[L].object),delete I[L];delete g[x]}}delete i[b.id]}function D(b){for(let m in i){let E=i[m];for(let g in E){let x=E[g];if(x[b.id]===void 0)continue;let I=x[b.id];for(let L in I)f(I[L].object),delete I[L];delete x[b.id]}}}function _(b){for(let m in i){let E=i[m],g=b.isInstancedMesh===!0?b.id:0,x=E[g];if(x!==void 0){for(let I in x){let L=x[I];for(let U in L)f(L[U].object),delete L[U];delete x[I]}delete E[g],Object.keys(E).length===0&&delete i[m]}}}function v(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:D,initAttributes:P,enableAttribute:y,disableUnusedAttributes:M}}function Jg(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Yt&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let _=D===_t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Pn&&D!==Dn&&!_&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(Ze("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:w,maxTextureSize:P,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:S,maxSamples:R,samples:A}}function jg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new An,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let w=d.clippingPlanes,P=d.clipIntersection,y=d.clipShadows,h=n.get(d);if(!s||w===null||w.length===0||r&&!y)r?f(null):l();else{let M=r?0:i,C=M*4,S=h.clippingState||null;c.value=S,S=f(w,u,C,p);for(let R=0;R!==C;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,w){let P=d!==null?d.length:0,y=null;if(P!==0){if(y=c.value,w!==!0||y===null){let h=p+P*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(y===null||y.length<h)&&(y=new Float32Array(h));for(let C=0,S=p;C!==P;++C,S+=4)a.copy(d[C]).applyMatrix4(M,o),a.normal.toArray(y,S),y[S+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,y}}var pr=4,Qg=6,ex=20,tx=256,ca=new Ei,sf=new at,eh=null,th=0,nh=0,ih=!1,nx=new j,bs=new j,bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=nx}=r;eh=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(eh,th,nh),this._renderer.xr.enabled=ih,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eh=this._renderer.getRenderTarget(),th=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:_t,format:Yt,colorSpace:kr,depthBuffer:!1},s=rf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ix(r)),this._blurMaterial=rx(r,e,t),this._ggxMaterial=sx(r,e,t)}return s}_compileMaterial(e){let t=new ot(new an,e);this._renderer.compile(t,ca)}_sceneToCubeUV(e,t,i,s,r){let c=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(sf),d.toneMapping=In,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ot(new rr,new Xr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,y=P.material,h=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,h=!0):(y.color.copy(sf),h=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):S===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let R=this._cubeSize;dr(s,S*R,C>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(P,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Yi||e.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;dr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ca)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:w}=this,P=this._sizeLods[i],y=3*P*(i>w-pr?i-w+pr:0),h=4*(this._cubeSize-P);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=w-t,dr(r,y,h,3*P,2*P),s.setRenderTarget(r),s.render(o,ca),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=w-i,dr(e,y,h,3*P,2*P),s.setRenderTarget(e),s.render(o,ca)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-pr?s-this._lodMax+pr:0),u=4*(this._cubeSize-f);dr(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,ca)}};function ix(n){let e=[],t=[],i=n,s=n-pr+1+Qg;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,w=new Float32Array(p*u*d),P=new Float32Array(p*u*d);for(let h=0;h<d;h++){let M=h%3*2/3-1,C=h>2?0:-1,S=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];w.set(S,p*u*h);for(let R=0;R<u;R++){let A=f[R*2]*2-1,D=f[R*2+1]*2-1;h===0?bs.set(1,D,A):h===1?bs.set(-A,1,-D):h===2?bs.set(-A,D,1):h===3?bs.set(-1,D,-A):h===4?bs.set(-A,-1,D):bs.set(A,D,-1),bs.toArray(P,(h*u+R)*p)}}let y=new an;y.setAttribute("position",new rn(w,p)),y.setAttribute("outputDirection",new rn(P,p)),t.push(new ot(y,null)),i>pr&&i--}return{lodMeshes:t,sizeLods:e}}function rf(n,e,t){let i=new Rt(n,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function dr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function sx(n,e,t){return new dt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:wl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function rx(n,e,t){return new dt({name:"SphericalGaussianBlur",defines:{SAMPLES:ex,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:wl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function af(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function of(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zt,depthTest:!1,depthWrite:!1})}function wl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var gr=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new dt({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:zt});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===on&&(t.minFilter=At),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function ax(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Do||p===Fo)if(e.has(u)){let w=e.get(u).texture;return o(w,u.mapping)}else{let w=u.image;if(w&&w.height>0){let P=new gr(w.height);return P.fromEquirectangularTexture(n,u),e.set(u,P),u.addEventListener("dispose",l),o(P.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,w=p===Do||p===Fo,P=p===Yi||p===_s;if(w||P){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new bl(n)),y=w?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let M=u.image;return w&&M&&M.height>0||P&&M&&c(M)?(i===null&&(i=new bl(n)),y=w?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",f),y.texture):null}}}return u}function o(u,p){return p===Do?u.mapping=Yi:p===Fo&&(u.mapping=_s),u}function c(u){let p=0,w=6;for(let P=0;P<w;P++)u[P]!==void 0&&p++;return p===w}function l(u){let p=u.target;p.removeEventListener("dispose",l);let w=e.get(p);w!==void 0&&(e.delete(p),w.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let w=t.get(p);w!==void 0&&(t.delete(p),w.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function ox(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vs("WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let w in u.attributes)e.remove(u.attributes[w]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,w=d.attributes.position,P=0;if(w===void 0)return;if(p!==null){let M=p.array;P=p.version;for(let C=0,S=M.length;C<S;C+=3){let R=M[C+0],A=M[C+1],D=M[C+2];u.push(R,A,A,D,D,R)}}else{let M=w.array;P=w.version;for(let C=0,S=M.length/3-1;C<S;C+=3){let R=C+0,A=C+1,D=C+2;u.push(R,A,A,D,D,R)}}let y=new(w.count>=65535?Wr:Gr)(u,1);y.version=P;let h=r.get(d);h&&e.remove(h),r.set(d,y)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function cx(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let P=0;for(let y=0;y<p;y++)P+=u[y];t.update(P,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function hx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,e,t){let i=new WeakMap,s=new ft;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;p===!0&&(C=1),w===!0&&(C=2),P===!0&&(C=3);let S=o.attributes.position.count*C,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*R*4*d),D=new Vr(A,S,R,d);D.type=Dn,D.needsUpdate=!0;let _=C*4;for(let T=0;T<d;T++){let b=y[T],m=h[T],E=M[T],g=S*R*4*T;for(let x=0;x<b.count;x++){let I=x*_;p===!0&&(s.fromBufferAttribute(b,x),A[g+I+0]=s.x,A[g+I+1]=s.y,A[g+I+2]=s.z,A[g+I+3]=0),w===!0&&(s.fromBufferAttribute(m,x),A[g+I+4]=s.x,A[g+I+5]=s.y,A[g+I+6]=s.z,A[g+I+7]=0),P===!0&&(s.fromBufferAttribute(E,x),A[g+I+8]=s.x,A[g+I+9]=s.y,A[g+I+10]=s.z,A[g+I+11]=E.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new $e(S,R)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let P=0;P<l.length;P++)p+=l[P];let w=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",w),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function fx(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var dx={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function px(n,e,t,i,s,r){let a=new Rt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new an;l.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new $t([0,2,0,0,2,0],2));let f=new xo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(l,f),u=new Ei(-1,1,1,-1,0,1),p=null,w=null,P=!1,y,h=null,M=[],C=!1;this.setSize=function(S,R){a.setSize(S,R),o!==null&&o.setSize(S,R),c!==null&&c.setSize(S,R);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(S,R)}},this.setEffects=function(S){M=S,C=M.length>0&&M[0].isRenderPass===!0;let R=a.width,A=a.height;M.length>0&&o===null&&(o=new Rt(R,A,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new Rt(R,A,{type:_t,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<M.length;D++){let _=M[D];_.setSize&&_.setSize(R,A)}},this.begin=function(S,R){if(P||S.toneMapping===In&&M.length===0)return!1;if(h=R,R!==null){let A=R.width,D=R.height;(a.width!==A||a.height!==D)&&this.setSize(A,D)}return C===!1&&S.setRenderTarget(a),y=S.toneMapping,S.toneMapping=In,!0},this.hasRenderPass=function(){return C},this.end=function(S,R){S.toneMapping=y,P=!0;let A=a,D=o;for(let _=0;_<M.length;_++){let v=M[_];v.enabled!==!1&&(v.render(S,D,A,R),v.needsSwap!==!1&&(A=D,D=D===o?c:o))}if(p!==S.outputColorSpace||w!==S.toneMapping){p=S.outputColorSpace,w=S.toneMapping,f.defines={},ut.getTransfer(p)===Tt&&(f.defines.SRGB_TRANSFER="");let _=dx[w];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(h),S.render(d,u),h=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Af=new vn,ah=new ui(1,1),Rf=new Vr,Cf=new mo,If=new Yr,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),ff=new Float32Array(4);function xr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function mx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),jt(t,e)}}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),jt(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),jt(t,e)}}function yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;ff.set(i),n.uniformMatrix2fv(this.addr,!1,ff),jt(t,i)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;uf.set(i),n.uniformMatrix3fv(this.addr,!1,uf),jt(t,i)}}function Mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Kt(t,i))return;hf.set(i),n.uniformMatrix4fv(this.addr,!1,hf),jt(t,i)}}function bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),jt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),jt(t,e)}}function Ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),jt(t,e)}}function Tx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),jt(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),jt(t,e)}}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),jt(t,e)}}function Ix(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ah.compareFunction=t.isReversedDepthBuffer()?yl:vl,r=ah):r=Af,t.setTexture2D(e||r,s)}function Px(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Cf,s)}function Lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||If,s)}function Dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Rf,s)}function Fx(n){switch(n){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return yx;case 35675:return _x;case 35676:return Mx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Sx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}function Nx(n,e){n.uniform1fv(this.addr,e)}function Ux(n,e){let t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ox(n,e){let t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function kx(n,e){let t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function Bx(n,e){let t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function zx(n,e){let t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hx(n,e){let t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Vx(n,e){n.uniform1iv(this.addr,e)}function Gx(n,e){n.uniform2iv(this.addr,e)}function Wx(n,e){n.uniform3iv(this.addr,e)}function qx(n,e){n.uniform4iv(this.addr,e)}function Xx(n,e){n.uniform1uiv(this.addr,e)}function $x(n,e){n.uniform2uiv(this.addr,e)}function Yx(n,e){n.uniform3uiv(this.addr,e)}function Zx(n,e){n.uniform4uiv(this.addr,e)}function Jx(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ah:a=Af;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kx(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cf,r[a])}function jx(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||If,r[a])}function Qx(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rf,r[a])}function e1(n){switch(n){case 5126:return Nx;case 35664:return Ux;case 35665:return Ox;case 35666:return kx;case 35674:return Bx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return qx;case 5125:return Xx;case 36294:return $x;case 36295:return Yx;case 36296:return Zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return Qx}}var oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Fx(t.type)}},lh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e1(t.type)}},ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function df(n,e){n.seq.push(e),n.map[e.id]=e}function t1(n,e,t){let i=n.name,s=i.length;for(sh.lastIndex=0;;){let r=sh.exec(i),a=sh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){df(t,l===void 0?new oh(o,n,e):new lh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new ch(o),df(t,d)),t=d}}}var mr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);t1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function pf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var n1=37297,i1=0;function s1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var mf=new je;function r1(n){ut._getMatrix(mf,ut.workingColorSpace,n);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Br:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s1(n.getShaderSource(e),o)}else return r}function a1(n,e){let t=r1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var o1={[Tc]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function l1(n,e){let t=o1[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new j;function c1(){ut.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function u1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ua(n){return n!==""}function xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(d1,m1)}var p1=new Map;function m1(n,e){let t=it[e];if(t===void 0){let i=p1.get(e);if(i!==void 0)t=it[i],Ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return hh(t)}var g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yf(n){return n.replace(g1,x1)}function x1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var v1={[Qr]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function y1(n){return v1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _1={[Yi]:"ENVMAP_TYPE_CUBE",[_s]:"ENVMAP_TYPE_CUBE",[ea]:"ENVMAP_TYPE_CUBE_UV"};function M1(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":_1[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var b1={[_s]:"ENVMAP_MODE_REFRACTION"};function w1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":b1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var S1={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function E1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":S1[n.combine]||"ENVMAP_BLENDING_NONE"}function T1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function A1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=y1(t),l=M1(t),f=w1(t),d=E1(t),u=T1(t),p=h1(t),w=u1(r),P=s.createProgram(),y,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ua).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ua).join(`
`),h.length>0&&(h+=`
`)):(y=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),h=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?it.tonemapping_pars_fragment:"",t.toneMapping!==In?l1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,a1("linearToOutputTexel",t.outputColorSpace),c1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),a=hh(a),a=xf(a,t),a=vf(a,t),o=hh(o),o=xf(o,t),o=vf(o,t),a=yf(a),o=yf(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=M+y+a,S=M+h+o,R=pf(s,s.VERTEX_SHADER,C),A=pf(s,s.FRAGMENT_SHADER,S);s.attachShader(P,R),s.attachShader(P,A),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function D(b){if(n.debug.checkShaderErrors){let m=s.getProgramInfoLog(P)||"",E=s.getShaderInfoLog(R)||"",g=s.getShaderInfoLog(A)||"",x=m.trim(),I=E.trim(),L=g.trim(),U=!0,F=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,P,R,A);else{let z=gf(s,R,"vertex"),B=gf(s,A,"fragment");Je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+x+`
`+z+`
`+B)}else x!==""?Ze("WebGLProgram: Program Info Log:",x):(I===""||L==="")&&(F=!1);F&&(b.diagnostics={runnable:U,programLog:x,vertexShader:{log:I,prefix:y},fragmentShader:{log:L,prefix:h}})}s.deleteShader(R),s.deleteShader(A),_=new mr(s,P),v=f1(s,P)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(P,n1)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i1++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=R,this.fragmentShader=A,this}var R1=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fh(e),t.set(e,i)),i}},fh=class{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}};function C1(n){return n===fi||n===oa||n===la}function I1(n,e,t,i,s,r){let a=new nr,o=new uh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(_){return c.add(_),_===0?"uv":`uv${_}`}function P(_,v,T,b,m,E){let g=b.fog,x=m.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||I,L),F=U&&U.mapping===ea?U.image.height:null,z=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Ze("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let B=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,q=B!==void 0?B.length:0,W=0;x.morphAttributes.position!==void 0&&(W=1),x.morphAttributes.normal!==void 0&&(W=2),x.morphAttributes.color!==void 0&&(W=3);let V,$,ee,O;if(z){let It=pi[z];V=It.vertexShader,$=It.fragmentShader}else{V=_.vertexShader,$=_.fragmentShader;let It=o.getVertexShaderStage(_),vt=o.getFragmentShaderStage(_);o.update(_,It,vt),ee=It.id,O=vt.id}let G=n.getRenderTarget(),J=n.state.buffers.depth.getReversed(),ce=m.isInstancedMesh===!0,ie=m.isBatchedMesh===!0,fe=!!_.map,Me=!!_.matcap,de=!!U,pe=!!_.aoMap,Te=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,Ae=!!_.normalMap,Le=!!_.displacementMap,me=!!_.emissiveMap,Ke=!!_.metalnessMap,Xe=!!_.roughnessMap,X=_.anisotropy>0,We=_.clearcoat>0,Oe=_.dispersion>0,H=_.retroreflectivity>0,N=_.iridescence>0,K=_.sheen>0,Q=_.transmission>0,re=X&&!!_.anisotropyMap,xe=We&&!!_.clearcoatMap,we=We&&!!_.clearcoatNormalMap,ae=We&&!!_.clearcoatRoughnessMap,he=N&&!!_.iridescenceMap,be=N&&!!_.iridescenceThicknessMap,De=K&&!!_.sheenColorMap,Se=K&&!!_.sheenRoughnessMap,ye=!!_.specularMap,Ue=!!_.specularColorMap,ke=!!_.specularIntensityMap,Ye=Q&&!!_.transmissionMap,Y=Q&&!!_.thicknessMap,_e=!!_.gradientMap,oe=!!_.alphaMap,ge=_.alphaTest>0,Ee=!!_.alphaHash,ue=!!_.extensions,Ge=In;_.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let Be={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:$,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:O,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:ie,batchingColor:ie&&m._colorsTexture!==null,instancing:ce,instancingColor:ce&&m.instanceColor!==null,instancingMorph:ce&&m.morphTexture!==null,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:fe,matcap:Me,envMap:de,envMapMode:de&&U.mapping,envMapCubeUVHeight:F,aoMap:pe,lightMap:Te,bumpMap:ve,normalMap:Ae,displacementMap:Le,emissiveMap:me,normalMapObjectSpace:Ae&&_.normalMapType===zu,normalMapTangentSpace:Ae&&_.normalMapType===zc,packedNormalMap:Ae&&_.normalMapType===zc&&C1(_.normalMap.format),metalnessMap:Ke,roughnessMap:Xe,anisotropy:X,anisotropyMap:re,clearcoat:We,clearcoatMap:xe,clearcoatNormalMap:we,clearcoatRoughnessMap:ae,dispersion:Oe,retroreflection:H,iridescence:N,iridescenceMap:he,iridescenceThicknessMap:be,sheen:K,sheenColorMap:De,sheenRoughnessMap:Se,specularMap:ye,specularColorMap:Ue,specularIntensityMap:ke,transmission:Q,transmissionMap:Ye,thicknessMap:Y,gradientMap:_e,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ge,alphaHash:Ee,combine:_.combine,mapUv:fe&&w(_.map.channel),aoMapUv:pe&&w(_.aoMap.channel),lightMapUv:Te&&w(_.lightMap.channel),bumpMapUv:ve&&w(_.bumpMap.channel),normalMapUv:Ae&&w(_.normalMap.channel),displacementMapUv:Le&&w(_.displacementMap.channel),emissiveMapUv:me&&w(_.emissiveMap.channel),metalnessMapUv:Ke&&w(_.metalnessMap.channel),roughnessMapUv:Xe&&w(_.roughnessMap.channel),anisotropyMapUv:re&&w(_.anisotropyMap.channel),clearcoatMapUv:xe&&w(_.clearcoatMap.channel),clearcoatNormalMapUv:we&&w(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&w(_.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&w(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&w(_.iridescenceThicknessMap.channel),sheenColorMapUv:De&&w(_.sheenColorMap.channel),sheenRoughnessMapUv:Se&&w(_.sheenRoughnessMap.channel),specularMapUv:ye&&w(_.specularMap.channel),specularColorMapUv:Ue&&w(_.specularColorMap.channel),specularIntensityMapUv:ke&&w(_.specularIntensityMap.channel),transmissionMapUv:Ye&&w(_.transmissionMap.channel),thicknessMapUv:Y&&w(_.thicknessMap.channel),alphaMapUv:oe&&w(_.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Ae||X),vertexNormals:!!x.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!x.attributes.uv&&(fe||oe),fog:!!g,useFog:_.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||x.attributes.normal===void 0&&Ae===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:W,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:E.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:fe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:me&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tn,flipSided:_.side===yn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ue&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&_.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function y(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)v.push(T),v.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(h(v,_),M(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function h(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function M(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let v=p[_.type],T;if(v){let b=pi[v];T=ef.clone(b.uniforms)}else T=_.uniforms;return T}function S(_,v){let T=f.get(v);return T!==void 0?++T.usedTimes:(T=new A1(n,v,_,s),l.push(T),f.set(v,T)),T}function R(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function D(){o.dispose()}return{getParameters:P,getProgramCacheKey:y,getUniforms:C,acquireProgram:S,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:D}}function P1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function L1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Mf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function bf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,w,P,y,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:w,materialVariant:a(u),groupOrder:P,renderOrder:u.renderOrder,z:y,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=w,M.materialVariant=a(u),M.groupOrder=P,M.renderOrder=u.renderOrder,M.z=y,M.group=h),e++,M}function c(u,p,w,P,y,h,M){M.reversedDepth===!0&&(y=-y);let C=o(u,p,w,P,y,h);w.transmission>0?i.push(C):w.transparent===!0?s.push(C):t.push(C)}function l(u,p,w,P,y,h){let M=o(u,p,w,P,y,h);w.transmission>0?i.unshift(M):w.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||L1),i.length>1&&i.sort(p||Mf),s.length>1&&s.sort(p||Mf)}function d(){for(let u=e,p=n.length;u<p;u++){let w=n[u];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function D1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new bf,n.set(i,[a])):s>=r.length?(a=new bf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function F1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new at};break;case"SpotLight":t={position:new j,direction:new j,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U1=0;function O1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k1(n){let e=new F1,t=N1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new j);let s=new j,r=new kt,a=new kt;function o(l){let f=0,d=0,u=0;for(let m=0;m<9;m++)i.probe[m].set(0,0,0);let p=0,w=0,P=0,y=0,h=0,M=0,C=0,S=0,R=0,A=0,D=0,_=0,v=0,T=0;l.sort(O1);for(let m=0,E=l.length;m<E;m++){let g=l[m],x=g.color,I=g.intensity,L=g.distance,U=null;if(g.shadow&&g.shadow.map&&(g.shadow.map.texture.format===fi?U=g.shadow.map.texture:U=g.shadow.map.depthTexture||g.shadow.map.texture),g.isAmbientLight)f+=x.r*I,d+=x.g*I,u+=x.b*I;else if(g.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(g.sh.coefficients[F],I);T++}else if(g.isSunLight){let F=e.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let z=g.shadow,B=t.get(g);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[w]=B,i.sunShadowMap[w]=U;let q=z.getViewportCount();for(let W=0;W<q;W++)i.sunShadowMatrix[P+W]=z.getMatrix(W),i.sunShadowCascade[P+W]=z._cascadeData[W];P+=q,w++}i.sun[p]=F,p++}else if(g.isDirectionalLight){let F=e.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),g.castShadow){let z=g.shadow,B=t.get(g);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.directionalShadow[y]=B,i.directionalShadowMap[y]=U,i.directionalShadowMatrix[y]=g.shadow.matrix,R++}i.directional[y]=F,y++}else if(g.isSpotLight){let F=e.get(g);F.position.setFromMatrixPosition(g.matrixWorld),F.color.copy(x).multiplyScalar(I),F.distance=L,F.coneCos=Math.cos(g.angle),F.penumbraCos=Math.cos(g.angle*(1-g.penumbra)),F.decay=g.decay,i.spot[M]=F;let z=g.shadow;if(g.map&&(i.spotLightMap[_]=g.map,_++,z.updateMatrices(g),g.castShadow&&v++),i.spotLightMatrix[M]=z.matrix,g.castShadow){let B=t.get(g);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,i.spotShadow[M]=B,i.spotShadowMap[M]=U,D++}M++}else if(g.isRectAreaLight){let F=e.get(g);F.color.copy(x).multiplyScalar(I),F.halfWidth.set(g.width*.5,0,0),F.halfHeight.set(0,g.height*.5,0),i.rectArea[C]=F,C++}else if(g.isPointLight){let F=e.get(g);if(F.color.copy(g.color).multiplyScalar(g.intensity),F.distance=g.distance,F.decay=g.decay,g.castShadow){let z=g.shadow,B=t.get(g);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,i.pointShadow[h]=B,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=g.shadow.matrix,A++}i.point[h]=F,h++}else if(g.isHemisphereLight){let F=e.get(g);F.skyColor.copy(g.color).multiplyScalar(I),F.groundColor.copy(g.groundColor).multiplyScalar(I),i.hemi[S]=F,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let b=i.hash;(b.sunLength!==p||b.directionalLength!==y||b.pointLength!==h||b.spotLength!==M||b.rectAreaLength!==C||b.hemiLength!==S||b.numSunShadows!==w||b.numDirectionalShadows!==R||b.numPointShadows!==A||b.numSpotShadows!==D||b.numSpotMaps!==_||b.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=y,i.spot.length=M,i.rectArea.length=C,i.point.length=h,i.hemi.length=S,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+_-v,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,b.sunLength=p,b.directionalLength=y,b.pointLength=h,b.spotLength=M,b.rectAreaLength=C,b.hemiLength=S,b.numSunShadows=w,b.numDirectionalShadows=R,b.numPointShadows=A,b.numSpotShadows=D,b.numSpotMaps=_,b.numLightProbes=T,i.version=U1++)}function c(l,f){let d=0,u=0,p=0,w=0,P=0,y=0,h=f.matrixWorldInverse;for(let M=0,C=l.length;M<C;M++){let S=l[M];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),d++}else if(S.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(S.isSpotLight){let R=i.spot[w];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),w++}else if(S.isRectAreaLight){let R=i.rectArea[P];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),P++}else if(S.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){let R=i.hemi[y];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:i}}function wf(n){let e=new k1(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function B1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wf(n),e.set(s,[o])):r>=a.length?(o=new wf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`,V1=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],G1=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Sf=new kt,ha=new j,rh=new j;function W1(n,e,t){let i=new $r,s=new $e,r=new $e,a=new ft,o=new vo,c=new yo,l={},f=t.maxTextureSize,d={[Xi]:yn,[yn]:Xi,[tn]:tn},u=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:z1,fragmentShader:H1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let w=new an;w.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ot(w,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qr;let h=this.type;this.render=function(A,D,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;this.type===_u&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qr);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),m=n.state;m.setBlending(zt),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let E=h!==this.type;E&&D.traverse(function(g){g.material&&(Array.isArray(g.material)?g.material.forEach(x=>x.needsUpdate=!0):g.material.needsUpdate=!0)});for(let g=0,x=A.length;g<x;g++){let I=A[g],L=I.shadow;if(L===void 0){Ze("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let U=L.getFrameExtents();s.multiply(U),r.copy(L.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,L.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,L.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=F,L.map===null||E===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===lr){if(I.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Rt(s.x,s.y,{format:fi,type:_t,minFilter:At,magFilter:At,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new ui(s.x,s.y,Dn),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=li,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en}else I.isPointLight?(L.map=new gr(s.x),L.map.depthTexture=new go(s.x,Ln)):(L.map=new Rt(s.x,s.y),L.map.depthTexture=new ui(s.x,s.y,Ln)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=li,this.type===Qr?(L.map.depthTexture.compareFunction=F?yl:vl,L.map.depthTexture.minFilter=At,L.map.depthTexture.magFilter=At):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let z=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,_);for(let B=0;B<z;B++){let q=L.getCamera(B);if(I.isPointLight){let W=L.camera,V=L.matrix,$=I.distance||W.far;$!==W.far&&(W.far=$,W.updateProjectionMatrix()),ha.setFromMatrixPosition(I.matrixWorld),W.position.copy(ha),rh.copy(W.position),rh.add(V1[B]),W.up.copy(G1[B]),W.lookAt(rh),W.updateMatrixWorld(),V.makeTranslation(-ha.x,-ha.y,-ha.z),Sf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Sf,W.coordinateSystem,W.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,B),n.clear();else{B===0&&(n.setRenderTarget(L.map),n.clear());let W=L.getViewport(B);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),m.viewport(a)}i=L.getFrustum(B),S(D,_,q,I,this.type)}L.isPointLightShadow!==!0&&this.type===lr&&M(L,_),L.needsUpdate=!1}h=this.type,y.needsUpdate=!1,n.setRenderTarget(v,T,b)};function M(A,D){let _=e.update(P);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Rt(s.x,s.y,{format:fi,type:_t}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(D,null,_,u,P,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(D,null,_,p,P,null)}function C(A,D,_,v){let T=null,b=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)T=b;else if(T=_.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let m=T.uuid,E=D.uuid,g=l[m];g===void 0&&(g={},l[m]=g);let x=g[E];x===void 0&&(x=T.clone(),g[E]=x,D.addEventListener("dispose",R)),T=x}if(T.visible=D.visible,T.wireframe=D.wireframe,v===lr?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:d[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let m=n.properties.get(T);m.light=_}return T}function S(A,D,_,v,T){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===lr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let E=e.update(A),g=A.material;if(Array.isArray(g)){let x=E.groups;for(let I=0,L=x.length;I<L;I++){let U=x[I],F=g[U.materialIndex];if(F&&F.visible){let z=C(A,F,v,T);A.onBeforeShadow(n,A,D,_,E,z,U),n.renderBufferDirect(_,null,E,z,A,U),A.onAfterShadow(n,A,D,_,E,z,U)}}}else if(g.visible){let x=C(A,g,v,T);A.onBeforeShadow(n,A,D,_,E,x,null),n.renderBufferDirect(_,null,E,x,A,null),A.onAfterShadow(n,A,D,_,E,x,null)}}let m=A.children;for(let E=0,g=m.length;E<g;E++)S(m[E],D,_,v,T)}function R(A){A.target.removeEventListener("dispose",R);for(let _ in l){let v=l[_],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function q1(n,e){function t(){let Y=!1,_e=new ft,oe=null,ge=new ft(0,0,0,0);return{setMask:function(Ee){oe!==Ee&&!Y&&(n.colorMask(Ee,Ee,Ee,Ee),oe=Ee)},setLocked:function(Ee){Y=Ee},setClear:function(Ee,ue,Ge,Be,It){It===!0&&(Ee*=Be,ue*=Be,Ge*=Be),_e.set(Ee,ue,Ge,Be),ge.equals(_e)===!1&&(n.clearColor(Ee,ue,Ge,Be),ge.copy(_e))},reset:function(){Y=!1,oe=null,ge.set(-1,0,0,0)}}}function i(){let Y=!1,_e=!1,oe=null,ge=null,Ee=null;return{setReversed:function(ue){if(_e!==ue){let Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),_e=ue;let Be=Ee;Ee=null,this.setClear(Be)}},getReversed:function(){return _e},setTest:function(ue){ue?G(n.DEPTH_TEST):J(n.DEPTH_TEST)},setMask:function(ue){oe!==ue&&!Y&&(n.depthMask(ue),oe=ue)},setFunc:function(ue){if(_e&&(ue=ju[ue]),ge!==ue){switch(ue){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=ue}},setLocked:function(ue){Y=ue},setClear:function(ue){Ee!==ue&&(Ee=ue,_e&&(ue=1-ue),n.clearDepth(ue))},reset:function(){Y=!1,oe=null,ge=null,Ee=null,_e=!1}}}function s(){let Y=!1,_e=null,oe=null,ge=null,Ee=null,ue=null,Ge=null,Be=null,It=null;return{setTest:function(vt){Y||(vt?G(n.STENCIL_TEST):J(n.STENCIL_TEST))},setMask:function(vt){_e!==vt&&!Y&&(n.stencilMask(vt),_e=vt)},setFunc:function(vt,bn,wn){(oe!==vt||ge!==bn||Ee!==wn)&&(n.stencilFunc(vt,bn,wn),oe=vt,ge=bn,Ee=wn)},setOp:function(vt,bn,wn){(ue!==vt||Ge!==bn||Be!==wn)&&(n.stencilOp(vt,bn,wn),ue=vt,Ge=bn,Be=wn)},setLocked:function(vt){Y=vt},setClear:function(vt){It!==vt&&(n.clearStencil(vt),It=vt)},reset:function(){Y=!1,_e=null,oe=null,ge=null,Ee=null,ue=null,Ge=null,Be=null,It=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,w=[],P=null,y=!1,h=null,M=null,C=null,S=null,R=null,A=null,D=null,_=new at(0,0,0),v=0,T=!1,b=null,m=null,E=null,g=null,x=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=U>=2);let z=null,B={},q=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),V=new ft().fromArray(q),$=new ft().fromArray(W);function ee(Y,_e,oe,ge){let Ee=new Uint8Array(4),ue=n.createTexture();n.bindTexture(Y,ue),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ge=0;Ge<oe;Ge++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(_e,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(_e+Ge,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return ue}let O={};O[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),G(n.DEPTH_TEST),a.setFunc(js),ve(!1),Ae(yc),G(n.CULL_FACE),pe(zt);function G(Y){f[Y]!==!0&&(n.enable(Y),f[Y]=!0)}function J(Y){f[Y]!==!1&&(n.disable(Y),f[Y]=!1)}function ce(Y,_e){return u[Y]!==_e?(n.bindFramebuffer(Y,_e),u[Y]=_e,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=_e),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=_e),!0):!1}function ie(Y,_e){let oe=w,ge=!1;if(Y){oe=p.get(_e),oe===void 0&&(oe=[],p.set(_e,oe));let Ee=Y.textures;if(oe.length!==Ee.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ge=Ee.length;ue<Ge;ue++)oe[ue]=n.COLOR_ATTACHMENT0+ue;oe.length=Ee.length,ge=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ge=!0);ge&&n.drawBuffers(oe)}function fe(Y){return P!==Y?(n.useProgram(Y),P=Y,!0):!1}let Me={[Qn]:n.FUNC_ADD,[Mu]:n.FUNC_SUBTRACT,[bu]:n.FUNC_REVERSE_SUBTRACT};Me[wu]=n.MIN,Me[Lo]=n.MAX;let de={[Su]:n.ZERO,[ei]:n.ONE,[Eu]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[Pu]:n.SRC_ALPHA_SATURATE,[Cu]:n.DST_COLOR,[Au]:n.DST_ALPHA,[Tu]:n.ONE_MINUS_SRC_COLOR,[Sc]:n.ONE_MINUS_SRC_ALPHA,[Iu]:n.ONE_MINUS_DST_COLOR,[Ru]:n.ONE_MINUS_DST_ALPHA,[Lu]:n.CONSTANT_COLOR,[Du]:n.ONE_MINUS_CONSTANT_COLOR,[Fu]:n.CONSTANT_ALPHA,[Nu]:n.ONE_MINUS_CONSTANT_ALPHA};function pe(Y,_e,oe,ge,Ee,ue,Ge,Be,It,vt){if(Y===zt){y===!0&&(J(n.BLEND),y=!1);return}if(y===!1&&(G(n.BLEND),y=!0),Y!==$i){if(Y!==h||vt!==T){if((M!==Qn||R!==Qn)&&(n.blendEquation(n.FUNC_ADD),M=Qn,R=Qn),vt)switch(Y){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",Y);break}else switch(Y){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",Y);break}C=null,S=null,A=null,D=null,_.set(0,0,0),v=0,h=Y,T=vt}return}Ee=Ee||_e,ue=ue||oe,Ge=Ge||ge,(_e!==M||Ee!==R)&&(n.blendEquationSeparate(Me[_e],Me[Ee]),M=_e,R=Ee),(oe!==C||ge!==S||ue!==A||Ge!==D)&&(n.blendFuncSeparate(de[oe],de[ge],de[ue],de[Ge]),C=oe,S=ge,A=ue,D=Ge),(Be.equals(_)===!1||It!==v)&&(n.blendColor(Be.r,Be.g,Be.b,It),_.copy(Be),v=It),h=Y,T=!1}function Te(Y,_e){Y.side===tn?J(n.CULL_FACE):G(n.CULL_FACE);let oe=Y.side===yn;_e&&(oe=!oe),ve(oe),Y.blending===cr&&Y.transparent===!1?pe(zt):pe(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let ge=Y.stencilWrite;o.setTest(ge),ge&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),me(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):J(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(Y){b!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),b=Y)}function Ae(Y){Y!==vu?(G(n.CULL_FACE),Y!==m&&(Y===yc?n.cullFace(n.BACK):Y===yu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):J(n.CULL_FACE),m=Y}function Le(Y){Y!==E&&(L&&n.lineWidth(Y),E=Y)}function me(Y,_e,oe){Y?(G(n.POLYGON_OFFSET_FILL),(g!==_e||x!==oe)&&(g=_e,x=oe,a.getReversed()&&(_e=-_e),n.polygonOffset(_e,oe))):J(n.POLYGON_OFFSET_FILL)}function Ke(Y){Y?G(n.SCISSOR_TEST):J(n.SCISSOR_TEST)}function Xe(Y){Y===void 0&&(Y=n.TEXTURE0+I-1),z!==Y&&(n.activeTexture(Y),z=Y)}function X(Y,_e,oe){oe===void 0&&(z===null?oe=n.TEXTURE0+I-1:oe=z);let ge=B[oe];ge===void 0&&(ge={type:void 0,texture:void 0},B[oe]=ge),(ge.type!==Y||ge.texture!==_e)&&(z!==oe&&(n.activeTexture(oe),z=oe),n.bindTexture(Y,_e||O[Y]),ge.type=Y,ge.texture=_e)}function We(){let Y=B[z];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function Oe(){try{n.compressedTexImage2D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function N(){try{n.texSubImage2D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function K(){try{n.texSubImage3D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function xe(){try{n.texStorage2D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function we(){try{n.texStorage3D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function ae(){try{n.texImage2D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function he(){try{n.texImage3D(...arguments)}catch(Y){Je("WebGLState:",Y)}}function be(Y){return d[Y]!==void 0?d[Y]:n.getParameter(Y)}function De(Y,_e){d[Y]!==_e&&(n.pixelStorei(Y,_e),d[Y]=_e)}function Se(Y){V.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),V.copy(Y))}function ye(Y){$.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),$.copy(Y))}function Ue(Y,_e){let oe=l.get(_e);oe===void 0&&(oe=new WeakMap,l.set(_e,oe));let ge=oe.get(Y);ge===void 0&&(ge=n.getUniformBlockIndex(_e,Y.name),oe.set(Y,ge))}function ke(Y,_e){let ge=l.get(_e).get(Y);c.get(_e)!==ge&&(n.uniformBlockBinding(_e,ge,Y.__bindingPointIndex),c.set(_e,ge))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},z=null,B={},u={},p=new WeakMap,w=[],P=null,y=!1,h=null,M=null,C=null,S=null,R=null,A=null,D=null,_=new at(0,0,0),v=0,T=!1,b=null,m=null,E=null,g=null,x=null,V.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:G,disable:J,bindFramebuffer:ce,drawBuffers:ie,useProgram:fe,setBlending:pe,setMaterial:Te,setFlipSided:ve,setCullFace:Ae,setLineWidth:Le,setPolygonOffset:me,setScissorTest:Ke,activeTexture:Xe,bindTexture:X,unbindTexture:We,compressedTexImage2D:Oe,compressedTexImage3D:H,texImage2D:ae,texImage3D:he,pixelStorei:De,getParameter:be,updateUBOMapping:Ue,uniformBlockBinding:ke,texStorage2D:xe,texStorage3D:we,texSubImage2D:N,texSubImage3D:K,compressedTexSubImage2D:Q,compressedTexSubImage3D:re,scissor:Se,viewport:ye,reset:Ye}}function X1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,f=new WeakMap,d=new Set,u,p=new WeakMap,w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(H,N){return w?new OffscreenCanvas(H,N):Hr("canvas")}function y(H,N,K){let Q=1,re=Oe(H);if((re.width>K||re.height>K)&&(Q=K/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let xe=Math.floor(Q*re.width),we=Math.floor(Q*re.height);u===void 0&&(u=P(xe,we));let ae=N?P(xe,we):u;return ae.width=xe,ae.height=we,ae.getContext("2d").drawImage(H,0,0,xe,we),Ze("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+xe+"x"+we+")."),ae}else return"data"in H&&Ze("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),H;return H}function h(H){return H.generateMipmaps}function M(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(H,N,K,Q,re,xe=!1){if(H!==null){if(n[H]!==void 0)return n[H];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let we;Q&&(we=e.get("EXT_texture_norm16"),we||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=N;if(N===n.RED&&(K===n.FLOAT&&(ae=n.R32F),K===n.HALF_FLOAT&&(ae=n.R16F),K===n.UNSIGNED_BYTE&&(ae=n.R8),K===n.UNSIGNED_SHORT&&we&&(ae=we.R16_EXT),K===n.SHORT&&we&&(ae=we.R16_SNORM_EXT)),N===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.R8UI),K===n.UNSIGNED_SHORT&&(ae=n.R16UI),K===n.UNSIGNED_INT&&(ae=n.R32UI),K===n.BYTE&&(ae=n.R8I),K===n.SHORT&&(ae=n.R16I),K===n.INT&&(ae=n.R32I)),N===n.RG&&(K===n.FLOAT&&(ae=n.RG32F),K===n.HALF_FLOAT&&(ae=n.RG16F),K===n.UNSIGNED_BYTE&&(ae=n.RG8),K===n.UNSIGNED_SHORT&&we&&(ae=we.RG16_EXT),K===n.SHORT&&we&&(ae=we.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RG8UI),K===n.UNSIGNED_SHORT&&(ae=n.RG16UI),K===n.UNSIGNED_INT&&(ae=n.RG32UI),K===n.BYTE&&(ae=n.RG8I),K===n.SHORT&&(ae=n.RG16I),K===n.INT&&(ae=n.RG32I)),N===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),K===n.UNSIGNED_INT&&(ae=n.RGB32UI),K===n.BYTE&&(ae=n.RGB8I),K===n.SHORT&&(ae=n.RGB16I),K===n.INT&&(ae=n.RGB32I)),N===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),K===n.UNSIGNED_INT&&(ae=n.RGBA32UI),K===n.BYTE&&(ae=n.RGBA8I),K===n.SHORT&&(ae=n.RGBA16I),K===n.INT&&(ae=n.RGBA32I)),N===n.RGB&&(K===n.UNSIGNED_SHORT&&we&&(ae=we.RGB16_EXT),K===n.SHORT&&we&&(ae=we.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),N===n.RGBA){let he=xe?Br:ut.getTransfer(re);K===n.FLOAT&&(ae=n.RGBA32F),K===n.HALF_FLOAT&&(ae=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ae=he===Tt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&we&&(ae=we.RGBA16_EXT),K===n.SHORT&&we&&(ae=we.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function R(H,N){let K;return H?N===null||N===Ln||N===ur?K=n.DEPTH24_STENCIL8:N===Dn?K=n.DEPTH32F_STENCIL8:N===hr&&(K=n.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Ln||N===ur?K=n.DEPTH_COMPONENT24:N===Dn?K=n.DEPTH_COMPONENT32F:N===hr&&(K=n.DEPTH_COMPONENT16),K}function A(H,N){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==en&&H.minFilter!==At?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function D(H){let N=H.target;N.removeEventListener("dispose",D),v(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function _(H){let N=H.target;N.removeEventListener("dispose",_),b(N)}function v(H){let N=i.get(H);if(N.__webglInit===void 0)return;let K=H.source,Q=p.get(K);if(Q){let re=Q[N.__cacheKey];re.usedTimes--,re.usedTimes===0&&T(H),Object.keys(Q).length===0&&p.delete(K)}i.remove(H)}function T(H){let N=i.get(H);n.deleteTexture(N.__webglTexture);let K=H.source,Q=p.get(K);delete Q[N.__cacheKey],a.memory.textures--}function b(H){let N=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(N.__webglFramebuffer[Q]))for(let re=0;re<N.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(N.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(N.__webglFramebuffer[Q]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[Q])}else{if(Array.isArray(N.__webglFramebuffer))for(let Q=0;Q<N.__webglFramebuffer.length;Q++)n.deleteFramebuffer(N.__webglFramebuffer[Q]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Q=0;Q<N.__webglColorRenderbuffer.length;Q++)N.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[Q]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let K=H.textures;for(let Q=0,re=K.length;Q<re;Q++){let xe=i.get(K[Q]);xe.__webglTexture&&(n.deleteTexture(xe.__webglTexture),a.memory.textures--),i.remove(K[Q])}i.remove(H)}let m=0;function E(){m=0}function g(){return m}function x(H){m=H}function I(){let H=m;return H>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),m+=1,H}function L(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function U(H,N){let K=i.get(H);if(H.isVideoTexture&&X(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let Q=H.image;if(Q===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{J(K,H,N);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+N)}function F(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){J(K,H,N);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+N)}function z(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){J(K,H,N);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+N)}function B(H,N){let K=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&K.__version!==H.version){ce(K,H,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+N)}let q={[co]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[ho]:n.MIRRORED_REPEAT},W={[en]:n.NEAREST,[ku]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[on]:n.LINEAR_MIPMAP_LINEAR},V={[Vu]:n.NEVER,[$u]:n.ALWAYS,[Gu]:n.LESS,[vl]:n.LEQUAL,[Wu]:n.EQUAL,[yl]:n.GEQUAL,[qu]:n.GREATER,[Xu]:n.NOTEQUAL};function $(H,N){if(N.type===Dn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===At||N.magFilter===No||N.magFilter===ta||N.magFilter===on||N.minFilter===At||N.minFilter===No||N.minFilter===ta||N.minFilter===on)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,q[N.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,q[N.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,q[N.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,W[N.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,W[N.minFilter]),N.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,V[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===en||N.minFilter!==ta&&N.minFilter!==on||N.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function ee(H,N){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",D));let Q=N.source,re=p.get(Q);re===void 0&&(re={},p.set(Q,re));let xe=L(N);if(xe!==H.__cacheKey){re[xe]===void 0&&(re[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),re[xe].usedTimes++;let we=re[H.__cacheKey];we!==void 0&&(re[H.__cacheKey].usedTimes--,we.usedTimes===0&&T(N)),H.__cacheKey=xe,H.__webglTexture=re[xe].texture}return K}function O(H,N,K){return Math.floor(Math.floor(H/K)/N)}function G(H,N,K,Q){let xe=H.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,K,Q,N.data);else{xe.sort((De,Se)=>De.start-Se.start);let we=0;for(let De=1;De<xe.length;De++){let Se=xe[we],ye=xe[De],Ue=Se.start+Se.count,ke=O(ye.start,N.width,4),Ye=O(Se.start,N.width,4);ye.start<=Ue+1&&ke===Ye&&O(ye.start+ye.count-1,N.width,4)===ke?Se.count=Math.max(Se.count,ye.start+ye.count-Se.start):(++we,xe[we]=ye)}xe.length=we+1;let ae=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let De=0,Se=xe.length;De<Se;De++){let ye=xe[De],Ue=Math.floor(ye.start/4),ke=Math.ceil(ye.count/4),Ye=Ue%N.width,Y=Math.floor(Ue/N.width),_e=ke,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(n.TEXTURE_2D,0,Ye,Y,_e,oe,K,Q,N.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function J(H,N,K){let Q=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(Q=n.TEXTURE_3D);let re=ee(H,N),xe=N.source;t.bindTexture(Q,H.__webglTexture,n.TEXTURE0+K);let we=i.get(xe);if(xe.version!==we.__version||re===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let oe=ut.getPrimaries(ut.workingColorSpace),ge=N.colorSpace===ti?null:ut.getPrimaries(N.colorSpace),Ee=N.colorSpace===ti||oe===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let he=y(N.image,!1,s.maxTextureSize);he=We(N,he);let be=r.convert(N.format,N.colorSpace),De=r.convert(N.type),Se=S(N.internalFormat,be,De,N.normalized,N.colorSpace,N.isVideoTexture);$(Q,N);let ye,Ue=N.mipmaps,ke=N.isVideoTexture!==!0,Ye=we.__version===void 0||re===!0,Y=xe.dataReady,_e=A(N,he);if(N.isDepthTexture)Se=R(N.format===Zi,N.type),Ye&&(ke?t.texStorage2D(n.TEXTURE_2D,1,Se,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Se,he.width,he.height,0,be,De,null));else if(N.isDataTexture)if(Ue.length>0){ke&&Ye&&t.texStorage2D(n.TEXTURE_2D,_e,Se,Ue[0].width,Ue[0].height);for(let oe=0,ge=Ue.length;oe<ge;oe++)ye=Ue[oe],ke?Y&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,be,De,ye.data):t.texImage2D(n.TEXTURE_2D,oe,Se,ye.width,ye.height,0,be,De,ye.data);N.generateMipmaps=!1}else ke?(Ye&&t.texStorage2D(n.TEXTURE_2D,_e,Se,he.width,he.height),Y&&G(N,he,be,De)):t.texImage2D(n.TEXTURE_2D,0,Se,he.width,he.height,0,be,De,he.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){ke&&Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,Ue[0].width,Ue[0].height,he.depth);for(let oe=0,ge=Ue.length;oe<ge;oe++)if(ye=Ue[oe],N.format!==Yt)if(be!==null)if(ke){if(Y)if(N.layerUpdates.size>0){let Ee=Yc(ye.width,ye.height,N.format,N.type);for(let ue of N.layerUpdates){let Ge=ye.data.subarray(ue*Ee/ye.data.BYTES_PER_ELEMENT,(ue+1)*Ee/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,ue,ye.width,ye.height,1,be,Ge)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,he.depth,be,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Se,ye.width,ye.height,he.depth,0,ye.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,ye.width,ye.height,he.depth,be,De,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Se,ye.width,ye.height,he.depth,0,be,De,ye.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{ke&&Ye&&t.texStorage2D(n.TEXTURE_2D,_e,Se,Ue[0].width,Ue[0].height);for(let oe=0,ge=Ue.length;oe<ge;oe++)ye=Ue[oe],N.format!==Yt?be!==null?ke?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Se,ye.width,ye.height,0,ye.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Y&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ye.width,ye.height,be,De,ye.data):t.texImage2D(n.TEXTURE_2D,oe,Se,ye.width,ye.height,0,be,De,ye.data)}else if(N.isDataArrayTexture)if(ke){if(Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,Se,he.width,he.height,he.depth),Y)if(N.layerUpdates.size>0){let oe=Yc(he.width,he.height,N.format,N.type);for(let ge of N.layerUpdates){let Ee=he.data.subarray(ge*oe/he.data.BYTES_PER_ELEMENT,(ge+1)*oe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,he.width,he.height,1,be,De,Ee)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,be,De,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,he.width,he.height,he.depth,0,be,De,he.data);else if(N.isData3DTexture)ke?(Ye&&t.texStorage3D(n.TEXTURE_3D,_e,Se,he.width,he.height,he.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,be,De,he.data)):t.texImage3D(n.TEXTURE_3D,0,Se,he.width,he.height,he.depth,0,be,De,he.data);else if(N.isFramebufferTexture){if(Ye)if(ke)t.texStorage2D(n.TEXTURE_2D,_e,Se,he.width,he.height);else{let oe=he.width,ge=he.height;for(let Ee=0;Ee<_e;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Se,oe,ge,0,be,De,null),oe>>=1,ge>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),he.parentNode!==oe){oe.appendChild(he),d.add(N),oe.onpaint=ge=>{let Ee=ge.changedElements;for(let ue of d)Ee.includes(ue.image)&&(ue.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{let Ee=n.RGBA,ue=n.RGBA,Ge=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ee,ue,Ge,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ke&&Ye){let oe=Oe(Ue[0]);t.texStorage2D(n.TEXTURE_2D,_e,Se,oe.width,oe.height)}for(let oe=0,ge=Ue.length;oe<ge;oe++)ye=Ue[oe],ke?Y&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be,De,ye):t.texImage2D(n.TEXTURE_2D,oe,Se,be,De,ye);N.generateMipmaps=!1}else if(ke){if(Ye){let oe=Oe(he);t.texStorage2D(n.TEXTURE_2D,_e,Se,oe.width,oe.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,De,he)}else t.texImage2D(n.TEXTURE_2D,0,Se,be,De,he);h(N)&&M(Q),we.__version=xe.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function ce(H,N,K){if(N.image.length!==6)return;let Q=ee(H,N),re=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+K);let xe=i.get(re);if(re.version!==xe.__version||Q===!0){t.activeTexture(n.TEXTURE0+K);let we=ut.getPrimaries(ut.workingColorSpace),ae=N.colorSpace===ti?null:ut.getPrimaries(N.colorSpace),he=N.colorSpace===ti||we===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let be=N.isCompressedTexture||N.image[0].isCompressedTexture,De=N.image[0]&&N.image[0].isDataTexture,Se=[];for(let ue=0;ue<6;ue++)!be&&!De?Se[ue]=y(N.image[ue],!0,s.maxCubemapSize):Se[ue]=De?N.image[ue].image:N.image[ue],Se[ue]=We(N,Se[ue]);let ye=Se[0],Ue=r.convert(N.format,N.colorSpace),ke=r.convert(N.type),Ye=S(N.internalFormat,Ue,ke,N.normalized,N.colorSpace),Y=N.isVideoTexture!==!0,_e=xe.__version===void 0||Q===!0,oe=re.dataReady,ge=A(N,ye);$(n.TEXTURE_CUBE_MAP,N);let Ee;if(be){Y&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ye,ye.width,ye.height);for(let ue=0;ue<6;ue++){Ee=Se[ue].mipmaps;for(let Ge=0;Ge<Ee.length;Ge++){let Be=Ee[Ge];N.format!==Yt?Ue!==null?Y?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Be.width,Be.height,Ue,Be.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,Ye,Be.width,Be.height,0,Be.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,0,0,Be.width,Be.height,Ue,ke,Be.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge,Ye,Be.width,Be.height,0,Ue,ke,Be.data)}}}else{if(Ee=N.mipmaps,Y&&_e){Ee.length>0&&ge++;let ue=Oe(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,Ye,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(De){Y?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Se[ue].width,Se[ue].height,Ue,ke,Se[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ye,Se[ue].width,Se[ue].height,0,Ue,ke,Se[ue].data);for(let Ge=0;Ge<Ee.length;Ge++){let It=Ee[Ge].image[ue].image;Y?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,It.width,It.height,Ue,ke,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,Ye,It.width,It.height,0,Ue,ke,It.data)}}else{Y?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ue,ke,Se[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Ye,Ue,ke,Se[ue]);for(let Ge=0;Ge<Ee.length;Ge++){let Be=Ee[Ge];Y?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,0,0,Ue,ke,Be.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ge+1,Ye,Ue,ke,Be.image[ue])}}}h(N)&&M(n.TEXTURE_CUBE_MAP),xe.__version=re.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function ie(H,N,K,Q,re,xe){let we=r.convert(K.format,K.colorSpace),ae=r.convert(K.type),he=S(K.internalFormat,we,ae,K.normalized,K.colorSpace),be=i.get(N),De=i.get(K);if(De.__renderTarget=N,!be.__hasExternalTextures){let Se=Math.max(1,N.width>>xe),ye=Math.max(1,N.height>>xe);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,xe,he,Se,ye,N.depth,0,we,ae,null):t.texImage2D(re,xe,he,Se,ye,0,we,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),Xe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,re,De.__webglTexture,0,Ke(N)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,re,De.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(H,N,K){if(n.bindRenderbuffer(n.RENDERBUFFER,H),N.depthBuffer){let Q=N.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,xe=R(N.stencilBuffer,re),we=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Xe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(N),xe,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(N),xe,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,xe,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,H)}else{let Q=N.textures;for(let re=0;re<Q.length;re++){let xe=Q[re],we=r.convert(xe.format,xe.colorSpace),ae=r.convert(xe.type),he=S(xe.internalFormat,we,ae,xe.normalized,xe.colorSpace);Xe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(N),he,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(N),he,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,he,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(H,N,K){let Q=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(N.depthTexture);if(re.__renderTarget=N,(!re.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),Q){if(re.__webglInit===void 0&&(re.__webglInit=!0,N.depthTexture.addEventListener("dispose",D)),re.__webglTexture===void 0){re.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),$(n.TEXTURE_CUBE_MAP,N.depthTexture);let be=r.convert(N.depthTexture.format),De=r.convert(N.depthTexture.type),Se;N.depthTexture.format===li?Se=n.DEPTH_COMPONENT24:N.depthTexture.format===Zi&&(Se=n.DEPTH24_STENCIL8);for(let ye=0;ye<6;ye++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Se,N.width,N.height,0,be,De,null)}}else U(N.depthTexture,0);let xe=re.__webglTexture,we=Ke(N),ae=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,he=N.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===li)Xe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,xe,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,xe,0);else if(N.depthTexture.format===Zi)Xe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,xe,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(H){let N=i.get(H),K=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let Q=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),Q){let re=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),N.__depthDisposeCallback=re}N.__boundDepthTexture=Q}if(H.depthTexture&&!N.__autoAllocateDepthBuffer)if(K)for(let Q=0;Q<6;Q++)Me(N.__webglFramebuffer[Q],H,Q);else{let Q=H.texture.mipmaps;Q&&Q.length>0?Me(N.__webglFramebuffer[0],H,0):Me(N.__webglFramebuffer,H,0)}else if(K){N.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[Q]),N.__webglDepthbuffer[Q]===void 0)N.__webglDepthbuffer[Q]=n.createRenderbuffer(),fe(N.__webglDepthbuffer[Q],H,!1);else{let re=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=N.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,xe)}}else{let Q=H.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),fe(N.__webglDepthbuffer,H,!1);else{let re=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,xe)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(H,N,K){let Q=i.get(H);N!==void 0&&ie(Q.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&de(H)}function Te(H){let N=H.texture,K=i.get(H),Q=i.get(N);H.addEventListener("dispose",_);let re=H.textures,xe=H.isWebGLCubeRenderTarget===!0,we=re.length>1;if(we||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=N.version,a.memory.textures++),xe){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let he=0;he<N.mipmaps.length;he++)K.__webglFramebuffer[ae][he]=n.createFramebuffer()}else K.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<N.mipmaps.length;ae++)K.__webglFramebuffer[ae]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(we)for(let ae=0,he=re.length;ae<he;ae++){let be=i.get(re[ae]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&Xe(H)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let he=re[ae];K.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let be=r.convert(he.format,he.colorSpace),De=r.convert(he.type),Se=S(he.internalFormat,be,De,he.normalized,he.colorSpace,H.isXRRenderTarget===!0),ye=Ke(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Se,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),$(n.TEXTURE_CUBE_MAP,N);for(let ae=0;ae<6;ae++)if(N.mipmaps&&N.mipmaps.length>0)for(let he=0;he<N.mipmaps.length;he++)ie(K.__webglFramebuffer[ae][he],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else ie(K.__webglFramebuffer[ae],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);h(N)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ae=0,he=re.length;ae<he;ae++){let be=re[ae],De=i.get(be),Se=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Se=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,De.__webglTexture),$(Se,be),ie(K.__webglFramebuffer,H,be,n.COLOR_ATTACHMENT0+ae,Se,0),h(be)&&M(Se)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ae=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,Q.__webglTexture),$(ae,N),N.mipmaps&&N.mipmaps.length>0)for(let he=0;he<N.mipmaps.length;he++)ie(K.__webglFramebuffer[he],H,N,n.COLOR_ATTACHMENT0,ae,he);else ie(K.__webglFramebuffer,H,N,n.COLOR_ATTACHMENT0,ae,0);h(N)&&M(ae),t.unbindTexture()}H.depthBuffer&&de(H)}function ve(H){let N=H.textures;for(let K=0,Q=N.length;K<Q;K++){let re=N[K];if(h(re)){let xe=C(H),we=i.get(re).__webglTexture;t.bindTexture(xe,we),M(xe),t.unbindTexture()}}}let Ae=[],Le=[];function me(H){if(H.samples>0){if(Xe(H)===!1){let N=H.textures,K=H.width,Q=H.height,re=n.COLOR_BUFFER_BIT,xe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(H),ae=N.length>1;if(ae)for(let be=0;be<N.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let he=H.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<N.length;be++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let De=i.get(N[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,De,0)}n.blitFramebuffer(0,0,K,Q,0,0,K,Q,re,n.NEAREST),c===!0&&(Ae.length=0,Le.length=0,Ae.push(n.COLOR_ATTACHMENT0+be),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Ae.push(xe),Le.push(xe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let be=0;be<N.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let De=i.get(N[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,De,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let N=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function Ke(H){return Math.min(s.maxSamples,H.samples)}function Xe(H){let N=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function X(H){let N=a.render.frame;f.get(H)!==N&&(f.set(H,N),H.update())}function We(H,N){let K=H.colorSpace,Q=H.format,re=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==kr&&K!==ti&&(ut.getTransfer(K)===Tt?(Q!==Yt||re!==Pn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",K)),N}function Oe(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=E,this.getTextureUnits=g,this.setTextureUnits=x,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=pe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Xe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $1(n,e){function t(i,s=ti){let r,a=ut.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Oo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fc)return n.BYTE;if(i===Nc)return n.SHORT;if(i===hr)return n.UNSIGNED_SHORT;if(i===Uo)return n.INT;if(i===Ln)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===_t)return n.HALF_FLOAT;if(i===kc)return n.ALPHA;if(i===Bc)return n.RGB;if(i===Yt)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===na)return n.RED;if(i===Bo)return n.RED_INTEGER;if(i===fi)return n.RG;if(i===zo)return n.RG_INTEGER;if(i===Ho)return n.RGBA_INTEGER;if(i===ia||i===sa||i===ra||i===aa)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vo||i===Go||i===Wo||i===qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===$o||i===Yo||i===Zo||i===Jo||i===oa||i===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===$o)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zo)return r.COMPRESSED_R11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oa)return r.COMPRESSED_RG11_EAC;if(i===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jo||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===el)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===la||i===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z1=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dt({vertexShader:Y1,fragmentShader:Z1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,w=null,P=typeof XRWebGLBinding<"u",y=new dh,h={},M=t.getContextAttributes(),C=null,S=null,R=[],A=[],D=new $e,_=null,v=null,T=new Jt;T.viewport=new ft;let b=new Jt;b.viewport=new ft;let m=[T,b],E=new Io,g=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let G=R[O];return G===void 0&&(G=new ir,R[O]=G),G.getTargetRaySpace()},this.getControllerGrip=function(O){let G=R[O];return G===void 0&&(G=new ir,R[O]=G),G.getGripSpace()},this.getHand=function(O){let G=R[O];return G===void 0&&(G=new ir,R[O]=G),G.getHandSpace()};function I(O){let G=A.indexOf(O.inputSource);if(G===-1)return;let J=R[G];J!==void 0&&(J.update(O.inputSource,O.frame,l||a),J.dispatchEvent({type:O.type,data:O.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let O=0;O<R.length;O++){let G=A[O];G!==null&&(A[O]=null,R[O].disconnect(G))}g=null,x=null,y.reset();for(let O in h)delete h[O];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,S=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(D.width,D.height,!1),v!==null){let O=v.camera;O.fov=v.fov,O.zoom=v.zoom,O.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(D),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,ce=null,ie=null;M.depth&&(ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=M.stencil?Zi:li,ce=M.stencil?ur:Ln);let fe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Rt(u.textureWidth,u.textureHeight,{format:Yt,type:Pn,depthTexture:new ui(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Rt(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(O){for(let G=0;G<O.removed.length;G++){let J=O.removed[G],ce=A.indexOf(J);ce>=0&&(A[ce]=null,R[ce].disconnect(J))}for(let G=0;G<O.added.length;G++){let J=O.added[G],ce=A.indexOf(J);if(ce===-1){for(let fe=0;fe<R.length;fe++)if(fe>=A.length){A.push(J),ce=fe;break}else if(A[fe]===null){A[fe]=J,ce=fe;break}if(ce===-1)break}let ie=R[ce];ie&&ie.connect(J)}}let F=new j,z=new j;function B(O,G,J){F.setFromMatrixPosition(G.matrixWorld),z.setFromMatrixPosition(J.matrixWorld);let ce=F.distanceTo(z),ie=G.projectionMatrix.elements,fe=J.projectionMatrix.elements,Me=ie[14]/(ie[10]-1),de=ie[14]/(ie[10]+1),pe=(ie[9]+1)/ie[5],Te=(ie[9]-1)/ie[5],ve=(ie[8]-1)/ie[0],Ae=(fe[8]+1)/fe[0],Le=Me*ve,me=Me*Ae,Ke=ce/(-ve+Ae),Xe=Ke*-ve;if(G.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Xe),O.translateZ(Ke),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ie[10]===-1)O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let X=Me+Ke,We=de+Ke,Oe=Le-Xe,H=me+(ce-Xe),N=pe*de/We*X,K=Te*de/We*X;O.projectionMatrix.makePerspective(Oe,H,N,K,X,We),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function q(O,G){G===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(G.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let G=O.near,J=O.far;y.texture!==null&&(y.depthNear>0&&(G=y.depthNear),y.depthFar>0&&(J=y.depthFar)),E.near=b.near=T.near=G,E.far=b.far=T.far=J,(g!==E.near||x!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),g=E.near,x=E.far),E.layers.mask=O.layers.mask|6,T.layers.mask=E.layers.mask&-5,b.layers.mask=E.layers.mask&-3;let ce=O.parent,ie=E.cameras;q(E,ce);for(let fe=0;fe<ie.length;fe++)q(ie[fe],ce);ie.length===2?B(E,T,b):E.projectionMatrix.copy(T.projectionMatrix),v===null&&O.isPerspectiveCamera&&(v={camera:O,fov:O.fov,zoom:O.zoom}),W(O,E,ce)};function W(O,G,J){J===null?O.matrix.copy(G.matrixWorld):(O.matrix.copy(J.matrixWorld),O.matrix.invert(),O.matrix.multiply(G.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(G.projectionMatrix),O.projectionMatrixInverse.copy(G.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=er*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(O){return h[O]};let V=null;function $(O,G){if(f=G.getViewerPose(l||a),w=G,f!==null){let J=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ce=!1;J.length!==E.cameras.length&&(E.cameras.length=0,ce=!0);for(let de=0;de<J.length;de++){let pe=J[de],Te=null;if(p!==null)Te=p.getViewport(pe);else{let Ae=d.getViewSubImage(u,pe);Te=Ae.viewport,de===0&&(e.setRenderTargetTextures(S,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(S))}let ve=m[de];ve===void 0&&(ve=new Jt,ve.layers.enable(de),ve.viewport=new ft,m[de]=ve),ve.matrix.fromArray(pe.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(pe.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Te.x,Te.y,Te.width,Te.height),de===0&&(E.matrix.copy(ve.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ce===!0&&E.cameras.push(ve)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=i.getBinding();let de=d.getDepthInformation(J[0]);de&&de.isValid&&de.texture&&y.init(de,s.renderState)}if(ie&&ie.includes("camera-access")&&P){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<J.length;de++){let pe=J[de].camera;if(pe){let Te=h[pe];Te||(Te=new Jr,h[pe]=Te);let ve=d.getCameraImage(pe);Te.sourceTexture=ve}}}}for(let J=0;J<R.length;J++){let ce=A[J],ie=R[J];ce!==null&&ie!==void 0&&ie.update(ce,G,l||a)}V&&V(O,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),w=null}let ee=new Ef;ee.setAnimationLoop($),this.setAnimationLoop=function(O){V=O},this.dispose=function(){}}},J1=new kt,Pf=new je;Pf.set(-1,0,0,0,1,0,0,0,1);function K1(n,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function i(y,h){h.color.getRGB(y.fogColor.value,qc(n)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,M,C,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),d(y,h)):h.isMeshPhongMaterial?(r(y,h),f(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&p(y,h,S)):h.isMeshMatcapMaterial?(r(y,h),w(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),P(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,M,C):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===yn&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===yn&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let M=e.get(h),C=M.envMap,S=M.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Pf),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,M,C){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*M,y.scale.value=C*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function f(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function d(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function p(y,h,M){y.ior.value=h.ior,h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yn&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=M.texture,y.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,h){h.matcap&&(y.matcap.value=h.matcap)}function P(y,h){let M=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(M.matrixWorld),y.nearDistance.value=M.shadow.camera.near,y.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,R){let A=R.program;i.uniformBlockBinding(S,A)}function l(S,R){let A=s[S.id];A===void 0&&(y(S),A=f(S),s[S.id]=A,S.addEventListener("dispose",M));let D=R.program;i.updateUBOMapping(S,D);let _=e.render.frame;r[S.id]!==_&&(u(S),r[S.id]=_)}function f(S){let R=d();S.__bindingPointIndex=R;let A=n.createBuffer(),D=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,D,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,A),A}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let R=s[S.id],A=S.uniforms,D=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let _=0,v=A.length;_<v;_++){let T=A[_];if(Array.isArray(T))for(let b=0,m=T.length;b<m;b++)p(T[b],_,b,D);else p(T,_,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,R,A,D){if(P(S,R,A,D)===!0){let _=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let b=0;b<v.length;b++){let m=v[b],E=h(m);w(m,S.__data,T),typeof m!="number"&&typeof m!="boolean"&&!m.isMatrix3&&!ArrayBuffer.isView(m)&&(T+=E.storage/Float32Array.BYTES_PER_ELEMENT)}}else w(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function w(S,R,A){typeof S=="number"||typeof S=="boolean"?R[0]=S:S.isMatrix3?(R[0]=S.elements[0],R[1]=S.elements[1],R[2]=S.elements[2],R[3]=0,R[4]=S.elements[3],R[5]=S.elements[4],R[6]=S.elements[5],R[7]=0,R[8]=S.elements[6],R[9]=S.elements[7],R[10]=S.elements[8],R[11]=0):ArrayBuffer.isView(S)?R.set(new S.constructor(S.buffer,S.byteOffset,R.length)):S.toArray(R,A)}function P(S,R,A,D){let _=S.value,v=R+"_"+A;if(D[v]===void 0)return typeof _=="number"||typeof _=="boolean"?D[v]=_:ArrayBuffer.isView(_)?D[v]=_.slice():D[v]=_.clone(),!0;{let T=D[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return D[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function y(S){let R=S.uniforms,A=0,D=16;for(let v=0,T=R.length;v<T;v++){let b=Array.isArray(R[v])?R[v]:[R[v]];for(let m=0,E=b.length;m<E;m++){let g=b[m],x=Array.isArray(g.value)?g.value:[g.value];for(let I=0,L=x.length;I<L;I++){let U=x[I],F=h(U),z=A%D,B=z%F.boundary,q=z+B;A+=B,q!==0&&D-q<F.storage&&(A+=D-q),g.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),g.__offset=A,A+=F.storage}}}let _=A%D;return _>0&&(A+=D-_),S.__size=A,S.__cache={},this}function h(S){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=48,R.storage=48):S.isMatrix4?(R.boundary=64,R.storage=64):S.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",S),R}function M(S){let R=S.target;R.removeEventListener("dispose",M);let A=a.indexOf(R.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function C(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var Q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function ev(){return di===null&&(di=new Vn(Q1,16,16,fi,_t),di.name="DFG_LUT",di.minFilter=At,di.magFilter=At,di.wrapS=oi,di.wrapT=oi,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Ji=class{constructor(e={}){let{canvas:t=Zu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Pn}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=a;let P=p,y=new Set([Ho,zo,Bo]),h=new Set([Pn,Ln,hr,ur,Oo,ko]),M=new Uint32Array(4),C=new Int32Array(4),S=new j,R=null,A=null,D=[],_=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,b=!1,m=null,E=null,g=null,x=null;this._outputColorSpace=Tn;let I=0,L=0,U=null,F=-1,z=null,B=new ft,q=new ft,W=null,V=new at(0),$=0,ee=t.width,O=t.height,G=1,J=null,ce=null,ie=new ft(0,0,ee,O),fe=new ft(0,0,ee,O),Me=!1,de=new $r,pe=!1,Te=!1,ve=new kt,Ae=new j,Le=new ft,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Xe(){return U===null?G:1}let X=i;function We(k,Z){return t.getContext(k,Z)}let Oe,H,N,K,Q,re,xe,we,ae,he,be,De,Se,ye,Ue,ke,Ye,Y,_e,oe,ge,Ee,ue;try{let k={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",bn,!1),X===null){let Z="webgl2";if(X=We(Z,k),X===null)throw We(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(k){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",bn,!1),Je("WebGLRenderer: "+k.message),k}function Ge(){Oe=new ox(X),Oe.init(),ge=new $1(X,Oe),H=new Kg(X,Oe,e,ge),N=new q1(X,Oe),H.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),E=X.createFramebuffer(),g=X.createFramebuffer(),x=X.createFramebuffer(),K=new hx(X),Q=new P1,re=new X1(X,Oe,N,Q,H,ge,K),xe=new ax(T),we=new f0(X),Ee=new Zg(X,we),ae=new lx(X,we,K,Ee),he=new fx(X,ae,we,Ee,K),Y=new ux(X,H,re),Ue=new jg(Q),be=new I1(T,xe,Oe,H,Ee,Ue),De=new K1(T,Q),Se=new D1,ye=new B1(Oe),Ye=new Yg(T,xe,N,he,w,c),ke=new W1(T,he,H),ue=new j1(X,K,H,N),_e=new Jg(X,Oe,K),oe=new cx(X,Oe,K),K.programs=be.programs,T.capabilities=H,T.extensions=Oe,T.properties=Q,T.renderLists=Se,T.shadowMap=ke,T.state=N,T.info=K}P!==Pn&&(v=new px(P,t.width,t.height,o,s,r));let Be=new ph(T,X);this.xr=Be,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let k=Oe.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Oe.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(k){k!==void 0&&(G=k,this.setSize(ee,O,!1))},this.getSize=function(k){return k.set(ee,O)},this.setSize=function(k,Z,se=!0){if(Be.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=k,O=Z,t.width=Math.floor(k*G),t.height=Math.floor(Z*G),se===!0&&(t.style.width=k+"px",t.style.height=Z+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,k,Z)},this.getDrawingBufferSize=function(k){return k.set(ee*G,O*G).floor()},this.setDrawingBufferSize=function(k,Z,se){ee=k,O=Z,G=se,t.width=Math.floor(k*se),t.height=Math.floor(Z*se),this.setViewport(0,0,k,Z)},this.setEffects=function(k){if(P===Pn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(k){for(let Z=0;Z<k.length;Z++)if(k[Z].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(k||[])},this.getCurrentViewport=function(k){return k.copy(B)},this.getViewport=function(k){return k.copy(ie)},this.setViewport=function(k,Z,se,te){k.isVector4?ie.set(k.x,k.y,k.z,k.w):ie.set(k,Z,se,te),N.viewport(B.copy(ie).multiplyScalar(G).round())},this.getScissor=function(k){return k.copy(fe)},this.setScissor=function(k,Z,se,te){k.isVector4?fe.set(k.x,k.y,k.z,k.w):fe.set(k,Z,se,te),N.scissor(q.copy(fe).multiplyScalar(G).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(k){N.setScissorTest(Me=k)},this.setOpaqueSort=function(k){J=k},this.setTransparentSort=function(k){ce=k},this.getClearColor=function(k){return k.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(k=!0,Z=!0,se=!0){let te=0;if(k){let ne=!1;if(U!==null){let Ie=U.texture.format;ne=y.has(Ie)}if(ne){let Ie=U.texture.type,Ne=h.has(Ie),Ce=Ye.getClearColor(),He=Ye.getClearAlpha(),qe=Ce.r,nt=Ce.g,lt=Ce.b;Ne?(M[0]=qe,M[1]=nt,M[2]=lt,M[3]=He,X.clearBufferuiv(X.COLOR,0,M)):(C[0]=qe,C[1]=nt,C[2]=lt,C[3]=He,X.clearBufferiv(X.COLOR,0,C))}else te|=X.COLOR_BUFFER_BIT}Z&&(te|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(te|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&X.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(k){k.setRenderer(this),m=k},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",bn,!1),Ye.dispose(),Se.dispose(),ye.dispose(),Q.dispose(),xe.dispose(),he.dispose(),Ee.dispose(),ue.dispose(),be.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Cr),Be.removeEventListener("sessionend",Ir),Pe.stop()};function It(k){k.preventDefault(),Vc("WebGLRenderer: Context Lost."),b=!0}function vt(){Vc("WebGLRenderer: Context Restored."),b=!1;let k=K.autoReset,Z=ke.enabled,se=ke.autoUpdate,te=ke.needsUpdate,ne=ke.type;Ge(),K.autoReset=k,ke.enabled=Z,ke.autoUpdate=se,ke.needsUpdate=te,ke.type=ne}function bn(k){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function wn(k){let Z=k.target;Z.removeEventListener("dispose",wn),La(Z)}function La(k){Da(k),Q.remove(k)}function Da(k){let Z=Q.get(k).programs;Z!==void 0&&(Z.forEach(function(se){be.releaseProgram(se)}),k.isShaderMaterial&&be.releaseShaderCache(k))}this.renderBufferDirect=function(k,Z,se,te,ne,Ie){Z===null&&(Z=me);let Ne=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ce=cn(k,Z,se,te,ne);N.setMaterial(te,Ne);let He=se.index,qe=1;if(te.wireframe===!0){if(He=ae.getWireframeAttribute(se),He===void 0)return;qe=2}let nt=se.drawRange,lt=se.attributes.position,Ve=nt.start*qe,Et=(nt.start+nt.count)*qe;Ie!==null&&(Ve=Math.max(Ve,Ie.start*qe),Et=Math.min(Et,(Ie.start+Ie.count)*qe)),He!==null?(Ve=Math.max(Ve,0),Et=Math.min(Et,He.count)):lt!=null&&(Ve=Math.max(Ve,0),Et=Math.min(Et,lt.count));let qt=Et-Ve;if(qt<0||qt===1/0)return;Ee.setup(ne,te,Ce,se,He);let Ut,Lt=_e;if(He!==null&&(Ut=we.get(He),Lt=oe,Lt.setIndex(Ut)),ne.isMesh)te.wireframe===!0?(N.setLineWidth(te.wireframeLinewidth*Xe()),Lt.setMode(X.LINES)):Lt.setMode(X.TRIANGLES);else if(ne.isLine){let hn=te.linewidth;hn===void 0&&(hn=1),N.setLineWidth(hn*Xe()),ne.isLineSegments?Lt.setMode(X.LINES):ne.isLineLoop?Lt.setMode(X.LINE_LOOP):Lt.setMode(X.LINE_STRIP)}else ne.isPoints?Lt.setMode(X.POINTS):ne.isSprite&&Lt.setMode(X.TRIANGLES);if(ne.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let hn=ne._multiDrawStarts,Fe=ne._multiDrawCounts,gn=ne._multiDrawCount,mt=He?we.get(He).bytesPerElement:1,kn=Q.get(te).currentProgram.getUniforms();for(let ri=0;ri<gn;ri++)kn.setValue(X,"_gl_DrawID",ri),Lt.render(hn[ri]/mt,Fe[ri])}else if(ne.isInstancedMesh)Lt.renderInstances(Ve,qt,ne.count);else if(se.isInstancedBufferGeometry){let hn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Fe=Math.min(se.instanceCount,hn);Lt.renderInstances(Ve,qt,Fe)}else Lt.render(Ve,qt)};function Rr(k,Z,se,te){m!==null&&k.isNodeMaterial&&m.setObject(te,k),pe===!0&&Ue.setState(k,se,!1),k.transparent===!0&&k.side===tn&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,Nt(k,Z,te),k.side=Xi,k.needsUpdate=!0,Nt(k,Z,te),k.side=tn):Nt(k,Z,te)}this.compile=function(k,Z,se=null){se===null&&(se=k),m!==null&&m.renderStart(k,Z,se),A=ye.get(se),A.init(Z),_.push(A),se.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(A.pushLight(ne),ne.castShadow&&A.pushShadow(ne))}),k!==se&&k.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Z.layers)&&(A.pushLight(ne),ne.castShadow&&A.pushShadow(ne))}),A.setupLights(),m!==null&&m.updateLights(A.state.lightsArray),Te=this.localClippingEnabled,pe=Ue.init(this.clippingPlanes,Te),pe===!0&&Ue.setGlobalState(this.clippingPlanes,Z),m!==null&&ke.render(A.state.shadowsArray,se,Z);let te=new Set;return k.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Ie=ne.material;if(Ie)if(Array.isArray(Ie))for(let Ne=0;Ne<Ie.length;Ne++){let Ce=Ie[Ne];Rr(Ce,se,Z,ne),te.add(Ce)}else Rr(Ie,se,Z,ne),te.add(Ie)}),A=_.pop(),m!==null&&m.renderEnd(),te},this.compileAsync=function(k,Z,se=null){let te=this.compile(k,Z,se);return new Promise(ne=>{function Ie(){if(te.forEach(function(Ne){let He=Q.get(Ne).currentProgram;(He===void 0||He.isReady())&&te.delete(Ne)}),te.size===0){ne(k);return}setTimeout(Ie,10)}Oe.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let si=null;function Fa(k){si&&si(k)}function Cr(){Pe.stop()}function Ir(){Pe.start()}let Pe=new Ef;Pe.setAnimationLoop(Fa),typeof self<"u"&&Pe.setContext(self),this.setAnimationLoop=function(k){si=k,Be.setAnimationLoop(k),k===null?Pe.stop():Pe.start()},Be.addEventListener("sessionstart",Cr),Be.addEventListener("sessionend",Ir),this.render=function(k,Z){if(Z!==void 0&&Z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;m!==null&&m.renderStart(k,Z);let se=Be.enabled===!0&&Be.isPresenting===!0,te=v!==null&&(U===null||se)&&v.begin(T,U);if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(Z),Z=Be.getCamera()),k.isScene===!0&&k.onBeforeRender(T,k,Z,U),A=ye.get(k,_.length),A.init(Z),A.state.textureUnits=re.getTextureUnits(),_.push(A),ve.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),de.setFromProjectionMatrix(ve,jn,Z.reversedDepth),Te=this.localClippingEnabled,pe=Ue.init(this.clippingPlanes,Te),R=Se.get(k,D.length),R.init(),D.push(R),Be.enabled===!0&&Be.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&ze(Ne,Z,-1/0,T.sortObjects)}ze(k,Z,0,T.sortObjects),R.finish(),m!==null&&m.updateLights(A.state.lightsArray),T.sortObjects===!0&&R.sort(J,ce),Ke=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,Ke&&Ye.addToRenderList(R,k),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),pe===!0&&Ue.beginShadows();let ne=A.state.shadowsArray;if(ke.render(ne,k,Z),pe===!0&&Ue.endShadows(),(te&&v.hasRenderPass())===!1){let Ne=R.opaque,Ce=R.transmissive;if(A.setupLights(),Z.isArrayCamera){let He=Z.cameras;if(Ce.length>0)for(let qe=0,nt=He.length;qe<nt;qe++){let lt=He[qe];st(Ne,Ce,k,lt)}Ke&&Ye.render(k);for(let qe=0,nt=He.length;qe<nt;qe++){let lt=He[qe];et(R,k,lt,lt.viewport)}}else Ce.length>0&&st(Ne,Ce,k,Z),Ke&&Ye.render(k),et(R,k,Z)}U!==null&&L===0&&(re.updateMultisampleRenderTarget(U),re.updateRenderTargetMipmap(U)),te&&v.end(T),k.isScene===!0&&k.onAfterRender(T,k,Z),Ee.resetDefaultState(),F=-1,z=null,_.pop(),_.length>0?(A=_[_.length-1],re.setTextureUnits(A.state.textureUnits),pe===!0&&Ue.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,D.pop(),D.length>0?R=D[D.length-1]:R=null,m!==null&&m.renderEnd()};function ze(k,Z,se,te){if(k.visible===!1)return;if(k.layers.test(Z.layers)){if(k.isGroup)se=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(Z);else if(k.isLightProbeGrid)A.pushLightProbeGrid(k);else if(k.isLight)A.pushLight(k),k.castShadow&&A.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||k.intersectsFrustum(de)){te&&Le.setFromMatrixPosition(k.matrixWorld).applyMatrix4(ve);let Ne=he.update(k),Ce=k.material;Ce.visible&&R.push(k,Ne,Ce,se,Le.z,null,Z)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||k.intersectsFrustum(de))){let Ne=he.update(k),Ce=k.material;if(te&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Le.copy(k.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Le.copy(Ne.boundingSphere.center)),Le.applyMatrix4(k.matrixWorld).applyMatrix4(ve)),Array.isArray(Ce)){let He=Ne.groups;for(let qe=0,nt=He.length;qe<nt;qe++){let lt=He[qe],Ve=Ce[lt.materialIndex];Ve&&Ve.visible&&R.push(k,Ne,Ve,se,Le.z,lt,Z)}}else Ce.visible&&R.push(k,Ne,Ce,se,Le.z,null,Z)}}let Ie=k.children;for(let Ne=0,Ce=Ie.length;Ne<Ce;Ne++)ze(Ie[Ne],Z,se,te)}function et(k,Z,se,te){let{opaque:ne,transmissive:Ie,transparent:Ne}=k;A.setupLightsView(se),pe===!0&&Ue.setGlobalState(T.clippingPlanes,se),te&&N.viewport(B.copy(te)),ne.length>0&&rt(ne,Z,se),Ie.length>0&&rt(Ie,Z,se),Ne.length>0&&rt(Ne,Z,se),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function st(k,Z,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[te.id]===void 0){let Ve=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[te.id]=new Rt(1,1,{generateMipmaps:!0,type:Ve?_t:Pn,minFilter:on,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ie=A.state.transmissionRenderTarget[te.id],Ne=te.viewport||B;Ie.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let Ce=T.getRenderTarget(),He=T.getActiveCubeFace(),qe=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(V),$=T.getClearAlpha(),$<1&&T.setClearColor(16777215,.5),T.clear(),Ke&&Ye.render(se);let nt=T.toneMapping;T.toneMapping=In;let lt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),A.setupLightsView(te),pe===!0&&Ue.setGlobalState(T.clippingPlanes,te),rt(k,se,te),re.updateMultisampleRenderTarget(Ie),re.updateRenderTargetMipmap(Ie),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Et=0,qt=Z.length;Et<qt;Et++){let Ut=Z[Et],{object:Lt,geometry:hn,material:Fe,group:gn}=Ut;if(Fe.side===tn&&Lt.layers.test(te.layers)){let mt=Fe.side;Fe.side=yn,Fe.needsUpdate=!0,pt(Lt,se,te,hn,Fe,gn),Fe.side=mt,Fe.needsUpdate=!0,Ve=!0}}Ve===!0&&(re.updateMultisampleRenderTarget(Ie),re.updateRenderTargetMipmap(Ie))}T.setRenderTarget(Ce,He,qe),T.setClearColor(V,$),lt!==void 0&&(te.viewport=lt),T.toneMapping=nt}function rt(k,Z,se){let te=Z.isScene===!0?Z.overrideMaterial:null;for(let ne=0,Ie=k.length;ne<Ie;ne++){let Ne=k[ne],{object:Ce,geometry:He,group:qe}=Ne,nt=Ne.material;nt.allowOverride===!0&&te!==null&&(nt=te),Ce.layers.test(se.layers)&&pt(Ce,Z,se,He,nt,qe)}}function pt(k,Z,se,te,ne,Ie){m!==null&&ne.isNodeMaterial&&m.setObject(k,ne),k.onBeforeRender(T,Z,se,te,ne,Ie),k.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ne.onBeforeRender(T,Z,se,te,k,Ie),ne.transparent===!0&&ne.side===tn&&ne.forceSinglePass===!1?(ne.side=yn,ne.needsUpdate=!0,T.renderBufferDirect(se,Z,te,ne,k,Ie),ne.side=Xi,ne.needsUpdate=!0,T.renderBufferDirect(se,Z,te,ne,k,Ie),ne.side=tn):T.renderBufferDirect(se,Z,te,ne,k,Ie),k.onAfterRender(T,Z,se,te,ne,Ie)}function Nt(k,Z,se){Z.isScene!==!0&&(Z=me);let te=Q.get(k),ne=A.state.lights,Ie=A.state.shadowsArray,Ne=ne.state.version,Ce=be.getParameters(k,ne.state,Ie,Z,se,A.state.lightProbeGridArray),He=be.getProgramCacheKey(Ce),qe=te.programs;te.environment=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?Z.environment:null,te.fog=Z.fog;let nt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap;te.envMap=xe.get(k.envMap||te.environment,nt),te.envMapRotation=te.environment!==null&&k.envMap===null?Z.environmentRotation:k.envMapRotation,qe===void 0&&(k.addEventListener("dispose",wn),qe=new Map,te.programs=qe);let lt=qe.get(He);if(lt!==void 0){if(te.currentProgram===lt&&te.lightsStateVersion===Ne)return nn(k,Ce),lt}else Ce.uniforms=be.getUniforms(k),m!==null&&k.isNodeMaterial&&m.build(k,se,Ce),k.onBeforeCompile(Ce,T),lt=be.acquireProgram(Ce,He),qe.set(He,lt),te.uniforms=Ce.uniforms;let Ve=te.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ve.clippingPlanes=Ue.uniform),nn(k,Ce),te.needsLights=cp(k),te.lightsStateVersion=Ne,te.needsLights&&(Ve.ambientLightColor.value=ne.state.ambient,Ve.lightProbe.value=ne.state.probe,Ve.sunLights.value=ne.state.sun,Ve.sunLightShadows.value=ne.state.sunShadow,Ve.directionalLights.value=ne.state.directional,Ve.directionalLightShadows.value=ne.state.directionalShadow,Ve.spotLights.value=ne.state.spot,Ve.spotLightShadows.value=ne.state.spotShadow,Ve.rectAreaLights.value=ne.state.rectArea,Ve.ltc_1.value=ne.state.rectAreaLTC1,Ve.ltc_2.value=ne.state.rectAreaLTC2,Ve.pointLights.value=ne.state.point,Ve.pointLightShadows.value=ne.state.pointShadow,Ve.hemisphereLights.value=ne.state.hemi,Ve.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ve.sunShadowCascade.value=ne.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ne.state.spotLightMatrix,Ve.spotLightMap.value=ne.state.spotLightMap,Ve.pointShadowMatrix.value=ne.state.pointShadowMatrix),te.lightProbeGrid=A.state.lightProbeGridArray.length>0,te.currentProgram=lt,te.uniformsList=null,lt}function yt(k){if(k.uniformsList===null){let Z=k.currentProgram.getUniforms();k.uniformsList=mr.seqWithValue(Z.seq,k.uniforms)}return k.uniformsList}function nn(k,Z){let se=Q.get(k);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function sn(k,Z){if(k.length===0)return null;if(k.length===1)return k[0].texture!==null?k[0]:null;S.setFromMatrixPosition(Z.matrixWorld);for(let se=0,te=k.length;se<te;se++){let ne=k[se];if(ne.texture!==null&&ne.boundingBox.containsPoint(S))return ne}return null}function cn(k,Z,se,te,ne){Z.isScene!==!0&&(Z=me),re.resetTextureUnits();let Ie=Z.fog,Ne=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Z.environment:null,Ce=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ut.workingColorSpace,He=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,qe=xe.get(te.envMap||Ne,He),nt=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,lt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ve=!!se.morphAttributes.position,Et=!!se.morphAttributes.normal,qt=!!se.morphAttributes.color,Ut=In;te.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ut=T.toneMapping);let Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,hn=Lt!==void 0?Lt.length:0,Fe=Q.get(te),gn=A.state.lights;if(pe===!0&&(Te===!0||k!==z)){let Dt=k===z&&te.id===F;Ue.setState(te,k,Dt)}let mt=!1;te.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==gn.state.version||Fe.outputColorSpace!==Ce||ne.isBatchedMesh&&Fe.batching===!1||!ne.isBatchedMesh&&Fe.batching===!0||ne.isBatchedMesh&&Fe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Fe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Fe.instancing===!1||!ne.isInstancedMesh&&Fe.instancing===!0||ne.isSkinnedMesh&&Fe.skinning===!1||!ne.isSkinnedMesh&&Fe.skinning===!0||ne.isInstancedMesh&&Fe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Fe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Fe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Fe.instancingMorph===!1&&ne.morphTexture!==null||Fe.envMap!==qe||te.fog===!0&&Fe.fog!==Ie||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Ue.numPlanes||Fe.numIntersection!==Ue.numIntersection)||Fe.vertexAlphas!==nt||Fe.vertexTangents!==lt||Fe.morphTargets!==Ve||Fe.morphNormals!==Et||Fe.morphColors!==qt||Fe.toneMapping!==Ut||Fe.morphTargetsCount!==hn||!!Fe.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(mt=!0):(mt=!0,Fe.__version=te.version);let kn=Fe.currentProgram;mt===!0&&(kn=Nt(te,Z,ne),m&&te.isNodeMaterial&&m.onUpdateProgram(te,kn,Fe));let ri=!1,Di=!1,Ns=!1,Pt=kn.getUniforms(),Wt=Fe.uniforms;if(N.useProgram(kn.program)&&(ri=!0,Di=!0,Ns=!0),te.id!==F&&(F=te.id,Di=!0),Fe.needsLights){let Dt=sn(A.state.lightProbeGridArray,ne);Fe.lightProbeGrid!==Dt&&(Fe.lightProbeGrid=Dt,Di=!0)}if(ri||z!==k){N.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Pt.setValue(X,"projectionMatrix",k.projectionMatrix),Pt.setValue(X,"viewMatrix",k.matrixWorldInverse);let Ni=Pt.map.cameraPosition;Ni!==void 0&&Ni.setValue(X,Ae.setFromMatrixPosition(k.matrixWorld)),H.logarithmicDepthBuffer&&Pt.setValue(X,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Pt.setValue(X,"isOrthographic",k.isOrthographicCamera===!0),z!==k&&(z=k,Di=!0,Ns=!0)}if(Fe.needsLights&&(gn.state.sunShadowMap.length>0&&Pt.setValue(X,"sunShadowMap",gn.state.sunShadowMap,re),gn.state.directionalShadowMap.length>0&&Pt.setValue(X,"directionalShadowMap",gn.state.directionalShadowMap,re),gn.state.spotShadowMap.length>0&&Pt.setValue(X,"spotShadowMap",gn.state.spotShadowMap,re),gn.state.pointShadowMap.length>0&&Pt.setValue(X,"pointShadowMap",gn.state.pointShadowMap,re)),ne.isSkinnedMesh){Pt.setOptional(X,ne,"bindMatrix"),Pt.setOptional(X,ne,"bindMatrixInverse");let Dt=ne.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Pt.setValue(X,"boneTexture",Dt.boneTexture,re))}ne.isBatchedMesh&&(Pt.setOptional(X,ne,"batchingTexture"),Pt.setValue(X,"batchingTexture",ne._matricesTexture,re),Pt.setOptional(X,ne,"batchingIdTexture"),Pt.setValue(X,"batchingIdTexture",ne._indirectTexture,re),Pt.setOptional(X,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Pt.setValue(X,"batchingColorTexture",ne._colorsTexture,re));let Fi=se.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Y.update(ne,se,kn),(Di||Fe.receiveShadow!==ne.receiveShadow)&&(Fe.receiveShadow=ne.receiveShadow,Pt.setValue(X,"receiveShadow",ne.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Z.environment!==null&&(Wt.envMapIntensity.value=Z.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=ev()),Di){if(Pt.setValue(X,"toneMappingExposure",T.toneMappingExposure),Fe.needsLights&&ql(Wt,Ns),Ie&&te.fog===!0&&De.refreshFogUniforms(Wt,Ie),De.refreshMaterialUniforms(Wt,te,G,O,A.state.transmissionRenderTarget[k.id]),Fe.needsLights&&Fe.lightProbeGrid){let Dt=Fe.lightProbeGrid;Wt.probesSH.value=Dt.texture,Wt.probesMin.value.copy(Dt.boundingBox.min),Wt.probesMax.value.copy(Dt.boundingBox.max),Wt.probesResolution.value.copy(Dt.resolution)}mr.upload(X,yt(Fe),Wt,re)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(mr.upload(X,yt(Fe),Wt,re),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Pt.setValue(X,"center",ne.center),Pt.setValue(X,"modelViewMatrix",ne.modelViewMatrix),Pt.setValue(X,"normalMatrix",ne.normalMatrix),Pt.setValue(X,"modelMatrix",ne.matrixWorld),te.uniformsGroups!==void 0){let Dt=te.uniformsGroups;for(let Ni=0,Us=Dt.length;Ni<Us;Ni++){let Zh=Dt[Ni];ue.update(Zh,kn),ue.bind(Zh,kn)}}return kn}function ql(k,Z){k.ambientLightColor.needsUpdate=Z,k.lightProbe.needsUpdate=Z,k.sunLights.needsUpdate=Z,k.sunLightShadows.needsUpdate=Z,k.directionalLights.needsUpdate=Z,k.directionalLightShadows.needsUpdate=Z,k.pointLights.needsUpdate=Z,k.pointLightShadows.needsUpdate=Z,k.spotLights.needsUpdate=Z,k.spotLightShadows.needsUpdate=Z,k.rectAreaLights.needsUpdate=Z,k.hemisphereLights.needsUpdate=Z}function cp(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(k,Z,se){let te=Q.get(k);te.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),Q.get(k.texture).__webglTexture=Z,Q.get(k.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,Z){let se=Q.get(k);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(k,Z=0,se=0){U=k,I=Z,L=se;let te=null,ne=!1,Ie=!1;if(k){let Ce=Q.get(k);if(Ce.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(X.FRAMEBUFFER,Ce.__webglFramebuffer),B.copy(k.viewport),q.copy(k.scissor),W=k.scissorTest,N.viewport(B),N.scissor(q),N.setScissorTest(W),F=-1;return}else if(Ce.__webglFramebuffer===void 0)re.setupRenderTarget(k);else if(Ce.__hasExternalTextures)re.rebindTextures(k,Q.get(k.texture).__webglTexture,Q.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let nt=k.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&Q.has(nt)&&(k.width!==nt.image.width||k.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(k)}}let He=k.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ie=!0);let qe=Q.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(qe[Z])?te=qe[Z][se]:te=qe[Z],ne=!0):k.samples>0&&re.useMultisampledRTT(k)===!1?te=Q.get(k).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[se]:te=qe,B.copy(k.viewport),q.copy(k.scissor),W=k.scissorTest}else B.copy(ie).multiplyScalar(G).floor(),q.copy(fe).multiplyScalar(G).floor(),W=Me;if(se!==0&&(te=E),N.bindFramebuffer(X.FRAMEBUFFER,te)&&N.drawBuffers(k,te),N.viewport(B),N.scissor(q),N.setScissorTest(W),ne){let Ce=Q.get(k.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ce.__webglTexture,se)}else if(Ie){let Ce=Z;for(let He=0;He<k.textures.length;He++){let qe=Q.get(k.textures[He]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+He,qe.__webglTexture,se,Ce)}}else if(k!==null&&se!==0){let Ce=Q.get(k.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,se)}F=-1};function Yh(k){let Z=Q.get(k);return(Z.__readFormat!==k.format||Z.__readType!==k.type)&&(Z.__readFormat=k.format,Z.__readType=k.type,Z.__formatReadable=H.textureFormatReadable(k.format),Z.__typeReadable=H.textureTypeReadable(k.type)),Z}this.readRenderTargetPixels=function(k,Z,se,te,ne,Ie,Ne,Ce=0){if(!(k&&k.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He){N.bindFramebuffer(X.FRAMEBUFFER,He);try{let qe=k.textures[Ce],nt=qe.format,lt=qe.type;k.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);let Ve=Yh(qe);if(Ve.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=k.width-te&&se>=0&&se<=k.height-ne&&X.readPixels(Z,se,te,ne,ge.convert(nt),ge.convert(lt),Ie)}finally{let qe=U!==null?Q.get(U).__webglFramebuffer:null;N.bindFramebuffer(X.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(k,Z,se,te,ne,Ie,Ne,Ce=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Q.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ne!==void 0&&(He=He[Ne]),He)if(Z>=0&&Z<=k.width-te&&se>=0&&se<=k.height-ne){N.bindFramebuffer(X.FRAMEBUFFER,He);let qe=k.textures[Ce],nt=qe.format,lt=qe.type;k.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ce);let Ve=Yh(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.bufferData(X.PIXEL_PACK_BUFFER,Ie.byteLength,X.STREAM_READ),X.readPixels(Z,se,te,ne,ge.convert(nt),ge.convert(lt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let qt=U!==null?Q.get(U).__webglFramebuffer:null;N.bindFramebuffer(X.FRAMEBUFFER,qt);let Ut=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Ku(X,Ut,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Et),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ie),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Et),X.deleteSync(Ut),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,Z=null,se=0){let te=Math.pow(2,-se),ne=Math.floor(k.image.width*te),Ie=Math.floor(k.image.height*te),Ne=Z!==null?Z.x:0,Ce=Z!==null?Z.y:0;re.setTexture2D(k,0),X.copyTexSubImage2D(X.TEXTURE_2D,se,0,0,Ne,Ce,ne,Ie),N.unbindTexture()},this.copyTextureToTexture=function(k,Z,se=null,te=null,ne=0,Ie=0){let Ne,Ce,He,qe,nt,lt,Ve,Et,qt,Ut=k.isCompressedTexture?k.mipmaps[Ie]:k.image;if(se!==null)Ne=se.max.x-se.min.x,Ce=se.max.y-se.min.y,He=se.isBox3?se.max.z-se.min.z:1,qe=se.min.x,nt=se.min.y,lt=se.isBox3?se.min.z:0;else{let Wt=Math.pow(2,-ne);Ne=Math.floor(Ut.width*Wt),Ce=Math.floor(Ut.height*Wt),k.isDataArrayTexture?He=Ut.depth:k.isData3DTexture?He=Math.floor(Ut.depth*Wt):He=1,qe=0,nt=0,lt=0}te!==null?(Ve=te.x,Et=te.y,qt=te.z):(Ve=0,Et=0,qt=0);let Lt=ge.convert(Z.format),hn=ge.convert(Z.type),Fe;Z.isData3DTexture?(re.setTexture3D(Z,0),Fe=X.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(re.setTexture2DArray(Z,0),Fe=X.TEXTURE_2D_ARRAY):(re.setTexture2D(Z,0),Fe=X.TEXTURE_2D),N.activeTexture(X.TEXTURE0),N.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(X.UNPACK_ALIGNMENT,Z.unpackAlignment);let gn=N.getParameter(X.UNPACK_ROW_LENGTH),mt=N.getParameter(X.UNPACK_IMAGE_HEIGHT),kn=N.getParameter(X.UNPACK_SKIP_PIXELS),ri=N.getParameter(X.UNPACK_SKIP_ROWS),Di=N.getParameter(X.UNPACK_SKIP_IMAGES);N.pixelStorei(X.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(X.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(X.UNPACK_SKIP_ROWS,nt),N.pixelStorei(X.UNPACK_SKIP_IMAGES,lt);let Ns=k.isDataArrayTexture||k.isData3DTexture,Pt=Z.isDataArrayTexture||Z.isData3DTexture;if(k.isDepthTexture){let Wt=Q.get(k),Fi=Q.get(Z),Dt=Q.get(Wt.__renderTarget),Ni=Q.get(Fi.__renderTarget);N.bindFramebuffer(X.READ_FRAMEBUFFER,Dt.__webglFramebuffer),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Us=0;Us<He;Us++)Ns&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(k).__webglTexture,ne,lt+Us),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Q.get(Z).__webglTexture,Ie,qt+Us)),X.blitFramebuffer(qe,nt,Ne,Ce,Ve,Et,Ne,Ce,X.DEPTH_BUFFER_BIT,X.NEAREST);N.bindFramebuffer(X.READ_FRAMEBUFFER,null),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ne!==0||k.isRenderTargetTexture||Q.has(k)){let Wt=Q.get(k),Fi=Q.get(Z);N.bindFramebuffer(X.READ_FRAMEBUFFER,g),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,x);for(let Dt=0;Dt<He;Dt++)Ns?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Wt.__webglTexture,ne,lt+Dt):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Wt.__webglTexture,ne),Pt?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Fi.__webglTexture,Ie,qt+Dt):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Fi.__webglTexture,Ie),ne!==0?X.blitFramebuffer(qe,nt,Ne,Ce,Ve,Et,Ne,Ce,X.COLOR_BUFFER_BIT,X.NEAREST):Pt?X.copyTexSubImage3D(Fe,Ie,Ve,Et,qt+Dt,qe,nt,Ne,Ce):X.copyTexSubImage2D(Fe,Ie,Ve,Et,qe,nt,Ne,Ce);N.bindFramebuffer(X.READ_FRAMEBUFFER,null),N.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Pt?k.isDataTexture||k.isData3DTexture?X.texSubImage3D(Fe,Ie,Ve,Et,qt,Ne,Ce,He,Lt,hn,Ut.data):Z.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Ie,Ve,Et,qt,Ne,Ce,He,Lt,Ut.data):X.texSubImage3D(Fe,Ie,Ve,Et,qt,Ne,Ce,He,Lt,hn,Ut):k.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ie,Ve,Et,Ne,Ce,Lt,hn,Ut.data):k.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ie,Ve,Et,Ut.width,Ut.height,Lt,Ut.data):X.texSubImage2D(X.TEXTURE_2D,Ie,Ve,Et,Ne,Ce,Lt,hn,Ut);N.pixelStorei(X.UNPACK_ROW_LENGTH,gn),N.pixelStorei(X.UNPACK_IMAGE_HEIGHT,mt),N.pixelStorei(X.UNPACK_SKIP_PIXELS,kn),N.pixelStorei(X.UNPACK_SKIP_ROWS,ri),N.pixelStorei(X.UNPACK_SKIP_IMAGES,Di),Ie===0&&Z.generateMipmaps&&X.generateMipmap(Fe),N.unbindTexture()},this.initRenderTarget=function(k){Q.get(k).__webglFramebuffer===void 0&&re.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?re.setTextureCube(k,0):k.isData3DTexture?re.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?re.setTexture2DArray(k,0):re.setTexture2D(k,0),N.unbindTexture()},this.resetState=function(){I=0,L=0,U=null,N.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Lf=384,Df=320,ws=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`,tv="varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }";function Uf(n,{nx:e,ny:t,hero:i,stiff:s=90,damp:r=11,sweep:a=.45,grain:o=.2,magnet:c="float swell(float d, float t){ return exp(-d*d*2.2)*(.55+.45*cos(d*7.-t*3.2)); }"}){let l=n.extensions.has("OES_texture_float_linear")&&n.extensions.has("EXT_color_buffer_float"),f=()=>new Rt(e,t,{type:l?Dn:_t,format:Yt,minFilter:on,magFilter:At,generateMipmaps:!0,depthBuffer:!1}),d=f(),u=f(),p=()=>{let b=document.createElement("canvas");b.width=Lf,b.height=Df;let m=new Zr(b);return m.colorSpace=ti,m.generateMipmaps=!0,m.minFilter=on,{c:b,g:b.getContext("2d",{willReadFrequently:!1}),t:m}},w=p(),P=p(),y=0,h=0,M=-99,C=0,S=0,R=0,A={S:{value:null},A:{value:w.t},B:{value:P.t},ra:{value:new ft(.5,.5,1,1)},rb:{value:new ft(.5,.5,1,1)},ha:{value:1},hb:{value:1},age:{value:99},dt:{value:.016},t:{value:0},tint:{value:0},down:{value:0},m:{value:new ft(-9,-9,0,.2)},size:{value:new $e(1,1)},snap:{value:1}},D=new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:A,vertexShader:tv,fragmentShader:`precision highp float; varying vec2 uv0; uniform sampler2D S,A,B; uniform vec4 ra,rb,m; uniform float ha,hb,age,dt,t,down,snap; uniform vec2 size;
    float rnd(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    ${i}
    ${c}
    vec2 look(sampler2D T, vec4 r, float h){ vec2 q=(uv0-r.xy)/r.zw, o=h>.5?hero(q*vec2(${(Lf/Df).toFixed(3)},1.),t):texture2D(T,q*.5+.5).rg; return h<.5&&(abs(q.x)>1.||abs(q.y)>1.)?vec2(0.):o; }
    void main(){ vec4 s=texture2D(S,uv0); vec2 px=(uv0-m.xy)*size; vec2 qb=(uv0-rb.xy)/rb.zw;
      float wait=.05+${o.toFixed(2)}*rnd(floor(uv0*vec2(${e}.,${t}.)))+${a.toFixed(2)}*clamp(length(qb)*.6,0.,1.); vec2 g=(age>wait||snap>.5)?look(B,rb,hb):look(A,ra,ha);
      float d=length(px)/m.w; g.x+=m.z*swell(d,t)*(1.-.45*g.x); g.x*=1.-down;
      if(snap>.5){ gl_FragColor=vec4(g.x,0.,g.y,m.z*exp(-d*d)); return; }
      float h=s.r,v=s.g; for(int i=0;i<3;i++){ float e=dt/3.; v+=((g.x-h)*${s.toFixed(1)}-v*${r.toFixed(1)})*e; h+=v*e; } if(h<0.){ h=0.; v*=-.3; }
      gl_FragColor=vec4(h,v,mix(s.b,g.y,1.-exp(-dt*24.)),m.z*exp(-d*d)); }`}),_=new Gt,v=new Si,T=new ot(new Bt(2,2),D);return T.frustumCulled=!1,_.add(T),{get texture(){return d.texture},get which(){return y},get power(){return S},get clock(){return C},get age(){return C-M},get down(){return R},show(b,m){if(!(b===y&&!m)){if(y){let E=w;w=P,P=E}h=y,y=b,A.A.value=w.t,A.B.value=P.t,A.ha.value=h?0:1,A.hb.value=b?0:1,A.ra.value.copy(A.rb.value),M=m?C-99:C,m&&(A.snap.value=1)}},place(b,m,E,g){A.rb.value.set(b,m,E,g)},size(b,m){A.size.value.set(b,m)},step(b,{x:m=-9,y:E=-9,near:g=!1,radius:x=.2,strength:I=.7,down:L=!1,still:U=!1}){b=Math.min(b,.09),U||(C+=b),S+=((g&&!L?I:0)-S)*(1-Math.exp(-(g?7:3)*b)),R+=((L?1:0)-R)*(1-Math.exp(-(L?16:9)*b)),A.t.value=C,A.age.value=C-M,A.dt.value=b,A.down.value=R,A.m.value.set(m,E,S,x),U&&(A.snap.value=1),A.S.value=d.texture,n.setRenderTarget(u),n.render(_,v),n.setRenderTarget(null);let F=d;d=u,u=F,A.snap.value=0},dispose(){d.dispose(),u.dispose(),w.t.dispose(),P.t.dispose(),D.dispose(),T.geometry.dispose()}}}var Ff=21;function mh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<Ff){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(Ff=a*1.2,e(t=0),o=.25,r=0))}}var Nf=[1,.8,.62,.5];function Of(n,{reduced:e=!1},t){let i=new Ji({canvas:n,antialias:!0,alpha:!0,powerPreference:"high-performance"});i.setClearColor(0,0);let s={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},r=!1,a=!1,o=!1,c=0,l=3,f=-9,d=t(i,s),u=mh(Nf.length,y=>{s.scale=Nf[y],p()});function p(){s.W=n.clientWidth,s.H=n.clientHeight,!(!s.W||!s.H)&&(i.setPixelRatio(Math.min(devicePixelRatio||1,2)*s.scale),i.setSize(s.W,s.H,!1),d.resize(i.getPixelRatio()),l=3)}function w(y){if(o)return;requestAnimationFrame(w);let h=(y-c)/1e3||.016;if(c=y,!r||!a||document.hidden||!s.W||e&&l<=0)return;l--;let M=Math.min(h,.09);e||(s.clock+=M);let C=1-Math.exp(-3*M),S=1-Math.exp(-3.2*M);for(let R in s.area)s.area[R]+=(s.aim[R]-s.area[R])*(e?1:C);s.sx+=(s.mx-s.sx)*S,s.sy+=(s.my-s.sy)*S,d.render(M,s.near&&!s.down&&s.clock-f<2.6),e||u(h)}let P=new ResizeObserver(p);return P.observe(n),{start(){p(),Object.assign(s.area,s.aim),d.show(s.which,!0),r=!0,requestAnimationFrame(w)},show(y){y!==s.which&&(s.which=y,d.show(y,e),l=3)},visible(y){a=y,y&&(l=Math.max(l,2))},frame(y,h,M,C,S){Object.assign(s.aim,{x:y,y:h,w:M,h:C}),(S||!r)&&Object.assign(s.area,s.aim),d.frame?.(),l=Math.max(l,2)},mouse(y,h,M){s.mx=y,s.my=h,s.near=M,f=s.clock},away(){s.near=!1},drop(y){e||(s.down=y)},dispose(){o=!0,P.disconnect(),d.dispose(),i.dispose(),i.forceContextLoss()},calm(...y){d.calm?.(...y),l=Math.max(l,2)},name(y){d.name?.(y),l=Math.max(l,2)},scroll(y){s.scroll=y},get which(){return s.which},get state(){return{dropped:s.down,scale:s.scale,size:[s.W,s.H],...d.state?.()}}}}var fa="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",El=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`,nv=`
  vec2 hero(vec2 p, float t){ float a=atan(p.y,p.x), l=length(p*vec2(.96,1.16)); float R=.95+.010*sin(a*2.+t*.31)+.007*sin(a*3.-t*.23)+.012*sin(t*.5); return vec2(clamp(smoothstep(R+.16,R-.44,l)*1.02,0.,1.),0.); }`,iv=`
    float oval(vec2 p){ return length(p*vec2(1.,1.25)); }
    float comb(vec2 p){ float k=47.; p+=vec2(.008*sin(p.y*9.+t*.6),.008*sin(p.x*8.-t*.5)); float a=cos(p.x*k), b=cos((p.x*.5+p.y*.8660254)*k), c=cos((p.x*.5-p.y*.8660254)*k); return max(0.,(a+b+c+1.5)/4.5); }
    float crown(vec2 p, float f){ return f*f*.10+pow(comb(p),mix(1.4,3.6,f))*f*(.35+.65*f)*.30; }
    float form(float id, vec2 p, float k){ float h=0., l=length(p), o=oval(p);
      // Krish Sharma: a crown of spikes
      if(id<.5) h=crown(p,(1.-smoothstep(.06,.86,o+.03*sin(t*.7+p.x*4.)))*(.88+.08*sin(t*.9)));
      // Constant Machines: an even grid, every one the same
      else if(id<1.5){ vec2 g=p/vec2(.150,.165), n=clamp(floor(g+.5),vec2(-4.,-2.),vec2(4.,2.)), d=(p-n*vec2(.150,.165))/.157; h=k*(.165+.022*sin(t*1.5-n.x*.75))*pow(max(0.,1.-length(d)/.52),2.1); }
      // PointOne: one point
      else if(id<2.5) h=.47*k*pow(max(0.,1.-l/.36),3.2)+.040*exp(-l*l*9.);
      // Lab: rings that keep moving out from the middle
      else if(id<3.5){ float a=.5+.5*cos(o*31.-t*1.7); h=.072*a*a*(1.-smoothstep(.56,.84,o))*smoothstep(.0,.10,o); }
      // Essays: lines, drawn across the way a pen would
      else if(id<4.5){ float a=.5+.5*cos((p.y+.035*sin(p.x*3.2+t*.35))*46.), pen=smoothstep(-.95,-.75,mix(-.95,1.05,k)-p.x); h=.052*a*a*(1.-smoothstep(.58,.84,o))*pen; }
      // About: still
      return h; }`,sv={liquid:{id:0,tilt:.98,near:.8,high:.03},mercury:{id:1,tilt:.98,near:.8,high:.03},night:{id:2,tilt:1.04,near:.8,high:.03}},kf=(n,{reduced:e,look:t="liquid"})=>Of(n,{reduced:e},(i,s)=>{let r=sv[t],a=s.small?192:320,o=s.small?160:266,c=1.62,l=c*o/a,f=new Gt,d=new Jt(24,1,.5,30),u=new jr,p=new $e,w=new An(new j(0,0,1),-.05),P=new j,y=Uf(i,{nx:a,ny:o,hero:nv,stiff:60,damp:10.5,sweep:.5,grain:0,magnet:"float swell(float d, float t){ return exp(-d*d*1.5)*.62; }"});y.size(2*c,2*l),y.place(.5,.5,1.2/2/c,1/2/l);let h=9,M={S:{value:y.texture},ext:{value:new $e(c,l)},m:{value:new ft(9,9,0,.5)},t:{value:0},calm:{value:0},fa:{value:0},fb:{value:0},k:{value:1},eye:{value:new j}},C=`uniform sampler2D S; uniform vec2 ext; uniform vec4 m; uniform float t,calm,fa,fb,k;
    ${ws}
    // x: how wet, z: the same thing seen from far away, which gives the pool its curve
    vec3 wet(vec2 p){ vec2 q=p/ext*.5+.5; return vec3(cubic(S,q,1).r,0.,cubic(S,q,4).r); }
    ${iv}
    float lipOf(vec3 w){ return 1.-pow(1.-clamp((w.x-.185)/.24,0.,1.),2.3); }
    float body(vec3 w){ return lipOf(w)*(.022+(.030+.060*smoothstep(.0,.35,w.z))*smoothstep(.15,1.,w.x)+.15*w.z); }
    float high(vec2 p, vec3 w){ float out0=1.-smoothstep(.0,.42,k), in1=smoothstep(.34,1.,k), h=0.; if(out0>0.&&k<1.) h+=form(fa,p,1.)*out0; if(in1>0.) h+=form(fb,p,in1)*(fb>3.5||(fb>.5&&fb<2.5)?1.:in1);
      vec2 d=(p-m.xy)/m.w; float f=clamp(exp(-dot(d,d)*1.5)*m.z,0.,1.); if(f>.004) h=max(h*(1.-f*.55),crown(p,f)); return body(w)+h*(1.-calm)*lipOf(w); }`,S=new dt({defines:{SKIN:r.id},uniforms:M,transparent:!0,vertexShader:`${C} varying vec2 vP; varying vec3 vW; void main(){ vP=position.xy; vec3 p=vec3(vP,high(vP,wet(vP))); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`precision highp float; ${C} varying vec2 vP; varying vec3 vW; uniform vec3 eye;
${fa}
      // A light as thin as a hair, but never thinner than a pixel, or it would break into dashes
      float line(float a, float at, float w){ float k=min(fwidth(a),.6), e=max(w*.35,k); return smoothstep(w+e,max(w-e*.4,0.),abs(a-at))*min(1.,w/max(k,.0001)*1.6); }
      // sp: 0 on the smooth body, 1 on whatever stands up from it
      #if SKIN==1
      // Mercury: a white room with one soft dark horizon and a window
      vec3 room(vec3 r, float inside, float sp){ float az=atan(r.y,r.x); vec3 l=mix(vec3(.30,.305,.315),vec3(.90,.905,.915),smoothstep(-.05,.95,r.z)); float ring=exp(-pow((r.z-.40-.06*cos(az+.6))/.17,2.)); l*=1.-ring*mix(.60+.26*cos(az-.9),.30,sp);
        float band=smoothstep(.60,.655,r.z)*(1.-smoothstep(.755,.80,r.z)); l+=(1.-sp)*vec3(2.6)*band*smoothstep(-.40,-.62,r.y+.10*r.x); float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.50,.80,r.z)); l*=1.-.86*sp*low*line(az,-.55,.34); l+=sp*low*vec3(2.4)*line(az,-2.50,.16);
        vec3 below=mix(vec3(.50,.50,.51),vec3(.26,.265,.275),inside); return mix(below,l,smoothstep(-.12,.10,r.z)); }
      #elif SKIN==2
      // Night: a long cold light behind, and a thin one down each side of every spike
      vec3 room(vec3 r, float inside, float sp){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; float low=smoothstep(-.45,-.05,r.z)*(1.-smoothstep(.30,.86,r.z))*smoothstep(.55,.95,inside); vec3 l=vec3(.010,.011,.014); vec2 g=(c-vec2(-.10,1.25))*vec2(.62,1.05); l+=vec3(5.4,5.7,6.4)*exp(-dot(g,g)*1.9)*mix(.17,.05,sp); float band=smoothstep(.56,.66,r.z)*(1.-smoothstep(.74,.82,r.z)); l+=(1.-sp)*vec3(1.5,1.6,1.8)*band*smoothstep(-.34,-.69,r.y+.10*r.x); l+=low*sp*(vec3(6.6,7.,8.)*line(az,-2.72,.10)+vec3(2.6,2.8,3.3)*line(az,-.30,.10)); return mix(l*.45,l,smoothstep(-.15,.08,r.z)); }
      #else
      // Black: a dim white studio, with one long window that runs along the front of the pool
      vec3 room(vec3 r, float inside, float sp){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; float fw=min(length(fwidth(c)),.5);
        vec3 l=vec3(.050,.052,.058)+vec3(.62,.63,.65)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.15,1.2,1.3)*pow(clamp(1.-length((c-vec2(-.25,1.05))*vec2(.55,.95)),0.,1.),1.7);
        l+=sp*vec3(4.2,4.15,4.05)*soft(c,vec2(-.95,.62),vec2(.40,.15),.04+fw);
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*sp*(vec3(9.,8.9,8.7)*line(az,-2.62,.13)+vec3(5.,5.2,5.6)*line(az,-.42,.09));
        float band=smoothstep(.60,.655,r.z)*(1.-smoothstep(.755,.80,r.z)); l+=(1.-sp)*vec3(7.0,7.0,7.1)*band*smoothstep(-.40,-.66,r.y+.10*r.x);
        vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }
      #endif
      void main(){ vec3 s=wet(vP); if(s.x<.171) discard; float e=.0025, E=.03, h=high(vP,s); vec3 wx=(wet(vP+vec2(E,0.))-wet(vP-vec2(E,0.)))*.5, wy=(wet(vP+vec2(0.,E))-wet(vP-vec2(0.,E)))*.5; float hx=high(vP+vec2(e,0.),s+wx*e/E)-h, hy=high(vP+vec2(0.,e),s+wy*e/E)-h;
        vec3 v=normalize(eye-vW), n=normalize(vec3(-hx,-hy,e)), nb=normalize(vec3(-(body(s+wx)-body(s-wx))/E*.5,-(body(s+wy)-body(s-wy))/E*.5,1.)); float sp=smoothstep(.006,.045,h-body(s)); n=normalize(mix(nb,n,sp)); if(dot(n,v)<.02) n=normalize(n+v*(.02-dot(n,v)));
        vec3 r=reflect(-v,n); float in0=smoothstep(.25,.8,s.z), rim=pow(1.-max(0.,dot(n,v)),5.), f=.055+.945*rim, deep=mix(.55,1.,smoothstep(.0,.16,h))*mix(.30,1.,smoothstep(.0,.030,h)); vec3 c;
        #if SKIN==1
          c=room(r,in0,sp)*mix(vec3(.80,.805,.815),vec3(1.),rim)*mix(.62,1.,deep)*.92;
        #elif SKIN==2
          c=vec3(.0025,.0028,.0035)+room(r,smoothstep(.15,.75,s.z),sp)*(f+.045)*2.6*deep*smoothstep(.004,.045,h);
        #else
          c=vec3(.0045,.005,.006)+room(r,in0,sp)*f*1.9*deep;
        #endif
        c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); gl_FragColor=vec4(c,smoothstep(.171,.184,s.x)); }`}),R=new dt({defines:{SKIN:r.id},uniforms:M,transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; uniform sampler2D S; uniform vec2 ext; varying vec2 vP; float at(vec2 p,float l){ return smoothstep(.10,.55,textureLod(S,p/ext*.5+.5,l).r); } void main(){ vec2 L=vec2(-.055,.070); float a=at(vP,2.)*.34+at(vP+L*.6,2.5)*.30+at(vP+L*1.5,3.5)*.26+at(vP+L*2.6,4.5)*.16; vec2 e=smoothstep(1.,.86,abs(vP)/ext); float k=e.x*e.y;
      #if SKIN==2
        float g=at(vP+vec2(0.,-.05),4.)*.6+at(vP,5.)*.4; gl_FragColor=vec4(vec3(.26,.28,.33),g*.16*k*(1.-a)); return;
      #endif
      gl_FragColor=vec4(.05,.05,.07,clamp(a,0.,.75)*k); }`}),A=new ot(new Bt(2*c,2*l),R),D=new ot(new Bt(2*c,2*l,s.small?260:460,s.small?216:382),S);return A.frustumCulled=D.frustumCulled=!1,D.renderOrder=1,f.add(A,D),{show(_,v){if(v){M.fa.value=M.fb.value=_,h=9,y.show(0,!0);return}M.k.value>.5&&(M.fa.value=M.fb.value),M.fb.value=_,h=0},resize(){d.aspect=s.W/s.H},render(_,v){let{W:T,H:b,area:m}=s,E=Math.tan(d.fov*Math.PI/360),g=Math.max(1.06/E*b/m.h,1.3/E*b/m.w)*r.near;h+=_,M.k.value=s.reduced?1:Wc.clamp(h/1.25,0,1);let x=s.sx*.1,I=r.tilt+s.sy*.05;d.up.set(0,0,1),d.position.set(Math.sin(x)*Math.sin(I)*g,-Math.cos(x)*Math.sin(I)*g,Math.cos(I)*g),d.lookAt(0,0,r.high),d.setViewOffset(T,b,T/2-(m.x+m.w/2),b/2-(m.y+m.h/2),T,b),d.updateMatrixWorld(),p.set(s.mx,-s.my),u.setFromCamera(p,d);let L=u.ray.intersectPlane(w,P);if(y.step(_,{x:L?P.x/c/2+.5:-9,y:L?P.y/l/2+.5:-9,near:v&&!!L,radius:.46,strength:.5,still:s.reduced}),L){let U=1-Math.exp(-9*_);M.m.value.x+=(P.x-M.m.value.x)*U,M.m.value.y+=(P.y-M.m.value.y)*U}M.m.value.z=y.power*2,M.t.value=y.clock,M.calm.value+=((s.down?1:0)-M.calm.value)*(1-Math.exp(-(s.down?14:4)*_)),M.eye.value.copy(d.position),M.S.value=y.texture,i.setRenderTarget(null),i.render(f,d)},state:()=>({power:+y.power.toFixed(2),form:M.fb.value,k:+M.k.value.toFixed(2),calm:+M.calm.value.toFixed(2)}),dispose(){y.dispose();for(let _ of[A,D])_.geometry.dispose();S.dispose(),R.dispose()}}});var gh={liquid:"Black",mercury:"Mercury",night:"Night"};function Bf(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l}){n.innerHTML=`<canvas id="pool" aria-hidden="true"></canvas><div class="cards">${i.map((O,G)=>`<section class="scene" aria-label="${O.name}"><h${G?2:1} class="huge">${O.id?`<a href="#${O.id}">${O.name}</a>`:O.name}</h${G?2:1}><div class="foot"><p>${O.text}</p><div class="acts">${O.acts.map(([J,ce])=>`<a class="more" href="${ce}">${J}</a>`).join("")}</div></div></section>`).join("")}</div><button class="down">Scroll</button><div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(gh).map(O=>`<button data-mat="${O}" aria-label="${gh[O]}" title="${gh[O]}"></button>`).join("")}</div>`;let f=[...n.querySelectorAll(".scene")],d=[...n.querySelectorAll(".mats button")],u=n.querySelector(".down"),p=i.length-1,w=-1,P=null,y=!0,h=1,M=1,C=0;function S(){return h=n.clientWidth,M=n.clientHeight,l()?[h*.16,M*.24,h*.68,M*.74]:c()?[-h*.13,M*.265,h*1.26,M*.44]:[h*.08,M*.2,h*.84,M*.74]}let R=O=>P?.frame(...S(),O);function A(O){s=O;for(let ce of d)ce.setAttribute("aria-pressed",ce.dataset.mat===O);o(O),P?.dispose();let G=n.querySelector("canvas"),J=G.cloneNode();J.classList.remove("ready"),G.replaceWith(J);try{P=kf(J,{reduced:e,look:O})}catch(ce){console.warn("No 3D graphics here, so the page is words only.",ce.message),P=null}n.classList.toggle("flat",!P),P&&(P.show(Math.max(0,w)),R(!0),P.visible(y),P.start(),requestAnimationFrame(()=>requestAnimationFrame(()=>J.classList.add("ready"))))}function D(O,G){if(O=Math.max(0,Math.min(p,O)),O===w)return!1;let J=O<w;return w=O,n.classList.toggle("back",J),n.classList.toggle("quick",!!G),f.forEach((ce,ie)=>{ce.classList.toggle("on",ie===O),ce.classList.toggle("past",ie<O),ce.inert=ie!==O}),u.classList.toggle("on",!O),u.tabIndex=O?-1:0,P?.show(O),a(O),!0}let _=O=>D(w+O),v=0,T=0,b=0,m=0,E=O=>{if(!y||O.ctrlKey)return;O.preventDefault();let G=performance.now(),J=O.deltaMode===1?O.deltaY*32:O.deltaMode===2?O.deltaY*M:O.deltaY,ce=Math.abs(J),ie=G-T>140,fe=ce>m*1.35+3,Me=ce>=60&&Math.abs(ce-m)<.5;if(T=G,m=ce,G-b<620){v=0;return}if(ie&&(v=0),!ie&&!fe&&!Me&&!v||(v+=J,Math.abs(v)<28))return;let de=Math.sign(v);v=0,_(de)&&(b=G)},g=O=>P?.mouse(O.clientX/h*2-1,O.clientY/M*2-1,y),x=null,I=0,L=0,U=()=>{clearTimeout(L),I=performance.now(),P?.drop(!0)},F=O=>{if(!I)return;let G=O-(performance.now()-I);I=0,L=setTimeout(()=>P?.drop(!1),Math.max(0,G))},z=O=>{!y||!O.isPrimary||O.pointerType==="mouse"&&O.button||O.target.closest("a,button,p")||(x={id:O.pointerId,x:O.clientX,y:O.clientY,done:!1,far:0},O.pointerType==="mouse"?U():g(O))},B=O=>{if(g(O),!x||O.pointerId!==x.id||O.pointerType==="mouse")return;let G=O.clientX-x.x,J=O.clientY-x.y;x.far=Math.max(x.far,Math.hypot(G,J)),!x.done&&Math.abs(J)>36&&Math.abs(J)>Math.abs(G)*1.1&&(x.done=!0,P?.away(),_(J<0?1:-1))},q=O=>{if(F(500),O.pointerType!=="mouse"&&P?.away(),!x)return;let G=x;x=null,O.type==="pointerup"&&O.pointerType!=="mouse"&&G.far<9&&(U(),F(1e3))},W=()=>P?.away(),V=O=>{if(!y||O.ctrlKey||O.metaKey||O.altKey)return;let G=O.target.closest?.("a,button");if(O.key===" "&&G)return;let J={ArrowDown:1,ArrowRight:1,PageDown:1," ":O.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[O.key];J?(O.preventDefault(),_(J)):O.key==="Home"?D(0):O.key==="End"&&D(p)};n.addEventListener("wheel",E,{passive:!1}),n.addEventListener("pointerdown",z),n.addEventListener("pointermove",B),n.addEventListener("pointerup",q),n.addEventListener("pointercancel",q),n.addEventListener("pointerleave",W),addEventListener("keydown",V),addEventListener("blur",()=>F(0)),u.addEventListener("click",()=>_(1)),u.textContent=t?"Swipe up":"Scroll";for(let O of d)O.addEventListener("click",()=>A(O.dataset.mat));new ResizeObserver(()=>R(!0)).observe(n);let $=!1,ee=()=>{!$||document.hidden||C>5||($=!1,C++,A(s))};return n.addEventListener("webglcontextlost",()=>{$=!0,setTimeout(ee,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(ee,250)),D(r,!0),A(s),requestAnimationFrame(()=>n.classList.remove("quick")),{to:D,step:_,pour:A,get at(){return w},get look(){return s},set on(O){y=O,n.inert=!O,P?.visible(O),O||P?.away()},get on(){return y},rect(){let[O,G,J,ce]=S(),ie=O+J/2,fe=G+ce*.54,Me=Math.min(J*.4,ce*.62),de=Me*.5;return{left:ie-Me,right:ie+Me,top:fe-de,bottom:fe+de,round:"50%"}},peek:()=>({at:w,on:y,look:s,...P?P.state:{flat:!0}})}}var Ti=[{id:"nearest-valley",title:"The Nearest Valley",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var zf="krishsharma2308@gmail.com",da=[{id:"",name:"Krish Sharma",text:"I work on AI for invoices, orders and billable hours.",acts:[]},{id:"constant",name:"Constant Machines",text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work","#constant"]]},{id:"pointone",name:"PointOne",text:"Where I work now. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work","#pointone"]]},{id:"lab",name:"Lab",text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab","#lab"]]},{id:"essays",name:"Essays",text:"Three short essays on progress, luck and proof.",acts:[["Read them","#essays"]]},{id:"about",name:"About",text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More","#about"],["Email me",`mailto:${zf}`]]}],Hf={constant:{name:"Constant Machines",text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com","https://constantmachines.com/"]},pointone:{name:"PointOne",text:"Where I work now. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com","https://pointone.com/"]}},Vf=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","AI time platform for law firms","Now"],["Morgan Stanley","Technology analyst intern, on portfolio optimization models for wealth management","2025"],["Fung Group, Georgia Tech","Machine learning intern, on graph networks that predict crystal structures","2024"]],Gf=[["Studied",[["Computer science at Georgia Tech, with a minor in FinTech"]]],["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Tl={mail:zf,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"],["R\xE9sum\xE9","https://krish-shar.github.io/Krish_Sharma_Resume.pdf"]]};var ht="#0b0c0d",Mt="#0b0c0d",Ri="#6a6e72";var le=(n,e=0,t=1)=>n<e?e:n>t?t:n,Qe=(n,e,t)=>n+(e-n)*t,_n=(n,e,t)=>(t=le((t-n)/(e-n)),t*t*(3-2*t)),gt=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},ln=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),rv=n=>Math.pow(le(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Wf=(n,e,t,i,s,r,a)=>1-_n(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),vr=n=>n,qf=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),xh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),av={black:[[.005,.005,.006],1.9,[1,1,1],0,vr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,vr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,vr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,vr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,vr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,qf,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,qf,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,xh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,xh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,xh,1,0]},Ai={},Xf=[.75,.5,.36];function ov(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Ai[i])return Ai[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,w,P]=av[n];for(let y=0;y<t;y++)for(let h=0;h<t;h++){let M=(h+.5)/t*2-1,C=1-(y+.5)/t*2,S=Math.hypot(M,C),R=le((1-S)*t/2);if(!R)continue;let A=u(Math.min(S,1))/(S||1),D=M*A,_=C*A,v=Math.sqrt(Math.max(0,1-D*D-_*_)),T=u===vr?0:.16,b=2*v*D+M*T,m=2*v*_+C*T,E=2*v*v-1,g=Math.max(E,.02),x=b/g,I=m/g,L=.055+.945*Math.pow(1-v,5),U=_n(-.35,.35,E),F=.05+.1*_n(.88,1,S),z=.05+.16*Math.pow(1-le(E),2.6)+1.3*Math.pow(le(1-Math.hypot((x+.35)*.62,(I-1.02)*1.05)),1.6)+7.6*Wf(x,I,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*Wf(x,I,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(z=Qe(F,z,U),d){let V=-.55*D+.75*_;z=Qe(.1,.8,_n(-.62,.5,V))+.34*_n(.8,.98,S)*_n(.25,-.7,V),z+=2.6*_n(.3,0,Math.hypot(D+.34,(_-.42)*1.25)),z*=Qe(1,.55,_n(.92,1,S)*_n(-.2,.6,V))}let B=(-.5*D+.6*_+.9*v)/1.19,q=(y*t+h)*4,W=w?1-.045*w*(.5+.5*Math.sin(C*34+Math.sin(M*3+C*2)*2.2))*_n(1,.5,S):1;for(let V=0;V<3;V++)o[q+V]=rv(c[V]*W*(P?.55+1.5*v*v:w?.16+.98*le((B+Xf[V]*w)/(1+Xf[V]*w)):.42+.66*Math.max(0,B))+z*(d?.92:L*l)*f[V]);o[q+3]=R*255}return r.putImageData(a,0,0),Ai[i]=s}function lv(){if(Ai.shade)return Ai.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Ai.shade=n}function bt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(lv(),t+o*.75-a,i+o-a,a*2,a*2),Ht(n,e,t,i,s)}var Ht=(n,e,t,i,s)=>n.drawImage(ov(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function $f(n,e,t,i){if(!Ai.spill){let r=document.createElement("canvas"),a=gt(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Ai.spill=r}n.drawImage(Ai.spill,e-i,t-i,i*2,i*2)}function ji(n,e,t,i,s,r,a=ht){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function ni(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Vt=(n,e,t,i,s,r=Ri,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var cv=Uint16Array.from({length:257},(n,e)=>Hn.toHalfFloat(e/256)),hv=Uint16Array.from({length:1024},(n,e)=>Hn.toHalfFloat(e/1024/256)),yr=null,Al=0;function Yf(){if(yr||Al>4)return yr;Al++;try{let n=document.createElement("canvas"),e=new Ji({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new $e},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new ft(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${ws} ${fa} ${El}
      float body(float w){ float s=clamp((w-lo)/(hi-lo),0.,1.); return pow(s,.6); }
      // Around the magnet the rim breaks into spikes that point away from it
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; float w=v.x+v.y; if(m.w<.01) return w; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return w*(1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42)); }
      float high(vec2 p){ float w=field(p,.45), l=body(w); return deep*1.3*l; }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        if(a>0.){ float e=max(1.4,cell*.16), h=high(p); vec3 n=normalize(vec3(h-high(p+vec2(e,0.)),high(p+vec2(0.,e))-h,e)); vec3 r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); c=vec3(.005)+room(r,.8)*f*1.9; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Gt,r=new ot(new Bt(2,2),i);r.frustumCulled=!1,s.add(r),yr={canvas:n,r:e,u:t,scene:s,cam:new Si,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),yr=null})}catch{Al=9,yr=null}return yr}function Gn(n,e){let t=new Uint16Array(n*e*2),i=new Vn(t,n,e,fi,_t);i.minFilter=i.magFilter=At;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:w=.6,unit:P=14,magnet:y=null,far:h=10,t:M=0}={}){let C=Yf(),S=Math.round(l*d),R=Math.round(f*d);if(!S||!R)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let D=r.getContext("2d"),_=D.createImageData(n,e);for(let v=0;v<s.length;v++)_.data[v*4+3]=255*Math.max(0,Math.min(1,(s[v]-p)/(w-p)*2));D.putImageData(_,0,0),a.drawImage(r,o,c,l,f);return}for(let D=0;D<s.length;D++){let _=s[D]<=0?0:s[D]>=1?255.999:s[D]*256,v=_|0;t[D*2]=cv[v],t[D*2+1]=hv[(_-v)*1024|0]}i.needsUpdate=!0,(S>C.w||R>C.h)&&(C.w=Math.max(C.w,S),C.h=Math.max(C.h,R),C.r.setSize(C.w,C.h,!1));let A=C.u;A.T.value=i,A.size.value.set(S,R),A.deep.value=u*d,A.lo.value=p,A.hi.value=w,A.unit.value=P,A.far.value=h*d,A.t.value=M,A.cell.value=S/n,y?A.m.value.set((y[0]-o)*d,(y[1]-c)*d,y[2]*d,y[3]):A.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,S,R),C.r.setScissor(0,0,S,R),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(Al=0),a.drawImage(C.canvas,0,C.h-R,S,R,o,c,l,f)},dispose(){i.dispose()}}}function Qi(n,e){let t=Yf();return t?((n>t.w||e>t.h)&&(t.w=Math.max(t.w,n),t.h=Math.max(t.h,e),t.r.setSize(t.w,t.h,!1)),t):null}function es(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i,s),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Ss=13;function Zf(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,w=0,P=0,y=0,h=0,M=[],C=[0,0],S=n.preview?4:2,R=0,A=0,D=!1;function _(){let m=e>=t*.92,[E,g]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(w,4)];[s,r]=m?[E,g]:[g,E];let x=gt(S+w*31),I=new Set,L=new Set([0]),U=[0],F={0:-1},z=(B,q)=>q*s+B;for(;U.length;){let B=U[U.length-1],q=B%s,W=B/s|0,V=[[1,0],[-1,0],[0,1],[0,-1]].map(([G,J])=>[q+G,W+J]).filter(([G,J])=>G>=0&&J>=0&&G<s&&J<r&&!L.has(z(G,J)));if(!V.length){U.pop();continue}let[$,ee]=V[x()*V.length|0],O=z($,ee);L.add(O),F[O]=B,I.add(Math.min(B,O)+":"+Math.max(B,O)),U.push(O)}M=[];for(let B=s*r-1;B>=0;B=F[B])M.unshift([B%s+.5,(B/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let B=0;B<r;B++)for(let q=0;q<s;q++)q<s-1&&!I.has(z(q,B)+":"+z(q+1,B))&&l.push([q+1,B,q+1,B+1]),B<r-1&&!I.has(z(q,B)+":"+z(q,B+1))&&l.push([q,B+1,q+1,B+1]);u=Array.from({length:21},(B,q)=>{let W=q*2.4,V=.075*Math.sqrt(q);return{x:.5+Math.cos(W)*V,y:.5+Math.sin(W)*V,vx:0,vy:0}}),d?.dispose(),d=Gn(s*Ss,r*Ss),p=null,h=0,R=0,A=0,v()}function v(){let m=n.preview,E=m?0:t>e?130:66,g=m?0:56;a=Math.min((e-(m?0:24)*2)/(s+(m?.55:.2)),(t-E-g)/(r+(m?.55:.2)),190),o=(e-a*s)/2,c=E+(t-E-g-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let I=f.getContext("2d");I.setTransform(i*a,0,0,i*a,o*i,c*i),I.lineCap="round",I.lineWidth=.13;for(let[L,U,F,z]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){I.shadowColor=L,I.shadowBlur=U*a*i,I.shadowOffsetX=F*a*i,I.shadowOffsetY=z*a*i,I.strokeStyle="#fdfdfc",I.beginPath();for(let[B,q,W,V]of l)I.moveTo(B,q),I.lineTo(W,V);I.stroke()}}function T(m){let g=m/3;for(let x=0;x<3;x++){for(let I of u){let L=0,U=0;if(p){let F=p[0]-I.x,z=p[1]-I.y,B=Math.hypot(F,z)||1e-6,q=15/(1+(B/.75)**2)*Math.min(1,B/.16);L=F/B*q,U=z/B*q}for(let F of u){if(I===F)continue;let z=F.x-I.x,B=F.y-I.y,q=Math.hypot(z,B)||1e-6;if(q<.42){let W=q<.135?-(.135-q)*330:(1-(q-.135)/.285)*2.7;L+=z/q*W,U+=B/q*W}}I.vx=(I.vx+L*g)*Math.exp(-6.5*g),I.vy=(I.vy+U*g)*Math.exp(-6.5*g)}for(let I of u){I.x+=I.vx*g,I.y+=I.vy*g;for(let[L,U,F,z]of l){let B=F-L,q=z-U,W=le(((I.x-L)*B+(I.y-U)*q)/(B*B+q*q)),V=I.x-L-B*W,$=I.y-U-q*W,ee=Math.hypot(V,$)||1e-6,O=.165;if(ee<O){I.x+=V/ee*(O-ee),I.y+=$/ee*(O-ee);let G=(I.vx*V+I.vy*$)/ee;G<0&&(I.vx-=G*V/ee,I.vy-=G*$/ee)}}I.x=le(I.x,.16,s-.16),I.y=le(I.y,.16,r-.16)}}}let b=()=>{let m=0,E=0;for(let g of u)m+=g.x,E+=g.y;return[m/u.length,E/u.length]};return{size(m,E,g){let x=!l.length||m>=E*.92!=e>=t*.92;e=m,t=E,i=g,x?_():v()},step(m){if(y+=m,n.preview){let[E,g]=b();A<M.length-1&&Math.hypot(M[A][0]-E,M[A][1]-g)<.36&&A++;let x=M[A];p||=[E,g];let I=Math.hypot(x[0]-p[0],x[1]-p[1])||1;p[0]+=(x[0]-p[0])/I*Math.min(I,m*1.25),p[1]+=(x[1]-p[1])/I*Math.min(I,m*1.25)}else(C[0]||C[1])&&(p||=b(),p[0]=le(p[0]+C[0]*m*2.6,0,s),p[1]=le(p[1]+C[1]*m*2.6,0,r),D=!0);R+=((p?1:0)-R)*(1-Math.exp(-7*m)),h?(h+=m,p=[s-.5,r-.5],n.preview&&h>1.8&&(w=(w+1)%5,_())):D&&(P+=m),T(m),!h&&u.filter(E=>Math.hypot(E.x-s+.5,E.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(D=!1,n.tell?.(`${P.toFixed(1)} seconds. Tap for ${w<4?"a bigger maze":"another maze"}`,1e5)))},draw(m){let E=o+(s-.5)*a,g=c+(r-.5)*a;m.strokeStyle=Mt,m.lineWidth=a*.045,m.beginPath(),m.arc(E,g,a*(.3+.012*Math.sin(y*3)),0,7),m.stroke();let x=d.v,I=d.nx,L=d.ny;x.fill(0);let U=.105,F=Math.ceil(U*3*Ss);for(let B of u){let q=B.x*Ss-.5,W=B.y*Ss-.5,V=Math.round(q),$=Math.round(W);for(let ee=Math.max(0,$-F);ee<=Math.min(L-1,$+F);ee++)for(let O=Math.max(0,V-F);O<=Math.min(I-1,V+F);O++){let G=((O-q)**2+(ee-W)**2)/(Ss*Ss);x[ee*I+O]+=Math.exp(-G/(U*U))}}for(let B=0;B<x.length;B++)x[B]&&(x[B]=x[B]/(x[B]+1.7));let z=p&&[o+p[0]*a,c+p[1]*a,a*.36,R];d.paint(m,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:z,far:a*.1,t:y*.5}),m.drawImage(f,0,0,e,t),z&&!h&&!n.preview&&(m.strokeStyle="rgba(11,12,13,.45)",m.lineWidth=1.2,m.beginPath(),m.arc(z[0],z[1],15,0,7),m.stroke())},down(m,E){if(h){h>.5&&(w++,w>4&&(S+=7),P=0,_(),n.tell?.("",0));return}D=!0,p=[(m-o)/a,(E-c)/a]},move(m,E){h||(p=[(m-o)/a,(E-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(D=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(m,E){let g={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[m];g&&(C[g[0]]=E?g[1]:0),E&&h&&(m==="Enter"||m===" ")&&this.down(0,0)},read:()=>[P.toFixed(1),"seconds"],restart(){P=0,D=!1,_()},dispose(){d?.dispose()},peek:()=>({level:w,won:h,t:P,at:b().map(m=>+m.toFixed(2)),C:s,R:r,route:M}),lead(m,E){p=[m,E],D=!0}}}var _r=1/90,vh=8.6;function Jf(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],w=null,P=null,y=0,h=0,M=null,C=0,S=0,R=[0,5];function A(g,x,I){let L=f[0],U=f[1],F=I?[[L,U]]:null;for(let z=0;z<640;z++){[L,U,g,x]=D(L,U,g,x),I&&z%3===0&&F.push([L,U]);let B=_(L,U);if(B)return I&&F.push([L,U]),{hit:B===1,t:z*_r,path:F}}return{hit:!1,t:9,path:F}}function D(g,x,I,L){let U=0,F=0;for(let z of l){let B=z.x-g,q=z.y-x,W=B*B+q*q,V=z.m/(W*Math.sqrt(W));U+=B*V,F+=q*V}return I+=U*_r,L+=F*_r,[g+I*_r,x+L*_r,I,L]}function _(g,x){if((g-d[0])**2+(x-d[1])**2<.2)return 1;for(let I of l)if((g-I.x)**2+(x-I.y)**2<(I.r+.08)**2)return 2;return g<-5||x<-5||g>s+5||x>r+5?3:0}function v(){let g=s>=r,x=Math.min(4,1+(o+1>>1));for(let I=0;I<60;I++){let L=gt(c++),U=n.preview?.5:.24+L()*.5,F=.22+L()*.5;f=g?[s*.13,r*U]:[s*U,r*.8],d=g?[s*.87,r*F]:[s*F,r*.24],l=[];for(let B=0;B<x*12&&l.length<x;B++){let q=l.length?.22+L()*.6:.42+L()*.16,W=l.length?(L()-.5)*6:(L()-.5)*.7,V=d[0]-f[0],$=d[1]-f[1],ee=Math.hypot(V,$),O=.55+L()*.62,G=f[0]+V*q-$/ee*W,J=f[1]+$*q+V/ee*W;G<O+.4||J<O+.9||G>s-O-.4||J>r-O-.9||l.some(ce=>Math.hypot(ce.x-G,ce.y-J)<ce.r+O+.7)||Math.hypot(G-f[0],J-f[1])<O+1.1||Math.hypot(G-d[0],J-d[1])<O+.9||l.push({x:G,y:J,r:O,m:O*O*17})}if(l.length<x)continue;let z=0;u=null;for(let B=4.4;B<vh;B+=.95)for(let q=0;q<90;q++){let W=q/90*6.2831853,V=A(Math.cos(W)*B,Math.sin(W)*B);V.hit&&(z++,(!u||V.t>u.t)&&(u={t:V.t,q:W,s:B}))}if(z>2&&z<30&&u.t>1.4)break}u||={q:0,s:6},R=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],w=null,h=0,C=n.preview?.7:0,M=null,n.preview&&T()}function T(){let g=document.createElement("canvas");g.width=e*a,g.height=t*a;let x=g.getContext("2d");x.scale(a*i,a*i);let I=[];for(let L=0;L<150;L++){let U=u.q+L/150*6.2831853,F=A(Math.cos(U)*u.s,Math.sin(U)*u.s,!0);F.hit?I.push(F.path):ni(x,F.path,"rgba(11,12,13,.15)",.9/i)}for(let L of I)ni(x,L,Mt,1.4/i);M=g}function b(g,x){w={x:f[0],y:f[1],vx:g,vy:x,path:[[...f]],n:0},y++}let m=()=>{o++,y=0,v(),n.tell?.("Drag back and let go",3500)},E=()=>{let g=P[0]-P[2],x=P[1]-P[3],I=Math.hypot(g,x)||1e-6,L=Math.min(vh,I*3.1);return[g/I*L,x/I*L,I]};return{size(g,x,I){let L=!l.length||Math.abs(g/x-e/t)>.02;e=g,t=x,a=I,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,L?v():M&&T()},step(g){if(S+=g,h){h+=g,n.preview&&h>2.2&&(o=(o+1)%6,v());return}if(n.preview&&!w&&(C-=g)<0&&b(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!w)for(let x=0;x<Math.round(g/_r*1.15)+1;x++){[w.x,w.y,w.vx,w.vy]=D(w.x,w.y,w.vx,w.vy),w.n++%3===0&&w.path.push([w.x,w.y]);let I=_(w.x,w.y);if(I||w.n>1500){w.path.push([w.x,w.y]),p.push(w.path),p.length>14&&p.shift(),I===1?(h=.001,n.preview||(T(),n.tell?.(`${y===1?"First shot":y+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),w=null;break}}},draw(g){M&&(g.globalAlpha=n.preview?1:le(h*1.6),g.drawImage(M,0,0,e,t),g.globalAlpha=1),g.save(),g.scale(i,i);let x=1.2/i;p.forEach((L,U)=>ni(g,L,h&&U===p.length-1?Mt:`rgba(11,12,13,${n.preview?0:.1+.22*(U+1)/p.length})`,h&&U===p.length-1?2.2/i:x)),w&&ni(g,w.path,ht,1.6/i);for(let L of l)bt(g,"black",L.x,L.y,L.r);let I=.4+.05*Math.sin(S*3);if(g.strokeStyle=Mt,g.lineWidth=x,g.beginPath(),g.arc(d[0],d[1],I,0,7),g.stroke(),bt(g,"steel",d[0],d[1],.2),P){let[L,U,F]=E(),z=f[0],B=f[1],q=L,W=U;g.fillStyle=ht;for(let $=0;$<80;$++)[z,B,q,W]=D(z,B,q,W),$%6===5&&(g.globalAlpha=1-$/90,g.beginPath(),g.arc(z,B,.045,0,7),g.fill());g.globalAlpha=1;let V=Math.min(1,2.8/F);ni(g,[f,[f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V]],ht,1.4/i),bt(g,"steel",f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V,.17)}else w||bt(g,"steel",f[0],f[1],.17);g.strokeStyle="rgba(11,12,13,.35)",g.lineWidth=x,g.beginPath(),g.arc(f[0],f[1],.32,0,7),g.stroke(),w&&Ht(g,"steel",w.x,w.y,.17),g.restore()},down(g,x){if(h)return m();w||(P=[g/i,x/i,g/i,x/i])},move(g,x){P&&(P[2]=g/i,P[3]=x/i)},up(){if(!P)return;let[g,x,I]=E();P=null,I>.3&&b(g,x)},key(g,x){if(x){if(h){(g==="Enter"||g===" ")&&m();return}if(!w){if(g==="Enter"||g===" ")return P=null,b(Math.cos(R[0])*R[1],Math.sin(R[0])*R[1]);if(g==="ArrowLeft"&&(R[0]-=.05),g==="ArrowRight"&&(R[0]+=.05),g==="ArrowUp"&&(R[1]=Math.min(vh,R[1]+.2)),g==="ArrowDown"&&(R[1]=Math.max(2,R[1]-.2)),g.startsWith("Arrow")){let I=R[1]/3.1;P=[Math.cos(R[0])*I,Math.sin(R[0])*I,0,0]}}}},read:()=>[y,y===1?"shot":"shots"],restart(){o=0,y=0,c=3+Math.floor(S*7),v()},peek:()=>({level:o,shots:y,won:h,best:u,planets:l.length}),win(){b(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var qn=7,Xn=6,Wn=(n,e)=>n*Xn+e;function Kf(n,e,t){let i=n[Wn(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=qn||d>=Xn||n[Wn(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function uv(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(qn),a=0,o=d=>{d.kids=[];for(let u=0;u<qn;u++)r[u]<Xn&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let y=0;y<qn;y++){let h=0;for(;h<Xn&&s[Wn(y,h)];)h++;r[y]=h}let d=i,u=e,p=0,w=[i];for(;d.kids||o(d),!!d.kids.length;){let y=null,h=-1e9,M=Math.log(d.n+1);for(let C of d.kids){let S=C.n?C.w/C.n+1.15*Math.sqrt(M/C.n):1e3+t();S>h&&(h=S,y=C)}if(s[Wn(y.c,r[y.c])]=u,r[y.c]++,w.push(y),y.over||y.n===0&&Kf(s,y.c,r[y.c]-1)){y.over=1,p=u;break}if(u=-u,y.n===0){p=l(u);break}d=y}let P=e;for(let y=0;y<w.length;y++){let h=w[y];h.n++,y&&(h.w+=p===P?1:p?0:.5,P=-P)}a++}function l(d){for(;;){let u=0;for(let y=0;y<qn;y++)r[y]<Xn&&u++;if(!u)return 0;let p=t()*u|0,w=0;for(;!(r[w]<Xn&&p--===0);w++);s[Wn(w,r[w])]=d;let P=r[w]++;if(f(w,P,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[Wn(d,u-1)]===p&&s[Wn(d,u-2)]===p&&s[Wn(d,u-3)]===p)return!0;for(let w=-1;w<2;w++){let P=1;for(let y=d+1,h=u+w;y<qn&&h>=0&&h<Xn&&s[Wn(y,h)]===p;y++,h+=w)P++;for(let y=d-1,h=u-w;y>=0&&h>=0&&h<Xn&&s[Wn(y,h)]===p;y--,h-=w)P++;if(P>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(qn);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function jf(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,w=new Float32Array(qn),P=new Float32Array(qn),y=.5,h=0,M=0,C=0,S=0,R=!1,A=gt(n.preview?21:Date.now()&65535),D=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,P.fill(0),y=.5,C=0,h=n.preview?.5:0};D();let _=T=>{let b=0;for(;b<Xn&&o[Wn(T,b)];)b++;return b<Xn?b:-1};function v(T,b){let m=_(T);if(m<0)return!1;o[Wn(T,m)]=b,c.push({c:T,r:m,who:b,y:-1.1,v:0});let E=Kf(o,T,m);return E?u={who:b,L:E,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-b,h=0,u&&!n.preview&&(u.who===1&&(S=Math.min(S+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,b){t=T,i=b;let m=n.preview;s=Math.min(t/(m?8.6:8.2),i/(m?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=m?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){M+=T;for(let x of c){let I=Xn-1-x.r;(x.y<I||x.v)&&(x.v+=46*T,x.y+=x.v*T,x.y>I&&(x.y=I,x.v=x.v>5?-x.v*.28:0))}for(let x=0;x<qn;x++)w[x]+=(P[x]-w[x])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&D();return}if(!(n.preview||l===-1))return;h+=T,f||=uv(o,l,A);let m=n.preview?900:e[S],E=performance.now();for(;f.count<m*le(h/.9)&&performance.now()-E<(n.preview?1.5:9);)f.run(25);P.set(f.share()),C=f.count;let g=f.move;if(g&&l===-1&&(y=g.w/g.n),h>(n.preview?1.15:1.05)&&f.count>=m){let x=g.c;f=null,v(x,l)}},draw(T){let b=x=>a-(Xn-1-x)*s,m=x=>r+x*s,E=s*.43;T.lineCap="round";for(let x=0;x<qn;x++){let I=!n.preview&&!u&&l===1&&x===p;T.strokeStyle=I?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(m(x),b(0)-s*.62),T.lineTo(m(x),a+s*.62),T.stroke()}T.strokeStyle=ht,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&_(p)>=0&&(T.globalAlpha=.38,Ht(T,"steel",m(p),b(0)-s*1.02,E),T.globalAlpha=1);for(let x of c)u?.who&&u.t>.45&&!u.L.some(([I,L])=>I===x.c&&L===x.r)&&(T.globalAlpha=.22),bt(T,x.who===1?"steel":"black",m(x.c),b(x.y),E),T.globalAlpha=1;let g=a+s*.62+s*.16;for(let x=0;x<qn;x++){let I=w[x];T.fillStyle=I>.02&&I===Math.max(...w)?ht:"rgba(11,12,13,.28)",T.fillRect(m(x)-s*.2,g,s*.4,Math.max(1,I*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(R=!u,u){u.t>.5&&(D(),n.tell?.("",0));return}p=le(Math.round((T-r)/s),0,6)},move(T){p=le(Math.round((T-r)/s),0,6)},up(){R&&!u&&l===1&&v(p,1),R=!1},key(T,b){b&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?D():l===1&&v(p,1)))},read:()=>[`${Math.round(y*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:D,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:S})}}var Il=9.8,pa=.62,ma=.62,Qf=.6,Rl=.6;function fv(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(Qf+Rl)*pa,l=Rl*ma*a,f=pa*a,d=ma,u=-Rl*ma*r*r*o+(Qf+Rl)*(Il*Math.sin(t)-e*Math.cos(t)),p=pa*i*i*o+Il*Math.sin(s)-e*Math.cos(s),w=c*d-l*f;return[(u*d-l*p)/w,(c*p-f*u)/w]}var ed=(n,e)=>{let[t,i]=fv(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Cl=(n,e,t)=>{let i=ed(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=ed(s,e);return n.map((a,o)=>a+r[o]*t)},yh=null;function dv(){if(yh)return yh;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let w=Cl(u,0,n),P=Cl(p,0,n);for(let y=0;y<6;y++)i[y][d]=(w[y]-P[y])/2/t}let a=Cl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((w,P)=>p.reduce((y,h,M)=>y+h*u[M][P],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,w)=>u===w?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((M,C,S)=>M+C*a[S],0)),p=r+a.reduce((h,M,C)=>h+M*u[C],0),w=o(l,i),P=e.map((h,M)=>a.reduce((C,S,R)=>C+S*w[R][M],0));f=P.map(h=>h/p);let y=o(c,w).map((h,M)=>h.map((C,S)=>C-P[M]*f[S]+(M===S?s[M]:0)));l=y.map((h,M)=>h.map((C,S)=>(C+y[S][M])/2))}return yh=f}function td(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,w=0,P=0,y=dv(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(M,C){e=M,t=C},lanes(){let M=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:M?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(M){if(w+=M,d&&(d+=M),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*M));return}d||(a+=M),p-=M,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*M),P&&(l=le(l+P*M*2.6,-1.12,1.12));let C=Math.max(1,Math.round(M*240)),S=M/C,R=.26+.44*_n(0,30,a);for(let A=0;A<C;A++){let D=0;for(let _=0;_<6;_++)D-=y[_]*r[_];if(r=Cl(r,le(D,-60,60),S),s.down)s.v*=1-5*S,s.p+=Il*Math.sin(s.a)/s.L*S,Math.abs(s.a)<1.52&&(s.a+=s.p*S);else{let _=le((l-s.x)*190-s.v*25,-46,46);s.v+=_*S,s.x+=s.v*S,s.p+=(Il*R*Math.sin(s.a)-_*Math.cos(s.a))/s.L*S-s.p*.12*S,s.a+=s.p*S}}(r.some(A=>!(Math.abs(A)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*_n(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(M){let[C,S]=this.lanes(),R=g=>{M.strokeStyle="rgba(11,12,13,.8)",M.lineWidth=1,M.beginPath(),M.moveTo(g.cx-g.half*g.S*1.06,g.y),M.lineTo(g.cx+g.half*g.S*1.06,g.y),M.stroke()},A=(g,x)=>{let I=g.cx+x*g.S,L=g.S*.16;return ji(M,I-L,g.y-g.S*.08,I+L,g.y-g.S*.08,g.S*.15),[I,g.y-g.S*.1]};if(C){R(C);let[g,x]=A(C,s.x),I=s.L*C.S*.86,L=g+Math.sin(s.a)*I,U=Math.min(C.y-C.S*.1,x-Math.cos(s.a)*I);ji(M,g,x,L,U,C.S*.062),Ht(M,"steel",L,U,C.S*.135),Vt(M,"You",C.cx,C.y+32,17,ht,"center")}R(S);let[D,_]=A(S,le(r[0],-1.1,1.1)),v=S.S*(n.preview?1:.98),T=D+Math.sin(r[2])*pa*v,b=_-Math.cos(r[2])*pa*v,m=T+Math.sin(r[4])*ma*v,E=b-Math.cos(r[4])*ma*v;ji(M,D,_,T,b,S.S*.062),ji(M,T,b,m,E,S.S*.062),Ht(M,"steel",T,b,S.S*.075),Ht(M,"black",m,E,S.S*.135),n.preview||Vt(M,"The computer",S.cx,S.y+32,17,ht,"center")},down(M){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=M},move(M){let C=this.lanes()[0];C&&f!==null&&(l=le(l+(M-f)/C.S,-1.12,1.12)),f=M},up(){n.touch&&(f=null)},key(M,C){M==="ArrowLeft"&&(P=C?-1:0),M==="ArrowRight"&&(P=C?1:0),C&&P&&(c=!0),C&&(M===" "||M==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(M=>+M.toFixed(3)),a:+s.a.toFixed(3)})}}var Es=[-1.35,-.75,-.35,0,.35,.75,1.35],pv=Es.length+1,ga=6,_h=(pv+1)*ga+(ga+1)*2,ii=5.2,Pl=46;function Ll(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let M=u[h],C=u[(h+1)%u.length];p.push(p[h]+Math.hypot(C[0]-M[0],C[1]-M[1]))}let w=p[u.length],P=[],y=0;for(let h=0;h<s;h++){let M=h/s*w;for(;p[y+1]<M;)y++;let C=(M-p[y])/(p[y+1]-p[y]||1),S=u[y],R=u[(y+1)%u.length];P.push([S[0]+(R[0]-S[0])*C,S[1]+(R[1]-S[1])*C])}return[P,w]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,w)=>{let P=i[(w+s-1)%s],y=i[(w+1)%s];return[(P[0]+p[0]*2+y[0])/4,(P[1]+p[1]*2+y[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((ii+3)/o);for(let u=0;u<s;u++){let p=i[u],w=i[(u+1)%s],P=w[0]-p[0],y=w[1]-p[1],h=P*P+y*y||1,M=Math.round(p[0]/o),C=Math.round(p[1]/o);for(let S=Math.max(0,C-d);S<=Math.min(l-1,C+d);S++)for(let R=Math.max(0,M-d);R<=Math.min(c-1,M+d);R++){let A=R*o-p[0],D=S*o-p[1],_=le((A*P+D*y)/h),v=Math.hypot(A-P*_,D-y*_);v<f[S*c+R]&&(f[S*c+R]=v)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let w=u|0,P=p|0,y=u-w,h=p-P,M=P*c+w;return(f[M]*(1-y)+f[M+1]*y)*(1-h)+(f[M+c]*(1-y)+f[M+c+1]*y)*h}}}function nd(n,e){let t=n>=e;return Ll([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var mv=n=>Ll([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function gv(n,e,t=5,i){let s=gt(t),r=new Float32Array(ga),a=new Float32Array(Es.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:_h},()=>ln(s)*.9),w=h=>{let M=n.p[0],C=n.p[2];return{w:h,x:M[0],y:M[1],a:Math.atan2(C[1]-M[1],C[0]-M[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Es.length)}};c=Array.from({length:e},(h,M)=>w(i?.[M%i.length]||p())),d=c[0];function P(h,M){for(let v=0;v<Es.length;v++){let T=h.a+Es[v],b=Math.cos(T),m=Math.sin(T),E=0;for(let g=0;g<16&&E<Pl;g++){let x=ii-n.at(h.x+b*E,h.y+m*E);if(x<.3)break;E+=Math.max(.5,x*.95)}a[v]=Math.min(E,Pl)/Pl}h.feel.set(a);let C=h.w,S=0;for(let v=0;v<ga;v++){let T=C[S++];for(let b=0;b<Es.length;b++)T+=C[S++]*a[b]*2.4;T+=C[S++]*h.v/30,r[v]=Math.tanh(T)}let R=C[S++],A=C[S++];for(let v=0;v<ga;v++)R+=C[S++]*r[v],A+=C[S++]*r[v];R=Math.tanh(R),A=Math.tanh(A+.4),h.v=le(h.v+((A>0?A*20:A*34)-h.v*.42)*M,0,40),h.a+=R*3.1*M*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*M,h.y+=Math.sin(h.a)*h.v*M;let D=0,_=1e9;for(let v=-4;v<=7;v++){let T=n.p[(h.i+v+n.n)%n.n],b=(T[0]-h.x)**2+(T[1]-h.y)**2;b<_&&(_=b,D=v)}h.i=(h.i+D+n.n)%n.n,h.went+=D,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=M,(n.at(h.x,h.y)>ii-.7||h.idle>2.2)&&(h.out=.001)}function y(){c.sort((S,R)=>R.went-S.went);let h=c.slice(0,Math.max(4,e*.16|0)),M=h.slice(0,Math.max(2,e*.07|0)).map(S=>S.w),C=h[0].went<n.n*.9;for(;M.length<e;){if(M.length>e*.94&&C){M.push(p());continue}let S=h[s()*s()*h.length|0].w,R=h[s()*h.length|0].w,A=new Float32Array(_h),D=s()<.4,_=s()<.5?.1:.35;for(let v=0;v<_h;v++)A[v]=(D&&s()<.5?R[v]:S[v])+(s()<.3?ln(s)*_:0);M.push(A)}o++,l=0,f=0,c=M.map(w),d=c[0]}return{step(h){l+=h;let M=0;for(let C of c){if(C.out){C.out+=h;continue}P(C,h),C.out||M++,C.went>f&&(f=C.went,C!==d&&(d.out||C.went>d.went+4)&&(d=C))}u=Math.max(u,f/n.n),(!M||l>34||f>n.n*3)&&y()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((M,C)=>C.went-M.went).slice(0,h).map(M=>M.w)}}function id(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,w=h=>{a=h,o=gv(a,n.preview||n.touch?36:48,7,u),P()};function P(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([R,A],D)=>D?h.lineTo(R,A):h.moveTo(R,A)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=ii*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[M,C]=[a.p[1],a.p[3]],S=Math.atan2(C[1]-M[1],C[0]-M[0]);h.save(),h.translate(...M),h.rotate(S),h.fillStyle=ht,h.fillRect(-.18,-ii,.36,ii*2),h.restore()}function y(h,M,C){h.save(),h.translate(M.x,M.y),h.rotate(M.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,M,C){let S=h/M,R=e/t;e=h,t=M,l=C;let A=n.preview?0:1,D=n.preview?Math.max(0,(t-e)/2):t>e?118:70,_=A*50,v=e,T=t-D-_;!a||Math.abs(S-R)>.02?(r=v>=T?100:100*T/v,s=v>=T?100*v/T:100,n.preview&&(s=r=96),p=null,i=v/s,this.top=D,w(n.preview?mv(96):nd(s,r))):(i=v/s,P()),this.top=D},step(h){let M=n.preview?3:d;for(let C=0;C<M;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=le(.3-C.out*.05,.07,.3),y(h,C,ht));h.globalAlpha=1;let M=o.lead;M&&!M.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Es.forEach((C,S)=>{let R=M.feel[S]*Pl;h.beginPath(),h.moveTo(M.x,M.y),h.lineTo(M.x+Math.cos(M.a+C)*R,M.y+Math.sin(M.a+C)*R),h.stroke()}));for(let C of o.cars)!C.out&&C!==M&&y(h,C,ht);M&&!M.out&&y(h,M,Mt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=ii*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,S],R)=>R?h.lineTo(C,S):h.moveTo(C,S)),h.stroke()),h.restore()},down(h,M){f=[[h/i,(M-this.top)/i]]},move(h,M){if(!f)return;let C=f[f.length-1],S=[le(h/i,ii+1,s-ii-1),le((M-this.top)/i,ii+1,r-ii-1)];Math.hypot(S[0]-C[0],S[1]-C[1])>1.5&&f.push(S)},up(){let h=f;if(f=null,!h)return;let M=0;for(let C=1;C<h.length;C++)M+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);M>110?(p=h.slice(1),w(Ll(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):M>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){w(p?Ll(p,s,r):nd(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var xv=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],xa=[2.2,1.6,.6,.45,.6,.45],Mh=15,va=12,ad=4,Cw=(Mh+1)*va+(va+1)*ad,Ci=240,vv=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},Ts=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,sd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),rd=n=>n/(1+(n<0?-n:n));function od(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(Mh),c=new Float64Array(va),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,w=[0,0,0,0,0],P=0,y=1/Ci,h=(R,A)=>vv(e[A]-e[R],t[A]-t[R]),M=(R,A,D)=>{let _=e[A]-e[R],v=t[A]-t[R],T=_*_+v*v,b=D/T;r[A]-=v*b,a[A]+=_*b,r[R]+=v*b,a[R]-=_*b};function C(R){let A=(e[0]-i[0])*Ci,D=(t[0]-s[0])*Ci,[_,v,T,b,m]=R,E=Ci/4,g=0;o[0]=_*2,o[1]=Ts(_-w[0])*E*.25,o[2]=(t[0]-.9)*4,o[3]=A*.6,o[4]=D*.5,o[5]=v,o[6]=T,o[7]=b,o[8]=m,o[9]=(v-w[1])*E*.1,o[10]=(b-w[3])*E*.1,o[11]=f[0],o[12]=f[1],o[13]=sd(d*1.35),o[14]=sd(d*1.35+.25);for(let x=0;x<va;x++){let I=n[g++];for(let L=0;L<Mh;L++)I+=n[g++]*o[L];c[x]=rd(I)*1.6}for(let x=0;x<ad;x++){let I=n[g++];for(let L=0;L<va;L++)I+=n[g++]*c[L];l[x]=rd(I)}for(let x=0;x<5;x++)w[x]=R[x]}function S(){let R=Ts(h(0,1)-1.57079637),A=h(0,2),D=h(2,3),_=h(0,4),v=h(4,5),T=Ts(A+1.57079637-R),b=Ts(D-A),m=Ts(_+1.57079637-R),E=Ts(v-_);u%4===0&&C([R,T,b,m,E]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*xa[F];let g=(F,z,B,q,W,V,$)=>{let ee=Ts(B-q)*Ci,O=W*(z-B)-V*ee;return O=O>$?$:O<-$?-$:O,P+=(O<0?-O:O)*(ee<0?-ee:ee)*y,O},x=g(0,.25+l[0]*1.1,T,S.h1??T,70,3.2,34),I=g(1,-.55+l[1]*.75,b,S.k1??b,60,2.4,28),L=g(2,.25+l[2]*1.1,m,S.h2??m,70,3.2,34),U=g(3,-.55+l[3]*.75,E,S.k2??E,60,2.4,28);S.h1=T,S.k1=b,S.h2=m,S.k2=E,M(0,2,x-I),M(0,1,-(x+L)),M(2,3,I),M(0,4,L-U),M(4,5,U);for(let F=0;F<6;F++){let z=e[F]+(e[F]-i[F])*.9995+r[F]/xa[F]*y*y,B=t[F]+(t[F]-s[F])*.9995+a[F]/xa[F]*y*y;i[F]=e[F],s[F]=t[F],e[F]=z,t[F]=B}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[z,B,q]of xv){let W=e[B]-e[z],V=t[B]-t[z],$=Math.sqrt(W*W+V*V)||1e-6,ee=1/xa[z],O=1/xa[B],G=($-q)/$/(ee+O);e[z]+=W*G*ee,t[z]+=V*G*ee,e[B]-=W*G*O,t[B]-=V*G*O}for(let z=0;z<6;z++)if(t[z]<0){let B=-t[z];t[z]=0;let q=e[z]-i[z],W=B*1.1+12e-5;e[z]=q>W?e[z]-W:q<-W?e[z]+W:i[z],s[z]<0&&(s[z]=0),z===3&&(f[0]=1),z===5&&(f[1]=1)}}d+=y,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:S,shove(R){i[0]-=R/Ci,i[1]-=R*1.2/Ci},get t(){return d},get down(){return p},get work(){return P}}}var ld=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function cd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:od(ld[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=R=>[f.x[R]*d,-f.y[R]*d],[w,P]=p(0),[y,h]=p(1),M=(R,A,D,_)=>ji(l,...p(R),...p(A),D*u,_);M(0,4,.105*d,"#2b2d30"),M(4,5,.085*d,"#2b2d30");let C=Qe(w,y,.8),S=Qe(P,h,.8);ji(l,w,P,C,S,.17*d*u),M(0,2,.115*d,Mt),M(2,3,.092*d,Mt),Ht(l,"black",y+(y-w)*.12,h+(h-P)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Ci);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,w=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((P,y)=>{let h=d+p*(y+1)-(n.preview?t*.2:p*.12),M=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*y-w*.3,e,p+w*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(P.cam-M/w)-1,S=P.cam+(e-M)/w+1;l.strokeStyle="rgba(11,12,13,.4)";for(let R=Math.max(0,C);R<S;R++){let A=M+(R-P.cam)*w;l.beginPath(),l.moveTo(A,h),l.lineTo(A,h+(R%5?4:9)),l.stroke(),R%5===0&&!n.preview&&p>84&&Vt(l,R+" m",A+5,h+14,12)}if(l.translate(M+(P.b.x[0]-P.cam)*w-P.b.x[0]*w,h),c(l,P.b,w,1),l.restore(),!n.preview){let R=e>700?le(e*.024,18,40):18,A=`${Math.max(0,P.b.x[0]).toFixed(1)} m`;p<90?(Vt(l,r[P.k],R,h-11,17,ht),Vt(l,A,R+96,h-11,15)):(Vt(l,r[P.k],R,h-p*.3,p>110?22:17,ht),Vt(l,A,R,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=le(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var hd=5,yv=.5,_v=.5,Dl=1024/6.2831853,ud=Float32Array.from({length:1024},(n,e)=>Math.cos(e/Dl)),fd=Float32Array.from({length:1024},(n,e)=>Math.sin(e/Dl));function dd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,w=[],P=null,y=1,h=0,M=gt(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,b])=>[T*e,b*t]);function S(){o.fill(0);for(let T=0;T<p;T++)R(T);A()}function R(T){f[T]=2+M()*(r-5),d[T]=2+M()*(a-5),u[T]=M()*1024}function A(){for(let T=0;T<a;T++)for(let b=0;b<r;b++){let m=Math.max(0,1-Math.min(b,r-1-b)/20),E=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+b]=-26*(m*m+E*E)}for(let[T,b]of w){let m=T/y,E=b/y;for(let g=Math.max(0,E-90|0);g<Math.min(a,E+90);g++)for(let x=Math.max(0,m-90|0);x<Math.min(r,m+90);x++)l[g*r+x]+=1.5*Math.exp(-Math.hypot(x-m,g-E)/25)}}function D(){let T=.10055555555555556;for(let m=1;m<a-1;m++){let E=m*r,g=o[E-r]+o[E]+o[E+r],x=o[E-r+1]+o[E+1]+o[E+r+1];for(let I=1;I<r-1;I++){E++;let L=o[E-r+1]+o[E+1]+o[E+r+1];c[E]=(g+x+L)*T,g=x,x=L}}let b=o;o=c,c=b}let _=(T,b,m)=>{m&=1023;let E=T+ud[m]*hd|0,g=b+fd[m]*hd|0;if(E<1||g<1||E>=r-1||g>=a-1)return-40;let x=g*r+E;return o[x]+l[x]};function v(){let T=yv*Dl|0,b=_v*Dl;for(let m=p*.002;m>0;m--)(m>=1||M()<m)&&R(M()*p|0);for(let m=0;m<p;m++){let E=u[m]|0,g=f[m],x=d[m],I=_(g,x,E),L=_(g,x,E-T),U=_(g,x,E+T);I<L||I<U?E+=L>U?-b:L<U||M()<.5?b:-b:E+=(M()-.5)*26,E&=1023;let F=g+ud[E]*.95,z=x+fd[E]*.95;(F<1||z<1||F>=r-1||z>=a-1)&&(E=M()*1024|0,F=g,z=x),f[m]=F,d[m]=z,u[m]=E;let B=(z|0)*r+(F|0);o[B]=Math.min(2,o[B]+.8)}for(let m of w){let E=m[0]/y|0,g=m[1]/y|0;for(let x=-3;x<=3;x++)for(let I=-3;I<=3;I++)if(I*I+x*x<10&&E+I>0&&E+I<r&&g+x>0&&g+x<a){let L=(g+x)*r+E+I;o[L]=Math.min(6,o[L]+1.2)}}}return{size(T,b,m){let E=n.preview?0:b>T?140:84,g=!n.preview&&b<500?34:0,x=e,I=t,L=r&&Math.abs(T-e)+Math.abs(b-E-g-t)<4;if(e=T,t=b-E-g,i=E,s=m,L)return;let U=n.preview?34e3:n.touch?46e3:92e3;y=Math.sqrt(e*t/U),r=Math.ceil(e/y)+1,a=Math.ceil(t/y)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=U*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),P?.dispose(),P=Gn(r,a),w=w.length?w.map(([F,z])=>[F/x*e,z/I*t]):C(),S()},step(){h++,v(),D(),n.preview&&h%1500===0&&S()},draw(T){let b=P.v;for(let m=0;m<b.length;m++){let E=o[m];b[m]=E/(E+1.1)}P.paint(T,0,i,r*y,a*y,s,{deep:y*3.4,lo:.26,hi:.66,far:y*2.8});for(let[m,E]of w)bt(T,"steel",m,E+i,n.preview?e*.024:n.touch?10:12)},down(T,b){b-=i;let m=w.findIndex(E=>Math.hypot(E[0]-T,E[1]-b)<24);m>=0&&w.length>2?w.splice(m,1):m<0&&w.length<24&&w.push([le(T,26,e-26),le(b,26,t-26)]),A()},read:()=>[w.length,"pieces of food"],restart(){w=C(),S()},dispose(){P?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:w.length})}}var tt=72,wh=24,mi=wh*2,xt=32,pd=160,ts=mi*xt+xt+xt*xt+xt+xt+1,Mv={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function bh(n){let e=gt(n),t=new Float32Array(ts),i=new Float32Array(ts),s=new Float32Array(ts),r=new Float32Array(ts),a=Float32Array.from({length:wh*2},()=>ln(e)*5.2),o=new Float32Array(mi),c=new Float32Array(xt),l=new Float32Array(xt),f=new Float32Array(xt),d=new Float32Array(xt),u=mi*xt+xt,p=u+xt*xt+xt,w=0;for(let h=0;h<mi*xt;h++)t[h]=ln(e)*.2;for(let h=0;h<xt*xt;h++)t[u+h]=ln(e)*.25;for(let h=0;h<xt;h++)t[p+h]=ln(e)*.2;t[ts-1]=-1.5;function P(h,M){h=h*2-1,M=M*2-1;for(let S=0;S<wh;S++){let R=a[S*2]*h+a[S*2+1]*M;o[S*2]=Math.sin(R),o[S*2+1]=Math.cos(R)}for(let S=0;S<xt;S++){let R=t[mi*xt+S],A=S*mi;for(let D=0;D<mi;D++)R+=t[A+D]*o[D];c[S]=R>0?R:R*.05}let C=t[ts-1];for(let S=0;S<xt;S++){let R=t[u+xt*xt+S],A=u+S*xt;for(let D=0;D<xt;D++)R+=t[A+D]*c[D];l[S]=R>0?R:R*.05,C+=t[p+S]*l[S]}return 1/(1+Math.exp(-C))}function y(h,M){r.fill(0);for(let A=0;A<pd;A++){let D,_,v;M.length&&A%3===0?(v=M[e()*M.length|0],D=v%tt,_=v/tt|0):(D=e()*tt|0,_=e()*tt|0,v=_*tt+D);let T=(P((D+.5)/tt,(_+.5)/tt)-h[v])/pd;f.fill(0);for(let b=0;b<xt;b++){let m=T*t[p+b]*(l[b]>0?1:.05);r[p+b]+=T*l[b],r[u+xt*xt+b]+=m;let E=u+b*xt;for(let g=0;g<xt;g++)r[E+g]+=m*c[g],f[g]+=m*t[E+g]}r[ts-1]+=T;for(let b=0;b<xt;b++){let m=f[b]*(c[b]>0?1:.05);r[mi*xt+b]+=m;let E=b*mi;for(let g=0;g<mi;g++)r[E+g]+=m*o[g]}}w++;let C=1-.9**w,S=1-.995**w,R=.006/(1+w/1500);for(let A=0;A<ts;A++)i[A]=i[A]*.9+r[A]*.1,s[A]=s[A]*.995+r[A]*r[A]*.005,t[A]-=R*i[A]/C/(Math.sqrt(s[A]/S)+1e-7)}return{ask:P,teach:y,get t(){return w}}}function md(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(tt*tt),o=[],c=0,l=new Float32Array(tt*tt),f=new Float32Array(tt*tt),d=0,u=null,p=!1,w=0,P=0,y=3,h=Gn(tt,tt),M=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=tt;let S=C.getContext("2d",{willReadFrequently:!0});function R(){S.clearRect(0,0,tt,tt),S.save(),S.scale(tt,tt);for(let b of s)ni(S,b.length>1?b:[b[0],[b[0][0]+.002,b[0][1]]],"#000",.085);S.restore();let T=S.getImageData(0,0,tt,tt).data;o=[];for(let b=0;b<tt*tt;b++)a[b]=T[b*4+3]/255,a[b]>.4&&o.push(b)}let A=new Float32Array(tt*tt),D=(T,b)=>{for(let m=0;m<tt;m++)for(let E=0;E<tt;E++){let g=m*tt+E,x=E?-1:0,I=E<tt-1?1:0,L=m?-tt:0,U=m<tt-1?tt:0;b[g]=(T[g]*4+(T[g+x]+T[g+I]+T[g+L]+T[g+U])*2+T[g+x+L]+T[g+I+L]+T[g+x+U]+T[g+I+U])/16}},_=T=>{s=Mv[T].map(b=>b.map(m=>m.slice())),R(),r=bh(y++),l.fill(0),P=0},v=()=>{let T=0,b=0;for(let m=0;m<tt*tt;m++){let E=l[m]>.5,g=a[m]>.5;E&&g&&T++,(E||g)&&b++}d=b?T/b:0};return _(n.preview?"star":"k"),p=!0,{size(T,b,m){e=T,t=b,i=m},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,b=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-b-14,(t-b)/2+16,b],[e/2+14,(t-b)/2+16,b]]:[[(e-b)/2,152,b],[(e-b)/2,152+b+40,b]]},step(T){P+=T;let b=performance.now(),m=n.preview?1.6:7,E=n.preview?1:6;if(!u)for(let L=0;L<E&&performance.now()-b<m;L++)r.teach(a,o);let g=n.preview?7:14;for(let L=0;L<g;L++){let U=c;for(let F=0;F<tt;F++)l[U*tt+F]=r.ask((F+.5)/tt,(U+.5)/tt);c=(c+1)%tt,c||v()}let x=h.v,I=1-Math.exp(-10*T);for(let L=0;L<tt*tt;L++)f[L]+=(l[L]-f[L])*I;D(f,A),D(A,x),D(x,A),D(A,x),n.preview&&P>11&&_(M[++w%M.length])},draw(T){let[b,m]=this.boxes();if(b){for(let[E,g,x]of[b,m])T.fillStyle="#ebebe8",T.fillRect(E,g,x,x);T.save(),T.beginPath(),T.rect(b[0],b[1],b[2],b[2]),T.clip(),T.translate(b[0],b[1]),T.scale(b[2],b[2]);for(let E of s)ni(T,E.length>1?E:[E[0],[E[0][0]+.002,E[0][1]]],Mt,.085);T.restore(),Vt(T,"Yours. Draw here",b[0],b[1]+b[2]+26,16,ht),Vt(T,"The network\u2019s",m[0],m[1]+m[2]+26,16,ht)}h.paint(T,m[0],m[1],m[2],m[2],i,{deep:m[2]*.044,lo:.36,hi:.98,far:m[2]*.03})},down(T,b){let[m,E,g]=this.boxes()[0];T<m||b<E||T>m+g||b>E+g||(p&&(s=[],p=!1,r=bh(y++)),u=[[(T-m)/g,(b-E)/g]],s.push(u),R())},move(T,b){if(!u)return;let[m,E,g]=this.boxes()[0],x=[le((T-m)/g),le((b-E)/g)],I=u[u.length-1];Math.hypot(x[0]-I[0],x[1]-I[1])>.008&&(u.push(x),R())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],R(),r=bh(y++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function bv(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,w=u/n|0,P=[];return p&&P.push(u-1),p<n-1&&P.push(u+1),w&&P.push(u-n),w<n-1&&P.push(u+n),P}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let w=d[u];a+=2;let P=1,y=0;for(s[0]=u,i[u]=a;P;){let h=t[s[--P]];for(let M=0;M<h.length;M++){let C=h[M];if(i[C]>=a)continue;let S=d[C];if(S===w)i[C]=a,s[P++]=C;else if(!S&&(i[C]=a+1,r[y++]=C,y>=p))return y}}return y}let c=(d,u)=>{let p=d[u],w=[u],P=new Set(w);for(let y of w)for(let h of t[y])d[h]===p&&!P.has(h)&&(P.add(h),w.push(h));return w};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let w=null;for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(w=(w||[]).concat(c(d,P)));return d[u]=0,w},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let w=o(d,u,1)>0;if(!w)for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(w=!0);return d[u]=0,w},at:r}}function wv(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),w={n:0,w:0,kids:null,c:i,end:0},P=0;function y(C,S){let R=[],A=-2;for(let D=0;D<c;D++)if(p[D]===-S&&d(p,D,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:S}];return}for(let D=0;D<c;D++)p[D]===S&&d(p,D,2)===1&&(A=A===-2||A===u[0]?u[0]:-1);for(let D=0;D<c;D++){if(p[D]||A!==-2&&A!==D)continue;p[D]=S;let _=d(p,D,5),v=0;if(_>1){let T=D%l,b=D/l|0,m=Math.min(T,b,l-1-T,l-1-b),E=0;for(let g of f[D])if(p[g]===-S){E++;let x=d(p,g,4);v+=x===1?.22:x===2?.12:x===3?.05:0}else p[g]===S&&E++;if(E?v+=.04:v-=m?0:.2,v+=_>3?.03:_<3?-.06:0,C.c>=0){let g=Math.abs(C.c%l-T)+Math.abs((C.c/l|0)-b);v+=g<3?.06:g<4?.03:0}m||(v-=.05),R.push({n:0,w:0,kids:null,c:D,p:v,end:0})}p[D]=0}C.kids=R,R.length||(C.end=-S)}function h(C,S){let R=-1;for(let A=0;A<c*1.5;A++){if(S>=0&&d(p,S,2)===1)return C;if(R>=0){let _=f[R];for(let v=0;v<_.length;v++)if(p[_[v]]===-C&&d(p,_[v],2)===1)return C}let D=-1;if(S>=0){let _=f[S],v=-1;for(let T=0;T<_.length;T++)if(p[_[T]]===C){let b=d(p,_[T],3);if(b===1){D=u[0];break}b===2&&s()<.5&&(v=u[s()*2|0])}if(D>=0){if(p[D]=C,d(p,D,2)<2)return-C}else{if(v<0&&s()<.5){let T=d(p,S,3);T<4&&(v=u[s()*T|0])}v>=0&&!p[v]&&(p[v]=C,d(p,v,2)<2?p[v]=0:D=v)}}if(D<0){let _=0;for(;_<9;_++){let v=s()*c|0;if(!p[v]){if(p[v]=C,d(p,v,2)<2){p[v]=0;continue}D=v;break}}if(D<0)return A&1?C:-C}R=S,S=D,C=-C}return 0}function M(){p.set(e);let C=w,S=t,R=0,A=[w];for(;;){if(C.kids||y(C,S),C.end){R=C.end;break}let _=null,v=-1e9,T=Math.log(C.n+1);for(let b of C.kids){let m=b.n?b.w/b.n+r*Math.sqrt(T/b.n)+o*b.p/(1+b.n*.1):a+o*b.p+s()*.01;m>v&&(v=m,_=b)}if(A.push(_),p[_.c]=S,_.end){R=_.end;break}if(S=-S,!_.n){R=h(S,_.c);break}C=_}let D=t;for(let _=0;_<A.length;_++){let v=A[_];v.n++,_&&(v.w+=R===D?1:R?0:.5,D=-D)}P++}return{run(C){for(let S=0;S<C;S++)M()},get count(){return P},get kids(){return w.kids||[]},get size(){return w.n},get move(){let C=null;for(let S of w.kids||[])(!C||S.n>C.n)&&(C=S);return C}}}function gd(n){let e=n.preview?7:9,t=bv(e),i=[150,600,2500,9e3,26e3],s=gt(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,w,P=-1,y=new Float32Array(t.n),h=.5,M=0,C=0,S=0,R=!1,A=-1,D=0,_=[];function v(){f=new Int8Array(t.n),d=[],u=1,p=null,w=null,A=-1,h=.5,M=0,C=n.preview?.3:0,y.fill(0),_=[]}v();let T=g=>[c+g%e*o,l+(g/e|0)*o],b=(g,x)=>{let I=Math.round((g-c)/o),L=Math.round((x-l)/o);return I<0||L<0||I>=e||L>=e||Math.hypot(c+I*o-g,l+L*o-x)>o*.75?-1:L*e+I},m=()=>{_=[];let g=new Set;for(let x=0;x<t.n;x++)if(f[x]&&t.breath(f,x,2)===1){let I=t.at[0];g.has(I)||(g.add(I),_.push(I))}};function E(g,x){if(!t.legal(f,g,x))return!1;let I=t.takes(f,g,x);return f[g]=x,A=g,d.push({c:g,who:x,t:0,turn:s()*6}),u=-x,C=0,p=null,I?(w={who:x,t:0,hit:new Set(I)},_=[],n.preview||(x===1&&(S=Math.min(S+1,i.length-1)),n.tell?.(x===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(m(),d.length>t.n-6&&(w={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(g,x){r=g,a=x;let I=n.preview,L=a>r;o=(I?r*.8:L?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(I?a/2:a/2+(L?22:a<500?4:18))-o*(e-1)/2},step(g){D+=g;for(let q of d)q.t+=g;let x=p?.move?.n||1,I=1-Math.exp(-10*g),L=new Float32Array(t.n);if(p)for(let q of p.kids)L[q.c]=q.n/x;for(let q=0;q<t.n;q++)y[q]+=(L[q]-y[q])*I;if(w){w.t+=g,n.preview&&w.t>3&&v();return}if(!n.preview&&u===1)return;C+=g,p||=wv(t,f,u,A,s);let U=n.preview?500:i[S],F=performance.now(),z=n.preview?1.4:9;for(;p.count<U*le(C/.8)&&performance.now()-F<z;)p.run(4);let B=p.move;M=p.count,B&&B.n&&u===-1&&(h=B.w/B.n),C>.95&&(p.count>=U||C>4)&&(B?E(B.c,u):w={who:0,t:0,hit:new Set})},draw(g){let x=o*(e-1),I=o*.65;g.save(),g.shadowColor="rgba(12,13,18,.20)",g.shadowBlur=o*.6*(n.preview?1:1.2),g.shadowOffsetX=o*.18,g.shadowOffsetY=o*.26,g.fillStyle="#fff",g.fillRect(c-I,l-I,x+I*2,x+I*2),g.restore(),g.strokeStyle="rgba(11,12,13,.42)",g.lineWidth=Math.max(.75,o*.018),g.beginPath();for(let F=0;F<e;F++)g.moveTo(c,l+F*o),g.lineTo(c+x,l+F*o),g.moveTo(c+F*o,l),g.lineTo(c+F*o,l+x);g.stroke(),g.fillStyle="rgba(11,12,13,.55)";let L=e===9?[2,6]:[2,4];for(let F of L)for(let z of L)g.beginPath(),g.arc(c+F*o,l+z*o,o*.055,0,7),g.fill();g.beginPath(),g.arc(c+x/2,l+x/2,o*.055,0,7),g.fill();for(let F=0;F<t.n;F++)if(y[F]>.03&&!f[F]){let[z,B]=T(F);g.fillStyle=`rgba(11,12,13,${.18+.4*y[F]})`,g.beginPath(),g.arc(z,B,o*.27*Math.sqrt(y[F]),0,7),g.fill()}for(let F of _){let[z,B]=T(F);g.strokeStyle=Mt,g.lineWidth=Math.max(1.2,o*.045),g.beginPath(),g.arc(z,B,o*.2,0,7),g.stroke()}let U=o*.475;for(let F of d){let[z,B]=T(F.c),W=Math.max(0,1-F.t/.16)**2*.9,V=Math.min(1,F.t/.07);if(w?.hit.has(F.c)&&w.t>.35){let $=le((w.t-.35)/.9);W=$*$*1.6,V=1-$*$,B-=o*$*$*.9}g.globalAlpha=V,bt(g,F.who===1?"slate":"shell",z,B,U*(1+W*.12),0+W*.5),F.c===A&&!w&&(g.fillStyle=F.who===1?"#f6f6f4":ht,g.beginPath(),g.arc(z,B,o*.075,0,7),g.fill()),g.globalAlpha=1}!n.preview&&!w&&u===1&&P>=0&&!f[P]&&t.legal(f,P,1)&&(g.globalAlpha=.45,Ht(g,"slate",...T(P),U),g.globalAlpha=1)},down(g,x){if(R=!w,w){w.t>.6&&(v(),n.tell?.("",0));return}P=b(g,x)},move(g,x){P=b(g,x)},out(){P=-1},up(){R&&!w&&u===1&&P>=0&&(E(P,1)?n.touch&&(P=-1):f[P]||n.tell?.("That stone would have no space around it",2500)),R=!1},key(g,x){if(!x)return;P<0&&(P=t.n>>1);let I=P%e,L=P/e|0;g==="ArrowLeft"&&I&&P--,g==="ArrowRight"&&I<e-1&&P++,g==="ArrowUp"&&L&&(P-=e),g==="ArrowDown"&&L<e-1&&(P+=e),(g==="Enter"||g===" ")&&(w?v():u===1&&E(P,1))},read:()=>[`${Math.round(h*100)}%`,M?`chance it wins, after trying ${M.toLocaleString("en-US")} games`:"chance it wins"],restart:v,peek:()=>({stones:d.length,turn:u,over:w?.who,looked:M,level:S,X:c,Y:l,u:o})}}var Ct=100,Mr=40,Ft=4.6,pn=6.6,$n=15,Sh=260;function Sv(n,e=Math.random){let t={x:Ct/2,y:n/2,vx:0,vy:0},i=[{x:Ct/2,y:n-16,vx:0,vy:0,tx:Ct/2,ty:n-16,max:420},{x:Ct/2,y:16,vx:0,vy:0,tx:Ct/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Ct/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,w=Ft,P=Ct-Ft,y=[[t.x,t.y]],h=t.x,M=t.y,C=t.vx,S=p;for(let R=0;R<7&&S>0;R++){let A=C>0?(P-h)/C:C<0?(w-h)/C:1e9,D=Math.min(A,S);h+=C*D,M+=t.vy*D,S-=D,y.push([h,M]),D===A&&(C=-C)}return{x:h,y:M,t:p,pts:y}}function f(u){let p=Math.max(1,Math.ceil(u*600)),w=u/p;for(let y=0;y<p&&!s;y++){i.forEach((A,D)=>{let _=D?pn:n/2+pn,v=D?n/2-pn:n-pn,T=le(A.tx,pn,Ct-pn)-A.x,b=le(A.ty,_,v)-A.y,m=Math.hypot(T,b),E=Math.min(A.max,m*42),g=m?E/m:0;A.vx=T*g,A.vy=b*g,A.x+=A.vx*w,A.y+=A.vy*w});let h=Math.exp(-.22*w);t.vx*=h,t.vy*=h,t.x+=t.vx*w,t.y+=t.vy*w;for(let A of i){let D=t.x-A.x,_=t.y-A.y,v=Math.hypot(D,_)||1e-6,T=Ft+pn;if(v<T){let b=D/v,m=_/v,E=(t.vx-A.vx)*b+(t.vy-A.vy)*m;t.x=A.x+b*T,t.y=A.y+m*T,E<0&&(t.vx-=1.86*E*b,t.vy-=1.86*E*m,o++)}}let M=Math.abs(t.x-Ct/2)<Mr/2-Ft*.55;t.x<Ft&&(t.x=Ft,t.vx=Math.abs(t.vx)*.94),t.x>Ct-Ft&&(t.x=Ct-Ft,t.vx=-Math.abs(t.vx)*.94),M||(t.y<Ft&&t.y>-Ft&&(t.y=Ft,t.vy=Math.abs(t.vy)*.94),t.y>n-Ft&&t.y<n+Ft&&(t.y=n-Ft,t.vy=-Math.abs(t.vy)*.94));let C=t.x<$n?$n:t.x>Ct-$n?Ct-$n:0,S=t.y<$n?$n:t.y>n-$n?n-$n:0;if(C&&S&&!M){let A=t.x-C,D=t.y-S,_=Math.hypot(A,D)||1e-6,v=$n-Ft;if(_>v){let T=A/_,b=D/_,m=t.vx*T+t.vy*b;t.x=C+T*v,t.y=S+b*v,m>0&&(t.vx-=1.94*m*T,t.vy-=1.94*m*b)}}for(let A of i){let D=Math.hypot(t.x-A.x,t.y-A.y),_=Ft+pn;D<_-.05&&(A.x-=(t.x-A.x)/(D||1)*(_-D),A.y-=(t.y-A.y)/(D||1)*(_-D))}let R=Math.hypot(t.vx,t.vy);R>Sh&&(t.vx*=Sh/R,t.vy*=Sh/R),t.y<-Ft*1.6&&(s=1),t.y>n+Ft*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Ct-t.x)<$n&&Math.min(t.y,n-t.y)<$n?a+u:0}function d(u,p,w,P){let y=i[u],h=u?1:-1,M=u?15:n-15,C=u?t.y<n/2:t.y>n/2,S=t.vy*h<-4,R=Math.hypot(t.vx,t.vy);y.max=Qe(52,175,p),P.wait=(P.wait||0)-w;let A=S?l(M+h*2):null;if(P.wait<=0){P.wait=Qe(.34,.09,p);let D=(e()+e()-1)*Qe(21,10,p)*le(R/100,.35,2.1);P.see=A&&A.t<1.6?le((p<.3&&A.pts.length>2?t.x:A.x)+D,16,Ct-16):null}if(P.path=A&&A.t<2.2?A.pts:null,C&&(R<Qe(70,130,p)||!S&&R<60)&&(t.y-y.y)*h>-1){let D=P.aim??=(e()<.5?-1:1)*Mr*(.12+e()*.2),_=P.bank??=e()<.45?e()<.5?-1:1:0,v=_?_>0?2*(Ct-Ft)-Ct/2:2*Ft-Ct/2:Ct/2+D,T=u?n:0,b=v-t.x,m=T-t.y,E=Math.hypot(b,m),g=.05,x=t.x+t.vx*g,I=t.y+t.vy*g,L=x-b/E*(Ft+pn+3),U=I-m/E*(Ft+pn+3);Math.hypot(y.x-L,y.y-U)<5||P.go>0?(y.max=Qe(130,235,p),P.go=(P.go>0?P.go:.22)-w,y.tx=x+b/E*8,y.ty=I+m/E*8):(y.tx=L,y.ty=U)}else P.aim=P.bank=void 0,P.go=0,C&&(t.y-y.y)*h<0?(y.tx=t.x+(t.x>Ct/2?-13:13),y.ty=M-h*9):S&&P.see!=null?(y.tx=P.see,y.ty=M):(y.tx=Ct/2+(t.x-Ct/2)*.35,y.ty=M+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function xd(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,w=[],P=0,y=gt(n.preview?11:Date.now()&65535),h=[{},{}],M={},C=5,S=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(R,A,D){let _=a?.H;e=R,t=A;let v=n.preview,T=v?t*.05:t>e?148:t<500?14:132,b=v?t*.05:t<500?14:t>e?60:56,m=!v&&e>t*1.1;this.lay=m;let E=m?e-(t<500?n.edge*2+234:300):t-T-b,g=m?t-T-b:e-(v?e*.18:36),x=le(E/g*100,128,178);i=Math.min(g/100,E/x),x=Math.round(x),m?(s=e/2-i*x/2+(t<500?17:0),r=T+(t-T-b-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-b-i*x)/2),(!a||Math.abs(_-x)>1)&&(a=Sv(x,y),S())},to(R,A){return this.lay?[s+(a.H-A)*i,r+R*i]:[s+R*i,r+A*i]},from(R,A){return this.lay?[(A-r)/i,a.H-(R-s)/i]:[(R-s)/i,(A-r)/i]},step(R){if(p=Math.max(0,p-R*2.2),c){c+=R,n.preview&&c>2&&S();return}let A=n.preview?.72:le(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=R,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,A,R,h[1]),n.preview)a.play(0,.66,R,h[0]);else{let _=a.m[0],v=95*R;if(M.ArrowLeft||M.ArrowRight||M.ArrowUp||M.ArrowDown){let T=(M.ArrowRight?1:0)-(M.ArrowLeft?1:0),b=(M.ArrowDown?1:0)-(M.ArrowUp?1:0);this.lay&&([T,b]=[b,-T]),_.tx=le(_.x+T*v*2.4,pn,Ct-pn),_.ty=le(_.y+b*v*2.4,a.H/2+pn,a.H-pn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===C||o[1]===C)){c=.001;let _=o[0]===C;_&&f++,n.preview||n.tell?.(_?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(R),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let D=h[1].path;D?(w=D,P=1):P=Math.max(0,P-R*5)},draw(R){let A=this.lay,D=(A?a.H:100)*i,_=(A?100:a.H)*i,v=i*$n;R.save(),R.shadowColor="rgba(12,13,18,.20)",R.shadowBlur=i*9,R.shadowOffsetX=i*2.4,R.shadowOffsetY=i*3.4,R.fillStyle="#fff",R.beginPath(),R.roundRect?R.roundRect(s,r,D,_,v):R.rect(s,r,D,_),R.fill(),R.restore();let T=(m,E,g,x,I)=>{let[L,U]=this.to(m,E),F=A?Math.PI/2:0;R.beginPath(),R.arc(L,U,g*i,x+F,I+F),R.stroke()},b=(m,E,g,x)=>{R.beginPath(),R.moveTo(...this.to(m,E)),R.lineTo(...this.to(g,x)),R.stroke()};R.strokeStyle="rgba(11,12,13,.16)",R.lineWidth=Math.max(1,i*.4),b(0,a.H/2,Ct,a.H/2),T(Ct/2,a.H/2,13,0,7),T(Ct/2,0,Mr/2,0,Math.PI),T(Ct/2,a.H,Mr/2,Math.PI,Math.PI*2),R.lineCap="butt",R.lineWidth=Math.max(2,i*1.5);for(let[m,E]of[[0,0],[a.H,1]]){R.strokeStyle=p>0&&a.goal===(E?-1:1)?Mt:ht;let g=m?-.6:.6;b(Ct/2-Mr/2,m+g,Ct/2+Mr/2,m+g)}if(P>0&&!a.goal&&w.length>1){R.globalAlpha=P*.75,R.strokeStyle=Mt,R.lineWidth=Math.max(1,i*.36),R.lineJoin="round",R.beginPath(),w.forEach((E,g)=>g?R.lineTo(...this.to(...E)):R.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:E))),R.stroke();let m=w[w.length-1];R.beginPath(),R.arc(...this.to(...m),i*1.3,0,7),R.stroke(),R.globalAlpha=1}for(let m=0;m<d.length-1;m+=2){let E=m/d.length;R.fillStyle=`rgba(11,12,13,${E*E*.13})`,R.beginPath(),R.arc(...this.to(...d[m]),Ft*i*Qe(.5,.95,E),0,7),R.fill()}a.p.y>-Ft*1.5&&a.p.y<a.H+Ft*1.5&&bt(R,"disc",...this.to(a.p.x,a.p.y),Ft*i,0),a.m.forEach((m,E)=>{let[g,x]=this.to(m.x,m.y);bt(R,E?"chalk":"plate",g,x,pn*i,.05),bt(R,E?"pearl":"steel",g,x,pn*i*.44,.1)})},down(R,A){if(c){c>.7&&(S(),n.tell?.("",0));return}u=!0,this.move(R,A)},move(R,A){if(n.touch&&!u)return;let[D,_]=this.from(R,A-(n.touch?34:0));a.m[0].tx=D,a.m[0].ty=_},up(){u=!1},key(R,A){M[R]=A,A&&c>.7&&(R==="Enter"||R===" ")&&S()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){S()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Ev(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let w=c[u],P=c[u+1],y=c[p],h=c[(p+1)%e],M=t[w][y]+t[P][h]-t[w][P]-t[y][h];M<l&&(l=M,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let w=c[(p+e-1)%e],P=c[p],y=c[(p+u-1)%e],h=c[(p+u)%e],M=t[w][P]+t[y][h]-t[w][h];for(let C=0;C<e-u-1;C++){let S=c[(p+u+C)%e],R=c[(p+u+C+1)%e],A=Math.min(t[S][P]+t[y][R],t[S][y]+t[P][R])-t[S][R]-M;A<l&&(l=A,d=[p,u,C,t[S][P]+t[y][R]>t[S][y]+t[P][R]])}}if(d){let[u,p,w,P]=d,y=Array.from({length:p},(M,C)=>c[(u+C)%e]),h=Array.from({length:e-p},(M,C)=>c[(u+p+C)%e]);return P&&y.reverse(),h.splice(w+1,0,...y),h}if(f){let u=c.slice(),[p,w]=f;for(let P=p+1,y=w;P<y;P++,y--)[u[P],u[y]]=[u[y],u[P]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):vd(e,l);p=r(p);let w=i(p);w<d-1e-9&&(d=w,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var vd=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Tv(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function yd(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,w=0,P=9,y=null,h=[],M=0,C=0,S=gt(u+1),R=b=>[s[0]+r[b][0]*s[2],s[1]+r[b][1]*s[3]];function A(){let b=n.preview?18:e[d],m=s[2]/s[3];r=Tv(b,m,1,S).map(([E,g])=>[E/m,g]),a=Ev(r.map(([E,g])=>[E*m,g])),o=[],l=0,f=null,w=0,M=0,h=[],n.preview?y=vd(b,S):f=a.best(26,S)}let D=(b,m)=>{let E=-1,g=Math.max(26,P*2.4);for(let x=0;x<r.length;x++){let[I,L]=R(x),U=Math.hypot(I-b,L-m);U<g&&(g=U,E=x)}return E};function _(b,m){if(l||b<0)return;let E=o.indexOf(b);E<0?(o.push(b),o.length===r.length&&v()):!m&&E===o.length-1?o.pop():m||(o.length=E+1)}function v(){l=.001;let b=a.long(o),m=a.long(f);C=Math.max(0,(b/m-1)*100);let E=C<.05;E&&(d=Math.min(d+1,e.length-1)),n.tell?.(E?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let g=(1-m/b)*100;return`${g<1?g.toFixed(1):Math.round(g)}% shorter`}),12e3)}function T(b,m,E,g,x=!0){let I=(L,U)=>{b.beginPath(),m.forEach(([F,z],B)=>B?b.lineTo(F+L,z+U):b.moveTo(F+L,z+U))};if(b.lineCap=b.lineJoin="round",x)for(let[L,U]of[[2.6,.05],[1.5,.07]])I(g*1.1,g*1.7),b.strokeStyle=`rgba(12,13,18,${U})`,b.lineWidth=g*L,b.stroke();I(0,0),b.strokeStyle=E,b.lineWidth=g,b.stroke()}return{size(b,m){t=b,i=m;let E=n.preview,g=s[2]/s[3],x=E?t*.13:i>t?34:Math.max(60,t*.12),I=E?i*.13:i>t?156:i<500?84:128,L=E?i*.13:i<500?52:84;s=[x,I,t-x*2,i-I-L],P=E?t*.024:le(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/g-1)>.05)&&A()},step(b){if(l&&(l+=b),!n.preview)return;for(let F of h)F.t+=b/.32;if(h.length&&h[0].t<1||(h=[],w-=b,w>0))return;let m=a.better(y);if(!m){if(f){A();return}f=y,w=3.2;return}let E=(F,z)=>F<z?`${F},${z}`:`${z},${F}`,g=F=>new Set(F.map((z,B)=>E(z,F[(B+1)%F.length]))),x=g(y),I=g(m),L=[...x].filter(F=>!I.has(F)).map(F=>F.split(",").map(Number)),U=[...I].filter(F=>!x.has(F)).map(F=>F.split(",").map(Number));for(let[F,z]of U){let B=L.findIndex($=>$.includes(F)||$.includes(z));B<0&&(B=0);let q=L.splice(B,1)[0]||[F,z],W=q.includes(F)?F:z,V=W===F?z:F;h.push({keep:W,from:q[0]===W?q[1]:q[0],to:V,t:0,id:E(F,z)})}y=m,w=.1,M++},draw(b){let m=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let E=new Set(h.map(x=>x.id)),g=f?Mt:ht;y.forEach((x,I)=>{let L=y[(I+1)%y.length];E.has(x<L?`${x},${L}`:`${L},${x}`)||T(b,[R(x),R(L)],g,m)});for(let x of h){let I=le(x.t),L=I*I*(3-2*I),U=R(x.from),F=R(x.to);T(b,[R(x.keep),[Qe(U[0],F[0],L),Qe(U[1],F[1],L)]],g,m)}}else{let E=l?[...o,o[0]]:o,g=E.map(R);if(l>.35&&C>=.05){let x=le((l-.35)/1.3),I=[...f,f[0]].map(R),L=x*(I.length-1),U=I.slice(0,Math.floor(L)+1);if(L%1){let F=I[Math.floor(L)],z=I[Math.floor(L)+1];U.push([Qe(F[0],z[0],L%1),Qe(F[1],z[1],L%1)])}g.length>1&&T(b,g,"rgba(11,12,13,.30)",m,!1),T(b,U,Mt,m*1.15)}else g.length&&!l&&g.push(c),g.length>1&&T(b,g,l&&C<.05?Mt:ht,m)}r.forEach((E,g)=>{let[x,I]=R(g),L=!n.preview&&!l&&g===o[0]&&o.length>1;bt(b,L?"steel":"black",x,I,P*(n.preview||o.includes(g)||l?1:1.12))})},down(b,m){if(c=[b,m],l){l>.8&&(A(),n.tell?.("",0));return}p=!0,_(D(b,m))},move(b,m){c=[b,m],p&&_(D(b,m),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=R(o[o.length-1]))},key(b,m){if(!m||l){m&&l>.8&&(b==="Enter"||b===" ")&&A();return}if(b==="ArrowLeft"&&o.length)o.pop(),c=o.length?R(o[o.length-1]):c;else if(b==="ArrowRight"||b==="ArrowUp"||b==="ArrowDown"||b==="Enter"||b===" "){let E=o.length?r[o[o.length-1]]:[0,0],g=-1,x=9;r.forEach((I,L)=>{let U=Math.hypot(I[0]-E[0],I[1]-E[1]);!o.includes(L)&&U<x&&(x=U,g=L)}),_(g),g>=0&&(c=R(g))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){A(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:d,tries:M,xy:r.map((b,m)=>R(m).map(Math.round)),top:f})}}var Eh=5.6,br=3.4,_d=3.4;function Nl(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,S)=>{if(S===o)return;let R=Math.cos(C[2]),A=Math.sin(C[2]),D=r*A-a*R;if(Math.abs(D)<1e-6)return;let _=((C[0]-t)*A-(C[1]-i)*R)/D,v=((C[0]-t)*a-(C[1]-i)*r)/D;_>1e-4&&_<u&&Math.abs(v)<Eh&&(u=_,p=["m",S])});let w=(C,S,R,A)=>{let D=C-t,_=S-i,v=D*r+_*a,T=D*D+_*_-R*R,b=v*v-T;if(b<0)return;let m=v-Math.sqrt(b);m>1e-4&&m<u&&(u=m,p=A)};for(let C of n.balls)w(C[0],C[1],br,["b"]);if(w(...n.goal,_d,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let P=n.m[p[1]],y=Math.cos(P[2]),h=Math.sin(P[2]),M=2*(r*y+a*h);r=M*y-r,a=M*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Av=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},Fl=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=le(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Rv(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[Qe(.2,.8,i())*n,0,Math.PI/2]:[0,Qe(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let P=0;P<=t&&c;P++){c=!1;for(let y=0;y<40;y++){let h;if(P)h=[Qe(9,n-9,i()),Qe(9,e-9,i())];else{let S=Qe(.3,.85,i());h=r?[a[0],S*e]:[S*n,a[1]]}let M=o[o.length-1];if(!(Math.hypot(h[0]-M[0],h[1]-M[1])<34)){if(P){let S=o[o.length-2],R=Math.atan2(M[1]-S[1],M[0]-S[0]),A=Math.atan2(h[1]-M[1],h[0]-M[0]),D=Math.abs(Math.atan2(Math.sin(A-R),Math.cos(A-R)));if(D<.75||D>2.5)continue}if(!(o.some((S,R)=>R&&R<o.length-1&&Fl(S,M,h)<13)||o.slice(0,-1).some((S,R)=>Fl(h,S,o[R+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((P,y)=>[P[0],P[1],Av(o[y],P,o[y+2])]),d=[],u=o.slice(1).map((P,y)=>[o[y],P]),p=P=>u.every(([y,h])=>Fl(P,y,h)>br+3.2)&&f.every(y=>Math.hypot(y[0]-P[0],y[1]-P[1])>Eh+br+2.5)&&d.every(y=>Math.hypot(y[0]-P[0],y[1]-P[1])>br*2+2)&&Math.hypot(l[0]-P[0],l[1]-P[1])>13&&P[0]>6&&P[1]>6&&P[0]<n-6&&P[1]<e-6;for(let P=0;P<f.length-1&&c;P++)for(let y=P+2;y<=f.length;y++){let h=f[P],M=y===f.length?l:f[y];if(d.some(S=>Fl(S,h,M)<br*.6))continue;let C=!1;for(let S=0;S<30&&!C;S++){let R=Qe(.25,.75,i()),A=[Qe(h[0],M[0],R),Qe(h[1],M[1],R)];p(A)&&(d.push(A),C=!0)}!C&&y===f.length&&(c=!1)}if(!c)continue;for(let P=0;P<60&&d.length<t+2;P++){let y=[Qe(7,n-7,i()),Qe(7,e-7,i())];p(y)&&d.push(y)}let w={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(P=>P[2])};if(Nl(w).lit){for(let P=0;P<40;P++)if(w.m.forEach((y,h)=>{y[2]=w.answer[h]+(i()<.5?-1:1)*Qe(.35,1.2,i())}),!Nl(w).lit)return w}}return null}function Md(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,w=0,P=0,y=null,h=null,M=gt(n.preview?8:Date.now()&65535);function C(){o=null;for(let v=n.preview?3:e[Math.min(c,e.length-1)];!o;v=Math.max(1,v-1))o=Rv(S.W,S.H,v,M);u=0,d=0,l=-1,p=0,P=0,y=o.m.map(v=>v[2]),h=Nl(o)}let S={W:100,H:100},R=(v,T)=>[r+v*s,a+T*s],A=(v,T)=>{let b=-1,m=15;return o.m.forEach((E,g)=>{let x=Math.hypot(E[0]-(v-r)/s,E[1]-(T-a)/s);x<m&&(m=x,b=g)}),b},D=v=>{let T=o.m[v],b=o.answer[v],m=Math.atan2(Math.sin(T[2]-b),Math.cos(T[2]-b));Math.abs(m)<.022?T[2]=b:Math.abs(Math.abs(m)-Math.PI)<.022&&(T[2]=b+Math.PI)};return{size(v,T){t=v,i=T;let b=n.preview,m=b?0:i>t?14:Math.max(24,t*.05),E=b?0:i>t?148:i<500?14:132,g=b?0:i<500?14:56,x=!b&&i<500?Math.max(m,n.edge+117):m,I=t-x*2,L=i-E-g,U=Math.min(I,L)/100,F=Math.round(Math.min(I/U,190)),z=Math.round(Math.min(L/U,190)),B=o&&Math.abs(F-S.W)<3&&Math.abs(z-S.H)<3;s=Math.min(I/F,L/z),r=(t-F*s)/2+(!b&&i<500?17:0),a=E+(L-z*s)/2,B||(S.W=F,S.H=z,C())},step(v){if(w+=v,n.preview&&!u){P+=v;let T=Math.floor(P/1.7),b=le((P-T*1.7)/1.25);if(T<o.m.length){let m=b*b*(3-2*b),E=Math.atan2(Math.sin(o.answer[T]-y[T]),Math.cos(o.answer[T]-y[T]));o.m[T][2]=y[T]+E*m+Math.sin(b*Math.PI)*.12*(1-b)}}h=Nl(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-v*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=v,n.preview&&u>3.2&&C())},draw(v){let{m:T,balls:b,goal:m}=o;v.fillStyle="#1b1d20",n.preview?v.fillRect(0,0,t,i):v.fillRect(r,a,o.W*s,o.H*s),v.save(),n.preview||(v.beginPath(),v.rect(r,a,o.W*s,o.H*s),v.clip());let[E,g]=R(...m),x=_d*s;if(d>.01){let W=x*14;v.globalAlpha=d,$f(v,E,g,W),v.globalAlpha=1}v.lineJoin="miter",v.lineCap="butt";for(let[W,V]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])v.strokeStyle=`rgba(255,255,255,${V})`,v.lineWidth=s*W,v.lineJoin="round",v.beginPath(),h.pts.forEach(($,ee)=>ee?v.lineTo(...R(...$)):v.moveTo(...R(...$))),v.stroke();let I=br*s;for(let W of b)bt(v,"stone",...R(...W),I);bt(v,"pearl",E,g,x),d>.01&&(v.globalAlpha=d,Ht(v,"lamp",E,g,x),v.globalAlpha=1);for(let W=0;W<T.length;W++)_(v,T[W],W===l||!n.preview&&!n.touch&&W===p&&l<0);v.strokeStyle="#fff",v.lineWidth=Math.max(1.4,s*.62),v.lineCap="round",v.beginPath(),h.pts.forEach((W,V)=>V?v.lineTo(...R(...W)):v.moveTo(...R(...W))),v.stroke();let L=h.pts[h.pts.length-1];if(!h.lit){let[W,V]=R(...L),$=v.createRadialGradient(W,V,0,W,V,s*4);$.addColorStop(0,"rgba(255,255,255,.5)"),$.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=$,v.fillRect(W-s*4,V-s*4,s*8,s*8)}for(let W=0;W<T.length;W++)Ht(v,"steel",...R(T[W][0],T[W][1]),s*1.15);v.fillStyle="#e4e5e6";let[U,F,z]=o.lamp,[B,q]=R(U,F);v.save(),v.translate(B,q),v.rotate(z),v.fillRect(-s,-s*2.6,s*3.4,s*5.2),v.restore(),v.restore()},down(v,T){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=A(v,T),l>=0){p=l;let b=o.m[l];f=[Math.atan2(T-a-b[1]*s,v-r-b[0]*s),b[2]],this.last=[v,T]}},move(v,T){if(l<0){let F=A(v,T);F>=0&&(p=F);return}let b=o.m[l],m=r+b[0]*s,E=a+b[1]*s,g=v-m,x=T-E;if(Math.hypot(g,x)<7){f=[Math.atan2(x,g),b[2]];return}let L=Math.atan2(x,g),U=Math.atan2(Math.sin(L-f[0]),Math.cos(L-f[0]));b[2]=f[1]+U,D(l)},up(){l=-1},key(v,T){if(T){if(u){(v==="Enter"||v===" ")&&C();return}v==="Enter"||v===" "||v==="ArrowUp"||v==="ArrowDown"?p=(p+(v==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=v==="ArrowLeft"?-.012:.012,D(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(v=>[...R(v[0],v[1]).map(Math.round),+v[2].toFixed(3)]),answer:o.answer,s})};function _(v,[T,b,m],E){let[g,x]=R(T,b),I=Eh*s,L=Math.max(2,s*1.05);v.save(),v.translate(g,x),E&&(v.strokeStyle="rgba(255,255,255,.4)",v.lineWidth=1,v.beginPath(),v.arc(0,0,I*1.35,0,7),v.stroke()),v.save(),v.translate(s*.9,s*1.5),v.rotate(m),v.lineCap="round";for(let[z,B]of[[3.2,.05],[2,.09],[1.1,.12]])v.strokeStyle=`rgba(12,13,18,${B})`,v.lineWidth=L*z,v.beginPath(),v.moveTo(-I,0),v.lineTo(I,0),v.stroke();v.restore(),v.rotate(m);let U=Math.cos(m)>=0?1:-1,F=v.createLinearGradient(0,-L/2*U,0,L/2*U);for(let[z,B]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(z,B);v.fillStyle=F,v.fillRect(-I,-L/2,I*2,L),v.fillStyle="#e4e5e6",v.fillRect(-I-L*.35,-L*.7,L*.7,L*1.4),v.fillRect(I-L*.35,-L*.7,L*.7,L*1.4),v.restore()}}var _a=" abcdefghijklmnopqrstuvwxyz.,\u2019",Zt=_a.length,Fn=14,Ii=10,Mn=144,ns=Fn*Ii,ya=Zt*Ii+ns*Mn+Mn+Mn*Zt+Zt,Cv=Ti.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),wr=Uint8Array.from(Cv,n=>_a.indexOf(n));function Iv(n){let e=gt(n),t=new Float32Array(ya),i=new Float32Array(ya),s=new Float32Array(ya),r=new Float32Array(ya),a=new Float32Array(ns),o=new Float32Array(Mn),c=new Float32Array(Mn),l=new Float32Array(ns),f=new Float32Array(Zt),d=Zt*Ii,u=d+ns*Mn,p=u+Mn,w=p+Mn*Zt,P=0,y=0,h=new Uint8Array(Fn);for(let S=0;S<d;S++)t[S]=ln(e)*.5;for(let S=d;S<u;S++)t[S]=ln(e)*.14;for(let S=p;S<w;S++)t[S]=ln(e)*.05;function M(S,R,A=1){for(let v=0;v<Fn;v++){let T=S[R+v]*Ii;for(let b=0;b<Ii;b++)a[v*Ii+b]=t[T+b]}for(let v=0;v<Mn;v++){let T=t[u+v],b=d+v*ns;for(let m=0;m<ns;m++)T+=t[b+m]*a[m];o[v]=Math.tanh(T)}let D=-1e9;for(let v=0;v<Zt;v++){let T=t[w+v],b=p+v*Mn;for(let m=0;m<Mn;m++)T+=t[b+m]*o[m];f[v]=T/A,f[v]>D&&(D=f[v])}let _=0;for(let v=0;v<Zt;v++)_+=f[v]=Math.exp(f[v]-D);for(let v=0;v<Zt;v++)f[v]/=_;return f}function C(S=32){r.fill(0);for(let _=0;_<S;_++){let v=e()*(wr.length-Fn-1)|0,T=wr[v+Fn];for(let m=0;m<Fn;m++)h[m]=e()<.01?e()*Zt|0:wr[v+m];M(h,0);let b=0;for(let m=1;m<Zt;m++)f[m]>f[b]&&(b=m);y+=((b===T?1:0)-y)*.0012,c.fill(0);for(let m=0;m<Zt;m++){let E=(f[m]-(m===T?1:0))/S,g=p+m*Mn;r[w+m]+=E;for(let x=0;x<Mn;x++)r[g+x]+=E*o[x],c[x]+=E*t[g+x]}l.fill(0);for(let m=0;m<Mn;m++){let E=c[m]*(1-o[m]*o[m]),g=d+m*ns;r[u+m]+=E;for(let x=0;x<ns;x++)r[g+x]+=E*a[x],l[x]+=E*t[g+x]}for(let m=0;m<Fn;m++){let E=h[m]*Ii;for(let g=0;g<Ii;g++)r[E+g]+=l[m*Ii+g]}}P++;let R=1-.9**P,A=1-.99**P,D=.008/(1+P/1200);for(let _=0;_<ya;_++)i[_]=i[_]*.9+r[_]*.1,s[_]=s[_]*.99+r[_]*r[_]*.01,t[_]-=D*i[_]/R/(Math.sqrt(s[_]/A)+1e-6)}return{guess:M,lesson:C,get t(){return P},get right(){return y},rnd:e}}var bd=(n,e)=>{for(let t=0;t<Zt;t++)if(e-=n[t],e<=0)return t;return 0};function wd(n){let e=1,t=1,i,s,r=new Float32Array(Zt),a=new Float32Array(Zt),o=0,c=3,l,f=0,d=-1,u=[],p=-1,w=0,P=[0,100,1e3,5e3],y=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],M=()=>{let E=i.rnd()*(wr.length-400)|0;for(;wr[E+Fn-1];)E++;return[...wr.subarray(E,E+Fn)]},C=0;function S(){i=Iv(c++),s=M(),C=Fn,l=[],f=0,d=-1,o=0,w=0,A()}let R=()=>y+.35*Math.exp(-i.t/500),A=()=>{if(r.set(i.guess(s,s.length-Fn,R())),s[s.length-1]===0&&r[0]<1){let E=1/(1-r[0]);r[0]=0;for(let g=1;g<Zt;g++)r[g]*=E}},D=E=>E.map(g=>_a[g]).join(""),_=()=>D(s.slice(C));function v(E){let g=M();for(let I=0;I<E+14;I++)g.push(bd(i.guess(g,g.length-Fn,R()),i.rnd()));let x=D(g.slice(Fn)).trim().slice(0,E);return x.slice(0,Math.max(x.lastIndexOf(" "),E*.7|0))}S();let T=(E,g)=>{E.font=`400 ${g}px Newsreader,Georgia,serif`,E.textBaseline="alphabetic",E.textAlign="left"};function b(E,g,x){let I=[],L="";for(let U of g.split(" ")){let F=L?L+" "+U:U;for(L&&E.measureText(F).width>x?(I.push(L),L=U):L=F;E.measureText(L).width>x&&L.length>1;){let z=L.length-1;for(;z>1&&E.measureText(L.slice(0,z)).width>x;)z--;I.push(L.slice(0,z)),L=L.slice(z)}}return I.push(L),I}let m=()=>{let E=t>e,g=E?20:Math.max(40,e*.09),x=e-g*2,I=t-(t<500?58:96),L=E?27:t<500?25:le(e*.029,28,46);return{tall:E,x:g,wide:x,barY:I,size:L}};return{size(E,g){e=E,t=g},step(E){let g=performance.now(),x=n.preview?2.2:8;for(;performance.now()-g<x&&(!n.preview&&f<P.length&&i.t>=P[f]&&l.push([h[f++],v(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););w=Math.max(0,w-E),o+=E;let I=d>=0?0:n.preview?.05:.07;if(o>I&&!(w>0&&d<0)){o=0;let L=d>=0?d:bd(r,i.rnd());d>=0&&(w=.45),d=-1,(L||s[s.length-1])&&s.push(L),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}A();for(let L=0;L<Zt;L++)a[L]+=(r[L]-a[L])*(1-Math.exp(-E*14));n.preview&&i.t>9e3&&S()},draw(E){if(n.preview){let pe=e*.088,Te=e*.09,ve=pe*1.24,Ae=7;T(E,pe);let Le=b(E,_(),e*.82),me=Math.max(0,Le.length-Ae),Ke=t*.5-Ae*ve/2+pe*.95;E.fillStyle=ht,Le.slice(me).forEach((X,We,Oe)=>{E.globalAlpha=We===Oe.length-1?1:.28+.72*(We+1)/Oe.length,E.fillText(X,Te,Ke+We*ve)}),E.globalAlpha=1;let Xe=Le[Le.length-1];E.fillStyle=Mt,E.fillRect(Te+E.measureText(Xe).width+(s[s.length-1]===0?pe*.24:pe*.05),Ke+(Le.length-me-1)*ve-pe*.74,Math.max(1.5,pe*.07),pe*.95);return}let{tall:g,x,wide:I,barY:L,size:U}=m(),F=g?150:t<500?122:Math.max(150,t*.19),z=g?17:t<500?16:le(e*.0145,17,23),B=g?13:15,q=t<500?0:l.length;for(let pe=0;pe<q;pe++){Vt(E,l[pe][0],x,F,B,Ri),T(E,z),E.fillStyle="rgba(11,12,13,.62)";let Te=b(E,l[pe][1],g?I:I-210).slice(0,g?t<720?1:2:1);g?(Te.forEach((ve,Ae)=>E.fillText(ve,x,F+22+Ae*z*1.25)),F+=22+Te.length*z*1.25+14):(E.fillText(Te[0],x+210,F+1),F+=z*1.95)}let W=U*1.22,V=F+(q?g?10:18:0),$=Math.max(1,Math.floor((L-(t<500?34:64)-V)/W));Vt(E,"Now",x,V,B,Ri),T(E,U);let ee=b(E,_(),I),O=ee.slice(-Math.min($,g?7:4)),G=V+U*1.12;O.forEach((pe,Te)=>{E.fillStyle=ht,E.globalAlpha=Te===O.length-1?1:.35+.5*(Te+1)/O.length,E.fillText(pe,x,G+Te*W)}),E.globalAlpha=1;let J=O[O.length-1];E.fillStyle=Mt,E.fillRect(x+E.measureText(J).width+(s[s.length-1]===0?U*.24:U*.05),G+(O.length-1)*W-U*.74,3,U*.95),u=[];let ce=g?15:Zt,ie=I/ce,fe=Math.ceil(Zt/ce),Me=t<500||g?26:52,de=Me+28;for(let pe=0;pe<Zt;pe++){let Te=x+(pe%ce+.5)*ie,ve=L-(fe-1-(pe/ce|0))*de,Ae=a[pe],Le=Ae===Math.max(...a);E.fillStyle=Le?Mt:pe===p?ht:"rgba(11,12,13,.80)",E.fillRect(Te-ie*.28,ve-Math.max(1.5,Ae*Me),ie*.56,Math.max(1.5,Ae*Me)),Vt(E,pe?_a[pe]:"\u2423",Te,ve+19,g?15:16,pe===p?ht:Ri,"center"),u.push([Te,ve,ie,de])}},hit(E,g){return u.findIndex(([x,I,L,U])=>Math.abs(E-x)<L/2&&g>I-U+24&&g<I+28)},down(E,g){let x=this.hit(E,g);x>=0&&(d=x)},move(E,g){p=n.touch?-1:this.hit(E,g)},out(){p=-1},up(){},type(E){let g=_a.indexOf(E.toLowerCase()==="'"?"\u2019":E.toLowerCase());return g<0?!1:(s.push(g),w=1.1,A(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:S,peek:()=>({t:i.t,right:i.right,text:_().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var Th=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[is,ss,rs,as,os,ls,cs,hs]=Th;function Pv(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),w=new Uint8Array(i),P=new Uint8Array(s),y=new Float64Array(s),h=new Float64Array(s),M=new Float64Array(8),C=(A,D)=>{let _=A/n|0,v=(_*t+A-_*n)*2;M[0]=D[v],M[1]=D[v+1],M[2]=D[v+2],M[3]=D[v+3];let T=v+t*2;return M[6]=D[T],M[7]=D[T+1],M[4]=D[T+2],M[5]=D[T+3],v};function S(A,D){D.fill(0);for(let _=0;_<s;_++){let v=C(_,A),T=v+t*2,b=a[_],m=M[0]*b,E=M[1]*b,g=M[2]*b,x=M[3]*b,I=M[4]*b,L=M[5]*b,U=M[6]*b,F=M[7]*b;D[v]+=is*m+ss*E+rs*g+as*x+os*I+ls*L+cs*U+hs*F,D[v+1]+=ss*m+is*E+hs*g+cs*x+ls*I+os*L+as*U+rs*F,D[v+2]+=rs*m+hs*E+is*g+ls*x+cs*I+as*L+os*U+ss*F,D[v+3]+=as*m+cs*E+ls*g+is*x+hs*I+rs*L+ss*U+os*F,D[T+2]+=os*m+ls*E+cs*g+hs*x+is*I+ss*L+rs*U+as*F,D[T+3]+=ls*m+os*E+as*g+rs*x+ss*I+is*L+hs*U+cs*F,D[T]+=cs*m+as*E+os*g+ss*x+rs*I+hs*L+is*U+ls*F,D[T+1]+=hs*m+rs*E+ss*g+os*x+as*I+cs*L+ls*U+is*F}for(let _=0;_<i;_++)w[_]&&(D[_]=0)}function R(A,D){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let b=T/n|0,m=(b*t+T-b*n)*2,E=m+t*2,g=a[T]*Th[0];for(let x=0;x<4;x++)p[m+x]+=g,p[E+x]+=g}S(o,u);let _=0;for(let T=0;T<i;T++)l[T]=w[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],_+=l[T]*f[T];let v=0;for(;v<A&&_>1e-12;v++){S(d,u);let T=0;for(let g=0;g<i;g++)T+=d[g]*u[g];let b=_/T,m=0;for(let g=0;g<i;g++)o[g]+=b*d[g],l[g]-=b*u[g],f[g]=l[g]/p[g],m+=l[g]*f[g];let E=m/_;_=m;for(let g=0;g<i;g++)d[g]=f[g]+E*d[g];if(v%4===3&&performance.now()>D)break}return v}return{nx:n,ny:e,x:r,u:o,set(A,D,_=.42){c.fill(0),w.fill(0),P.fill(0);let v=le(Math.round(_*e),2,e-3);for(let T=0;T<n;T++)P[v*n+T]=1;for(let T=0;T<=n;T++)c[(v*t+T)*2+1]=1.6/n;for(let[T,b,m]of A){let E=le(Math.round(T*n),1,n-1),g=le(Math.round(b*e),1,e-1);for(let x=-1;x<=1;x++)for(let I=-1;I<=1;I++){let L=((g+x)*t+E+I)*2;m?w[L]=w[L+1]=1:c[L+1]+=.5/9}for(let x=-2;x<2;x++)for(let I=-2;I<2;I++)E+I>=0&&E+I<n&&g+x>=0&&g+x<e&&Math.hypot(I+.5,x+.5)<2&&(P[(g+x)*n+E+I]=1)}for(let T=0;T<i;T++)w[T]&&(o[T]=0);D&&(r.fill(1),o.fill(0))},loosen(A){let D=0;for(let _=0;_<s;_++)D+=r[_];D/=s;for(let _=0;_<s;_++)r[_]=Qe(r[_],D,A)},step(A,D,_){let v=performance.now();R(D,v+_);let T=0;for(let g=0;g<s;g++){C(g,o);let x=0;for(let I=0;I<8;I++){let L=0;for(let U=0;U<8;U++)L+=Th[I*8+U]*M[U];x+=L*M[I]}y[g]=3*r[g]*r[g]*x,y[g]>T&&(T=y[g])}for(let g=0;g<e;g++)for(let x=0;x<n;x++){let I=0,L=0;for(let F=Math.max(0,g-1);F<=Math.min(e-1,g+1);F++)for(let z=Math.max(0,x-1);z<=Math.min(n-1,x+1);z++){let B=1.8-Math.hypot(z-x,F-g),q=F*n+z;B>0&&(I+=B*r[q]*y[q],L+=B)}let U=g*n+x;h[U]=Math.sqrt(I/L/r[U]/(T||1))}let b=0,m=1e3,E=(g,x)=>P[g]?1:le(r[g]*h[g]/x,Math.max(.02,r[g]-.1),Math.min(1,r[g]+.1));for(let g=0;g<34;g++){let x=(b+m)/2,I=0;for(let L=0;L<s;L++)I+=E(L,x);I>A*s?b=x:m=x}for(let g=0;g<s;g++)r[g]=E(g,m);return performance.now()-v}}}function Sd(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,w=.7,P=n.preview?.2:.22,y=n.preview,h=()=>y?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],M=D=>s.set(o,D,w);function C(){o=h(),w=y?.8:p?.66:.7,f=1,u=0,d=P,M(!0)}let S=(D,_)=>[le((D-a[0])/a[2],.03,.97),le((_-a[1])/a[3],.04,.96)],R=(D,_)=>o.findIndex(([v,T])=>Math.hypot(a[0]+v*a[2]-D,a[1]+T*a[3]-_)<30),A=()=>a[1]+w*a[3];return{size(D,_,v){let T=p;e=D,t=_,i=v,p=t>e;let b=y?t*.05:p?136:Math.min(104,t*.24),m=y?t*.05:p?92:62,E=y||p?0:Math.max(24,e*.05);if(a=[E,b,e-E*2,t-b-m],s&&T===p)return;let g=y?2500:n.touch?2300:4200,x=Math.sqrt(a[2]*a[3]/g),I=Math.round(a[2]/x),L=Math.round(a[3]/x);r?.dispose(),s=Pv(I,L),r=Gn(I+2,L+2),C()},step(D){if(u+=D,f+=(d-f)*(1-Math.exp(-D*.8)),y){let _=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(_-o[2][0])>.02&&(o[2]=[_,.76],M(),s.loosen(.02))}s.step(f,y?14:34,y?2:7)},draw(D){let{nx:_,ny:v,x:T}=s,b=r.v,m=_+2;b.fill(0);for(let I=0;I<v;I++)for(let L=0;L<_;L++)b[(I+1)*m+L+1]=T[I*_+L];let E=a[2]/_,g=a[3]/v;r.paint(D,a[0]-E,a[1]-g,a[2]+E*2,a[3]+g*2,i,{deep:E*1.4,lo:.34,hi:.98,far:E*.9});let x=y?e*.032:n.touch?13:15;for(let[I,L,U]of o)bt(D,U?"steel":"pearl",a[0]+I*a[2],a[1]+L*a[3],x)},down(D,_){c=R(D,_),c<0&&Math.abs(_-A())<16&&(c=-2),l=[D,_,!1]},move(D,_){if(l&&(Math.hypot(D-l[0],_-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let v=w;if(w=le((_-a[1])/a[3],.12,.9),Math.abs(w-v)<.004){w=v;return}}else{let[v,T]=S(D,_);o[c]=[v,T,o[c][2]]}M(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let D=o.filter(_=>!_[2]).length;c>=0?!o[c][2]&&D>1&&o.splice(c,1):D<7&&o.push(S(l[0],c===-2?A()-12:l[1])),M(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let D=o.filter(_=>!_[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${D} ${D===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:w,left:s.x.reduce((D,_)=>D+_,0)/s.x.length})}}var us=.1;function Lv(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(us),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,w=1/36,P=[0,3,4,1,2,7,8,5,6],y=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],M=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(R,A,D,_)=>{let v=1-1.5*(D*D+_*_);R[0][A]=u*v;for(let T=1;T<9;T++){let b=3*(y[T]*D+h[T]*_);R[T][A]=(T<5?p:w)*(v+b+b*b/2)}};for(let R=0;R<i;R++)C(r,R,us,0),C(a,R,us,0);function S(){let[R,A,D,_,v,T,b,m,E]=r,[g,x,I,L,U,F,z,B,q]=a,W=[0,0,0,0,0,0,0,0,0],V=0,$=0;for(let O=1;O<e-1;O++)for(let G=1,J=O*n+1;G<n-1;G++,J++){if(l[J])continue;let ce=R[J],ie,fe,Me,de,pe,Te,ve,Ae;if(f[J]){for(let ge=1;ge<9;ge++)if(l[J+M[ge]]){let Ee=r[P[ge]][J];W[ge]=Ee,V-=2*Ee*y[ge],$-=2*Ee*h[ge]}else W[ge]=r[ge][J+M[ge]];ie=W[1],fe=W[2],Me=W[3],de=W[4],pe=W[5],Te=W[6],ve=W[7],Ae=W[8]}else ie=A[J-1],fe=D[J-n],Me=_[J+1],de=v[J+n],pe=T[J-1-n],Te=b[J+1-n],ve=m[J+1+n],Ae=E[J-1+n];let Le=ce+ie+fe+Me+de+pe+Te+ve+Ae,me=(ie+pe+Ae-Me-Te-ve)/Le,Ke=(fe+pe+Te-de-ve-Ae)/Le,Xe=1-1.5*(me*me+Ke*Ke),X=Le*p,We=Le*w,Oe=3*me,H=3*Ke,N=Oe+H,K=Oe-H,Q=Oe*Oe/2,re=H*H/2,xe=N*N/2,we=K*K/2;o[J]=me,c[J]=Ke;let ae=X*(Xe+Oe+Q),he=X*(Xe+H+re),be=X*(Xe-Oe+Q),De=X*(Xe-H+re),Se=We*(Xe+N+xe),ye=We*(Xe-K+we),Ue=We*(Xe-N+xe),ke=We*(Xe+K+we),Ye=ie-ae+Me-be+pe-Se+Te-ye+ve-Ue+Ae-ke,Y=fe-he+de-De+pe-Se+Te-ye+ve-Ue+Ae-ke,_e=pe-Se-Te+ye+ve-Ue-Ae+ke,oe=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Ye*Ye+Y*Y+2*_e*_e)/Le)));g[J]=ce+(Le*u*Xe-ce)*oe,x[J]=ie+(ae-ie)*oe,I[J]=fe+(he-fe)*oe,L[J]=Me+(be-Me)*oe,U[J]=de+(De-de)*oe,F[J]=pe+(Se-pe)*oe,z[J]=Te+(ye-Te)*oe,B[J]=ve+(Ue-ve)*oe,q[J]=Ae+(ke-Ae)*oe}for(let O=0;O<n;O++)C(a,O,us,0),C(a,i-n+O,us,0);for(let O=1;O<e-1;O++){let G=O*n;C(a,G,us,0);for(let J=0;J<9;J++)a[J][G+n-1]=a[J][G+n-2];o[G+n-1]=o[G+n-2],c[G+n-1]=c[G+n-2]}d.fx=V,d.fy=$;let ee=r;r=a,a=ee}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:S,fill(R){let A=l.slice();l.fill(0);for(let D=2;D<e-2;D++)for(let _=3;_<n-3;_++){let v=!1;for(let T=0,b=R.length-1;T<R.length;b=T++){let[m,E]=R[T],[g,x]=R[b];E>D!=x>D&&_<(g-m)*(D-E)/(x-E)+m&&(v=!v)}v&&(l[D*n+_]=1)}for(let D=n+1;D<i-n-1;D++){l[D]?o[D]=c[D]=0:A[D]&&(C(r,D,0,0),C(a,D,0,0)),f[D]=0;for(let _=1;_<9;_++)l[D+M[_]]&&(f[D]=1)}},at(R,A){R=le(R,0,n-1.001),A=le(A,0,e-1.001);let D=R|0,_=A|0,v=R-D,T=A-_,b=_*n+D,m=(1-v)*(1-T),E=v*(1-T),g=(1-v)*T,x=v*T;return[o[b]*m+o[b+1]*E+o[b+n]*g+o[b+n+1]*x,c[b]*m+c[b+1]*E+c[b+n]*g+c[b+n+1]*x]}}}var Dv=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),Ah={Wing:[Dv,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function Ed(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],w=0,P=0,y=0,h=0,M=1,C=n.preview?6:5,S=(_,v)=>r?[t>e?e-v*a:0,_*a]:[_*a,v*a],R=(_,v)=>r?[v/a,(e-_)/a]:[_/a,v/a];function A(){let[_]=c?[c]:Ah[o],v=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:v,b=Math.cos(l),m=Math.sin(l),E=s.W*(n.preview?.36:.32),g=s.H/2,x=_.map(([V,$])=>[E+(V*b-$*m)*T,g+(V*m+$*b)*T]);M=Math.max(...x.map(V=>V[0]))-Math.min(...x.map(V=>V[0])),M=Math.max(M,Math.max(...x.map(V=>V[1]))-Math.min(...x.map(V=>V[1]))),s.fill(x);let I=u.v,L=s.W;I.fill(0);let U=x.map(V=>V[0]),F=x.map(V=>V[1]),z=Math.max(1,Math.min(...U)-6|0),B=Math.min(L-2,Math.max(...U)+7|0),q=Math.max(1,Math.min(...F)-6|0),W=Math.min(s.H-2,Math.max(...F)+7|0);for(let V=q;V<=W;V++)for(let $=z;$<=B;$++){let ee=!1,O=1e9;for(let G=0,J=x.length-1;G<x.length;J=G++){let[ce,ie]=x[G],[fe,Me]=x[J],de=fe-ce,pe=Me-ie;ie>V!=Me>V&&$<de*(V-ie)/pe+ce&&(ee=!ee);let Te=le((($-ce)*de+(V-ie)*pe)/(de*de+pe*pe||1)),ve=$-ce-de*Te,Ae=V-ie-pe*Te;O=Math.min(O,ve*ve+Ae*Ae)}O=Math.sqrt(O)*(ee?1:-1),I[r?$*s.H+(s.H-1-V):V*L+$]=le(.42+(O+.6)*.11)}}function D(){let _=n.preview?22:le(Math.round(s.H*.26),20,44);p=Array.from({length:_},(v,T)=>{let b=(T+.5)/_*(s.H-4)+2;return{y:b,pts:Array.from({length:Math.ceil(s.W*.12/1.4)},(m,E)=>[s.W*.12-E*1.4,b]).filter(m=>m[0]>0)}})}return{size(_,v,T){let b=s&&r;e=_,t=v,i=T,r=t>e*1.15;let m=r?t:e,E=r?e:t,g=n.preview?9e3:n.touch?15e3:3e4,x=Math.sqrt(m*E/g);if(s&&b===r&&Math.abs(Math.ceil(m/x)-s.W)<3){a=m/(s.W-1);return}a=x,s=Lv(Math.ceil(m/x)+1,Math.ceil(E/x)+1,n.preview?.518:.512),u?.dispose(),u=Gn(r?s.H:s.W,r?s.W:s.H),A(),D()},step(_){if(h+=_,w++,n.preview){let E=.1+.3*Math.max(0,Math.sin(h*.45-.6));Math.abs(E-l)>.02&&(l=E,A())}let v=performance.now(),T=0;for(;T<C&&(T<2||performance.now()-v<9);T++)s.step();let b=.5*us*us*M,m=.03;P+=(s.out.fx/b-P)*m,y+=(-s.out.fy/b-y)*m;for(let E of p){for(let g of E.pts){let[x,I]=s.at(g[0],g[1]),[L,U]=s.at(g[0]+x*T/2,g[1]+I*T/2);g[0]+=L*T,g[1]+=U*T}for((!E.pts.length||E.pts[E.pts.length-1][0]>1.3)&&E.pts.push([0,E.y]);E.pts.length&&E.pts[0][0]>s.W-1.5;)E.pts.shift();for(let g=E.pts.length-1;g>0;g--){let x=E.pts[g],I=E.pts[g-1];if(s.solid[(x[1]+.5|0)*s.W+(x[0]+.5|0)]){I&&(I[2]=1),E.pts.splice(g,1),E.pts[g]&&(E.pts[g][2]=1);continue}if(x[2])continue;let L=Math.hypot(x[0]-I[0],x[1]-I[1]);L>9?x[2]=1:L>2.4&&E.pts.length<(n.preview?260:560)&&E.pts.splice(g,0,[(x[0]+I[0])/2,(x[1]+I[1])/2])}E.pts.length>640&&E.pts.shift()}},draw(_){let v=n.preview?1:1.25,T=(p.length-1)/2;if(_.lineJoin=_.lineCap="round",p.forEach((E,g)=>{let x=Math.abs(g-T)<1.1;_.strokeStyle=x?Mt:"rgba(11,12,13,.62)",_.lineWidth=x?v*1.5:v,_.beginPath(),E.pts.forEach((I,L)=>{let[U,F]=S(I[0],I[1]);L&&!I[2]?_.lineTo(U,F):_.moveTo(U,F)}),_.stroke()}),!n.preview){let E=t>e,g=0,x=E?0:-20,I=E?250:270,L=E?200:170;_.save(),_.globalCompositeOperation="destination-out",_.translate(g,x),_.scale(I,L);let U=_.createRadialGradient(.3,E?.52:.44,0,.3,E?.52:.44,.62);U.addColorStop(0,"#000"),U.addColorStop(.55,"#000"),U.addColorStop(1,"#0000"),_.fillStyle=U,_.fillRect(-.4,0,1.6,1.2),_.restore()}let b=r?e-(s.H-1)*a-a/2:-a/2,m=-a/2;u.paint(_,b,m,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&ni(_,d,ht,3)},down(_,v){let[T,b]=R(_,v),m=s.W*.32,E=s.H/2;Math.hypot(T-m,b-E)<M*.62?f=[Math.atan2(b-E,T-m),l,T,b]:d=[[_,v]]},move(_,v){if(f){let[,T]=R(_,v),b=le(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(b-l)>.012&&(l=b,A())}else if(d){let T=d[d.length-1];Math.hypot(_-T[0],v-T[1])>5&&d.push([_,v])}},up(){f=null;let _=d;if(d=null,!_)return;let v=_.map(([L,U])=>R(L,U)),T=v.map(L=>L[0]),b=v.map(L=>L[1]),m=Math.max(...T)-Math.min(...T),E=Math.max(...b)-Math.min(...b);if(Math.min(m,E)<5||v.length<8)return n.tell?.("Draw a closed shape",2500);let g=Math.min(1,s.W*.4/m,s.H*.6/E),x=(Math.max(...T)+Math.min(...T))/2,I=(Math.max(...b)+Math.min(...b))/2;c=v.map(([L,U])=>[(L-x)*g,(U-I)*g]),l=0,A()},key(_,v){if(v){if(_==="ArrowUp"||_==="ArrowRight")l=le(l+.05,-1.2,1.2);else if(_==="ArrowDown"||_==="ArrowLeft")l=le(l-.05,-1.2,1.2);else return;A()}},more:()=>[[c?"Yours":o,()=>{let _=Object.keys(Ah);o=c?_[0]:_[(_.indexOf(o)+1)%_.length],c=null,l=Ah[o][1],A()}]],read:()=>[Math.max(0,P).toFixed(2),`drag. Lift: ${y.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:P,lift:y,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Fv(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,M)=>{M?t.set(h,M):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let M=20+18*Math.sqrt(h);d(e-h,Math.round(M*(.5+n()))),d(e+h,-Math.round(M*(.5+n())))}function p(h,M){let C=o,S=M,R=0;for(let A=0;A<400&&S>0;A++){u();let D=h>0?s:i,_=Math.abs(f(D)),v=Math.min(_,S);if(!v)break;d(D,f(D)+h*v),S-=v,R+=v*D,o=D,l.push([D,h*v])}return u(),{got:M-S,price:R/Math.max(1,M-S),from:C,to:o}}function w(h,M,C){(h>0?M>=s:M<=i)||(d(M,f(M)+h*C),h>0?i=Math.max(i,M):s=Math.min(s,M))}function P(h){c+=h,l=[],a+=ln(n)*5.5*Math.sqrt(h),r+=(-r*.5+ln(n)*.9/Math.sqrt(h)*.55)*h;let M=(i+s)/2;for(let C=y(420*h);C>0;C--){let S=n()<.5+le((a-M)*.006,-.2,.2)?1:-1,R=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),A=n()<.015&&R>6;w(S,S>0?s-R:i+R,A?260+n()*500|0:4+n()*26|0)}for(let[C,S]of t){let R=Math.abs(C-M);R>130?t.delete(C):n()<h*(.3+R*.004)&&d(C,Math.trunc(S*n()*.9))}for(let C=y(30*h*(1+Math.abs(r)*.9));C>0;C--){let S=.5+.34*Math.tanh(r*.9+(a-M)*.035);p(n()<S?1:-1,8+Math.exp(ln(n)*.9+3)|0)}u()}let y=h=>{let M=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+ln(n)*Math.sqrt(h)));let S=n();for(;S>C;)M++,S*=n();return M};return{step:P,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function Td(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],w=[],P=0,y=1e4,h=0,M=90,C=0,S=0,R=60,A=new Map,D=gt(n.preview?12:Date.now()&65535),_=n.preview?.1:.075,v=x=>`$${(x/100).toFixed(2)}`,T=()=>{s=Fv(D),p=[],w=[],A.clear();for(let x=0;x<40;x++)s.step(.1);if(u=y=s.mid,o)for(let x=0;x<o;x++)E()},b=()=>Math.ceil(R);function m(x){let I=1-Math.exp(-x*5);for(let[L,U]of s.book){let F=Math.abs(U),z=A.get(L)||0;A.set(L,z+(F-z)*I)}for(let[L,U]of A)s.book.has(L)||(U<1?A.delete(L):A.set(L,U*(1-I)))}function E(){s.step(_),m(_);let x=Math.floor(s.mid-75),I=new Uint8Array(150);for(let F=0;F<150;F++){let z=A.get(x+F)||0;I[F]=Math.round(255*(1-Math.exp(-z/420)))}let L=0,U=0;for(let[,F]of s.trades)F>0?L+=F:U-=F;p.push({lo:x,c:I,p:y+=(s.mid-y)*.45,bid:s.bid,ask:s.ask,buy:L,sell:U}),p.length>o+2&&(p.shift(),w=w.filter(F=>--F.i>0))}function g(x){let I=s.mid,L=s.take(x,900);if(!L.got)return;w.push({i:p.length-1,p:L.to,side:x});let U=Math.max(1,Math.round(Math.abs(s.mid-I)));n.tell?.(`You ${x>0?"bought":"sold"} ${L.got} at ${v(L.price)} on average. That moved the price ${U} ${U===1?"cent":"cents"}`,5e3)}return{size(x,I,L){e=x,t=I,i=L;let U=n.preview;for(M=U?e*.17:t>e?92:168,C=U?0:t>e?148:t<500?78:132,S=U?0:58,R=U||t<500?34:52,l=(t-C-S)/R,c=U?3:t>e?2.5:4,o=Math.ceil((e-M)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):E()}for(;p.length>o+2;)p.shift()},step(x){for(P+=x,d+=x;d>_;)d-=_,E();u+=(s.mid-u)*(1-Math.exp(-x*1.4))},draw(x){let I=t-C-S,L=O=>C+I/2-(O-u)*l,U=p.length,F=d/_,z=O=>e-M-(U-1-O+F)*c,B=Math.floor(u-75),q=a.createImageData(o+1,600),W=q.data;for(let O=Math.max(0,U-o-1),G=o+1-(U-O);O<U;O++,G++){let{lo:J,c:ce}=p[O];if(!(G<0))for(let ie=0;ie<150;ie++){let fe=B+149-ie-J;if(fe<0||fe>149)continue;let Me=ce[fe]*.62;for(let de=0;de<3;de++){let pe=((ie*4+de)*(o+1)+G)*4;W[pe]=11,W[pe+1]=12,W[pe+2]=13,W[pe+3]=Me}}}a.putImageData(q,0,0),x.save(),x.beginPath(),x.rect(0,C,e-M,I),x.clip(),x.imageSmoothingEnabled=!1,x.drawImage(r,z(U-1)-o*c,L(B+149)-l/2,(o+1)*c,150*l),x.imageSmoothingEnabled=!0;let V=n.preview?1.8:2.4;for(let[O,G]of[["rgba(246,246,244,.9)",V*3],[Mt,V]]){x.strokeStyle=O,x.lineWidth=G,x.lineJoin="round",x.beginPath();for(let J=0;J<U;J++){let ce=z(J)+c/2,ie=L(p[J].p);J?x.lineTo(ce,ie):x.moveTo(ce,ie)}x.lineTo(e-M,L(y)),x.stroke()}for(let O of w){let G=z(O.i)+c/2,J=L(p[O.i].p);x.fillStyle="#fff",x.strokeStyle=ht,x.lineWidth=2,x.beginPath(),x.arc(G,J,6,0,7),x.fill(),x.stroke()}x.restore();let $=e-M+(n.preview?6:10),ee=M-(n.preview?8:t>e?58:88);for(let[O,G]of A){let J=L(O);if(J<C||J>C+I)continue;let ce=ee*(1-Math.exp(-G/420));x.fillStyle=O<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",x.fillRect($,J-l/2+.75,ce,Math.max(1,l-1.5))}if(!n.preview){let O=t>e?13:15,G=10;for(let fe=Math.ceil((u-R/2+2)/G)*G;fe<u+R/2-1;fe+=G)Math.abs(fe-y)>3&&Vt(x,v(fe),e-(t>e?8:18),L(fe)+O*.35,O,Ri,"right");let J=L(y);x.fillStyle=Mt;let ce=t>e?50:66,ie=O+10;x.beginPath(),x.roundRect?x.roundRect(e-ce-(t>e?3:10),J-ie/2,ce,ie,4):x.rect(e-ce-10,J-ie/2,ce,ie),x.fill(),Vt(x,v(y),e-(t>e?8:18),J+O*.35,O,"#fff","right")}},key(x,I){I&&(x==="ArrowUp"&&g(1),x==="ArrowDown"&&g(-1))},more:()=>[["Buy 900",()=>g(1)],["Sell 900",()=>g(-1)]],read:()=>{let x=s.ask-s.bid;return[v(y),`buyers and sellers are ${x} ${x===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:w.length})}}var Nv=Uint16Array.from({length:65536},(n,e)=>Hn.toHalfFloat((e-32768)/4096)),Rh=n=>Nv[n<=-8?0:n>=7.99?65535:n*4096+32768|0],Uv=.105,Ad=[.55,.75];function Rd(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,w=null,P=!1,y=1.2,h=null,M=null,C=null,S=null,R=null,A=gt(4),D=Array.from({length:7},(I,L)=>{let U=[.5,1.9,3.3,4.4,5.6,.1,2.6][L],F=[10,13.5,12,17,15,24,29][L];return{x:Math.cos(U)*F,y:Math.sin(U)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:L*1.7}}),_,v,T,b;function m(I,L,U,F){let z=I/f,B=L/f,q=Math.max(1.5,U/f),W=Math.ceil(q*2.2);for(let V=Math.max(1,B-W|0);V<Math.min(r-1,B+W);V++)for(let $=Math.max(1,z-W|0);$<Math.min(s-1,z+W);$++){let ee=(($-z)**2+(V-B)**2)/(q*q);ee<5&&(o[V*s+$]+=F*Math.exp(-ee)*(1-ee*.55))}}function E(){let I=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([L,U,F,z])=>({k:L,x:U*e,y:F*t,r:z*I*(n.preview?1.15:1),vx:0,vy:0}))}function g(I){if(R===I)return;R=I;let L=n.preview?150:n.touch?170:260,U=new Bt(1,1,L,Math.round(L*t/e));M=new Rt(8,8,{type:_t,depthBuffer:!1});let F={T:{value:null},size:{value:new $e},deep:{value:1}};h=new Gt;let z=new ot(U,new dt({depthTest:!1,depthWrite:!1,side:tn,transparent:!0,blending:$i,blendEquation:Qn,blendSrc:ei,blendDst:ei,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${ws} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:"precision highp float;varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);o=abs(ax.x*ay.y-ax.y*ay.x);n=abs(bx.x*by.y-bx.y*by.x);gl_FragColor=vec4(min(o/max(n,1e-4),14.));}"}));z.frustumCulled=!1,h.add(z);let B={...F,C:{value:M.texture},B:{value:[0,1,2].map(()=>new ft)},tile:{value:100},unit:{value:1}};S=new Gt;let q=new ot(new Bt(2,2),new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:B,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${ws} ${fa} ${El}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      vec3 light(vec2 f){vec2 s=f/size,d=vec2(deep*.010)/size;return vec3(texture2D(C,s-d).r,texture2D(C,s).r,texture2D(C,s+d).r);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${Ad[0]},${Ad[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.62+.05)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);col+=vec3(1.,.99,.97)*room(r,.6)*F*.85;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));q.frustumCulled=!1,S.add(q),S.u=B}let x=(I,L)=>{let U=le(I/f|0,1,s-2),F=le(L/f|0,1,r-2),z=F*s+U;return[c[z*4+4]-c[z*4-4],c[(z+s)*4]-c[(z-s)*4]]};return{size(I,L,U){let F=e,z=t;e=I,t=L,i=U;let B=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/B),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new Vn(new Uint16Array(s*r*4),s,r,Yt,_t),l.minFilter=l.magFilter=At,[_,v]=[0,1].map(()=>D.map(()=>new Float32Array(s))),[T,b]=[0,1].map(()=>D.map(()=>new Float32Array(r))),u.length)for(let q of u)q.x*=e/F,q.y*=t/z;else E();R=null,M?.dispose()},step(I){d+=I;let L=n.preview?3:2;d>y&&(y=d+(P?.05+A()*.08:n.preview?1.6+A()*2:3+A()*3),(P||n.preview)&&m(A()*e,A()*t,Math.min(e,t)*(P?.012:.03),P?-.42:-.24));for(let V=0;V<L;V++){for(let $=1;$<r-1;$++)for(let ee=1,O=$*s+1;ee<s-1;ee++,O++)o[O]=(o[O]+((a[O-1]+a[O+1]+a[O-s]+a[O+s])*.25-a[O])*.62)*.9925;for(let $=0;$<a.length;$++)a[$]+=o[$];for(let $=0;$<s;$++)a[$]=a[$+s],a[(r-1)*s+$]=a[(r-2)*s+$];for(let $=0;$<r;$++)a[$*s]=a[$*s+1],a[$*s+s-1]=a[$*s+s-2]}let U=Math.max(e,t);D.forEach((V,$)=>{for(let ee=0;ee<s;ee++){let O=V.x*ee*f/U*1.7-V.s*d+V.p;_[$][ee]=Math.sin(O)*V.a,v[$][ee]=Math.cos(O)*V.a}for(let ee=0;ee<r;ee++){let O=V.y*ee*f/U*1.7;T[$][ee]=Math.sin(O),b[$][ee]=Math.cos(O)}});let F=0;for(let V=0;V<a.length;V+=7)F+=a[V];F/=a.length/7;for(let V=0,$=0;V<r;V++)for(let ee=0;ee<s;ee++,$++){let O=a[$]-F;for(let G=0;G<7;G++)O+=_[G][ee]*b[G][V]+v[G][ee]*T[G][V];c[$*4]=O}let z=26/(U/f)*10,B=l.image.data,q=U/f/100*.56;for(let V=0,$=0;V<r;V++)for(let ee=0;ee<s;ee++,$++){let O=ee?$-1:$,G=ee<s-1?$+1:$,J=V?$-s:$,ce=V<r-1?$+s:$;B[$*4]=Rh(c[$*4]),B[$*4+1]=Rh((c[G*4]-c[O*4])*q),B[$*4+2]=Rh((c[ce*4]-c[J*4])*q)}l.needsUpdate=!0;let W=Math.min(e,t);u.forEach((V,$)=>{if($===p&&w){let O=V.x,G=V.y;V.x+=(w[0]-V.x)*Math.min(1,I*14),V.y+=(w[1]-V.y)*Math.min(1,I*14),V.vx=(V.x-O)/I,V.vy=(V.y-G)/I}else{let[O,G]=x(V.x,V.y);V.vx+=-O*q*W*1.5*I,V.vy+=-G*q*W*1.5*I;let J=Math.exp(-I*.9);V.vx*=J,V.vy*=J,V.x+=V.vx*I,V.y+=V.vy*I}V.x<V.r&&(V.x=V.r,V.vx=Math.abs(V.vx)*.6),V.x>e-V.r&&(V.x=e-V.r,V.vx=-Math.abs(V.vx)*.6),V.y<V.r&&(V.y=V.r,V.vy=Math.abs(V.vy)*.6),V.y>t-V.r&&(V.y=t-V.r,V.vy=-Math.abs(V.vy)*.6);let ee=Math.hypot(V.vx,V.vy);if(ee>W*.05){let O=Math.min(1,ee/W)*.1;m(V.x+V.vx/ee*V.r*.8,V.y+V.vy/ee*V.r*.8,V.r*.55,O),m(V.x-V.vx/ee*V.r*.8,V.y-V.vy/ee*V.r*.8,V.r*.55,-O)}for(let O of u){if(O===V)continue;let G=O.x-V.x,J=O.y-V.y,ce=Math.hypot(G,J)||1,ie=V.r+O.r-ce;if(ie>0){let fe=G/ce,Me=J/ce;V.x-=fe*ie/2,V.y-=Me*ie/2,O.x+=fe*ie/2,O.y+=Me*ie/2;let de=(V.vx-O.vx)*fe+(V.vy-O.vy)*Me;de>0&&(V.vx-=fe*de*.9,V.vy-=Me*de*.9,O.vx+=fe*de*.9,O.vy+=Me*de*.9)}}})},draw(I){let L=Math.round(e*i),U=Math.round(t*i),F=Qi(L,U);if(!F){I.fillStyle="#b9d3d6",I.fillRect(0,0,e,t);for(let W of u)Ht(I,W.k,W.x,W.y,W.r);return}g(F);let z=S.u,B=Math.max(e,t),q=n.preview?.8:Math.min(1,1100/L);M.setSize(Math.round(L*q),Math.round(U*q)),z.T.value=l,z.size.value.set(L,U),z.deep.value=B*Uv*i*(n.preview?1.1:.8),z.tile.value=Math.min(e,t)*i/(n.preview?3:5),z.unit.value=Math.max(1,i*.9),u.forEach((W,V)=>z.B.value[V].set(W.x*i,W.y*i,W.r*i,0)),F.r.setRenderTarget(M),F.r.clear(),F.r.render(h,F.cam),es(F,S,I,L,U,0,0,e,t);for(let W of u)Ht(I,W.k,W.x,W.y,W.r)},down(I,L){w=[I,L],p=u.findIndex(U=>Math.hypot(U.x-I,U.y-L)<U.r+14),p<0&&m(I,L,Math.min(e,t)*.034,-.42)},move(I,L){let U=w||[I,L],F=Math.hypot(I-U[0],L-U[1]);p<0&&F>1&&F<300&&m(I,L,Math.min(e,t)*.026,-Math.min(.11,F*.005)),w=[I,L]},up(){p=-1,n.touch&&(w=null)},out(){p<0&&(w=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],E()},redo:"Calm",more:()=>[[P?"Stop the rain":"Rain",()=>{P=!P,y=d}]],dispose(){l?.dispose(),M?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(I=>[I.x|0,I.y|0]),rain:P,top:a.reduce((I,L)=>Math.max(I,Math.abs(L)),0)})}}var Ma=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function Cd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,w=0,P=null,y=!1,h=[0,0],M=10,C=0,S=gt(12);function R(v,T,b){let m=v/u,E=T/u;for(let g=Math.max(1,E-b|0);g<=Math.min(a-2,E+b);g++)for(let x=Math.max(1,m-b|0);x<=Math.min(r-2,m+b);x++)if((x-m)**2+(g-E)**2<=b*b){let I=g*r+x;c[I]=.5+S()*.1,o[I]=.35}}function A(){o.fill(1),c.fill(0),h=[e/2,t/2];for(let v=0;v<9;v++){let T=v/9*6.2832+S()*.5;R(h[0]+Math.cos(T)*M*(1.5+S()*.5),h[1]+Math.sin(T)*M*(1.5+S()*.5),2.6)}w=0}function D(){let[,v,T]=Ma[p],b=v+T;for(let m=1;m<a-1;m++){let E=m*r+1;for(let g=1;g<r-1;g++,E++){let x=o[E],I=c[E],L=x*I*I;l[E]=x+.208*(o[E-1]+o[E+1]+o[E-r]+o[E+r]-4*x)-L+v*(1-x),f[E]=I+.104*(c[E-1]+c[E+1]+c[E-r]+c[E+r]-4*I)+L-b*I}}for(let m=0;m<r;m++)l[m]=l[(a-1)*r+m]=1,f[m]=f[(a-1)*r+m]=0;for(let m=0;m<a;m++)l[m*r]=l[m*r+r-1]=1,f[m*r]=f[m*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function _(){let v=h[0]/u,T=h[1]/u,b=M/u*1.75;for(let m=Math.max(1,T-b|0);m<=Math.min(a-2,T+b);m++)for(let E=Math.max(1,v-b|0);E<=Math.min(r-2,v+b);E++){let g=Math.hypot(E-v,m-T)/b;if(g<1){let x=m*r+E,I=g<.72?0:(g-.72)/.28;c[x]*=.75+.25*I}}}return{size(v,T,b){let m=n.preview?0:T>v?148:108,E=!n.preview&&T<500?34:n.preview?0:54;if(r&&Math.abs(v-e)+Math.abs(T-m-E-t)<4){s=b;return}e=v,t=T-m-E,i=m,s=b;let g=n.preview?11500:n.touch?19e3:4e4;if(u=Math.sqrt(e*t/g),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),M=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=Gn(r,a),A(),n.preview)for(let x=0;x<1500;x++)D(),_()},step(v){w+=v;let T=n.preview?7:n.touch?9:12;for(let m=0;m<T;m++)D();_(),P&&y==="draw"&&R(P[0],P[1],2.6),n.preview&&w>34&&(p=(p+1)%3,A());let b=0;for(let m=0;m<c.length;m+=5)c[m]>.16&&b++;C=b*5/c.length},draw(v){let T=d.v;for(let b=0;b<T.length;b++)T[b]=c[b]*2.3;d.paint(v,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),bt(v,"steel",h[0],h[1]+i,M)},down(v,T){T-=i,Math.hypot(v-h[0],T-h[1])<M+14?y="stone":(y="draw",P=[v,T])},move(v,T){if(T-=i,y==="stone")h=[le(v,M,e-M),le(T,M,t-M)];else if(y==="draw"){let b=P,m=Math.hypot(v-b[0],T-b[1]),E=Math.ceil(m/(u*3));for(let g=1;g<=E;g++)R(b[0]+(v-b[0])*g/E,b[1]+(T-b[1])*g/E,2.6);P=[v,T]}},up(){y=!1,P=null},read:()=>[Math.round(C*100)+"%","of the dish covered"],restart:A,redo:"Clear",more:()=>[[Ma[(p+1)%Ma.length][0],()=>{p=(p+1)%Ma.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:C,kind:Ma[p][0],bad:c.some(v=>!(v>-1&&v<2))})}}function Pd(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,w=0,P=0,y=0,h=null,M=4,C=1,S,R=0,A=gt(21),D=new Int32Array(8),_=new Float32Array(8),v=null;function T(){for(let m=0;m<i;m++){let E=A()*6.2832,g=Math.sqrt(A())*C*.22;s[m]=e/2+Math.cos(E)*g,r[m]=t/2+Math.sin(E)*g,a[m]=.3+A()*.4,o[m]=C*.24,c[m]=(A()-.5)*C*.1,l[m]=0}}function b(){if(v)return v;v=document.createElement("canvas"),v.width=v.height=64;let m=v.getContext("2d"),E=m.createRadialGradient(32,32,0,32,32,32);for(let[g,x]of[[0,.34],[.4,.21],[.7,.07],[1,0]])E.addColorStop(g,`rgba(12,13,18,${x})`);return m.fillStyle=E,m.fillRect(0,0,64,64),v}return{size(m,E){let g=e,x=t,I=i;e=m,t=E,C=Math.min(Math.max(e,t*1.1),t*1.6);let L=n.preview?260:n.touch?420:900;if(M=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,L!==I)i=L,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),S=Array.from({length:i},(U,F)=>F),T();else for(let U=0;U<i;U++)s[U]*=e/g,r[U]*=t/x;p=C*.055,w=Math.ceil(e/p)+2,P=Math.ceil(t/p)+2,u=new Int32Array(w*P)},step(m){y+=m;let E=C*.27,g=e/2+Math.sin(y*.37)*e*.24+Math.sin(y*.91)*e*.06,x=t/2+Math.sin(y*.53+1)*t*.2,I=.5+.3*Math.sin(y*.61),L=h||(n.preview&&y%13>9.5?[e*((y%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(y/13)*2.4)**2)]:null),U=C*(n.preview?.17:.13),F=M*4.7;u.fill(-1);for(let B=0;B<i;B++){let q=le(r[B]/p|0,0,P-1)*w+le(s[B]/p|0,0,w-1);d[B]=u[q],u[q]=B}let z=0;for(let B=0;B<i;B++){let q=0,W=le(s[B]/p|0,0,w-1),V=le(r[B]/p|0,0,P-1);for(let ve=Math.max(0,V-1);ve<=Math.min(P-1,V+1);ve++)for(let Ae=Math.max(0,W-1);Ae<=Math.min(w-1,W+1);Ae++){let Le=0;for(let me=u[ve*w+Ae];me>=0&&Le<26;me=d[me]){if(me===B)continue;Le++;let Ke=s[me]-s[B],Xe=r[me]-r[B],X=(a[me]-a[B])*C*.3,We=Ke*Ke+Xe*Xe+X*X;if(q<7||We<_[q-1]){let Oe=q<7?q++:6;for(;Oe>0&&_[Oe-1]>We;)_[Oe]=_[Oe-1],D[Oe]=D[Oe-1],Oe--;_[Oe]=We,D[Oe]=me}}}let $=0,ee=0,O=0;if(q){let ve=0,Ae=0,Le=0,me=0,Ke=0,Xe=0;for(let X=0;X<q;X++){let We=D[X],Oe=Math.sqrt(_[X])||1;if(ve+=s[We],Ae+=r[We],Le+=a[We],me+=o[We],Ke+=c[We],Xe+=l[We],Oe<F){let H=(1-Oe/F)*C*3.4;$-=(s[We]-s[B])/Oe*H,ee-=(r[We]-r[B])/Oe*H,O-=Math.sign(a[We]-a[B])*(1-Oe/F)*2.6}}$+=(ve/q-s[B])*5+(me/q-o[B])*4.2,ee+=(Ae/q-r[B])*5+(Ke/q-c[B])*4.2,O+=(Le/q-a[B])*3+(Xe/q-l[B])*3}let G=g-s[B],J=x-r[B],ce=Math.hypot(G,J)||1;$+=G/ce*Math.min(ce,C*.35)*1.05,ee+=J/ce*Math.min(ce,C*.35)*1.05,O+=(I-a[B])*1.4,z+=ce;let ie=0;if(L){let ve=s[B]-L[0],Ae=r[B]-L[1],Le=Math.hypot(ve,Ae)||1;Le<U&&(ie=1-Le/U,$+=ve/Le*ie*C*8,ee+=Ae/Le*ie*C*8,O+=(a[B]>.5?1:-1)*ie*5)}f[B]=Math.max(f[B]*Math.exp(-m*1.6),ie);let fe=(s[B]-e/2)/(e*.43),Me=(r[B]-t/2)/(t*.4),de=Math.hypot(fe,Me);if(de>.86){let ve=(de-.86)*C*9/de;$-=fe*ve,ee-=Me*ve}o[B]+=($+(A()-.5)*C*.6)*m,c[B]+=(ee+(A()-.5)*C*.6)*m,l[B]=le((l[B]+O*m)*.99,-.8,.8);let pe=Math.hypot(o[B],c[B])||1,Te=le(pe,E*.7,E*(1.35+f[B]*.9))/pe;o[B]*=Te,c[B]*=Te}for(let B=0;B<i;B++)s[B]=le(s[B]+o[B]*m,1,e-1),r[B]=le(r[B]+c[B]*m,1,t-1),a[B]=le(a[B]+l[B]*m,.02,1);R=z/i/C,h&&(h[2]=(h[2]||0)+m),Id.f=L},draw(m){let E=b();S.sort((x,I)=>a[x]-a[I]);for(let x of S){let I=M*(.62+a[x]*.95),L=M*(1+a[x]*6.5),U=I*(1.5+a[x]*1.5);m.globalAlpha=1-a[x]*.55,m.drawImage(E,s[x]+L*.62-U,r[x]+L-U,U*2,U*2)}m.globalAlpha=1;for(let x of S)Ht(m,"black",s[x],r[x],M*(.62+a[x]*.95));let g=Id.f;if(g&&(h||n.preview)){let x=M*2.6,I=x*2;m.drawImage(E,g[0]+x*1.1-I,g[1]+x*1.7-I,I*2,I*2),Ht(m,"steel",g[0],g[1],x)}},down(m,E){h=[m,E,0]},move(m,E){(h||!n.touch)&&(h=[m,E,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:R,bad:s.some(m=>!(m>=0&&m<=e))})}}var Id={};var ba=56,Ld=["Prism","Drop","Lens","Block"],Ov=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<ba;i++){let s=400+290*(i+.5)/ba,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Dd(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,w=null,P=null,y=0,h=[],M=!1,C=ba*(n.preview?14:22)*7;function S(){let v=o;if(M=!1,s===0){let T=v*.27;h=[0,1,2].map(b=>[Math.cos(-Math.PI/2+b*2.0944)*T,Math.sin(-Math.PI/2+b*2.0944)*T])}else if(s===3){let T=v*.105,b=v*.25;h=[[-T,-b],[T,-b],[T,b],[-T,b]]}else if(s===1)M=!0,h=Array.from({length:120},(T,b)=>{let m=b/120*6.2832;return[Math.cos(m)*v*.21,Math.sin(m)*v*.21]});else{M=!0;let T=v*.4,b=v*.25,m=Math.sqrt(T*T-b*b),E=Math.asin(b/T);h=[];for(let g=0;g<60;g++){let x=-E+2*E*g/60;h.push([Math.cos(x)*T-m,Math.sin(x)*T])}for(let g=0;g<60;g++){let x=-E+2*E*g/60;h.push([m-Math.cos(x)*T,-Math.sin(x)*T])}}}function R(v,T,b,m){let E=1e9,g=0,x=0,I=Math.cos(a),L=Math.sin(a),U=h.length,F=(v-r[0]*e)*I+(T-r[1]*t)*L,z=-(v-r[0]*e)*L+(T-r[1]*t)*I,B=b*I+m*L,q=-b*L+m*I;for(let V=0;V<U;V++){let $=h[V],ee=h[(V+1)%U],O=ee[0]-$[0],G=ee[1]-$[1],J=B*G-q*O;if(Math.abs(J)<1e-9)continue;let ce=(($[0]-F)*G-($[1]-z)*O)/J,ie=(($[0]-F)*q-($[1]-z)*B)/J;if(ce>.02&&ce<E&&ie>=0&&ie<=1)if(E=ce,M&&s===1)g=$[0]+O*ie,x=$[1]+G*ie;else if(M){let fe=o*.4,Me=Math.sqrt(fe*fe-(o*.25)**2),de=V<60?1:-1;g=$[0]+O*ie+de*Me,x=$[1]+G*ie}else g=G,x=-O}if(E>1e8)return null;let W=Math.hypot(g,x);return g/=W,x/=W,[E,g*I-x*L,g*L+x*I]}function A(){let v=d.attributes.position.array,T=d.attributes.color.array,b=d.attributes.side.array,m=C/ba/7,E=o*(s===0?.02:s===3?.03:.2),g=s===0||s===3?o*.0042:o*.0032,x=0,I=e+t,L=t*(n.preview||t>e?.5:.52),U=(F,z,B,q,W,V)=>{if(x>=C)return;let $=B-F,ee=q-z,O=Math.hypot($,ee)||1,G=-ee/O*g,J=$/O*g;for(let ce=0;ce<4;ce++){let ie=ce<2,fe=ce%2?1:-1,Me=x*4+ce;v[Me*3]=(ie?F:B)+G*fe,v[Me*3+1]=(ie?z:q)+J*fe,b[Me]=fe;for(let de=0;de<3;de++)T[Me*3+de]=W[de]*V}x++};for(let F=0;F<m;F++){let z=((F+.5)/m-.5)*E,B=Math.exp(-1.6*((F+.5)/m*2-1)**2)*21/m;for(let q=0;q<ba;q++){let[W,V]=Ov[q],$=[[-20,L+z+((q*7+F*3)%11/11-.5)*E/m,1,0,B,!1,0]];for(;$.length;){let[ee,O,G,J,ce,ie,fe]=$.pop(),Me=R(ee,O,G,J);if(!Me){U(ee,O,ee+G*I,O+J*I,V,ce);continue}let de=ee+G*Me[0],pe=O+J*Me[0];if(U(ee,O,de,pe,V,ce*(ie?.75:1)),fe>4)continue;let[,Te,ve]=Me,Ae=-(G*Te+J*ve);Ae<0&&(Te=-Te,ve=-ve,Ae=-Ae);let Le=ie?W:1/W,me=Le*Le*(1-Ae*Ae),Ke=G+2*Ae*Te,Xe=J+2*Ae*ve;if(me>=1){$.push([de,pe,Ke,Xe,ce,ie,fe+1]);continue}let X=Math.sqrt(1-me),We=ie?W:1,Oe=ie?1:W,H=((We*Ae-Oe*X)/(We*Ae+Oe*X))**2,N=((We*X-Oe*Ae)/(We*X+Oe*Ae))**2,K=(H+N)/2;ce*K>B*.018&&$.push([de,pe,Ke,Xe,ce*K*.6,ie,fe+1]),$.push([de,pe,Le*G+(Le*Ae-X)*Te,Le*J+(Le*Ae-X)*ve,ce*(1-K),!ie,fe+1])}}}y=x,d.setDrawRange(0,x*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function D(v){if(P===v)return;P=v,d=new an,d.setAttribute("position",new rn(new Float32Array(C*12),3)),d.setAttribute("color",new rn(new Float32Array(C*12),3)),d.setAttribute("side",new rn(new Float32Array(C*4),1));let T=new Uint32Array(C*6);for(let x=0;x<C;x++)T.set([x*4,x*4+1,x*4+2,x*4+2,x*4+1,x*4+3],x*6);d.setIndex(new rn(T,1));let b={value:new $e(1,1)};u=new Gt;let m=new ot(d,new dt({depthTest:!1,depthWrite:!1,side:tn,transparent:!0,blending:$i,blendEquation:Qn,blendSrc:ei,blendDst:ei,uniforms:{size:b},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));m.frustumCulled=!1,u.add(m),w=new Rt(8,8,{type:_t,depthBuffer:!1,generateMipmaps:!0,minFilter:on});let E={L:{value:w.texture},size:b,at:{value:new j},S:{value:1},kind:{value:0},px:{value:1}};p=new Gt,p.u=E;let g=new ot(new Bt(2,2),new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:E,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));g.frustumCulled=!1,p.add(g),f=!0}let _=v=>{s=v,S(),a=[.12,0,0,.5][v],r=[e>t?.42:.44,.5],v===0&&(r[1]=.5+o*.045/t),f=!0};return{size(v,T,b){e=v,t=T,i=b,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),_(s),P=null,w?.dispose(),d?.dispose()},step(v){c+=v,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(v){let T=Math.round(e*i),b=Math.round(t*i),m=Qi(T,b);if(!m){v.fillStyle="#0b0c0d",v.fillRect(0,0,e,t),n.preview||(v.fillStyle="#c9ccce",v.font='400 18px "Inter Tight",system-ui,sans-serif',v.textAlign="center",v.fillText("This piece needs 3D graphics,",e/2,t/2-12),v.fillText("and this browser has them off.",e/2,t/2+12),v.textAlign="left");return}D(m);let E=p.u;E.size.value.set(e,t),E.at.value.set(r[0]*e,r[1]*t,a),E.S.value=o,E.kind.value=s,E.px.value=1/i,(f||w.width!==T)&&(f=!1,w.setSize(T,b),A(),m.r.setRenderTarget(w),m.r.clear(),m.r.render(u,m.cam)),es(m,p,v,T,b,0,0,e,t)},down(v,T){let b=v-r[0]*e,m=T-r[1]*t;l=Math.hypot(b,m)<o*.09?["move",b,m]:["turn",Math.atan2(m,b)-a]},move(v,T){l&&(l[0]==="move"?r=[le((v-l[1])/e,.1,.9),le((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,v-r[0]*e)-l[1],f=!0)},up(){l=null},key(v,T){if(!T)return;let b={ArrowLeft:-.05,ArrowRight:.05}[v];b&&(a+=b,f=!0)},read:()=>null,restart(){_(s)},dark:!0,more:()=>[[Ld[(s+1)%4],()=>_((s+1)%4)]],dispose(){d?.dispose(),w?.dispose()},peek:()=>({used:y,MOST:C,kind:Ld[s],a})}}function Fd(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,w=0,P=.012,y=()=>n.preview?2300:n.touch?4600:12e3;function h(){let S=gt(d),R=()=>Math.sqrt(-2*Math.log(S()||1e-9))*Math.cos(6.2832*S());i=y(),s=new Float32Array(i*3),r=new Float32Array(i*3);let A=.45+S()*.5,D=S()<.5?1:-1,_=.3+S()*.24,v=1,T=v+A,b=1.5,m=Math.sqrt(2*T/b)*.94,E=Math.asin(le(_/b*1.5,0,.9))*D,g=-Math.cos(E)*m,x=Math.sin(E)*m;o=[{m:v,p:[-b*A/T,0,0],v:[-g*A/T,-x*A/T,0],r:.44},{m:A,p:[b*v/T,0,(S()-.5)*.2],v:[g*v/T,x*v/T,0],r:.3}];let I=[[S()*.7-.35,S()*6.28,D],[.5+S()*.9,S()*6.28,S()<.7?D:-D]];for(let L=0;L<i;L++){let U=L<i*.62?0:1,F=o[U],[z,B,q]=I[U],W=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-S()*.93)))),V=S()*6.2832,$=V-.62*Math.sin(2*(V+6.5*W/F.r*q)),ee=Math.sqrt(F.m*W*W/Math.pow(W*W+P,1.5))*q,O=Math.cos($)*W,G=Math.sin($)*W,J=R()*.012,ce=-Math.sin($)*ee,ie=Math.cos($)*ee,fe=Math.cos(z),Me=Math.sin(z),de=Math.cos(B),pe=Math.sin(B),Te=(Le,me,Ke)=>{let Xe=me*fe-Ke*Me,X=me*Me+Ke*fe;return[Le*de-Xe*pe,Le*pe+Xe*de,X]},ve=Te(O,G,J),Ae=Te(ce,ie,R()*.03);for(let Le=0;Le<3;Le++)s[L*3+Le]=F.p[Le]+ve[Le],r[L*3+Le]=F.v[Le]+Ae[Le]}a=0}function M(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let S=u.getContext("2d"),R=S.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),S.fillStyle=R,S.fillRect(0,0,16,16),u}let C=(S,R,A)=>{let D=S*Math.cos(c)-R*Math.sin(c),_=S*Math.sin(c)+R*Math.cos(c),v=Math.cos(l),T=Math.sin(l),b=_*T-A*v,m=_*v+A*T,E=1/(1+m*.16);return[e/2+D*p*E,t/2+b*p*E,m,E]};return{size(S,R){e=S,t=R,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==y()&&h()},step(S){f||(c+=S*.05+w*S),w*=Math.exp(-S*2);let R=Math.min(S,.033)*.21,A=2,D=R/A;a+=S;for(let _=0;_<A;_++){let[v,T]=o,b=T.p[0]-v.p[0],m=T.p[1]-v.p[1],E=T.p[2]-v.p[2],g=b*b+m*m+E*E,x=1/Math.pow(g+.03,1.5),I=[0,1,2].map(ee=>T.v[ee]-v.v[ee]),L=.55*Math.exp(-g*5.5);[b,m,E].forEach((ee,O)=>{v.v[O]+=(ee*x*T.m+I[O]*L*T.m/(v.m+T.m))*D,T.v[O]-=(ee*x*v.m+I[O]*L*v.m/(v.m+T.m))*D});for(let ee of o)for(let O=0;O<3;O++)ee.p[O]+=ee.v[O]*D;let[U,F,z]=v.p,[B,q,W]=T.p,V=v.m*D,$=T.m*D;for(let ee=0;ee<i*3;ee+=3){let O=s[ee],G=s[ee+1],J=s[ee+2],ce=U-O,ie=F-G,fe=z-J,Me=B-O,de=q-G,pe=W-J,Te=ce*ce+ie*ie+fe*fe+P,ve=Me*Me+de*de+pe*pe+P,Ae=V/(Te*Math.sqrt(Te)),Le=$/(ve*Math.sqrt(ve));r[ee]+=ce*Ae+Me*Le,r[ee+1]+=ie*Ae+de*Le,r[ee+2]+=fe*Ae+pe*Le,s[ee]=O+r[ee]*D,s[ee+1]=G+r[ee+1]*D,s[ee+2]=J+r[ee+2]*D}}a>(n.preview?30:75)&&(d++,h())},draw(S){let R=M(),A=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,D=Math.cos(c),_=Math.sin(c),v=Math.cos(l),T=Math.sin(l),b=le((n.preview?30:75)-a,0,1)*le(a*1.5);S.globalAlpha=.62*b;for(let m=0;m<i*3;m+=3){let E=s[m],g=s[m+1],x=s[m+2],I=E*_+g*D,L=I*v+x*T,U=1/(1+L*.16),F=A*U*(.75+m%7*.09);S.drawImage(R,e/2+(E*D-g*_)*p*U-F,t/2+(I*T-x*v)*p*U-F,F*2,F*2)}S.globalAlpha=b,o.map((m,E)=>[...C(...m.p),E]).sort((m,E)=>E[2]-m[2]).forEach(([m,E,,g,x])=>bt(S,x?"steel":"black",m,E,p*(x?.024:.031)*g)),S.globalAlpha=1},down(S,R){f=[S,R],w=0},move(S,R){if(!f)return;let A=(S-f[0])/p;c-=A*1.6,w=-A*14,l=le(l+(R-f[1])/p*1.4,.05,1.5),f=[S,R]},up(){f=null,w=le(w,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(S=>!(Math.abs(S)<1e4)),apart:Math.hypot(...[0,1,2].map(S=>o[0].p[S]-o[1].p[S]))})}}var kv="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",Nd={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Sr(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,w=0,P=0,y=0,h=0,M=0,C=null,S=[],R=0,A=0,D=.016,_=(x,I)=>new Rt(x,I,{type:_t,format:Yt,depthBuffer:!1,minFilter:At,magFilter:At,generateMipmaps:!1}),v=()=>{for(let x of[...c,...l,...f,d,u])x?.dispose();c=[],l=[],f=[],d=u=null};function T(x){if(s===x&&c.length)return;v(),s=x;let I=n.preview?96:n.touch?128:176,L=n.preview?360:n.touch?640:1100,U=Math.min(e,t);if(p=Math.round(I*e/U),w=Math.round(I*t/U),P=Math.min(1800,Math.round(L*e/U)),y=Math.min(1800,Math.round(L*t/U)),c=[_(p,w),_(p,w)],f=[_(p,w),_(p,w)],d=_(p,w),u=_(p,w),l=[_(P,y),_(P,y)],!o){o={};for(let F in Nd)o[F]=new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:{A:{value:null},B:{value:null},px:{value:new $e},asp:{value:new $e(1,1)},dt:{value:.016},k:{value:0},at:{value:new ft},what:{value:new j}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:kv+Nd[F]});a=new ot(new Bt(2,2),o.push),a.frustumCulled=!1,r=new Gt,r.add(a)}for(let F of[...c,...l,...f])x.r.setRenderTarget(F),x.r.clear();if(n.preview)for(let F=0;F<260;F++)g(1/60),E(x,1/60)}function b(x,I,L,U,F,z,B=0){let q=o[I],W=q.uniforms;return a.material=q,W.A.value=L.texture,W.B.value=U?U.texture:null,W.px.value.set(1/(I==="look"?P:p),1/(I==="look"?y:w)),W.asp.value.set(e/t,1),W.dt.value=z,W.k.value=B,F&&(x.r.setRenderTarget(F),x.r.render(r,x.cam)),W}function m(x,I,L,U,F,z,B,q){let W=(V,$,ee)=>{let O=o.push.uniforms;O.at.value.set(I/e,1-L/t,ee,0),O.what.value.set(...$),b(x,"push",V[0],null,V[1],0),V.reverse()};W(c,[U/t,-F/t,0],z*z*1.9),B&&W(l,q?[0,B,0]:[B,0,0],z*z)}function E(x,I){for(let L of S)m(x,...L);S=[],R>0&&(R-=I,b(x,"fade",l[0],null,l[1],I,.93),l.reverse()),b(x,"curl",c[0],null,d,I),b(x,"swirl",c[0],d,c[1],I,n.preview?9:13),c.reverse(),b(x,"spread",c[0],null,u,I),b(x,"fade",f[0],null,f[1],I,.8),f.reverse();for(let L=0;L<(n.touch||n.preview?14:22);L++)b(x,"press",f[0],u,f[1],I),f.reverse();b(x,"settle",c[0],f[0],c[1],I),c.reverse(),b(x,"carry",c[0],c[0],c[1],I,.16),c.reverse(),b(x,"carry",l[0],c[0],l[1],I,n.preview?.17:.05),l.reverse()}function g(x){if(h+=x,!(n.preview||A<1))return;let I=Math.min(e,t);for(let[L,U]of[[0,0],[1,0]]){let F=h*(.62+L*.17)+L*3.1,z=e/2+Math.cos(F)*e*.3,B=t/2+Math.sin(F*1.31+L)*t*.3,q=-Math.sin(F)*I*.9+Math.cos(h*2.1+L)*I*.35,W=Math.cos(F*1.31+L)*I*.9+Math.sin(h*1.7+L)*I*.35;S.push([z,B,q*.22,W*.22,.026,U?.15:.135,U])}}return{size(x,I,L){Math.abs(x-e)+Math.abs(I-t)>1&&v(),e=x,t=I,i=L},step(x){D=x,g(x)},draw(x){let I=Math.round(e*i),L=Math.round(t*i),U=Qi(I,L);if(!U){x.fillStyle="#ebebe8",x.fillRect(0,0,e,t),n.preview||Vt(x,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Ri,"center");return}T(U),E(U,le(D,.004,.033)),b(U,"look",l[0],null,null,0),es(U,r,x,I,L,0,0,e,t)},down(x,I){A=1,C=[x,I];let L=Math.min(e,t);S.push([x,I,0,0,.04,.95,M])},move(x,I){let L=C;if(!L){if(!n.touch){A=Math.max(A,.5);let B=Sr.last;B&&S.push([x,I,(x-B[0])*5,(I-B[1])*5,.03,0,0]),Sr.last=[x,I]}return}let U=x-L[0],F=I-L[1],z=Math.min(12,Math.ceil(Math.hypot(U,F)/14));for(let B=1;B<=z;B++)S.push([L[0]+U*B/z,L[1]+F*B/z,U*13/z,F*13/z,.02,M?.55:.42,M]);C=[x,I]},up(){C=null},out(){Sr.last=null},read:()=>null,restart(){R=.9,A=1},redo:"Clean water",dispose(){if(v(),o)for(let x in o)o[x].dispose();a?.geometry.dispose(),o=null,Sr.last=null},peek:()=>({gw:p,gh:w,dw:P,color:M,any:A,live:c.length})}}var Bv=Uint16Array.from({length:4097},(n,e)=>Hn.toHalfFloat(e/1024));function Ud(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,w=0,P=.42,y=.001,h=null,M=0,C=0,S=[],R=.42,A=null,D=0,_=new Uint8Array(t*t),v=[];for(let x=1;x<t-1;x++)for(let I=1;I<t-1;I++){let L=I-e,U=x-e;Math.max(Math.abs(L),Math.abs(U),Math.abs(L+U))<e-1&&(_[x*t+I]=1,v.push(x*t+I))}let T=Int32Array.from(v),b=[1,-1,t,-t,t-1,1-t];function m(){R=.36+Math.random()*.16,S=Array.from({length:5},()=>[le(R+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let I of T)a[I]=S[0][0];let x=e*t+e;a[x]=1.2,p=1,w=0,D++,C=Math.random()*1.05}function E(){let x=S[Math.min(4,Math.floor(p/e*5.4))];P+=((h===null?x[0]:.3+h*.42)-P)*.02,y+=(x[1]-y)*.02;for(let L of T)l[L]=a[L]>=1?1:0;for(let L of T){let U=l[L]||l[L+1]||l[L-1]||l[L+t]||l[L-t]||l[L+t-1]||l[L-t+1]?1:0;c[L]=U,o[L]=U?0:a[L]}for(let L of T){let U=o[L],F=(_[L+1]?o[L+1]:P)+(_[L-1]?o[L-1]:P)+(_[L+t]?o[L+t]:P)+(_[L-t]?o[L-t]:P)+(_[L+t-1]?o[L+t-1]:P)+(_[L-t+1]?o[L-t+1]:P);a[L]=(c[L]?a[L]+y:0)+U+.5*(F/6-U)}let I=e*t+e;for(;p<e-2&&a[I+p+1]>=1;)p++}function g(x){if(u===x)return;u=x,f?.dispose(),f=new Vn(new Uint16Array(t*t),t,t,na,_t),f.minFilter=f.magFilter=At;let I={T:{value:f},res:{value:new $e},c:{value:new j},spin:{value:0},n:{value:t},sway:{value:0}},L=new ot(new Bt(2,2),new dt({depthTest:!1,depthWrite:!1,blending:zt,uniforms:I,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));L.frustumCulled=!1,d=new Gt,d.add(L),d.u=I,d.q=L}if(m(),n.preview)for(let x=0;x<700&&p<e*.6;x++)E();return{dark:!0,size(x,I,L){i=x,s=I,r=L},step(x){if(M+=x,p<e-3){let I=n.preview?2:n.touch?3:4;for(let L=0;L<I;L++)E()}else w+=x,n.preview&&w>4.5&&m()},draw(x){let I=Math.round(i*r),L=Math.round(s*r),U=Qi(I,L);if(!U){x.fillStyle="#141517",x.fillRect(0,0,i,s),n.preview||Vt(x,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}g(U);let F=f.image.data;for(let W=0;W<a.length;W++)F[W]=Bv[Math.min(4096,a[W]*1024)|0];f.needsUpdate=!0;let z=d.u,B=!n.preview&&s<500,q=(n.preview?.445:B?.42:i<s?.46:.43)*Math.min(i,s);z.res.value.set(I,L),z.c.value.set(I/2,L/2+(n.preview||B?0:6*r),q*r/e),z.spin.value=C+M*.035,es(U,d,x,I,L,0,0,i,s)},down(x,I){A=I,h=le(1-I/s)},move(x,I){A!==null&&(h=le(1-I/s))},up(){A=null},key(x,I){I&&(x==="ArrowUp"&&(h=le((h??.5)+.1)),x==="ArrowDown"&&(h=le((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:m,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:D,wet:h,bad:a.some(x=>!(x>=0&&x<1e3))})}}var zv=[0,3,5,7,10],Hv=n=>98*Math.pow(2,(zv[n%5]+12*Math.floor(n/5))/12);function Od(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function w(){let M=p||le(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:M},(S,R)=>({i:R,x:Qe(C,e-C,M>1?R/(M-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:Qe(n.preview?3.2:4.4,1.5,R/(M-1||1)),heat:0,buf:null}))}function P(M,C,S){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!M.buf){let _=l.sampleRate,v=Hv(M.i),T=Math.round(_*3.2),b=Math.max(2,Math.round(_/v-.5)),m=l.createBuffer(1,T,_),E=m.getChannelData(0),g=new Float32Array(b),x=0;for(let L=0;L<b;L++)x+=(Math.random()*2-1-x)*.55,g[L]=x;let I=Math.pow(.001,1/(v*4.2));for(let L=0,U=0;L<T;L++){let F=(U+1)%b,z=g[U];E[L]=z*Math.min(1,(T-L)/(_*.3)),g[U]=(g[U]+g[F])*.5*I,U=F}M.buf=m}let R=l.createBufferSource(),A=l.createGain(),D=l.createBiquadFilter();if(R.buffer=M.buf,D.type="lowpass",D.frequency.value=900+5200*C+1800*Math.abs(S-.5),A.gain.value=.12+.42*C,R.connect(D),D.connect(A),l.createStereoPanner){let _=l.createStereoPanner();_.pan.value=le(M.x/e*2-1,-1,1)*.6,A.connect(_),_.connect(f)}else A.connect(f);R.start(),R.onended=()=>{R.disconnect(),A.disconnect()}}catch{c=!1}}function y(M,C,S){let R=le((C-r)/(a-r),.04,.96),A=le(S,.12,1),D=y.dir||1;for(let _=0;_<6;_++){let v=_+1;M.a[_]=M.a[_]*.4+D*A*2*Math.sin(v*Math.PI*R)/(v*v*Math.PI*Math.PI*R*(1-R)),M.p[_]=0}M.heat=1,u++,P(M,A,R)}function h(M,C,S){for(let R of i)if((M[0]-R.x)*(C[0]-R.x)<=0&&M[0]!==C[0]){let A=(R.x-M[0])/(C[0]-M[0]),D=M[1]+(C[1]-M[1])*A;D>r&&D<a&&(y.dir=Math.sign(C[0]-M[0]),y(R,D,S))}}return{size(M,C){e=M,t=C,w()},step(M){o+=M;for(let C of i){for(let S=0;S<6;S++)C.p[S]+=M*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(S+1),C.a[S]*=Math.exp(-M*(.75+S*.55));C.heat*=Math.exp(-M*1.3)}if(n.preview){let C=[d.x*e,d.y*t];d.x+=d.vx*M,d.y+=d.vy*M,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=le(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=le(d.y,.2,.8)),h(C,[d.x*e,d.y*t],.75)}},draw(M){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),S=34,R=(_,v,T)=>{let b=0;for(let m=0;m<6;m++)b+=_.a[m]*Math.sin((m+1)*Math.PI*v)*Math.cos(_.p[m]-T*(m+1));return b*C},A=(_,v,T,b)=>{M.beginPath();for(let m=0;m<=S;m++){let E=m/S,g=_.x+R(_,E,v)+T*(.4+Math.sin(Math.PI*E)),x=r+(a-r)*E+b;m?M.lineTo(g,x):M.moveTo(g,x)}};M.lineCap="butt",M.lineJoin="round";for(let _ of i){let v=n.preview?5:9;for(let[T,b]of[[5,.045],[3,.06],[1.4,.08]])A(_,0,v*.7,v),M.strokeStyle=`rgba(12,13,18,${b})`,M.lineWidth=_.s*T,M.stroke()}for(let _ of i){let v=le(_.heat),T=Math.abs(_.a[0])+Math.abs(_.a[1])>.02,b=[126,130,134].map(m=>Math.round(Qe(m,9,v))).join();if(T)for(let m=1;m<=7;m++)A(_,m*.42,0,0),M.strokeStyle=`rgba(${b},${(.17*(1-m/8)).toFixed(3)})`,M.lineWidth=_.s,M.stroke();A(_,0,0,0),M.strokeStyle=`rgb(${b})`,M.lineWidth=_.s,M.stroke(),M.save(),M.translate(-_.s*.17,0),M.strokeStyle="rgba(255,255,255,.82)",M.lineWidth=_.s*.3,A(_,0,0,0),M.stroke(),M.restore()}let D=n.preview?t*.028:11;for(let _ of[r,a]){let v=i[0].x-D*1.6,T=i[i.length-1].x+D*1.6;M.save(),M.shadowColor="rgba(12,13,18,.30)",M.shadowBlur=D*1.5*M.getTransform().a,M.shadowOffsetY=D*.8*M.getTransform().a;let b=M.createLinearGradient(0,_-D/2,0,_+D/2);b.addColorStop(0,"#4a4d51"),b.addColorStop(.22,"#1d1f21"),b.addColorStop(1,"#08090a"),M.fillStyle=b,M.beginPath(),M.roundRect?M.roundRect(v,_-D/2,T-v,D,D/2):M.rect(v,_-D/2,T-v,D),M.fill(),M.restore();for(let m of i)bt(M,"steel",m.x,_,D*.62,-.25)}n.preview&&bt(M,"steel",d.x*e,d.y*t,e*.034,.5)},down(M,C){s=[M,C,performance.now()];let S=null,R=16;for(let A of i)Math.abs(A.x-M)<R&&(R=Math.abs(A.x-M),S=A);S&&C>r&&C<a&&(y.dir=1,y(S,C,.55))},move(M,C){let S=performance.now();if(s){let R=Math.abs(M-s[0])/Math.max(6,S-s[2]);h(s,[M,C],.16+R*.3)}s=[M,C,S]},up(){n.touch&&(s=null)},out(){s=null},key(M,C){if(!C)return;let S={ArrowLeft:-1,ArrowRight:1}[M];S&&(this.at=le((this.at??(S>0?-1:i.length))+S,0,i.length-1),y(i[this.at],Qe(r,a,.3),.6))},type(M){let C="asdfghjkl;qwertyuiop".indexOf(M.toLowerCase());return C<0||!i[C]?!1:(y(i[C],Qe(r,a,.3),.6),!0)},read:()=>null,restart(){for(let M of i)M.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(M=>Math.abs(M.a[0])))})}}function kd(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,w=n.preview?14:22;function P(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),M=(e-h*2)/(s-1);f=Math.min(M*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(R,A)=>h+A*M);let C=n.preview?t*.12:t>e?150:t<500?80:118,S=n.preview?t*.88:t-(t<500?52:84);d=(C+S)/2,u=(S-C)/2-f}let y=h=>{let M=(w+h)/p*6.28318,C=o?o[h]:c;return Math.cos(M*i)*C};return{size(h,M){e=h,t=M,P()},step(h){a<0&&(i+=h*r)},draw(h){let M=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=M,h.beginPath(),h.moveTo(l[C],d-u),h.lineTo(l[C],d+u),h.stroke();for(let C=0;C<s;C++){let S=y(C);bt(h,C===s>>1?"steel":"black",l[C],d+S*u,f,.35+.55*S*S)}},down(h,M){let C=0;for(let S=0;S<s;S++)Math.abs(l[S]-h)<Math.abs(l[C]-h)&&(C=S);a=C,o||(o=l.map(()=>c)),this.move(h,M)},move(h,M){if(a<0)return;let C=0;for(let D=0;D<s;D++)Math.abs(l[D]-h)<Math.abs(l[C]-h)&&(C=D);let S=le((M-d)/u,-1,1),R=Math.min(a,C),A=Math.max(a,C);i=0;for(let D=R;D<=A;D++)o[D]=S;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var As={magnet:{make:Zf,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Jf,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:jf,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:td,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:gd,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:xd,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:yd,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:Md,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:id,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:cd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:dd,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:md,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:wd,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:Sd,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:Ed,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:Td,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:Rd,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:Cd,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:Pd,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Dd,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Sr,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:Ud,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Od,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:kd,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:Fd,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},Ih=()=>Math.min(devicePixelRatio||1,2);function Ul(n,e,t=Ih()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function Ch(n,e,t=Ih()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function Bd({touch:n,reduced:e,onleave:t}){let i=A=>document.getElementById(A),s=[...document.querySelectorAll("[data-toy]")].map(A=>({id:A.dataset.toy,c:A.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(A=>{for(let D of A){let _=s.find(v=>v.c===D.target);_.on=D.isIntersecting}},{rootMargin:"80px"});for(let A of s)l.observe(A.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),w=f.querySelector(".say"),P=[i("extra"),i("extra2")],y="",h=0,M=(A,D)=>{clearTimeout(M.t),A&&(w.textContent=A),w.style.opacity=A?1:0,A&&D<5e4&&(M.t=setTimeout(()=>{w.style.opacity=0},D))},C=()=>{let A=a.toy.more?.()||[];P.forEach((D,_)=>{D.hidden=!A[_],A[_]&&D.textContent!==A[_][0]&&(D.textContent=A[_][0])})};function S(A){requestAnimationFrame(S);let D=Math.min(.05,(A-c)/1e3||.016);if(c=A,document.hidden)return;if(a){if(!Ul(d,a.toy))return;a.toy.step(D),Ch(d,a.toy);let b=a.toy.read(),m=b?b.join("|"):"";m!==y&&(y=m,u.textContent=b?b[0]:"",p.textContent=b?b[1]:""),C();return}if(r)return;o++;let _=!1,v=h>13?4:h>8?3:2,T=performance.now();s.forEach((b,m)=>{if(b.on){if(!b.toy){if(_)return;if(_=!0,b.toy=As[b.id].make({preview:!0,touch:n}),Ul(b.c,b.toy),e)for(let E=0;E<420;E++)b.toy.step(1/60);b.c.classList.add("ready")}if(e){let E=b.c.width;(!b.still||!b.c.clientWidth||Math.round(b.c.clientWidth*Ih())!==E)&&(Ul(b.c,b.toy),Ch(b.c,b.toy),b.still=!0);return}(o+m)%v||Ul(b.c,b.toy)&&(b.toy.step(Math.min(.05,D*v)),Ch(b.c,b.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(S);let R=A=>{let D=d.getBoundingClientRect();return[A.clientX-D.left,A.clientY-D.top]};return d.addEventListener("pointerdown",A=>{!a||A.pointerType==="mouse"&&A.button||(d.setPointerCapture(A.pointerId),w.style.opacity!=="0"&&M.t&&M("",0),a.toy.down?.(...R(A)))}),d.addEventListener("pointermove",A=>{A.isPrimary&&a?.toy.move?.(...R(A))}),d.addEventListener("pointerup",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointercancel",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",A=>{if(a){if(A.key==="Escape")return t();if(!(A.target.closest("button")&&(A.key==="Enter"||A.key===" "))){if(A.key.length===1&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&a.toy.type?.(A.key))return A.preventDefault();/^Arrow|^ $|^Enter$/.test(A.key)&&(A.preventDefault(),a.toy.key?.(A.key,!0))}}}),addEventListener("keyup",A=>a?.toy.key?.(A.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),P.forEach((A,D)=>A.addEventListener("click",()=>a?.toy.more?.()[D]?.[1]())),{enter(A){let D=As[A];this.exit(),f.hidden=!1,f.dataset.id=A,d.width=d.height=0;let _=D.make({preview:!1,touch:n,tell:M,get edge(){return u.parentElement.offsetLeft}});a={id:A,toy:_},f.setAttribute("aria-label",D.name),d.setAttribute("aria-label",`${D.name}. ${D.line} ${D.hint[n?1:0]}`),f.classList.toggle("dark",!!_.dark),i("redo").textContent=_.redo||"Restart",C(),y="",u.textContent=p.textContent="",M(D.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(M.t))},quiet(A){r=A},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var Vv=new Ei(-1,1,1,-1,0,1),Ph=class extends an{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},Gv=new Ph,Ol=class{constructor(e){this._mesh=new ot(Gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Uh={};up(Uh,{N:()=>wt,PROVEN:()=>Rs,R:()=>Ta,SIZE:()=>Ea,descend:()=>Nh,makeLand:()=>Lh,newBall:()=>Dh,step:()=>Fh});var Rs=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ea=160,wt=512,Ta=.55,kl=(n,e,t)=>Math.min(t,Math.max(e,n)),zd=(n,e,t)=>{let i=kl((t-n)/(e-n),0,1);return i*i*(3-2*i)},Sa=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Wv=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Sa(t,i),l=Sa(t+1,i),f=Sa(t,i+1),d=Sa(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},wa=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*Wv(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},qv=n=>{let e=i=>Sa(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function Xv(n,e,{o:t,basins:i}){let s=(wa(n*.021+3+t,e*.021+8)-.5)*46,r=(wa(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*zd(.3,.72,wa(n*.03+21+t,e*.03+5,2)))+3.2*(wa(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,w]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*w*w));let f=Math.hypot(n,e);return l+15*zd(50,82,f+(wa(n*.03,e*.03,2)-.5)*16)}function $v(n){let e=Math.tan(.4712041884816754)*Ea/(wt-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(wt-1)*(wt-1);a++){let o=r?(wt-1)*(wt-1)-1-a:a,c=o%(wt-1),l=(o/(wt-1)|0)*wt+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+wt],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+wt]+=d,s++}}if(s<40)break}}function Lh(n=1){let e=qv(n),t=new Float32Array(wt*wt),i=d=>(d/(wt-1)-.5)*Ea;for(let d=0;d<wt;d++)for(let u=0;u<wt;u++)t[d*wt+u]=Xv(i(u),i(d),e);$v(t);let s=(d,u)=>{let p=kl((d/Ea+.5)*(wt-1),0,wt-1.001),w=kl((u/Ea+.5)*(wt-1),0,wt-1.001),P=p|0,y=w|0,h=p-P,M=w-y,C=y*wt+P;return(t[C]*(1-h)+t[C+1]*h)*(1-M)+(t[C+wt]*(1-h)+t[C+wt+1]*h)*M},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<wt-6;d+=1)for(let u=6;u<wt-6;u+=1){let p=t[d*wt+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*wt+u-1]&&p<=t[d*wt+u+1]&&p<=t[(d-1)*wt+u]&&p<=t[(d+1)*wt+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var Dh=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Ta,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function Fh(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let P=e.vx*-a+e.vz*r,y=1-Math.exp(-1.5*s);e.vx-=-a*P*y,e.vz-=r*P*y}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let w=n.h(e.x,e.z)+Ta*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=w&&(e.land=Math.min(1,-e.vy/9),e.y=w,e.air=!1);else{let P=e.y-w,y=(w-e.y)/s;P>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=kl(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=y,e.y=w)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Ta&&(e.wet=e.time),e.wet){let P=n.water+Ta*.1;e.y<P&&(e.y=P)}}function Nh(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:Pi,N:mn,R:Cs}=Uh,Oh=new j(.42,.2,-1).normalize(),Er=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${Pi.toFixed(1)}*${((mn-1)/mn).toFixed(8)}+.5; }`,Hd="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Vd(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new Ji({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=In,i.autoClear=!1;let s=new Gt,r=new Jt(34,1,.12,400),a=new Ol,o={uSun:{value:Oh},uSunC:{value:new at(3.4,2.75,2.1)},uHor:{value:new at(.66,.67,.68)},uZen:{value:new at(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Pe,ze,et={},st={})=>new dt({vertexShader:Pe,fragmentShader:ze,uniforms:{...o,...et},...st}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new Vn(new Uint16Array(mn*mn*4),mn,mn,Yt,_t);d.minFilter=d.magFilter=At;let u=1024,p=new Rt(u,u,{type:_t,depthBuffer:!1,generateMipmaps:!0,minFilter:on,anisotropy:8}),w=2048,P=new Rt(w,w,{depthBuffer:!1,generateMipmaps:!0,minFilter:on,anisotropy:8}),y=c(Hd,Er+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${Pi.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Pe,ze)=>{a.material=Pe,i.setRenderTarget(ze),a.render(i)},M=new ot(new ar(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Er+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:tn,depthWrite:!1,depthTest:!1}));M.renderOrder=-10,M.layers.enable(1),M.frustumCulled=!1,s.add(M);let C={uH:{value:d},uL:{value:p.texture},uT:{value:P.texture},uC:{value:new $e},uBall:{value:new j},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new at("#0b0c0d")}},S=c(Er+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Er+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${Pi.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${Pi.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(Cs*.86).toFixed(3)},${(Cs*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(Cs*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(Cs*Cs).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:tn});function R(Pe,ze,et){let st=[0,0,0],rt=[],pt=Math.log(et/.2+1)/Pe;for(let yt=1;yt<=Pe;yt++){let nn=.2*(Math.exp(pt*yt)-1);for(let sn=0;sn<ze;sn++){let cn=sn/ze*Math.PI*2;st.push(Math.cos(cn)*nn,0,Math.sin(cn)*nn)}}for(let yt=0;yt<ze;yt++)rt.push(0,1+(yt+1)%ze,1+yt);for(let yt=0;yt<Pe-1;yt++)for(let nn=0;nn<ze;nn++){let sn=1+yt*ze+nn,cn=1+yt*ze+(nn+1)%ze;rt.push(sn,cn,sn+ze,cn,cn+ze,sn+ze)}let Nt=new an;return Nt.setAttribute("position",new $t(st,3)),Nt.setIndex(rt),Nt}let A=new ot(l?R(170,260,150):R(380,640,150),S),D=new ot(R(64,96,150),S);A.frustumCulled=D.frustumCulled=!1,D.layers.set(1),s.add(A,D);let _=new Rt(2,2,{type:_t,samples:4}),v=new Jt,T=new kt;v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,v.layers.enable(2),v.layers.disable(0),v.layers.enable(1);let b={uH:{value:d},uM:{value:_.texture},uRes:{value:new $e},uHit:{value:new j(0,0,-100)},uHasM:{value:0}},m=new ot(new Bt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Er+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,b,{transparent:!0}));m.layers.set(2),s.add(m);let E=new gr(l?128:384,{type:_t,generateMipmaps:!0,minFilter:on}),g=new or(.2,400,E);g.layers.disable(0),g.layers.enable(1);let x=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Er+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:E.texture},uVis:{value:1}},{side:tn}),I=new ot(new ar(Cs,128,96),x);I.layers.set(2),s.add(I,g),r.layers.enable(2);let L=new Gt,U=new Ei(-Pi/2,Pi/2,Pi/2,-Pi/2,-1,1),F={a:{value:new $e},b:{value:new $e},w:{value:.6},ch:{value:new j(1,0,0)}},z=new ot(new Bt(1,1),new dt({uniforms:F,depthTest:!1,blending:$i,blendEquation:Lo,blendSrc:ei,blendDst:ei,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));z.frustumCulled=!1,L.add(z);function B(Pe,ze,et,st,rt,pt){F.a.value.set(Pe,ze),F.b.value.set(et,st),F.w.value=rt,F.ch.value.set(pt?0:1,pt?1:0,0),z.position.set((Pe+et)/2,(ze+st)/2,0),z.scale.set(Math.abs(et-Pe)+rt*2.2,Math.abs(st-ze)+rt*2.2,1),i.setRenderTarget(P),i.render(L,U)}let q=(Pe,ze)=>new dt({vertexShader:Hd,fragmentShader:Pe,uniforms:ze,depthTest:!1,depthWrite:!1,blending:zt}),W=()=>({value:null}),V=()=>({value:new $e}),$=q(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:W(),dep:W(),px:V(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),ee=q("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:W()}),O=q("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:W(),d:V()}),G=q(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:W(),bl:W(),t:{value:0},asp:{value:1},expo:{value:.9}}),J=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],ce=l?2:devicePixelRatio>1.4?1:0,ie=ce,fe=1,Me=1,de,pe,Te,ve,Ae=mh(J.length-ce,Pe=>{ie=ce+Pe,Le()});function Le(){if(fe=n.clientWidth,Me=n.clientHeight,!fe||!Me)return;let[Pe,ze,et]=J[ie],st=Math.min(devicePixelRatio||1,Pe),rt=Math.round(fe*st),pt=Math.round(Me*st);i.setPixelRatio(1),i.setSize(rt,pt,!1),[de,pe,Te,ve].forEach(yt=>yt?.dispose()),de=new Rt(rt,pt,{type:_t,samples:4,depthTexture:new ui(rt,pt,Ln)});let Nt={type:_t,depthBuffer:!1};pe=new Rt(rt,pt,Nt),Te=new Rt(rt>>2,pt>>2,Nt),ve=Te.clone(),_.setSize(rt>>1,pt>>1),$.uniforms.px.value.set(1/rt,1/pt),$.uniforms.mx.value=et*st,$.uniforms.st.value=ze*Math.max(1,st*.8),G.uniforms.asp.value=fe/Me,r.aspect=fe/Me,_e=!0}let me,Ke=[],Xe=null,X=0,We="watch",Oe=0,H=0,N=0,K=0,Q=[0,0],re=new Rn,xe=new Rn,we=new j,ae=[0,0],he=[0,0],be=[0,0],De=[0,0];function Se(Pe){if(Pe!==X){X=Pe,f=Lh(Pe);let ze=d.image.data,et=Hn.toHalfFloat,st=2*Pi/(mn-1),rt=et(1);for(let pt=0;pt<mn;pt++)for(let Nt=0;Nt<mn;Nt++){let yt=pt*mn+Nt,nn=Math.max(0,Nt-1),sn=Math.min(mn-1,Nt+1),cn=Math.max(0,pt-1),ql=Math.min(mn-1,pt+1);ze[yt*4]=et(f.H[yt]),ze[yt*4+1]=et((f.H[pt*mn+sn]-f.H[pt*mn+nn])/st),ze[yt*4+2]=et((f.H[ql*mn+Nt]-f.H[cn*mn+Nt])/st),ze[yt*4+3]=rt}d.needsUpdate=!0,h(y,p),Xe=null,m.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(P),i.setClearColor(0,1),i.clear(),me=Dh(f),Q=[me.x,me.z],Ke=[Q],b.uHit.value.z=-100,C.uMap.value=0,K=0,N=0,re.identity().setFromEuler(new hi(.5,.35,.2))}let ye=new j,Ue=new j,ke=new j,Ye=new j,Y=new j,_e=!0,oe=34,ge=0,Ee=[0,0],ue=[0,0],Ge={x:.36,y:-.34,d:8.4},Be={watch(){let Pe=-.2+De[0]*.045+(Oe-.5)*.22,ze=fe<Me*.9;ke.set(me.x+Math.sin(Pe)*Ge.d,me.y+.22-De[1]*.1,me.z+Math.cos(Pe)*Ge.d),Ye.set(me.x,me.y+.35,me.z),oe=ze?40:30,ue=ze?[0,-.24]:fe<Me*1.4?[0,-.16]:[Ge.x,Ge.y],$.uniforms.ap.value=1.5},play(Pe){let ze=Math.hypot(me.vx,me.vz),et=me.head-ge;et=Math.atan2(Math.sin(et),Math.cos(et)),ge+=et*(1-Math.exp(-3.6*Pe));let st=5.4+ze*.12;ke.set(me.x-Math.sin(ge)*st,me.y+1.75+ze*.03,me.z+Math.cos(ge)*st),Ye.set(me.x+Math.sin(ge)*3.4,me.y+.55,me.z-Math.cos(ge)*3.4),oe=(fe<Me?58:46)+ze*.75,ue=[0,0],$.uniforms.ap.value=.85},win(){let Pe=.4+(H-N)*.1;ke.set(me.x+Math.sin(Pe)*8.5,f.water+1.5,me.z+Math.cos(Pe)*8.5),Ye.set(me.x,f.water+.5,me.z),oe=fe<Me?56:42,ue=[0,.08],$.uniforms.ap.value=.8},map(){let Pe=(f.start[0]+f.low[0])/2,ze=(f.start[1]+f.low[1])/2,et=fe<Me,st=f.low[0]-f.start[0],rt=f.low[1]-f.start[1],pt=Math.hypot(st,rt);st/=pt,rt/=pt,et||([st,rt]=[-rt,st]),st*Oh.x+rt*Oh.z<0&&(st=-st,rt=-rt);let Nt=Ke.reduce((nn,sn)=>Math.max(nn,Math.hypot(sn[0]-Pe,sn[1]-ze)),pt/2)+7,yt=Nt*2.35;ke.set(Pe-st*yt*.62,yt*.78,ze-rt*yt*.62),Ye.set(Pe,-3,ze),oe=46,ue=et?[0,.3]:[fe<1100?.3:.16,.1],$.uniforms.ap.value=0}};function It(Pe){let ze=We;Be[ze](Pe);let et=_e?1:1-Math.exp(-(ze==="play"?7:ze==="map"?1.5:2.2)*Pe);ye.lerp(ke,et),Ue.lerp(Ye,et),r.fov+=(oe-r.fov)*(_e?1:1-Math.exp(-3*Pe)),Ee[0]+=(ue[0]-Ee[0])*et,Ee[1]+=(ue[1]-Ee[1])*et;let st=Math.max(f.h(ye.x,ye.z),f.water)+.42;ye.y<st&&(ye.y=st),r.position.copy(ye),r.lookAt(Ue),r.setViewOffset(fe,Me,-Ee[0]*fe/2,Ee[1]*Me/2,fe,Me),r.updateMatrixWorld();let rt=We==="map"?1:0,pt=_e?1:1-Math.exp(-1.6*Pe);o.uFog.value+=((rt?.0032:ze==="watch"?.0115:.0195)-o.uFog.value)*pt,o.uLow.value+=((rt?0:1)-o.uLow.value)*pt,C.uMap.value+=(rt-C.uMap.value)*pt;let Nt=Math.max(1,Y.copy(I.position).applyMatrix4(r.matrixWorldInverse).z*-1);$.uniforms.focus.value+=(Nt-$.uniforms.focus.value)*(_e?1:1-Math.exp(-6*Pe)),_e=!1}function vt(Pe){if(H+=Pe,De[0]+=(be[0]-De[0])*Math.min(1,Pe*2.5),De[1]+=(be[1]-De[1])*Math.min(1,Pe*2.5),We==="play"||We==="win"||We==="map"){let ze=Math.max(1,Math.round(Pe*240)),et=Pe/ze,st=We!=="play",rt=1-Math.exp(-9*Pe);he[0]+=((st?0:ae[0])-he[0])*rt,he[1]+=((st?0:ae[1])-he[1])*rt;let pt=me.x,Nt=me.z;for(let cn=0;cn<ze;cn++)Fh(f,me,he[0],he[1],et);st&&(me.time=me.wet);let yt=me.x-pt,nn=me.z-Nt,sn=Math.hypot(yt,nn);if(sn>1e-5&&(we.set(nn,0,-yt).normalize(),xe.setFromAxisAngle(we,sn/Cs),re.premultiply(xe)),me.land&&(t("land",me.land),me.land=0),!me.air&&!me.wet?Math.hypot(me.x-Q[0],me.z-Q[1])>.12&&(B(Q[0],Q[1],me.x,me.z,.5),Q=[me.x,me.z],Ke.push(Q)):Q=[me.x,me.z],me.wet&&We==="play"&&(We="win",N=H,b.uHit.value.set(me.x,me.z,o.uTime.value),Xe=Xe||Nh(f),t("win",{time:me.wet,above:Xe.above})),We==="map"&&Xe&&K<Xe.path.length-1)for(let cn=0;cn<Math.ceil(Xe.path.length/90)&&K<Xe.path.length-1;cn++,K++)B(...Xe.path[K],...Xe.path[K+1],.55,!0)}I.position.set(me.x,me.y,me.z),I.quaternion.copy(re),C.uBall.value.copy(I.position)}function bn(Pe){if(M.position.set(0,0,0),C.uC.value.set(I.position.x,I.position.z),(ie<3||Pe%3===0)&&(I.visible=!1,m.visible=!0,b.uHasM.value=0,g.position.copy(I.position),g.update(i,s),I.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&We!=="map"){let et=f.water;T.set(1,0,0,0,0,-1,0,2*et,0,0,1,0,0,0,0,1),v.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),v.matrixWorld.multiplyMatrices(T,r.matrixWorld),v.projectionMatrix.copy(r.projectionMatrix),v.projectionMatrixInverse.copy(r.projectionMatrixInverse),b.uRes.value.set(de.width,de.height),m.visible=!1,C.uClip.value=et-.03,v.layers.enable(0),v.layers.disable(1),i.setRenderTarget(_),i.clear(),i.render(s,v),m.visible=!0,C.uClip.value=-1e3,b.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(de),i.clear(),i.render(s,r),$.uniforms.c.value=de.texture,$.uniforms.dep.value=de.depthTexture,h($,pe),ee.uniforms.c.value=pe.texture,h(ee,Te),O.uniforms.c.value=Te.texture,O.uniforms.d.value.set(1.5/Te.width,0),h(O,ve),O.uniforms.c.value=ve.texture,O.uniforms.d.value.set(0,1.5/Te.height),h(O,Te),G.uniforms.c.value=pe.texture,G.uniforms.bl.value=Te.texture,h(G,null)}let wn=!1,La=0,Da=0,Rr=!0,si=3,Fa=!1;function Cr(Pe){if(Fa)return;requestAnimationFrame(Cr);let ze=(Pe-La)/1e3;if(La=Pe,!wn||!Rr||document.hidden||!de||e&&We==="watch"&&si<=0)return;si--;let et=Math.min(.04,ze||.016);o.uTime.value+=et,G.uniforms.t.value=o.uTime.value,vt(et),It(et),bn(Da++),Da>40&&Ae(ze)}let Ir=new ResizeObserver(()=>{Le(),si=3});return Ir.observe(n),{start(){Se(1),Le(),I.position.set(me.x,me.y,me.z),wn=!0,requestAnimationFrame(Cr)},dispose(){Fa=!0,Ir.disconnect(),i.dispose(),i.forceContextLoss()},view(Pe){Pe!==Oe&&(si=Math.max(si,2)),Oe=Pe},visible(Pe){Rr=Pe},play(Pe=1){Se(Pe),We="play",ge=0,me.head=0,ae[0]=ae[1]=he[0]=he[1]=0},leave(){(X!==1||me.time)&&Se(1),We="watch",_e=!0,si=3},map(){We="map"},steer(Pe,ze){ae[0]=Math.max(-1,Math.min(1,Pe)),ae[1]=Math.max(-1,Math.min(1,ze))},mouse(Pe,ze){be[0]=Pe,be[1]=ze},marks(){if(!Xe)return[];let Pe=Xe.path[Xe.path.length-1];return[f.start,f.low,Pe].map(([ze,et])=>(Y.set(ze,Math.max(f.h(ze,et),f.water),et).project(r),[(Y.x+1)/2*fe,(1-Y.y)/2*Me]))},get ball(){return me},get land(){return f},get state(){return{mode:We,tier:ie,seed:X,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(me.x,me.z)-f.water)},get speed(){return Math.hypot(me.vx,me.vz)}}}function Gd({touch:n,reduced:e,onleave:t}){let i=m=>document.getElementById(m),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let m=o.createBuffer(1,o.sampleRate*4,o.sampleRate),E=m.getChannelData(0);for(let x=0;x<E.length;x++)E[x]=Math.random()*2-1;let g=(x,I,L)=>{let U=o.createBufferSource();U.buffer=m,U.loop=!0;let F=o.createBiquadFilter();F.type=x,F.frequency.value=I,F.Q.value=L;let z=o.createGain();return z.gain.value=0,U.connect(F).connect(z).connect(o.destination),U.start(0,Math.random()*3),{f:F,g:z}};l=g("bandpass",380,.8),f=g("lowpass",240,.4)}function u(m,E,g,x){if(!c)return;let I=o.createOscillator(),L=o.createGain(),U=o.currentTime;I.frequency.setValueAtTime(m,U),x&&I.frequency.exponentialRampToValueAtTime(x,U+E),L.gain.setValueAtTime(g,U),L.gain.exponentialRampToValueAtTime(1e-4,U+E),I.connect(L).connect(o.destination),I.start(U),I.stop(U+E)}function p(m,E){m==="land"&&u(90,.16,.3*E,45),m==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${E.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${E.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let w=40,P=(m,E)=>{clearTimeout(P.t),i("hint").textContent=m,i("hint").style.opacity=1,P.t=setTimeout(()=>{i("hint").style.opacity=0},E)};function y(){let m=s.ball,[E,g]=s.land.low,x=E-m.x,I=g-m.z,L=Math.atan2(x,-I)-m.head;L=Math.atan2(Math.sin(L),Math.cos(L));let U=L<0?"left":"right",F=Math.abs(L);P(`The water is ${Math.round(Math.hypot(x,I)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+U:F<2.2?"to your "+U:"behind you"}.`,5e3)}function h(m){w=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(m),P(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function M(){if(s||M.off)return s;try{s=Vd(i("world"),{reduced:e,onEvent:p}),s.start()}catch(m){console.error(m),s=null,M.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(m){return m&&M(),s?(r=m,R.clear(),v=null,document.body.classList.toggle("desert",m),i("hud").hidden=!m,m?(a=0,s.visible(!0),h(Rs[0])):s.leave(),!0):!1}function S(){if(i("marks").hidden||!r)return;let m=s.marks();m.forEach(([E,g],x)=>{let I=i("marks").children[x],L=E<m[0][0],U=L?E-I.offsetWidth>20:E+I.offsetWidth<innerWidth-20;I.style.transform=`translate(${E}px,${g}px) translate(${x<2?"-50%,calc(-100% - 22px)":U?L?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(S)}let R=new Set,A={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},D=m=>m.key.length===1?m.key.toLowerCase():m.key,_=()=>{let m=0,E=0;R.forEach(g=>{m+=A[g][0],E+=A[g][1]}),s.steer(m*.8,E)};addEventListener("keydown",m=>{if(!r)return;if(m.key==="Escape")return t();let E=D(m);A[E]&&(m.preventDefault(),R.add(E),_())}),addEventListener("keyup",m=>{R.delete(D(m))&&r&&_()}),addEventListener("blur",()=>{R.clear(),r&&s.steer(0,0)});let v=null,T=i("arena");T.addEventListener("pointerdown",m=>{if(!(!r||m.target.closest("button,#end")))if(v=[m.clientX,m.clientY],T.setPointerCapture(m.pointerId),m.pointerType!=="mouse"){let E=i("stick");E.style.left=m.clientX+"px",E.style.top=m.clientY+"px",E.hidden=!1,E.firstElementChild.style.transform=""}else b(m)});function b(m){if(m.pointerType==="mouse")return s.steer((m.clientX/innerWidth-.5)*3,(.72-m.clientY/innerHeight)*3);let E=(m.clientX-v[0])/52,g=(m.clientY-v[1])/52,x=Math.max(1,Math.hypot(E,g));E/=x,g/=x,i("stick").firstElementChild.style.transform=`translate(${E*40}px,${g*40}px)`,s.steer(E*.85,-g)}T.addEventListener("pointermove",m=>{r&&v&&b(m)});for(let m of["pointerup","pointercancel"])T.addEventListener(m,()=>{v&&(v=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Rs[a%Rs.length])),i("next").addEventListener("click",()=>h(Rs[++a%Rs.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,S())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>w&&(w+=20,y()),o){let m=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+m*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+m*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,m*.035),o.currentTime,.06)}},70),{build:M,open:C,see(){if(!s)return;let m=i("arena").getBoundingClientRect(),E=m.height>0&&m.top<innerHeight&&m.bottom>0;s.visible(E),E&&s.view(Math.max(0,Math.min(1,(innerHeight-m.top)/(innerHeight+m.height))))},hide(){s?.visible(!1)},mouse(m,E){s?.mouse(m,E)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let m=i("world");m.replaceWith(m.cloneNode()),M()},get playing(){return r},get world(){return s}}}function Wd(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(C=>`<span>${C.textContent}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],w=0,P=()=>{let C=n.getBoundingClientRect();l=C.height,C.width&&document.documentElement.style.setProperty("--menu",C.width+"px"),u=t.map(S=>{let R=S.getBoundingClientRect();return[R.left-C.left,R.right-C.left]}),M()};function y(C){let S=Math.min(.03,(C-d)/1e3||.016);d=C;let R=r>=0?r:s,A=u[R],D=!0,_=4,v=S/_;for(let T=0;T<_;T++){let b=A?(A[0]+A[1])/2>(a[0]+o[0])/2:0,m=(E,g,x)=>{let I=(g-E[0])*x-E[1]*2*.8*Math.sqrt(x);E[1]+=I*v,E[0]+=E[1]*v,(Math.abs(g-E[0])>.15||Math.abs(E[1])>2)&&(D=!1)};A&&(m(a,A[0],b?190:620),m(o,A[1],b?620:190)),m(c,A?1:0,260),m(p,w,500)}h(),f=D?0:requestAnimationFrame(y)}function h(){let C=Math.max(0,c[0]),S=Math.min(1,C*1.15),R=(a[0]+Math.max(o[0],a[0]+4))/2,A=R-(R-a[0])*S,D=R+(Math.max(o[0],a[0]+4)-R)*S,_=u[r>=0?r:s],v=_?_[1]-_[0]:D-A,T=Math.max(0,(D-A)/Math.max(1,v)-1),b=l/2*C*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),m=l/2,E=Math.min(b,(D-A)/2),g=Math.min(.62,T*.42),x=(A+D)/2,I=b*(1-g),L=.5523*E,U=.5523*b;i.style.clipPath=C<.02?"inset(50%)":`path("M${A+E} ${m-b}C${A+E+(x-A-E)*.5} ${m-b} ${x-(x-A-E)*.45} ${m-I} ${x} ${m-I}C${x+(D-E-x)*.45} ${m-I} ${D-E-(D-E-x)*.5} ${m-b} ${D-E} ${m-b}C${D-E+L} ${m-b} ${D} ${m-U} ${D} ${m}C${D} ${m+U} ${D-E+L} ${m+b} ${D-E} ${m+b}C${D-E-(D-E-x)*.5} ${m+b} ${x+(D-E-x)*.45} ${m+I} ${x} ${m+I}C${x-(x-A-E)*.45} ${m+I} ${A+E+(x-A-E)*.5} ${m+b} ${A+E} ${m+b}C${A+E-L} ${m+b} ${A} ${m+U} ${A} ${m}C${A} ${m-U} ${A+E-L} ${m-b} ${A+E} ${m-b}Z")`,i.style.setProperty("--x",`${x}px`)}let M=()=>{if(u.length){if(e){let C=u[r>=0?r:s];return C&&(a=[C[0],0],o=[C[1],0]),c=[C?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(y))}};return t.forEach((C,S)=>{C.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[S][0]+18,0],o=[u[S][1]-18,0]),r=S,M())}),C.addEventListener("focus",()=>{C.matches(":focus-visible")&&(r=S,M())}),C.addEventListener("blur",()=>{r=-1,M()}),C.addEventListener("pointerdown",()=>{w=1,M()})}),n.addEventListener("pointerleave",()=>{r=-1,w=0,M()}),addEventListener("pointerup",()=>{w&&(w=0,M())}),new ResizeObserver(P).observe(n),document.fonts?.ready.then(P),P(),{set(C){C!==s&&(s<0&&u[C]&&(a=[u[C][0]+18,0],o=[u[C][1]-18,0]),s=C,t.forEach((S,R)=>R===C?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current")),M())},measure:P,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var Aa=()=>document.body.classList.contains("dark"),qd=n=>(n=le(n),n*n*(3-2*n)),Xd=n=>1-(1-le(n))**3,zl=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},Yv=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},Zv=["0041","0042","0043","0044","0045","0046"],Jv=["0041","0042","0042","0044","0045","0099"],Kv=[[0,0],[1,1],[3,3],[4,4]],jv={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function $d(){let n=zl('<div class="film" style="--long:3.1"><div class="still orders"><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector(".board"),t=n.querySelector(".says"),[i,s,r]=n.querySelectorAll(".heads>div"),a=Zv.map(p=>e.appendChild(zl(`<i class="card">${p}</i>`))),o=Jv.map(p=>e.appendChild(zl(`<i class="card">${p}</i>`))),c="",l=0,f=0,d=(p,w,P,y,h)=>{p.style.transform=`translate3d(${w.toFixed(2)}px,${P.toFixed(2)}px,0) scale(${y.toFixed(4)})`,p.style.opacity=h};function u(p){(e.clientWidth!==l||e.clientHeight!==f)&&(l=e.clientWidth,f=e.clientHeight);let w=l/3,P=Math.min(w*.84,300,l/4.15),y=Math.min(f/6,78),h=y*.8,M=(p-.13)/.7*7;n.style.setProperty("--cw",P+"px"),n.style.setProperty("--ch",h+"px");let C=0,S=le(l/2-P*2-8,0,w/2-P/2),R=l/2,A=l-S-P,D=(b,m,E)=>{let g=jv[m][E],x=Kv.findIndex(U=>U[m==="L"?0:1]===E),I=M-g,L=E*y;if(x>=0){let U=qd(I/.75),F=P/2;d(b,Qe(m==="L"?S:A,m==="L"?R-P:R,U),Qe(L,x*y,U),1,1),b.classList.toggle("done",I>.72),b.dataset.side=m,I>.72&&m==="L"&&C++}else{let U=Xd(I/.5);d(b,m==="L"?S:A,L,1+.05*Math.sin(le(I/.5)*Math.PI),1),b.classList.toggle("odd",I>.12)}};a.forEach((b,m)=>D(b,"L",m)),o.forEach((b,m)=>D(b,"R",m));let _=M<0?0:M<6.6?1:2,v=_+":"+C;if(v===c)return;c=v,n.dataset.phase=_;let T=(b,m,E,g)=>{b.firstElementChild.textContent=m,b.lastElementChild.textContent=E,b.classList.toggle("odd",!!g)};_?(T(s,String(C),"matched one to one"),_===2?(T(i,"2","paid for, never queued",1),T(r,"2","jobs that shouldn\u2019t be there",1)):(T(i,"6","paid orders"),T(r,"6","jobs in the queue"))):(T(i,"6","paid orders"),T(s,"=","The totals match"),T(r,"6","jobs in the queue")),t.textContent=_===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":_?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:u,scrub:!0}}var Is=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],Qv=["Documents","Email","Calls","Web"],Bl=540;function kh(n,e,t,i,s,r){if(i<.3)return;let a=Aa(),o=n.createLinearGradient(0,t-s/2,0,t+s/2);for(let[c,l]of r?[[0,a?"#585d62":"#c3c6c7"],[1,a?"#474b4f":"#b4b8b9"]]:a?[[0,"#fff"],[.58,"#b4b7ba"],[1,"#dcdee0"]]:[[0,"#4a4d51"],[.42,"#0b0c0d"],[1,"#1d1f22"]])o.addColorStop(c,l);n.fillStyle=o,n.beginPath(),n.roundRect(e,t-s/2,i,s,Math.min(i,s)/2),n.fill()}function Yd(){let n=zl(`<div class="film" style="--long:3.6"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${Is.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=Is.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let w=d[d.length-1];return w?.lane===u?w.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c){let l=Yv(e);if(!l)return;let[f,d,u]=l,p=e.getBoundingClientRect(),w=le((c-.05)/.8)*Bl,P=d<600,y=P?0:104,h=(d-y)/90,M=I=>y+I/6*h,C=P?u<600?6:0:14,S=P?u<600?28:32:Math.min(48,u*.068),R=P?8:Math.min(16,S*.36),A=P?.7:2,D=I=>{f.font=`400 ${I}px "Inter Tight",system-ui,sans-serif`};f.textBaseline="middle";for(let I=0;I<4;I++){let L=C+S*(I+.5);f.strokeStyle=Aa()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",f.lineWidth=1,f.beginPath(),f.moveTo(y,L+.5),f.lineTo(d,L+.5),f.stroke(),f.fillStyle=Aa()?"#9a9fa4":"#666a6e",D(P?13:S<24?14:16),f.fillText(Qv[I],0,P?L-14:L)}let _=M(w),v=s.map(I=>{let L=I.getBoundingClientRect();return[L.left-p.left,L.top-p.top+L.height/2,L.width]}),T=I=>{let L=Is[I][2].length,[U,F,z]=v[I];return P?[U+z-L*h,F]:[U+80,F]},b=I=>qd((w-Is[I.e][1]-I.i*1.1)/34);for(let I of r){let L=!!Is[I.e][5],U=b(I),F=M(I.at),z=C+S*(I.lane+.5),[B,q]=T(I.e),W=I.n*h;U?kh(f,Qe(F,B+I.i*h,U),Qe(z,q,U)-Math.sin(U*Math.PI)*10,W-A*(1-U),R,L):(f.fillStyle=Aa()?"rgba(255,255,255,.20)":"rgba(11,12,13,.13)",f.beginPath(),f.roundRect(F,z-R/2,W-A,R,Math.min(W-A,R)/2),f.fill(),w>I.at&&(f.save(),f.beginPath(),f.rect(F,z-R,_-F,R*2),f.clip(),kh(f,F,z,W-A,R,L),f.restore()))}Is.forEach(([I,L,U,,,F],z)=>{let B=le((w-L-10)/26),q=le((w-L-U.length*1.1-32)/8);q&&(f.globalAlpha=q,kh(f,...T(z),U.length*h,R,F),f.globalAlpha=1),s[z].style.setProperty("--k",B),s[z].style.setProperty("--in",`${(1-Xd(B))*14}px`)});let m=_n(Bl-1,Bl,w);f.globalAlpha=1-m,f.fillStyle=Aa()?"#f3f3ef":"#0b0c0d",f.fillRect(_-.5,0,1,C+S*4+4),f.globalAlpha=1;let E=Is.reduce((I,[L,U,,,,F])=>I+(w>U+14&&!F?(U-L)/60:0),0).toFixed(1),g=Math.min(w,Bl)+540,x=`${((g/60|0)+11)%12+1}:${String(Math.floor(g%60/6)*6).padStart(2,"0")}`;a!==E+x&&(a=E+x,t.textContent=E,i.textContent=x)}return{root:n,draw:o,scrub:!0}}function Zd(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1}));function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=l.top>0?0:1),c.live=!1;continue}let d=e?1:le(-l.top/(l.height-f)),u=c.p;c.p=c.p<0||e?d:c.p+(d-c.p)*(1-Math.exp(-o*9)),Math.abs(c.p-d)<1e-4&&(c.p=d);let p=innerWidth+"x"+f;(c.d.scrub?c.p!==u||!c.live||c.size!==p:!c.d.still||!c.live||c.size!==p)&&c.d.draw(c.p,o),c.live=!0,c.size=p}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var St=n=>document.getElementById(n),Ls=document.body,ey=n=>[...document.querySelectorAll(n)],Gh=n=>n.getBoundingClientRect(),Ar=()=>innerHeight,Li=matchMedia("(prefers-reduced-motion: reduce)").matches,Pa=matchMedia("(pointer: coarse)").matches,Qd=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},ty=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),ny=matchMedia("(max-height:500px) and (orientation:landscape)"),fs=["constant","pointone","lab","essays","about"],ep=Object.fromEntries(da.map(n=>[n.id,n.name])),Jd=n=>Math.max(-1,fs.indexOf(n)-(n==="constant"?0:1)),tp=n=>{let e=Hf[n];return`<header class="lead"><h2 class="huge">${e.name}</h2><div class="intro"><p>${e.text}</p><a class="more" href="${e.link[1]}">${e.link[0]}</a></div></header>`};St("constant").innerHTML=`${tp("constant")}<div class="claim"><h3>Six paid orders. Six jobs in the queue. Two orders are missing.</h3><p><a class="more" href="https://constantmachines.com/order-check">Check your own</a></p></div><div id="demo1"></div>`;St("pointone").innerHTML=`${tp("pointone")}<div class="claim"><h3>A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.</h3><p>A made-up day.</p></div><div id="demo2"></div>`;var np=[["demo1",$d()],["demo2",Yd()]];for(let[n,e]of np)St(n).replaceWith(e.root);var Ca=Zd(np.map(n=>n[1]),Li);St("list").innerHTML=Ti.map(n=>`<a href="#${n.id}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("");St("jobs").innerHTML=Vf.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("");St("also").innerHTML=Gf.map(([n,e])=>`<div><dt>${n}</dt><dd>${e.map(([t,i])=>i?`<a href="${i}">${t}</a>`:`<span>${t}</span>`).join("")}</dd></div>`).join("");St("contact").innerHTML=`<a class="mail" href="mailto:${Tl.mail}">${Tl.mail}</a><nav aria-label="Profiles">${Tl.links.map(([n,e])=>`<a class="more" href="${e}">${n}</a>`).join("")}</nav>`;var Gl={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},iy=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas></div><h3><a href="#lab-${n}">${As[n].name}</a></h3><p>${As[n].line}</p></article>`;for(let n in Gl)St(n).insertAdjacentHTML("beforeend",Gl[n].map(iy).join(""));var Ra=ey("#tabs button"),zh="";function Ia(n){if(n!==zh){zh=n;for(let e of Ra){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,St(e.dataset.wall).hidden=!t}Yn.see()}}Ra.forEach((n,e)=>{n.addEventListener("click",()=>Ia(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=Ra[(e+i+Ra.length)%Ra.length];Ia(s.dataset.wall),s.focus()})});var sy=new URLSearchParams(location.search),ry=["liquid","mercury","night"],Ds=sy.get("look")||Qd("look")||"liquid";ry.includes(Ds)||(Ds="liquid");var Nn=null,On="",Un="",Wh=!1,qh=!1,gi="",Kd=0,ip=null,Hh=innerWidth,sp=Wd(St("menu"),{reduced:Li}),rp=()=>{let n=Ds==="night";Ls.dataset.look=Ds,Ls.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4"};function Fs(){let n=!!(On||gi||Un);Nn&&(Nn.on=!n),Ls.dataset.view=gi?"essay":On,St("bar").classList.toggle("solid",n&&scrollY>24),Ls.classList.toggle("named",!n&&Nn?.at===0),sp.set(gi?2:On?Jd(On):Nn?Jd(da[Nn.at].id):-1)}var ap=()=>{let n=gi?Ti.find(e=>e.id===gi).title:Un?Un==="desert"?"Desert":As[Un].name:On?ep[On]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function ay(){if(innerWidth!==Hh)return;let n=Ar();for(let e of[St("post"),...fs.map(St)]){let t=Gh(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){ip={e,f:(n/2-t.top)/t.height};return}}}addEventListener("scroll",()=>{qh||(ay(),Fs(),Yn.see())},{passive:!0});addEventListener("resize",()=>{let n=ip,e=Pa&&innerWidth!==Hh&&!qh;Hh=innerWidth,Ca.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Gh(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-Ar()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Ca.redraw());var op="cubic-bezier(.6,.02,.1,1)",oy=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?Ar()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function Tr(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),Li||!e||!n.animate)return i?.();let a=n.animate([{clipPath:oy(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-Ar()+"px"} 0px round 0px)`}],{duration:720,easing:op,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Yn=Gd({touch:Pa,reduced:Li,onleave:()=>Xh()}),Ps=Bd({touch:Pa,reduced:Li,onleave:()=>Xh()}),ly=n=>document.querySelector(`a[href="#lab-${n}"]`).closest(".tile").querySelector(".pic"),Hl=n=>{let e=Gh(n);return e.height&&e.bottom>40&&e.top<Ar()-40?e:null};function Bh(n){if(n===Un)return;let e=Un;Ia(Object.keys(Gl).find(s=>Gl[s].includes(n||e)));let t=ly(n||e);if(e==="desert"&&Yn.open(!1),Un=n,qh=!!n,ap(),n){e&&e!=="desert"&&Ps.exit();let s=Hl(t);if(document.documentElement.style.overflow="hidden",Ca.pause(!0),n==="desert"){if(Ls.classList.add("playing"),!Yn.open(!0))return Xh();Tr(St("arena"),s)}else{Yn.hide(),Ps.enter(n);let r=()=>{Un===n&&Ls.classList.add("playing")};s?Tr(St("room"),s,!1,r):r()}return Fs()}Ls.classList.remove("playing"),document.documentElement.style.overflow="",Ca.pause(!1),Wh=!1;let i=t.closest(".tile").querySelector("a");if(Hl(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=Hl(t);s&&!Li?Tr(St("room"),s,!0,()=>{Un||Ps.exit()}):Ps.exit()}i.focus({preventScroll:!0}),Fs(),Yn.see()}function Xh(){let n=Un,e=()=>{history.replaceState(null,"","#lab"),$h()};if(!Wh)return e();history.back(),setTimeout(()=>{Un===n&&e()},400)}St("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&(Wh=!0)});function cy(n){if(n===On)return;let e=On,t=St("home"),i=()=>{t.hidden=!0;for(let r of fs)St(r).classList.remove("now")};if(On=n,!n)return Nn.to(Wl?0:da.findIndex(r=>r.id===e),!0),scrollTo({top:0,behavior:"instant"}),Tr(t,Nn.rect(),!0,()=>{On||i()},t.offsetHeight,!0),Fs();t.hidden=!1;for(let r of fs)St(r).classList.toggle("now",r===n);let s=fs[(fs.indexOf(n)+1)%fs.length];St("onward").href="#"+s,St("onward").innerHTML=`<span>Next</span><b>${ep[s]}</b>`,scrollTo({top:0,behavior:"instant"}),Ca.redraw(),e?!Li&&t.animate&&t.animate([{clipPath:`inset(${Ar()}px 0px 0px 0px)`},{clipPath:"inset(0px 0px 0px 0px)"}],{duration:640,easing:op}):Tr(t,Vl?null:Nn.rect(),!1,null,t.offsetHeight,!0),Fs(),Yn.see()}function hy(n){let e=Ti[(Ti.indexOf(n)+1)%Ti.length];St("post").innerHTML=`<h1>${n.title}</h1><div class="text">${n.text.map(t=>`<p>${t}</p>`).join("")}</div><a class="next" href="#${e.id}"><span>Next essay</span><b>${e.title}</b></a>`}var Vl=!0,Wl=!1;function $h(){let n=decodeURIComponent(location.hash.slice(1)),e=n.startsWith("lab-")?n.slice(4):"",t=e==="desert"||As[e]?e:"",i=Ti.find(r=>r.id===n),s=!!gi;if(i){Un&&Bh(""),gi||(Kd=scrollY);let r=document.querySelector(`#list a[href="#${n}"]`),a=r&&Hl(r);gi=n,hy(i),St("post").hidden=!1,St("home").hidden=!0,Ps.quiet(!0),scrollTo({top:0,behavior:"instant"}),Vl||Tr(St("post"),a,!1,null,St("post").offsetHeight)}else{let r=t?"lab":n==="work"?"constant":n==="contact"?"about":fs.includes(n)?n:"";gi&&(gi="",St("post").hidden=!0,St("home").hidden=!On,Ps.quiet(!1)),Un&&!t&&Bh(""),r!==On?cy(r):s&&!Vl&&scrollTo({top:Kd,behavior:"instant"}),t&&Bh(t)}Wl&&Nn.to(0,!0),Vl=Wl=!1,ap(),Fs()}addEventListener("hashchange",$h);document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');e&&(e.hash==="#top"?(n.preventDefault(),location.hash?(Wl=!0,location.hash=""):Nn.to(0)):e.hash===location.hash&&!e.closest(".tile")&&(n.preventDefault(),scrollTo({top:0,behavior:Li?"instant":"smooth"})))});Ia("games");rp();Nn=Bf(St("lander"),{reduced:Li,touch:Pa,cards:da,look:Ds,upright:()=>ty.matches,low:()=>ny.matches,onstep:()=>{Nn&&Fs()},onlook:n=>{Ds=n,Qd("look",n),rp()}});$h();window.__room=Ps;window.__nav=sp;window.__home=Nn;window.__page={get view(){return On},get look(){return Ds},get group(){return zh},showGroup:Ia};Pa?new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Yn.build(),Yn.see()},800))},{rootMargin:"130% 0px"}).observe(St("arena")):setTimeout(()=>{Yn.build(),Yn.see()},2600);var Vh=new Set,jd=0;function lp(){document.hidden||!Vh.size||jd>5||(jd++,Vh.delete("world")&&Yn.mend())}document.addEventListener("webglcontextlost",n=>{Vh.add(n.target.id),setTimeout(lp,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(lp,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
