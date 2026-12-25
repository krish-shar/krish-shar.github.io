var lp=Object.defineProperty;var cp=(n,e)=>{for(var t in e)lp(n,t,{get:e[t],enumerable:!0})};var yu=0,vc=1,_u=2;var Jr=1,Mu=2,or=3,Xi=0,yn=1,en=2,Ot=0,lr=1,yc=2,_c=3,Mc=4,$i=5;var Qn=100,bu=101,wu=102,Su=103,Po=104,Eu=200,ei=201,Tu=202,Au=203,bc=204,wc=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Fu=212,Nu=213,Uu=214,eo=0,to=1,no=2,js=3,io=4,so=5,ro=6,ao=7,Sc=0,ku=1,Ou=2,Fn=0,Ec=1,Tc=2,Ac=3,Rc=4,Cc=5,Ic=6,Pc=7;var Lc=300,Yi=301,Ms=302,Lo=303,Do=304,Kr=306,oo=1e3,oi=1001,lo=1002,Qt=1003,Bu=1004;var jr=1005;var At=1006,Fo=1007;var _n=1008;var Nn=1009,Dc=1010,Fc=1011,cr=1012,No=1013,Un=1014,Sn=1015,Tt=1016,Uo=1017,ko=1018,hr=1020,Nc=35902,Uc=35899,kc=1021,Oc=1022,qt=1023,li=1026,Zi=1027,Qr=1028,Oo=1029,di=1030,Bo=1031;var zo=1033,ea=33776,ta=33777,na=33778,ia=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,qo=36196,Xo=37492,$o=37496,Yo=37488,Zo=37489,sa=37490,Jo=37491,Ko=37808,jo=37809,Qo=37810,el=37811,tl=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,fl=36494,dl=36495,pl=36283,ml=36284,ra=36285,gl=36286;var Ur=2300,co=2301,ja=2302,fc=2303,dc=2400,pc=2401,mc=2402;var zu=3200;var Bc=0,Hu=1,pi="",Pn="srgb",kr="srgb-linear",Or="linear",Et="srgb";var Qa=7680;var Vu=519,Gu=512,Wu=513,qu=514,xl=515,Xu=516,$u=517,vl=518,Yu=519,Zu=35044;var zc="300 es",jn=2e3,Br=2001;function hp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ju(){let n=zr("canvas");return n.style.display="block",n}var Qh={},Qs=null;function Hc(...n){let e="THREE."+n.shift();Qs?Qs("log",e,...n):console.log(e,...n)}function Ku(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Je(...n){n=Ku(n);let e="THREE."+n.shift();if(Qs)Qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=Ku(n);let e="THREE."+n.shift();if(Qs)Qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ys(...n){let e=n.join(" ");e in Qh||(Qh[e]=!0,Je(...n))}function ju(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Qu={[eo]:to,[no]:ro,[io]:ao,[js]:so,[to]:eo,[ro]:no,[ao]:io,[so]:js},ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Fr=Math.PI/180,er=180/Math.PI;function ur(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function Vc(n,e){return(n%e+e)%e}function fp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function dp(n,e,t){return n!==e?(t-n)/(e-n):0}function Nr(n,e,t){return(1-t)*n+t*e}function pp(n,e,t,i){return Nr(n,e,1-Math.exp(-t*i))}function mp(n,e=1){return e-Math.abs(Vc(n,e*2)-e)}function gp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function vp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yp(n,e){return n+Math.random()*(e-n)}function _p(n){return n*(.5-Math.random())}function Mp(n){n!==void 0&&(eu=n);let e=eu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bp(n){return n*Fr}function wp(n){return n*er}function Sp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ep(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Tp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ap(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),b=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*b,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*b,o*l);break;case"ZYZ":n.set(c*b,c*p,o*f,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Gc={DEG2RAD:Fr,RAD2DEG:er,generateUUID:ur,clamp:lt,euclideanModulo:Vc,mapLinear:fp,inverseLerp:dp,lerp:Nr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:xp,randInt:vp,randFloat:yp,randFloatSpread:_p,seededRandom:Mp,degToRad:bp,radToDeg:wp,isPowerOfTwo:Sp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:vn,denormalize:Js},Yc=class Yc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;var $e=Yc,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],b=r[a+2],P=r[a+3];if(d!==P||c!==u||l!==p||f!==b){let _=c*u+l*p+f*b+d*P;_<0&&(u=-u,p=-p,b=-b,P=-P,_=-_);let h=1-o;if(_<.9995){let M=Math.acos(_),C=Math.sin(M);h=Math.sin(h*M)/C,o=Math.sin(o*M)/C,c=c*h+u*o,l=l*h+p*o,f=f*h+b*o,d=d*h+P*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+b*o,d=d*h+P*o;let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],b=r[a+3];return e[t]=o*b+f*d+c*p-l*u,e[t+1]=c*b+f*u+l*d-o*p,e[t+2]=l*b+f*p+o*u-c*d,e[t+3]=f*b-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),b=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*b,this._y=l*p*d-u*f*b,this._z=l*f*b+u*p*d,this._w=l*f*d-u*p*b;break;case"YXZ":this._x=u*f*d+l*p*b,this._y=l*p*d-u*f*b,this._z=l*f*b-u*p*d,this._w=l*f*d+u*p*b;break;case"ZXY":this._x=u*f*d-l*p*b,this._y=l*p*d+u*f*b,this._z=l*f*b+u*p*d,this._w=l*f*d-u*p*b;break;case"ZYX":this._x=u*f*d-l*p*b,this._y=l*p*d+u*f*b,this._z=l*f*b-u*p*d,this._w=l*f*d+u*p*b;break;case"YZX":this._x=u*f*d+l*p*b,this._y=l*p*d+u*f*b,this._z=l*f*b-u*p*d,this._w=l*f*d-u*p*b;break;case"XZY":this._x=u*f*d-l*p*b,this._y=l*p*d-u*f*b,this._z=l*f*b+u*p*d,this._w=l*f*d+u*p*b;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zc=class Zc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xl.copy(this).projectOnVector(e),this.sub(Xl)}reflect(e){return this.sub(Xl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zc.prototype.isVector3=!0;var Q=Zc,Xl=new Q,tu=new Ln,Jc=class Jc{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],b=i[8],P=s[0],_=s[3],h=s[6],M=s[1],C=s[4],E=s[7],R=s[2],A=s[5],D=s[8];return r[0]=a*P+o*M+c*R,r[3]=a*_+o*C+c*A,r[6]=a*h+o*E+c*D,r[1]=l*P+f*M+d*R,r[4]=l*_+f*C+d*A,r[7]=l*h+f*E+d*D,r[2]=u*P+p*M+b*R,r[5]=u*_+p*C+b*A,r[8]=u*h+p*E+b*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,b=t*d+i*u+s*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/b;return e[0]=d*P,e[1]=(s*l-f*i)*P,e[2]=(o*i-s*a)*P,e[3]=u*P,e[4]=(f*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=p*P,e[7]=(i*c-l*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(e,t)),this}rotate(e){return ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-e)),this}translate(e,t){return ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;var je=Jc,$l=new je,nu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rp(){let n={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ys("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ys("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[kr]:{primaries:e,whitePoint:i,transfer:Or,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var ut=Rp();function Ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=zr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ei(t[i]/255)*255):t[i]=Ei(t[i]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,tr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ho.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Ip=0,Zl=new Q,bn=class n extends ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=oi,s=oi,r=At,a=_n,o=qt,c=Nn,l=n.DEFAULT_ANISOTROPY,f=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ur(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oo:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case oo:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Lc;bn.DEFAULT_ANISOTROPY=1;var Kc=class Kc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],b=c[9],P=c[2],_=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-P)<.01&&Math.abs(b-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+P)<.1&&Math.abs(b+_)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,E=(p+1)/2,R=(h+1)/2,A=(f+u)/4,D=(d+P)/4,y=(b+_)/4;return C>E&&C>R?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=D/i):E>R?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=A/s,r=y/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=D/r,s=y/r),this.set(i,s,r,t),this}let M=Math.sqrt((_-b)*(_-b)+(d-P)*(d-P)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(_-b)/M,this.y=(d-P)/M,this.z=(u-f)/M,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kc.prototype.isVector4=!0;var mt=Kc,uo=class extends ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new bn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pt=class extends uo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Hr=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fo=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Io=class Io{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,b,P,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,b,P,_)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,b,P,_){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=b,h[11]=P,h[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Io().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,b=o*f,P=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+b*l,t[5]=u-P*l,t[9]=-o*c,t[2]=P-u*l,t[6]=b+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,b=l*f,P=l*d;t[0]=u+P*o,t[4]=b*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-b,t[6]=P+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,b=l*f,P=l*d;t[0]=u-P*o,t[4]=-a*d,t[8]=b+p*o,t[1]=p+b*o,t[5]=a*f,t[9]=P-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,b=o*f,P=o*d;t[0]=c*f,t[4]=b*l-p,t[8]=u*l+P,t[1]=c*d,t[5]=P*l+u,t[9]=p*l-b,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,b=o*c,P=o*l;t[0]=c*f,t[4]=P-u*d,t[8]=b*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+b,t[10]=u-P*d}else if(e.order==="XZY"){let u=a*c,p=a*l,b=o*c,P=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+P,t[5]=a*f,t[9]=p*d-b,t[2]=b*d-p,t[6]=o*f,t[10]=P*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,i){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ui.crossVectors(i,Cn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ui.crossVectors(i,Cn)),Ui.normalize(),Da.crossVectors(Cn,Ui),s[0]=Ui.x,s[4]=Da.x,s[8]=Cn.x,s[1]=Ui.y,s[5]=Da.y,s[9]=Cn.y,s[2]=Ui.z,s[6]=Da.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],b=i[2],P=i[6],_=i[10],h=i[14],M=i[3],C=i[7],E=i[11],R=i[15],A=s[0],D=s[4],y=s[8],v=s[12],T=s[1],w=s[5],g=s[9],S=s[13],m=s[2],x=s[6],I=s[10],L=s[14],U=s[3],F=s[7],k=s[11],O=s[15];return r[0]=a*A+o*T+c*m+l*U,r[4]=a*D+o*w+c*x+l*F,r[8]=a*y+o*g+c*I+l*k,r[12]=a*v+o*S+c*L+l*O,r[1]=f*A+d*T+u*m+p*U,r[5]=f*D+d*w+u*x+p*F,r[9]=f*y+d*g+u*I+p*k,r[13]=f*v+d*S+u*L+p*O,r[2]=b*A+P*T+_*m+h*U,r[6]=b*D+P*w+_*x+h*F,r[10]=b*y+P*g+_*I+h*k,r[14]=b*v+P*S+_*L+h*O,r[3]=M*A+C*T+E*m+R*U,r[7]=M*D+C*w+E*x+R*F,r[11]=M*y+C*g+E*I+R*k,r[15]=M*v+C*S+E*L+R*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],b=e[3],P=e[7],_=e[11],h=e[15],M=c*p-l*u,C=o*p-l*d,E=o*u-c*d,R=a*p-l*f,A=a*u-c*f,D=a*d-o*f;return t*(P*M-_*C+h*E)-i*(b*M-_*R+h*A)+s*(b*C-P*R+h*D)-r*(b*E-P*A+_*D)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],b=e[12],P=e[13],_=e[14],h=e[15],M=t*o-i*a,C=t*c-s*a,E=t*l-r*a,R=i*c-s*o,A=i*l-r*o,D=s*l-r*c,y=f*P-d*b,v=f*_-u*b,T=f*h-p*b,w=d*_-u*P,g=d*h-p*P,S=u*h-p*_,m=M*S-C*g+E*w+R*T-A*v+D*y;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=(o*S-c*g+l*w)*x,e[1]=(s*g-i*S-r*w)*x,e[2]=(P*D-_*A+h*R)*x,e[3]=(u*A-d*D-p*R)*x,e[4]=(c*T-a*S-l*v)*x,e[5]=(t*S-s*T+r*v)*x,e[6]=(_*E-b*D-h*C)*x,e[7]=(f*D-u*E+p*C)*x,e[8]=(a*g-o*T+l*y)*x,e[9]=(i*T-t*g-r*y)*x,e[10]=(b*A-P*E+h*M)*x,e[11]=(d*E-f*A-p*M)*x,e[12]=(o*v-a*w-c*y)*x,e[13]=(t*w-i*v+s*y)*x,e[14]=(P*C-b*R-_*M)*x,e[15]=(f*R-d*C+u*M)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,b=r*d,P=a*f,_=a*d,h=o*d,M=c*l,C=c*f,E=c*d,R=i.x,A=i.y,D=i.z;return s[0]=(1-(P+h))*R,s[1]=(p+E)*R,s[2]=(b-C)*R,s[3]=0,s[4]=(p-E)*A,s[5]=(1-(u+h))*A,s[6]=(_+M)*A,s[7]=0,s[8]=(b+C)*D,s[9]=(_-M)*D,s[10]=(1-(u+P))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),c=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yn.copy(this);let l=1/a,f=1/o,d=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=f,Yn.elements[5]*=f,Yn.elements[6]*=f,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),b,P;if(c)b=r/(a-r),P=a*r/(a-r);else if(o===jn)b=-(a+r)/(a-r),P=-2*a*r/(a-r);else if(o===Br)b=-a/(a-r),P=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=P,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),b,P;if(c)b=1/(a-r),P=a/(a-r);else if(o===jn)b=-2/(a-r),P=-(a+r)/(a-r);else if(o===Br)b=-1/(a-r),P=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=P,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Io.prototype.isMatrix4=!0;var zt=Io,Os=new Q,Yn=new zt,Pp=new Q(0,0,0),Lp=new Q(1,1,1),Ui=new Q,Da=new Q,Cn=new Q,su=new zt,ru=new Ln,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dp=0,au=new Q,Bs=new Ln,yi=new zt,Fa=new Q,Ir=new Q,Fp=new Q,Np=new Ln,ou=new Q(1,0,0),lu=new Q(0,1,0),cu=new Q(0,0,1),hu={type:"added"},Up={type:"removed"},zs={type:"childadded",child:null},Jl={type:"childremoved",child:null},zn=class n extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new hi,i=new Ln,s=new Q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new je}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fa.copy(e):Fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ir,Fa,this.up):yi.lookAt(Fa,Ir,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(yi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),zs.child=e,this.dispatchEvent(zs),zs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),Jl.child=e,this.dispatchEvent(Jl),Jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,Fp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Np,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),b=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),b.length>0&&(i.nodes=b)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};zn.DEFAULT_UP=new Q(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vs=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let P of e.hand.values()){let _=t.getJointPose(P,i),h=this._getHandJoint(l,P);_!==null&&(h.matrix.fromArray(_.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=_.radius),h.visible=_!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,b=.005;l.inputState.pinching&&u>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Kl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var at=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Vc(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return ut.workingToColorSpace(fn.copy(this),e),Math.round(lt(fn.r*255,0,255))*65536+Math.round(lt(fn.g*255,0,255))*256+Math.round(lt(fn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Pn){ut.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ki),this.setHSL(ki.h+e,ki.s+t,ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ki),e.getHSL(Na);let i=Nr(ki.h,Na.h,t),s=Nr(ki.s,Na.s,t),r=Nr(ki.l,Na.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new at;at.NAMES=ef;var Vt=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new Q,_i=new Q,jl=new Q,Mi=new Q,Hs=new Q,Vs=new Q,uu=new Q,Ql=new Q,ec=new Q,tc=new Q,nc=new mt,ic=new mt,sc=new mt,Hi=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zn.subVectors(s,t),_i.subVectors(i,t),jl.subVectors(e,t);let a=Zn.dot(Zn),o=Zn.dot(_i),c=Zn.dot(jl),l=_i.dot(_i),f=_i.dot(jl),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,b=(a*f-o*c)*u;return r.set(1-p-b,b,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(e,t),ic.fromBufferAttribute(e,i),sc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),_i.subVectors(e,t),Zn.cross(_i).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Vs.subVectors(r,i),Ql.subVectors(e,i);let c=Hs.dot(Ql),l=Vs.dot(Ql);if(c<=0&&l<=0)return t.copy(i);ec.subVectors(e,s);let f=Hs.dot(ec),d=Vs.dot(ec);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Hs,a);tc.subVectors(e,r);let p=Hs.dot(tc),b=Vs.dot(tc);if(b>=0&&p<=b)return t.copy(r);let P=p*l-c*b;if(P<=0&&l>=0&&b<=0)return o=l/(l-b),t.copy(i).addScaledVector(Vs,o);let _=f*b-p*d;if(_<=0&&d-f>=0&&p-b>=0)return uu.subVectors(r,s),o=(d-f)/(d-f+(p-b)),t.copy(s).addScaledVector(uu,o);let h=1/(_+P+u);return a=P*h,o=u*h,t.copy(i).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ua.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ua.copy(i.boundingBox)),Ua.applyMatrix4(e.matrixWorld),this.union(Ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pr),ka.subVectors(this.max,Pr),Gs.subVectors(e.a,Pr),Ws.subVectors(e.b,Pr),qs.subVectors(e.c,Pr),Oi.subVectors(Ws,Gs),Bi.subVectors(qs,Ws),ps.subVectors(Gs,qs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ps.z,ps.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ps.z,0,-ps.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ps.y,ps.x,0];return!rc(t,Gs,Ws,qs,ka)||(t=[1,0,0,0,1,0,0,0,1],!rc(t,Gs,Ws,qs,ka))?!1:(Oa.crossVectors(Oi,Bi),t=[Oa.x,Oa.y,Oa.z],rc(t,Gs,Ws,qs,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Jn=new Q,Ua=new Vi,Gs=new Q,Ws=new Q,qs=new Q,Oi=new Q,Bi=new Q,ps=new Q,Pr=new Q,ka=new Q,Oa=new Q,ms=new Q;function rc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),f=i.dot(ms);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Si=Op();function Op(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Bp(n){Math.abs(n)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),n=lt(n,-65504,65504),Si.floatView[0]=n;let e=Si.uint32View[0],t=e>>23&511;return Si.baseTable[t]+((e&8388607)>>Si.shiftTable[t])}function zp(n){let e=n>>10;return Si.uint32View[0]=Si.mantissaTable[Si.offsetTable[e]+(n&1023)]+Si.exponentTable[e],Si.floatView[0]}var Hn=class{static toHalfFloat(e){return Bp(e)}static fromHalfFloat(e){return zp(e)}},$t=new Q,Ba=new $e,Hp=0,rn=class extends ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ba.fromBufferAttribute(this,t),Ba.applyMatrix3(e),this.setXY(t,Ba.x,Ba.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Gr=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Yt=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vp=new Vi,Lr=new Q,ac=new Q,ir=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(ac)),this.expandByPoint(Lr.copy(e.center).sub(ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gp=0,Bn=new zt,oc=new zn,Xs=new Q,In=new Vi,Dr=new Vi,jt=new Q,an=class n extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hp(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Yt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(In.min,Dr.min),In.expandByPoint(jt),jt.addVectors(In.max,Dr.max),In.expandByPoint(jt)):(In.expandByPoint(Dr.min),In.expandByPoint(Dr.max))}In.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)jt.fromBufferAttribute(o,l),c&&(Xs.fromBufferAttribute(e,l),jt.add(Xs)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let y=0;y<i.count;y++)o[y]=new Q,c[y]=new Q;let l=new Q,f=new Q,d=new Q,u=new $e,p=new $e,b=new $e,P=new Q,_=new Q;function h(y,v,T){l.fromBufferAttribute(i,y),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,y),p.fromBufferAttribute(r,v),b.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),b.sub(u);let w=1/(p.x*b.y-b.x*p.y);isFinite(w)&&(P.copy(f).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(w),_.copy(d).multiplyScalar(p.x).addScaledVector(f,-b.x).multiplyScalar(w),o[y].add(P),o[v].add(P),o[T].add(P),c[y].add(_),c[v].add(_),c[T].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let y=0,v=M.length;y<v;++y){let T=M[y],w=T.start,g=T.count;for(let S=w,m=w+g;S<m;S+=3)h(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let C=new Q,E=new Q,R=new Q,A=new Q;function D(y){R.fromBufferAttribute(s,y),A.copy(R);let v=o[y];C.copy(v),C.sub(R.multiplyScalar(R.dot(v))).normalize(),E.crossVectors(A,v);let w=E.dot(c[y])<0?-1:1;a.setXYZW(y,C.x,C.y,C.z,w)}for(let y=0,v=M.length;y<v;++y){let T=M[y],w=T.start,g=T.count;for(let S=w,m=w+g;S<m;S+=3)D(e.getX(S+0)),D(e.getX(S+1)),D(e.getX(S+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,c=new Q,l=new Q,f=new Q,d=new Q;if(e)for(let u=0,p=e.count;u<p;u+=3){let b=e.getX(u+0),P=e.getX(u+1),_=e.getX(u+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,_),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,_),o.add(f),c.add(f),l.add(f),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,b=0;for(let P=0,_=c.length;P<_;P++){o.isInterleavedBufferAttribute?p=c[P]*o.data.stride+o.offset:p=c[P]*f;for(let h=0;h<f;h++)u[b++]=l[p++]}return new rn(u,f,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lc=new Q,Wp=new Q,qp=new je,Kn=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=lc.subVectors(i,t).cross(Wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qp.getNormalMatrix(e),s=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xp=0,_s=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=lr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Kn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $e().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new Q,cc=new Q,za=new Q,Ha=new Q,po=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){cc.copy(e).add(t).multiplyScalar(.5),za.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(za),o=Ha.dot(this.direction),c=-Ha.dot(za),l=Ha.lengthSq(),f=Math.abs(1-a*a),d,u,p,b;if(f>0)if(d=a*c-o,u=a*o-c,b=r*f,d>=0)if(u>=-b)if(u<=b){let P=1/f;d*=P,u*=P,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-b?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=b?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cc).addScaledVector(za,u),p}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,b=t.x-a.x,P=t.y-a.y,_=t.z-a.z,h=i.x-a.x,M=i.y-a.y,C=i.z-a.z,E=Math.abs(c),R=Math.abs(l),A=Math.abs(f),D,y,v,T,w,g,S,m,x,I,L,U;if(E>=R&&E>=A?(v=c,g=d,x=b,U=h,c>=0?(D=l,y=f,T=u,w=p,S=P,m=_,I=M,L=C):(D=f,y=l,T=p,w=u,S=_,m=P,I=C,L=M)):R>=A?(v=l,g=u,x=P,U=M,l>=0?(D=f,y=c,T=p,w=d,S=_,m=b,I=C,L=h):(D=c,y=f,T=d,w=p,S=b,m=_,I=h,L=C)):(v=f,g=p,x=_,U=C,f>=0?(D=c,y=l,T=d,w=u,S=b,m=P,I=h,L=M):(D=l,y=c,T=u,w=d,S=P,m=b,I=M,L=h)),v===0)return null;let F=D/v,k=y/v,O=1/v,W=T-F*g,G=w-k*g,V=S-F*x,Y=m-k*x,ee=I-F*U,z=L-k*U,X=ee*Y-z*V,j=W*z-G*ee,fe=V*G-Y*W;if(s){if(X<0||j<0||fe<0)return null}else if((X<0||j<0||fe<0)&&(X>0||j>0||fe>0))return null;let se=X+j+fe;if(se===0)return null;let $=O*(X*g+j*x+fe*U);return(se>0?$<0:$>0)?null:this.at($/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qr=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new zt,gs=new po,Va=new ir,du=new Q,Ga=new Q,Wa=new Q,qa=new Q,hc=new Q,Xa=new Q,pu=new Q,$a=new Q,ct=class extends zn{constructor(e=new an,t=new qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(hc.fromBufferAttribute(d,e),a?Xa.addScaledVector(hc,f):Xa.addScaledVector(hc.sub(t),f))}t.add(Xa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Va.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Va,du)===null||gs.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(fu.copy(r).invert(),gs.copy(e.ray).applyMatrix4(fu),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,P=u.length;b<P;b++){let _=u[b],h=a[_.materialIndex],M=Math.max(_.start,p.start),C=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let E=M,R=C;E<R;E+=3){let A=o.getX(E),D=o.getX(E+1),y=o.getX(E+2);s=Ya(this,h,e,i,l,f,d,A,D,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),P=Math.min(o.count,p.start+p.count);for(let _=b,h=P;_<h;_+=3){let M=o.getX(_),C=o.getX(_+1),E=o.getX(_+2);s=Ya(this,a,e,i,l,f,d,M,C,E),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,P=u.length;b<P;b++){let _=u[b],h=a[_.materialIndex],M=Math.max(_.start,p.start),C=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let E=M,R=C;E<R;E+=3){let A=E,D=E+1,y=E+2;s=Ya(this,h,e,i,l,f,d,A,D,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let b=Math.max(0,p.start),P=Math.min(c.count,p.start+p.count);for(let _=b,h=P;_<h;_+=3){let M=_,C=_+1,E=_+2;s=Ya(this,a,e,i,l,f,d,M,C,E),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function $p(n,e,t,i,s,r,a,o){let c;if(e.side===yn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Xi,o),c===null)return null;$a.copy(o),$a.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:n}}function Ya(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ga),n.getVertexPosition(c,Wa),n.getVertexPosition(l,qa);let f=$p(n,e,t,i,Ga,Wa,qa,pu);if(f){let d=new Q;Hi.getBarycoord(pu,Ga,Wa,qa,d),s&&(f.uv=Hi.getInterpolatedAttribute(s,o,c,l,d,new $e)),r&&(f.uv1=Hi.getInterpolatedAttribute(r,o,c,l,d,new $e)),a&&(f.normal=Hi.getInterpolatedAttribute(a,o,c,l,d,new Q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Q,materialIndex:0};Hi.getNormal(Ga,Wa,qa,u.normal),f.face=u,f.barycoord=d}return f}var wn=class extends bn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Qt,f=Qt,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=new ir,Yp=new $e(.5,.5),Za=new Q,Xr=class{constructor(e=new Kn,t=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],b=r[8],P=r[9],_=r[10],h=r[11],M=r[12],C=r[13],E=r[14],R=r[15];if(s[0].setComponents(l-a,p-f,h-b,R-M).normalize(),s[1].setComponents(l+a,p+f,h+b,R+M).normalize(),s[2].setComponents(l+o,p+d,h+P,R+C).normalize(),s[3].setComponents(l-o,p-d,h-P,R-C).normalize(),i)s[4].setComponents(c,u,_,E).normalize(),s[5].setComponents(l-c,p-u,h-_,R-E).normalize();else if(s[4].setComponents(l-c,p-u,h-_,R-E).normalize(),t===jn)s[5].setComponents(l+c,p+u,h+_,R+E).normalize();else if(t===Br)s[5].setComponents(c,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Yp.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $r=class extends bn{constructor(e=[],t=Yi,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ui=class extends bn{constructor(e,t,i=Un,s,r,a,o=Qt,c=Qt,l,f=li,d=1){if(f!==li&&f!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mo=class extends ui{constructor(e,t=Un,i=Yi,s,r,a=Qt,o=Qt,c,l=li){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sr=class n extends an{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;b("z","y","x",-1,-1,i,t,e,a,r,0),b("z","y","x",1,-1,i,t,-e,a,r,1),b("x","z","y",1,1,e,i,t,s,a,2),b("x","z","y",1,-1,e,i,-t,s,a,3),b("x","y","z",1,-1,e,t,i,s,r,4),b("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(d,2));function b(P,_,h,M,C,E,R,A,D,y,v){let T=E/D,w=R/y,g=E/2,S=R/2,m=A/2,x=D+1,I=y+1,L=0,U=0,F=new Q;for(let k=0;k<I;k++){let O=k*w-S;for(let W=0;W<x;W++){let G=W*T-g;F[P]=G*M,F[_]=O*C,F[h]=m,l.push(F.x,F.y,F.z),F[P]=0,F[_]=0,F[h]=A>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/D),d.push(1-k/y),L+=1}}for(let k=0;k<y;k++)for(let O=0;O<D;O++){let W=u+O+x*k,G=u+O+x*(k+1),V=u+(O+1)+x*(k+1),Y=u+(O+1)+x*k;c.push(W,G,Y),c.push(G,V,Y),U+=6}o.addGroup(p,U,v),p+=U,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Gt=class n extends an{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],b=[],P=[],_=[];for(let h=0;h<f;h++){let M=h*u-a;for(let C=0;C<l;C++){let E=C*d-r;b.push(E,-M,0),P.push(0,0,1),_.push(C/o),_.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<o;M++){let C=M+l*h,E=M+l*(h+1),R=M+1+l*(h+1),A=M+1+l*h;p.push(C,E,A),p.push(E,R,A)}this.setIndex(p),this.setAttribute("position",new Yt(b,3)),this.setAttribute("normal",new Yt(P,3)),this.setAttribute("uv",new Yt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var rr=class n extends an{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new Q,u=new Q,p=[],b=[],P=[],_=[];for(let h=0;h<=i;h++){let M=[],C=h/i,E=a+C*o,R=e*Math.cos(E),A=Math.sqrt(e*e-R*R),D=0;h===0&&a===0?D=.5/t:h===i&&c===Math.PI&&(D=-.5/t);for(let y=0;y<=t;y++){let v=y/t,T=s+v*r;d.x=-A*Math.cos(T),d.y=R,d.z=A*Math.sin(T),b.push(d.x,d.y,d.z),u.copy(d).normalize(),P.push(u.x,u.y,u.z),_.push(v+D,1-C),M.push(l++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let C=f[h][M+1],E=f[h][M],R=f[h+1][M],A=f[h+1][M+1];(h!==0||a>0)&&p.push(C,E,A),(h!==i-1||c<Math.PI)&&p.push(E,R,A)}this.setIndex(p),this.setAttribute("position",new Yt(b,3)),this.setAttribute("normal",new Yt(P,3)),this.setAttribute("uv",new Yt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(mu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(mu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function dn(n){let e={};for(let t=0;t<n.length;t++){let i=bs(n[t]);for(let s in i)e[s]=i[s]}return e}function mu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var tf={clone:bs,merge:dn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new at().setHex(s.value);break;case"v2":this.uniforms[i].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new je().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},go=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var xo=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Gi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-i;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,c=2*i-t;break;case mc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,b=(i-t)/(s-t),P=b*b,_=P*b,h=-u*_+2*u*P-u*b,M=(1+u)*_+(-1.5-2*u)*P+(-.5+u)*b+1,C=(-1-p)*_+(1.5+p)*P+.5*b,E=p*_-p*P;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+M*a[l+R]+C*a[c+R]+E*a[d+R];return r}},_o=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},Mo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bo=class extends Gi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let b=(i-t)/(s-t),P=1-b;for(let _=0;_!==o;++_)r[_]=a[l+_]*P+a[c+_]*b;return r}let u=o*2,p=e-1;for(let b=0;b!==o;++b){let P=a[l+b],_=a[c+b],h=p*u+b*2,M=d[h],C=d[h+1],E=e*u+b*2,R=f[E],A=f[E+1],D=Qp(i,t,M,R,s);r[b]=nf(D,P,C,A,_)}return r}};function nf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function jp(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Qp(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=nf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=jp(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Dn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),uc(e.settings)&&(i.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case co:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;uc(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&up(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ke("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let b=0;b!==i;++b){let P=t[d+b];if(P!==t[u+b]||P!==t[p+b]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function gu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=co;var Wi=class extends Dn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Ur;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};wo.prototype.ValueTypeName="color";var So=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};So.prototype.ValueTypeName="number";var Eo=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Ln.slerpFlat(r,0,a,l-o,a,l,c);return r}},Zr=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Dn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ur;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Dn{constructor(e,t,i,s){super(e,t,i,s)}};To.prototype.ValueTypeName="vector";var Ao=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],b=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sf=new Ao,Ro=class{constructor(e){this.manager=e!==void 0?e:sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ro.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ja=new Q,Ka=new Ln,ai=new Q,fi=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Ka,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ja,Ka,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new Q,xu=new $e,vu=new $e,sn=class extends fi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,xu,vu),t.subVectors(vu,xu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ti=class extends fi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=-90,Zs=1,ar=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let a=new sn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new sn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let c=new sn(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new sn(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},Co=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qc="\\[\\]\\.:\\/",e0=new RegExp("["+qc+"]","g"),Xc="[^"+qc+"]",t0="[^"+qc.replace("\\.","")+"]",n0=/((?:WC+[\/:])*)/.source.replace("WC",Xc),i0=/(WCOD+)?/.source.replace("WCOD",t0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xc),r0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xc),a0=new RegExp("^"+n0+i0+s0+r0+"$"),o0=["material","materials","bones","map"],gc=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e0,"")}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=gc;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var jc=class jc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};jc.prototype.isMatrix2=!0;var xc=jc;function $c(n,e,t,i){let s=l0(i);switch(t){case kc:return n*e;case Qr:return n*e/s.components*s.byteLength;case Oo:return n*e/s.components*s.byteLength;case di:return n*e*2/s.components*s.byteLength;case Bo:return n*e*2/s.components*s.byteLength;case Oc:return n*e*3/s.components*s.byteLength;case qt:return n*e*4/s.components*s.byteLength;case zo:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Wo:return Math.max(n,16)*Math.max(e,8)/4;case Ho:case Go:return Math.max(n,8)*Math.max(e,8)/2;case qo:case Xo:case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case $o:case sa:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ul:case fl:case dl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l0(n){switch(n){case Nn:case Dc:return{byteLength:1,components:1};case cr:case Fc:case Tt:return{byteLength:2,components:1};case Uo:case ko:return{byteLength:2,components:4};case Un:case No:case Sn:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Tf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u0(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<d.length;p++){let b=d[u],P=d[p];P.start<=b.start+b.count+1?b.count=Math.max(b.count,P.start+P.count-b.start):(++u,d[u]=P)}d.length=u+1;for(let p=0,b=d.length;p<b;p++){let P=d[p];n.bufferSubData(l,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",G0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q0=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cm=`PhysicalMaterial material;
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
#endif`,hm=`uniform sampler2D dfgLUT;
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
}`,um=`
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Og=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:f0,alphahash_pars_fragment:d0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:v0,aomap_pars_fragment:y0,batching_pars_vertex:_0,batching_vertex:M0,begin_vertex:b0,beginnormal_vertex:w0,bsdfs:S0,iridescence_fragment:E0,bumpmap_pars_fragment:T0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:I0,color_fragment:P0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:F0,common:N0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:k0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:H0,colorspace_fragment:V0,colorspace_pars_fragment:G0,envmap_fragment:W0,envmap_common_pars_fragment:q0,envmap_pars_fragment:X0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:sm,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:K0,fog_pars_fragment:j0,gradientmap_pars_fragment:Q0,lightmap_pars_fragment:em,lights_lambert_fragment:tm,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:am,lights_phong_fragment:om,lights_phong_pars_fragment:lm,lights_physical_fragment:cm,lights_physical_pars_fragment:hm,lights_fragment_begin:um,lights_fragment_maps:fm,lights_fragment_end:dm,lightprobes_pars_fragment:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:xm,logdepthbuf_vertex:vm,map_fragment:ym,map_pars_fragment:_m,map_particle_fragment:Mm,map_particle_pars_fragment:bm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Im,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Fm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:qm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:jm,skinning_pars_vertex:Qm,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:_g,distance_frag:Mg,equirect_vert:bg,equirect_frag:wg,linedashed_vert:Sg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Ig,meshmatcap_frag:Pg,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Fg,meshphong_frag:Ng,meshphysical_vert:Ug,meshphysical_frag:kg,meshtoon_vert:Og,meshtoon_frag:Bg,points_vert:zg,points_frag:Hg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:qg},Ce={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Q},probesMax:{value:new Q},probesResolution:{value:new Q}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},gi={basic:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:dn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:dn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:dn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new at(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:dn([Ce.points,Ce.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:dn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:dn([Ce.common,Ce.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:dn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:dn([Ce.sprite,Ce.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:dn([Ce.common,Ce.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:dn([Ce.lights,Ce.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};gi.physical={uniforms:dn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var yl={r:0,b:0,g:0},Xg=new zt,Af=new je;Af.set(-1,0,0,0,1,0,0,0,1);function $g(n,e,t,i,s,r){let a=new at(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let E=M.backgroundBlurriness>0;C=e.get(C,E)}return C}function b(M){let C=!1,E=p(M);E===null?_(a,o):E&&E.isColor&&(_(E,1),C=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(M,C){let E=p(C);E&&(E.isCubeTexture||E.mapping===Kr)?(l===void 0&&(l=new ct(new sr(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:bs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(C.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Af),l.material.toneMapped=ut.getTransfer(E.colorSpace)!==Et,(f!==E||d!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ct(new Gt(2,2),new yt({name:"BackgroundMaterial",uniforms:bs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ut.getTransfer(E.colorSpace)!==Et,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function _(M,C){M.getRGB(yl,Wc(n)),t.buffers.color.setClear(yl.r,yl.g,yl.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,_(a,o)},render:b,addToRenderList:P,dispose:h}}function Yg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,g,S,m,x){let I=!1,L=d(w,m,S,g);r!==L&&(r=L,l(r.object)),I=p(w,m,S,x),I&&b(w,m,S,x),x!==null&&e.update(x,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,E(w,g,S,m),x!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function d(w,g,S,m){let x=m.wireframe===!0,I=i[g.id];I===void 0&&(I={},i[g.id]=I);let L=w.isInstancedMesh===!0?w.id:0,U=I[L];U===void 0&&(U={},I[L]=U);let F=U[S.id];F===void 0&&(F={},U[S.id]=F);let k=F[x];return k===void 0&&(k=u(c()),F[x]=k),k}function u(w){let g=[],S=[],m=[];for(let x=0;x<t;x++)g[x]=0,S[x]=0,m[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:S,attributeDivisors:m,object:w,attributes:{},index:null}}function p(w,g,S,m){let x=r.attributes,I=g.attributes,L=0,U=S.getAttributes();for(let F in U)if(U[F].location>=0){let O=x[F],W=I[F];if(W===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),O===void 0||O.attribute!==W||W&&O.data!==W.data)return!0;L++}return r.attributesNum!==L||r.index!==m}function b(w,g,S,m){let x={},I=g.attributes,L=0,U=S.getAttributes();for(let F in U)if(U[F].location>=0){let O=I[F];O===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(O=w.instanceColor));let W={};W.attribute=O,O&&O.data&&(W.data=O.data),x[F]=W,L++}r.attributes=x,r.attributesNum=L,r.index=m}function P(){let w=r.newAttributes;for(let g=0,S=w.length;g<S;g++)w[g]=0}function _(w){h(w,0)}function h(w,g){let S=r.newAttributes,m=r.enabledAttributes,x=r.attributeDivisors;S[w]=1,m[w]===0&&(n.enableVertexAttribArray(w),m[w]=1),x[w]!==g&&(n.vertexAttribDivisor(w,g),x[w]=g)}function M(){let w=r.newAttributes,g=r.enabledAttributes;for(let S=0,m=g.length;S<m;S++)g[S]!==w[S]&&(n.disableVertexAttribArray(S),g[S]=0)}function C(w,g,S,m,x,I,L){L===!0?n.vertexAttribIPointer(w,g,S,x,I):n.vertexAttribPointer(w,g,S,m,x,I)}function E(w,g,S,m){P();let x=m.attributes,I=S.getAttributes(),L=g.defaultAttributeValues;for(let U in I){let F=I[U];if(F.location>=0){let k=x[U];if(k===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(k=w.instanceColor)),k!==void 0){let O=k.normalized,W=k.itemSize,G=e.get(k);if(G===void 0)continue;let V=G.buffer,Y=G.type,ee=G.bytesPerElement,z=Y===n.INT||Y===n.UNSIGNED_INT||k.gpuType===No;if(k.isInterleavedBufferAttribute){let X=k.data,j=X.stride,fe=k.offset;if(X.isInstancedInterleavedBuffer){for(let se=0;se<F.locationSize;se++)h(F.location+se,X.meshPerAttribute);w.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<F.locationSize;se++)_(F.location+se);n.bindBuffer(n.ARRAY_BUFFER,V);for(let se=0;se<F.locationSize;se++)C(F.location+se,W/F.locationSize,Y,O,j*ee,(fe+W/F.locationSize*se)*ee,z)}else{if(k.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)h(F.location+X,k.meshPerAttribute);w.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<F.locationSize;X++)_(F.location+X);n.bindBuffer(n.ARRAY_BUFFER,V);for(let X=0;X<F.locationSize;X++)C(F.location+X,W/F.locationSize,Y,O,W*ee,W/F.locationSize*X*ee,z)}}else if(L!==void 0){let O=L[U];if(O!==void 0)switch(O.length){case 2:n.vertexAttrib2fv(F.location,O);break;case 3:n.vertexAttrib3fv(F.location,O);break;case 4:n.vertexAttrib4fv(F.location,O);break;default:n.vertexAttrib1fv(F.location,O)}}}}M()}function R(){v();for(let w in i){let g=i[w];for(let S in g){let m=g[S];for(let x in m){let I=m[x];for(let L in I)f(I[L].object),delete I[L];delete m[x]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let g=i[w.id];for(let S in g){let m=g[S];for(let x in m){let I=m[x];for(let L in I)f(I[L].object),delete I[L];delete m[x]}}delete i[w.id]}function D(w){for(let g in i){let S=i[g];for(let m in S){let x=S[m];if(x[w.id]===void 0)continue;let I=x[w.id];for(let L in I)f(I[L].object),delete I[L];delete x[w.id]}}}function y(w){for(let g in i){let S=i[g],m=w.isInstancedMesh===!0?w.id:0,x=S[m];if(x!==void 0){for(let I in x){let L=x[I];for(let U in L)f(L[U].object),delete L[U];delete x[I]}delete S[m],Object.keys(S).length===0&&delete i[g]}}}function v(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:y,releaseStatesOfProgram:D,initAttributes:P,enableAttribute:_,disableUnusedAttributes:M}}function Zg(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==qt&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let y=D===Tt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Nn&&D!==Sn&&!y&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(Je("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:b,maxTextureSize:P,maxCubemapSize:_,maxAttributes:h,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:R,samples:A}}function Kg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Kn,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let b=d.clippingPlanes,P=d.clipIntersection,_=d.clipShadows,h=n.get(d);if(!s||b===null||b.length===0||r&&!_)r?f(null):l();else{let M=r?0:i,C=M*4,E=h.clippingState||null;c.value=E,E=f(b,u,C,p);for(let R=0;R!==C;++R)E[R]=t[R];h.clippingState=E,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,b){let P=d!==null?d.length:0,_=null;if(P!==0){if(_=c.value,b!==!0||_===null){let h=p+P*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(_===null||_.length<h)&&(_=new Float32Array(h));for(let C=0,E=p;C!==P;++C,E+=4)a.copy(d[C]).applyMatrix4(M,o),a.normal.toArray(_,E),_[E+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,_}}var dr=4,jg=6,Qg=20,e1=256,aa=new Ti,rf=new at,Qc=null,eh=0,th=0,nh=!1,t1=new Q,ws=new Q,Ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=t1}=r;Qc=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Qc,eh,th),this._renderer.xr.enabled=nh,e.scissorTest=!1,fr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yi||e.mapping===Ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qc=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:Tt,format:qt,colorSpace:kr,depthBuffer:!1},s=af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=n1(r)),this._blurMaterial=s1(r,e,t),this._ggxMaterial=i1(r,e,t)}return s}_compileMaterial(e){let t=new ct(new an,e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,i,s,r){let c=new sn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(rf),d.toneMapping=Fn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ct(new sr,new qr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,_=P.material,h=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,h=!0):(_.color.copy(rf),h=!0);for(let C=0;C<6;C++){let E=C%3;E===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):E===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let R=this._cubeSize;fr(s,E*R,C>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(P,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Yi||e.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;fr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,aa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:b}=this,P=this._sizeLods[i],_=3*P*(i>b-dr?i-b+dr:0),h=4*(this._cubeSize-P);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=b-t,fr(r,_,h,3*P,2*P),s.setRenderTarget(r),s.render(o,aa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=b-i,fr(e,_,h,3*P,2*P),s.setRenderTarget(e),s.render(o,aa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-dr?s-this._lodMax+dr:0),u=4*(this._cubeSize-f);fr(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,aa)}};function n1(n){let e=[],t=[],i=n,s=n-dr+1+jg;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,b=new Float32Array(p*u*d),P=new Float32Array(p*u*d);for(let h=0;h<d;h++){let M=h%3*2/3-1,C=h>2?0:-1,E=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];b.set(E,p*u*h);for(let R=0;R<u;R++){let A=f[R*2]*2-1,D=f[R*2+1]*2-1;h===0?ws.set(1,D,A):h===1?ws.set(-A,1,-D):h===2?ws.set(-A,D,1):h===3?ws.set(-1,D,-A):h===4?ws.set(-A,-1,D):ws.set(A,D,-1),ws.toArray(P,(h*u+R)*p)}}let _=new an;_.setAttribute("position",new rn(b,p)),_.setAttribute("outputDirection",new rn(P,p)),t.push(new ct(_,null)),i>dr&&i--}return{lodMeshes:t,sizeLods:e}}function af(n,e,t){let i=new Pt(n,e,t);return i.texture.mapping=Kr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function fr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function i1(n,e,t){return new yt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:e1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function s1(n,e,t){return new yt({name:"SphericalGaussianBlur",defines:{SAMPLES:Qg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function of(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bl(),fragmentShader:`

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
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function lf(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ot,depthTest:!1,depthWrite:!1})}function bl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var mr=class extends Pt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new $r(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Ot});r.uniforms.tEquirect.value=t;let a=new ct(s,r),o=t.minFilter;return t.minFilter===_n&&(t.minFilter=At),new ar(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function r1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Lo||p===Do)if(e.has(u)){let b=e.get(u).texture;return o(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let P=new mr(b.height);return P.fromEquirectangularTexture(n,u),e.set(u,P),u.addEventListener("dispose",l),o(P.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,b=p===Lo||p===Do,P=p===Yi||p===Ms;if(b||P){let _=t.get(u),h=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Ml(n)),_=b?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),_.texture;if(_!==void 0)return _.texture;{let M=u.image;return b&&M&&M.height>0||P&&M&&c(M)?(i===null&&(i=new Ml(n)),_=b?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,t.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function o(u,p){return p===Lo?u.mapping=Yi:p===Do&&(u.mapping=Ms),u}function c(u){let p=0,b=6;for(let P=0;P<b;P++)u[P]!==void 0&&p++;return p===b}function l(u){let p=u.target;p.removeEventListener("dispose",l);let b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function a1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ys("WebGLRenderer: "+i+" extension not supported."),s}}}function o1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let b in u.attributes)e.remove(u.attributes[b]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,b=d.attributes.position,P=0;if(b===void 0)return;if(p!==null){let M=p.array;P=p.version;for(let C=0,E=M.length;C<E;C+=3){let R=M[C+0],A=M[C+1],D=M[C+2];u.push(R,A,A,D,D,R)}}else{let M=b.array;P=b.version;for(let C=0,E=M.length/3-1;C<E;C+=3){let R=C+0,A=C+1,D=C+2;u.push(R,A,A,D,D,R)}}let _=new(b.count>=65535?Wr:Gr)(u,1);_.version=P;let h=r.get(d);h&&e.remove(h),r.set(d,_)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function l1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let P=0;for(let _=0;_<p;_++)P+=u[_];t.update(P,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function c1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function h1(n,e,t){let i=new WeakMap,s=new mt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;p===!0&&(C=1),b===!0&&(C=2),P===!0&&(C=3);let E=o.attributes.position.count*C,R=1;E>e.maxTextureSize&&(R=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*R*4*d),D=new Hr(A,E,R,d);D.type=Sn,D.needsUpdate=!0;let y=C*4;for(let T=0;T<d;T++){let w=_[T],g=h[T],S=M[T],m=E*R*4*T;for(let x=0;x<w.count;x++){let I=x*y;p===!0&&(s.fromBufferAttribute(w,x),A[m+I+0]=s.x,A[m+I+1]=s.y,A[m+I+2]=s.z,A[m+I+3]=0),b===!0&&(s.fromBufferAttribute(g,x),A[m+I+4]=s.x,A[m+I+5]=s.y,A[m+I+6]=s.z,A[m+I+7]=0),P===!0&&(s.fromBufferAttribute(S,x),A[m+I+8]=s.x,A[m+I+9]=s.y,A[m+I+10]=s.z,A[m+I+11]=S.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new $e(E,R)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let P=0;P<l.length;P++)p+=l[P];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",b),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function u1(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var f1={[Ec]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function d1(n,e,t,i,s,r){let a=new Pt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new an;l.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ct(l,f),u=new Ti(-1,1,1,-1,0,1),p=null,b=null,P=!1,_,h=null,M=[],C=!1;this.setSize=function(E,R){a.setSize(E,R),o!==null&&o.setSize(E,R),c!==null&&c.setSize(E,R);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(E,R)}},this.setEffects=function(E){M=E,C=M.length>0&&M[0].isRenderPass===!0;let R=a.width,A=a.height;M.length>0&&o===null&&(o=new Pt(R,A,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),c=new Pt(R,A,{type:Tt,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<M.length;D++){let y=M[D];y.setSize&&y.setSize(R,A)}},this.begin=function(E,R){if(P||E.toneMapping===Fn&&M.length===0)return!1;if(h=R,R!==null){let A=R.width,D=R.height;(a.width!==A||a.height!==D)&&this.setSize(A,D)}return C===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Fn,!0},this.hasRenderPass=function(){return C},this.end=function(E,R){E.toneMapping=_,P=!0;let A=a,D=o;for(let y=0;y<M.length;y++){let v=M[y];v.enabled!==!1&&(v.render(E,D,A,R),v.needsSwap!==!1&&(A=D,D=D===o?c:o))}if(p!==E.outputColorSpace||b!==E.toneMapping){p=E.outputColorSpace,b=E.toneMapping,f.defines={},ut.getTransfer(p)===Et&&(f.defines.SRGB_TRANSFER="");let y=f1[b];y&&(f.defines[y]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,E.setRenderTarget(h),E.render(d,u),h=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Rf=new bn,rh=new ui(1,1),Cf=new Hr,If=new fo,Pf=new $r,cf=[],hf=[],uf=new Float32Array(16),ff=new Float32Array(9),df=new Float32Array(4);function gr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=cf[s];if(r===void 0&&(r=new Float32Array(s),cf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function wl(n,e){let t=hf[e];t===void 0&&(t=new Int32Array(e),hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function v1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;df.set(i),n.uniformMatrix2fv(this.addr,!1,df),Kt(t,i)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),Kt(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;uf.set(i),n.uniformMatrix4fv(this.addr,!1,uf),Kt(t,i)}}function M1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function E1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function C1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(rh.compareFunction=t.isReversedDepthBuffer()?vl:xl,r=rh):r=Rf,t.setTexture2D(e||r,s)}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||If,s)}function P1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Pf,s)}function L1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cf,s)}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return v1;case 35675:return y1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return w1;case 35669:case 35673:return S1;case 5125:return E1;case 36294:return T1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}function F1(n,e){n.uniform1fv(this.addr,e)}function N1(n,e){let t=gr(e,this.size,2);n.uniform2fv(this.addr,t)}function U1(n,e){let t=gr(e,this.size,3);n.uniform3fv(this.addr,t)}function k1(n,e){let t=gr(e,this.size,4);n.uniform4fv(this.addr,t)}function O1(n,e){let t=gr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B1(n,e){let t=gr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function z1(n,e){let t=gr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H1(n,e){n.uniform1iv(this.addr,e)}function V1(n,e){n.uniform2iv(this.addr,e)}function G1(n,e){n.uniform3iv(this.addr,e)}function W1(n,e){n.uniform4iv(this.addr,e)}function q1(n,e){n.uniform1uiv(this.addr,e)}function X1(n,e){n.uniform2uiv(this.addr,e)}function $1(n,e){n.uniform3uiv(this.addr,e)}function Y1(n,e){n.uniform4uiv(this.addr,e)}function Z1(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rh:a=Rf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function J1(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||If,r[a])}function K1(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Pf,r[a])}function j1(n,e,t){let i=this.cache,s=e.length,r=wl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cf,r[a])}function Q1(n){switch(n){case 5126:return F1;case 35664:return N1;case 35665:return U1;case 35666:return k1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return q1;case 36294:return X1;case 36295:return $1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return j1}}var ah=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D1(t.type)}},oh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ih=/(\w+)(\])?(\[|\.)?/g;function pf(n,e){n.seq.push(e),n.map[e.id]=e}function ex(n,e,t){let i=n.name,s=i.length;for(ih.lastIndex=0;;){let r=ih.exec(i),a=ih.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){pf(t,l===void 0?new ah(o,n,e):new oh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new lh(o),pf(t,d)),t=d}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ex(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function mf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var tx=37297,nx=0;function ix(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var gf=new je;function sx(n){ut._getMatrix(gf,ut.workingColorSpace,n);let e=`mat3( ${gf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Or:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ix(n.getShaderSource(e),o)}else return r}function rx(n,e){let t=sx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ax={[Ec]:"Linear",[Tc]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function ox(n,e){let t=ax[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new Q;function lx(){ut.getLuminanceCoefficients(_l);let n=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function hx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ux(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function la(n){return n!==""}function vf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(n){return n.replace(fx,px)}var dx=new Map;function px(n,e){let t=it[e];if(t===void 0){let i=dx.get(e);if(i!==void 0)t=it[i],Je('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ch(t)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(mx,gx)}function gx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var xx={[Jr]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function vx(n){return xx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yx={[Yi]:"ENVMAP_TYPE_CUBE",[Ms]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE_UV"};function _x(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":yx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Mx={[Ms]:"ENVMAP_MODE_REFRACTION"};function bx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Ou]:"ENVMAP_BLENDING_ADD"};function Sx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ex(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Tx(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=vx(t),l=_x(t),f=bx(t),d=Sx(t),u=Ex(t),p=cx(t),b=hx(r),P=s.createProgram(),_,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(la).join(`
`),_.length>0&&(_+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(la).join(`
`),h.length>0&&(h+=`
`)):(_=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),h=[Mf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fn?"#define TONE_MAPPING":"",t.toneMapping!==Fn?it.tonemapping_pars_fragment:"",t.toneMapping!==Fn?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,rx("linearToOutputTexel",t.outputColorSpace),lx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=ch(a),a=vf(a,t),a=yf(a,t),o=ch(o),o=vf(o,t),o=yf(o,t),a=_f(a),o=_f(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,h=["#define varying in",t.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=M+_+a,E=M+h+o,R=mf(s,s.VERTEX_SHADER,C),A=mf(s,s.FRAGMENT_SHADER,E);s.attachShader(P,R),s.attachShader(P,A),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function D(w){if(n.debug.checkShaderErrors){let g=s.getProgramInfoLog(P)||"",S=s.getShaderInfoLog(R)||"",m=s.getShaderInfoLog(A)||"",x=g.trim(),I=S.trim(),L=m.trim(),U=!0,F=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,P,R,A);else{let k=xf(s,R,"vertex"),O=xf(s,A,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+x+`
`+k+`
`+O)}else x!==""?Je("WebGLProgram: Program Info Log:",x):(I===""||L==="")&&(F=!1);F&&(w.diagnostics={runnable:U,programLog:x,vertexShader:{log:I,prefix:_},fragmentShader:{log:L,prefix:h}})}s.deleteShader(R),s.deleteShader(A),y=new pr(s,P),v=ux(s,P)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(P,tx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nx++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=R,this.fragmentShader=A,this}var Ax=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uh(e),t.set(e,i)),i}},uh=class{constructor(e){this.id=Ax++,this.code=e,this.usedTimes=0}};function Rx(n){return n===di||n===sa||n===ra}function Cx(n,e,t,i,s,r){let a=new Vr,o=new hh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(y){return c.add(y),y===0?"uv":`uv${y}`}function P(y,v,T,w,g,S){let m=w.fog,x=g.geometry,I=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=e.get(y.envMap||I,L),F=U&&U.mapping===Kr?U.image.height:null,k=p[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&Je("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let O=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,W=O!==void 0?O.length:0,G=0;x.morphAttributes.position!==void 0&&(G=1),x.morphAttributes.normal!==void 0&&(G=2),x.morphAttributes.color!==void 0&&(G=3);let V,Y,ee,z;if(k){let Ct=gi[k];V=Ct.vertexShader,Y=Ct.fragmentShader}else{V=y.vertexShader,Y=y.fragmentShader;let Ct=o.getVertexShaderStage(y),vt=o.getFragmentShaderStage(y);o.update(y,Ct,vt),ee=Ct.id,z=vt.id}let X=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),fe=g.isInstancedMesh===!0,se=g.isBatchedMesh===!0,$=!!y.map,me=!!y.matcap,de=!!U,ue=!!y.aoMap,ve=!!y.lightMap,ge=!!y.bumpMap&&y.wireframe===!1,Se=!!y.normalMap,Re=!!y.displacementMap,xe=!!y.emissiveMap,Ye=!!y.metalnessMap,qe=!!y.roughnessMap,q=y.anisotropy>0,Oe=y.clearcoat>0,De=y.dispersion>0,H=y.retroreflectivity>0,N=y.iridescence>0,K=y.sheen>0,te=y.transmission>0,oe=q&&!!y.anisotropyMap,_e=Oe&&!!y.clearcoatMap,we=Oe&&!!y.clearcoatNormalMap,ae=Oe&&!!y.clearcoatRoughnessMap,he=N&&!!y.iridescenceMap,Ee=N&&!!y.iridescenceThicknessMap,Fe=K&&!!y.sheenColorMap,Te=K&&!!y.sheenRoughnessMap,Me=!!y.specularMap,ke=!!y.specularColorMap,Be=!!y.specularIntensityMap,Ze=te&&!!y.transmissionMap,Z=te&&!!y.thicknessMap,be=!!y.gradientMap,le=!!y.alphaMap,ye=y.alphaTest>0,Ae=!!y.alphaHash,pe=!!y.extensions,We=Fn;y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(We=n.toneMapping);let ze={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:V,fragmentShader:Y,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:se,batchingColor:se&&g._colorsTexture!==null,instancing:fe,instancingColor:fe&&g.instanceColor!==null,instancingMorph:fe&&g.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$,matcap:me,envMap:de,envMapMode:de&&U.mapping,envMapCubeUVHeight:F,aoMap:ue,lightMap:ve,bumpMap:ge,normalMap:Se,displacementMap:Re,emissiveMap:xe,normalMapObjectSpace:Se&&y.normalMapType===Hu,normalMapTangentSpace:Se&&y.normalMapType===Bc,packedNormalMap:Se&&y.normalMapType===Bc&&Rx(y.normalMap.format),metalnessMap:Ye,roughnessMap:qe,anisotropy:q,anisotropyMap:oe,clearcoat:Oe,clearcoatMap:_e,clearcoatNormalMap:we,clearcoatRoughnessMap:ae,dispersion:De,retroreflection:H,iridescence:N,iridescenceMap:he,iridescenceThicknessMap:Ee,sheen:K,sheenColorMap:Fe,sheenRoughnessMap:Te,specularMap:Me,specularColorMap:ke,specularIntensityMap:Be,transmission:te,transmissionMap:Ze,thicknessMap:Z,gradientMap:be,opaque:y.transparent===!1&&y.blending===lr&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:Ae,combine:y.combine,mapUv:$&&b(y.map.channel),aoMapUv:ue&&b(y.aoMap.channel),lightMapUv:ve&&b(y.lightMap.channel),bumpMapUv:ge&&b(y.bumpMap.channel),normalMapUv:Se&&b(y.normalMap.channel),displacementMapUv:Re&&b(y.displacementMap.channel),emissiveMapUv:xe&&b(y.emissiveMap.channel),metalnessMapUv:Ye&&b(y.metalnessMap.channel),roughnessMapUv:qe&&b(y.roughnessMap.channel),anisotropyMapUv:oe&&b(y.anisotropyMap.channel),clearcoatMapUv:_e&&b(y.clearcoatMap.channel),clearcoatNormalMapUv:we&&b(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&b(y.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&b(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&b(y.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&b(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&b(y.sheenRoughnessMap.channel),specularMapUv:Me&&b(y.specularMap.channel),specularColorMapUv:ke&&b(y.specularColorMap.channel),specularIntensityMapUv:Be&&b(y.specularIntensityMap.channel),transmissionMapUv:Ze&&b(y.transmissionMap.channel),thicknessMapUv:Z&&b(y.thicknessMap.channel),alphaMapUv:le&&b(y.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Se||q),vertexNormals:!!x.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!x.attributes.uv&&($||le),fog:!!m,useFog:y.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||x.attributes.normal===void 0&&Se===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:G,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:S.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:$&&y.map.isVideoTexture===!0&&ut.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:xe&&y.emissiveMap.isVideoTexture===!0&&ut.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===en,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function _(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)v.push(T),v.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(h(v,y),M(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function h(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function C(y){let v=p[y.type],T;if(v){let w=gi[v];T=tf.clone(w.uniforms)}else T=y.uniforms;return T}function E(y,v){let T=f.get(v);return T!==void 0?++T.usedTimes:(T=new Tx(n,v,y,s),l.push(T),f.set(v,T)),T}function R(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),f.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function D(){o.dispose()}return{getParameters:P,getProgramCacheKey:_,getUniforms:C,acquireProgram:E,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:D}}function Ix(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,b,P,_,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:b,materialVariant:a(u),groupOrder:P,renderOrder:u.renderOrder,z:_,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=b,M.materialVariant=a(u),M.groupOrder=P,M.renderOrder=u.renderOrder,M.z=_,M.group=h),e++,M}function c(u,p,b,P,_,h,M){M.reversedDepth===!0&&(_=-_);let C=o(u,p,b,P,_,h);b.transmission>0?i.push(C):b.transparent===!0?s.push(C):t.push(C)}function l(u,p,b,P,_,h){let M=o(u,p,b,P,_,h);b.transmission>0?i.unshift(M):b.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||Px),i.length>1&&i.sort(p||bf),s.length>1&&s.sort(p||bf)}function d(){for(let u=e,p=n.length;u<p;u++){let b=n[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function Lx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wf,n.set(i,[a])):s>=r.length?(a=new wf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Dx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new at};break;case"SpotLight":t={position:new Q,direction:new Q,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function Fx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Nx=0;function Ux(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kx(n){let e=new Dx,t=Fx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let s=new Q,r=new zt,a=new zt;function o(l){let f=0,d=0,u=0;for(let g=0;g<9;g++)i.probe[g].set(0,0,0);let p=0,b=0,P=0,_=0,h=0,M=0,C=0,E=0,R=0,A=0,D=0,y=0,v=0,T=0;l.sort(Ux);for(let g=0,S=l.length;g<S;g++){let m=l[g],x=m.color,I=m.intensity,L=m.distance,U=null;if(m.shadow&&m.shadow.map&&(m.shadow.map.texture.format===di?U=m.shadow.map.texture:U=m.shadow.map.depthTexture||m.shadow.map.texture),m.isAmbientLight)f+=x.r*I,d+=x.g*I,u+=x.b*I;else if(m.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(m.sh.coefficients[F],I);T++}else if(m.isSunLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let k=m.shadow,O=t.get(m);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[b]=O,i.sunShadowMap[b]=U;let W=k.getViewportCount();for(let G=0;G<W;G++)i.sunShadowMatrix[P+G]=k.getMatrix(G),i.sunShadowCascade[P+G]=k._cascadeData[G];P+=W,b++}i.sun[p]=F,p++}else if(m.isDirectionalLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let k=m.shadow,O=t.get(m);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[_]=O,i.directionalShadowMap[_]=U,i.directionalShadowMatrix[_]=m.shadow.matrix,R++}i.directional[_]=F,_++}else if(m.isSpotLight){let F=e.get(m);F.position.setFromMatrixPosition(m.matrixWorld),F.color.copy(x).multiplyScalar(I),F.distance=L,F.coneCos=Math.cos(m.angle),F.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),F.decay=m.decay,i.spot[M]=F;let k=m.shadow;if(m.map&&(i.spotLightMap[y]=m.map,y++,k.updateMatrices(m),m.castShadow&&v++),i.spotLightMatrix[M]=k.matrix,m.castShadow){let O=t.get(m);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[M]=O,i.spotShadowMap[M]=U,D++}M++}else if(m.isRectAreaLight){let F=e.get(m);F.color.copy(x).multiplyScalar(I),F.halfWidth.set(m.width*.5,0,0),F.halfHeight.set(0,m.height*.5,0),i.rectArea[C]=F,C++}else if(m.isPointLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),F.distance=m.distance,F.decay=m.decay,m.castShadow){let k=m.shadow,O=t.get(m);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[h]=O,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=m.shadow.matrix,A++}i.point[h]=F,h++}else if(m.isHemisphereLight){let F=e.get(m);F.skyColor.copy(m.color).multiplyScalar(I),F.groundColor.copy(m.groundColor).multiplyScalar(I),i.hemi[E]=F,E++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==p||w.directionalLength!==_||w.pointLength!==h||w.spotLength!==M||w.rectAreaLength!==C||w.hemiLength!==E||w.numSunShadows!==b||w.numDirectionalShadows!==R||w.numPointShadows!==A||w.numSpotShadows!==D||w.numSpotMaps!==y||w.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=_,i.spot.length=M,i.rectArea.length=C,i.point.length=h,i.hemi.length=E,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,w.sunLength=p,w.directionalLength=_,w.pointLength=h,w.spotLength=M,w.rectAreaLength=C,w.hemiLength=E,w.numSunShadows=b,w.numDirectionalShadows=R,w.numPointShadows=A,w.numSpotShadows=D,w.numSpotMaps=y,w.numLightProbes=T,i.version=Nx++)}function c(l,f){let d=0,u=0,p=0,b=0,P=0,_=0,h=f.matrixWorldInverse;for(let M=0,C=l.length;M<C;M++){let E=l[M];if(E.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(h),d++}else if(E.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(E.isSpotLight){let R=i.spot[b];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),b++}else if(E.isRectAreaLight){let R=i.rectArea[P];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(E.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),P++}else if(E.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(h),p++}else if(E.isHemisphereLight){let R=i.hemi[_];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(h),_++}}}return{setup:o,setupView:c,state:i}}function Sf(n){let e=new kx(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Ox(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sf(n),e.set(s,[o])):r>=a.length?(o=new Sf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zx=`uniform sampler2D shadow_pass;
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
}`,Hx=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Vx=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Ef=new zt,oa=new Q,sh=new Q;function Gx(n,e,t){let i=new Xr,s=new $e,r=new $e,a=new mt,o=new xo,c=new vo,l={},f=t.maxTextureSize,d={[Xi]:yn,[yn]:Xi,[en]:en},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Bx,fragmentShader:zx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let b=new an;b.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ct(b,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let h=this.type;this.render=function(A,D,y){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===Mu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),g=n.state;g.setBlending(Ot),g.buffers.depth.getReversed()===!0?g.buffers.color.setClear(0,0,0,0):g.buffers.color.setClear(1,1,1,1),g.buffers.depth.setTest(!0),g.setScissorTest(!1);let S=h!==this.type;S&&D.traverse(function(m){m.material&&(Array.isArray(m.material)?m.material.forEach(x=>x.needsUpdate=!0):m.material.needsUpdate=!0)});for(let m=0,x=A.length;m<x;m++){let I=A[m],L=I.shadow;if(L===void 0){Je("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let U=L.getFrameExtents();s.multiply(U),r.copy(L.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,L.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,L.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=F,L.map===null||S===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===or){if(I.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Pt(s.x,s.y,{format:di,type:Tt,minFilter:At,magFilter:At,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new ui(s.x,s.y,Sn),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=li,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Qt,L.map.depthTexture.magFilter=Qt}else I.isPointLight?(L.map=new mr(s.x),L.map.depthTexture=new mo(s.x,Un)):(L.map=new Pt(s.x,s.y),L.map.depthTexture=new ui(s.x,s.y,Un)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=li,this.type===Jr?(L.map.depthTexture.compareFunction=F?vl:xl,L.map.depthTexture.minFilter=At,L.map.depthTexture.magFilter=At):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=Qt,L.map.depthTexture.magFilter=Qt);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,y);for(let O=0;O<k;O++){let W=L.getCamera(O);if(I.isPointLight){let G=L.camera,V=L.matrix,Y=I.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),oa.setFromMatrixPosition(I.matrixWorld),G.position.copy(oa),sh.copy(G.position),sh.add(Hx[O]),G.up.copy(Vx[O]),G.lookAt(sh),G.updateMatrixWorld(),V.makeTranslation(-oa.x,-oa.y,-oa.z),Ef.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ef,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,O),n.clear();else{O===0&&(n.setRenderTarget(L.map),n.clear());let G=L.getViewport(O);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),g.viewport(a)}i=L.getFrustum(O),E(D,y,W,I,this.type)}L.isPointLightShadow!==!0&&this.type===or&&M(L,y),L.needsUpdate=!1}h=this.type,_.needsUpdate=!1,n.setRenderTarget(v,T,w)};function M(A,D){let y=e.update(P);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Pt(s.x,s.y,{format:di,type:Tt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(D,null,y,u,P,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(D,null,y,p,P,null)}function C(A,D,y,v){let T=null,w=y.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)T=w;else if(T=y.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let g=T.uuid,S=D.uuid,m=l[g];m===void 0&&(m={},l[g]=m);let x=m[S];x===void 0&&(x=T.clone(),m[S]=x,D.addEventListener("dispose",R)),T=x}if(T.visible=D.visible,T.wireframe=D.wireframe,v===or?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:d[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,y.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let g=n.properties.get(T);g.light=y}return T}function E(A,D,y,v,T){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===or)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,A.matrixWorld);let S=e.update(A),m=A.material;if(Array.isArray(m)){let x=S.groups;for(let I=0,L=x.length;I<L;I++){let U=x[I],F=m[U.materialIndex];if(F&&F.visible){let k=C(A,F,v,T);A.onBeforeShadow(n,A,D,y,S,k,U),n.renderBufferDirect(y,null,S,k,A,U),A.onAfterShadow(n,A,D,y,S,k,U)}}}else if(m.visible){let x=C(A,m,v,T);A.onBeforeShadow(n,A,D,y,S,x,null),n.renderBufferDirect(y,null,S,x,A,null),A.onAfterShadow(n,A,D,y,S,x,null)}}let g=A.children;for(let S=0,m=g.length;S<m;S++)E(g[S],D,y,v,T)}function R(A){A.target.removeEventListener("dispose",R);for(let y in l){let v=l[y],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function Wx(n,e){function t(){let Z=!1,be=new mt,le=null,ye=new mt(0,0,0,0);return{setMask:function(Ae){le!==Ae&&!Z&&(n.colorMask(Ae,Ae,Ae,Ae),le=Ae)},setLocked:function(Ae){Z=Ae},setClear:function(Ae,pe,We,ze,Ct){Ct===!0&&(Ae*=ze,pe*=ze,We*=ze),be.set(Ae,pe,We,ze),ye.equals(be)===!1&&(n.clearColor(Ae,pe,We,ze),ye.copy(be))},reset:function(){Z=!1,le=null,ye.set(-1,0,0,0)}}}function i(){let Z=!1,be=!1,le=null,ye=null,Ae=null;return{setReversed:function(pe){if(be!==pe){let We=e.get("EXT_clip_control");pe?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),be=pe;let ze=Ae;Ae=null,this.setClear(ze)}},getReversed:function(){return be},setTest:function(pe){pe?X(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(pe){le!==pe&&!Z&&(n.depthMask(pe),le=pe)},setFunc:function(pe){if(be&&(pe=Qu[pe]),ye!==pe){switch(pe){case eo:n.depthFunc(n.NEVER);break;case to:n.depthFunc(n.ALWAYS);break;case no:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case io:n.depthFunc(n.EQUAL);break;case so:n.depthFunc(n.GEQUAL);break;case ro:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=pe}},setLocked:function(pe){Z=pe},setClear:function(pe){Ae!==pe&&(Ae=pe,be&&(pe=1-pe),n.clearDepth(pe))},reset:function(){Z=!1,le=null,ye=null,Ae=null,be=!1}}}function s(){let Z=!1,be=null,le=null,ye=null,Ae=null,pe=null,We=null,ze=null,Ct=null;return{setTest:function(vt){Z||(vt?X(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(vt){be!==vt&&!Z&&(n.stencilMask(vt),be=vt)},setFunc:function(vt,An,Rn){(le!==vt||ye!==An||Ae!==Rn)&&(n.stencilFunc(vt,An,Rn),le=vt,ye=An,Ae=Rn)},setOp:function(vt,An,Rn){(pe!==vt||We!==An||ze!==Rn)&&(n.stencilOp(vt,An,Rn),pe=vt,We=An,ze=Rn)},setLocked:function(vt){Z=vt},setClear:function(vt){Ct!==vt&&(n.clearStencil(vt),Ct=vt)},reset:function(){Z=!1,be=null,le=null,ye=null,Ae=null,pe=null,We=null,ze=null,Ct=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,b=[],P=null,_=!1,h=null,M=null,C=null,E=null,R=null,A=null,D=null,y=new at(0,0,0),v=0,T=!1,w=null,g=null,S=null,m=null,x=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=U>=2);let k=null,O={},W=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),V=new mt().fromArray(W),Y=new mt().fromArray(G);function ee(Z,be,le,ye){let Ae=new Uint8Array(4),pe=n.createTexture();n.bindTexture(Z,pe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<le;We++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Ae):n.texImage2D(be+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ae);return pe}let z={};z[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(js),ge(!1),Se(vc),X(n.CULL_FACE),ue(Ot);function X(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function j(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function fe(Z,be){return u[Z]!==be?(n.bindFramebuffer(Z,be),u[Z]=be,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=be),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=be),!0):!1}function se(Z,be){let le=b,ye=!1;if(Z){le=p.get(be),le===void 0&&(le=[],p.set(be,le));let Ae=Z.textures;if(le.length!==Ae.length||le[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,We=Ae.length;pe<We;pe++)le[pe]=n.COLOR_ATTACHMENT0+pe;le.length=Ae.length,ye=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ye=!0);ye&&n.drawBuffers(le)}function $(Z){return P!==Z?(n.useProgram(Z),P=Z,!0):!1}let me={[Qn]:n.FUNC_ADD,[bu]:n.FUNC_SUBTRACT,[wu]:n.FUNC_REVERSE_SUBTRACT};me[Su]=n.MIN,me[Po]=n.MAX;let de={[Eu]:n.ZERO,[ei]:n.ONE,[Tu]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[Lu]:n.SRC_ALPHA_SATURATE,[Iu]:n.DST_COLOR,[Ru]:n.DST_ALPHA,[Au]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Pu]:n.ONE_MINUS_DST_COLOR,[Cu]:n.ONE_MINUS_DST_ALPHA,[Du]:n.CONSTANT_COLOR,[Fu]:n.ONE_MINUS_CONSTANT_COLOR,[Nu]:n.CONSTANT_ALPHA,[Uu]:n.ONE_MINUS_CONSTANT_ALPHA};function ue(Z,be,le,ye,Ae,pe,We,ze,Ct,vt){if(Z===Ot){_===!0&&(j(n.BLEND),_=!1);return}if(_===!1&&(X(n.BLEND),_=!0),Z!==$i){if(Z!==h||vt!==T){if((M!==Qn||R!==Qn)&&(n.blendEquation(n.FUNC_ADD),M=Qn,R=Qn),vt)switch(Z){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFunc(n.ONE,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",Z);break}else switch(Z){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _c:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",Z);break}C=null,E=null,A=null,D=null,y.set(0,0,0),v=0,h=Z,T=vt}return}Ae=Ae||be,pe=pe||le,We=We||ye,(be!==M||Ae!==R)&&(n.blendEquationSeparate(me[be],me[Ae]),M=be,R=Ae),(le!==C||ye!==E||pe!==A||We!==D)&&(n.blendFuncSeparate(de[le],de[ye],de[pe],de[We]),C=le,E=ye,A=pe,D=We),(ze.equals(y)===!1||Ct!==v)&&(n.blendColor(ze.r,ze.g,ze.b,Ct),y.copy(ze),v=Ct),h=Z,T=!1}function ve(Z,be){Z.side===en?j(n.CULL_FACE):X(n.CULL_FACE);let le=Z.side===yn;be&&(le=!le),ge(le),Z.blending===lr&&Z.transparent===!1?ue(Ot):ue(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ye=Z.stencilWrite;o.setTest(ye),ye&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),xe(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(Z){w!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),w=Z)}function Se(Z){Z!==yu?(X(n.CULL_FACE),Z!==g&&(Z===vc?n.cullFace(n.BACK):Z===_u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),g=Z}function Re(Z){Z!==S&&(L&&n.lineWidth(Z),S=Z)}function xe(Z,be,le){Z?(X(n.POLYGON_OFFSET_FILL),(m!==be||x!==le)&&(m=be,x=le,a.getReversed()&&(be=-be),n.polygonOffset(be,le))):j(n.POLYGON_OFFSET_FILL)}function Ye(Z){Z?X(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function qe(Z){Z===void 0&&(Z=n.TEXTURE0+I-1),k!==Z&&(n.activeTexture(Z),k=Z)}function q(Z,be,le){le===void 0&&(k===null?le=n.TEXTURE0+I-1:le=k);let ye=O[le];ye===void 0&&(ye={type:void 0,texture:void 0},O[le]=ye),(ye.type!==Z||ye.texture!==be)&&(k!==le&&(n.activeTexture(le),k=le),n.bindTexture(Z,be||z[Z]),ye.type=Z,ye.texture=be)}function Oe(){let Z=O[k];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function N(){try{n.texSubImage2D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function K(){try{n.texSubImage3D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function _e(){try{n.texStorage2D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function we(){try{n.texStorage3D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function ae(){try{n.texImage2D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function he(){try{n.texImage3D(...arguments)}catch(Z){Ke("WebGLState:",Z)}}function Ee(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function Fe(Z,be){d[Z]!==be&&(n.pixelStorei(Z,be),d[Z]=be)}function Te(Z){V.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),V.copy(Z))}function Me(Z){Y.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),Y.copy(Z))}function ke(Z,be){let le=l.get(be);le===void 0&&(le=new WeakMap,l.set(be,le));let ye=le.get(Z);ye===void 0&&(ye=n.getUniformBlockIndex(be,Z.name),le.set(Z,ye))}function Be(Z,be){let ye=l.get(be).get(Z);c.get(be)!==ye&&(n.uniformBlockBinding(be,ye,Z.__bindingPointIndex),c.set(be,ye))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},k=null,O={},u={},p=new WeakMap,b=[],P=null,_=!1,h=null,M=null,C=null,E=null,R=null,A=null,D=null,y=new at(0,0,0),v=0,T=!1,w=null,g=null,S=null,m=null,x=null,V.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:j,bindFramebuffer:fe,drawBuffers:se,useProgram:$,setBlending:ue,setMaterial:ve,setFlipSided:ge,setCullFace:Se,setLineWidth:Re,setPolygonOffset:xe,setScissorTest:Ye,activeTexture:qe,bindTexture:q,unbindTexture:Oe,compressedTexImage2D:De,compressedTexImage3D:H,texImage2D:ae,texImage3D:he,pixelStorei:Fe,getParameter:Ee,updateUBOMapping:ke,uniformBlockBinding:Be,texStorage2D:_e,texStorage3D:we,texSubImage2D:N,texSubImage3D:K,compressedTexSubImage2D:te,compressedTexSubImage3D:oe,scissor:Te,viewport:Me,reset:Ze}}function qx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,f=new WeakMap,d=new Set,u,p=new WeakMap,b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(H,N){return b?new OffscreenCanvas(H,N):zr("canvas")}function _(H,N,K){let te=1,oe=De(H);if((oe.width>K||oe.height>K)&&(te=K/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let _e=Math.floor(te*oe.width),we=Math.floor(te*oe.height);u===void 0&&(u=P(_e,we));let ae=N?P(_e,we):u;return ae.width=_e,ae.height=we,ae.getContext("2d").drawImage(H,0,0,_e,we),Je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+we+")."),ae}else return"data"in H&&Je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),H;return H}function h(H){return H.generateMipmaps}function M(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(H,N,K,te,oe,_e=!1){if(H!==null){if(n[H]!==void 0)return n[H];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let we;te&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=N;if(N===n.RED&&(K===n.FLOAT&&(ae=n.R32F),K===n.HALF_FLOAT&&(ae=n.R16F),K===n.UNSIGNED_BYTE&&(ae=n.R8),K===n.UNSIGNED_SHORT&&we&&(ae=we.R16_EXT),K===n.SHORT&&we&&(ae=we.R16_SNORM_EXT)),N===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.R8UI),K===n.UNSIGNED_SHORT&&(ae=n.R16UI),K===n.UNSIGNED_INT&&(ae=n.R32UI),K===n.BYTE&&(ae=n.R8I),K===n.SHORT&&(ae=n.R16I),K===n.INT&&(ae=n.R32I)),N===n.RG&&(K===n.FLOAT&&(ae=n.RG32F),K===n.HALF_FLOAT&&(ae=n.RG16F),K===n.UNSIGNED_BYTE&&(ae=n.RG8),K===n.UNSIGNED_SHORT&&we&&(ae=we.RG16_EXT),K===n.SHORT&&we&&(ae=we.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RG8UI),K===n.UNSIGNED_SHORT&&(ae=n.RG16UI),K===n.UNSIGNED_INT&&(ae=n.RG32UI),K===n.BYTE&&(ae=n.RG8I),K===n.SHORT&&(ae=n.RG16I),K===n.INT&&(ae=n.RG32I)),N===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),K===n.UNSIGNED_INT&&(ae=n.RGB32UI),K===n.BYTE&&(ae=n.RGB8I),K===n.SHORT&&(ae=n.RGB16I),K===n.INT&&(ae=n.RGB32I)),N===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),K===n.UNSIGNED_INT&&(ae=n.RGBA32UI),K===n.BYTE&&(ae=n.RGBA8I),K===n.SHORT&&(ae=n.RGBA16I),K===n.INT&&(ae=n.RGBA32I)),N===n.RGB&&(K===n.UNSIGNED_SHORT&&we&&(ae=we.RGB16_EXT),K===n.SHORT&&we&&(ae=we.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),N===n.RGBA){let he=_e?Or:ut.getTransfer(oe);K===n.FLOAT&&(ae=n.RGBA32F),K===n.HALF_FLOAT&&(ae=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ae=he===Et?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&we&&(ae=we.RGBA16_EXT),K===n.SHORT&&we&&(ae=we.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function R(H,N){let K;return H?N===null||N===Un||N===hr?K=n.DEPTH24_STENCIL8:N===Sn?K=n.DEPTH32F_STENCIL8:N===cr&&(K=n.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Un||N===hr?K=n.DEPTH_COMPONENT24:N===Sn?K=n.DEPTH_COMPONENT32F:N===cr&&(K=n.DEPTH_COMPONENT16),K}function A(H,N){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==Qt&&H.minFilter!==At?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function D(H){let N=H.target;N.removeEventListener("dispose",D),v(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function y(H){let N=H.target;N.removeEventListener("dispose",y),w(N)}function v(H){let N=i.get(H);if(N.__webglInit===void 0)return;let K=H.source,te=p.get(K);if(te){let oe=te[N.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&T(H),Object.keys(te).length===0&&p.delete(K)}i.remove(H)}function T(H){let N=i.get(H);n.deleteTexture(N.__webglTexture);let K=H.source,te=p.get(K);delete te[N.__cacheKey],a.memory.textures--}function w(H){let N=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(N.__webglFramebuffer[te]))for(let oe=0;oe<N.__webglFramebuffer[te].length;oe++)n.deleteFramebuffer(N.__webglFramebuffer[te][oe]);else n.deleteFramebuffer(N.__webglFramebuffer[te]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[te])}else{if(Array.isArray(N.__webglFramebuffer))for(let te=0;te<N.__webglFramebuffer.length;te++)n.deleteFramebuffer(N.__webglFramebuffer[te]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let te=0;te<N.__webglColorRenderbuffer.length;te++)N.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[te]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let K=H.textures;for(let te=0,oe=K.length;te<oe;te++){let _e=i.get(K[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(K[te])}i.remove(H)}let g=0;function S(){g=0}function m(){return g}function x(H){g=H}function I(){let H=g;return H>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),g+=1,H}function L(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function U(H,N){let K=i.get(H);if(H.isVideoTexture&&q(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let te=H.image;if(te===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{j(K,H,N);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+N)}function F(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){j(K,H,N);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+N)}function k(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){j(K,H,N);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+N)}function O(H,N){let K=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&K.__version!==H.version){fe(K,H,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+N)}let W={[oo]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[lo]:n.MIRRORED_REPEAT},G={[Qt]:n.NEAREST,[Bu]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[Fo]:n.LINEAR_MIPMAP_NEAREST,[_n]:n.LINEAR_MIPMAP_LINEAR},V={[Gu]:n.NEVER,[Yu]:n.ALWAYS,[Wu]:n.LESS,[xl]:n.LEQUAL,[qu]:n.EQUAL,[vl]:n.GEQUAL,[Xu]:n.GREATER,[$u]:n.NOTEQUAL};function Y(H,N){if(N.type===Sn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===At||N.magFilter===Fo||N.magFilter===jr||N.magFilter===_n||N.minFilter===At||N.minFilter===Fo||N.minFilter===jr||N.minFilter===_n)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,W[N.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,W[N.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,W[N.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,G[N.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,G[N.minFilter]),N.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,V[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===Qt||N.minFilter!==jr&&N.minFilter!==_n||N.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function ee(H,N){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",D));let te=N.source,oe=p.get(te);oe===void 0&&(oe={},p.set(te,oe));let _e=L(N);if(_e!==H.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),oe[_e].usedTimes++;let we=oe[H.__cacheKey];we!==void 0&&(oe[H.__cacheKey].usedTimes--,we.usedTimes===0&&T(N)),H.__cacheKey=_e,H.__webglTexture=oe[_e].texture}return K}function z(H,N,K){return Math.floor(Math.floor(H/K)/N)}function X(H,N,K,te){let _e=H.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,K,te,N.data);else{_e.sort((Fe,Te)=>Fe.start-Te.start);let we=0;for(let Fe=1;Fe<_e.length;Fe++){let Te=_e[we],Me=_e[Fe],ke=Te.start+Te.count,Be=z(Me.start,N.width,4),Ze=z(Te.start,N.width,4);Me.start<=ke+1&&Be===Ze&&z(Me.start+Me.count-1,N.width,4)===Be?Te.count=Math.max(Te.count,Me.start+Me.count-Te.start):(++we,_e[we]=Me)}_e.length=we+1;let ae=t.getParameter(n.UNPACK_ROW_LENGTH),he=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let Fe=0,Te=_e.length;Fe<Te;Fe++){let Me=_e[Fe],ke=Math.floor(Me.start/4),Be=Math.ceil(Me.count/4),Ze=ke%N.width,Z=Math.floor(ke/N.width),be=Be,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Ze,Z,be,le,K,te,N.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function j(H,N,K){let te=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(te=n.TEXTURE_3D);let oe=ee(H,N),_e=N.source;t.bindTexture(te,H.__webglTexture,n.TEXTURE0+K);let we=i.get(_e);if(_e.version!==we.__version||oe===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let le=ut.getPrimaries(ut.workingColorSpace),ye=N.colorSpace===pi?null:ut.getPrimaries(N.colorSpace),Ae=N.colorSpace===pi||le===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let he=_(N.image,!1,s.maxTextureSize);he=Oe(N,he);let Ee=r.convert(N.format,N.colorSpace),Fe=r.convert(N.type),Te=E(N.internalFormat,Ee,Fe,N.normalized,N.colorSpace,N.isVideoTexture);Y(te,N);let Me,ke=N.mipmaps,Be=N.isVideoTexture!==!0,Ze=we.__version===void 0||oe===!0,Z=_e.dataReady,be=A(N,he);if(N.isDepthTexture)Te=R(N.format===Zi,N.type),Ze&&(Be?t.texStorage2D(n.TEXTURE_2D,1,Te,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Te,he.width,he.height,0,Ee,Fe,null));else if(N.isDataTexture)if(ke.length>0){Be&&Ze&&t.texStorage2D(n.TEXTURE_2D,be,Te,ke[0].width,ke[0].height);for(let le=0,ye=ke.length;le<ye;le++)Me=ke[le],Be?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,Ee,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,le,Te,Me.width,Me.height,0,Ee,Fe,Me.data);N.generateMipmaps=!1}else Be?(Ze&&t.texStorage2D(n.TEXTURE_2D,be,Te,he.width,he.height),Z&&X(N,he,Ee,Fe)):t.texImage2D(n.TEXTURE_2D,0,Te,he.width,he.height,0,Ee,Fe,he.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){Be&&Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Te,ke[0].width,ke[0].height,he.depth);for(let le=0,ye=ke.length;le<ye;le++)if(Me=ke[le],N.format!==qt)if(Ee!==null)if(Be){if(Z)if(N.layerUpdates.size>0){let Ae=$c(Me.width,Me.height,N.format,N.type);for(let pe of N.layerUpdates){let We=Me.data.subarray(pe*Ae/Me.data.BYTES_PER_ELEMENT,(pe+1)*Ae/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,pe,Me.width,Me.height,1,Ee,We)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,he.depth,Ee,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Te,Me.width,Me.height,he.depth,0,Me.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Me.width,Me.height,he.depth,Ee,Fe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Te,Me.width,Me.height,he.depth,0,Ee,Fe,Me.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{Be&&Ze&&t.texStorage2D(n.TEXTURE_2D,be,Te,ke[0].width,ke[0].height);for(let le=0,ye=ke.length;le<ye;le++)Me=ke[le],N.format!==qt?Ee!==null?Be?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,Ee,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Te,Me.width,Me.height,0,Me.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me.width,Me.height,Ee,Fe,Me.data):t.texImage2D(n.TEXTURE_2D,le,Te,Me.width,Me.height,0,Ee,Fe,Me.data)}else if(N.isDataArrayTexture)if(Be){if(Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,be,Te,he.width,he.height,he.depth),Z)if(N.layerUpdates.size>0){let le=$c(he.width,he.height,N.format,N.type);for(let ye of N.layerUpdates){let Ae=he.data.subarray(ye*le/he.data.BYTES_PER_ELEMENT,(ye+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,he.width,he.height,1,Ee,Fe,Ae)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,Fe,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,he.width,he.height,he.depth,0,Ee,Fe,he.data);else if(N.isData3DTexture)Be?(Ze&&t.texStorage3D(n.TEXTURE_3D,be,Te,he.width,he.height,he.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,Fe,he.data)):t.texImage3D(n.TEXTURE_3D,0,Te,he.width,he.height,he.depth,0,Ee,Fe,he.data);else if(N.isFramebufferTexture){if(Ze)if(Be)t.texStorage2D(n.TEXTURE_2D,be,Te,he.width,he.height);else{let le=he.width,ye=he.height;for(let Ae=0;Ae<be;Ae++)t.texImage2D(n.TEXTURE_2D,Ae,Te,le,ye,0,Ee,Fe,null),le>>=1,ye>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),he.parentNode!==le){le.appendChild(he),d.add(N),le.onpaint=ye=>{let Ae=ye.changedElements;for(let pe of d)Ae.includes(pe.image)&&(pe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,he);else{let Ae=n.RGBA,pe=n.RGBA,We=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ae,pe,We,he)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Be&&Ze){let le=De(ke[0]);t.texStorage2D(n.TEXTURE_2D,be,Te,le.width,le.height)}for(let le=0,ye=ke.length;le<ye;le++)Me=ke[le],Be?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee,Fe,Me):t.texImage2D(n.TEXTURE_2D,le,Te,Ee,Fe,Me);N.generateMipmaps=!1}else if(Be){if(Ze){let le=De(he);t.texStorage2D(n.TEXTURE_2D,be,Te,le.width,le.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Fe,he)}else t.texImage2D(n.TEXTURE_2D,0,Te,Ee,Fe,he);h(N)&&M(te),we.__version=_e.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function fe(H,N,K){if(N.image.length!==6)return;let te=ee(H,N),oe=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+K);let _e=i.get(oe);if(oe.version!==_e.__version||te===!0){t.activeTexture(n.TEXTURE0+K);let we=ut.getPrimaries(ut.workingColorSpace),ae=N.colorSpace===pi?null:ut.getPrimaries(N.colorSpace),he=N.colorSpace===pi||we===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Ee=N.isCompressedTexture||N.image[0].isCompressedTexture,Fe=N.image[0]&&N.image[0].isDataTexture,Te=[];for(let pe=0;pe<6;pe++)!Ee&&!Fe?Te[pe]=_(N.image[pe],!0,s.maxCubemapSize):Te[pe]=Fe?N.image[pe].image:N.image[pe],Te[pe]=Oe(N,Te[pe]);let Me=Te[0],ke=r.convert(N.format,N.colorSpace),Be=r.convert(N.type),Ze=E(N.internalFormat,ke,Be,N.normalized,N.colorSpace),Z=N.isVideoTexture!==!0,be=_e.__version===void 0||te===!0,le=oe.dataReady,ye=A(N,Me);Y(n.TEXTURE_CUBE_MAP,N);let Ae;if(Ee){Z&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ze,Me.width,Me.height);for(let pe=0;pe<6;pe++){Ae=Te[pe].mipmaps;for(let We=0;We<Ae.length;We++){let ze=Ae[We];N.format!==qt?ke!==null?Z?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,ze.width,ze.height,ke,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,Ze,ze.width,ze.height,0,ze.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,0,0,ze.width,ze.height,ke,Be,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We,Ze,ze.width,ze.height,0,ke,Be,ze.data)}}}else{if(Ae=N.mipmaps,Z&&be){Ae.length>0&&ye++;let pe=De(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Ze,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Fe){Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Te[pe].width,Te[pe].height,ke,Be,Te[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ze,Te[pe].width,Te[pe].height,0,ke,Be,Te[pe].data);for(let We=0;We<Ae.length;We++){let Ct=Ae[We].image[pe].image;Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,Ct.width,Ct.height,ke,Be,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,Ze,Ct.width,Ct.height,0,ke,Be,Ct.data)}}else{Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ke,Be,Te[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,Ze,ke,Be,Te[pe]);for(let We=0;We<Ae.length;We++){let ze=Ae[We];Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,0,0,ke,Be,ze.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We+1,Ze,ke,Be,ze.image[pe])}}}h(N)&&M(n.TEXTURE_CUBE_MAP),_e.__version=oe.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function se(H,N,K,te,oe,_e){let we=r.convert(K.format,K.colorSpace),ae=r.convert(K.type),he=E(K.internalFormat,we,ae,K.normalized,K.colorSpace),Ee=i.get(N),Fe=i.get(K);if(Fe.__renderTarget=N,!Ee.__hasExternalTextures){let Te=Math.max(1,N.width>>_e),Me=Math.max(1,N.height>>_e);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,he,Te,Me,N.depth,0,we,ae,null):t.texImage2D(oe,_e,he,Te,Me,0,we,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),qe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,oe,Fe.__webglTexture,0,Ye(N)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,oe,Fe.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $(H,N,K){if(n.bindRenderbuffer(n.RENDERBUFFER,H),N.depthBuffer){let te=N.depthTexture,oe=te&&te.isDepthTexture?te.type:null,_e=R(N.stencilBuffer,oe),we=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;qe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(N),_e,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(N),_e,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,_e,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,H)}else{let te=N.textures;for(let oe=0;oe<te.length;oe++){let _e=te[oe],we=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),he=E(_e.internalFormat,we,ae,_e.normalized,_e.colorSpace);qe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye(N),he,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye(N),he,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,he,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(H,N,K){let te=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=i.get(N.depthTexture);if(oe.__renderTarget=N,(!oe.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),te){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,N.depthTexture.addEventListener("dispose",D)),oe.__webglTexture===void 0){oe.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Y(n.TEXTURE_CUBE_MAP,N.depthTexture);let Ee=r.convert(N.depthTexture.format),Fe=r.convert(N.depthTexture.type),Te;N.depthTexture.format===li?Te=n.DEPTH_COMPONENT24:N.depthTexture.format===Zi&&(Te=n.DEPTH24_STENCIL8);for(let Me=0;Me<6;Me++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Te,N.width,N.height,0,Ee,Fe,null)}}else U(N.depthTexture,0);let _e=oe.__webglTexture,we=Ye(N),ae=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,he=N.depthTexture.format===Zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===li)qe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,_e,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,_e,0);else if(N.depthTexture.format===Zi)qe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ae,_e,0,we):n.framebufferTexture2D(n.FRAMEBUFFER,he,ae,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(H){let N=i.get(H),K=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),te){let oe=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),N.__depthDisposeCallback=oe}N.__boundDepthTexture=te}if(H.depthTexture&&!N.__autoAllocateDepthBuffer)if(K)for(let te=0;te<6;te++)me(N.__webglFramebuffer[te],H,te);else{let te=H.texture.mipmaps;te&&te.length>0?me(N.__webglFramebuffer[0],H,0):me(N.__webglFramebuffer,H,0)}else if(K){N.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[te]),N.__webglDepthbuffer[te]===void 0)N.__webglDepthbuffer[te]=n.createRenderbuffer(),$(N.__webglDepthbuffer[te],H,!1);else{let oe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,_e)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),$(N.__webglDepthbuffer,H,!1);else{let oe=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(H,N,K){let te=i.get(H);N!==void 0&&se(te.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&de(H)}function ve(H){let N=H.texture,K=i.get(H),te=i.get(N);H.addEventListener("dispose",y);let oe=H.textures,_e=H.isWebGLCubeRenderTarget===!0,we=oe.length>1;if(we||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=N.version,a.memory.textures++),_e){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let he=0;he<N.mipmaps.length;he++)K.__webglFramebuffer[ae][he]=n.createFramebuffer()}else K.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<N.mipmaps.length;ae++)K.__webglFramebuffer[ae]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(we)for(let ae=0,he=oe.length;ae<he;ae++){let Ee=i.get(oe[ae]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&qe(H)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<oe.length;ae++){let he=oe[ae];K.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Ee=r.convert(he.format,he.colorSpace),Fe=r.convert(he.type),Te=E(he.internalFormat,Ee,Fe,he.normalized,he.colorSpace,H.isXRRenderTarget===!0),Me=Ye(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,Te,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),$(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Y(n.TEXTURE_CUBE_MAP,N);for(let ae=0;ae<6;ae++)if(N.mipmaps&&N.mipmaps.length>0)for(let he=0;he<N.mipmaps.length;he++)se(K.__webglFramebuffer[ae][he],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,he);else se(K.__webglFramebuffer[ae],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);h(N)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ae=0,he=oe.length;ae<he;ae++){let Ee=oe[ae],Fe=i.get(Ee),Te=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Te=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,Fe.__webglTexture),Y(Te,Ee),se(K.__webglFramebuffer,H,Ee,n.COLOR_ATTACHMENT0+ae,Te,0),h(Ee)&&M(Te)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ae=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,te.__webglTexture),Y(ae,N),N.mipmaps&&N.mipmaps.length>0)for(let he=0;he<N.mipmaps.length;he++)se(K.__webglFramebuffer[he],H,N,n.COLOR_ATTACHMENT0,ae,he);else se(K.__webglFramebuffer,H,N,n.COLOR_ATTACHMENT0,ae,0);h(N)&&M(ae),t.unbindTexture()}H.depthBuffer&&de(H)}function ge(H){let N=H.textures;for(let K=0,te=N.length;K<te;K++){let oe=N[K];if(h(oe)){let _e=C(H),we=i.get(oe).__webglTexture;t.bindTexture(_e,we),M(_e),t.unbindTexture()}}}let Se=[],Re=[];function xe(H){if(H.samples>0){if(qe(H)===!1){let N=H.textures,K=H.width,te=H.height,oe=n.COLOR_BUFFER_BIT,_e=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(H),ae=N.length>1;if(ae)for(let Ee=0;Ee<N.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer);let he=H.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ee=0;Ee<N.length;Ee++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let Fe=i.get(N[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,K,te,0,0,K,te,oe,n.NEAREST),c===!0&&(Se.length=0,Re.length=0,Se.push(n.COLOR_ATTACHMENT0+Ee),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Se.push(_e),Re.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Re)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Ee=0;Ee<N.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,we.__webglColorRenderbuffer[Ee]);let Fe=i.get(N[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let N=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function Ye(H){return Math.min(s.maxSamples,H.samples)}function qe(H){let N=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function q(H){let N=a.render.frame;f.get(H)!==N&&(f.set(H,N),H.update())}function Oe(H,N){let K=H.colorSpace,te=H.format,oe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==kr&&K!==pi&&(ut.getTransfer(K)===Et?(te!==qt||oe!==Nn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",K)),N}function De(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.getTextureUnits=m,this.setTextureUnits=x,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=se,this.useMultisampledRTT=qe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Xx(n,e){function t(i,s=pi){let r,a=ut.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===Fc)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===No)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Tt)return n.HALF_FLOAT;if(i===kc)return n.ALPHA;if(i===Oc)return n.RGB;if(i===qt)return n.RGBA;if(i===li)return n.DEPTH_COMPONENT;if(i===Zi)return n.DEPTH_STENCIL;if(i===Qr)return n.RED;if(i===Oo)return n.RED_INTEGER;if(i===di)return n.RG;if(i===Bo)return n.RG_INTEGER;if(i===zo)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ho||i===Vo||i===Go||i===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qo||i===Xo||i===$o||i===Yo||i===Zo||i===sa||i===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qo||i===Xo)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$o)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yo)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===jo||i===Qo||i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===fl||i===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===ra||i===gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===hr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yx=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:$x,fragmentShader:Yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Gt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends ci{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,b=null,P=typeof XRWebGLBinding<"u",_=new fh,h={},M=t.getContextAttributes(),C=null,E=null,R=[],A=[],D=new $e,y=null,v=null,T=new sn;T.viewport=new mt;let w=new sn;w.viewport=new mt;let g=[T,w],S=new Co,m=null,x=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=R[z];return X===void 0&&(X=new nr,R[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=R[z];return X===void 0&&(X=new nr,R[z]=X),X.getGripSpace()},this.getHand=function(z){let X=R[z];return X===void 0&&(X=new nr,R[z]=X),X.getHandSpace()};function I(z){let X=A.indexOf(z.inputSource);if(X===-1)return;let j=R[X];j!==void 0&&(j.update(z.inputSource,z.frame,l||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let z=0;z<R.length;z++){let X=A[z];X!==null&&(A[z]=null,R[z].disconnect(X))}m=null,x=null,_.reset();for(let z in h)delete h[z];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,E=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(D.width,D.height,!1),v!==null){let z=v.camera;z.fov=v.fov,z.zoom=v.zoom,z.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return b},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(D),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,fe=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=M.stencil?Zi:li,fe=M.stencil?hr:Un);let $={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Pt(u.textureWidth,u.textureHeight,{format:qt,type:Nn,depthTexture:new ui(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Pt(p.framebufferWidth,p.framebufferHeight,{format:qt,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function U(z){for(let X=0;X<z.removed.length;X++){let j=z.removed[X],fe=A.indexOf(j);fe>=0&&(A[fe]=null,R[fe].disconnect(j))}for(let X=0;X<z.added.length;X++){let j=z.added[X],fe=A.indexOf(j);if(fe===-1){for(let $=0;$<R.length;$++)if($>=A.length){A.push(j),fe=$;break}else if(A[$]===null){A[$]=j,fe=$;break}if(fe===-1)break}let se=R[fe];se&&se.connect(j)}}let F=new Q,k=new Q;function O(z,X,j){F.setFromMatrixPosition(X.matrixWorld),k.setFromMatrixPosition(j.matrixWorld);let fe=F.distanceTo(k),se=X.projectionMatrix.elements,$=j.projectionMatrix.elements,me=se[14]/(se[10]-1),de=se[14]/(se[10]+1),ue=(se[9]+1)/se[5],ve=(se[9]-1)/se[5],ge=(se[8]-1)/se[0],Se=($[8]+1)/$[0],Re=me*ge,xe=me*Se,Ye=fe/(-ge+Se),qe=Ye*-ge;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(qe),z.translateZ(Ye),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),se[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let q=me+Ye,Oe=de+Ye,De=Re-qe,H=xe+(fe-qe),N=ue*de/Oe*q,K=ve*de/Oe*q;z.projectionMatrix.makePerspective(De,H,N,K,q,Oe),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,j=z.far;_.texture!==null&&(_.depthNear>0&&(X=_.depthNear),_.depthFar>0&&(j=_.depthFar)),S.near=w.near=T.near=X,S.far=w.far=T.far=j,(m!==S.near||x!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),m=S.near,x=S.far),S.layers.mask=z.layers.mask|6,T.layers.mask=S.layers.mask&-5,w.layers.mask=S.layers.mask&-3;let fe=z.parent,se=S.cameras;W(S,fe);for(let $=0;$<se.length;$++)W(se[$],fe);se.length===2?O(S,T,w):S.projectionMatrix.copy(T.projectionMatrix),v===null&&z.isPerspectiveCamera&&(v={camera:z,fov:z.fov,zoom:z.zoom}),G(z,S,fe)};function G(z,X,j){j===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=er*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)},this.getCameraTexture=function(z){return h[z]};let V=null;function Y(z,X){if(f=X.getViewerPose(l||a),b=X,f!==null){let j=f.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let fe=!1;j.length!==S.cameras.length&&(S.cameras.length=0,fe=!0);for(let de=0;de<j.length;de++){let ue=j[de],ve=null;if(p!==null)ve=p.getViewport(ue);else{let Se=d.getViewSubImage(u,ue);ve=Se.viewport,de===0&&(e.setRenderTargetTextures(E,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(E))}let ge=g[de];ge===void 0&&(ge=new sn,ge.layers.enable(de),ge.viewport=new mt,g[de]=ge),ge.matrix.fromArray(ue.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ue.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(ve.x,ve.y,ve.width,ve.height),de===0&&(S.matrix.copy(ge.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),fe===!0&&S.cameras.push(ge)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=i.getBinding();let de=d.getDepthInformation(j[0]);de&&de.isValid&&de.texture&&_.init(de,s.renderState)}if(se&&se.includes("camera-access")&&P){e.state.unbindTexture(),d=i.getBinding();for(let de=0;de<j.length;de++){let ue=j[de].camera;if(ue){let ve=h[ue];ve||(ve=new Yr,h[ue]=ve);let ge=d.getCameraImage(ue);ve.sourceTexture=ge}}}}for(let j=0;j<R.length;j++){let fe=A[j],se=R[j];fe!==null&&se!==void 0&&se.update(fe,X,l||a)}V&&V(z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),b=null}let ee=new Tf;ee.setAnimationLoop(Y),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},Zx=new zt,Lf=new je;Lf.set(-1,0,0,0,1,0,0,0,1);function Jx(n,e){function t(_,h){_.matrixAutoUpdate===!0&&_.updateMatrix(),h.value.copy(_.matrix)}function i(_,h){h.color.getRGB(_.fogColor.value,Wc(n)),h.isFog?(_.fogNear.value=h.near,_.fogFar.value=h.far):h.isFogExp2&&(_.fogDensity.value=h.density)}function s(_,h,M,C,E){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(_,h):h.isMeshLambertMaterial?(r(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(_,h),d(_,h)):h.isMeshPhongMaterial?(r(_,h),f(_,h),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(_,h),u(_,h),h.isMeshPhysicalMaterial&&p(_,h,E)):h.isMeshMatcapMaterial?(r(_,h),b(_,h)):h.isMeshDepthMaterial?r(_,h):h.isMeshDistanceMaterial?(r(_,h),P(_,h)):h.isMeshNormalMaterial?r(_,h):h.isLineBasicMaterial?(a(_,h),h.isLineDashedMaterial&&o(_,h)):h.isPointsMaterial?c(_,h,M,C):h.isSpriteMaterial?l(_,h):h.isShadowMaterial?(_.color.value.copy(h.color),_.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(_,h){_.opacity.value=h.opacity,h.color&&_.diffuse.value.copy(h.color),h.emissive&&_.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.bumpMap&&(_.bumpMap.value=h.bumpMap,t(h.bumpMap,_.bumpMapTransform),_.bumpScale.value=h.bumpScale,h.side===yn&&(_.bumpScale.value*=-1)),h.normalMap&&(_.normalMap.value=h.normalMap,t(h.normalMap,_.normalMapTransform),_.normalScale.value.copy(h.normalScale),h.side===yn&&_.normalScale.value.negate()),h.displacementMap&&(_.displacementMap.value=h.displacementMap,t(h.displacementMap,_.displacementMapTransform),_.displacementScale.value=h.displacementScale,_.displacementBias.value=h.displacementBias),h.emissiveMap&&(_.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,_.emissiveMapTransform)),h.specularMap&&(_.specularMap.value=h.specularMap,t(h.specularMap,_.specularMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest);let M=e.get(h),C=M.envMap,E=M.envMapRotation;C&&(_.envMap.value=C,_.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Lf),_.reflectivity.value=h.reflectivity,_.ior.value=h.ior,_.refractionRatio.value=h.refractionRatio),h.lightMap&&(_.lightMap.value=h.lightMap,_.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,_.lightMapTransform)),h.aoMap&&(_.aoMap.value=h.aoMap,_.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,_.aoMapTransform))}function a(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform))}function o(_,h){_.dashSize.value=h.dashSize,_.totalSize.value=h.dashSize+h.gapSize,_.scale.value=h.scale}function c(_,h,M,C){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.size.value=h.size*M,_.scale.value=C*.5,h.map&&(_.map.value=h.map,t(h.map,_.uvTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function l(_,h){_.diffuse.value.copy(h.color),_.opacity.value=h.opacity,_.rotation.value=h.rotation,h.map&&(_.map.value=h.map,t(h.map,_.mapTransform)),h.alphaMap&&(_.alphaMap.value=h.alphaMap,t(h.alphaMap,_.alphaMapTransform)),h.alphaTest>0&&(_.alphaTest.value=h.alphaTest)}function f(_,h){_.specular.value.copy(h.specular),_.shininess.value=Math.max(h.shininess,1e-4)}function d(_,h){h.gradientMap&&(_.gradientMap.value=h.gradientMap)}function u(_,h){_.metalness.value=h.metalness,h.metalnessMap&&(_.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,_.metalnessMapTransform)),_.roughness.value=h.roughness,h.roughnessMap&&(_.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,_.roughnessMapTransform)),h.envMap&&(_.envMapIntensity.value=h.envMapIntensity)}function p(_,h,M){_.ior.value=h.ior,h.sheen>0&&(_.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),_.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(_.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,_.sheenColorMapTransform)),h.sheenRoughnessMap&&(_.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,_.sheenRoughnessMapTransform))),h.clearcoat>0&&(_.clearcoat.value=h.clearcoat,_.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(_.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,_.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(_.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yn&&_.clearcoatNormalScale.value.negate())),h.dispersion>0&&(_.dispersion.value=h.dispersion),h.retroreflectivity>0&&(_.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(_.iridescence.value=h.iridescence,_.iridescenceIOR.value=h.iridescenceIOR,_.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(_.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,_.iridescenceMapTransform)),h.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),h.transmission>0&&(_.transmission.value=h.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(_.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,_.transmissionMapTransform)),_.thickness.value=h.thickness,h.thicknessMap&&(_.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=h.attenuationDistance,_.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(_.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(_.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=h.specularIntensity,_.specularColor.value.copy(h.specularColor),h.specularColorMap&&(_.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,_.specularColorMapTransform)),h.specularIntensityMap&&(_.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,_.specularIntensityMapTransform))}function b(_,h){h.matcap&&(_.matcap.value=h.matcap)}function P(_,h){let M=e.get(h).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,R){let A=R.program;i.uniformBlockBinding(E,A)}function l(E,R){let A=s[E.id];A===void 0&&(_(E),A=f(E),s[E.id]=A,E.addEventListener("dispose",M));let D=R.program;i.updateUBOMapping(E,D);let y=e.render.frame;r[E.id]!==y&&(u(E),r[E.id]=y)}function f(E){let R=d();E.__bindingPointIndex=R;let A=n.createBuffer(),D=E.__size,y=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,D,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,A),A}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let R=s[E.id],A=E.uniforms,D=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let y=0,v=A.length;y<v;y++){let T=A[y];if(Array.isArray(T))for(let w=0,g=T.length;w<g;w++)p(T[w],y,w,D);else p(T,y,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,R,A,D){if(P(E,R,A,D)===!0){let y=E.__offset,v=E.value;if(Array.isArray(v)){let T=0;for(let w=0;w<v.length;w++){let g=v[w],S=h(g);b(g,E.__data,T),typeof g!="number"&&typeof g!="boolean"&&!g.isMatrix3&&!ArrayBuffer.isView(g)&&(T+=S.storage/Float32Array.BYTES_PER_ELEMENT)}}else b(v,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,E.__data)}}function b(E,R,A){typeof E=="number"||typeof E=="boolean"?R[0]=E:E.isMatrix3?(R[0]=E.elements[0],R[1]=E.elements[1],R[2]=E.elements[2],R[3]=0,R[4]=E.elements[3],R[5]=E.elements[4],R[6]=E.elements[5],R[7]=0,R[8]=E.elements[6],R[9]=E.elements[7],R[10]=E.elements[8],R[11]=0):ArrayBuffer.isView(E)?R.set(new E.constructor(E.buffer,E.byteOffset,R.length)):E.toArray(R,A)}function P(E,R,A,D){let y=E.value,v=R+"_"+A;if(D[v]===void 0)return typeof y=="number"||typeof y=="boolean"?D[v]=y:ArrayBuffer.isView(y)?D[v]=y.slice():D[v]=y.clone(),!0;{let T=D[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return D[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function _(E){let R=E.uniforms,A=0,D=16;for(let v=0,T=R.length;v<T;v++){let w=Array.isArray(R[v])?R[v]:[R[v]];for(let g=0,S=w.length;g<S;g++){let m=w[g],x=Array.isArray(m.value)?m.value:[m.value];for(let I=0,L=x.length;I<L;I++){let U=x[I],F=h(U),k=A%D,O=k%F.boundary,W=k+O;A+=O,W!==0&&D-W<F.storage&&(A+=D-W),m.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=A,A+=F.storage}}}let y=A%D;return y>0&&(A+=D-y),E.__size=A,E.__cache={},this}function h(E){let R={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(R.boundary=4,R.storage=4):E.isVector2?(R.boundary=8,R.storage=8):E.isVector3||E.isColor?(R.boundary=16,R.storage=12):E.isVector4?(R.boundary=16,R.storage=16):E.isMatrix3?(R.boundary=48,R.storage=48):E.isMatrix4?(R.boundary=64,R.storage=64):E.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(R.boundary=16,R.storage=E.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",E),R}function M(E){let R=E.target;R.removeEventListener("dispose",M);let A=a.indexOf(R.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function C(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Qx(){return mi===null&&(mi=new wn(jx,16,16,di,Tt),mi.name="DFG_LUT",mi.minFilter=At,mi.magFilter=At,mi.wrapS=oi,mi.wrapT=oi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Ji=class{constructor(e={}){let{canvas:t=Ju(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Nn}=e;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=a;let P=p,_=new Set([zo,Bo,Oo]),h=new Set([Nn,Un,cr,hr,Uo,ko]),M=new Uint32Array(4),C=new Int32Array(4),E=new Q,R=null,A=null,D=[],y=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,g=null,S=null,m=null,x=null;this._outputColorSpace=Pn;let I=0,L=0,U=null,F=-1,k=null,O=new mt,W=new mt,G=null,V=new at(0),Y=0,ee=t.width,z=t.height,X=1,j=null,fe=null,se=new mt(0,0,ee,z),$=new mt(0,0,ee,z),me=!1,de=new Xr,ue=!1,ve=!1,ge=new zt,Se=new Q,Re=new mt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function qe(){return U===null?X:1}let q=i;function Oe(B,J){return t.getContext(B,J)}let De,H,N,K,te,oe,_e,we,ae,he,Ee,Fe,Te,Me,ke,Be,Ze,Z,be,le,ye,Ae,pe;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",An,!1),q===null){let J="webgl2";if(q=Oe(J,B),q===null)throw Oe(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(B){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Ke("WebGLRenderer: "+B.message),B}function We(){De=new a1(q),De.init(),ye=new Xx(q,De),H=new Jg(q,De,e,ye),N=new Wx(q,De),H.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),S=q.createFramebuffer(),m=q.createFramebuffer(),x=q.createFramebuffer(),K=new c1(q),te=new Ix,oe=new qx(q,De,N,te,H,ye,K),_e=new r1(T),we=new u0(q),Ae=new Yg(q,we),ae=new o1(q,we,K,Ae),he=new u1(q,ae,we,Ae,K),Z=new h1(q,H,oe),ke=new Kg(te),Ee=new Cx(T,_e,De,H,Ae,ke),Fe=new Jx(T,te),Te=new Lx,Me=new Ox(De),Ze=new $g(T,_e,N,he,b,c),Be=new Gx(T,he,H),pe=new Kx(q,K,H,N),be=new Zg(q,De,K),le=new l1(q,De,K),K.programs=Ee.programs,T.capabilities=H,T.extensions=De,T.properties=te,T.renderLists=Te,T.shadowMap=Be,T.state=N,T.info=K}P!==Nn&&(v=new d1(P,t.width,t.height,o,s,r));let ze=new dh(T,q);this.xr=ze,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let B=De.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=De.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(B){B!==void 0&&(X=B,this.setSize(ee,z,!1))},this.getSize=function(B){return B.set(ee,z)},this.setSize=function(B,J,re=!0){if(ze.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=B,z=J,t.width=Math.floor(B*X),t.height=Math.floor(J*X),re===!0&&(t.style.width=B+"px",t.style.height=J+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(ee*X,z*X).floor()},this.setDrawingBufferSize=function(B,J,re){ee=B,z=J,X=re,t.width=Math.floor(B*re),t.height=Math.floor(J*re),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(P===Nn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(O)},this.getViewport=function(B){return B.copy(se)},this.setViewport=function(B,J,re,ne){B.isVector4?se.set(B.x,B.y,B.z,B.w):se.set(B,J,re,ne),N.viewport(O.copy(se).multiplyScalar(X).round())},this.getScissor=function(B){return B.copy($)},this.setScissor=function(B,J,re,ne){B.isVector4?$.set(B.x,B.y,B.z,B.w):$.set(B,J,re,ne),N.scissor(W.copy($).multiplyScalar(X).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(B){N.setScissorTest(me=B)},this.setOpaqueSort=function(B){j=B},this.setTransparentSort=function(B){fe=B},this.getClearColor=function(B){return B.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,re=!0){let ne=0;if(B){let ie=!1;if(U!==null){let Pe=U.texture.format;ie=_.has(Pe)}if(ie){let Pe=U.texture.type,Ue=h.has(Pe),Ie=Ze.getClearColor(),Ve=Ze.getClearAlpha(),Xe=Ie.r,nt=Ie.g,ot=Ie.b;Ue?(M[0]=Xe,M[1]=nt,M[2]=ot,M[3]=Ve,q.clearBufferuiv(q.COLOR,0,M)):(C[0]=Xe,C[1]=nt,C[2]=ot,C[3]=Ve,q.clearBufferiv(q.COLOR,0,C))}else ne|=q.COLOR_BUFFER_BIT}J&&(ne|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&q.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),g=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",An,!1),Ze.dispose(),Te.dispose(),Me.dispose(),te.dispose(),_e.dispose(),he.dispose(),Ae.dispose(),pe.dispose(),Ee.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Rr),ze.removeEventListener("sessionend",Cr),Le.stop()};function Ct(B){B.preventDefault(),Hc("WebGLRenderer: Context Lost."),w=!0}function vt(){Hc("WebGLRenderer: Context Restored."),w=!1;let B=K.autoReset,J=Be.enabled,re=Be.autoUpdate,ne=Be.needsUpdate,ie=Be.type;We(),K.autoReset=B,Be.enabled=J,Be.autoUpdate=re,Be.needsUpdate=ne,Be.type=ie}function An(B){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Rn(B){let J=B.target;J.removeEventListener("dispose",Rn),Ia(J)}function Ia(B){Pa(B),te.remove(B)}function Pa(B){let J=te.get(B).programs;J!==void 0&&(J.forEach(function(re){Ee.releaseProgram(re)}),B.isShaderMaterial&&Ee.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,re,ne,ie,Pe){J===null&&(J=xe);let Ue=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ie=cn(B,J,re,ne,ie);N.setMaterial(ne,Ue);let Ve=re.index,Xe=1;if(ne.wireframe===!0){if(Ve=ae.getWireframeAttribute(re),Ve===void 0)return;Xe=2}let nt=re.drawRange,ot=re.attributes.position,Ge=nt.start*Xe,St=(nt.start+nt.count)*Xe;Pe!==null&&(Ge=Math.max(Ge,Pe.start*Xe),St=Math.min(St,(Pe.start+Pe.count)*Xe)),Ve!==null?(Ge=Math.max(Ge,0),St=Math.min(St,Ve.count)):ot!=null&&(Ge=Math.max(Ge,0),St=Math.min(St,ot.count));let Xt=St-Ge;if(Xt<0||Xt===1/0)return;Ae.setup(ie,ne,Ie,re,Ve);let Ut,Lt=be;if(Ve!==null&&(Ut=we.get(Ve),Lt=le,Lt.setIndex(Ut)),ie.isMesh)ne.wireframe===!0?(N.setLineWidth(ne.wireframeLinewidth*qe()),Lt.setMode(q.LINES)):Lt.setMode(q.TRIANGLES);else if(ie.isLine){let hn=ne.linewidth;hn===void 0&&(hn=1),N.setLineWidth(hn*qe()),ie.isLineSegments?Lt.setMode(q.LINES):ie.isLineLoop?Lt.setMode(q.LINE_LOOP):Lt.setMode(q.LINE_STRIP)}else ie.isPoints?Lt.setMode(q.POINTS):ie.isSprite&&Lt.setMode(q.TRIANGLES);if(ie.isBatchedMesh)if(De.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let hn=ie._multiDrawStarts,Ne=ie._multiDrawCounts,xn=ie._multiDrawCount,pt=Ve?we.get(Ve).bytesPerElement:1,On=te.get(ne).currentProgram.getUniforms();for(let ri=0;ri<xn;ri++)On.setValue(q,"_gl_DrawID",ri),Lt.render(hn[ri]/pt,Ne[ri])}else if(ie.isInstancedMesh)Lt.renderInstances(Ge,Xt,ie.count);else if(re.isInstancedBufferGeometry){let hn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ne=Math.min(re.instanceCount,hn);Lt.renderInstances(Ge,Xt,Ne)}else Lt.render(Ge,Xt)};function Ar(B,J,re,ne){g!==null&&B.isNodeMaterial&&g.setObject(ne,B),ue===!0&&ke.setState(B,re,!1),B.transparent===!0&&B.side===en&&B.forceSinglePass===!1?(B.side=yn,B.needsUpdate=!0,Nt(B,J,ne),B.side=Xi,B.needsUpdate=!0,Nt(B,J,ne),B.side=en):Nt(B,J,ne)}this.compile=function(B,J,re=null){re===null&&(re=B),g!==null&&g.renderStart(B,J,re),A=Me.get(re),A.init(J),y.push(A),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),B!==re&&B.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),A.setupLights(),g!==null&&g.updateLights(A.state.lightsArray),ve=this.localClippingEnabled,ue=ke.init(this.clippingPlanes,ve),ue===!0&&ke.setGlobalState(this.clippingPlanes,J),g!==null&&Be.render(A.state.shadowsArray,re,J);let ne=new Set;return B.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Ue=0;Ue<Pe.length;Ue++){let Ie=Pe[Ue];Ar(Ie,re,J,ie),ne.add(Ie)}else Ar(Pe,re,J,ie),ne.add(Pe)}),A=y.pop(),g!==null&&g.renderEnd(),ne},this.compileAsync=function(B,J,re=null){let ne=this.compile(B,J,re);return new Promise(ie=>{function Pe(){if(ne.forEach(function(Ue){let Ve=te.get(Ue).currentProgram;(Ve===void 0||Ve.isReady())&&ne.delete(Ue)}),ne.size===0){ie(B);return}setTimeout(Pe,10)}De.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let si=null;function La(B){si&&si(B)}function Rr(){Le.stop()}function Cr(){Le.start()}let Le=new Tf;Le.setAnimationLoop(La),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(B){si=B,ze.setAnimationLoop(B),B===null?Le.stop():Le.start()},ze.addEventListener("sessionstart",Rr),ze.addEventListener("sessionend",Cr),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;g!==null&&g.renderStart(B,J);let re=ze.enabled===!0&&ze.isPresenting===!0,ne=v!==null&&(U===null||re)&&v.begin(T,U);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(J),J=ze.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,J,U),A=Me.get(B,y.length),A.init(J),A.state.textureUnits=oe.getTextureUnits(),y.push(A),ge.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),de.setFromProjectionMatrix(ge,jn,J.reversedDepth),ve=this.localClippingEnabled,ue=ke.init(this.clippingPlanes,ve),R=Te.get(B,D.length),R.init(),D.push(R),ze.enabled===!0&&ze.isPresenting===!0){let Ue=T.xr.getDepthSensingMesh();Ue!==null&&He(Ue,J,-1/0,T.sortObjects)}He(B,J,0,T.sortObjects),R.finish(),g!==null&&g.updateLights(A.state.lightsArray),T.sortObjects===!0&&R.sort(j,fe),Ye=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,Ye&&Ze.addToRenderList(R,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ue===!0&&ke.beginShadows();let ie=A.state.shadowsArray;if(Be.render(ie,B,J),ue===!0&&ke.endShadows(),(ne&&v.hasRenderPass())===!1){let Ue=R.opaque,Ie=R.transmissive;if(A.setupLights(),J.isArrayCamera){let Ve=J.cameras;if(Ie.length>0)for(let Xe=0,nt=Ve.length;Xe<nt;Xe++){let ot=Ve[Xe];st(Ue,Ie,B,ot)}Ye&&Ze.render(B);for(let Xe=0,nt=Ve.length;Xe<nt;Xe++){let ot=Ve[Xe];et(R,B,ot,ot.viewport)}}else Ie.length>0&&st(Ue,Ie,B,J),Ye&&Ze.render(B),et(R,B,J)}U!==null&&L===0&&(oe.updateMultisampleRenderTarget(U),oe.updateRenderTargetMipmap(U)),ne&&v.end(T),B.isScene===!0&&B.onAfterRender(T,B,J),Ae.resetDefaultState(),F=-1,k=null,y.pop(),y.length>0?(A=y[y.length-1],oe.setTextureUnits(A.state.textureUnits),ue===!0&&ke.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,D.pop(),D.length>0?R=D[D.length-1]:R=null,g!==null&&g.renderEnd()};function He(B,J,re,ne){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)re=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLightProbeGrid)A.pushLightProbeGrid(B);else if(B.isLight)A.pushLight(B),B.castShadow&&A.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(de)){ne&&Re.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ge);let Ue=he.update(B),Ie=B.material;Ie.visible&&R.push(B,Ue,Ie,re,Re.z,null,J)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(de))){let Ue=he.update(B),Ie=B.material;if(ne&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Re.copy(B.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Re.copy(Ue.boundingSphere.center)),Re.applyMatrix4(B.matrixWorld).applyMatrix4(ge)),Array.isArray(Ie)){let Ve=Ue.groups;for(let Xe=0,nt=Ve.length;Xe<nt;Xe++){let ot=Ve[Xe],Ge=Ie[ot.materialIndex];Ge&&Ge.visible&&R.push(B,Ue,Ge,re,Re.z,ot,J)}}else Ie.visible&&R.push(B,Ue,Ie,re,Re.z,null,J)}}let Pe=B.children;for(let Ue=0,Ie=Pe.length;Ue<Ie;Ue++)He(Pe[Ue],J,re,ne)}function et(B,J,re,ne){let{opaque:ie,transmissive:Pe,transparent:Ue}=B;A.setupLightsView(re),ue===!0&&ke.setGlobalState(T.clippingPlanes,re),ne&&N.viewport(O.copy(ne)),ie.length>0&&rt(ie,J,re),Pe.length>0&&rt(Pe,J,re),Ue.length>0&&rt(Ue,J,re),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function st(B,J,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ne.id]===void 0){let Ge=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ne.id]=new Pt(1,1,{generateMipmaps:!0,type:Ge?Tt:Nn,minFilter:_n,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Pe=A.state.transmissionRenderTarget[ne.id],Ue=ne.viewport||O;Pe.setSize(Ue.z*T.transmissionResolutionScale,Ue.w*T.transmissionResolutionScale);let Ie=T.getRenderTarget(),Ve=T.getActiveCubeFace(),Xe=T.getActiveMipmapLevel();T.setRenderTarget(Pe),T.getClearColor(V),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),Ye&&Ze.render(re);let nt=T.toneMapping;T.toneMapping=Fn;let ot=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),A.setupLightsView(ne),ue===!0&&ke.setGlobalState(T.clippingPlanes,ne),rt(B,re,ne),oe.updateMultisampleRenderTarget(Pe),oe.updateRenderTargetMipmap(Pe),De.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let St=0,Xt=J.length;St<Xt;St++){let Ut=J[St],{object:Lt,geometry:hn,material:Ne,group:xn}=Ut;if(Ne.side===en&&Lt.layers.test(ne.layers)){let pt=Ne.side;Ne.side=yn,Ne.needsUpdate=!0,dt(Lt,re,ne,hn,Ne,xn),Ne.side=pt,Ne.needsUpdate=!0,Ge=!0}}Ge===!0&&(oe.updateMultisampleRenderTarget(Pe),oe.updateRenderTargetMipmap(Pe))}T.setRenderTarget(Ie,Ve,Xe),T.setClearColor(V,Y),ot!==void 0&&(ne.viewport=ot),T.toneMapping=nt}function rt(B,J,re){let ne=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Pe=B.length;ie<Pe;ie++){let Ue=B[ie],{object:Ie,geometry:Ve,group:Xe}=Ue,nt=Ue.material;nt.allowOverride===!0&&ne!==null&&(nt=ne),Ie.layers.test(re.layers)&&dt(Ie,J,re,Ve,nt,Xe)}}function dt(B,J,re,ne,ie,Pe){g!==null&&ie.isNodeMaterial&&g.setObject(B,ie),B.onBeforeRender(T,J,re,ne,ie,Pe),B.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ie.onBeforeRender(T,J,re,ne,B,Pe),ie.transparent===!0&&ie.side===en&&ie.forceSinglePass===!1?(ie.side=yn,ie.needsUpdate=!0,T.renderBufferDirect(re,J,ne,ie,B,Pe),ie.side=Xi,ie.needsUpdate=!0,T.renderBufferDirect(re,J,ne,ie,B,Pe),ie.side=en):T.renderBufferDirect(re,J,ne,ie,B,Pe),B.onAfterRender(T,J,re,ne,ie,Pe)}function Nt(B,J,re){J.isScene!==!0&&(J=xe);let ne=te.get(B),ie=A.state.lights,Pe=A.state.shadowsArray,Ue=ie.state.version,Ie=Ee.getParameters(B,ie.state,Pe,J,re,A.state.lightProbeGridArray),Ve=Ee.getProgramCacheKey(Ie),Xe=ne.programs;ne.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let nt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ne.envMap=_e.get(B.envMap||ne.environment,nt),ne.envMapRotation=ne.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Xe===void 0&&(B.addEventListener("dispose",Rn),Xe=new Map,ne.programs=Xe);let ot=Xe.get(Ve);if(ot!==void 0){if(ne.currentProgram===ot&&ne.lightsStateVersion===Ue)return tn(B,Ie),ot}else Ie.uniforms=Ee.getUniforms(B),g!==null&&B.isNodeMaterial&&g.build(B,re,Ie),B.onBeforeCompile(Ie,T),ot=Ee.acquireProgram(Ie,Ve),Xe.set(Ve,ot),ne.uniforms=Ie.uniforms;let Ge=ne.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(Ge.clippingPlanes=ke.uniform),tn(B,Ie),ne.needsLights=op(B),ne.lightsStateVersion=Ue,ne.needsLights&&(Ge.ambientLightColor.value=ie.state.ambient,Ge.lightProbe.value=ie.state.probe,Ge.sunLights.value=ie.state.sun,Ge.sunLightShadows.value=ie.state.sunShadow,Ge.directionalLights.value=ie.state.directional,Ge.directionalLightShadows.value=ie.state.directionalShadow,Ge.spotLights.value=ie.state.spot,Ge.spotLightShadows.value=ie.state.spotShadow,Ge.rectAreaLights.value=ie.state.rectArea,Ge.ltc_1.value=ie.state.rectAreaLTC1,Ge.ltc_2.value=ie.state.rectAreaLTC2,Ge.pointLights.value=ie.state.point,Ge.pointLightShadows.value=ie.state.pointShadow,Ge.hemisphereLights.value=ie.state.hemi,Ge.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ge.sunShadowCascade.value=ie.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ie.state.spotLightMatrix,Ge.spotLightMap.value=ie.state.spotLightMap,Ge.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=A.state.lightProbeGridArray.length>0,ne.currentProgram=ot,ne.uniformsList=null,ot}function _t(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=pr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function tn(B,J){let re=te.get(B);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function nn(B,J){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;E.setFromMatrixPosition(J.matrixWorld);for(let re=0,ne=B.length;re<ne;re++){let ie=B[re];if(ie.texture!==null&&ie.boundingBox.containsPoint(E))return ie}return null}function cn(B,J,re,ne,ie){J.isScene!==!0&&(J=xe),oe.resetTextureUnits();let Pe=J.fog,Ue=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Ie=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ut.workingColorSpace,Ve=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Xe=_e.get(ne.envMap||Ue,Ve),nt=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ot=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ge=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Xt=!!re.morphAttributes.color,Ut=Fn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ut=T.toneMapping);let Lt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,hn=Lt!==void 0?Lt.length:0,Ne=te.get(ne),xn=A.state.lights;if(ue===!0&&(ve===!0||B!==k)){let Dt=B===k&&ne.id===F;ke.setState(ne,B,Dt)}let pt=!1;ne.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xn.state.version||Ne.outputColorSpace!==Ie||ie.isBatchedMesh&&Ne.batching===!1||!ie.isBatchedMesh&&Ne.batching===!0||ie.isBatchedMesh&&Ne.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ne.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ne.instancing===!1||!ie.isInstancedMesh&&Ne.instancing===!0||ie.isSkinnedMesh&&Ne.skinning===!1||!ie.isSkinnedMesh&&Ne.skinning===!0||ie.isInstancedMesh&&Ne.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ne.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ne.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ne.instancingMorph===!1&&ie.morphTexture!==null||Ne.envMap!==Xe||ne.fog===!0&&Ne.fog!==Pe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ke.numPlanes||Ne.numIntersection!==ke.numIntersection)||Ne.vertexAlphas!==nt||Ne.vertexTangents!==ot||Ne.morphTargets!==Ge||Ne.morphNormals!==St||Ne.morphColors!==Xt||Ne.toneMapping!==Ut||Ne.morphTargetsCount!==hn||!!Ne.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(pt=!0):(pt=!0,Ne.__version=ne.version);let On=Ne.currentProgram;pt===!0&&(On=Nt(ne,J,ie),g&&ne.isNodeMaterial&&g.onUpdateProgram(ne,On,Ne));let ri=!1,Di=!1,Ns=!1,It=On.getUniforms(),Wt=Ne.uniforms;if(N.useProgram(On.program)&&(ri=!0,Di=!0,Ns=!0),ne.id!==F&&(F=ne.id,Di=!0),Ne.needsLights){let Dt=nn(A.state.lightProbeGridArray,ie);Ne.lightProbeGrid!==Dt&&(Ne.lightProbeGrid=Dt,Di=!0)}if(ri||k!==B){N.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),It.setValue(q,"projectionMatrix",B.projectionMatrix),It.setValue(q,"viewMatrix",B.matrixWorldInverse);let Ni=It.map.cameraPosition;Ni!==void 0&&Ni.setValue(q,Se.setFromMatrixPosition(B.matrixWorld)),H.logarithmicDepthBuffer&&It.setValue(q,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&It.setValue(q,"isOrthographic",B.isOrthographicCamera===!0),k!==B&&(k=B,Di=!0,Ns=!0)}if(Ne.needsLights&&(xn.state.sunShadowMap.length>0&&It.setValue(q,"sunShadowMap",xn.state.sunShadowMap,oe),xn.state.directionalShadowMap.length>0&&It.setValue(q,"directionalShadowMap",xn.state.directionalShadowMap,oe),xn.state.spotShadowMap.length>0&&It.setValue(q,"spotShadowMap",xn.state.spotShadowMap,oe),xn.state.pointShadowMap.length>0&&It.setValue(q,"pointShadowMap",xn.state.pointShadowMap,oe)),ie.isSkinnedMesh){It.setOptional(q,ie,"bindMatrix"),It.setOptional(q,ie,"bindMatrixInverse");let Dt=ie.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),It.setValue(q,"boneTexture",Dt.boneTexture,oe))}ie.isBatchedMesh&&(It.setOptional(q,ie,"batchingTexture"),It.setValue(q,"batchingTexture",ie._matricesTexture,oe),It.setOptional(q,ie,"batchingIdTexture"),It.setValue(q,"batchingIdTexture",ie._indirectTexture,oe),It.setOptional(q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&It.setValue(q,"batchingColorTexture",ie._colorsTexture,oe));let Fi=re.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Z.update(ie,re,On),(Di||Ne.receiveShadow!==ie.receiveShadow)&&(Ne.receiveShadow=ie.receiveShadow,It.setValue(q,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(Wt.envMapIntensity.value=J.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Qx()),Di){if(It.setValue(q,"toneMappingExposure",T.toneMappingExposure),Ne.needsLights&&ql(Wt,Ns),Pe&&ne.fog===!0&&Fe.refreshFogUniforms(Wt,Pe),Fe.refreshMaterialUniforms(Wt,ne,X,z,A.state.transmissionRenderTarget[B.id]),Ne.needsLights&&Ne.lightProbeGrid){let Dt=Ne.lightProbeGrid;Wt.probesSH.value=Dt.texture,Wt.probesMin.value.copy(Dt.boundingBox.min),Wt.probesMax.value.copy(Dt.boundingBox.max),Wt.probesResolution.value.copy(Dt.resolution)}pr.upload(q,_t(Ne),Wt,oe)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(pr.upload(q,_t(Ne),Wt,oe),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&It.setValue(q,"center",ie.center),It.setValue(q,"modelViewMatrix",ie.modelViewMatrix),It.setValue(q,"normalMatrix",ie.normalMatrix),It.setValue(q,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Dt=ne.uniformsGroups;for(let Ni=0,Us=Dt.length;Ni<Us;Ni++){let jh=Dt[Ni];pe.update(jh,On),pe.bind(jh,On)}}return On}function ql(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function op(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(B,J,re){let ne=te.get(B);ne.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),te.get(B.texture).__webglTexture=J,te.get(B.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let re=te.get(B);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,re=0){U=B,I=J,L=re;let ne=null,ie=!1,Pe=!1;if(B){let Ie=te.get(B);if(Ie.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(q.FRAMEBUFFER,Ie.__webglFramebuffer),O.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest,N.viewport(O),N.scissor(W),N.setScissorTest(G),F=-1;return}else if(Ie.__webglFramebuffer===void 0)oe.setupRenderTarget(B);else if(Ie.__hasExternalTextures)oe.rebindTextures(B,te.get(B.texture).__webglTexture,te.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let nt=B.depthTexture;if(Ie.__boundDepthTexture!==nt){if(nt!==null&&te.has(nt)&&(B.width!==nt.image.width||B.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(B)}}let Ve=B.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Pe=!0);let Xe=te.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Xe[J])?ne=Xe[J][re]:ne=Xe[J],ie=!0):B.samples>0&&oe.useMultisampledRTT(B)===!1?ne=te.get(B).__webglMultisampledFramebuffer:Array.isArray(Xe)?ne=Xe[re]:ne=Xe,O.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest}else O.copy(se).multiplyScalar(X).floor(),W.copy($).multiplyScalar(X).floor(),G=me;if(re!==0&&(ne=S),N.bindFramebuffer(q.FRAMEBUFFER,ne)&&N.drawBuffers(B,ne),N.viewport(O),N.scissor(W),N.setScissorTest(G),ie){let Ie=te.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ie.__webglTexture,re)}else if(Pe){let Ie=J;for(let Ve=0;Ve<B.textures.length;Ve++){let Xe=te.get(B.textures[Ve]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ve,Xe.__webglTexture,re,Ie)}}else if(B!==null&&re!==0){let Ie=te.get(B.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ie.__webglTexture,re)}F=-1};function Kh(B){let J=te.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=H.textureFormatReadable(B.format),J.__typeReadable=H.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,re,ne,ie,Pe,Ue,Ie=0){if(!(B&&B.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ve=Ve[Ue]),Ve){N.bindFramebuffer(q.FRAMEBUFFER,Ve);try{let Xe=B.textures[Ie],nt=Xe.format,ot=Xe.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie);let Ge=Kh(Xe);if(Ge.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ne&&re>=0&&re<=B.height-ie&&q.readPixels(J,re,ne,ie,ye.convert(nt),ye.convert(ot),Pe)}finally{let Xe=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer(q.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(B,J,re,ne,ie,Pe,Ue,Ie=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ve=Ve[Ue]),Ve)if(J>=0&&J<=B.width-ne&&re>=0&&re<=B.height-ie){N.bindFramebuffer(q.FRAMEBUFFER,Ve);let Xe=B.textures[Ie],nt=Xe.format,ot=Xe.type;B.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ie);let Ge=Kh(Xe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,St),q.bufferData(q.PIXEL_PACK_BUFFER,Pe.byteLength,q.STREAM_READ),q.readPixels(J,re,ne,ie,ye.convert(nt),ye.convert(ot),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Xt=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer(q.FRAMEBUFFER,Xt);let Ut=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await ju(q,Ut,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,St),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Pe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(St),q.deleteSync(Ut),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,re=0){let ne=Math.pow(2,-re),ie=Math.floor(B.image.width*ne),Pe=Math.floor(B.image.height*ne),Ue=J!==null?J.x:0,Ie=J!==null?J.y:0;oe.setTexture2D(B,0),q.copyTexSubImage2D(q.TEXTURE_2D,re,0,0,Ue,Ie,ie,Pe),N.unbindTexture()},this.copyTextureToTexture=function(B,J,re=null,ne=null,ie=0,Pe=0){let Ue,Ie,Ve,Xe,nt,ot,Ge,St,Xt,Ut=B.isCompressedTexture?B.mipmaps[Pe]:B.image;if(re!==null)Ue=re.max.x-re.min.x,Ie=re.max.y-re.min.y,Ve=re.isBox3?re.max.z-re.min.z:1,Xe=re.min.x,nt=re.min.y,ot=re.isBox3?re.min.z:0;else{let Wt=Math.pow(2,-ie);Ue=Math.floor(Ut.width*Wt),Ie=Math.floor(Ut.height*Wt),B.isDataArrayTexture?Ve=Ut.depth:B.isData3DTexture?Ve=Math.floor(Ut.depth*Wt):Ve=1,Xe=0,nt=0,ot=0}ne!==null?(Ge=ne.x,St=ne.y,Xt=ne.z):(Ge=0,St=0,Xt=0);let Lt=ye.convert(J.format),hn=ye.convert(J.type),Ne;J.isData3DTexture?(oe.setTexture3D(J,0),Ne=q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(oe.setTexture2DArray(J,0),Ne=q.TEXTURE_2D_ARRAY):(oe.setTexture2D(J,0),Ne=q.TEXTURE_2D),N.activeTexture(q.TEXTURE0),N.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(q.UNPACK_ALIGNMENT,J.unpackAlignment);let xn=N.getParameter(q.UNPACK_ROW_LENGTH),pt=N.getParameter(q.UNPACK_IMAGE_HEIGHT),On=N.getParameter(q.UNPACK_SKIP_PIXELS),ri=N.getParameter(q.UNPACK_SKIP_ROWS),Di=N.getParameter(q.UNPACK_SKIP_IMAGES);N.pixelStorei(q.UNPACK_ROW_LENGTH,Ut.width),N.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ut.height),N.pixelStorei(q.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(q.UNPACK_SKIP_ROWS,nt),N.pixelStorei(q.UNPACK_SKIP_IMAGES,ot);let Ns=B.isDataArrayTexture||B.isData3DTexture,It=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Wt=te.get(B),Fi=te.get(J),Dt=te.get(Wt.__renderTarget),Ni=te.get(Fi.__renderTarget);N.bindFramebuffer(q.READ_FRAMEBUFFER,Dt.__webglFramebuffer),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ni.__webglFramebuffer);for(let Us=0;Us<Ve;Us++)Ns&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(B).__webglTexture,ie,ot+Us),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Pe,Xt+Us)),q.blitFramebuffer(Xe,nt,Ue,Ie,Ge,St,Ue,Ie,q.DEPTH_BUFFER_BIT,q.NEAREST);N.bindFramebuffer(q.READ_FRAMEBUFFER,null),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||B.isRenderTargetTexture||te.has(B)){let Wt=te.get(B),Fi=te.get(J);N.bindFramebuffer(q.READ_FRAMEBUFFER,m),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,x);for(let Dt=0;Dt<Ve;Dt++)Ns?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Wt.__webglTexture,ie,ot+Dt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Wt.__webglTexture,ie),It?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fi.__webglTexture,Pe,Xt+Dt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fi.__webglTexture,Pe),ie!==0?q.blitFramebuffer(Xe,nt,Ue,Ie,Ge,St,Ue,Ie,q.COLOR_BUFFER_BIT,q.NEAREST):It?q.copyTexSubImage3D(Ne,Pe,Ge,St,Xt+Dt,Xe,nt,Ue,Ie):q.copyTexSubImage2D(Ne,Pe,Ge,St,Xe,nt,Ue,Ie);N.bindFramebuffer(q.READ_FRAMEBUFFER,null),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else It?B.isDataTexture||B.isData3DTexture?q.texSubImage3D(Ne,Pe,Ge,St,Xt,Ue,Ie,Ve,Lt,hn,Ut.data):J.isCompressedArrayTexture?q.compressedTexSubImage3D(Ne,Pe,Ge,St,Xt,Ue,Ie,Ve,Lt,Ut.data):q.texSubImage3D(Ne,Pe,Ge,St,Xt,Ue,Ie,Ve,Lt,hn,Ut):B.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Pe,Ge,St,Ue,Ie,Lt,hn,Ut.data):B.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Pe,Ge,St,Ut.width,Ut.height,Lt,Ut.data):q.texSubImage2D(q.TEXTURE_2D,Pe,Ge,St,Ue,Ie,Lt,hn,Ut);N.pixelStorei(q.UNPACK_ROW_LENGTH,xn),N.pixelStorei(q.UNPACK_IMAGE_HEIGHT,pt),N.pixelStorei(q.UNPACK_SKIP_PIXELS,On),N.pixelStorei(q.UNPACK_SKIP_ROWS,ri),N.pixelStorei(q.UNPACK_SKIP_IMAGES,Di),Pe===0&&J.generateMipmaps&&q.generateMipmap(Ne),N.unbindTexture()},this.initRenderTarget=function(B){te.get(B).__webglFramebuffer===void 0&&oe.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?oe.setTextureCube(B,0):B.isData3DTexture?oe.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?oe.setTexture2DArray(B,0):oe.setTexture2D(B,0),N.unbindTexture()},this.resetState=function(){I=0,L=0,U=null,N.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var xr=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var Df=21;function ph(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<Df){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(Df=a*1.2,e(t=0),o=.25,r=0))}}var Ff=[1,.8,.62,.5];function mh(n,{reduced:e=!1,dense:t=!1},i){let s=new Ji({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,b()},r.sure=!1;let u=i(s,r),p=ph(Ff.length,h=>{r.scale=Ff[h],b()});function b(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function P(h){if(c)return;requestAnimationFrame(P);let M=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let C=Math.min(M,.09);e||(r.clock+=C);let E=1-Math.exp(-(t?4.2:3)*C),R=1-Math.exp(-3.2*C);for(let A in r.area)r.area[A]+=(r.aim[A]-r.area[A])*(e?1:E);r.sx+=(r.mx-r.sx)*R,r.sy+=(r.my-r.sy)*R,u.render(C,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&p(M)}let _=new ResizeObserver(b);return _.observe(n),{start(){b(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(P)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,M,C,E,R){Object.assign(r.aim,{x:h,y:M,w:C,h:E}),(R||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,M,C){r.mx=h,r.my=M,r.near=C,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,_.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var Nf={liquid:0,mercury:1,night:2},gh=190,xh=[[2.02,2.1,.66,0],[1.98,2.2,.92,-.42],[1.98,2.1,.72,-.38],[1.86,2.2,.98,0],[1.66,1.9,1.06,-.3],[1.97,2.1,.88,-.36]].map(([n,e,t,i])=>({top:n,tall:e,pool:t,turn:i})),ev=`
  // The nearest spike in a direction, looked up in a square that unfolds to a ball
  uniform sampler2D near; vec4 spike(vec3 d){ vec3 o=d/(abs(d.x)+abs(d.y)+abs(d.z)); vec2 w=o.y>=0.?o.xz:(1.-abs(o.zx))*vec2(o.x>=0.?1.:-1.,o.z>=0.?1.:-1.); return textureLod(near,w*.5+.5,0.); }
  float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
  mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
  float cap(vec2 p, vec2 a, vec2 b, float r0, float r1){ vec2 q=p-a, d=b-a; float h=clamp(dot(q,d)/dot(d,d),0.,1.); return length(q-d*h)-mix(r0,r1,h); }
  float solid(float d, float z, float r){ vec2 w=vec2(d,z)+r; return min(max(w.x,w.y),0.)+length(max(w,0.))-r; }`,tv=[`uniform vec3 pole; uniform float force;
  float form(vec3 p){ vec3 q=p-vec3(0.,1.12+.025*sin(t*.8),0.); float l=length(q); if(l>1.36) return l-.96; vec4 s=spike(q/max(l,.001));
    float g=.5+.5*dot(s.xyz,pole), h=.10+force*.36*g*g*g+.022*sin(t*1.5+s.w*6.283)+.20*stir, R=.50-.03*stir, a=dot(q,s.xyz), c=sqrt(max(l*l-a*a,0.));
    // Every spike is a curve that starts flat on the ball and ends in a point, so neighbours run into each other without a seam
    if(a>R+h) return length(vec2(a-R-h,c))-.005; float x=max(0.,1.-c/.080), y=(l-R)/h, z=pow(x,1.38), m=29.75*h*z, low=(l-R-h*z*x)/sqrt(1.+m*m); if(y<.03) return low-.005;
    float e=pow(min(y,1.),.42), k=.0336/h*e/y, side=(c-.080*(1.-e))/sqrt(1.+k*k); return mix(side,low,smoothstep(.30,.05,y)*smoothstep(.60,.30,x))-.005; }`,`float gear(vec3 p, float R, float n, float a, float z){ float l=length(p.xy), e=6.2831853/n, b=atan(p.y,p.x)-a; b-=e*floor(b/e+.5); vec2 q=l*vec2(cos(b),sin(b))-vec2(R,0.); float tooth=max(abs(q.x)-.085,(abs(q.y)-(.052-.30*q.x))*.96), d=smin(l-R+.070,tooth,.05); float w=abs(l-R*.57)-R*.20, web=mix(z*.42,z,smoothstep(-.03,.03,w)); d=max(d,.085*R/.6-l); return solid(d,abs(p.z)-web,.030); }
  float form(vec3 p){ float A=t*.34, f=.52, u=(f-A)*15./6.2831853; vec2 a=vec2(-.42,.92), b=a+1.086*vec2(cos(f),sin(f)); float B=f+3.1415927-(.5-u)*6.2831853/9.; float d=gear(p-vec3(a,0.),.6787,15.,A,.13); return smin(d,gear(p-vec3(b,0.),.4073,9.,B,.13),.045); }`,`uniform vec3 hands;
  float form(vec3 p){ p.y-=1.02; float l=length(p.xy); vec2 h=vec2(sin(hands.x),cos(hands.x)), m=vec2(sin(hands.y),cos(hands.y)), s=vec2(sin(hands.z),cos(hands.z)); float ring=length(vec2(l-.86,p.z))-.070; ring=smin(ring,length(p-vec3(s*.86,0.))-.112,.10);
    float a=atan(p.x,p.y), e=.5235988, k=floor(a/e+.5), b=a-e*k, big=step(abs(fract(k/3.+.5)-.5),.1); vec2 q=l*vec2(sin(b),cos(b)); float mark=cap(vec2(length(vec2(q.x,p.z)),q.y),vec2(0.,mix(.670,.585,big)),vec2(0.,.71),mix(.020,.032,big),mix(.020,.032,big));
    float ho=cap(vec2(length(vec2(dot(p.xy,vec2(h.y,-h.x)),p.z)),dot(p.xy,h)),vec2(0.),vec2(0.,.37),.058,.034), mi=cap(vec2(length(vec2(dot(p.xy,vec2(m.y,-m.x)),p.z-.03)),dot(p.xy,m)),vec2(0.),vec2(0.,.56),.044,.022); return min(smin(ring,mark,.02),smin(smin(ho,mi,.05),length(p-vec3(0.,0.,.02))-.078,.05)); }`,`uniform vec4 drops[7];
  float form(vec3 p){ float d=9.; for(int i=0;i<7;i++) d=smin(d,length(p-drops[i].xyz)-drops[i].w,.22); return d; }`,`uniform float leaf;
  float slab(vec3 p, float W, float D){ float x=abs(p.x), u=clamp(x/W,0.,1.), s=1.-u, top=.030+.235*(1.-s*s*s*s)*(1.-.52*u), row=p.z/.085, n=floor(row+.5), on=step(abs(n),5.)*smoothstep(.10,.15,x)*smoothstep(.0,.05,(n>4.5&&p.x>0.?.40:.80+.045*sin(n*7.3+step(0.,p.x)*2.1))-x); top+=on*.013*(.5+.5*cos((row-n)*6.2831853)); float y=max((p.y-top)*.80,-.03-p.y+.10*u*u); vec2 e=vec2(max(x-W,abs(p.z)-D),y)+.028; return min(max(e.x,e.y),0.)+length(max(e,0.))-.028; }
  float form(vec3 p){ p.y-=.86; p.yz*=rot(-.86); p.y+=.06; float d=slab(p,.98,.66); vec3 q=p-vec3(0.,.06,0.); float a=3.1415927*leaf, bend=sin(a); q.xy*=rot(-a); float x=clamp(q.x/.94,0.,1.); q.y-=.26*bend*sin(x*3.1415927)*(1.-.3*x)*(leaf<.5?-1.:1.)*.8; vec3 b=abs(q-vec3(.47,0.,0.))-vec3(.47,.004,.63); float s=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.012; return leaf>.02&&leaf<.98?smin(d,s*.72,.05):d; }`,`uniform vec2 gaze; float egg(vec3 p, vec3 r){ float k=length(p/r), g=length(p/(r*r)); return k*(k-1.)/max(g,.0001); }
  float rod(vec3 p, vec3 a, vec3 b, float r0, float r1){ vec3 q=p-a, d=b-a; float h=clamp(dot(q,d)/dot(d,d),0.,1.); return length(q-d*h)-mix(r0,r1,h); }
  float form(vec3 p){ p.y-=.014*sin(t*1.1)*smoothstep(.1,.8,p.y); float n=rod(p,vec3(0.,1.10,-.13),vec3(0.,.50,-.17),.215,.235); vec3 q=vec3(abs(p.x),p.yz); n=smin(n,rod(q,vec3(0.,.44,-.16),vec3(.60,.27,-.15),.20,.19),.34); n=smin(n,egg(q-vec3(0.,.10,-.08),vec3(.64,.40,.34)),.22);
    if(p.y<.35) return n; q=p-vec3(0.,1.08,-.13); float w=smoothstep(-.50,.05,q.y); q.xz*=rot(gaze.x*w); q.yz*=rot(gaze.y*w); q+=vec3(0.,1.08,-.13); q.x=abs(q.x);
    float d=egg(q-vec3(0.,1.53,-.07),vec3(.385,.42,.485)); d=smin(d,egg(q-vec3(0.,1.24,.12),vec3(.275,.40,.30)),.16); d=smin(d,length(q-vec3(0.,.95,.32))-.090,.16); d=smin(d,rod(q,vec3(.05,.97,.28),vec3(.27,1.17,-.02),.07,.07),.14);
    d=smin(d,length(q-vec3(.205,1.255,.285))-.075,.14); d=smin(d,rod(q,vec3(0.,1.475,.375),vec3(.20,1.485,.315),.045,.045),.12);
    d=-smin(-d,length(q-vec3(.135,1.385,.505))-.085,.10); d=smin(d,length((q-vec3(.135,1.385,.335))*vec3(.8,1.,1.))-.062,.05);
    d=smin(d,rod(q,vec3(0.,1.44,.405),vec3(0.,1.245,.505),.026,.046),.07); d=smin(d,length(q-vec3(.045,1.232,.450))-.030,.05);
    d=smin(d,rod(q,vec3(0.,1.128,.428),vec3(.085,1.108,.375),.022,.010),.035); d=smin(d,rod(q,vec3(0.,1.078,.415),vec3(.070,1.090,.375),.030,.010),.03);
    d=smin(d,egg(q-vec3(.385,1.33,-.06),vec3(.035,.115,.070)),.05); return smin(d,n,.12); }`],nv="vec3 ground(vec3 p, vec3 r, vec3 page){ vec2 q=p.xz+r.xz*(p.y/max(-r.y,.02)); float l=length(q); return page*mix(.16,1.,exp(-l*l*.085))*mix(1.,.30,smoothstep(.10,-.55,r.z))*(1.-.62*exp(-l*l*.75))*mix(max(PIT,float(FORM==5)*smoothstep(.06,.30,p.y)),1.,smoothstep(wide*.90,wide*1.02,l)); }",iv=`
  // How far the reflection turns within one pixel. Lights are softened by that much, so thin ones never break into dots
  float blur=0.;
  // A light the size of a window, a few steps away, so its edge slides over a flat face the way it does in a real studio
  float pane(vec3 p, vec3 r, vec3 c, vec2 h, float s){ s+=blur; float thin=min(h.x,h.y); vec3 u=normalize(vec3(c.z,0.,-c.x)), v=cross(c,u), o=p-vec3(0.,1.,0.); float w=dot(r,c), k=(3.2-dot(o,c))/max(w,.05); vec3 q=o+r*k; vec2 e=abs(vec2(dot(q,u),dot(q,v)))/3.2-h; return w<.05?0.:(1.-smoothstep(-s,s,max(e.x,e.y)))*min(1.,2.2*thin/(s+thin)); }
  #if SKIN==1
  const float PIT=.55;
  GROUND
  vec3 room(vec3 p, vec3 r){ float y=r.y; vec3 l=mix(vec3(.50,.51,.53),vec3(.80,.805,.815),smoothstep(.0,.9,y)); l*=1.-.80*exp(-pow((y-.16-.05*sin(atan(r.x,r.z)+.5))/.13,2.)); l*=1.-.55*smoothstep(.25,.75,-r.z)*smoothstep(-.1,.5,y);
    l+=vec3(2.6)*pane(p,r,normalize(vec3(-.62,.70,.55)),vec2(.46,.30),.03)+vec3(1.9)*pane(p,r,normalize(vec3(.95,.30,.30)),vec2(.10,.85),.03)+vec3(.8)*pane(p,r,vec3(.001,1.,0.),vec2(.7,.5),.25); l*=1.-.85*pane(p,r,normalize(vec3(.42,.32,.85)),vec2(.16,.90),.12);
    return mix(ground(p,r,vec3(.86,.86,.85)),l,smoothstep(-.02,.02,y)); }
  #elif SKIN==2
  const float PIT=.2;
  GROUND
  vec3 room(vec3 p, vec3 r){ float y=r.y; vec3 l=vec3(.020,.0205,.021)+vec3(.50,.505,.515)*pow(max(0.,1.-length((r.xy-vec2(-.1,.42))*vec2(.8,1.1))),1.6)*smoothstep(.1,-.3,r.z); l+=vec3(21.,21.3,21.8)*pane(p,r,normalize(vec3(-.92,.34,-.42)),vec2(.20,1.1),.05)+vec3(15.,15.2,15.6)*pane(p,r,normalize(vec3(.95,.42,-.30)),vec2(.14,1.0),.05)+vec3(9.,9.1,9.3)*pane(p,r,normalize(vec3(-.35,.93,.25)),vec2(.46,.20),.05)+vec3(2.6,2.62,2.68)*pane(p,r,normalize(vec3(-.35,.30,.90)),vec2(.26,.70),.40); return mix(ground(p,r,vec3(.075,.076,.078)),l,smoothstep(-.02,.02,y)); }
  #else
  const float PIT=.05;
  GROUND
  vec3 room(vec3 p, vec3 r){ float y=r.y; vec3 l=mix(vec3(.40,.405,.42),vec3(.07,.074,.082),smoothstep(-.05,.55,y))*mix(1.,.30,smoothstep(.15,-.75,r.z)); l+=vec3(13.,12.9,12.7)*pane(p,r,normalize(vec3(-.62,.70,.55)),vec2(.44,.27),.03)+vec3(8.6,8.8,9.2)*pane(p,r,normalize(vec3(.95,.28,.34)),vec2(.085,.85),.03)+vec3(1.5,1.55,1.65)*pane(p,r,vec3(.001,1.,0.),vec2(.9,.6),.30)+vec3(4.)*pane(p,r,normalize(vec3(-.93,.25,-.28)),vec2(.07,.9),.03)+vec3(2.7,2.7,2.75)*pane(p,r,normalize(vec3(-.42,.34,.90)),vec2(.34,.62),.34);
    return mix(ground(p,r,vec3(.80,.80,.79)),l,smoothstep(-.02,.02,y)); }
  #endif`.replaceAll("GROUND",nv),sv=`
  uniform vec2 mid,rim2; uniform float foc,pix,t,up,wide,tall,turn,stir,pull,wave; uniform vec3 eye,cx,cy,cz,mag,half3; uniform int zero;
  ${ev}
  FORM_CODE
  // A flat drop on the page, with rings running out from the middle whenever something goes in or comes out
  float pool(vec3 p){ float a=atan(p.z,p.x), l=length(p.xz), R=wide*(1.+.022*sin(a*2.+t*.31)+.016*sin(a*3.-t*.23+1.)), H=.060; p.y-=wave*.030*sin(l*21.-t*11.)*smoothstep(R,R*.55,l)*(1.-.5*l/R); vec3 q=p/vec3(R,H,R); float k=length(q), g=length(q/vec3(R,H,R)); return k*(k-1.)/max(g,.0001);}
  // The pointer is a magnet: the liquid swells toward it
  float map(vec3 p){ vec3 w=mag-p, q=p-w*pull*exp(-dot(w,w)*SOFT); q.y+=(1.-up)*tall; float s=1.-up; q.x+=s*.05*sin(q.y*9.+t*7.)*step(.001,s); q.xz*=rot(turn); return smin(form(q)*(1.-.35*pull),pool(p),mix(.34,JOIN,up)); }
  float bend=0.;
  vec3 normal(vec3 p, float e, float d){ vec3 n=vec3(0.); float s=0.; for(int i=zero;i<4;i++){ vec3 k=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.); float m=map(p+k*e); n+=k*m; s+=m; } bend=abs(s*.25-d)*6./(e*e); return normalize(n); }
  float open(vec3 p, vec3 n, float s){ float o=0., k=1.; for(int i=zero;i<5;i++){ float h=s*(.12+.88*float(i)/4.); o+=max(0.,h-map(p+n*h))/s*k; k*=.80; } return clamp(1.-.62*o,0.,1.); }
  ${iv}
  vec3 shade(vec3 p, vec3 rd, float e, float d){ vec3 n=normal(p,max(e*1.3,.0016),d); blur=min(bend*e*.9,.9); float c=dot(n,-rd); if(c<.02){ n=normalize(n-rd*(.02-c)); c=.02; } vec3 r=reflect(rd,n); float a=open(p+n*.004,n,.30), rim=pow(1.-c,5.), seen=1.; vec3 l=room(p,r);
    #if BOUNCE
    // Where the liquid reflects itself
    float s=.012; bool hit=false; if(SELF||p.y<.10) for(int i=zero;i<BOUNCE;i++){ vec3 q=p+n*.006+r*s; float d=map(q); if(d<.0015){ hit=true; break; } if(s>(FORM==5?.45:1.7)||q.y<0.||q.y>2.4) break; s+=max(d*.85,.006); }
    if(hit){ float wide0=blur*s*18., part=1./(1.+wide0*wide0); vec3 q=p+n*.006+r*s, m=normal(q,.004,0.), k=reflect(r,m); blur=max(blur,.10); float g=.06+.94*pow(1.-max(0.,dot(m,-r)),5.);
      #if SKIN==1
      l=mix(l,room(q,k)*.78*mix(.35,1.,open(q,m,.2)),part);
      #else
      l=mix(l,room(q,k)*g*.9,part);
      #endif
    }
    #endif
    #if SKIN==1
    vec3 col=l*mix(vec3(.80,.805,.82),vec3(1.),rim)*mix(.35,1.,a);
    #elif SKIN==2
    vec3 col=vec3(.002,.0022,.0028)+l*(.055+.945*rim)*1.5*mix(.25,1.,a);
    #else
    vec3 col=vec3(.0035,.0038,.0045)+l*(.050+.950*rim)*1.5*mix(.20,1.,a);
    #endif
    return col; }
  float grit(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
  void main(){
    vec2 s=(gl_FragCoord.xy-mid)/foc; vec3 rd=normalize(cz+s.x*cx+s.y*cy), inv=1./rd, c=vec3(0.,half3.y,0.), a=(c-half3-eye)*inv, b=(c+half3-eye)*inv, lo=min(a,b), hi=max(a,b); float from=max(lo.x,max(lo.y,lo.z)), to=min(hi.x,min(hi.y,hi.z)), fl=rd.y<0.?-eye.y/rd.y:1e5, best=1e3, at=from, d=0., g=from, dd=0.; to=min(to,fl);
    if(from<to) for(int i=zero;i<STEPS;i++){ d=map(eye+rd*g); float e=d/(g*pix); if(e<best){ best=e; at=g; dd=d; } if(e<FINE||g>to) break; g+=d*STRIDE; }
    float cover=1.-smoothstep(.4,1.4,best); vec3 col=vec3(0.); if(cover>.003) col=shade(eye+rd*at,rd,at*pix,dd)*EXPOSE; col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); float dots=(grit(gl_FragCoord.xy)-.5)/255.; col=pow(clamp(col,0.,1.),vec3(1./2.2))+dots;
    // The shadow on the page
    float sh=0.; vec3 tint=vec3(.04,.04,.055); if(cover<.997&&rd.y<0.){ vec3 f=eye+rd*fl; float l=length(f.xz); if(l<3.4){ float o=1.-open(f,vec3(0.,1.,0.),.34), k=1., z=.7+.6*grit(gl_FragCoord.xy), h=.05*z; vec3 L=normalize(vec3(-.42,1.,.26)); for(int i=zero;i<SHADE;i++){ float m=map(f+L*h); k=min(k,.5+.5*m/(.34*h+.02)); if(k<0.||h>2.6) break; h+=clamp(m*.7,.05,.20)*z; } k=max(k,0.); k=1.-k*k*(3.-2.*k); sh=(1.-(1.-o*.46)*(1.-k*.40))*smoothstep(3.3,1.5,l); } }
    #if SKIN==2
    vec3 f=eye+rd*fl; float l=length(f.xz-vec2(-.1,-.2)); vec2 w=s*length(eye)-vec2(0.,.22); float back=.105*exp(-dot(w,w)*.95), glow=rd.y<0.?.21*exp(-l*l*.50)*(1.-min(1.,sh*1.5)):0., hor=smoothstep(.0,.10,-rd.y); tint=vec3(.80,.805,.82); sh=mix(back,max(back*.55,glow),hor);
    #endif
    vec2 w2=smoothstep(rim2,rim2*.62,abs(s)); sh=clamp(sh*w2.x*w2.y+dots*step(.002,sh),0.,1.); gl_FragColor=vec4(col*cover+tint*sh*(1.-cover),cover+sh*(1.-cover));
  }`;function rv(){let e=new Float32Array(262144),t=[],i=[0,0,0];for(let r=0;r<gh;r++){let a=1-(2*r+1)/gh,o=Math.sqrt(1-a*a),c=r*2.399963229728653;t.push([Math.cos(c)*o,a,Math.sin(c)*o,r*.618034%1])}for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(a+.5)/256*2-1,c=(r+.5)/256*2-1,l=1-Math.abs(o)-Math.abs(c);if(l<0){let p=o;o=(1-Math.abs(c))*(p>=0?1:-1),c=(1-Math.abs(p))*(c>=0?1:-1)}let f=-9,d=0,u=Math.hypot(o,l,c);i[0]=o/u,i[1]=l/u,i[2]=c/u;for(let p=0;p<gh;p++){let b=t[p],P=b[0]*i[0]+b[1]*i[1]+b[2]*i[2];P>f&&(f=P,d=p)}e.set(t[d],(r*256+a)*4)}let s=new wn(e,256,256,qt,Sn);return s.needsUpdate=!0,s}var Uf=(n,{reduced:e,look:t="liquid"})=>mh(n,{reduced:e,dense:!0},(i,s)=>{let r=new Vt,a=new fi,o=(F=0,k=0,O=0)=>new Q(F,k,O),c=new ct(new Gt(2,2));c.frustumCulled=!1,r.add(c);let l={mid:{value:new $e},rim2:{value:new $e},foc:{value:1},pix:{value:.001},t:{value:0},up:{value:0},wide:{value:1},tall:{value:2},turn:{value:0},stir:{value:0},pull:{value:0},wave:{value:0},eye:{value:o()},cx:{value:o(1)},cy:{value:o(0,1)},cz:{value:o(0,0,-1)},mag:{value:o(9,9,9)},half3:{value:o(1.45,1.18,1.25)},zero:{value:0},view:{value:new mt(-1,-1,1,1)},near:{value:rv()},pole:{value:o(0,1,0)},force:{value:1},hands:{value:o()},drops:{value:Array.from({length:7},()=>new mt(0,1,0,.2))},leaf:{value:0},gaze:{value:new $e}},f=tv.map((F,k)=>new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:l,defines:{FORM:k,SOFT:k?"5.5":"3.4",SELF:k%5?"true":"false",SKIN:Nf[t],STEPS:s.small?64:96,SHADE:s.small?16:26,FINE:s.small?".15":".05",BOUNCE:s.small?0:22,STRIDE:[.74,.86,.9,.92,.72,.84][k],JOIN:[".10",".13",".15",".24",".12",".16"][k],EXPOSE:["1.0",".92","1.15"][Nf[t]]},vertexShader:"uniform vec4 view; void main(){ gl_Position=vec4(mix(view.xy,view.zw,position.xy*.5+.5),0.,1.); }",fragmentShader:`precision highp float; precision highp int; ${sv.replace("FORM_CODE",()=>F)}`})),d=f.map(()=>!1),u=f.map(()=>null),p=0,b=-1,P="rise",_=0,h=0,M=0,C=0,E=!1,R=!1,A=0,D=0,y=0,v=new Uint8Array(4),T=F=>u[F]||=(async()=>{let k=new ct(c.geometry,f[F]),O=new Vt;k.frustumCulled=!1,O.add(k),await i.compileAsync(O,a),!E&&(d[F]=!0)})();(async()=>{await Promise.resolve(),await T(p);for(let F=1;F<6&&!E;F++)for(let k of[p+F,p-F])f[k]&&!E&&(await new Promise(O=>setTimeout(O,60)),await T(k))})();let w=o(),g=new $e,S=o(),m=l.eye.value,x=F=>F*F*(3-2*F),I=Gc.clamp;function L(F,k){let O=xh[Math.max(0,b)],W=s.clock,G=de=>1-Math.exp(-de*F);l.t.value=s.reduced?1.2:W,_+=F,P==="sink"&&_>.5&&(P="under",_=0),P==="under"&&d[p]&&_>.04&&(b=p,c.material=f[b],P="rise",_=0,C=0),s.reduced&&d[p]&&b!==p&&(b=p,c.material=f[b],P="rise",_=9);let V=Math.min(_,6),Y=1-Math.exp(-4.6*V)*(Math.cos(5.2*V)+.55*Math.sin(5.2*V)),ee=I(_/.5,0,1);l.up.value=P==="rise"?Y:P==="sink"?1-ee*ee*(1.6-.6*ee):0,y+=(D-y)*(s.reduced?1:G(9)),l.up.value*=1-x(I(y/.72,0,1));let z=P==="rise"?Math.exp(-1.6*V):P==="sink"?ee:1;l.wave.value=s.reduced?0:Math.max(z,Math.sin(Math.PI*I(y,0,1))*.6);let X=U(1.12,xh[Math.max(0,b)].pool,I(l.up.value,0,1));l.wide.value=Math.max(.02,X*(1-x(I((y-.62)/.38,0,1)))),l.tall.value=O.tall,h+=((s.down?1:0)-l.stir.value)*210*Math.min(F,.03)-h*13*Math.min(F,.03),l.stir.value+=h*Math.min(F,.03),C+=M*F,M*=Math.exp(-2.2*F),C*=Math.exp(-.25*F),l.turn.value=O.turn+s.sx*.38+C+[W*.12,.1*Math.sin(W*.4),.1*Math.sin(W*.45),W*.1,.08*Math.sin(W*.4),.06*Math.sin(W*.4)][Math.max(0,b)]*(s.reduced?0:1),l.pull.value+=((k?.62:0)*(b===0?.31:b===5?.3:1)*(1+.5*l.stir.value)-l.pull.value)*G(k?7:3);let j=new Date,fe=j.getSeconds()+j.getMilliseconds()/1e3,se=j.getMinutes()+fe/60,$=Math.PI*2;l.hands.value.set((j.getHours()%12+se/60)/12*$,se/60*$,(s.reduced?0:fe)/60*$);let me=W%6.5/2.6;l.leaf.value=s.reduced?.3:me<1?x(me):0,l.drops.value.forEach((de,ue)=>{let ve=W*.34+ue*2.6928+.42*Math.sin(W*.5+ue*2.1),ge=ue?.6+.12*Math.sin(W*.45+ue*1.7):.06;de.set(Math.cos(ve)*ge,(ue?1.04+.56*Math.sin(ue*2.6+.6):1.12)+.13*Math.sin(W*(.55+.05*ue)+ue*1.9),Math.sin(ve)*ge*.85,[.33,.24,.19,.25,.16,.21,.13][ue])})}let U=(F,k,O)=>F+(k-F)*O;return{show(F,k){if(p=F,T(F),k&&b<0){P="under",_=s.reduced?9:0;return}if(b===p&&P==="sink"){P="rise",_=.45;return}P==="rise"&&b!==p&&(P="sink",_=I(1-l.up.value,0,1)*.5)},resize(){},spin(F){M+=F},drain(F){D=F},sink(){p=-1,P==="rise"&&(P="sink",_=0)},render(F,k){L(F,k);let{W:O,H:W,area:G}=s,V=i.getPixelRatio(),Y=Math.tan(13*Math.PI/180),ee=xh[Math.max(0,p<0?b:p)],z=g.x?1-Math.exp(-4.2*F):1;g.x+=(ee.top*.97-g.x)*z,g.y+=(ee.pool*.31-g.y)*z;let X=(g.x+g.y)/2*1.05,j=Math.max(X/Y,1.4/Y*G.h/G.w),fe=G.h/2/Y,se=s.sx*.1,$=.235-s.sy*.06,me=o(0,(g.x-g.y)/2/.97,0);m.set(Math.sin(se)*Math.cos($),Math.sin($),Math.cos(se)*Math.cos($)).multiplyScalar(j).add(me);let de=l.cz.value.copy(me).sub(m).normalize(),ue=l.cx.value.set(-de.z,0,de.x).normalize();l.cy.value.crossVectors(ue,de);let ve=G.x+G.w/2,ge=G.y+G.h/2;l.mid.value.set(ve*V,(W-ge)*V),l.foc.value=fe*V,l.pix.value=1/(fe*V);let Se=((s.mx*.5+.5)*O-ve)/fe,Re=-((s.my*.5+.5)*W-ge)/fe;S.copy(de).addScaledVector(ue,Se).addScaledVector(l.cy.value,Re).normalize();let xe=(j-.25)/Math.max(.2,S.dot(de));S.multiplyScalar(xe).add(m),S.y=Math.max(.05,S.y),l.mag.value.lerp(S,k?1-Math.exp(-10*F):0);let Ye=l.t.value,qe=w.set(Math.sin(Ye*.37)*.9,.55+.5*Math.sin(Ye*.23),Math.cos(Ye*.31)*.7),q=k?S.clone().sub(o(0,1.12,0)):qe;q.normalize();let Oe=Math.cos(l.turn.value),De=Math.sin(l.turn.value);q.set(q.x*Oe+q.z*De,q.y,-q.x*De+q.z*Oe),l.pole.value.lerp(q,1-Math.exp(-(k?6:1.6)*F)).normalize(),l.force.value+=((k?1.25:.8)-l.force.value)*(1-Math.exp(-4*F));let H=k?Math.atan(Se*j/1.35):-.55+.4*Math.sin(Ye*.42),N=k?Math.atan((Re*j+me.y-1.36)/2.1):.05*Math.sin(Ye*.6),K=l.gaze.value,te=s.reduced?1:1-Math.exp(-(k?5:1.8)*F);K.x+=(I(I(H,-1.1,1.1)-l.turn.value,-.95,.95)-K.x)*te,K.y+=(I(N,-.26,.3)-K.y)*te;let oe=G.h*.86,_e=Math.max(G.w*.62,G.h*1.25);if(l.rim2.value.set(_e/fe,oe/fe),l.view.value.set(I((ve-_e)/O*2-1,-1,1),I(1-(ge+oe)/W*2,-1,1),I((ve+_e)/O*2-1,-1,1),I(1-(ge-oe)/W*2,-1,1)),i.setRenderTarget(null),i.clear(),b<0||y>.985)return;let we=!R&&P==="rise"&&_>.9,ae=i.getContext();we&&ae.readPixels(0,0,1,1,ae.RGBA,ae.UNSIGNED_BYTE,v);let he=performance.now();i.render(r,a),we&&(ae.readPixels(0,0,1,1,ae.RGBA,ae.UNSIGNED_BYTE,v),A=performance.now()-he,R=!0,s.sure=A>.2&&A<4,A>.2&&A<(s.small?4:5)?s.fit(s.small?1:1.33):A>11&&s.fit(I(Math.sqrt(10/A),.5,1)))},state:()=>({form:b,want:p,phase:P,up:+l.up.value.toFixed(2),ready:d.filter(Boolean).length,cost:+A.toFixed(1),boost:s.boost,pull:+l.pull.value.toFixed(2),calm:+l.stir.value.toFixed(2)}),dispose(){E=!0,l.near.value.dispose(),c.geometry.dispose(),f.forEach(F=>F.dispose())}}});var vh={liquid:"Black",mercury:"Mercury",night:"Night"};function kf(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,dock:f,tools:d}){n.innerHTML=`<canvas id="pool" aria-hidden="true"></canvas><div class="cards">${i.map(($,me)=>`<section class="scene" aria-label="${$.name}"><h${me?2:1} class="huge">${$.id?`<a href="#${$.id}">${$.name}</a>`:$.name}</h${me?2:1}><div class="foot"><p>${$.text}</p><div class="acts">${$.acts.map(([de,ue])=>`<a class="more" href="${ue}">${de}</a>`).join("")}</div></div></section>`).join("")}</div><button class="down">Scroll</button>`,d.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(vh).map($=>`<button data-mat="${$}" aria-label="${vh[$]}" title="${vh[$]}"></button>`).join("")}</div>`);let u=[...n.querySelectorAll(".scene")],p=[...d.querySelectorAll(".mats button")],b=n.querySelector(".down"),P=i.length-1,_=-1,h=null,M=!0,C=1,E=1,R=0;function A(){return C=n.clientWidth,E=n.clientHeight,f?.()||(l()?[C*(_===1?.395:.345),60,C*.55,E-64]:c()?D(u[Math.max(0,_)]):[C*[.42,.455,.41,.41,.41,.41][Math.max(0,_)],Math.max(64,E*.06),C*.56,E*.955-Math.max(64,E*.06)])}function D($){let me=$.querySelector(".huge").offsetTop+$.querySelector(".huge").offsetHeight+4,de=$.querySelector(".foot").offsetTop-14;return[-C*.08,me,C*1.16,Math.max(120,de-me)]}let y=$=>h?.frame(...A(),$),v=0;function T($,me){let de=++v,ue=h,ve=n.querySelector("canvas"),ge=ve.cloneNode();s=$;for(let Re of p)Re.setAttribute("aria-pressed",Re.dataset.mat===$);ge.classList.remove("ready"),h=null;let Se=ue&&!me&&!e?420:0;ue?.sink(),setTimeout(()=>{if(de!==v)return ue?.dispose();o($),ve.replaceWith(ge),ue?.dispose();try{h=Uf(ge,{reduced:e,look:$})}catch(Re){console.warn("No 3D graphics here, so the page is words only.",Re.message),h=null}n.classList.toggle("flat",!h),p[0].parentNode.hidden=!h,h&&(h.show(Math.max(0,_)),y(!0),h.visible(S),h.start(),requestAnimationFrame(()=>requestAnimationFrame(()=>ge.classList.add("ready"))))},Se)}function w($,me){if($=Math.max(0,Math.min(P,$)),$===_)return!1;let de=$<_;return _=$,n.classList.toggle("back",de),n.classList.toggle("quick",!!me),u.forEach((ue,ve)=>{ue.classList.toggle("on",ve===$),ue.classList.toggle("past",ve<$),ue.inert=ve!==$}),b.classList.toggle("on",!$),b.tabIndex=$?-1:0,h?.show($),y(),a($),!0}let g=$=>w(_+$),S=!0,m=0,x=0,I=0,L=0,U=$=>{if(!M||$.ctrlKey)return;$.preventDefault();let me=performance.now(),de=$.deltaMode===1?$.deltaY*32:$.deltaMode===2?$.deltaY*E:$.deltaY,ue=Math.abs(de),ve=me-x>140,ge=ue>L*1.35+3,Se=ue>=60&&Math.abs(ue-L)<.5;if(x=me,L=ue,me-I<620){m=0;return}if(ve&&(m=0),!ve&&!ge&&!Se&&!m||(m+=de,Math.abs(m)<28))return;let Re=Math.sign(m);m=0,g(Re)&&(I=me)},F=$=>h?.mouse($.clientX/C*2-1,($.clientY+(M?0:scrollY))/E*2-1,S),k=null,O=0,W=0,G=()=>{clearTimeout(W),O=performance.now(),h?.drop(!0)},V=$=>{if(!O)return;let me=$-(performance.now()-O);O=0,W=setTimeout(()=>h?.drop(!1),Math.max(0,me))},Y=$=>{!M||!$.isPrimary||$.pointerType==="mouse"&&$.button||$.target.closest("a,button,p")||(k={id:$.pointerId,x:$.clientX,last:$.clientX,y:$.clientY,done:!1,far:0},$.pointerType==="mouse"?G():F($))},ee=$=>{if(F($),!k||$.pointerId!==k.id||(h?.spin(($.clientX-k.last)/C*13),k.last=$.clientX,$.pointerType==="mouse"))return;let me=$.clientX-k.x,de=$.clientY-k.y;k.far=Math.max(k.far,Math.hypot(me,de)),!k.done&&Math.abs(de)>36&&Math.abs(de)>Math.abs(me)*1.1&&(k.done=!0,h?.away(),g(de<0?1:-1))},z=$=>{if(V(500),$.pointerType!=="mouse"&&h?.away(),!k)return;let me=k;k=null,$.type==="pointerup"&&$.pointerType!=="mouse"&&me.far<9&&(G(),V(1e3))},X=()=>h?.away(),j=$=>{if(!M||$.ctrlKey||$.metaKey||$.altKey)return;let me=$.target.closest?.("a,button");if($.key===" "&&me)return;let de={ArrowDown:1,ArrowRight:1,PageDown:1," ":$.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[$.key];de?($.preventDefault(),g(de)):$.key==="Home"?w(0):$.key==="End"&&w(P)};n.addEventListener("wheel",U,{passive:!1}),n.addEventListener("pointerdown",Y),n.addEventListener("pointermove",ee),n.addEventListener("pointerup",z),n.addEventListener("pointercancel",z),n.addEventListener("pointerleave",X),addEventListener("keydown",j),addEventListener("blur",()=>V(0)),b.addEventListener("click",()=>g(1)),b.textContent=t?"Swipe up":"Scroll";for(let $ of p)$.addEventListener("click",()=>T($.dataset.mat));new ResizeObserver(()=>y(!0)).observe(n);let fe=!1,se=()=>{!fe||document.hidden||R>5||(fe=!1,R++,T(s,!0))};return n.addEventListener("webglcontextlost",()=>{fe=!0,setTimeout(se,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(se,250)),w(r,!0),T(s,!0),t||addEventListener("pointermove",$=>{M||F($)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:w,step:g,pour:T,get at(){return _},get look(){return s},set on($){M=$,n.inert=!$,$||h?.away()},get on(){return M},place:y,drain($){h?.drain($)},see($){$!==S&&(S=$,h?.visible($),$||h?.away())},peek:()=>({at:_,on:M,look:s,shown:S,...h?h.state:{flat:!0}})}}var Ai=[{id:"nearest-valley",title:"The Nearest Valley",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var Of="krishsharma2308@gmail.com",vr=[{id:"",name:"Krish Sharma",text:"I work on AI for invoices, orders and billable hours.",acts:[]},{id:"constant",name:"Constant Machines",text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work","#constant"]]},{id:"pointone",name:"PointOne",text:"Where I work now. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work","#pointone"]]},{id:"lab",name:"Lab",text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab","#lab"]]},{id:"essays",name:"Essays",text:"Three short essays on progress, luck and proof.",acts:[["Read them","#essays"]]},{id:"about",name:"About",text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More","#about"],["Email me",`mailto:${Of}`]]}],Bf={constant:{name:"Constant Machines",text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com","https://constantmachines.com/"]},pointone:{name:"PointOne",text:"Where I work now. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com","https://pointone.com/"]}},zf=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","AI time platform for law firms","Now"],["Morgan Stanley","Technology analyst intern, on portfolio optimization models for wealth management","2025"],["Fung Group, Georgia Tech","Machine learning intern, on graph networks that predict crystal structures","2024"]],Hf=[["Studied",[["Computer science at Georgia Tech, with a minor in FinTech"]]],["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Sl={mail:Of,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"],["R\xE9sum\xE9","https://krish-shar.github.io/Krish_Sharma_Resume.pdf"]]};var ht="#0b0c0d",Mt="#0b0c0d",Ci="#6a6e72";var ce=(n,e=0,t=1)=>n<e?e:n>t?t:n,Qe=(n,e,t)=>n+(e-n)*t,Mn=(n,e,t)=>(t=ce((t-n)/(e-n)),t*t*(3-2*t)),gt=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},on=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),av=n=>Math.pow(ce(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Vf=(n,e,t,i,s,r,a)=>1-Mn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),yr=n=>n,Gf=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),yh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),ov={black:[[.005,.005,.006],1.9,[1,1,1],0,yr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,yr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,yr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,yr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,yr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,Gf,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,Gf,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,yh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,yh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,yh,1,0]},Ri={},Wf=[.75,.5,.36];function lv(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Ri[i])return Ri[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,b,P]=ov[n];for(let _=0;_<t;_++)for(let h=0;h<t;h++){let M=(h+.5)/t*2-1,C=1-(_+.5)/t*2,E=Math.hypot(M,C),R=ce((1-E)*t/2);if(!R)continue;let A=u(Math.min(E,1))/(E||1),D=M*A,y=C*A,v=Math.sqrt(Math.max(0,1-D*D-y*y)),T=u===yr?0:.16,w=2*v*D+M*T,g=2*v*y+C*T,S=2*v*v-1,m=Math.max(S,.02),x=w/m,I=g/m,L=.055+.945*Math.pow(1-v,5),U=Mn(-.35,.35,S),F=.05+.1*Mn(.88,1,E),k=.05+.16*Math.pow(1-ce(S),2.6)+1.3*Math.pow(ce(1-Math.hypot((x+.35)*.62,(I-1.02)*1.05)),1.6)+7.6*Vf(x,I,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*Vf(x,I,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(k=Qe(F,k,U),d){let V=-.55*D+.75*y;k=Qe(.1,.8,Mn(-.62,.5,V))+.34*Mn(.8,.98,E)*Mn(.25,-.7,V),k+=2.6*Mn(.3,0,Math.hypot(D+.34,(y-.42)*1.25)),k*=Qe(1,.55,Mn(.92,1,E)*Mn(-.2,.6,V))}let O=(-.5*D+.6*y+.9*v)/1.19,W=(_*t+h)*4,G=b?1-.045*b*(.5+.5*Math.sin(C*34+Math.sin(M*3+C*2)*2.2))*Mn(1,.5,E):1;for(let V=0;V<3;V++)o[W+V]=av(c[V]*G*(P?.55+1.5*v*v:b?.16+.98*ce((O+Wf[V]*b)/(1+Wf[V]*b)):.42+.66*Math.max(0,O))+k*(d?.92:L*l)*f[V]);o[W+3]=R*255}return r.putImageData(a,0,0),Ri[i]=s}function cv(){if(Ri.shade)return Ri.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Ri.shade=n}function bt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(cv(),t+o*.75-a,i+o-a,a*2,a*2),Bt(n,e,t,i,s)}var Bt=(n,e,t,i,s)=>n.drawImage(lv(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function qf(n,e,t,i){if(!Ri.spill){let r=document.createElement("canvas"),a=gt(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Ri.spill=r}n.drawImage(Ri.spill,e-i,t-i,i*2,i*2)}function ji(n,e,t,i,s,r,a=ht){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function ti(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Ht=(n,e,t,i,s,r=Ci,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var El="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Tl=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var hv=Uint16Array.from({length:257},(n,e)=>Hn.toHalfFloat(e/256)),uv=Uint16Array.from({length:1024},(n,e)=>Hn.toHalfFloat(e/1024/256)),_r=null,Al=0;function Xf(){if(_r||Al>4)return _r;Al++;try{let n=document.createElement("canvas"),e=new Ji({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new $e},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new mt(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${xr} ${El} ${Tl}
      float body(float w){ float s=clamp((w-lo)/(hi-lo),0.,1.); return pow(s,.6); }
      // Around the magnet the rim breaks into spikes that point away from it
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; float w=v.x+v.y; if(m.w<.01) return w; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return w*(1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42)); }
      float high(vec2 p){ float w=field(p,.45), l=body(w); return deep*1.3*l; }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        if(a>0.){ float e=max(1.4,cell*.16), h=high(p); vec3 n=normalize(vec3(h-high(p+vec2(e,0.)),high(p+vec2(0.,e))-h,e)); vec3 r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); c=vec3(.005)+room(r,.8)*f*1.9; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Vt,r=new ct(new Gt(2,2),i);r.frustumCulled=!1,s.add(r),_r={canvas:n,r:e,u:t,scene:s,cam:new fi,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),_r=null})}catch{Al=9,_r=null}return _r}function Vn(n,e){let t=new Uint16Array(n*e*2),i=new wn(t,n,e,di,Tt);i.minFilter=i.magFilter=At;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:b=.6,unit:P=14,magnet:_=null,far:h=10,t:M=0}={}){let C=Xf(),E=Math.round(l*d),R=Math.round(f*d);if(!E||!R)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let D=r.getContext("2d"),y=D.createImageData(n,e);for(let v=0;v<s.length;v++)y.data[v*4+3]=255*Math.max(0,Math.min(1,(s[v]-p)/(b-p)*2));D.putImageData(y,0,0),a.drawImage(r,o,c,l,f);return}for(let D=0;D<s.length;D++){let y=s[D]<=0?0:s[D]>=1?255.999:s[D]*256,v=y|0;t[D*2]=hv[v],t[D*2+1]=uv[(y-v)*1024|0]}i.needsUpdate=!0,(E>C.w||R>C.h)&&(C.w=Math.max(C.w,E),C.h=Math.max(C.h,R),C.r.setSize(C.w,C.h,!1));let A=C.u;A.T.value=i,A.size.value.set(E,R),A.deep.value=u*d,A.lo.value=p,A.hi.value=b,A.unit.value=P,A.far.value=h*d,A.t.value=M,A.cell.value=E/n,_?A.m.value.set((_[0]-o)*d,(_[1]-c)*d,_[2]*d,_[3]):A.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,E,R),C.r.setScissor(0,0,E,R),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(Al=0),a.drawImage(C.canvas,0,C.h-R,E,R,o,c,l,f)},dispose(){i.dispose()}}}function Qi(n,e){let t=Xf();return t?((n>t.w||e>t.h)&&(t.w=Math.max(t.w,n),t.h=Math.max(t.h,e),t.r.setSize(t.w,t.h,!1)),t):null}function es(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i,s),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Ss=13;function $f(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,b=0,P=0,_=0,h=0,M=[],C=[0,0],E=n.preview?4:2,R=0,A=0,D=!1;function y(){let g=e>=t*.92,[S,m]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(b,4)];[s,r]=g?[S,m]:[m,S];let x=gt(E+b*31),I=new Set,L=new Set([0]),U=[0],F={0:-1},k=(O,W)=>W*s+O;for(;U.length;){let O=U[U.length-1],W=O%s,G=O/s|0,V=[[1,0],[-1,0],[0,1],[0,-1]].map(([X,j])=>[W+X,G+j]).filter(([X,j])=>X>=0&&j>=0&&X<s&&j<r&&!L.has(k(X,j)));if(!V.length){U.pop();continue}let[Y,ee]=V[x()*V.length|0],z=k(Y,ee);L.add(z),F[z]=O,I.add(Math.min(O,z)+":"+Math.max(O,z)),U.push(z)}M=[];for(let O=s*r-1;O>=0;O=F[O])M.unshift([O%s+.5,(O/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let O=0;O<r;O++)for(let W=0;W<s;W++)W<s-1&&!I.has(k(W,O)+":"+k(W+1,O))&&l.push([W+1,O,W+1,O+1]),O<r-1&&!I.has(k(W,O)+":"+k(W,O+1))&&l.push([W,O+1,W+1,O+1]);u=Array.from({length:21},(O,W)=>{let G=W*2.4,V=.075*Math.sqrt(W);return{x:.5+Math.cos(G)*V,y:.5+Math.sin(G)*V,vx:0,vy:0}}),d?.dispose(),d=Vn(s*Ss,r*Ss),p=null,h=0,R=0,A=0,v()}function v(){let g=n.preview,S=g?0:t>e?130:66,m=g?0:56;a=Math.min((e-(g?0:24)*2)/(s+(g?.55:.2)),(t-S-m)/(r+(g?.55:.2)),190),o=(e-a*s)/2,c=S+(t-S-m-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let I=f.getContext("2d");I.setTransform(i*a,0,0,i*a,o*i,c*i),I.lineCap="round",I.lineWidth=.13;for(let[L,U,F,k]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){I.shadowColor=L,I.shadowBlur=U*a*i,I.shadowOffsetX=F*a*i,I.shadowOffsetY=k*a*i,I.strokeStyle="#fdfdfc",I.beginPath();for(let[O,W,G,V]of l)I.moveTo(O,W),I.lineTo(G,V);I.stroke()}}function T(g){let m=g/3;for(let x=0;x<3;x++){for(let I of u){let L=0,U=0;if(p){let F=p[0]-I.x,k=p[1]-I.y,O=Math.hypot(F,k)||1e-6,W=15/(1+(O/.75)**2)*Math.min(1,O/.16);L=F/O*W,U=k/O*W}for(let F of u){if(I===F)continue;let k=F.x-I.x,O=F.y-I.y,W=Math.hypot(k,O)||1e-6;if(W<.42){let G=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;L+=k/W*G,U+=O/W*G}}I.vx=(I.vx+L*m)*Math.exp(-6.5*m),I.vy=(I.vy+U*m)*Math.exp(-6.5*m)}for(let I of u){I.x+=I.vx*m,I.y+=I.vy*m;for(let[L,U,F,k]of l){let O=F-L,W=k-U,G=ce(((I.x-L)*O+(I.y-U)*W)/(O*O+W*W)),V=I.x-L-O*G,Y=I.y-U-W*G,ee=Math.hypot(V,Y)||1e-6,z=.165;if(ee<z){I.x+=V/ee*(z-ee),I.y+=Y/ee*(z-ee);let X=(I.vx*V+I.vy*Y)/ee;X<0&&(I.vx-=X*V/ee,I.vy-=X*Y/ee)}}I.x=ce(I.x,.16,s-.16),I.y=ce(I.y,.16,r-.16)}}}let w=()=>{let g=0,S=0;for(let m of u)g+=m.x,S+=m.y;return[g/u.length,S/u.length]};return{size(g,S,m){let x=!l.length||g>=S*.92!=e>=t*.92;e=g,t=S,i=m,x?y():v()},step(g){if(_+=g,n.preview){let[S,m]=w();A<M.length-1&&Math.hypot(M[A][0]-S,M[A][1]-m)<.36&&A++;let x=M[A];p||=[S,m];let I=Math.hypot(x[0]-p[0],x[1]-p[1])||1;p[0]+=(x[0]-p[0])/I*Math.min(I,g*1.25),p[1]+=(x[1]-p[1])/I*Math.min(I,g*1.25)}else(C[0]||C[1])&&(p||=w(),p[0]=ce(p[0]+C[0]*g*2.6,0,s),p[1]=ce(p[1]+C[1]*g*2.6,0,r),D=!0);R+=((p?1:0)-R)*(1-Math.exp(-7*g)),h?(h+=g,p=[s-.5,r-.5],n.preview&&h>1.8&&(b=(b+1)%5,y())):D&&(P+=g),T(g),!h&&u.filter(S=>Math.hypot(S.x-s+.5,S.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(D=!1,n.tell?.(`${P.toFixed(1)} seconds. Tap for ${b<4?"a bigger maze":"another maze"}`,1e5)))},draw(g){let S=o+(s-.5)*a,m=c+(r-.5)*a;g.strokeStyle=Mt,g.lineWidth=a*.045,g.beginPath(),g.arc(S,m,a*(.3+.012*Math.sin(_*3)),0,7),g.stroke();let x=d.v,I=d.nx,L=d.ny;x.fill(0);let U=.105,F=Math.ceil(U*3*Ss);for(let O of u){let W=O.x*Ss-.5,G=O.y*Ss-.5,V=Math.round(W),Y=Math.round(G);for(let ee=Math.max(0,Y-F);ee<=Math.min(L-1,Y+F);ee++)for(let z=Math.max(0,V-F);z<=Math.min(I-1,V+F);z++){let X=((z-W)**2+(ee-G)**2)/(Ss*Ss);x[ee*I+z]+=Math.exp(-X/(U*U))}}for(let O=0;O<x.length;O++)x[O]&&(x[O]=x[O]/(x[O]+1.7));let k=p&&[o+p[0]*a,c+p[1]*a,a*.36,R];d.paint(g,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:k,far:a*.1,t:_*.5}),g.drawImage(f,0,0,e,t),k&&!h&&!n.preview&&(g.strokeStyle="rgba(11,12,13,.45)",g.lineWidth=1.2,g.beginPath(),g.arc(k[0],k[1],15,0,7),g.stroke())},down(g,S){if(h){h>.5&&(b++,b>4&&(E+=7),P=0,y(),n.tell?.("",0));return}D=!0,p=[(g-o)/a,(S-c)/a]},move(g,S){h||(p=[(g-o)/a,(S-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(D=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(g,S){let m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[g];m&&(C[m[0]]=S?m[1]:0),S&&h&&(g==="Enter"||g===" ")&&this.down(0,0)},read:()=>[P.toFixed(1),"seconds"],restart(){P=0,D=!1,y()},dispose(){d?.dispose()},peek:()=>({level:b,won:h,t:P,at:w().map(g=>+g.toFixed(2)),C:s,R:r,route:M}),lead(g,S){p=[g,S],D=!0}}}var Mr=1/90,_h=8.6;function Yf(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],b=null,P=null,_=0,h=0,M=null,C=0,E=0,R=[0,5];function A(m,x,I){let L=f[0],U=f[1],F=I?[[L,U]]:null;for(let k=0;k<640;k++){[L,U,m,x]=D(L,U,m,x),I&&k%3===0&&F.push([L,U]);let O=y(L,U);if(O)return I&&F.push([L,U]),{hit:O===1,t:k*Mr,path:F}}return{hit:!1,t:9,path:F}}function D(m,x,I,L){let U=0,F=0;for(let k of l){let O=k.x-m,W=k.y-x,G=O*O+W*W,V=k.m/(G*Math.sqrt(G));U+=O*V,F+=W*V}return I+=U*Mr,L+=F*Mr,[m+I*Mr,x+L*Mr,I,L]}function y(m,x){if((m-d[0])**2+(x-d[1])**2<.2)return 1;for(let I of l)if((m-I.x)**2+(x-I.y)**2<(I.r+.08)**2)return 2;return m<-5||x<-5||m>s+5||x>r+5?3:0}function v(){let m=s>=r,x=Math.min(4,1+(o+1>>1));for(let I=0;I<60;I++){let L=gt(c++),U=n.preview?.5:.24+L()*.5,F=.22+L()*.5;f=m?[s*.13,r*U]:[s*U,r*.8],d=m?[s*.87,r*F]:[s*F,r*.24],l=[];for(let O=0;O<x*12&&l.length<x;O++){let W=l.length?.22+L()*.6:.42+L()*.16,G=l.length?(L()-.5)*6:(L()-.5)*.7,V=d[0]-f[0],Y=d[1]-f[1],ee=Math.hypot(V,Y),z=.55+L()*.62,X=f[0]+V*W-Y/ee*G,j=f[1]+Y*W+V/ee*G;X<z+.4||j<z+.9||X>s-z-.4||j>r-z-.9||l.some(fe=>Math.hypot(fe.x-X,fe.y-j)<fe.r+z+.7)||Math.hypot(X-f[0],j-f[1])<z+1.1||Math.hypot(X-d[0],j-d[1])<z+.9||l.push({x:X,y:j,r:z,m:z*z*17})}if(l.length<x)continue;let k=0;u=null;for(let O=4.4;O<_h;O+=.95)for(let W=0;W<90;W++){let G=W/90*6.2831853,V=A(Math.cos(G)*O,Math.sin(G)*O);V.hit&&(k++,(!u||V.t>u.t)&&(u={t:V.t,q:G,s:O}))}if(k>2&&k<30&&u.t>1.4)break}u||={q:0,s:6},R=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],b=null,h=0,C=n.preview?.7:0,M=null,n.preview&&T()}function T(){let m=document.createElement("canvas");m.width=e*a,m.height=t*a;let x=m.getContext("2d");x.scale(a*i,a*i);let I=[];for(let L=0;L<150;L++){let U=u.q+L/150*6.2831853,F=A(Math.cos(U)*u.s,Math.sin(U)*u.s,!0);F.hit?I.push(F.path):ti(x,F.path,"rgba(11,12,13,.15)",.9/i)}for(let L of I)ti(x,L,Mt,1.4/i);M=m}function w(m,x){b={x:f[0],y:f[1],vx:m,vy:x,path:[[...f]],n:0},_++}let g=()=>{o++,_=0,v(),n.tell?.("Drag back and let go",3500)},S=()=>{let m=P[0]-P[2],x=P[1]-P[3],I=Math.hypot(m,x)||1e-6,L=Math.min(_h,I*3.1);return[m/I*L,x/I*L,I]};return{size(m,x,I){let L=!l.length||Math.abs(m/x-e/t)>.02;e=m,t=x,a=I,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,L?v():M&&T()},step(m){if(E+=m,h){h+=m,n.preview&&h>2.2&&(o=(o+1)%6,v());return}if(n.preview&&!b&&(C-=m)<0&&w(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!b)for(let x=0;x<Math.round(m/Mr*1.15)+1;x++){[b.x,b.y,b.vx,b.vy]=D(b.x,b.y,b.vx,b.vy),b.n++%3===0&&b.path.push([b.x,b.y]);let I=y(b.x,b.y);if(I||b.n>1500){b.path.push([b.x,b.y]),p.push(b.path),p.length>14&&p.shift(),I===1?(h=.001,n.preview||(T(),n.tell?.(`${_===1?"First shot":_+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),b=null;break}}},draw(m){M&&(m.globalAlpha=n.preview?1:ce(h*1.6),m.drawImage(M,0,0,e,t),m.globalAlpha=1),m.save(),m.scale(i,i);let x=1.2/i;p.forEach((L,U)=>ti(m,L,h&&U===p.length-1?Mt:`rgba(11,12,13,${n.preview?0:.1+.22*(U+1)/p.length})`,h&&U===p.length-1?2.2/i:x)),b&&ti(m,b.path,ht,1.6/i);for(let L of l)bt(m,"black",L.x,L.y,L.r);let I=.4+.05*Math.sin(E*3);if(m.strokeStyle=Mt,m.lineWidth=x,m.beginPath(),m.arc(d[0],d[1],I,0,7),m.stroke(),bt(m,"steel",d[0],d[1],.2),P){let[L,U,F]=S(),k=f[0],O=f[1],W=L,G=U;m.fillStyle=ht;for(let Y=0;Y<80;Y++)[k,O,W,G]=D(k,O,W,G),Y%6===5&&(m.globalAlpha=1-Y/90,m.beginPath(),m.arc(k,O,.045,0,7),m.fill());m.globalAlpha=1;let V=Math.min(1,2.8/F);ti(m,[f,[f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V]],ht,1.4/i),bt(m,"steel",f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V,.17)}else b||bt(m,"steel",f[0],f[1],.17);m.strokeStyle="rgba(11,12,13,.35)",m.lineWidth=x,m.beginPath(),m.arc(f[0],f[1],.32,0,7),m.stroke(),b&&Bt(m,"steel",b.x,b.y,.17),m.restore()},down(m,x){if(h)return g();b||(P=[m/i,x/i,m/i,x/i])},move(m,x){P&&(P[2]=m/i,P[3]=x/i)},up(){if(!P)return;let[m,x,I]=S();P=null,I>.3&&w(m,x)},key(m,x){if(x){if(h){(m==="Enter"||m===" ")&&g();return}if(!b){if(m==="Enter"||m===" ")return P=null,w(Math.cos(R[0])*R[1],Math.sin(R[0])*R[1]);if(m==="ArrowLeft"&&(R[0]-=.05),m==="ArrowRight"&&(R[0]+=.05),m==="ArrowUp"&&(R[1]=Math.min(_h,R[1]+.2)),m==="ArrowDown"&&(R[1]=Math.max(2,R[1]-.2)),m.startsWith("Arrow")){let I=R[1]/3.1;P=[Math.cos(R[0])*I,Math.sin(R[0])*I,0,0]}}}},read:()=>[_,_===1?"shot":"shots"],restart(){o=0,_=0,c=3+Math.floor(E*7),v()},peek:()=>({level:o,shots:_,won:h,best:u,planets:l.length}),win(){w(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var Wn=7,qn=6,Gn=(n,e)=>n*qn+e;function Zf(n,e,t){let i=n[Gn(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=Wn||d>=qn||n[Gn(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function fv(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(Wn),a=0,o=d=>{d.kids=[];for(let u=0;u<Wn;u++)r[u]<qn&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let _=0;_<Wn;_++){let h=0;for(;h<qn&&s[Gn(_,h)];)h++;r[_]=h}let d=i,u=e,p=0,b=[i];for(;d.kids||o(d),!!d.kids.length;){let _=null,h=-1e9,M=Math.log(d.n+1);for(let C of d.kids){let E=C.n?C.w/C.n+1.15*Math.sqrt(M/C.n):1e3+t();E>h&&(h=E,_=C)}if(s[Gn(_.c,r[_.c])]=u,r[_.c]++,b.push(_),_.over||_.n===0&&Zf(s,_.c,r[_.c]-1)){_.over=1,p=u;break}if(u=-u,_.n===0){p=l(u);break}d=_}let P=e;for(let _=0;_<b.length;_++){let h=b[_];h.n++,_&&(h.w+=p===P?1:p?0:.5,P=-P)}a++}function l(d){for(;;){let u=0;for(let _=0;_<Wn;_++)r[_]<qn&&u++;if(!u)return 0;let p=t()*u|0,b=0;for(;!(r[b]<qn&&p--===0);b++);s[Gn(b,r[b])]=d;let P=r[b]++;if(f(b,P,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[Gn(d,u-1)]===p&&s[Gn(d,u-2)]===p&&s[Gn(d,u-3)]===p)return!0;for(let b=-1;b<2;b++){let P=1;for(let _=d+1,h=u+b;_<Wn&&h>=0&&h<qn&&s[Gn(_,h)]===p;_++,h+=b)P++;for(let _=d-1,h=u-b;_>=0&&h>=0&&h<qn&&s[Gn(_,h)]===p;_--,h-=b)P++;if(P>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(Wn);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function Jf(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,b=new Float32Array(Wn),P=new Float32Array(Wn),_=.5,h=0,M=0,C=0,E=0,R=!1,A=gt(n.preview?21:Date.now()&65535),D=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,P.fill(0),_=.5,C=0,h=n.preview?.5:0};D();let y=T=>{let w=0;for(;w<qn&&o[Gn(T,w)];)w++;return w<qn?w:-1};function v(T,w){let g=y(T);if(g<0)return!1;o[Gn(T,g)]=w,c.push({c:T,r:g,who:w,y:-1.1,v:0});let S=Zf(o,T,g);return S?u={who:w,L:S,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-w,h=0,u&&!n.preview&&(u.who===1&&(E=Math.min(E+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,w){t=T,i=w;let g=n.preview;s=Math.min(t/(g?8.6:8.2),i/(g?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=g?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){M+=T;for(let x of c){let I=qn-1-x.r;(x.y<I||x.v)&&(x.v+=46*T,x.y+=x.v*T,x.y>I&&(x.y=I,x.v=x.v>5?-x.v*.28:0))}for(let x=0;x<Wn;x++)b[x]+=(P[x]-b[x])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&D();return}if(!(n.preview||l===-1))return;h+=T,f||=fv(o,l,A);let g=n.preview?900:e[E],S=performance.now();for(;f.count<g*ce(h/.9)&&performance.now()-S<(n.preview?1.5:9);)f.run(25);P.set(f.share()),C=f.count;let m=f.move;if(m&&l===-1&&(_=m.w/m.n),h>(n.preview?1.15:1.05)&&f.count>=g){let x=m.c;f=null,v(x,l)}},draw(T){let w=x=>a-(qn-1-x)*s,g=x=>r+x*s,S=s*.43;T.lineCap="round";for(let x=0;x<Wn;x++){let I=!n.preview&&!u&&l===1&&x===p;T.strokeStyle=I?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(g(x),w(0)-s*.62),T.lineTo(g(x),a+s*.62),T.stroke()}T.strokeStyle=ht,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&y(p)>=0&&(T.globalAlpha=.38,Bt(T,"steel",g(p),w(0)-s*1.02,S),T.globalAlpha=1);for(let x of c)u?.who&&u.t>.45&&!u.L.some(([I,L])=>I===x.c&&L===x.r)&&(T.globalAlpha=.22),bt(T,x.who===1?"steel":"black",g(x.c),w(x.y),S),T.globalAlpha=1;let m=a+s*.62+s*.16;for(let x=0;x<Wn;x++){let I=b[x];T.fillStyle=I>.02&&I===Math.max(...b)?ht:"rgba(11,12,13,.28)",T.fillRect(g(x)-s*.2,m,s*.4,Math.max(1,I*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(R=!u,u){u.t>.5&&(D(),n.tell?.("",0));return}p=ce(Math.round((T-r)/s),0,6)},move(T){p=ce(Math.round((T-r)/s),0,6)},up(){R&&!u&&l===1&&v(p,1),R=!1},key(T,w){w&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?D():l===1&&v(p,1)))},read:()=>[`${Math.round(_*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:D,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:E})}}var Il=9.8,ca=.62,ha=.62,Kf=.6,Rl=.6;function dv(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(Kf+Rl)*ca,l=Rl*ha*a,f=ca*a,d=ha,u=-Rl*ha*r*r*o+(Kf+Rl)*(Il*Math.sin(t)-e*Math.cos(t)),p=ca*i*i*o+Il*Math.sin(s)-e*Math.cos(s),b=c*d-l*f;return[(u*d-l*p)/b,(c*p-f*u)/b]}var jf=(n,e)=>{let[t,i]=dv(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Cl=(n,e,t)=>{let i=jf(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=jf(s,e);return n.map((a,o)=>a+r[o]*t)},Mh=null;function pv(){if(Mh)return Mh;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let b=Cl(u,0,n),P=Cl(p,0,n);for(let _=0;_<6;_++)i[_][d]=(b[_]-P[_])/2/t}let a=Cl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((b,P)=>p.reduce((_,h,M)=>_+h*u[M][P],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,b)=>u===b?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((M,C,E)=>M+C*a[E],0)),p=r+a.reduce((h,M,C)=>h+M*u[C],0),b=o(l,i),P=e.map((h,M)=>a.reduce((C,E,R)=>C+E*b[R][M],0));f=P.map(h=>h/p);let _=o(c,b).map((h,M)=>h.map((C,E)=>C-P[M]*f[E]+(M===E?s[M]:0)));l=_.map((h,M)=>h.map((C,E)=>(C+_[E][M])/2))}return Mh=f}function Qf(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,b=0,P=0,_=pv(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(M,C){e=M,t=C},lanes(){let M=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:M?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(M){if(b+=M,d&&(d+=M),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*M));return}d||(a+=M),p-=M,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*M),P&&(l=ce(l+P*M*2.6,-1.12,1.12));let C=Math.max(1,Math.round(M*240)),E=M/C,R=.26+.44*Mn(0,30,a);for(let A=0;A<C;A++){let D=0;for(let y=0;y<6;y++)D-=_[y]*r[y];if(r=Cl(r,ce(D,-60,60),E),s.down)s.v*=1-5*E,s.p+=Il*Math.sin(s.a)/s.L*E,Math.abs(s.a)<1.52&&(s.a+=s.p*E);else{let y=ce((l-s.x)*190-s.v*25,-46,46);s.v+=y*E,s.x+=s.v*E,s.p+=(Il*R*Math.sin(s.a)-y*Math.cos(s.a))/s.L*E-s.p*.12*E,s.a+=s.p*E}}(r.some(A=>!(Math.abs(A)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*Mn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(M){let[C,E]=this.lanes(),R=m=>{M.strokeStyle="rgba(11,12,13,.8)",M.lineWidth=1,M.beginPath(),M.moveTo(m.cx-m.half*m.S*1.06,m.y),M.lineTo(m.cx+m.half*m.S*1.06,m.y),M.stroke()},A=(m,x)=>{let I=m.cx+x*m.S,L=m.S*.16;return ji(M,I-L,m.y-m.S*.08,I+L,m.y-m.S*.08,m.S*.15),[I,m.y-m.S*.1]};if(C){R(C);let[m,x]=A(C,s.x),I=s.L*C.S*.86,L=m+Math.sin(s.a)*I,U=Math.min(C.y-C.S*.1,x-Math.cos(s.a)*I);ji(M,m,x,L,U,C.S*.062),Bt(M,"steel",L,U,C.S*.135),Ht(M,"You",C.cx,C.y+32,17,ht,"center")}R(E);let[D,y]=A(E,ce(r[0],-1.1,1.1)),v=E.S*(n.preview?1:.98),T=D+Math.sin(r[2])*ca*v,w=y-Math.cos(r[2])*ca*v,g=T+Math.sin(r[4])*ha*v,S=w-Math.cos(r[4])*ha*v;ji(M,D,y,T,w,E.S*.062),ji(M,T,w,g,S,E.S*.062),Bt(M,"steel",T,w,E.S*.075),Bt(M,"black",g,S,E.S*.135),n.preview||Ht(M,"The computer",E.cx,E.y+32,17,ht,"center")},down(M){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=M},move(M){let C=this.lanes()[0];C&&f!==null&&(l=ce(l+(M-f)/C.S,-1.12,1.12)),f=M},up(){n.touch&&(f=null)},key(M,C){M==="ArrowLeft"&&(P=C?-1:0),M==="ArrowRight"&&(P=C?1:0),C&&P&&(c=!0),C&&(M===" "||M==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(M=>+M.toFixed(3)),a:+s.a.toFixed(3)})}}var Es=[-1.35,-.75,-.35,0,.35,.75,1.35],mv=Es.length+1,ua=6,bh=(mv+1)*ua+(ua+1)*2,ni=5.2,Pl=46;function Ll(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let M=u[h],C=u[(h+1)%u.length];p.push(p[h]+Math.hypot(C[0]-M[0],C[1]-M[1]))}let b=p[u.length],P=[],_=0;for(let h=0;h<s;h++){let M=h/s*b;for(;p[_+1]<M;)_++;let C=(M-p[_])/(p[_+1]-p[_]||1),E=u[_],R=u[(_+1)%u.length];P.push([E[0]+(R[0]-E[0])*C,E[1]+(R[1]-E[1])*C])}return[P,b]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,b)=>{let P=i[(b+s-1)%s],_=i[(b+1)%s];return[(P[0]+p[0]*2+_[0])/4,(P[1]+p[1]*2+_[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((ni+3)/o);for(let u=0;u<s;u++){let p=i[u],b=i[(u+1)%s],P=b[0]-p[0],_=b[1]-p[1],h=P*P+_*_||1,M=Math.round(p[0]/o),C=Math.round(p[1]/o);for(let E=Math.max(0,C-d);E<=Math.min(l-1,C+d);E++)for(let R=Math.max(0,M-d);R<=Math.min(c-1,M+d);R++){let A=R*o-p[0],D=E*o-p[1],y=ce((A*P+D*_)/h),v=Math.hypot(A-P*y,D-_*y);v<f[E*c+R]&&(f[E*c+R]=v)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let b=u|0,P=p|0,_=u-b,h=p-P,M=P*c+b;return(f[M]*(1-_)+f[M+1]*_)*(1-h)+(f[M+c]*(1-_)+f[M+c+1]*_)*h}}}function ed(n,e){let t=n>=e;return Ll([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var gv=n=>Ll([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function xv(n,e,t=5,i){let s=gt(t),r=new Float32Array(ua),a=new Float32Array(Es.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:bh},()=>on(s)*.9),b=h=>{let M=n.p[0],C=n.p[2];return{w:h,x:M[0],y:M[1],a:Math.atan2(C[1]-M[1],C[0]-M[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Es.length)}};c=Array.from({length:e},(h,M)=>b(i?.[M%i.length]||p())),d=c[0];function P(h,M){for(let v=0;v<Es.length;v++){let T=h.a+Es[v],w=Math.cos(T),g=Math.sin(T),S=0;for(let m=0;m<16&&S<Pl;m++){let x=ni-n.at(h.x+w*S,h.y+g*S);if(x<.3)break;S+=Math.max(.5,x*.95)}a[v]=Math.min(S,Pl)/Pl}h.feel.set(a);let C=h.w,E=0;for(let v=0;v<ua;v++){let T=C[E++];for(let w=0;w<Es.length;w++)T+=C[E++]*a[w]*2.4;T+=C[E++]*h.v/30,r[v]=Math.tanh(T)}let R=C[E++],A=C[E++];for(let v=0;v<ua;v++)R+=C[E++]*r[v],A+=C[E++]*r[v];R=Math.tanh(R),A=Math.tanh(A+.4),h.v=ce(h.v+((A>0?A*20:A*34)-h.v*.42)*M,0,40),h.a+=R*3.1*M*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*M,h.y+=Math.sin(h.a)*h.v*M;let D=0,y=1e9;for(let v=-4;v<=7;v++){let T=n.p[(h.i+v+n.n)%n.n],w=(T[0]-h.x)**2+(T[1]-h.y)**2;w<y&&(y=w,D=v)}h.i=(h.i+D+n.n)%n.n,h.went+=D,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=M,(n.at(h.x,h.y)>ni-.7||h.idle>2.2)&&(h.out=.001)}function _(){c.sort((E,R)=>R.went-E.went);let h=c.slice(0,Math.max(4,e*.16|0)),M=h.slice(0,Math.max(2,e*.07|0)).map(E=>E.w),C=h[0].went<n.n*.9;for(;M.length<e;){if(M.length>e*.94&&C){M.push(p());continue}let E=h[s()*s()*h.length|0].w,R=h[s()*h.length|0].w,A=new Float32Array(bh),D=s()<.4,y=s()<.5?.1:.35;for(let v=0;v<bh;v++)A[v]=(D&&s()<.5?R[v]:E[v])+(s()<.3?on(s)*y:0);M.push(A)}o++,l=0,f=0,c=M.map(b),d=c[0]}return{step(h){l+=h;let M=0;for(let C of c){if(C.out){C.out+=h;continue}P(C,h),C.out||M++,C.went>f&&(f=C.went,C!==d&&(d.out||C.went>d.went+4)&&(d=C))}u=Math.max(u,f/n.n),(!M||l>34||f>n.n*3)&&_()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((M,C)=>C.went-M.went).slice(0,h).map(M=>M.w)}}function td(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,b=h=>{a=h,o=xv(a,n.preview||n.touch?36:48,7,u),P()};function P(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([R,A],D)=>D?h.lineTo(R,A):h.moveTo(R,A)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=ni*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[M,C]=[a.p[1],a.p[3]],E=Math.atan2(C[1]-M[1],C[0]-M[0]);h.save(),h.translate(...M),h.rotate(E),h.fillStyle=ht,h.fillRect(-.18,-ni,.36,ni*2),h.restore()}function _(h,M,C){h.save(),h.translate(M.x,M.y),h.rotate(M.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,M,C){let E=h/M,R=e/t;e=h,t=M,l=C;let A=n.preview?0:1,D=n.preview?Math.max(0,(t-e)/2):t>e?118:70,y=A*50,v=e,T=t-D-y;!a||Math.abs(E-R)>.02?(r=v>=T?100:100*T/v,s=v>=T?100*v/T:100,n.preview&&(s=r=96),p=null,i=v/s,this.top=D,b(n.preview?gv(96):ed(s,r))):(i=v/s,P()),this.top=D},step(h){let M=n.preview?3:d;for(let C=0;C<M;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=ce(.3-C.out*.05,.07,.3),_(h,C,ht));h.globalAlpha=1;let M=o.lead;M&&!M.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Es.forEach((C,E)=>{let R=M.feel[E]*Pl;h.beginPath(),h.moveTo(M.x,M.y),h.lineTo(M.x+Math.cos(M.a+C)*R,M.y+Math.sin(M.a+C)*R),h.stroke()}));for(let C of o.cars)!C.out&&C!==M&&_(h,C,ht);M&&!M.out&&_(h,M,Mt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=ni*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,E],R)=>R?h.lineTo(C,E):h.moveTo(C,E)),h.stroke()),h.restore()},down(h,M){f=[[h/i,(M-this.top)/i]]},move(h,M){if(!f)return;let C=f[f.length-1],E=[ce(h/i,ni+1,s-ni-1),ce((M-this.top)/i,ni+1,r-ni-1)];Math.hypot(E[0]-C[0],E[1]-C[1])>1.5&&f.push(E)},up(){let h=f;if(f=null,!h)return;let M=0;for(let C=1;C<h.length;C++)M+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);M>110?(p=h.slice(1),b(Ll(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):M>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){b(p?Ll(p,s,r):ed(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var vv=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],fa=[2.2,1.6,.6,.45,.6,.45],wh=15,da=12,sd=4,Nb=(wh+1)*da+(da+1)*sd,Ii=240,yv=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},Ts=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,nd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),id=n=>n/(1+(n<0?-n:n));function rd(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(wh),c=new Float64Array(da),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,b=[0,0,0,0,0],P=0,_=1/Ii,h=(R,A)=>yv(e[A]-e[R],t[A]-t[R]),M=(R,A,D)=>{let y=e[A]-e[R],v=t[A]-t[R],T=y*y+v*v,w=D/T;r[A]-=v*w,a[A]+=y*w,r[R]+=v*w,a[R]-=y*w};function C(R){let A=(e[0]-i[0])*Ii,D=(t[0]-s[0])*Ii,[y,v,T,w,g]=R,S=Ii/4,m=0;o[0]=y*2,o[1]=Ts(y-b[0])*S*.25,o[2]=(t[0]-.9)*4,o[3]=A*.6,o[4]=D*.5,o[5]=v,o[6]=T,o[7]=w,o[8]=g,o[9]=(v-b[1])*S*.1,o[10]=(w-b[3])*S*.1,o[11]=f[0],o[12]=f[1],o[13]=nd(d*1.35),o[14]=nd(d*1.35+.25);for(let x=0;x<da;x++){let I=n[m++];for(let L=0;L<wh;L++)I+=n[m++]*o[L];c[x]=id(I)*1.6}for(let x=0;x<sd;x++){let I=n[m++];for(let L=0;L<da;L++)I+=n[m++]*c[L];l[x]=id(I)}for(let x=0;x<5;x++)b[x]=R[x]}function E(){let R=Ts(h(0,1)-1.57079637),A=h(0,2),D=h(2,3),y=h(0,4),v=h(4,5),T=Ts(A+1.57079637-R),w=Ts(D-A),g=Ts(y+1.57079637-R),S=Ts(v-y);u%4===0&&C([R,T,w,g,S]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*fa[F];let m=(F,k,O,W,G,V,Y)=>{let ee=Ts(O-W)*Ii,z=G*(k-O)-V*ee;return z=z>Y?Y:z<-Y?-Y:z,P+=(z<0?-z:z)*(ee<0?-ee:ee)*_,z},x=m(0,.25+l[0]*1.1,T,E.h1??T,70,3.2,34),I=m(1,-.55+l[1]*.75,w,E.k1??w,60,2.4,28),L=m(2,.25+l[2]*1.1,g,E.h2??g,70,3.2,34),U=m(3,-.55+l[3]*.75,S,E.k2??S,60,2.4,28);E.h1=T,E.k1=w,E.h2=g,E.k2=S,M(0,2,x-I),M(0,1,-(x+L)),M(2,3,I),M(0,4,L-U),M(4,5,U);for(let F=0;F<6;F++){let k=e[F]+(e[F]-i[F])*.9995+r[F]/fa[F]*_*_,O=t[F]+(t[F]-s[F])*.9995+a[F]/fa[F]*_*_;i[F]=e[F],s[F]=t[F],e[F]=k,t[F]=O}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[k,O,W]of vv){let G=e[O]-e[k],V=t[O]-t[k],Y=Math.sqrt(G*G+V*V)||1e-6,ee=1/fa[k],z=1/fa[O],X=(Y-W)/Y/(ee+z);e[k]+=G*X*ee,t[k]+=V*X*ee,e[O]-=G*X*z,t[O]-=V*X*z}for(let k=0;k<6;k++)if(t[k]<0){let O=-t[k];t[k]=0;let W=e[k]-i[k],G=O*1.1+12e-5;e[k]=W>G?e[k]-G:W<-G?e[k]+G:i[k],s[k]<0&&(s[k]=0),k===3&&(f[0]=1),k===5&&(f[1]=1)}}d+=_,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:E,shove(R){i[0]-=R/Ii,i[1]-=R*1.2/Ii},get t(){return d},get down(){return p},get work(){return P}}}var ad=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function od(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:rd(ad[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=R=>[f.x[R]*d,-f.y[R]*d],[b,P]=p(0),[_,h]=p(1),M=(R,A,D,y)=>ji(l,...p(R),...p(A),D*u,y);M(0,4,.105*d,"#2b2d30"),M(4,5,.085*d,"#2b2d30");let C=Qe(b,_,.8),E=Qe(P,h,.8);ji(l,b,P,C,E,.17*d*u),M(0,2,.115*d,Mt),M(2,3,.092*d,Mt),Bt(l,"black",_+(_-b)*.12,h+(h-P)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Ii);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,b=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((P,_)=>{let h=d+p*(_+1)-(n.preview?t*.2:p*.12),M=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*_-b*.3,e,p+b*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(P.cam-M/b)-1,E=P.cam+(e-M)/b+1;l.strokeStyle="rgba(11,12,13,.4)";for(let R=Math.max(0,C);R<E;R++){let A=M+(R-P.cam)*b;l.beginPath(),l.moveTo(A,h),l.lineTo(A,h+(R%5?4:9)),l.stroke(),R%5===0&&!n.preview&&p>84&&Ht(l,R+" m",A+5,h+14,12)}if(l.translate(M+(P.b.x[0]-P.cam)*b-P.b.x[0]*b,h),c(l,P.b,b,1),l.restore(),!n.preview){let R=e>700?ce(e*.024,18,40):18,A=`${Math.max(0,P.b.x[0]).toFixed(1)} m`;p<90?(Ht(l,r[P.k],R,h-11,17,ht),Ht(l,A,R+96,h-11,15)):(Ht(l,r[P.k],R,h-p*.3,p>110?22:17,ht),Ht(l,A,R,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=ce(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var ld=5,_v=.5,Mv=.5,Dl=1024/6.2831853,cd=Float32Array.from({length:1024},(n,e)=>Math.cos(e/Dl)),hd=Float32Array.from({length:1024},(n,e)=>Math.sin(e/Dl));function ud(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,b=[],P=null,_=1,h=0,M=gt(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,w])=>[T*e,w*t]);function E(){o.fill(0);for(let T=0;T<p;T++)R(T);A()}function R(T){f[T]=2+M()*(r-5),d[T]=2+M()*(a-5),u[T]=M()*1024}function A(){for(let T=0;T<a;T++)for(let w=0;w<r;w++){let g=Math.max(0,1-Math.min(w,r-1-w)/20),S=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+w]=-26*(g*g+S*S)}for(let[T,w]of b){let g=T/_,S=w/_;for(let m=Math.max(0,S-90|0);m<Math.min(a,S+90);m++)for(let x=Math.max(0,g-90|0);x<Math.min(r,g+90);x++)l[m*r+x]+=1.5*Math.exp(-Math.hypot(x-g,m-S)/25)}}function D(){let T=.10055555555555556;for(let g=1;g<a-1;g++){let S=g*r,m=o[S-r]+o[S]+o[S+r],x=o[S-r+1]+o[S+1]+o[S+r+1];for(let I=1;I<r-1;I++){S++;let L=o[S-r+1]+o[S+1]+o[S+r+1];c[S]=(m+x+L)*T,m=x,x=L}}let w=o;o=c,c=w}let y=(T,w,g)=>{g&=1023;let S=T+cd[g]*ld|0,m=w+hd[g]*ld|0;if(S<1||m<1||S>=r-1||m>=a-1)return-40;let x=m*r+S;return o[x]+l[x]};function v(){let T=_v*Dl|0,w=Mv*Dl;for(let g=p*.002;g>0;g--)(g>=1||M()<g)&&R(M()*p|0);for(let g=0;g<p;g++){let S=u[g]|0,m=f[g],x=d[g],I=y(m,x,S),L=y(m,x,S-T),U=y(m,x,S+T);I<L||I<U?S+=L>U?-w:L<U||M()<.5?w:-w:S+=(M()-.5)*26,S&=1023;let F=m+cd[S]*.95,k=x+hd[S]*.95;(F<1||k<1||F>=r-1||k>=a-1)&&(S=M()*1024|0,F=m,k=x),f[g]=F,d[g]=k,u[g]=S;let O=(k|0)*r+(F|0);o[O]=Math.min(2,o[O]+.8)}for(let g of b){let S=g[0]/_|0,m=g[1]/_|0;for(let x=-3;x<=3;x++)for(let I=-3;I<=3;I++)if(I*I+x*x<10&&S+I>0&&S+I<r&&m+x>0&&m+x<a){let L=(m+x)*r+S+I;o[L]=Math.min(6,o[L]+1.2)}}}return{size(T,w,g){let S=n.preview?0:w>T?140:84,m=!n.preview&&w<500?34:0,x=e,I=t,L=r&&Math.abs(T-e)+Math.abs(w-S-m-t)<4;if(e=T,t=w-S-m,i=S,s=g,L)return;let U=n.preview?34e3:n.touch?46e3:92e3;_=Math.sqrt(e*t/U),r=Math.ceil(e/_)+1,a=Math.ceil(t/_)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=U*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),P?.dispose(),P=Vn(r,a),b=b.length?b.map(([F,k])=>[F/x*e,k/I*t]):C(),E()},step(){h++,v(),D(),n.preview&&h%1500===0&&E()},draw(T){let w=P.v;for(let g=0;g<w.length;g++){let S=o[g];w[g]=S/(S+1.1)}P.paint(T,0,i,r*_,a*_,s,{deep:_*3.4,lo:.26,hi:.66,far:_*2.8});for(let[g,S]of b)bt(T,"steel",g,S+i,n.preview?e*.024:n.touch?10:12)},down(T,w){w-=i;let g=b.findIndex(S=>Math.hypot(S[0]-T,S[1]-w)<24);g>=0&&b.length>2?b.splice(g,1):g<0&&b.length<24&&b.push([ce(T,26,e-26),ce(w,26,t-26)]),A()},read:()=>[b.length,"pieces of food"],restart(){b=C(),E()},dispose(){P?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:b.length})}}var tt=72,Eh=24,xi=Eh*2,xt=32,fd=160,ts=xi*xt+xt+xt*xt+xt+xt+1,bv={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function Sh(n){let e=gt(n),t=new Float32Array(ts),i=new Float32Array(ts),s=new Float32Array(ts),r=new Float32Array(ts),a=Float32Array.from({length:Eh*2},()=>on(e)*5.2),o=new Float32Array(xi),c=new Float32Array(xt),l=new Float32Array(xt),f=new Float32Array(xt),d=new Float32Array(xt),u=xi*xt+xt,p=u+xt*xt+xt,b=0;for(let h=0;h<xi*xt;h++)t[h]=on(e)*.2;for(let h=0;h<xt*xt;h++)t[u+h]=on(e)*.25;for(let h=0;h<xt;h++)t[p+h]=on(e)*.2;t[ts-1]=-1.5;function P(h,M){h=h*2-1,M=M*2-1;for(let E=0;E<Eh;E++){let R=a[E*2]*h+a[E*2+1]*M;o[E*2]=Math.sin(R),o[E*2+1]=Math.cos(R)}for(let E=0;E<xt;E++){let R=t[xi*xt+E],A=E*xi;for(let D=0;D<xi;D++)R+=t[A+D]*o[D];c[E]=R>0?R:R*.05}let C=t[ts-1];for(let E=0;E<xt;E++){let R=t[u+xt*xt+E],A=u+E*xt;for(let D=0;D<xt;D++)R+=t[A+D]*c[D];l[E]=R>0?R:R*.05,C+=t[p+E]*l[E]}return 1/(1+Math.exp(-C))}function _(h,M){r.fill(0);for(let A=0;A<fd;A++){let D,y,v;M.length&&A%3===0?(v=M[e()*M.length|0],D=v%tt,y=v/tt|0):(D=e()*tt|0,y=e()*tt|0,v=y*tt+D);let T=(P((D+.5)/tt,(y+.5)/tt)-h[v])/fd;f.fill(0);for(let w=0;w<xt;w++){let g=T*t[p+w]*(l[w]>0?1:.05);r[p+w]+=T*l[w],r[u+xt*xt+w]+=g;let S=u+w*xt;for(let m=0;m<xt;m++)r[S+m]+=g*c[m],f[m]+=g*t[S+m]}r[ts-1]+=T;for(let w=0;w<xt;w++){let g=f[w]*(c[w]>0?1:.05);r[xi*xt+w]+=g;let S=w*xi;for(let m=0;m<xi;m++)r[S+m]+=g*o[m]}}b++;let C=1-.9**b,E=1-.995**b,R=.006/(1+b/1500);for(let A=0;A<ts;A++)i[A]=i[A]*.9+r[A]*.1,s[A]=s[A]*.995+r[A]*r[A]*.005,t[A]-=R*i[A]/C/(Math.sqrt(s[A]/E)+1e-7)}return{ask:P,teach:_,get t(){return b}}}function dd(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(tt*tt),o=[],c=0,l=new Float32Array(tt*tt),f=new Float32Array(tt*tt),d=0,u=null,p=!1,b=0,P=0,_=3,h=Vn(tt,tt),M=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=tt;let E=C.getContext("2d",{willReadFrequently:!0});function R(){E.clearRect(0,0,tt,tt),E.save(),E.scale(tt,tt);for(let w of s)ti(E,w.length>1?w:[w[0],[w[0][0]+.002,w[0][1]]],"#000",.085);E.restore();let T=E.getImageData(0,0,tt,tt).data;o=[];for(let w=0;w<tt*tt;w++)a[w]=T[w*4+3]/255,a[w]>.4&&o.push(w)}let A=new Float32Array(tt*tt),D=(T,w)=>{for(let g=0;g<tt;g++)for(let S=0;S<tt;S++){let m=g*tt+S,x=S?-1:0,I=S<tt-1?1:0,L=g?-tt:0,U=g<tt-1?tt:0;w[m]=(T[m]*4+(T[m+x]+T[m+I]+T[m+L]+T[m+U])*2+T[m+x+L]+T[m+I+L]+T[m+x+U]+T[m+I+U])/16}},y=T=>{s=bv[T].map(w=>w.map(g=>g.slice())),R(),r=Sh(_++),l.fill(0),P=0},v=()=>{let T=0,w=0;for(let g=0;g<tt*tt;g++){let S=l[g]>.5,m=a[g]>.5;S&&m&&T++,(S||m)&&w++}d=w?T/w:0};return y(n.preview?"star":"k"),p=!0,{size(T,w,g){e=T,t=w,i=g},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,w=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-w-14,(t-w)/2+16,w],[e/2+14,(t-w)/2+16,w]]:[[(e-w)/2,152,w],[(e-w)/2,152+w+40,w]]},step(T){P+=T;let w=performance.now(),g=n.preview?1.6:7,S=n.preview?1:6;if(!u)for(let L=0;L<S&&performance.now()-w<g;L++)r.teach(a,o);let m=n.preview?7:14;for(let L=0;L<m;L++){let U=c;for(let F=0;F<tt;F++)l[U*tt+F]=r.ask((F+.5)/tt,(U+.5)/tt);c=(c+1)%tt,c||v()}let x=h.v,I=1-Math.exp(-10*T);for(let L=0;L<tt*tt;L++)f[L]+=(l[L]-f[L])*I;D(f,A),D(A,x),D(x,A),D(A,x),n.preview&&P>11&&y(M[++b%M.length])},draw(T){let[w,g]=this.boxes();if(w){for(let[S,m,x]of[w,g])T.fillStyle="#ebebe8",T.fillRect(S,m,x,x);T.save(),T.beginPath(),T.rect(w[0],w[1],w[2],w[2]),T.clip(),T.translate(w[0],w[1]),T.scale(w[2],w[2]);for(let S of s)ti(T,S.length>1?S:[S[0],[S[0][0]+.002,S[0][1]]],Mt,.085);T.restore(),Ht(T,"Yours. Draw here",w[0],w[1]+w[2]+26,16,ht),Ht(T,"The network\u2019s",g[0],g[1]+g[2]+26,16,ht)}h.paint(T,g[0],g[1],g[2],g[2],i,{deep:g[2]*.044,lo:.36,hi:.98,far:g[2]*.03})},down(T,w){let[g,S,m]=this.boxes()[0];T<g||w<S||T>g+m||w>S+m||(p&&(s=[],p=!1,r=Sh(_++)),u=[[(T-g)/m,(w-S)/m]],s.push(u),R())},move(T,w){if(!u)return;let[g,S,m]=this.boxes()[0],x=[ce((T-g)/m),ce((w-S)/m)],I=u[u.length-1];Math.hypot(x[0]-I[0],x[1]-I[1])>.008&&(u.push(x),R())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],R(),r=Sh(_++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function wv(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,b=u/n|0,P=[];return p&&P.push(u-1),p<n-1&&P.push(u+1),b&&P.push(u-n),b<n-1&&P.push(u+n),P}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let b=d[u];a+=2;let P=1,_=0;for(s[0]=u,i[u]=a;P;){let h=t[s[--P]];for(let M=0;M<h.length;M++){let C=h[M];if(i[C]>=a)continue;let E=d[C];if(E===b)i[C]=a,s[P++]=C;else if(!E&&(i[C]=a+1,r[_++]=C,_>=p))return _}}return _}let c=(d,u)=>{let p=d[u],b=[u],P=new Set(b);for(let _ of b)for(let h of t[_])d[h]===p&&!P.has(h)&&(P.add(h),b.push(h));return b};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let b=null;for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(b=(b||[]).concat(c(d,P)));return d[u]=0,b},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let b=o(d,u,1)>0;if(!b)for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(b=!0);return d[u]=0,b},at:r}}function Sv(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),b={n:0,w:0,kids:null,c:i,end:0},P=0;function _(C,E){let R=[],A=-2;for(let D=0;D<c;D++)if(p[D]===-E&&d(p,D,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:E}];return}for(let D=0;D<c;D++)p[D]===E&&d(p,D,2)===1&&(A=A===-2||A===u[0]?u[0]:-1);for(let D=0;D<c;D++){if(p[D]||A!==-2&&A!==D)continue;p[D]=E;let y=d(p,D,5),v=0;if(y>1){let T=D%l,w=D/l|0,g=Math.min(T,w,l-1-T,l-1-w),S=0;for(let m of f[D])if(p[m]===-E){S++;let x=d(p,m,4);v+=x===1?.22:x===2?.12:x===3?.05:0}else p[m]===E&&S++;if(S?v+=.04:v-=g?0:.2,v+=y>3?.03:y<3?-.06:0,C.c>=0){let m=Math.abs(C.c%l-T)+Math.abs((C.c/l|0)-w);v+=m<3?.06:m<4?.03:0}g||(v-=.05),R.push({n:0,w:0,kids:null,c:D,p:v,end:0})}p[D]=0}C.kids=R,R.length||(C.end=-E)}function h(C,E){let R=-1;for(let A=0;A<c*1.5;A++){if(E>=0&&d(p,E,2)===1)return C;if(R>=0){let y=f[R];for(let v=0;v<y.length;v++)if(p[y[v]]===-C&&d(p,y[v],2)===1)return C}let D=-1;if(E>=0){let y=f[E],v=-1;for(let T=0;T<y.length;T++)if(p[y[T]]===C){let w=d(p,y[T],3);if(w===1){D=u[0];break}w===2&&s()<.5&&(v=u[s()*2|0])}if(D>=0){if(p[D]=C,d(p,D,2)<2)return-C}else{if(v<0&&s()<.5){let T=d(p,E,3);T<4&&(v=u[s()*T|0])}v>=0&&!p[v]&&(p[v]=C,d(p,v,2)<2?p[v]=0:D=v)}}if(D<0){let y=0;for(;y<9;y++){let v=s()*c|0;if(!p[v]){if(p[v]=C,d(p,v,2)<2){p[v]=0;continue}D=v;break}}if(D<0)return A&1?C:-C}R=E,E=D,C=-C}return 0}function M(){p.set(e);let C=b,E=t,R=0,A=[b];for(;;){if(C.kids||_(C,E),C.end){R=C.end;break}let y=null,v=-1e9,T=Math.log(C.n+1);for(let w of C.kids){let g=w.n?w.w/w.n+r*Math.sqrt(T/w.n)+o*w.p/(1+w.n*.1):a+o*w.p+s()*.01;g>v&&(v=g,y=w)}if(A.push(y),p[y.c]=E,y.end){R=y.end;break}if(E=-E,!y.n){R=h(E,y.c);break}C=y}let D=t;for(let y=0;y<A.length;y++){let v=A[y];v.n++,y&&(v.w+=R===D?1:R?0:.5,D=-D)}P++}return{run(C){for(let E=0;E<C;E++)M()},get count(){return P},get kids(){return b.kids||[]},get size(){return b.n},get move(){let C=null;for(let E of b.kids||[])(!C||E.n>C.n)&&(C=E);return C}}}function pd(n){let e=n.preview?7:9,t=wv(e),i=[150,600,2500,9e3,26e3],s=gt(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,b,P=-1,_=new Float32Array(t.n),h=.5,M=0,C=0,E=0,R=!1,A=-1,D=0,y=[];function v(){f=new Int8Array(t.n),d=[],u=1,p=null,b=null,A=-1,h=.5,M=0,C=n.preview?.3:0,_.fill(0),y=[]}v();let T=m=>[c+m%e*o,l+(m/e|0)*o],w=(m,x)=>{let I=Math.round((m-c)/o),L=Math.round((x-l)/o);return I<0||L<0||I>=e||L>=e||Math.hypot(c+I*o-m,l+L*o-x)>o*.75?-1:L*e+I},g=()=>{y=[];let m=new Set;for(let x=0;x<t.n;x++)if(f[x]&&t.breath(f,x,2)===1){let I=t.at[0];m.has(I)||(m.add(I),y.push(I))}};function S(m,x){if(!t.legal(f,m,x))return!1;let I=t.takes(f,m,x);return f[m]=x,A=m,d.push({c:m,who:x,t:0,turn:s()*6}),u=-x,C=0,p=null,I?(b={who:x,t:0,hit:new Set(I)},y=[],n.preview||(x===1&&(E=Math.min(E+1,i.length-1)),n.tell?.(x===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(g(),d.length>t.n-6&&(b={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(m,x){r=m,a=x;let I=n.preview,L=a>r;o=(I?r*.8:L?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(I?a/2:a/2+(L?22:a<500?4:18))-o*(e-1)/2},step(m){D+=m;for(let W of d)W.t+=m;let x=p?.move?.n||1,I=1-Math.exp(-10*m),L=new Float32Array(t.n);if(p)for(let W of p.kids)L[W.c]=W.n/x;for(let W=0;W<t.n;W++)_[W]+=(L[W]-_[W])*I;if(b){b.t+=m,n.preview&&b.t>3&&v();return}if(!n.preview&&u===1)return;C+=m,p||=Sv(t,f,u,A,s);let U=n.preview?500:i[E],F=performance.now(),k=n.preview?1.4:9;for(;p.count<U*ce(C/.8)&&performance.now()-F<k;)p.run(4);let O=p.move;M=p.count,O&&O.n&&u===-1&&(h=O.w/O.n),C>.95&&(p.count>=U||C>4)&&(O?S(O.c,u):b={who:0,t:0,hit:new Set})},draw(m){let x=o*(e-1),I=o*.65;m.save(),m.shadowColor="rgba(12,13,18,.20)",m.shadowBlur=o*.6*(n.preview?1:1.2),m.shadowOffsetX=o*.18,m.shadowOffsetY=o*.26,m.fillStyle="#fff",m.fillRect(c-I,l-I,x+I*2,x+I*2),m.restore(),m.strokeStyle="rgba(11,12,13,.42)",m.lineWidth=Math.max(.75,o*.018),m.beginPath();for(let F=0;F<e;F++)m.moveTo(c,l+F*o),m.lineTo(c+x,l+F*o),m.moveTo(c+F*o,l),m.lineTo(c+F*o,l+x);m.stroke(),m.fillStyle="rgba(11,12,13,.55)";let L=e===9?[2,6]:[2,4];for(let F of L)for(let k of L)m.beginPath(),m.arc(c+F*o,l+k*o,o*.055,0,7),m.fill();m.beginPath(),m.arc(c+x/2,l+x/2,o*.055,0,7),m.fill();for(let F=0;F<t.n;F++)if(_[F]>.03&&!f[F]){let[k,O]=T(F);m.fillStyle=`rgba(11,12,13,${.18+.4*_[F]})`,m.beginPath(),m.arc(k,O,o*.27*Math.sqrt(_[F]),0,7),m.fill()}for(let F of y){let[k,O]=T(F);m.strokeStyle=Mt,m.lineWidth=Math.max(1.2,o*.045),m.beginPath(),m.arc(k,O,o*.2,0,7),m.stroke()}let U=o*.475;for(let F of d){let[k,O]=T(F.c),G=Math.max(0,1-F.t/.16)**2*.9,V=Math.min(1,F.t/.07);if(b?.hit.has(F.c)&&b.t>.35){let Y=ce((b.t-.35)/.9);G=Y*Y*1.6,V=1-Y*Y,O-=o*Y*Y*.9}m.globalAlpha=V,bt(m,F.who===1?"slate":"shell",k,O,U*(1+G*.12),0+G*.5),F.c===A&&!b&&(m.fillStyle=F.who===1?"#f6f6f4":ht,m.beginPath(),m.arc(k,O,o*.075,0,7),m.fill()),m.globalAlpha=1}!n.preview&&!b&&u===1&&P>=0&&!f[P]&&t.legal(f,P,1)&&(m.globalAlpha=.45,Bt(m,"slate",...T(P),U),m.globalAlpha=1)},down(m,x){if(R=!b,b){b.t>.6&&(v(),n.tell?.("",0));return}P=w(m,x)},move(m,x){P=w(m,x)},out(){P=-1},up(){R&&!b&&u===1&&P>=0&&(S(P,1)?n.touch&&(P=-1):f[P]||n.tell?.("That stone would have no space around it",2500)),R=!1},key(m,x){if(!x)return;P<0&&(P=t.n>>1);let I=P%e,L=P/e|0;m==="ArrowLeft"&&I&&P--,m==="ArrowRight"&&I<e-1&&P++,m==="ArrowUp"&&L&&(P-=e),m==="ArrowDown"&&L<e-1&&(P+=e),(m==="Enter"||m===" ")&&(b?v():u===1&&S(P,1))},read:()=>[`${Math.round(h*100)}%`,M?`chance it wins, after trying ${M.toLocaleString("en-US")} games`:"chance it wins"],restart:v,peek:()=>({stones:d.length,turn:u,over:b?.who,looked:M,level:E,X:c,Y:l,u:o})}}var Rt=100,br=40,Ft=4.6,pn=6.6,Xn=15,Th=260;function Ev(n,e=Math.random){let t={x:Rt/2,y:n/2,vx:0,vy:0},i=[{x:Rt/2,y:n-16,vx:0,vy:0,tx:Rt/2,ty:n-16,max:420},{x:Rt/2,y:16,vx:0,vy:0,tx:Rt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Rt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,b=Ft,P=Rt-Ft,_=[[t.x,t.y]],h=t.x,M=t.y,C=t.vx,E=p;for(let R=0;R<7&&E>0;R++){let A=C>0?(P-h)/C:C<0?(b-h)/C:1e9,D=Math.min(A,E);h+=C*D,M+=t.vy*D,E-=D,_.push([h,M]),D===A&&(C=-C)}return{x:h,y:M,t:p,pts:_}}function f(u){let p=Math.max(1,Math.ceil(u*600)),b=u/p;for(let _=0;_<p&&!s;_++){i.forEach((A,D)=>{let y=D?pn:n/2+pn,v=D?n/2-pn:n-pn,T=ce(A.tx,pn,Rt-pn)-A.x,w=ce(A.ty,y,v)-A.y,g=Math.hypot(T,w),S=Math.min(A.max,g*42),m=g?S/g:0;A.vx=T*m,A.vy=w*m,A.x+=A.vx*b,A.y+=A.vy*b});let h=Math.exp(-.22*b);t.vx*=h,t.vy*=h,t.x+=t.vx*b,t.y+=t.vy*b;for(let A of i){let D=t.x-A.x,y=t.y-A.y,v=Math.hypot(D,y)||1e-6,T=Ft+pn;if(v<T){let w=D/v,g=y/v,S=(t.vx-A.vx)*w+(t.vy-A.vy)*g;t.x=A.x+w*T,t.y=A.y+g*T,S<0&&(t.vx-=1.86*S*w,t.vy-=1.86*S*g,o++)}}let M=Math.abs(t.x-Rt/2)<br/2-Ft*.55;t.x<Ft&&(t.x=Ft,t.vx=Math.abs(t.vx)*.94),t.x>Rt-Ft&&(t.x=Rt-Ft,t.vx=-Math.abs(t.vx)*.94),M||(t.y<Ft&&t.y>-Ft&&(t.y=Ft,t.vy=Math.abs(t.vy)*.94),t.y>n-Ft&&t.y<n+Ft&&(t.y=n-Ft,t.vy=-Math.abs(t.vy)*.94));let C=t.x<Xn?Xn:t.x>Rt-Xn?Rt-Xn:0,E=t.y<Xn?Xn:t.y>n-Xn?n-Xn:0;if(C&&E&&!M){let A=t.x-C,D=t.y-E,y=Math.hypot(A,D)||1e-6,v=Xn-Ft;if(y>v){let T=A/y,w=D/y,g=t.vx*T+t.vy*w;t.x=C+T*v,t.y=E+w*v,g>0&&(t.vx-=1.94*g*T,t.vy-=1.94*g*w)}}for(let A of i){let D=Math.hypot(t.x-A.x,t.y-A.y),y=Ft+pn;D<y-.05&&(A.x-=(t.x-A.x)/(D||1)*(y-D),A.y-=(t.y-A.y)/(D||1)*(y-D))}let R=Math.hypot(t.vx,t.vy);R>Th&&(t.vx*=Th/R,t.vy*=Th/R),t.y<-Ft*1.6&&(s=1),t.y>n+Ft*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Rt-t.x)<Xn&&Math.min(t.y,n-t.y)<Xn?a+u:0}function d(u,p,b,P){let _=i[u],h=u?1:-1,M=u?15:n-15,C=u?t.y<n/2:t.y>n/2,E=t.vy*h<-4,R=Math.hypot(t.vx,t.vy);_.max=Qe(52,175,p),P.wait=(P.wait||0)-b;let A=E?l(M+h*2):null;if(P.wait<=0){P.wait=Qe(.34,.09,p);let D=(e()+e()-1)*Qe(21,10,p)*ce(R/100,.35,2.1);P.see=A&&A.t<1.6?ce((p<.3&&A.pts.length>2?t.x:A.x)+D,16,Rt-16):null}if(P.path=A&&A.t<2.2?A.pts:null,C&&(R<Qe(70,130,p)||!E&&R<60)&&(t.y-_.y)*h>-1){let D=P.aim??=(e()<.5?-1:1)*br*(.12+e()*.2),y=P.bank??=e()<.45?e()<.5?-1:1:0,v=y?y>0?2*(Rt-Ft)-Rt/2:2*Ft-Rt/2:Rt/2+D,T=u?n:0,w=v-t.x,g=T-t.y,S=Math.hypot(w,g),m=.05,x=t.x+t.vx*m,I=t.y+t.vy*m,L=x-w/S*(Ft+pn+3),U=I-g/S*(Ft+pn+3);Math.hypot(_.x-L,_.y-U)<5||P.go>0?(_.max=Qe(130,235,p),P.go=(P.go>0?P.go:.22)-b,_.tx=x+w/S*8,_.ty=I+g/S*8):(_.tx=L,_.ty=U)}else P.aim=P.bank=void 0,P.go=0,C&&(t.y-_.y)*h<0?(_.tx=t.x+(t.x>Rt/2?-13:13),_.ty=M-h*9):E&&P.see!=null?(_.tx=P.see,_.ty=M):(_.tx=Rt/2+(t.x-Rt/2)*.35,_.ty=M+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function md(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,b=[],P=0,_=gt(n.preview?11:Date.now()&65535),h=[{},{}],M={},C=5,E=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(R,A,D){let y=a?.H;e=R,t=A;let v=n.preview,T=v?t*.05:t>e?148:t<500?14:132,w=v?t*.05:t<500?14:t>e?60:56,g=!v&&e>t*1.1;this.lay=g;let S=g?e-(t<500?n.edge*2+234:300):t-T-w,m=g?t-T-w:e-(v?e*.18:36),x=ce(S/m*100,128,178);i=Math.min(m/100,S/x),x=Math.round(x),g?(s=e/2-i*x/2+(t<500?17:0),r=T+(t-T-w-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-w-i*x)/2),(!a||Math.abs(y-x)>1)&&(a=Ev(x,_),E())},to(R,A){return this.lay?[s+(a.H-A)*i,r+R*i]:[s+R*i,r+A*i]},from(R,A){return this.lay?[(A-r)/i,a.H-(R-s)/i]:[(R-s)/i,(A-r)/i]},step(R){if(p=Math.max(0,p-R*2.2),c){c+=R,n.preview&&c>2&&E();return}let A=n.preview?.72:ce(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=R,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,A,R,h[1]),n.preview)a.play(0,.66,R,h[0]);else{let y=a.m[0],v=95*R;if(M.ArrowLeft||M.ArrowRight||M.ArrowUp||M.ArrowDown){let T=(M.ArrowRight?1:0)-(M.ArrowLeft?1:0),w=(M.ArrowDown?1:0)-(M.ArrowUp?1:0);this.lay&&([T,w]=[w,-T]),y.tx=ce(y.x+T*v*2.4,pn,Rt-pn),y.ty=ce(y.y+w*v*2.4,a.H/2+pn,a.H-pn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===C||o[1]===C)){c=.001;let y=o[0]===C;y&&f++,n.preview||n.tell?.(y?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(R),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let D=h[1].path;D?(b=D,P=1):P=Math.max(0,P-R*5)},draw(R){let A=this.lay,D=(A?a.H:100)*i,y=(A?100:a.H)*i,v=i*Xn;R.save(),R.shadowColor="rgba(12,13,18,.20)",R.shadowBlur=i*9,R.shadowOffsetX=i*2.4,R.shadowOffsetY=i*3.4,R.fillStyle="#fff",R.beginPath(),R.roundRect?R.roundRect(s,r,D,y,v):R.rect(s,r,D,y),R.fill(),R.restore();let T=(g,S,m,x,I)=>{let[L,U]=this.to(g,S),F=A?Math.PI/2:0;R.beginPath(),R.arc(L,U,m*i,x+F,I+F),R.stroke()},w=(g,S,m,x)=>{R.beginPath(),R.moveTo(...this.to(g,S)),R.lineTo(...this.to(m,x)),R.stroke()};R.strokeStyle="rgba(11,12,13,.16)",R.lineWidth=Math.max(1,i*.4),w(0,a.H/2,Rt,a.H/2),T(Rt/2,a.H/2,13,0,7),T(Rt/2,0,br/2,0,Math.PI),T(Rt/2,a.H,br/2,Math.PI,Math.PI*2),R.lineCap="butt",R.lineWidth=Math.max(2,i*1.5);for(let[g,S]of[[0,0],[a.H,1]]){R.strokeStyle=p>0&&a.goal===(S?-1:1)?Mt:ht;let m=g?-.6:.6;w(Rt/2-br/2,g+m,Rt/2+br/2,g+m)}if(P>0&&!a.goal&&b.length>1){R.globalAlpha=P*.75,R.strokeStyle=Mt,R.lineWidth=Math.max(1,i*.36),R.lineJoin="round",R.beginPath(),b.forEach((S,m)=>m?R.lineTo(...this.to(...S)):R.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:S))),R.stroke();let g=b[b.length-1];R.beginPath(),R.arc(...this.to(...g),i*1.3,0,7),R.stroke(),R.globalAlpha=1}for(let g=0;g<d.length-1;g+=2){let S=g/d.length;R.fillStyle=`rgba(11,12,13,${S*S*.13})`,R.beginPath(),R.arc(...this.to(...d[g]),Ft*i*Qe(.5,.95,S),0,7),R.fill()}a.p.y>-Ft*1.5&&a.p.y<a.H+Ft*1.5&&bt(R,"disc",...this.to(a.p.x,a.p.y),Ft*i,0),a.m.forEach((g,S)=>{let[m,x]=this.to(g.x,g.y);bt(R,S?"chalk":"plate",m,x,pn*i,.05),bt(R,S?"pearl":"steel",m,x,pn*i*.44,.1)})},down(R,A){if(c){c>.7&&(E(),n.tell?.("",0));return}u=!0,this.move(R,A)},move(R,A){if(n.touch&&!u)return;let[D,y]=this.from(R,A-(n.touch?34:0));a.m[0].tx=D,a.m[0].ty=y},up(){u=!1},key(R,A){M[R]=A,A&&c>.7&&(R==="Enter"||R===" ")&&E()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){E()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Tv(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let b=c[u],P=c[u+1],_=c[p],h=c[(p+1)%e],M=t[b][_]+t[P][h]-t[b][P]-t[_][h];M<l&&(l=M,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let b=c[(p+e-1)%e],P=c[p],_=c[(p+u-1)%e],h=c[(p+u)%e],M=t[b][P]+t[_][h]-t[b][h];for(let C=0;C<e-u-1;C++){let E=c[(p+u+C)%e],R=c[(p+u+C+1)%e],A=Math.min(t[E][P]+t[_][R],t[E][_]+t[P][R])-t[E][R]-M;A<l&&(l=A,d=[p,u,C,t[E][P]+t[_][R]>t[E][_]+t[P][R]])}}if(d){let[u,p,b,P]=d,_=Array.from({length:p},(M,C)=>c[(u+C)%e]),h=Array.from({length:e-p},(M,C)=>c[(u+p+C)%e]);return P&&_.reverse(),h.splice(b+1,0,..._),h}if(f){let u=c.slice(),[p,b]=f;for(let P=p+1,_=b;P<_;P++,_--)[u[P],u[_]]=[u[_],u[P]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):gd(e,l);p=r(p);let b=i(p);b<d-1e-9&&(d=b,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var gd=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Av(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function xd(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,b=0,P=9,_=null,h=[],M=0,C=0,E=gt(u+1),R=w=>[s[0]+r[w][0]*s[2],s[1]+r[w][1]*s[3]];function A(){let w=n.preview?18:e[d],g=s[2]/s[3];r=Av(w,g,1,E).map(([S,m])=>[S/g,m]),a=Tv(r.map(([S,m])=>[S*g,m])),o=[],l=0,f=null,b=0,M=0,h=[],n.preview?_=gd(w,E):f=a.best(26,E)}let D=(w,g)=>{let S=-1,m=Math.max(26,P*2.4);for(let x=0;x<r.length;x++){let[I,L]=R(x),U=Math.hypot(I-w,L-g);U<m&&(m=U,S=x)}return S};function y(w,g){if(l||w<0)return;let S=o.indexOf(w);S<0?(o.push(w),o.length===r.length&&v()):!g&&S===o.length-1?o.pop():g||(o.length=S+1)}function v(){l=.001;let w=a.long(o),g=a.long(f);C=Math.max(0,(w/g-1)*100);let S=C<.05;S&&(d=Math.min(d+1,e.length-1)),n.tell?.(S?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let m=(1-g/w)*100;return`${m<1?m.toFixed(1):Math.round(m)}% shorter`}),12e3)}function T(w,g,S,m,x=!0){let I=(L,U)=>{w.beginPath(),g.forEach(([F,k],O)=>O?w.lineTo(F+L,k+U):w.moveTo(F+L,k+U))};if(w.lineCap=w.lineJoin="round",x)for(let[L,U]of[[2.6,.05],[1.5,.07]])I(m*1.1,m*1.7),w.strokeStyle=`rgba(12,13,18,${U})`,w.lineWidth=m*L,w.stroke();I(0,0),w.strokeStyle=S,w.lineWidth=m,w.stroke()}return{size(w,g){t=w,i=g;let S=n.preview,m=s[2]/s[3],x=S?t*.13:i>t?34:Math.max(60,t*.12),I=S?i*.13:i>t?156:i<500?84:128,L=S?i*.13:i<500?52:84;s=[x,I,t-x*2,i-I-L],P=S?t*.024:ce(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/m-1)>.05)&&A()},step(w){if(l&&(l+=w),!n.preview)return;for(let F of h)F.t+=w/.32;if(h.length&&h[0].t<1||(h=[],b-=w,b>0))return;let g=a.better(_);if(!g){if(f){A();return}f=_,b=3.2;return}let S=(F,k)=>F<k?`${F},${k}`:`${k},${F}`,m=F=>new Set(F.map((k,O)=>S(k,F[(O+1)%F.length]))),x=m(_),I=m(g),L=[...x].filter(F=>!I.has(F)).map(F=>F.split(",").map(Number)),U=[...I].filter(F=>!x.has(F)).map(F=>F.split(",").map(Number));for(let[F,k]of U){let O=L.findIndex(Y=>Y.includes(F)||Y.includes(k));O<0&&(O=0);let W=L.splice(O,1)[0]||[F,k],G=W.includes(F)?F:k,V=G===F?k:F;h.push({keep:G,from:W[0]===G?W[1]:W[0],to:V,t:0,id:S(F,k)})}_=g,b=.1,M++},draw(w){let g=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let S=new Set(h.map(x=>x.id)),m=f?Mt:ht;_.forEach((x,I)=>{let L=_[(I+1)%_.length];S.has(x<L?`${x},${L}`:`${L},${x}`)||T(w,[R(x),R(L)],m,g)});for(let x of h){let I=ce(x.t),L=I*I*(3-2*I),U=R(x.from),F=R(x.to);T(w,[R(x.keep),[Qe(U[0],F[0],L),Qe(U[1],F[1],L)]],m,g)}}else{let S=l?[...o,o[0]]:o,m=S.map(R);if(l>.35&&C>=.05){let x=ce((l-.35)/1.3),I=[...f,f[0]].map(R),L=x*(I.length-1),U=I.slice(0,Math.floor(L)+1);if(L%1){let F=I[Math.floor(L)],k=I[Math.floor(L)+1];U.push([Qe(F[0],k[0],L%1),Qe(F[1],k[1],L%1)])}m.length>1&&T(w,m,"rgba(11,12,13,.30)",g,!1),T(w,U,Mt,g*1.15)}else m.length&&!l&&m.push(c),m.length>1&&T(w,m,l&&C<.05?Mt:ht,g)}r.forEach((S,m)=>{let[x,I]=R(m),L=!n.preview&&!l&&m===o[0]&&o.length>1;bt(w,L?"steel":"black",x,I,P*(n.preview||o.includes(m)||l?1:1.12))})},down(w,g){if(c=[w,g],l){l>.8&&(A(),n.tell?.("",0));return}p=!0,y(D(w,g))},move(w,g){c=[w,g],p&&y(D(w,g),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=R(o[o.length-1]))},key(w,g){if(!g||l){g&&l>.8&&(w==="Enter"||w===" ")&&A();return}if(w==="ArrowLeft"&&o.length)o.pop(),c=o.length?R(o[o.length-1]):c;else if(w==="ArrowRight"||w==="ArrowUp"||w==="ArrowDown"||w==="Enter"||w===" "){let S=o.length?r[o[o.length-1]]:[0,0],m=-1,x=9;r.forEach((I,L)=>{let U=Math.hypot(I[0]-S[0],I[1]-S[1]);!o.includes(L)&&U<x&&(x=U,m=L)}),y(m),m>=0&&(c=R(m))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){A(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:d,tries:M,xy:r.map((w,g)=>R(g).map(Math.round)),top:f})}}var Ah=5.6,wr=3.4,vd=3.4;function Nl(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,E)=>{if(E===o)return;let R=Math.cos(C[2]),A=Math.sin(C[2]),D=r*A-a*R;if(Math.abs(D)<1e-6)return;let y=((C[0]-t)*A-(C[1]-i)*R)/D,v=((C[0]-t)*a-(C[1]-i)*r)/D;y>1e-4&&y<u&&Math.abs(v)<Ah&&(u=y,p=["m",E])});let b=(C,E,R,A)=>{let D=C-t,y=E-i,v=D*r+y*a,T=D*D+y*y-R*R,w=v*v-T;if(w<0)return;let g=v-Math.sqrt(w);g>1e-4&&g<u&&(u=g,p=A)};for(let C of n.balls)b(C[0],C[1],wr,["b"]);if(b(...n.goal,vd,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let P=n.m[p[1]],_=Math.cos(P[2]),h=Math.sin(P[2]),M=2*(r*_+a*h);r=M*_-r,a=M*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Rv=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},Fl=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=ce(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Cv(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[Qe(.2,.8,i())*n,0,Math.PI/2]:[0,Qe(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let P=0;P<=t&&c;P++){c=!1;for(let _=0;_<40;_++){let h;if(P)h=[Qe(9,n-9,i()),Qe(9,e-9,i())];else{let E=Qe(.3,.85,i());h=r?[a[0],E*e]:[E*n,a[1]]}let M=o[o.length-1];if(!(Math.hypot(h[0]-M[0],h[1]-M[1])<34)){if(P){let E=o[o.length-2],R=Math.atan2(M[1]-E[1],M[0]-E[0]),A=Math.atan2(h[1]-M[1],h[0]-M[0]),D=Math.abs(Math.atan2(Math.sin(A-R),Math.cos(A-R)));if(D<.75||D>2.5)continue}if(!(o.some((E,R)=>R&&R<o.length-1&&Fl(E,M,h)<13)||o.slice(0,-1).some((E,R)=>Fl(h,E,o[R+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((P,_)=>[P[0],P[1],Rv(o[_],P,o[_+2])]),d=[],u=o.slice(1).map((P,_)=>[o[_],P]),p=P=>u.every(([_,h])=>Fl(P,_,h)>wr+3.2)&&f.every(_=>Math.hypot(_[0]-P[0],_[1]-P[1])>Ah+wr+2.5)&&d.every(_=>Math.hypot(_[0]-P[0],_[1]-P[1])>wr*2+2)&&Math.hypot(l[0]-P[0],l[1]-P[1])>13&&P[0]>6&&P[1]>6&&P[0]<n-6&&P[1]<e-6;for(let P=0;P<f.length-1&&c;P++)for(let _=P+2;_<=f.length;_++){let h=f[P],M=_===f.length?l:f[_];if(d.some(E=>Fl(E,h,M)<wr*.6))continue;let C=!1;for(let E=0;E<30&&!C;E++){let R=Qe(.25,.75,i()),A=[Qe(h[0],M[0],R),Qe(h[1],M[1],R)];p(A)&&(d.push(A),C=!0)}!C&&_===f.length&&(c=!1)}if(!c)continue;for(let P=0;P<60&&d.length<t+2;P++){let _=[Qe(7,n-7,i()),Qe(7,e-7,i())];p(_)&&d.push(_)}let b={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(P=>P[2])};if(Nl(b).lit){for(let P=0;P<40;P++)if(b.m.forEach((_,h)=>{_[2]=b.answer[h]+(i()<.5?-1:1)*Qe(.35,1.2,i())}),!Nl(b).lit)return b}}return null}function yd(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,b=0,P=0,_=null,h=null,M=gt(n.preview?8:Date.now()&65535);function C(){o=null;for(let v=n.preview?3:e[Math.min(c,e.length-1)];!o;v=Math.max(1,v-1))o=Cv(E.W,E.H,v,M);u=0,d=0,l=-1,p=0,P=0,_=o.m.map(v=>v[2]),h=Nl(o)}let E={W:100,H:100},R=(v,T)=>[r+v*s,a+T*s],A=(v,T)=>{let w=-1,g=15;return o.m.forEach((S,m)=>{let x=Math.hypot(S[0]-(v-r)/s,S[1]-(T-a)/s);x<g&&(g=x,w=m)}),w},D=v=>{let T=o.m[v],w=o.answer[v],g=Math.atan2(Math.sin(T[2]-w),Math.cos(T[2]-w));Math.abs(g)<.022?T[2]=w:Math.abs(Math.abs(g)-Math.PI)<.022&&(T[2]=w+Math.PI)};return{size(v,T){t=v,i=T;let w=n.preview,g=w?0:i>t?14:Math.max(24,t*.05),S=w?0:i>t?148:i<500?14:132,m=w?0:i<500?14:56,x=!w&&i<500?Math.max(g,n.edge+117):g,I=t-x*2,L=i-S-m,U=Math.min(I,L)/100,F=Math.round(Math.min(I/U,190)),k=Math.round(Math.min(L/U,190)),O=o&&Math.abs(F-E.W)<3&&Math.abs(k-E.H)<3;s=Math.min(I/F,L/k),r=(t-F*s)/2+(!w&&i<500?17:0),a=S+(L-k*s)/2,O||(E.W=F,E.H=k,C())},step(v){if(b+=v,n.preview&&!u){P+=v;let T=Math.floor(P/1.7),w=ce((P-T*1.7)/1.25);if(T<o.m.length){let g=w*w*(3-2*w),S=Math.atan2(Math.sin(o.answer[T]-_[T]),Math.cos(o.answer[T]-_[T]));o.m[T][2]=_[T]+S*g+Math.sin(w*Math.PI)*.12*(1-w)}}h=Nl(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-v*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=v,n.preview&&u>3.2&&C())},draw(v){let{m:T,balls:w,goal:g}=o;v.fillStyle="#1b1d20",n.preview?v.fillRect(0,0,t,i):v.fillRect(r,a,o.W*s,o.H*s),v.save(),n.preview||(v.beginPath(),v.rect(r,a,o.W*s,o.H*s),v.clip());let[S,m]=R(...g),x=vd*s;if(d>.01){let G=x*14;v.globalAlpha=d,qf(v,S,m,G),v.globalAlpha=1}v.lineJoin="miter",v.lineCap="butt";for(let[G,V]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])v.strokeStyle=`rgba(255,255,255,${V})`,v.lineWidth=s*G,v.lineJoin="round",v.beginPath(),h.pts.forEach((Y,ee)=>ee?v.lineTo(...R(...Y)):v.moveTo(...R(...Y))),v.stroke();let I=wr*s;for(let G of w)bt(v,"stone",...R(...G),I);bt(v,"pearl",S,m,x),d>.01&&(v.globalAlpha=d,Bt(v,"lamp",S,m,x),v.globalAlpha=1);for(let G=0;G<T.length;G++)y(v,T[G],G===l||!n.preview&&!n.touch&&G===p&&l<0);v.strokeStyle="#fff",v.lineWidth=Math.max(1.4,s*.62),v.lineCap="round",v.beginPath(),h.pts.forEach((G,V)=>V?v.lineTo(...R(...G)):v.moveTo(...R(...G))),v.stroke();let L=h.pts[h.pts.length-1];if(!h.lit){let[G,V]=R(...L),Y=v.createRadialGradient(G,V,0,G,V,s*4);Y.addColorStop(0,"rgba(255,255,255,.5)"),Y.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=Y,v.fillRect(G-s*4,V-s*4,s*8,s*8)}for(let G=0;G<T.length;G++)Bt(v,"steel",...R(T[G][0],T[G][1]),s*1.15);v.fillStyle="#e4e5e6";let[U,F,k]=o.lamp,[O,W]=R(U,F);v.save(),v.translate(O,W),v.rotate(k),v.fillRect(-s,-s*2.6,s*3.4,s*5.2),v.restore(),v.restore()},down(v,T){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=A(v,T),l>=0){p=l;let w=o.m[l];f=[Math.atan2(T-a-w[1]*s,v-r-w[0]*s),w[2]],this.last=[v,T]}},move(v,T){if(l<0){let F=A(v,T);F>=0&&(p=F);return}let w=o.m[l],g=r+w[0]*s,S=a+w[1]*s,m=v-g,x=T-S;if(Math.hypot(m,x)<7){f=[Math.atan2(x,m),w[2]];return}let L=Math.atan2(x,m),U=Math.atan2(Math.sin(L-f[0]),Math.cos(L-f[0]));w[2]=f[1]+U,D(l)},up(){l=-1},key(v,T){if(T){if(u){(v==="Enter"||v===" ")&&C();return}v==="Enter"||v===" "||v==="ArrowUp"||v==="ArrowDown"?p=(p+(v==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=v==="ArrowLeft"?-.012:.012,D(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(v=>[...R(v[0],v[1]).map(Math.round),+v[2].toFixed(3)]),answer:o.answer,s})};function y(v,[T,w,g],S){let[m,x]=R(T,w),I=Ah*s,L=Math.max(2,s*1.05);v.save(),v.translate(m,x),S&&(v.strokeStyle="rgba(255,255,255,.4)",v.lineWidth=1,v.beginPath(),v.arc(0,0,I*1.35,0,7),v.stroke()),v.save(),v.translate(s*.9,s*1.5),v.rotate(g),v.lineCap="round";for(let[k,O]of[[3.2,.05],[2,.09],[1.1,.12]])v.strokeStyle=`rgba(12,13,18,${O})`,v.lineWidth=L*k,v.beginPath(),v.moveTo(-I,0),v.lineTo(I,0),v.stroke();v.restore(),v.rotate(g);let U=Math.cos(g)>=0?1:-1,F=v.createLinearGradient(0,-L/2*U,0,L/2*U);for(let[k,O]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(k,O);v.fillStyle=F,v.fillRect(-I,-L/2,I*2,L),v.fillStyle="#e4e5e6",v.fillRect(-I-L*.35,-L*.7,L*.7,L*1.4),v.fillRect(I-L*.35,-L*.7,L*.7,L*1.4),v.restore()}}var ma=" abcdefghijklmnopqrstuvwxyz.,\u2019",Zt=ma.length,kn=14,Pi=10,En=144,ns=kn*Pi,pa=Zt*Pi+ns*En+En+En*Zt+Zt,Iv=Ai.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Sr=Uint8Array.from(Iv,n=>ma.indexOf(n));function Pv(n){let e=gt(n),t=new Float32Array(pa),i=new Float32Array(pa),s=new Float32Array(pa),r=new Float32Array(pa),a=new Float32Array(ns),o=new Float32Array(En),c=new Float32Array(En),l=new Float32Array(ns),f=new Float32Array(Zt),d=Zt*Pi,u=d+ns*En,p=u+En,b=p+En*Zt,P=0,_=0,h=new Uint8Array(kn);for(let E=0;E<d;E++)t[E]=on(e)*.5;for(let E=d;E<u;E++)t[E]=on(e)*.14;for(let E=p;E<b;E++)t[E]=on(e)*.05;function M(E,R,A=1){for(let v=0;v<kn;v++){let T=E[R+v]*Pi;for(let w=0;w<Pi;w++)a[v*Pi+w]=t[T+w]}for(let v=0;v<En;v++){let T=t[u+v],w=d+v*ns;for(let g=0;g<ns;g++)T+=t[w+g]*a[g];o[v]=Math.tanh(T)}let D=-1e9;for(let v=0;v<Zt;v++){let T=t[b+v],w=p+v*En;for(let g=0;g<En;g++)T+=t[w+g]*o[g];f[v]=T/A,f[v]>D&&(D=f[v])}let y=0;for(let v=0;v<Zt;v++)y+=f[v]=Math.exp(f[v]-D);for(let v=0;v<Zt;v++)f[v]/=y;return f}function C(E=32){r.fill(0);for(let y=0;y<E;y++){let v=e()*(Sr.length-kn-1)|0,T=Sr[v+kn];for(let g=0;g<kn;g++)h[g]=e()<.01?e()*Zt|0:Sr[v+g];M(h,0);let w=0;for(let g=1;g<Zt;g++)f[g]>f[w]&&(w=g);_+=((w===T?1:0)-_)*.0012,c.fill(0);for(let g=0;g<Zt;g++){let S=(f[g]-(g===T?1:0))/E,m=p+g*En;r[b+g]+=S;for(let x=0;x<En;x++)r[m+x]+=S*o[x],c[x]+=S*t[m+x]}l.fill(0);for(let g=0;g<En;g++){let S=c[g]*(1-o[g]*o[g]),m=d+g*ns;r[u+g]+=S;for(let x=0;x<ns;x++)r[m+x]+=S*a[x],l[x]+=S*t[m+x]}for(let g=0;g<kn;g++){let S=h[g]*Pi;for(let m=0;m<Pi;m++)r[S+m]+=l[g*Pi+m]}}P++;let R=1-.9**P,A=1-.99**P,D=.008/(1+P/1200);for(let y=0;y<pa;y++)i[y]=i[y]*.9+r[y]*.1,s[y]=s[y]*.99+r[y]*r[y]*.01,t[y]-=D*i[y]/R/(Math.sqrt(s[y]/A)+1e-6)}return{guess:M,lesson:C,get t(){return P},get right(){return _},rnd:e}}var _d=(n,e)=>{for(let t=0;t<Zt;t++)if(e-=n[t],e<=0)return t;return 0};function Md(n){let e=1,t=1,i,s,r=new Float32Array(Zt),a=new Float32Array(Zt),o=0,c=3,l,f=0,d=-1,u=[],p=-1,b=0,P=[0,100,1e3,5e3],_=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],M=()=>{let S=i.rnd()*(Sr.length-400)|0;for(;Sr[S+kn-1];)S++;return[...Sr.subarray(S,S+kn)]},C=0;function E(){i=Pv(c++),s=M(),C=kn,l=[],f=0,d=-1,o=0,b=0,A()}let R=()=>_+.35*Math.exp(-i.t/500),A=()=>{if(r.set(i.guess(s,s.length-kn,R())),s[s.length-1]===0&&r[0]<1){let S=1/(1-r[0]);r[0]=0;for(let m=1;m<Zt;m++)r[m]*=S}},D=S=>S.map(m=>ma[m]).join(""),y=()=>D(s.slice(C));function v(S){let m=M();for(let I=0;I<S+14;I++)m.push(_d(i.guess(m,m.length-kn,R()),i.rnd()));let x=D(m.slice(kn)).trim().slice(0,S);return x.slice(0,Math.max(x.lastIndexOf(" "),S*.7|0))}E();let T=(S,m)=>{S.font=`400 ${m}px Newsreader,Georgia,serif`,S.textBaseline="alphabetic",S.textAlign="left"};function w(S,m,x){let I=[],L="";for(let U of m.split(" ")){let F=L?L+" "+U:U;for(L&&S.measureText(F).width>x?(I.push(L),L=U):L=F;S.measureText(L).width>x&&L.length>1;){let k=L.length-1;for(;k>1&&S.measureText(L.slice(0,k)).width>x;)k--;I.push(L.slice(0,k)),L=L.slice(k)}}return I.push(L),I}let g=()=>{let S=t>e,m=S?20:Math.max(40,e*.09),x=e-m*2,I=t-(t<500?58:96),L=S?27:t<500?25:ce(e*.029,28,46);return{tall:S,x:m,wide:x,barY:I,size:L}};return{size(S,m){e=S,t=m},step(S){let m=performance.now(),x=n.preview?2.2:8;for(;performance.now()-m<x&&(!n.preview&&f<P.length&&i.t>=P[f]&&l.push([h[f++],v(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););b=Math.max(0,b-S),o+=S;let I=d>=0?0:n.preview?.05:.07;if(o>I&&!(b>0&&d<0)){o=0;let L=d>=0?d:_d(r,i.rnd());d>=0&&(b=.45),d=-1,(L||s[s.length-1])&&s.push(L),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}A();for(let L=0;L<Zt;L++)a[L]+=(r[L]-a[L])*(1-Math.exp(-S*14));n.preview&&i.t>9e3&&E()},draw(S){if(n.preview){let ue=e*.088,ve=e*.09,ge=ue*1.24,Se=7;T(S,ue);let Re=w(S,y(),e*.82),xe=Math.max(0,Re.length-Se),Ye=t*.5-Se*ge/2+ue*.95;S.fillStyle=ht,Re.slice(xe).forEach((q,Oe,De)=>{S.globalAlpha=Oe===De.length-1?1:.28+.72*(Oe+1)/De.length,S.fillText(q,ve,Ye+Oe*ge)}),S.globalAlpha=1;let qe=Re[Re.length-1];S.fillStyle=Mt,S.fillRect(ve+S.measureText(qe).width+(s[s.length-1]===0?ue*.24:ue*.05),Ye+(Re.length-xe-1)*ge-ue*.74,Math.max(1.5,ue*.07),ue*.95);return}let{tall:m,x,wide:I,barY:L,size:U}=g(),F=m?150:t<500?122:Math.max(150,t*.19),k=m?17:t<500?16:ce(e*.0145,17,23),O=m?13:15,W=t<500?0:l.length;for(let ue=0;ue<W;ue++){Ht(S,l[ue][0],x,F,O,Ci),T(S,k),S.fillStyle="rgba(11,12,13,.62)";let ve=w(S,l[ue][1],m?I:I-210).slice(0,m?t<720?1:2:1);m?(ve.forEach((ge,Se)=>S.fillText(ge,x,F+22+Se*k*1.25)),F+=22+ve.length*k*1.25+14):(S.fillText(ve[0],x+210,F+1),F+=k*1.95)}let G=U*1.22,V=F+(W?m?10:18:0),Y=Math.max(1,Math.floor((L-(t<500?34:64)-V)/G));Ht(S,"Now",x,V,O,Ci),T(S,U);let ee=w(S,y(),I),z=ee.slice(-Math.min(Y,m?7:4)),X=V+U*1.12;z.forEach((ue,ve)=>{S.fillStyle=ht,S.globalAlpha=ve===z.length-1?1:.35+.5*(ve+1)/z.length,S.fillText(ue,x,X+ve*G)}),S.globalAlpha=1;let j=z[z.length-1];S.fillStyle=Mt,S.fillRect(x+S.measureText(j).width+(s[s.length-1]===0?U*.24:U*.05),X+(z.length-1)*G-U*.74,3,U*.95),u=[];let fe=m?15:Zt,se=I/fe,$=Math.ceil(Zt/fe),me=t<500||m?26:52,de=me+28;for(let ue=0;ue<Zt;ue++){let ve=x+(ue%fe+.5)*se,ge=L-($-1-(ue/fe|0))*de,Se=a[ue],Re=Se===Math.max(...a);S.fillStyle=Re?Mt:ue===p?ht:"rgba(11,12,13,.80)",S.fillRect(ve-se*.28,ge-Math.max(1.5,Se*me),se*.56,Math.max(1.5,Se*me)),Ht(S,ue?ma[ue]:"\u2423",ve,ge+19,m?15:16,ue===p?ht:Ci,"center"),u.push([ve,ge,se,de])}},hit(S,m){return u.findIndex(([x,I,L,U])=>Math.abs(S-x)<L/2&&m>I-U+24&&m<I+28)},down(S,m){let x=this.hit(S,m);x>=0&&(d=x)},move(S,m){p=n.touch?-1:this.hit(S,m)},out(){p=-1},up(){},type(S){let m=ma.indexOf(S.toLowerCase()==="'"?"\u2019":S.toLowerCase());return m<0?!1:(s.push(m),b=1.1,A(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:E,peek:()=>({t:i.t,right:i.right,text:y().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var Rh=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[is,ss,rs,as,os,ls,cs,hs]=Rh;function Lv(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),b=new Uint8Array(i),P=new Uint8Array(s),_=new Float64Array(s),h=new Float64Array(s),M=new Float64Array(8),C=(A,D)=>{let y=A/n|0,v=(y*t+A-y*n)*2;M[0]=D[v],M[1]=D[v+1],M[2]=D[v+2],M[3]=D[v+3];let T=v+t*2;return M[6]=D[T],M[7]=D[T+1],M[4]=D[T+2],M[5]=D[T+3],v};function E(A,D){D.fill(0);for(let y=0;y<s;y++){let v=C(y,A),T=v+t*2,w=a[y],g=M[0]*w,S=M[1]*w,m=M[2]*w,x=M[3]*w,I=M[4]*w,L=M[5]*w,U=M[6]*w,F=M[7]*w;D[v]+=is*g+ss*S+rs*m+as*x+os*I+ls*L+cs*U+hs*F,D[v+1]+=ss*g+is*S+hs*m+cs*x+ls*I+os*L+as*U+rs*F,D[v+2]+=rs*g+hs*S+is*m+ls*x+cs*I+as*L+os*U+ss*F,D[v+3]+=as*g+cs*S+ls*m+is*x+hs*I+rs*L+ss*U+os*F,D[T+2]+=os*g+ls*S+cs*m+hs*x+is*I+ss*L+rs*U+as*F,D[T+3]+=ls*g+os*S+as*m+rs*x+ss*I+is*L+hs*U+cs*F,D[T]+=cs*g+as*S+os*m+ss*x+rs*I+hs*L+is*U+ls*F,D[T+1]+=hs*g+rs*S+ss*m+os*x+as*I+cs*L+ls*U+is*F}for(let y=0;y<i;y++)b[y]&&(D[y]=0)}function R(A,D){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let w=T/n|0,g=(w*t+T-w*n)*2,S=g+t*2,m=a[T]*Rh[0];for(let x=0;x<4;x++)p[g+x]+=m,p[S+x]+=m}E(o,u);let y=0;for(let T=0;T<i;T++)l[T]=b[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],y+=l[T]*f[T];let v=0;for(;v<A&&y>1e-12;v++){E(d,u);let T=0;for(let m=0;m<i;m++)T+=d[m]*u[m];let w=y/T,g=0;for(let m=0;m<i;m++)o[m]+=w*d[m],l[m]-=w*u[m],f[m]=l[m]/p[m],g+=l[m]*f[m];let S=g/y;y=g;for(let m=0;m<i;m++)d[m]=f[m]+S*d[m];if(v%4===3&&performance.now()>D)break}return v}return{nx:n,ny:e,x:r,u:o,set(A,D,y=.42){c.fill(0),b.fill(0),P.fill(0);let v=ce(Math.round(y*e),2,e-3);for(let T=0;T<n;T++)P[v*n+T]=1;for(let T=0;T<=n;T++)c[(v*t+T)*2+1]=1.6/n;for(let[T,w,g]of A){let S=ce(Math.round(T*n),1,n-1),m=ce(Math.round(w*e),1,e-1);for(let x=-1;x<=1;x++)for(let I=-1;I<=1;I++){let L=((m+x)*t+S+I)*2;g?b[L]=b[L+1]=1:c[L+1]+=.5/9}for(let x=-2;x<2;x++)for(let I=-2;I<2;I++)S+I>=0&&S+I<n&&m+x>=0&&m+x<e&&Math.hypot(I+.5,x+.5)<2&&(P[(m+x)*n+S+I]=1)}for(let T=0;T<i;T++)b[T]&&(o[T]=0);D&&(r.fill(1),o.fill(0))},loosen(A){let D=0;for(let y=0;y<s;y++)D+=r[y];D/=s;for(let y=0;y<s;y++)r[y]=Qe(r[y],D,A)},step(A,D,y){let v=performance.now();R(D,v+y);let T=0;for(let m=0;m<s;m++){C(m,o);let x=0;for(let I=0;I<8;I++){let L=0;for(let U=0;U<8;U++)L+=Rh[I*8+U]*M[U];x+=L*M[I]}_[m]=3*r[m]*r[m]*x,_[m]>T&&(T=_[m])}for(let m=0;m<e;m++)for(let x=0;x<n;x++){let I=0,L=0;for(let F=Math.max(0,m-1);F<=Math.min(e-1,m+1);F++)for(let k=Math.max(0,x-1);k<=Math.min(n-1,x+1);k++){let O=1.8-Math.hypot(k-x,F-m),W=F*n+k;O>0&&(I+=O*r[W]*_[W],L+=O)}let U=m*n+x;h[U]=Math.sqrt(I/L/r[U]/(T||1))}let w=0,g=1e3,S=(m,x)=>P[m]?1:ce(r[m]*h[m]/x,Math.max(.02,r[m]-.1),Math.min(1,r[m]+.1));for(let m=0;m<34;m++){let x=(w+g)/2,I=0;for(let L=0;L<s;L++)I+=S(L,x);I>A*s?w=x:g=x}for(let m=0;m<s;m++)r[m]=S(m,g);return performance.now()-v}}}function bd(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,b=.7,P=n.preview?.2:.22,_=n.preview,h=()=>_?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],M=D=>s.set(o,D,b);function C(){o=h(),b=_?.8:p?.66:.7,f=1,u=0,d=P,M(!0)}let E=(D,y)=>[ce((D-a[0])/a[2],.03,.97),ce((y-a[1])/a[3],.04,.96)],R=(D,y)=>o.findIndex(([v,T])=>Math.hypot(a[0]+v*a[2]-D,a[1]+T*a[3]-y)<30),A=()=>a[1]+b*a[3];return{size(D,y,v){let T=p;e=D,t=y,i=v,p=t>e;let w=_?t*.05:p?136:Math.min(104,t*.24),g=_?t*.05:p?92:62,S=_||p?0:Math.max(24,e*.05);if(a=[S,w,e-S*2,t-w-g],s&&T===p)return;let m=_?2500:n.touch?2300:4200,x=Math.sqrt(a[2]*a[3]/m),I=Math.round(a[2]/x),L=Math.round(a[3]/x);r?.dispose(),s=Lv(I,L),r=Vn(I+2,L+2),C()},step(D){if(u+=D,f+=(d-f)*(1-Math.exp(-D*.8)),_){let y=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(y-o[2][0])>.02&&(o[2]=[y,.76],M(),s.loosen(.02))}s.step(f,_?14:34,_?2:7)},draw(D){let{nx:y,ny:v,x:T}=s,w=r.v,g=y+2;w.fill(0);for(let I=0;I<v;I++)for(let L=0;L<y;L++)w[(I+1)*g+L+1]=T[I*y+L];let S=a[2]/y,m=a[3]/v;r.paint(D,a[0]-S,a[1]-m,a[2]+S*2,a[3]+m*2,i,{deep:S*1.4,lo:.34,hi:.98,far:S*.9});let x=_?e*.032:n.touch?13:15;for(let[I,L,U]of o)bt(D,U?"steel":"pearl",a[0]+I*a[2],a[1]+L*a[3],x)},down(D,y){c=R(D,y),c<0&&Math.abs(y-A())<16&&(c=-2),l=[D,y,!1]},move(D,y){if(l&&(Math.hypot(D-l[0],y-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let v=b;if(b=ce((y-a[1])/a[3],.12,.9),Math.abs(b-v)<.004){b=v;return}}else{let[v,T]=E(D,y);o[c]=[v,T,o[c][2]]}M(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let D=o.filter(y=>!y[2]).length;c>=0?!o[c][2]&&D>1&&o.splice(c,1):D<7&&o.push(E(l[0],c===-2?A()-12:l[1])),M(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let D=o.filter(y=>!y[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${D} ${D===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:b,left:s.x.reduce((D,y)=>D+y,0)/s.x.length})}}var us=.1;function Dv(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(us),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,b=1/36,P=[0,3,4,1,2,7,8,5,6],_=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],M=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(R,A,D,y)=>{let v=1-1.5*(D*D+y*y);R[0][A]=u*v;for(let T=1;T<9;T++){let w=3*(_[T]*D+h[T]*y);R[T][A]=(T<5?p:b)*(v+w+w*w/2)}};for(let R=0;R<i;R++)C(r,R,us,0),C(a,R,us,0);function E(){let[R,A,D,y,v,T,w,g,S]=r,[m,x,I,L,U,F,k,O,W]=a,G=[0,0,0,0,0,0,0,0,0],V=0,Y=0;for(let z=1;z<e-1;z++)for(let X=1,j=z*n+1;X<n-1;X++,j++){if(l[j])continue;let fe=R[j],se,$,me,de,ue,ve,ge,Se;if(f[j]){for(let ye=1;ye<9;ye++)if(l[j+M[ye]]){let Ae=r[P[ye]][j];G[ye]=Ae,V-=2*Ae*_[ye],Y-=2*Ae*h[ye]}else G[ye]=r[ye][j+M[ye]];se=G[1],$=G[2],me=G[3],de=G[4],ue=G[5],ve=G[6],ge=G[7],Se=G[8]}else se=A[j-1],$=D[j-n],me=y[j+1],de=v[j+n],ue=T[j-1-n],ve=w[j+1-n],ge=g[j+1+n],Se=S[j-1+n];let Re=fe+se+$+me+de+ue+ve+ge+Se,xe=(se+ue+Se-me-ve-ge)/Re,Ye=($+ue+ve-de-ge-Se)/Re,qe=1-1.5*(xe*xe+Ye*Ye),q=Re*p,Oe=Re*b,De=3*xe,H=3*Ye,N=De+H,K=De-H,te=De*De/2,oe=H*H/2,_e=N*N/2,we=K*K/2;o[j]=xe,c[j]=Ye;let ae=q*(qe+De+te),he=q*(qe+H+oe),Ee=q*(qe-De+te),Fe=q*(qe-H+oe),Te=Oe*(qe+N+_e),Me=Oe*(qe-K+we),ke=Oe*(qe-N+_e),Be=Oe*(qe+K+we),Ze=se-ae+me-Ee+ue-Te+ve-Me+ge-ke+Se-Be,Z=$-he+de-Fe+ue-Te+ve-Me+ge-ke+Se-Be,be=ue-Te-ve+Me+ge-ke-Se+Be,le=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Ze*Ze+Z*Z+2*be*be)/Re)));m[j]=fe+(Re*u*qe-fe)*le,x[j]=se+(ae-se)*le,I[j]=$+(he-$)*le,L[j]=me+(Ee-me)*le,U[j]=de+(Fe-de)*le,F[j]=ue+(Te-ue)*le,k[j]=ve+(Me-ve)*le,O[j]=ge+(ke-ge)*le,W[j]=Se+(Be-Se)*le}for(let z=0;z<n;z++)C(a,z,us,0),C(a,i-n+z,us,0);for(let z=1;z<e-1;z++){let X=z*n;C(a,X,us,0);for(let j=0;j<9;j++)a[j][X+n-1]=a[j][X+n-2];o[X+n-1]=o[X+n-2],c[X+n-1]=c[X+n-2]}d.fx=V,d.fy=Y;let ee=r;r=a,a=ee}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:E,fill(R){let A=l.slice();l.fill(0);for(let D=2;D<e-2;D++)for(let y=3;y<n-3;y++){let v=!1;for(let T=0,w=R.length-1;T<R.length;w=T++){let[g,S]=R[T],[m,x]=R[w];S>D!=x>D&&y<(m-g)*(D-S)/(x-S)+g&&(v=!v)}v&&(l[D*n+y]=1)}for(let D=n+1;D<i-n-1;D++){l[D]?o[D]=c[D]=0:A[D]&&(C(r,D,0,0),C(a,D,0,0)),f[D]=0;for(let y=1;y<9;y++)l[D+M[y]]&&(f[D]=1)}},at(R,A){R=ce(R,0,n-1.001),A=ce(A,0,e-1.001);let D=R|0,y=A|0,v=R-D,T=A-y,w=y*n+D,g=(1-v)*(1-T),S=v*(1-T),m=(1-v)*T,x=v*T;return[o[w]*g+o[w+1]*S+o[w+n]*m+o[w+n+1]*x,c[w]*g+c[w+1]*S+c[w+n]*m+c[w+n+1]*x]}}}var Fv=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),Ch={Wing:[Fv,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function wd(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],b=0,P=0,_=0,h=0,M=1,C=n.preview?6:5,E=(y,v)=>r?[t>e?e-v*a:0,y*a]:[y*a,v*a],R=(y,v)=>r?[v/a,(e-y)/a]:[y/a,v/a];function A(){let[y]=c?[c]:Ch[o],v=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:v,w=Math.cos(l),g=Math.sin(l),S=s.W*(n.preview?.36:.32),m=s.H/2,x=y.map(([V,Y])=>[S+(V*w-Y*g)*T,m+(V*g+Y*w)*T]);M=Math.max(...x.map(V=>V[0]))-Math.min(...x.map(V=>V[0])),M=Math.max(M,Math.max(...x.map(V=>V[1]))-Math.min(...x.map(V=>V[1]))),s.fill(x);let I=u.v,L=s.W;I.fill(0);let U=x.map(V=>V[0]),F=x.map(V=>V[1]),k=Math.max(1,Math.min(...U)-6|0),O=Math.min(L-2,Math.max(...U)+7|0),W=Math.max(1,Math.min(...F)-6|0),G=Math.min(s.H-2,Math.max(...F)+7|0);for(let V=W;V<=G;V++)for(let Y=k;Y<=O;Y++){let ee=!1,z=1e9;for(let X=0,j=x.length-1;X<x.length;j=X++){let[fe,se]=x[X],[$,me]=x[j],de=$-fe,ue=me-se;se>V!=me>V&&Y<de*(V-se)/ue+fe&&(ee=!ee);let ve=ce(((Y-fe)*de+(V-se)*ue)/(de*de+ue*ue||1)),ge=Y-fe-de*ve,Se=V-se-ue*ve;z=Math.min(z,ge*ge+Se*Se)}z=Math.sqrt(z)*(ee?1:-1),I[r?Y*s.H+(s.H-1-V):V*L+Y]=ce(.42+(z+.6)*.11)}}function D(){let y=n.preview?22:ce(Math.round(s.H*.26),20,44);p=Array.from({length:y},(v,T)=>{let w=(T+.5)/y*(s.H-4)+2;return{y:w,pts:Array.from({length:Math.ceil(s.W*.12/1.4)},(g,S)=>[s.W*.12-S*1.4,w]).filter(g=>g[0]>0)}})}return{size(y,v,T){let w=s&&r;e=y,t=v,i=T,r=t>e*1.15;let g=r?t:e,S=r?e:t,m=n.preview?9e3:n.touch?15e3:3e4,x=Math.sqrt(g*S/m);if(s&&w===r&&Math.abs(Math.ceil(g/x)-s.W)<3){a=g/(s.W-1);return}a=x,s=Dv(Math.ceil(g/x)+1,Math.ceil(S/x)+1,n.preview?.518:.512),u?.dispose(),u=Vn(r?s.H:s.W,r?s.W:s.H),A(),D()},step(y){if(h+=y,b++,n.preview){let S=.1+.3*Math.max(0,Math.sin(h*.45-.6));Math.abs(S-l)>.02&&(l=S,A())}let v=performance.now(),T=0;for(;T<C&&(T<2||performance.now()-v<9);T++)s.step();let w=.5*us*us*M,g=.03;P+=(s.out.fx/w-P)*g,_+=(-s.out.fy/w-_)*g;for(let S of p){for(let m of S.pts){let[x,I]=s.at(m[0],m[1]),[L,U]=s.at(m[0]+x*T/2,m[1]+I*T/2);m[0]+=L*T,m[1]+=U*T}for((!S.pts.length||S.pts[S.pts.length-1][0]>1.3)&&S.pts.push([0,S.y]);S.pts.length&&S.pts[0][0]>s.W-1.5;)S.pts.shift();for(let m=S.pts.length-1;m>0;m--){let x=S.pts[m],I=S.pts[m-1];if(s.solid[(x[1]+.5|0)*s.W+(x[0]+.5|0)]){I&&(I[2]=1),S.pts.splice(m,1),S.pts[m]&&(S.pts[m][2]=1);continue}if(x[2])continue;let L=Math.hypot(x[0]-I[0],x[1]-I[1]);L>9?x[2]=1:L>2.4&&S.pts.length<(n.preview?260:560)&&S.pts.splice(m,0,[(x[0]+I[0])/2,(x[1]+I[1])/2])}S.pts.length>640&&S.pts.shift()}},draw(y){let v=n.preview?1:1.25,T=(p.length-1)/2;if(y.lineJoin=y.lineCap="round",p.forEach((S,m)=>{let x=Math.abs(m-T)<1.1;y.strokeStyle=x?Mt:"rgba(11,12,13,.62)",y.lineWidth=x?v*1.5:v,y.beginPath(),S.pts.forEach((I,L)=>{let[U,F]=E(I[0],I[1]);L&&!I[2]?y.lineTo(U,F):y.moveTo(U,F)}),y.stroke()}),!n.preview){let S=t>e,m=0,x=S?0:-20,I=S?250:270,L=S?200:170;y.save(),y.globalCompositeOperation="destination-out",y.translate(m,x),y.scale(I,L);let U=y.createRadialGradient(.3,S?.52:.44,0,.3,S?.52:.44,.62);U.addColorStop(0,"#000"),U.addColorStop(.55,"#000"),U.addColorStop(1,"#0000"),y.fillStyle=U,y.fillRect(-.4,0,1.6,1.2),y.restore()}let w=r?e-(s.H-1)*a-a/2:-a/2,g=-a/2;u.paint(y,w,g,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&ti(y,d,ht,3)},down(y,v){let[T,w]=R(y,v),g=s.W*.32,S=s.H/2;Math.hypot(T-g,w-S)<M*.62?f=[Math.atan2(w-S,T-g),l,T,w]:d=[[y,v]]},move(y,v){if(f){let[,T]=R(y,v),w=ce(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(w-l)>.012&&(l=w,A())}else if(d){let T=d[d.length-1];Math.hypot(y-T[0],v-T[1])>5&&d.push([y,v])}},up(){f=null;let y=d;if(d=null,!y)return;let v=y.map(([L,U])=>R(L,U)),T=v.map(L=>L[0]),w=v.map(L=>L[1]),g=Math.max(...T)-Math.min(...T),S=Math.max(...w)-Math.min(...w);if(Math.min(g,S)<5||v.length<8)return n.tell?.("Draw a closed shape",2500);let m=Math.min(1,s.W*.4/g,s.H*.6/S),x=(Math.max(...T)+Math.min(...T))/2,I=(Math.max(...w)+Math.min(...w))/2;c=v.map(([L,U])=>[(L-x)*m,(U-I)*m]),l=0,A()},key(y,v){if(v){if(y==="ArrowUp"||y==="ArrowRight")l=ce(l+.05,-1.2,1.2);else if(y==="ArrowDown"||y==="ArrowLeft")l=ce(l-.05,-1.2,1.2);else return;A()}},more:()=>[[c?"Yours":o,()=>{let y=Object.keys(Ch);o=c?y[0]:y[(y.indexOf(o)+1)%y.length],c=null,l=Ch[o][1],A()}]],read:()=>[Math.max(0,P).toFixed(2),`drag. Lift: ${_.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:P,lift:_,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Nv(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,M)=>{M?t.set(h,M):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let M=20+18*Math.sqrt(h);d(e-h,Math.round(M*(.5+n()))),d(e+h,-Math.round(M*(.5+n())))}function p(h,M){let C=o,E=M,R=0;for(let A=0;A<400&&E>0;A++){u();let D=h>0?s:i,y=Math.abs(f(D)),v=Math.min(y,E);if(!v)break;d(D,f(D)+h*v),E-=v,R+=v*D,o=D,l.push([D,h*v])}return u(),{got:M-E,price:R/Math.max(1,M-E),from:C,to:o}}function b(h,M,C){(h>0?M>=s:M<=i)||(d(M,f(M)+h*C),h>0?i=Math.max(i,M):s=Math.min(s,M))}function P(h){c+=h,l=[],a+=on(n)*5.5*Math.sqrt(h),r+=(-r*.5+on(n)*.9/Math.sqrt(h)*.55)*h;let M=(i+s)/2;for(let C=_(420*h);C>0;C--){let E=n()<.5+ce((a-M)*.006,-.2,.2)?1:-1,R=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),A=n()<.015&&R>6;b(E,E>0?s-R:i+R,A?260+n()*500|0:4+n()*26|0)}for(let[C,E]of t){let R=Math.abs(C-M);R>130?t.delete(C):n()<h*(.3+R*.004)&&d(C,Math.trunc(E*n()*.9))}for(let C=_(30*h*(1+Math.abs(r)*.9));C>0;C--){let E=.5+.34*Math.tanh(r*.9+(a-M)*.035);p(n()<E?1:-1,8+Math.exp(on(n)*.9+3)|0)}u()}let _=h=>{let M=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+on(n)*Math.sqrt(h)));let E=n();for(;E>C;)M++,E*=n();return M};return{step:P,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function Sd(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],b=[],P=0,_=1e4,h=0,M=90,C=0,E=0,R=60,A=new Map,D=gt(n.preview?12:Date.now()&65535),y=n.preview?.1:.075,v=x=>`$${(x/100).toFixed(2)}`,T=()=>{s=Nv(D),p=[],b=[],A.clear();for(let x=0;x<40;x++)s.step(.1);if(u=_=s.mid,o)for(let x=0;x<o;x++)S()},w=()=>Math.ceil(R);function g(x){let I=1-Math.exp(-x*5);for(let[L,U]of s.book){let F=Math.abs(U),k=A.get(L)||0;A.set(L,k+(F-k)*I)}for(let[L,U]of A)s.book.has(L)||(U<1?A.delete(L):A.set(L,U*(1-I)))}function S(){s.step(y),g(y);let x=Math.floor(s.mid-75),I=new Uint8Array(150);for(let F=0;F<150;F++){let k=A.get(x+F)||0;I[F]=Math.round(255*(1-Math.exp(-k/420)))}let L=0,U=0;for(let[,F]of s.trades)F>0?L+=F:U-=F;p.push({lo:x,c:I,p:_+=(s.mid-_)*.45,bid:s.bid,ask:s.ask,buy:L,sell:U}),p.length>o+2&&(p.shift(),b=b.filter(F=>--F.i>0))}function m(x){let I=s.mid,L=s.take(x,900);if(!L.got)return;b.push({i:p.length-1,p:L.to,side:x});let U=Math.max(1,Math.round(Math.abs(s.mid-I)));n.tell?.(`You ${x>0?"bought":"sold"} ${L.got} at ${v(L.price)} on average. That moved the price ${U} ${U===1?"cent":"cents"}`,5e3)}return{size(x,I,L){e=x,t=I,i=L;let U=n.preview;for(M=U?e*.17:t>e?92:168,C=U?0:t>e?148:t<500?78:132,E=U?0:58,R=U||t<500?34:52,l=(t-C-E)/R,c=U?3:t>e?2.5:4,o=Math.ceil((e-M)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):S()}for(;p.length>o+2;)p.shift()},step(x){for(P+=x,d+=x;d>y;)d-=y,S();u+=(s.mid-u)*(1-Math.exp(-x*1.4))},draw(x){let I=t-C-E,L=z=>C+I/2-(z-u)*l,U=p.length,F=d/y,k=z=>e-M-(U-1-z+F)*c,O=Math.floor(u-75),W=a.createImageData(o+1,600),G=W.data;for(let z=Math.max(0,U-o-1),X=o+1-(U-z);z<U;z++,X++){let{lo:j,c:fe}=p[z];if(!(X<0))for(let se=0;se<150;se++){let $=O+149-se-j;if($<0||$>149)continue;let me=fe[$]*.62;for(let de=0;de<3;de++){let ue=((se*4+de)*(o+1)+X)*4;G[ue]=11,G[ue+1]=12,G[ue+2]=13,G[ue+3]=me}}}a.putImageData(W,0,0),x.save(),x.beginPath(),x.rect(0,C,e-M,I),x.clip(),x.imageSmoothingEnabled=!1,x.drawImage(r,k(U-1)-o*c,L(O+149)-l/2,(o+1)*c,150*l),x.imageSmoothingEnabled=!0;let V=n.preview?1.8:2.4;for(let[z,X]of[["rgba(246,246,244,.9)",V*3],[Mt,V]]){x.strokeStyle=z,x.lineWidth=X,x.lineJoin="round",x.beginPath();for(let j=0;j<U;j++){let fe=k(j)+c/2,se=L(p[j].p);j?x.lineTo(fe,se):x.moveTo(fe,se)}x.lineTo(e-M,L(_)),x.stroke()}for(let z of b){let X=k(z.i)+c/2,j=L(p[z.i].p);x.fillStyle="#fff",x.strokeStyle=ht,x.lineWidth=2,x.beginPath(),x.arc(X,j,6,0,7),x.fill(),x.stroke()}x.restore();let Y=e-M+(n.preview?6:10),ee=M-(n.preview?8:t>e?58:88);for(let[z,X]of A){let j=L(z);if(j<C||j>C+I)continue;let fe=ee*(1-Math.exp(-X/420));x.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",x.fillRect(Y,j-l/2+.75,fe,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,X=10;for(let $=Math.ceil((u-R/2+2)/X)*X;$<u+R/2-1;$+=X)Math.abs($-_)>3&&Ht(x,v($),e-(t>e?8:18),L($)+z*.35,z,Ci,"right");let j=L(_);x.fillStyle=Mt;let fe=t>e?50:66,se=z+10;x.beginPath(),x.roundRect?x.roundRect(e-fe-(t>e?3:10),j-se/2,fe,se,4):x.rect(e-fe-10,j-se/2,fe,se),x.fill(),Ht(x,v(_),e-(t>e?8:18),j+z*.35,z,"#fff","right")}},key(x,I){I&&(x==="ArrowUp"&&m(1),x==="ArrowDown"&&m(-1))},more:()=>[["Buy 900",()=>m(1)],["Sell 900",()=>m(-1)]],read:()=>{let x=s.ask-s.bid;return[v(_),`buyers and sellers are ${x} ${x===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:b.length})}}var Uv=Uint16Array.from({length:65536},(n,e)=>Hn.toHalfFloat((e-32768)/4096)),Ih=n=>Uv[n<=-8?0:n>=7.99?65535:n*4096+32768|0],kv=.105,Ed=[.55,.75];function Td(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,b=null,P=!1,_=1.2,h=null,M=null,C=null,E=null,R=null,A=gt(4),D=Array.from({length:7},(I,L)=>{let U=[.5,1.9,3.3,4.4,5.6,.1,2.6][L],F=[10,13.5,12,17,15,24,29][L];return{x:Math.cos(U)*F,y:Math.sin(U)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:L*1.7}}),y,v,T,w;function g(I,L,U,F){let k=I/f,O=L/f,W=Math.max(1.5,U/f),G=Math.ceil(W*2.2);for(let V=Math.max(1,O-G|0);V<Math.min(r-1,O+G);V++)for(let Y=Math.max(1,k-G|0);Y<Math.min(s-1,k+G);Y++){let ee=((Y-k)**2+(V-O)**2)/(W*W);ee<5&&(o[V*s+Y]+=F*Math.exp(-ee)*(1-ee*.55))}}function S(){let I=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([L,U,F,k])=>({k:L,x:U*e,y:F*t,r:k*I*(n.preview?1.15:1),vx:0,vy:0}))}function m(I){if(R===I)return;R=I;let L=n.preview?150:n.touch?170:260,U=new Gt(1,1,L,Math.round(L*t/e));M=new Pt(8,8,{type:Tt,depthBuffer:!1});let F={T:{value:null},size:{value:new $e},deep:{value:1}};h=new Vt;let k=new ct(U,new yt({depthTest:!1,depthWrite:!1,side:en,transparent:!0,blending:$i,blendEquation:Qn,blendSrc:ei,blendDst:ei,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${xr} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:"precision highp float;varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);o=abs(ax.x*ay.y-ax.y*ay.x);n=abs(bx.x*by.y-bx.y*by.x);gl_FragColor=vec4(min(o/max(n,1e-4),14.));}"}));k.frustumCulled=!1,h.add(k);let O={...F,C:{value:M.texture},B:{value:[0,1,2].map(()=>new mt)},tile:{value:100},unit:{value:1}};E=new Vt;let W=new ct(new Gt(2,2),new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:O,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${xr} ${El} ${Tl}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      vec3 light(vec2 f){vec2 s=f/size,d=vec2(deep*.010)/size;return vec3(texture2D(C,s-d).r,texture2D(C,s).r,texture2D(C,s+d).r);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${Ed[0]},${Ed[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.62+.05)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);col+=vec3(1.,.99,.97)*room(r,.6)*F*.85;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,E.add(W),E.u=O}let x=(I,L)=>{let U=ce(I/f|0,1,s-2),F=ce(L/f|0,1,r-2),k=F*s+U;return[c[k*4+4]-c[k*4-4],c[(k+s)*4]-c[(k-s)*4]]};return{size(I,L,U){let F=e,k=t;e=I,t=L,i=U;let O=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/O),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new wn(new Uint16Array(s*r*4),s,r,qt,Tt),l.minFilter=l.magFilter=At,[y,v]=[0,1].map(()=>D.map(()=>new Float32Array(s))),[T,w]=[0,1].map(()=>D.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/k;else S();R=null,M?.dispose()},step(I){d+=I;let L=n.preview?3:2;d>_&&(_=d+(P?.05+A()*.08:n.preview?1.6+A()*2:3+A()*3),(P||n.preview)&&g(A()*e,A()*t,Math.min(e,t)*(P?.012:.03),P?-.42:-.24));for(let V=0;V<L;V++){for(let Y=1;Y<r-1;Y++)for(let ee=1,z=Y*s+1;ee<s-1;ee++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let Y=0;Y<a.length;Y++)a[Y]+=o[Y];for(let Y=0;Y<s;Y++)a[Y]=a[Y+s],a[(r-1)*s+Y]=a[(r-2)*s+Y];for(let Y=0;Y<r;Y++)a[Y*s]=a[Y*s+1],a[Y*s+s-1]=a[Y*s+s-2]}let U=Math.max(e,t);D.forEach((V,Y)=>{for(let ee=0;ee<s;ee++){let z=V.x*ee*f/U*1.7-V.s*d+V.p;y[Y][ee]=Math.sin(z)*V.a,v[Y][ee]=Math.cos(z)*V.a}for(let ee=0;ee<r;ee++){let z=V.y*ee*f/U*1.7;T[Y][ee]=Math.sin(z),w[Y][ee]=Math.cos(z)}});let F=0;for(let V=0;V<a.length;V+=7)F+=a[V];F/=a.length/7;for(let V=0,Y=0;V<r;V++)for(let ee=0;ee<s;ee++,Y++){let z=a[Y]-F;for(let X=0;X<7;X++)z+=y[X][ee]*w[X][V]+v[X][ee]*T[X][V];c[Y*4]=z}let k=26/(U/f)*10,O=l.image.data,W=U/f/100*.56;for(let V=0,Y=0;V<r;V++)for(let ee=0;ee<s;ee++,Y++){let z=ee?Y-1:Y,X=ee<s-1?Y+1:Y,j=V?Y-s:Y,fe=V<r-1?Y+s:Y;O[Y*4]=Ih(c[Y*4]),O[Y*4+1]=Ih((c[X*4]-c[z*4])*W),O[Y*4+2]=Ih((c[fe*4]-c[j*4])*W)}l.needsUpdate=!0;let G=Math.min(e,t);u.forEach((V,Y)=>{if(Y===p&&b){let z=V.x,X=V.y;V.x+=(b[0]-V.x)*Math.min(1,I*14),V.y+=(b[1]-V.y)*Math.min(1,I*14),V.vx=(V.x-z)/I,V.vy=(V.y-X)/I}else{let[z,X]=x(V.x,V.y);V.vx+=-z*W*G*1.5*I,V.vy+=-X*W*G*1.5*I;let j=Math.exp(-I*.9);V.vx*=j,V.vy*=j,V.x+=V.vx*I,V.y+=V.vy*I}V.x<V.r&&(V.x=V.r,V.vx=Math.abs(V.vx)*.6),V.x>e-V.r&&(V.x=e-V.r,V.vx=-Math.abs(V.vx)*.6),V.y<V.r&&(V.y=V.r,V.vy=Math.abs(V.vy)*.6),V.y>t-V.r&&(V.y=t-V.r,V.vy=-Math.abs(V.vy)*.6);let ee=Math.hypot(V.vx,V.vy);if(ee>G*.05){let z=Math.min(1,ee/G)*.1;g(V.x+V.vx/ee*V.r*.8,V.y+V.vy/ee*V.r*.8,V.r*.55,z),g(V.x-V.vx/ee*V.r*.8,V.y-V.vy/ee*V.r*.8,V.r*.55,-z)}for(let z of u){if(z===V)continue;let X=z.x-V.x,j=z.y-V.y,fe=Math.hypot(X,j)||1,se=V.r+z.r-fe;if(se>0){let $=X/fe,me=j/fe;V.x-=$*se/2,V.y-=me*se/2,z.x+=$*se/2,z.y+=me*se/2;let de=(V.vx-z.vx)*$+(V.vy-z.vy)*me;de>0&&(V.vx-=$*de*.9,V.vy-=me*de*.9,z.vx+=$*de*.9,z.vy+=me*de*.9)}}})},draw(I){let L=Math.round(e*i),U=Math.round(t*i),F=Qi(L,U);if(!F){I.fillStyle="#b9d3d6",I.fillRect(0,0,e,t);for(let G of u)Bt(I,G.k,G.x,G.y,G.r);return}m(F);let k=E.u,O=Math.max(e,t),W=n.preview?.8:Math.min(1,1100/L);M.setSize(Math.round(L*W),Math.round(U*W)),k.T.value=l,k.size.value.set(L,U),k.deep.value=O*kv*i*(n.preview?1.1:.8),k.tile.value=Math.min(e,t)*i/(n.preview?3:5),k.unit.value=Math.max(1,i*.9),u.forEach((G,V)=>k.B.value[V].set(G.x*i,G.y*i,G.r*i,0)),F.r.setRenderTarget(M),F.r.clear(),F.r.render(h,F.cam),es(F,E,I,L,U,0,0,e,t);for(let G of u)Bt(I,G.k,G.x,G.y,G.r)},down(I,L){b=[I,L],p=u.findIndex(U=>Math.hypot(U.x-I,U.y-L)<U.r+14),p<0&&g(I,L,Math.min(e,t)*.034,-.42)},move(I,L){let U=b||[I,L],F=Math.hypot(I-U[0],L-U[1]);p<0&&F>1&&F<300&&g(I,L,Math.min(e,t)*.026,-Math.min(.11,F*.005)),b=[I,L]},up(){p=-1,n.touch&&(b=null)},out(){p<0&&(b=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],S()},redo:"Calm",more:()=>[[P?"Stop the rain":"Rain",()=>{P=!P,_=d}]],dispose(){l?.dispose(),M?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(I=>[I.x|0,I.y|0]),rain:P,top:a.reduce((I,L)=>Math.max(I,Math.abs(L)),0)})}}var ga=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function Ad(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,b=0,P=null,_=!1,h=[0,0],M=10,C=0,E=gt(12);function R(v,T,w){let g=v/u,S=T/u;for(let m=Math.max(1,S-w|0);m<=Math.min(a-2,S+w);m++)for(let x=Math.max(1,g-w|0);x<=Math.min(r-2,g+w);x++)if((x-g)**2+(m-S)**2<=w*w){let I=m*r+x;c[I]=.5+E()*.1,o[I]=.35}}function A(){o.fill(1),c.fill(0),h=[e/2,t/2];for(let v=0;v<9;v++){let T=v/9*6.2832+E()*.5;R(h[0]+Math.cos(T)*M*(1.5+E()*.5),h[1]+Math.sin(T)*M*(1.5+E()*.5),2.6)}b=0}function D(){let[,v,T]=ga[p],w=v+T;for(let g=1;g<a-1;g++){let S=g*r+1;for(let m=1;m<r-1;m++,S++){let x=o[S],I=c[S],L=x*I*I;l[S]=x+.208*(o[S-1]+o[S+1]+o[S-r]+o[S+r]-4*x)-L+v*(1-x),f[S]=I+.104*(c[S-1]+c[S+1]+c[S-r]+c[S+r]-4*I)+L-w*I}}for(let g=0;g<r;g++)l[g]=l[(a-1)*r+g]=1,f[g]=f[(a-1)*r+g]=0;for(let g=0;g<a;g++)l[g*r]=l[g*r+r-1]=1,f[g*r]=f[g*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function y(){let v=h[0]/u,T=h[1]/u,w=M/u*1.75;for(let g=Math.max(1,T-w|0);g<=Math.min(a-2,T+w);g++)for(let S=Math.max(1,v-w|0);S<=Math.min(r-2,v+w);S++){let m=Math.hypot(S-v,g-T)/w;if(m<1){let x=g*r+S,I=m<.72?0:(m-.72)/.28;c[x]*=.75+.25*I}}}return{size(v,T,w){let g=n.preview?0:T>v?148:108,S=!n.preview&&T<500?34:n.preview?0:54;if(r&&Math.abs(v-e)+Math.abs(T-g-S-t)<4){s=w;return}e=v,t=T-g-S,i=g,s=w;let m=n.preview?11500:n.touch?19e3:4e4;if(u=Math.sqrt(e*t/m),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),M=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=Vn(r,a),A(),n.preview)for(let x=0;x<1500;x++)D(),y()},step(v){b+=v;let T=n.preview?7:n.touch?9:12;for(let g=0;g<T;g++)D();y(),P&&_==="draw"&&R(P[0],P[1],2.6),n.preview&&b>34&&(p=(p+1)%3,A());let w=0;for(let g=0;g<c.length;g+=5)c[g]>.16&&w++;C=w*5/c.length},draw(v){let T=d.v;for(let w=0;w<T.length;w++)T[w]=c[w]*2.3;d.paint(v,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),bt(v,"steel",h[0],h[1]+i,M)},down(v,T){T-=i,Math.hypot(v-h[0],T-h[1])<M+14?_="stone":(_="draw",P=[v,T])},move(v,T){if(T-=i,_==="stone")h=[ce(v,M,e-M),ce(T,M,t-M)];else if(_==="draw"){let w=P,g=Math.hypot(v-w[0],T-w[1]),S=Math.ceil(g/(u*3));for(let m=1;m<=S;m++)R(w[0]+(v-w[0])*m/S,w[1]+(T-w[1])*m/S,2.6);P=[v,T]}},up(){_=!1,P=null},read:()=>[Math.round(C*100)+"%","of the dish covered"],restart:A,redo:"Clear",more:()=>[[ga[(p+1)%ga.length][0],()=>{p=(p+1)%ga.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:C,kind:ga[p][0],bad:c.some(v=>!(v>-1&&v<2))})}}function Cd(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,b=0,P=0,_=0,h=null,M=4,C=1,E,R=0,A=gt(21),D=new Int32Array(8),y=new Float32Array(8),v=null;function T(){for(let g=0;g<i;g++){let S=A()*6.2832,m=Math.sqrt(A())*C*.22;s[g]=e/2+Math.cos(S)*m,r[g]=t/2+Math.sin(S)*m,a[g]=.3+A()*.4,o[g]=C*.24,c[g]=(A()-.5)*C*.1,l[g]=0}}function w(){if(v)return v;v=document.createElement("canvas"),v.width=v.height=64;let g=v.getContext("2d"),S=g.createRadialGradient(32,32,0,32,32,32);for(let[m,x]of[[0,.34],[.4,.21],[.7,.07],[1,0]])S.addColorStop(m,`rgba(12,13,18,${x})`);return g.fillStyle=S,g.fillRect(0,0,64,64),v}return{size(g,S){let m=e,x=t,I=i;e=g,t=S,C=Math.min(Math.max(e,t*1.1),t*1.6);let L=n.preview?260:n.touch?420:900;if(M=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,L!==I)i=L,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),E=Array.from({length:i},(U,F)=>F),T();else for(let U=0;U<i;U++)s[U]*=e/m,r[U]*=t/x;p=C*.055,b=Math.ceil(e/p)+2,P=Math.ceil(t/p)+2,u=new Int32Array(b*P)},step(g){_+=g;let S=C*.27,m=e/2+Math.sin(_*.37)*e*.24+Math.sin(_*.91)*e*.06,x=t/2+Math.sin(_*.53+1)*t*.2,I=.5+.3*Math.sin(_*.61),L=h||(n.preview&&_%13>9.5?[e*((_%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(_/13)*2.4)**2)]:null),U=C*(n.preview?.17:.13),F=M*4.7;u.fill(-1);for(let O=0;O<i;O++){let W=ce(r[O]/p|0,0,P-1)*b+ce(s[O]/p|0,0,b-1);d[O]=u[W],u[W]=O}let k=0;for(let O=0;O<i;O++){let W=0,G=ce(s[O]/p|0,0,b-1),V=ce(r[O]/p|0,0,P-1);for(let ge=Math.max(0,V-1);ge<=Math.min(P-1,V+1);ge++)for(let Se=Math.max(0,G-1);Se<=Math.min(b-1,G+1);Se++){let Re=0;for(let xe=u[ge*b+Se];xe>=0&&Re<26;xe=d[xe]){if(xe===O)continue;Re++;let Ye=s[xe]-s[O],qe=r[xe]-r[O],q=(a[xe]-a[O])*C*.3,Oe=Ye*Ye+qe*qe+q*q;if(W<7||Oe<y[W-1]){let De=W<7?W++:6;for(;De>0&&y[De-1]>Oe;)y[De]=y[De-1],D[De]=D[De-1],De--;y[De]=Oe,D[De]=xe}}}let Y=0,ee=0,z=0;if(W){let ge=0,Se=0,Re=0,xe=0,Ye=0,qe=0;for(let q=0;q<W;q++){let Oe=D[q],De=Math.sqrt(y[q])||1;if(ge+=s[Oe],Se+=r[Oe],Re+=a[Oe],xe+=o[Oe],Ye+=c[Oe],qe+=l[Oe],De<F){let H=(1-De/F)*C*3.4;Y-=(s[Oe]-s[O])/De*H,ee-=(r[Oe]-r[O])/De*H,z-=Math.sign(a[Oe]-a[O])*(1-De/F)*2.6}}Y+=(ge/W-s[O])*5+(xe/W-o[O])*4.2,ee+=(Se/W-r[O])*5+(Ye/W-c[O])*4.2,z+=(Re/W-a[O])*3+(qe/W-l[O])*3}let X=m-s[O],j=x-r[O],fe=Math.hypot(X,j)||1;Y+=X/fe*Math.min(fe,C*.35)*1.05,ee+=j/fe*Math.min(fe,C*.35)*1.05,z+=(I-a[O])*1.4,k+=fe;let se=0;if(L){let ge=s[O]-L[0],Se=r[O]-L[1],Re=Math.hypot(ge,Se)||1;Re<U&&(se=1-Re/U,Y+=ge/Re*se*C*8,ee+=Se/Re*se*C*8,z+=(a[O]>.5?1:-1)*se*5)}f[O]=Math.max(f[O]*Math.exp(-g*1.6),se);let $=(s[O]-e/2)/(e*.43),me=(r[O]-t/2)/(t*.4),de=Math.hypot($,me);if(de>.86){let ge=(de-.86)*C*9/de;Y-=$*ge,ee-=me*ge}o[O]+=(Y+(A()-.5)*C*.6)*g,c[O]+=(ee+(A()-.5)*C*.6)*g,l[O]=ce((l[O]+z*g)*.99,-.8,.8);let ue=Math.hypot(o[O],c[O])||1,ve=ce(ue,S*.7,S*(1.35+f[O]*.9))/ue;o[O]*=ve,c[O]*=ve}for(let O=0;O<i;O++)s[O]=ce(s[O]+o[O]*g,1,e-1),r[O]=ce(r[O]+c[O]*g,1,t-1),a[O]=ce(a[O]+l[O]*g,.02,1);R=k/i/C,h&&(h[2]=(h[2]||0)+g),Rd.f=L},draw(g){let S=w();E.sort((x,I)=>a[x]-a[I]);for(let x of E){let I=M*(.62+a[x]*.95),L=M*(1+a[x]*6.5),U=I*(1.5+a[x]*1.5);g.globalAlpha=1-a[x]*.55,g.drawImage(S,s[x]+L*.62-U,r[x]+L-U,U*2,U*2)}g.globalAlpha=1;for(let x of E)Bt(g,"black",s[x],r[x],M*(.62+a[x]*.95));let m=Rd.f;if(m&&(h||n.preview)){let x=M*2.6,I=x*2;g.drawImage(S,m[0]+x*1.1-I,m[1]+x*1.7-I,I*2,I*2),Bt(g,"steel",m[0],m[1],x)}},down(g,S){h=[g,S,0]},move(g,S){(h||!n.touch)&&(h=[g,S,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:R,bad:s.some(g=>!(g>=0&&g<=e))})}}var Rd={};var xa=56,Id=["Prism","Drop","Lens","Block"],Ov=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<xa;i++){let s=400+290*(i+.5)/xa,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Pd(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,b=null,P=null,_=0,h=[],M=!1,C=xa*(n.preview?14:22)*7;function E(){let v=o;if(M=!1,s===0){let T=v*.27;h=[0,1,2].map(w=>[Math.cos(-Math.PI/2+w*2.0944)*T,Math.sin(-Math.PI/2+w*2.0944)*T])}else if(s===3){let T=v*.105,w=v*.25;h=[[-T,-w],[T,-w],[T,w],[-T,w]]}else if(s===1)M=!0,h=Array.from({length:120},(T,w)=>{let g=w/120*6.2832;return[Math.cos(g)*v*.21,Math.sin(g)*v*.21]});else{M=!0;let T=v*.4,w=v*.25,g=Math.sqrt(T*T-w*w),S=Math.asin(w/T);h=[];for(let m=0;m<60;m++){let x=-S+2*S*m/60;h.push([Math.cos(x)*T-g,Math.sin(x)*T])}for(let m=0;m<60;m++){let x=-S+2*S*m/60;h.push([g-Math.cos(x)*T,-Math.sin(x)*T])}}}function R(v,T,w,g){let S=1e9,m=0,x=0,I=Math.cos(a),L=Math.sin(a),U=h.length,F=(v-r[0]*e)*I+(T-r[1]*t)*L,k=-(v-r[0]*e)*L+(T-r[1]*t)*I,O=w*I+g*L,W=-w*L+g*I;for(let V=0;V<U;V++){let Y=h[V],ee=h[(V+1)%U],z=ee[0]-Y[0],X=ee[1]-Y[1],j=O*X-W*z;if(Math.abs(j)<1e-9)continue;let fe=((Y[0]-F)*X-(Y[1]-k)*z)/j,se=((Y[0]-F)*W-(Y[1]-k)*O)/j;if(fe>.02&&fe<S&&se>=0&&se<=1)if(S=fe,M&&s===1)m=Y[0]+z*se,x=Y[1]+X*se;else if(M){let $=o*.4,me=Math.sqrt($*$-(o*.25)**2),de=V<60?1:-1;m=Y[0]+z*se+de*me,x=Y[1]+X*se}else m=X,x=-z}if(S>1e8)return null;let G=Math.hypot(m,x);return m/=G,x/=G,[S,m*I-x*L,m*L+x*I]}function A(){let v=d.attributes.position.array,T=d.attributes.color.array,w=d.attributes.side.array,g=C/xa/7,S=o*(s===0?.02:s===3?.03:.2),m=s===0||s===3?o*.0042:o*.0032,x=0,I=e+t,L=t*(n.preview||t>e?.5:.52),U=(F,k,O,W,G,V)=>{if(x>=C)return;let Y=O-F,ee=W-k,z=Math.hypot(Y,ee)||1,X=-ee/z*m,j=Y/z*m;for(let fe=0;fe<4;fe++){let se=fe<2,$=fe%2?1:-1,me=x*4+fe;v[me*3]=(se?F:O)+X*$,v[me*3+1]=(se?k:W)+j*$,w[me]=$;for(let de=0;de<3;de++)T[me*3+de]=G[de]*V}x++};for(let F=0;F<g;F++){let k=((F+.5)/g-.5)*S,O=Math.exp(-1.6*((F+.5)/g*2-1)**2)*21/g;for(let W=0;W<xa;W++){let[G,V]=Ov[W],Y=[[-20,L+k+((W*7+F*3)%11/11-.5)*S/g,1,0,O,!1,0]];for(;Y.length;){let[ee,z,X,j,fe,se,$]=Y.pop(),me=R(ee,z,X,j);if(!me){U(ee,z,ee+X*I,z+j*I,V,fe);continue}let de=ee+X*me[0],ue=z+j*me[0];if(U(ee,z,de,ue,V,fe*(se?.75:1)),$>4)continue;let[,ve,ge]=me,Se=-(X*ve+j*ge);Se<0&&(ve=-ve,ge=-ge,Se=-Se);let Re=se?G:1/G,xe=Re*Re*(1-Se*Se),Ye=X+2*Se*ve,qe=j+2*Se*ge;if(xe>=1){Y.push([de,ue,Ye,qe,fe,se,$+1]);continue}let q=Math.sqrt(1-xe),Oe=se?G:1,De=se?1:G,H=((Oe*Se-De*q)/(Oe*Se+De*q))**2,N=((Oe*q-De*Se)/(Oe*q+De*Se))**2,K=(H+N)/2;fe*K>O*.018&&Y.push([de,ue,Ye,qe,fe*K*.6,se,$+1]),Y.push([de,ue,Re*X+(Re*Se-q)*ve,Re*j+(Re*Se-q)*ge,fe*(1-K),!se,$+1])}}}_=x,d.setDrawRange(0,x*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function D(v){if(P===v)return;P=v,d=new an,d.setAttribute("position",new rn(new Float32Array(C*12),3)),d.setAttribute("color",new rn(new Float32Array(C*12),3)),d.setAttribute("side",new rn(new Float32Array(C*4),1));let T=new Uint32Array(C*6);for(let x=0;x<C;x++)T.set([x*4,x*4+1,x*4+2,x*4+2,x*4+1,x*4+3],x*6);d.setIndex(new rn(T,1));let w={value:new $e(1,1)};u=new Vt;let g=new ct(d,new yt({depthTest:!1,depthWrite:!1,side:en,transparent:!0,blending:$i,blendEquation:Qn,blendSrc:ei,blendDst:ei,uniforms:{size:w},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));g.frustumCulled=!1,u.add(g),b=new Pt(8,8,{type:Tt,depthBuffer:!1,generateMipmaps:!0,minFilter:_n});let S={L:{value:b.texture},size:w,at:{value:new Q},S:{value:1},kind:{value:0},px:{value:1}};p=new Vt,p.u=S;let m=new ct(new Gt(2,2),new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:S,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));m.frustumCulled=!1,p.add(m),f=!0}let y=v=>{s=v,E(),a=[.12,0,0,.5][v],r=[e>t?.42:.44,.5],v===0&&(r[1]=.5+o*.045/t),f=!0};return{size(v,T,w){e=v,t=T,i=w,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),y(s),P=null,b?.dispose(),d?.dispose()},step(v){c+=v,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(v){let T=Math.round(e*i),w=Math.round(t*i),g=Qi(T,w);if(!g){v.fillStyle="#0b0c0d",v.fillRect(0,0,e,t),n.preview||(v.fillStyle="#c9ccce",v.font='400 18px "Inter Tight",system-ui,sans-serif',v.textAlign="center",v.fillText("This piece needs 3D graphics,",e/2,t/2-12),v.fillText("and this browser has them off.",e/2,t/2+12),v.textAlign="left");return}D(g);let S=p.u;S.size.value.set(e,t),S.at.value.set(r[0]*e,r[1]*t,a),S.S.value=o,S.kind.value=s,S.px.value=1/i,(f||b.width!==T)&&(f=!1,b.setSize(T,w),A(),g.r.setRenderTarget(b),g.r.clear(),g.r.render(u,g.cam)),es(g,p,v,T,w,0,0,e,t)},down(v,T){let w=v-r[0]*e,g=T-r[1]*t;l=Math.hypot(w,g)<o*.09?["move",w,g]:["turn",Math.atan2(g,w)-a]},move(v,T){l&&(l[0]==="move"?r=[ce((v-l[1])/e,.1,.9),ce((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,v-r[0]*e)-l[1],f=!0)},up(){l=null},key(v,T){if(!T)return;let w={ArrowLeft:-.05,ArrowRight:.05}[v];w&&(a+=w,f=!0)},read:()=>null,restart(){y(s)},dark:!0,more:()=>[[Id[(s+1)%4],()=>y((s+1)%4)]],dispose(){d?.dispose(),b?.dispose()},peek:()=>({used:_,MOST:C,kind:Id[s],a})}}function Ld(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,b=0,P=.012,_=()=>n.preview?2300:n.touch?4600:12e3;function h(){let E=gt(d),R=()=>Math.sqrt(-2*Math.log(E()||1e-9))*Math.cos(6.2832*E());i=_(),s=new Float32Array(i*3),r=new Float32Array(i*3);let A=.45+E()*.5,D=E()<.5?1:-1,y=.3+E()*.24,v=1,T=v+A,w=1.5,g=Math.sqrt(2*T/w)*.94,S=Math.asin(ce(y/w*1.5,0,.9))*D,m=-Math.cos(S)*g,x=Math.sin(S)*g;o=[{m:v,p:[-w*A/T,0,0],v:[-m*A/T,-x*A/T,0],r:.44},{m:A,p:[w*v/T,0,(E()-.5)*.2],v:[m*v/T,x*v/T,0],r:.3}];let I=[[E()*.7-.35,E()*6.28,D],[.5+E()*.9,E()*6.28,E()<.7?D:-D]];for(let L=0;L<i;L++){let U=L<i*.62?0:1,F=o[U],[k,O,W]=I[U],G=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-E()*.93)))),V=E()*6.2832,Y=V-.62*Math.sin(2*(V+6.5*G/F.r*W)),ee=Math.sqrt(F.m*G*G/Math.pow(G*G+P,1.5))*W,z=Math.cos(Y)*G,X=Math.sin(Y)*G,j=R()*.012,fe=-Math.sin(Y)*ee,se=Math.cos(Y)*ee,$=Math.cos(k),me=Math.sin(k),de=Math.cos(O),ue=Math.sin(O),ve=(Re,xe,Ye)=>{let qe=xe*$-Ye*me,q=xe*me+Ye*$;return[Re*de-qe*ue,Re*ue+qe*de,q]},ge=ve(z,X,j),Se=ve(fe,se,R()*.03);for(let Re=0;Re<3;Re++)s[L*3+Re]=F.p[Re]+ge[Re],r[L*3+Re]=F.v[Re]+Se[Re]}a=0}function M(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let E=u.getContext("2d"),R=E.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),E.fillStyle=R,E.fillRect(0,0,16,16),u}let C=(E,R,A)=>{let D=E*Math.cos(c)-R*Math.sin(c),y=E*Math.sin(c)+R*Math.cos(c),v=Math.cos(l),T=Math.sin(l),w=y*T-A*v,g=y*v+A*T,S=1/(1+g*.16);return[e/2+D*p*S,t/2+w*p*S,g,S]};return{size(E,R){e=E,t=R,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==_()&&h()},step(E){f||(c+=E*.05+b*E),b*=Math.exp(-E*2);let R=Math.min(E,.033)*.21,A=2,D=R/A;a+=E;for(let y=0;y<A;y++){let[v,T]=o,w=T.p[0]-v.p[0],g=T.p[1]-v.p[1],S=T.p[2]-v.p[2],m=w*w+g*g+S*S,x=1/Math.pow(m+.03,1.5),I=[0,1,2].map(ee=>T.v[ee]-v.v[ee]),L=.55*Math.exp(-m*5.5);[w,g,S].forEach((ee,z)=>{v.v[z]+=(ee*x*T.m+I[z]*L*T.m/(v.m+T.m))*D,T.v[z]-=(ee*x*v.m+I[z]*L*v.m/(v.m+T.m))*D});for(let ee of o)for(let z=0;z<3;z++)ee.p[z]+=ee.v[z]*D;let[U,F,k]=v.p,[O,W,G]=T.p,V=v.m*D,Y=T.m*D;for(let ee=0;ee<i*3;ee+=3){let z=s[ee],X=s[ee+1],j=s[ee+2],fe=U-z,se=F-X,$=k-j,me=O-z,de=W-X,ue=G-j,ve=fe*fe+se*se+$*$+P,ge=me*me+de*de+ue*ue+P,Se=V/(ve*Math.sqrt(ve)),Re=Y/(ge*Math.sqrt(ge));r[ee]+=fe*Se+me*Re,r[ee+1]+=se*Se+de*Re,r[ee+2]+=$*Se+ue*Re,s[ee]=z+r[ee]*D,s[ee+1]=X+r[ee+1]*D,s[ee+2]=j+r[ee+2]*D}}a>(n.preview?30:75)&&(d++,h())},draw(E){let R=M(),A=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,D=Math.cos(c),y=Math.sin(c),v=Math.cos(l),T=Math.sin(l),w=ce((n.preview?30:75)-a,0,1)*ce(a*1.5);E.globalAlpha=.62*w;for(let g=0;g<i*3;g+=3){let S=s[g],m=s[g+1],x=s[g+2],I=S*y+m*D,L=I*v+x*T,U=1/(1+L*.16),F=A*U*(.75+g%7*.09);E.drawImage(R,e/2+(S*D-m*y)*p*U-F,t/2+(I*T-x*v)*p*U-F,F*2,F*2)}E.globalAlpha=w,o.map((g,S)=>[...C(...g.p),S]).sort((g,S)=>S[2]-g[2]).forEach(([g,S,,m,x])=>bt(E,x?"steel":"black",g,S,p*(x?.024:.031)*m)),E.globalAlpha=1},down(E,R){f=[E,R],b=0},move(E,R){if(!f)return;let A=(E-f[0])/p;c-=A*1.6,b=-A*14,l=ce(l+(R-f[1])/p*1.4,.05,1.5),f=[E,R]},up(){f=null,b=ce(b,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(E=>!(Math.abs(E)<1e4)),apart:Math.hypot(...[0,1,2].map(E=>o[0].p[E]-o[1].p[E]))})}}var Bv="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",Dd={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Er(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,b=0,P=0,_=0,h=0,M=0,C=null,E=[],R=0,A=0,D=.016,y=(x,I)=>new Pt(x,I,{type:Tt,format:qt,depthBuffer:!1,minFilter:At,magFilter:At,generateMipmaps:!1}),v=()=>{for(let x of[...c,...l,...f,d,u])x?.dispose();c=[],l=[],f=[],d=u=null};function T(x){if(s===x&&c.length)return;v(),s=x;let I=n.preview?96:n.touch?128:176,L=n.preview?360:n.touch?640:1100,U=Math.min(e,t);if(p=Math.round(I*e/U),b=Math.round(I*t/U),P=Math.min(1800,Math.round(L*e/U)),_=Math.min(1800,Math.round(L*t/U)),c=[y(p,b),y(p,b)],f=[y(p,b),y(p,b)],d=y(p,b),u=y(p,b),l=[y(P,_),y(P,_)],!o){o={};for(let F in Dd)o[F]=new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:{A:{value:null},B:{value:null},px:{value:new $e},asp:{value:new $e(1,1)},dt:{value:.016},k:{value:0},at:{value:new mt},what:{value:new Q}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Bv+Dd[F]});a=new ct(new Gt(2,2),o.push),a.frustumCulled=!1,r=new Vt,r.add(a)}for(let F of[...c,...l,...f])x.r.setRenderTarget(F),x.r.clear();if(n.preview)for(let F=0;F<260;F++)m(1/60),S(x,1/60)}function w(x,I,L,U,F,k,O=0){let W=o[I],G=W.uniforms;return a.material=W,G.A.value=L.texture,G.B.value=U?U.texture:null,G.px.value.set(1/(I==="look"?P:p),1/(I==="look"?_:b)),G.asp.value.set(e/t,1),G.dt.value=k,G.k.value=O,F&&(x.r.setRenderTarget(F),x.r.render(r,x.cam)),G}function g(x,I,L,U,F,k,O,W){let G=(V,Y,ee)=>{let z=o.push.uniforms;z.at.value.set(I/e,1-L/t,ee,0),z.what.value.set(...Y),w(x,"push",V[0],null,V[1],0),V.reverse()};G(c,[U/t,-F/t,0],k*k*1.9),O&&G(l,W?[0,O,0]:[O,0,0],k*k)}function S(x,I){for(let L of E)g(x,...L);E=[],R>0&&(R-=I,w(x,"fade",l[0],null,l[1],I,.93),l.reverse()),w(x,"curl",c[0],null,d,I),w(x,"swirl",c[0],d,c[1],I,n.preview?9:13),c.reverse(),w(x,"spread",c[0],null,u,I),w(x,"fade",f[0],null,f[1],I,.8),f.reverse();for(let L=0;L<(n.touch||n.preview?14:22);L++)w(x,"press",f[0],u,f[1],I),f.reverse();w(x,"settle",c[0],f[0],c[1],I),c.reverse(),w(x,"carry",c[0],c[0],c[1],I,.16),c.reverse(),w(x,"carry",l[0],c[0],l[1],I,n.preview?.17:.05),l.reverse()}function m(x){if(h+=x,!(n.preview||A<1))return;let I=Math.min(e,t);for(let[L,U]of[[0,0],[1,0]]){let F=h*(.62+L*.17)+L*3.1,k=e/2+Math.cos(F)*e*.3,O=t/2+Math.sin(F*1.31+L)*t*.3,W=-Math.sin(F)*I*.9+Math.cos(h*2.1+L)*I*.35,G=Math.cos(F*1.31+L)*I*.9+Math.sin(h*1.7+L)*I*.35;E.push([k,O,W*.22,G*.22,.026,U?.15:.135,U])}}return{size(x,I,L){Math.abs(x-e)+Math.abs(I-t)>1&&v(),e=x,t=I,i=L},step(x){D=x,m(x)},draw(x){let I=Math.round(e*i),L=Math.round(t*i),U=Qi(I,L);if(!U){x.fillStyle="#ebebe8",x.fillRect(0,0,e,t),n.preview||Ht(x,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Ci,"center");return}T(U),S(U,ce(D,.004,.033)),w(U,"look",l[0],null,null,0),es(U,r,x,I,L,0,0,e,t)},down(x,I){A=1,C=[x,I];let L=Math.min(e,t);E.push([x,I,0,0,.04,.95,M])},move(x,I){let L=C;if(!L){if(!n.touch){A=Math.max(A,.5);let O=Er.last;O&&E.push([x,I,(x-O[0])*5,(I-O[1])*5,.03,0,0]),Er.last=[x,I]}return}let U=x-L[0],F=I-L[1],k=Math.min(12,Math.ceil(Math.hypot(U,F)/14));for(let O=1;O<=k;O++)E.push([L[0]+U*O/k,L[1]+F*O/k,U*13/k,F*13/k,.02,M?.55:.42,M]);C=[x,I]},up(){C=null},out(){Er.last=null},read:()=>null,restart(){R=.9,A=1},redo:"Clean water",dispose(){if(v(),o)for(let x in o)o[x].dispose();a?.geometry.dispose(),o=null,Er.last=null},peek:()=>({gw:p,gh:b,dw:P,color:M,any:A,live:c.length})}}var zv=Uint16Array.from({length:4097},(n,e)=>Hn.toHalfFloat(e/1024));function Fd(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,b=0,P=.42,_=.001,h=null,M=0,C=0,E=[],R=.42,A=null,D=0,y=new Uint8Array(t*t),v=[];for(let x=1;x<t-1;x++)for(let I=1;I<t-1;I++){let L=I-e,U=x-e;Math.max(Math.abs(L),Math.abs(U),Math.abs(L+U))<e-1&&(y[x*t+I]=1,v.push(x*t+I))}let T=Int32Array.from(v),w=[1,-1,t,-t,t-1,1-t];function g(){R=.36+Math.random()*.16,E=Array.from({length:5},()=>[ce(R+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let I of T)a[I]=E[0][0];let x=e*t+e;a[x]=1.2,p=1,b=0,D++,C=Math.random()*1.05}function S(){let x=E[Math.min(4,Math.floor(p/e*5.4))];P+=((h===null?x[0]:.3+h*.42)-P)*.02,_+=(x[1]-_)*.02;for(let L of T)l[L]=a[L]>=1?1:0;for(let L of T){let U=l[L]||l[L+1]||l[L-1]||l[L+t]||l[L-t]||l[L+t-1]||l[L-t+1]?1:0;c[L]=U,o[L]=U?0:a[L]}for(let L of T){let U=o[L],F=(y[L+1]?o[L+1]:P)+(y[L-1]?o[L-1]:P)+(y[L+t]?o[L+t]:P)+(y[L-t]?o[L-t]:P)+(y[L+t-1]?o[L+t-1]:P)+(y[L-t+1]?o[L-t+1]:P);a[L]=(c[L]?a[L]+_:0)+U+.5*(F/6-U)}let I=e*t+e;for(;p<e-2&&a[I+p+1]>=1;)p++}function m(x){if(u===x)return;u=x,f?.dispose(),f=new wn(new Uint16Array(t*t),t,t,Qr,Tt),f.minFilter=f.magFilter=At;let I={T:{value:f},res:{value:new $e},c:{value:new Q},spin:{value:0},n:{value:t},sway:{value:0}},L=new ct(new Gt(2,2),new yt({depthTest:!1,depthWrite:!1,blending:Ot,uniforms:I,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));L.frustumCulled=!1,d=new Vt,d.add(L),d.u=I,d.q=L}if(g(),n.preview)for(let x=0;x<700&&p<e*.6;x++)S();return{dark:!0,size(x,I,L){i=x,s=I,r=L},step(x){if(M+=x,p<e-3){let I=n.preview?2:n.touch?3:4;for(let L=0;L<I;L++)S()}else b+=x,n.preview&&b>4.5&&g()},draw(x){let I=Math.round(i*r),L=Math.round(s*r),U=Qi(I,L);if(!U){x.fillStyle="#141517",x.fillRect(0,0,i,s),n.preview||Ht(x,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}m(U);let F=f.image.data;for(let G=0;G<a.length;G++)F[G]=zv[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let k=d.u,O=!n.preview&&s<500,W=(n.preview?.445:O?.42:i<s?.46:.43)*Math.min(i,s);k.res.value.set(I,L),k.c.value.set(I/2,L/2+(n.preview||O?0:6*r),W*r/e),k.spin.value=C+M*.035,es(U,d,x,I,L,0,0,i,s)},down(x,I){A=I,h=ce(1-I/s)},move(x,I){A!==null&&(h=ce(1-I/s))},up(){A=null},key(x,I){I&&(x==="ArrowUp"&&(h=ce((h??.5)+.1)),x==="ArrowDown"&&(h=ce((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:g,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:D,wet:h,bad:a.some(x=>!(x>=0&&x<1e3))})}}var Hv=[0,3,5,7,10],Vv=n=>98*Math.pow(2,(Hv[n%5]+12*Math.floor(n/5))/12);function Nd(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function b(){let M=p||ce(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:M},(E,R)=>({i:R,x:Qe(C,e-C,M>1?R/(M-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:Qe(n.preview?3.2:4.4,1.5,R/(M-1||1)),heat:0,buf:null}))}function P(M,C,E){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!M.buf){let y=l.sampleRate,v=Vv(M.i),T=Math.round(y*3.2),w=Math.max(2,Math.round(y/v-.5)),g=l.createBuffer(1,T,y),S=g.getChannelData(0),m=new Float32Array(w),x=0;for(let L=0;L<w;L++)x+=(Math.random()*2-1-x)*.55,m[L]=x;let I=Math.pow(.001,1/(v*4.2));for(let L=0,U=0;L<T;L++){let F=(U+1)%w,k=m[U];S[L]=k*Math.min(1,(T-L)/(y*.3)),m[U]=(m[U]+m[F])*.5*I,U=F}M.buf=g}let R=l.createBufferSource(),A=l.createGain(),D=l.createBiquadFilter();if(R.buffer=M.buf,D.type="lowpass",D.frequency.value=900+5200*C+1800*Math.abs(E-.5),A.gain.value=.12+.42*C,R.connect(D),D.connect(A),l.createStereoPanner){let y=l.createStereoPanner();y.pan.value=ce(M.x/e*2-1,-1,1)*.6,A.connect(y),y.connect(f)}else A.connect(f);R.start(),R.onended=()=>{R.disconnect(),A.disconnect()}}catch{c=!1}}function _(M,C,E){let R=ce((C-r)/(a-r),.04,.96),A=ce(E,.12,1),D=_.dir||1;for(let y=0;y<6;y++){let v=y+1;M.a[y]=M.a[y]*.4+D*A*2*Math.sin(v*Math.PI*R)/(v*v*Math.PI*Math.PI*R*(1-R)),M.p[y]=0}M.heat=1,u++,P(M,A,R)}function h(M,C,E){for(let R of i)if((M[0]-R.x)*(C[0]-R.x)<=0&&M[0]!==C[0]){let A=(R.x-M[0])/(C[0]-M[0]),D=M[1]+(C[1]-M[1])*A;D>r&&D<a&&(_.dir=Math.sign(C[0]-M[0]),_(R,D,E))}}return{size(M,C){e=M,t=C,b()},step(M){o+=M;for(let C of i){for(let E=0;E<6;E++)C.p[E]+=M*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(E+1),C.a[E]*=Math.exp(-M*(.75+E*.55));C.heat*=Math.exp(-M*1.3)}if(n.preview){let C=[d.x*e,d.y*t];d.x+=d.vx*M,d.y+=d.vy*M,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=ce(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=ce(d.y,.2,.8)),h(C,[d.x*e,d.y*t],.75)}},draw(M){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),E=34,R=(y,v,T)=>{let w=0;for(let g=0;g<6;g++)w+=y.a[g]*Math.sin((g+1)*Math.PI*v)*Math.cos(y.p[g]-T*(g+1));return w*C},A=(y,v,T,w)=>{M.beginPath();for(let g=0;g<=E;g++){let S=g/E,m=y.x+R(y,S,v)+T*(.4+Math.sin(Math.PI*S)),x=r+(a-r)*S+w;g?M.lineTo(m,x):M.moveTo(m,x)}};M.lineCap="butt",M.lineJoin="round";for(let y of i){let v=n.preview?5:9;for(let[T,w]of[[5,.045],[3,.06],[1.4,.08]])A(y,0,v*.7,v),M.strokeStyle=`rgba(12,13,18,${w})`,M.lineWidth=y.s*T,M.stroke()}for(let y of i){let v=ce(y.heat),T=Math.abs(y.a[0])+Math.abs(y.a[1])>.02,w=[126,130,134].map(g=>Math.round(Qe(g,9,v))).join();if(T)for(let g=1;g<=7;g++)A(y,g*.42,0,0),M.strokeStyle=`rgba(${w},${(.17*(1-g/8)).toFixed(3)})`,M.lineWidth=y.s,M.stroke();A(y,0,0,0),M.strokeStyle=`rgb(${w})`,M.lineWidth=y.s,M.stroke(),M.save(),M.translate(-y.s*.17,0),M.strokeStyle="rgba(255,255,255,.82)",M.lineWidth=y.s*.3,A(y,0,0,0),M.stroke(),M.restore()}let D=n.preview?t*.028:11;for(let y of[r,a]){let v=i[0].x-D*1.6,T=i[i.length-1].x+D*1.6;M.save(),M.shadowColor="rgba(12,13,18,.30)",M.shadowBlur=D*1.5*M.getTransform().a,M.shadowOffsetY=D*.8*M.getTransform().a;let w=M.createLinearGradient(0,y-D/2,0,y+D/2);w.addColorStop(0,"#4a4d51"),w.addColorStop(.22,"#1d1f21"),w.addColorStop(1,"#08090a"),M.fillStyle=w,M.beginPath(),M.roundRect?M.roundRect(v,y-D/2,T-v,D,D/2):M.rect(v,y-D/2,T-v,D),M.fill(),M.restore();for(let g of i)bt(M,"steel",g.x,y,D*.62,-.25)}n.preview&&bt(M,"steel",d.x*e,d.y*t,e*.034,.5)},down(M,C){s=[M,C,performance.now()];let E=null,R=16;for(let A of i)Math.abs(A.x-M)<R&&(R=Math.abs(A.x-M),E=A);E&&C>r&&C<a&&(_.dir=1,_(E,C,.55))},move(M,C){let E=performance.now();if(s){let R=Math.abs(M-s[0])/Math.max(6,E-s[2]);h(s,[M,C],.16+R*.3)}s=[M,C,E]},up(){n.touch&&(s=null)},out(){s=null},key(M,C){if(!C)return;let E={ArrowLeft:-1,ArrowRight:1}[M];E&&(this.at=ce((this.at??(E>0?-1:i.length))+E,0,i.length-1),_(i[this.at],Qe(r,a,.3),.6))},type(M){let C="asdfghjkl;qwertyuiop".indexOf(M.toLowerCase());return C<0||!i[C]?!1:(_(i[C],Qe(r,a,.3),.6),!0)},read:()=>null,restart(){for(let M of i)M.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(M=>Math.abs(M.a[0])))})}}function Ud(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,b=n.preview?14:22;function P(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),M=(e-h*2)/(s-1);f=Math.min(M*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(R,A)=>h+A*M);let C=n.preview?t*.12:t>e?150:t<500?80:118,E=n.preview?t*.88:t-(t<500?52:84);d=(C+E)/2,u=(E-C)/2-f}let _=h=>{let M=(b+h)/p*6.28318,C=o?o[h]:c;return Math.cos(M*i)*C};return{size(h,M){e=h,t=M,P()},step(h){a<0&&(i+=h*r)},draw(h){let M=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=M,h.beginPath(),h.moveTo(l[C],d-u),h.lineTo(l[C],d+u),h.stroke();for(let C=0;C<s;C++){let E=_(C);bt(h,C===s>>1?"steel":"black",l[C],d+E*u,f,.35+.55*E*E)}},down(h,M){let C=0;for(let E=0;E<s;E++)Math.abs(l[E]-h)<Math.abs(l[C]-h)&&(C=E);a=C,o||(o=l.map(()=>c)),this.move(h,M)},move(h,M){if(a<0)return;let C=0;for(let D=0;D<s;D++)Math.abs(l[D]-h)<Math.abs(l[C]-h)&&(C=D);let E=ce((M-d)/u,-1,1),R=Math.min(a,C),A=Math.max(a,C);i=0;for(let D=R;D<=A;D++)o[D]=E;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var As={magnet:{make:$f,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Yf,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:Jf,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:Qf,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:pd,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:md,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:xd,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:yd,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:td,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:od,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:ud,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:dd,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:Md,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:bd,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:wd,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:Sd,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:Td,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:Ad,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:Cd,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Pd,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Er,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:Fd,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Nd,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:Ud,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:Ld,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},Lh=()=>Math.min(devicePixelRatio||1,2);function Ul(n,e,t=Lh()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function Ph(n,e,t=Lh()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function kd({touch:n,reduced:e,onleave:t}){let i=A=>document.getElementById(A),s=[...document.querySelectorAll("[data-toy]")].map(A=>({id:A.dataset.toy,c:A.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(A=>{for(let D of A){let y=s.find(v=>v.c===D.target);y.on=D.isIntersecting}},{rootMargin:"80px"});for(let A of s)l.observe(A.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),b=f.querySelector(".say"),P=[i("extra"),i("extra2")],_="",h=0,M=(A,D)=>{clearTimeout(M.t),A&&(b.textContent=A),b.style.opacity=A?1:0,A&&D<5e4&&(M.t=setTimeout(()=>{b.style.opacity=0},D))},C=()=>{let A=a.toy.more?.()||[];P.forEach((D,y)=>{D.hidden=!A[y],A[y]&&D.textContent!==A[y][0]&&(D.textContent=A[y][0])})};function E(A){requestAnimationFrame(E);let D=Math.min(.05,(A-c)/1e3||.016);if(c=A,document.hidden)return;if(a){if(!Ul(d,a.toy))return;a.toy.step(D),Ph(d,a.toy);let w=a.toy.read(),g=w?w.join("|"):"";g!==_&&(_=g,u.textContent=w?w[0]:"",p.textContent=w?w[1]:""),C();return}if(r)return;o++;let y=!1,v=h>13?4:h>8?3:2,T=performance.now();s.forEach((w,g)=>{if(w.on){if(!w.toy){if(y)return;if(y=!0,w.toy=As[w.id].make({preview:!0,touch:n}),Ul(w.c,w.toy),e)for(let S=0;S<420;S++)w.toy.step(1/60);w.c.classList.add("ready")}if(e){let S=w.c.width;(!w.still||!w.c.clientWidth||Math.round(w.c.clientWidth*Lh())!==S)&&(Ul(w.c,w.toy),Ph(w.c,w.toy),w.still=!0);return}(o+g)%v||Ul(w.c,w.toy)&&(w.toy.step(Math.min(.05,D*v)),Ph(w.c,w.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(E);let R=A=>{let D=d.getBoundingClientRect();return[A.clientX-D.left,A.clientY-D.top]};return d.addEventListener("pointerdown",A=>{!a||A.pointerType==="mouse"&&A.button||(d.setPointerCapture(A.pointerId),b.style.opacity!=="0"&&M.t&&M("",0),a.toy.down?.(...R(A)))}),d.addEventListener("pointermove",A=>{A.isPrimary&&a?.toy.move?.(...R(A))}),d.addEventListener("pointerup",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointercancel",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",A=>{if(a){if(A.key==="Escape")return t();if(!(A.target.closest("button")&&(A.key==="Enter"||A.key===" "))){if(A.key.length===1&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&a.toy.type?.(A.key))return A.preventDefault();/^Arrow|^ $|^Enter$/.test(A.key)&&(A.preventDefault(),a.toy.key?.(A.key,!0))}}}),addEventListener("keyup",A=>a?.toy.key?.(A.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),P.forEach((A,D)=>A.addEventListener("click",()=>a?.toy.more?.()[D]?.[1]())),{enter(A){let D=As[A];this.exit(),f.hidden=!1,f.dataset.id=A,d.width=d.height=0;let y=D.make({preview:!1,touch:n,tell:M,get edge(){return u.parentElement.offsetLeft}});a={id:A,toy:y},f.setAttribute("aria-label",D.name),d.setAttribute("aria-label",`${D.name}. ${D.line} ${D.hint[n?1:0]}`),f.classList.toggle("dark",!!y.dark),i("redo").textContent=y.redo||"Restart",C(),_="",u.textContent=p.textContent="",M(D.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(M.t))},quiet(A){r=A},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var Gv=new Ti(-1,1,1,-1,0,1),Dh=class extends an{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}},Wv=new Dh,kl=class{constructor(e){this._mesh=new ct(Wv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Gv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Oh={};cp(Oh,{N:()=>wt,PROVEN:()=>Rs,R:()=>Ma,SIZE:()=>_a,descend:()=>kh,makeLand:()=>Fh,newBall:()=>Nh,step:()=>Uh});var Rs=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],_a=160,wt=512,Ma=.55,Ol=(n,e,t)=>Math.min(t,Math.max(e,n)),Od=(n,e,t)=>{let i=Ol((t-n)/(e-n),0,1);return i*i*(3-2*i)},ya=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},qv=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=ya(t,i),l=ya(t+1,i),f=ya(t,i+1),d=ya(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},va=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*qv(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},Xv=n=>{let e=i=>ya(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function $v(n,e,{o:t,basins:i}){let s=(va(n*.021+3+t,e*.021+8)-.5)*46,r=(va(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Od(.3,.72,va(n*.03+21+t,e*.03+5,2)))+3.2*(va(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,b]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*b*b));let f=Math.hypot(n,e);return l+15*Od(50,82,f+(va(n*.03,e*.03,2)-.5)*16)}function Yv(n){let e=Math.tan(.4712041884816754)*_a/(wt-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(wt-1)*(wt-1);a++){let o=r?(wt-1)*(wt-1)-1-a:a,c=o%(wt-1),l=(o/(wt-1)|0)*wt+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+wt],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+wt]+=d,s++}}if(s<40)break}}function Fh(n=1){let e=Xv(n),t=new Float32Array(wt*wt),i=d=>(d/(wt-1)-.5)*_a;for(let d=0;d<wt;d++)for(let u=0;u<wt;u++)t[d*wt+u]=$v(i(u),i(d),e);Yv(t);let s=(d,u)=>{let p=Ol((d/_a+.5)*(wt-1),0,wt-1.001),b=Ol((u/_a+.5)*(wt-1),0,wt-1.001),P=p|0,_=b|0,h=p-P,M=b-_,C=_*wt+P;return(t[C]*(1-h)+t[C+1]*h)*(1-M)+(t[C+wt]*(1-h)+t[C+wt+1]*h)*M},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<wt-6;d+=1)for(let u=6;u<wt-6;u+=1){let p=t[d*wt+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*wt+u-1]&&p<=t[d*wt+u+1]&&p<=t[(d-1)*wt+u]&&p<=t[(d+1)*wt+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var Nh=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Ma,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function Uh(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let P=e.vx*-a+e.vz*r,_=1-Math.exp(-1.5*s);e.vx-=-a*P*_,e.vz-=r*P*_}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let b=n.h(e.x,e.z)+Ma*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=b&&(e.land=Math.min(1,-e.vy/9),e.y=b,e.air=!1);else{let P=e.y-b,_=(b-e.y)/s;P>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=Ol(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=_,e.y=b)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Ma&&(e.wet=e.time),e.wet){let P=n.water+Ma*.1;e.y<P&&(e.y=P)}}function kh(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:Li,N:mn,R:Cs}=Oh,Bh=new Q(.42,.2,-1).normalize(),Tr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${Li.toFixed(1)}*${((mn-1)/mn).toFixed(8)}+.5; }`,Bd="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function zd(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new Ji({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Fn,i.autoClear=!1;let s=new Vt,r=new sn(34,1,.12,400),a=new kl,o={uSun:{value:Bh},uSunC:{value:new at(3.4,2.75,2.1)},uHor:{value:new at(.66,.67,.68)},uZen:{value:new at(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Le,He,et={},st={})=>new yt({vertexShader:Le,fragmentShader:He,uniforms:{...o,...et},...st}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new wn(new Uint16Array(mn*mn*4),mn,mn,qt,Tt);d.minFilter=d.magFilter=At;let u=1024,p=new Pt(u,u,{type:Tt,depthBuffer:!1,generateMipmaps:!0,minFilter:_n,anisotropy:8}),b=2048,P=new Pt(b,b,{depthBuffer:!1,generateMipmaps:!0,minFilter:_n,anisotropy:8}),_=c(Bd,Tr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${Li.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Le,He)=>{a.material=Le,i.setRenderTarget(He),a.render(i)},M=new ct(new rr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Tr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:en,depthWrite:!1,depthTest:!1}));M.renderOrder=-10,M.layers.enable(1),M.frustumCulled=!1,s.add(M);let C={uH:{value:d},uL:{value:p.texture},uT:{value:P.texture},uC:{value:new $e},uBall:{value:new Q},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new at("#0b0c0d")}},E=c(Tr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Tr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${Li.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${Li.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:en});function R(Le,He,et){let st=[0,0,0],rt=[],dt=Math.log(et/.2+1)/Le;for(let _t=1;_t<=Le;_t++){let tn=.2*(Math.exp(dt*_t)-1);for(let nn=0;nn<He;nn++){let cn=nn/He*Math.PI*2;st.push(Math.cos(cn)*tn,0,Math.sin(cn)*tn)}}for(let _t=0;_t<He;_t++)rt.push(0,1+(_t+1)%He,1+_t);for(let _t=0;_t<Le-1;_t++)for(let tn=0;tn<He;tn++){let nn=1+_t*He+tn,cn=1+_t*He+(tn+1)%He;rt.push(nn,cn,nn+He,cn,cn+He,nn+He)}let Nt=new an;return Nt.setAttribute("position",new Yt(st,3)),Nt.setIndex(rt),Nt}let A=new ct(l?R(170,260,150):R(380,640,150),E),D=new ct(R(64,96,150),E);A.frustumCulled=D.frustumCulled=!1,D.layers.set(1),s.add(A,D);let y=new Pt(2,2,{type:Tt,samples:4}),v=new sn,T=new zt;v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,v.layers.enable(2),v.layers.disable(0),v.layers.enable(1);let w={uH:{value:d},uM:{value:y.texture},uRes:{value:new $e},uHit:{value:new Q(0,0,-100)},uHasM:{value:0}},g=new ct(new Gt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Tr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,w,{transparent:!0}));g.layers.set(2),s.add(g);let S=new mr(l?128:384,{type:Tt,generateMipmaps:!0,minFilter:_n}),m=new ar(.2,400,S);m.layers.disable(0),m.layers.enable(1);let x=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Tr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:S.texture},uVis:{value:1}},{side:en}),I=new ct(new rr(Cs,128,96),x);I.layers.set(2),s.add(I,m),r.layers.enable(2);let L=new Vt,U=new Ti(-Li/2,Li/2,Li/2,-Li/2,-1,1),F={a:{value:new $e},b:{value:new $e},w:{value:.6},ch:{value:new Q(1,0,0)}},k=new ct(new Gt(1,1),new yt({uniforms:F,depthTest:!1,blending:$i,blendEquation:Po,blendSrc:ei,blendDst:ei,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));k.frustumCulled=!1,L.add(k);function O(Le,He,et,st,rt,dt){F.a.value.set(Le,He),F.b.value.set(et,st),F.w.value=rt,F.ch.value.set(dt?0:1,dt?1:0,0),k.position.set((Le+et)/2,(He+st)/2,0),k.scale.set(Math.abs(et-Le)+rt*2.2,Math.abs(st-He)+rt*2.2,1),i.setRenderTarget(P),i.render(L,U)}let W=(Le,He)=>new yt({vertexShader:Bd,fragmentShader:Le,uniforms:He,depthTest:!1,depthWrite:!1,blending:Ot}),G=()=>({value:null}),V=()=>({value:new $e}),Y=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:G(),dep:G(),px:V(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),ee=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:G()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:G(),d:V()}),X=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:G(),bl:G(),t:{value:0},asp:{value:1},expo:{value:.9}}),j=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],fe=l?2:devicePixelRatio>1.4?1:0,se=fe,$=1,me=1,de,ue,ve,ge,Se=ph(j.length-fe,Le=>{se=fe+Le,Re()});function Re(){if($=n.clientWidth,me=n.clientHeight,!$||!me)return;let[Le,He,et]=j[se],st=Math.min(devicePixelRatio||1,Le),rt=Math.round($*st),dt=Math.round(me*st);i.setPixelRatio(1),i.setSize(rt,dt,!1),[de,ue,ve,ge].forEach(_t=>_t?.dispose()),de=new Pt(rt,dt,{type:Tt,samples:4,depthTexture:new ui(rt,dt,Un)});let Nt={type:Tt,depthBuffer:!1};ue=new Pt(rt,dt,Nt),ve=new Pt(rt>>2,dt>>2,Nt),ge=ve.clone(),y.setSize(rt>>1,dt>>1),Y.uniforms.px.value.set(1/rt,1/dt),Y.uniforms.mx.value=et*st,Y.uniforms.st.value=He*Math.max(1,st*.8),X.uniforms.asp.value=$/me,r.aspect=$/me,be=!0}let xe,Ye=[],qe=null,q=0,Oe="watch",De=0,H=0,N=0,K=0,te=[0,0],oe=new Ln,_e=new Ln,we=new Q,ae=[0,0],he=[0,0],Ee=[0,0],Fe=[0,0];function Te(Le){if(Le!==q){q=Le,f=Fh(Le);let He=d.image.data,et=Hn.toHalfFloat,st=2*Li/(mn-1),rt=et(1);for(let dt=0;dt<mn;dt++)for(let Nt=0;Nt<mn;Nt++){let _t=dt*mn+Nt,tn=Math.max(0,Nt-1),nn=Math.min(mn-1,Nt+1),cn=Math.max(0,dt-1),ql=Math.min(mn-1,dt+1);He[_t*4]=et(f.H[_t]),He[_t*4+1]=et((f.H[dt*mn+nn]-f.H[dt*mn+tn])/st),He[_t*4+2]=et((f.H[ql*mn+Nt]-f.H[cn*mn+Nt])/st),He[_t*4+3]=rt}d.needsUpdate=!0,h(_,p),qe=null,g.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(P),i.setClearColor(0,1),i.clear(),xe=Nh(f),te=[xe.x,xe.z],Ye=[te],w.uHit.value.z=-100,C.uMap.value=0,K=0,N=0,oe.identity().setFromEuler(new hi(.5,.35,.2))}let Me=new Q,ke=new Q,Be=new Q,Ze=new Q,Z=new Q,be=!0,le=34,ye=0,Ae=[0,0],pe=[0,0],We={x:.36,y:-.34,d:8.4},ze={watch(){let Le=-.2+Fe[0]*.045+(De-.5)*.22,He=$<me*.9;Be.set(xe.x+Math.sin(Le)*We.d,xe.y+.22-Fe[1]*.1,xe.z+Math.cos(Le)*We.d),Ze.set(xe.x,xe.y+.35,xe.z),le=He?40:30,pe=$<me*1.4?[0,$>420?.26:He?-.24:-.16]:[We.x,We.y],Y.uniforms.ap.value=1.5},play(Le){let He=Math.hypot(xe.vx,xe.vz),et=xe.head-ye;et=Math.atan2(Math.sin(et),Math.cos(et)),ye+=et*(1-Math.exp(-3.6*Le));let st=5.4+He*.12;Be.set(xe.x-Math.sin(ye)*st,xe.y+1.75+He*.03,xe.z+Math.cos(ye)*st),Ze.set(xe.x+Math.sin(ye)*3.4,xe.y+.55,xe.z-Math.cos(ye)*3.4),le=($<me?58:46)+He*.75,pe=[0,0],Y.uniforms.ap.value=.85},win(){let Le=.4+(H-N)*.1;Be.set(xe.x+Math.sin(Le)*8.5,f.water+1.5,xe.z+Math.cos(Le)*8.5),Ze.set(xe.x,f.water+.5,xe.z),le=$<me?56:42,pe=[0,.08],Y.uniforms.ap.value=.8},map(){let Le=(f.start[0]+f.low[0])/2,He=(f.start[1]+f.low[1])/2,et=$<me,st=f.low[0]-f.start[0],rt=f.low[1]-f.start[1],dt=Math.hypot(st,rt);st/=dt,rt/=dt,et||([st,rt]=[-rt,st]),st*Bh.x+rt*Bh.z<0&&(st=-st,rt=-rt);let Nt=Ye.reduce((tn,nn)=>Math.max(tn,Math.hypot(nn[0]-Le,nn[1]-He)),dt/2)+7,_t=Nt*2.35;Be.set(Le-st*_t*.62,_t*.78,He-rt*_t*.62),Ze.set(Le,-3,He),le=46,pe=et?[0,.3]:[$<1100?.3:.16,.1],Y.uniforms.ap.value=0}};function Ct(Le){let He=Oe;ze[He](Le);let et=be?1:1-Math.exp(-(He==="play"?7:He==="map"?1.5:2.2)*Le);Me.lerp(Be,et),ke.lerp(Ze,et),r.fov+=(le-r.fov)*(be?1:1-Math.exp(-3*Le)),Ae[0]+=(pe[0]-Ae[0])*et,Ae[1]+=(pe[1]-Ae[1])*et;let st=Math.max(f.h(Me.x,Me.z),f.water)+.42;Me.y<st&&(Me.y=st),r.position.copy(Me),r.lookAt(ke),r.setViewOffset($,me,-Ae[0]*$/2,Ae[1]*me/2,$,me),r.updateMatrixWorld();let rt=Oe==="map"?1:0,dt=be?1:1-Math.exp(-1.6*Le);o.uFog.value+=((rt?.0032:He==="watch"?.0115:.0195)-o.uFog.value)*dt,o.uLow.value+=((rt?0:1)-o.uLow.value)*dt,C.uMap.value+=(rt-C.uMap.value)*dt;let Nt=Math.max(1,Z.copy(I.position).applyMatrix4(r.matrixWorldInverse).z*-1);Y.uniforms.focus.value+=(Nt-Y.uniforms.focus.value)*(be?1:1-Math.exp(-6*Le)),be=!1}function vt(Le){if(H+=Le,Fe[0]+=(Ee[0]-Fe[0])*Math.min(1,Le*2.5),Fe[1]+=(Ee[1]-Fe[1])*Math.min(1,Le*2.5),Oe==="play"||Oe==="win"||Oe==="map"){let He=Math.max(1,Math.round(Le*240)),et=Le/He,st=Oe!=="play",rt=1-Math.exp(-9*Le);he[0]+=((st?0:ae[0])-he[0])*rt,he[1]+=((st?0:ae[1])-he[1])*rt;let dt=xe.x,Nt=xe.z;for(let cn=0;cn<He;cn++)Uh(f,xe,he[0],he[1],et);st&&(xe.time=xe.wet);let _t=xe.x-dt,tn=xe.z-Nt,nn=Math.hypot(_t,tn);if(nn>1e-5&&(we.set(tn,0,-_t).normalize(),_e.setFromAxisAngle(we,nn/Cs),oe.premultiply(_e)),xe.land&&(t("land",xe.land),xe.land=0),!xe.air&&!xe.wet?Math.hypot(xe.x-te[0],xe.z-te[1])>.12&&(O(te[0],te[1],xe.x,xe.z,.5),te=[xe.x,xe.z],Ye.push(te)):te=[xe.x,xe.z],xe.wet&&Oe==="play"&&(Oe="win",N=H,w.uHit.value.set(xe.x,xe.z,o.uTime.value),qe=qe||kh(f),t("win",{time:xe.wet,above:qe.above})),Oe==="map"&&qe&&K<qe.path.length-1)for(let cn=0;cn<Math.ceil(qe.path.length/90)&&K<qe.path.length-1;cn++,K++)O(...qe.path[K],...qe.path[K+1],.55,!0)}I.position.set(xe.x,xe.y,xe.z),I.quaternion.copy(oe),C.uBall.value.copy(I.position)}function An(Le){if(M.position.set(0,0,0),C.uC.value.set(I.position.x,I.position.z),(se<3||Le%3===0)&&(I.visible=!1,g.visible=!0,w.uHasM.value=0,m.position.copy(I.position),m.update(i,s),I.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&Oe!=="map"){let et=f.water;T.set(1,0,0,0,0,-1,0,2*et,0,0,1,0,0,0,0,1),v.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),v.matrixWorld.multiplyMatrices(T,r.matrixWorld),v.projectionMatrix.copy(r.projectionMatrix),v.projectionMatrixInverse.copy(r.projectionMatrixInverse),w.uRes.value.set(de.width,de.height),g.visible=!1,C.uClip.value=et-.03,v.layers.enable(0),v.layers.disable(1),i.setRenderTarget(y),i.clear(),i.render(s,v),g.visible=!0,C.uClip.value=-1e3,w.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(de),i.clear(),i.render(s,r),Y.uniforms.c.value=de.texture,Y.uniforms.dep.value=de.depthTexture,h(Y,ue),ee.uniforms.c.value=ue.texture,h(ee,ve),z.uniforms.c.value=ve.texture,z.uniforms.d.value.set(1.5/ve.width,0),h(z,ge),z.uniforms.c.value=ge.texture,z.uniforms.d.value.set(0,1.5/ve.height),h(z,ve),X.uniforms.c.value=ue.texture,X.uniforms.bl.value=ve.texture,h(X,null)}let Rn=!1,Ia=0,Pa=0,Ar=!0,si=3,La=!1;function Rr(Le){if(La)return;requestAnimationFrame(Rr);let He=(Le-Ia)/1e3;if(Ia=Le,!Rn||!Ar||document.hidden||!de||e&&Oe==="watch"&&si<=0)return;si--;let et=Math.min(.04,He||.016);o.uTime.value+=et,X.uniforms.t.value=o.uTime.value,vt(et),Ct(et),An(Pa++),Pa>40&&Se(He)}let Cr=new ResizeObserver(()=>{Re(),si=3});return Cr.observe(n),{start(){Te(1),Re(),I.position.set(xe.x,xe.y,xe.z),Rn=!0,requestAnimationFrame(Rr)},dispose(){La=!0,Cr.disconnect(),i.dispose(),i.forceContextLoss()},view(Le){Le!==De&&(si=Math.max(si,2)),De=Le},visible(Le){Ar=Le},play(Le=1){Te(Le),Oe="play",ye=0,xe.head=0,ae[0]=ae[1]=he[0]=he[1]=0},leave(){(q!==1||xe.time)&&Te(1),Oe="watch",be=!0,si=3},map(){Oe="map"},steer(Le,He){ae[0]=Math.max(-1,Math.min(1,Le)),ae[1]=Math.max(-1,Math.min(1,He))},mouse(Le,He){Ee[0]=Le,Ee[1]=He},marks(){if(!qe)return[];let Le=qe.path[qe.path.length-1];return[f.start,f.low,Le].map(([He,et])=>(Z.set(He,Math.max(f.h(He,et),f.water),et).project(r),[(Z.x+1)/2*$,(1-Z.y)/2*me]))},get ball(){return xe},get land(){return f},get state(){return{mode:Oe,tier:se,seed:q,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(xe.x,xe.z)-f.water)},get speed(){return Math.hypot(xe.vx,xe.vz)}}}function Hd({touch:n,reduced:e,onleave:t}){let i=g=>document.getElementById(g),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let g=o.createBuffer(1,o.sampleRate*4,o.sampleRate),S=g.getChannelData(0);for(let x=0;x<S.length;x++)S[x]=Math.random()*2-1;let m=(x,I,L)=>{let U=o.createBufferSource();U.buffer=g,U.loop=!0;let F=o.createBiquadFilter();F.type=x,F.frequency.value=I,F.Q.value=L;let k=o.createGain();return k.gain.value=0,U.connect(F).connect(k).connect(o.destination),U.start(0,Math.random()*3),{f:F,g:k}};l=m("bandpass",380,.8),f=m("lowpass",240,.4)}function u(g,S,m,x){if(!c)return;let I=o.createOscillator(),L=o.createGain(),U=o.currentTime;I.frequency.setValueAtTime(g,U),x&&I.frequency.exponentialRampToValueAtTime(x,U+S),L.gain.setValueAtTime(m,U),L.gain.exponentialRampToValueAtTime(1e-4,U+S),I.connect(L).connect(o.destination),I.start(U),I.stop(U+S)}function p(g,S){g==="land"&&u(90,.16,.3*S,45),g==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${S.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${S.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let b=40,P=(g,S)=>{clearTimeout(P.t),i("hint").textContent=g,i("hint").style.opacity=1,P.t=setTimeout(()=>{i("hint").style.opacity=0},S)};function _(){let g=s.ball,[S,m]=s.land.low,x=S-g.x,I=m-g.z,L=Math.atan2(x,-I)-g.head;L=Math.atan2(Math.sin(L),Math.cos(L));let U=L<0?"left":"right",F=Math.abs(L);P(`The water is ${Math.round(Math.hypot(x,I)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+U:F<2.2?"to your "+U:"behind you"}.`,5e3)}function h(g){b=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(g),P(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function M(){if(s||M.off)return s;try{s=zd(i("world"),{reduced:e,onEvent:p}),s.start()}catch(g){console.error(g),s=null,M.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(g){return g&&M(),s?(r=g,R.clear(),v=null,document.body.classList.toggle("desert",g),i("hud").hidden=!g,g?(a=0,s.visible(!0),h(Rs[0])):s.leave(),!0):!1}function E(){if(i("marks").hidden||!r)return;let g=s.marks();g.forEach(([S,m],x)=>{let I=i("marks").children[x],L=S<g[0][0],U=L?S-I.offsetWidth>20:S+I.offsetWidth<innerWidth-20;I.style.transform=`translate(${S}px,${m}px) translate(${x<2?"-50%,calc(-100% - 22px)":U?L?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(E)}let R=new Set,A={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},D=g=>g.key.length===1?g.key.toLowerCase():g.key,y=()=>{let g=0,S=0;R.forEach(m=>{g+=A[m][0],S+=A[m][1]}),s.steer(g*.8,S)};addEventListener("keydown",g=>{if(!r)return;if(g.key==="Escape")return t();let S=D(g);A[S]&&(g.preventDefault(),R.add(S),y())}),addEventListener("keyup",g=>{R.delete(D(g))&&r&&y()}),addEventListener("blur",()=>{R.clear(),r&&s.steer(0,0)});let v=null,T=i("arena");T.addEventListener("pointerdown",g=>{if(!(!r||g.target.closest("button,#end")))if(v=[g.clientX,g.clientY],T.setPointerCapture(g.pointerId),g.pointerType!=="mouse"){let S=i("stick");S.style.left=g.clientX+"px",S.style.top=g.clientY+"px",S.hidden=!1,S.firstElementChild.style.transform=""}else w(g)});function w(g){if(g.pointerType==="mouse")return s.steer((g.clientX/innerWidth-.5)*3,(.72-g.clientY/innerHeight)*3);let S=(g.clientX-v[0])/52,m=(g.clientY-v[1])/52,x=Math.max(1,Math.hypot(S,m));S/=x,m/=x,i("stick").firstElementChild.style.transform=`translate(${S*40}px,${m*40}px)`,s.steer(S*.85,-m)}T.addEventListener("pointermove",g=>{r&&v&&w(g)});for(let g of["pointerup","pointercancel"])T.addEventListener(g,()=>{v&&(v=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Rs[a%Rs.length])),i("next").addEventListener("click",()=>h(Rs[++a%Rs.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,E())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>b&&(b+=20,_()),o){let g=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+g*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+g*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,g*.035),o.currentTime,.06)}},70),{build:M,open:C,see(){if(!s)return;let g=i("arena").getBoundingClientRect(),S=g.height>0&&g.top<innerHeight&&g.bottom>0;s.visible(S),S&&s.view(Math.max(0,Math.min(1,(innerHeight-g.top)/(innerHeight+g.height))))},hide(){s?.visible(!1)},mouse(g,S){s?.mouse(g,S)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let g=i("world");g.replaceWith(g.cloneNode()),M()},get playing(){return r},get world(){return s}}}function Vd(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(C=>`<span>${C.textContent}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],b=0,P=()=>{let C=n.getBoundingClientRect();l=C.height,C.width&&document.documentElement.style.setProperty("--menu",C.width+"px"),u=t.map(E=>{let R=E.getBoundingClientRect();return[R.left-C.left,R.right-C.left]}),M()};function _(C){let E=Math.min(.03,(C-d)/1e3||.016);d=C;let R=r>=0?r:s,A=u[R],D=!0,y=4,v=E/y;for(let T=0;T<y;T++){let w=A?(A[0]+A[1])/2>(a[0]+o[0])/2:0,g=(S,m,x)=>{let I=(m-S[0])*x-S[1]*2*.8*Math.sqrt(x);S[1]+=I*v,S[0]+=S[1]*v,(Math.abs(m-S[0])>.15||Math.abs(S[1])>2)&&(D=!1)};A&&(g(a,A[0],w?190:620),g(o,A[1],w?620:190)),g(c,A?1:0,260),g(p,b,500)}h(),f=D?0:requestAnimationFrame(_)}function h(){let C=Math.max(0,c[0]),E=Math.min(1,C*1.15),R=(a[0]+Math.max(o[0],a[0]+4))/2,A=R-(R-a[0])*E,D=R+(Math.max(o[0],a[0]+4)-R)*E,y=u[r>=0?r:s],v=y?y[1]-y[0]:D-A,T=Math.max(0,(D-A)/Math.max(1,v)-1),w=l/2*C*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),g=l/2,S=Math.min(w,(D-A)/2),m=Math.min(.62,T*.42),x=(A+D)/2,I=w*(1-m),L=.5523*S,U=.5523*w;i.style.clipPath=C<.02?"inset(50%)":`path("M${A+S} ${g-w}C${A+S+(x-A-S)*.5} ${g-w} ${x-(x-A-S)*.45} ${g-I} ${x} ${g-I}C${x+(D-S-x)*.45} ${g-I} ${D-S-(D-S-x)*.5} ${g-w} ${D-S} ${g-w}C${D-S+L} ${g-w} ${D} ${g-U} ${D} ${g}C${D} ${g+U} ${D-S+L} ${g+w} ${D-S} ${g+w}C${D-S-(D-S-x)*.5} ${g+w} ${x+(D-S-x)*.45} ${g+I} ${x} ${g+I}C${x-(x-A-S)*.45} ${g+I} ${A+S+(x-A-S)*.5} ${g+w} ${A+S} ${g+w}C${A+S-L} ${g+w} ${A} ${g+U} ${A} ${g}C${A} ${g-U} ${A+S-L} ${g-w} ${A+S} ${g-w}Z")`,i.style.setProperty("--x",`${x}px`)}let M=()=>{if(u.length){if(e){let C=u[r>=0?r:s];return C&&(a=[C[0],0],o=[C[1],0]),c=[C?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(_))}};return t.forEach((C,E)=>{C.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[E][0]+18,0],o=[u[E][1]-18,0]),r=E,M())}),C.addEventListener("focus",()=>{C.matches(":focus-visible")&&(r=E,M())}),C.addEventListener("blur",()=>{r=-1,M()}),C.addEventListener("pointerdown",()=>{b=1,M()})}),n.addEventListener("pointerleave",()=>{r=-1,b=0,M()}),addEventListener("pointerup",()=>{b&&(b=0,M())}),new ResizeObserver(P).observe(n),document.fonts?.ready.then(P),P(),{set(C){C!==s&&(s<0&&u[C]&&(a=[u[C][0]+18,0],o=[u[C][1]-18,0]),s=C,t.forEach((E,R)=>R===C?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")),M())},measure:P,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var ba=()=>document.body.classList.contains("dark"),Gd=n=>(n=ce(n),n*n*(3-2*n)),Wd=n=>1-(1-ce(n))**3,zl=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},Zv=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},Jv=["0041","0042","0043","0044","0045","0046"],Kv=["0041","0042","0042","0044","0045","0099"],jv=[[0,0],[1,1],[3,3],[4,4]],Qv={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function qd(){let n=zl('<div class="film" style="--long:3.1"><div class="still orders"><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector(".board"),t=n.querySelector(".says"),[i,s,r]=n.querySelectorAll(".heads>div"),a=Jv.map(p=>e.appendChild(zl(`<i class="card">${p}</i>`))),o=Kv.map(p=>e.appendChild(zl(`<i class="card">${p}</i>`))),c="",l=0,f=0,d=(p,b,P,_,h)=>{p.style.transform=`translate3d(${b.toFixed(2)}px,${P.toFixed(2)}px,0) scale(${_.toFixed(4)})`,p.style.opacity=h};function u(p){(e.clientWidth!==l||e.clientHeight!==f)&&(l=e.clientWidth,f=e.clientHeight);let b=l/3,P=Math.min(b*.84,300,l/4.15),_=Math.min(f/6,78),h=_*.8,M=(p-.13)/.7*7;n.style.setProperty("--cw",P+"px"),n.style.setProperty("--ch",h+"px");let C=0,E=ce(l/2-P*2-8,0,b/2-P/2),R=l/2,A=l-E-P,D=(w,g,S)=>{let m=Qv[g][S],x=jv.findIndex(U=>U[g==="L"?0:1]===S),I=M-m,L=S*_;if(x>=0){let U=Gd(I/.75),F=P/2;d(w,Qe(g==="L"?E:A,g==="L"?R-P:R,U),Qe(L,x*_,U),1,1),w.classList.toggle("done",I>.72),w.dataset.side=g,I>.72&&g==="L"&&C++}else{let U=Wd(I/.5);d(w,g==="L"?E:A,L,1+.05*Math.sin(ce(I/.5)*Math.PI),1),w.classList.toggle("odd",I>.12)}};a.forEach((w,g)=>D(w,"L",g)),o.forEach((w,g)=>D(w,"R",g));let y=M<0?0:M<6.6?1:2,v=y+":"+C;if(v===c)return;c=v,n.dataset.phase=y;let T=(w,g,S,m)=>{w.firstElementChild.textContent=g,w.lastElementChild.textContent=S,w.classList.toggle("odd",!!m)};y?(T(s,String(C),"matched one to one"),y===2?(T(i,"2","paid for, never queued",1),T(r,"2","jobs that shouldn\u2019t be there",1)):(T(i,"6","paid orders"),T(r,"6","jobs in the queue"))):(T(i,"6","paid orders"),T(s,"=","The totals match"),T(r,"6","jobs in the queue")),t.textContent=y===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":y?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:u,scrub:!0}}var Is=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],ey=["Documents","Email","Calls","Web"],Bl=540;function zh(n,e,t,i,s,r){if(i<.3)return;let a=ba(),o=n.createLinearGradient(0,t-s/2,0,t+s/2);for(let[c,l]of r?[[0,a?"#585d62":"#c3c6c7"],[1,a?"#474b4f":"#b4b8b9"]]:a?[[0,"#fff"],[.58,"#b4b7ba"],[1,"#dcdee0"]]:[[0,"#4a4d51"],[.42,"#0b0c0d"],[1,"#1d1f22"]])o.addColorStop(c,l);n.fillStyle=o,n.beginPath(),n.roundRect(e,t-s/2,i,s,Math.min(i,s)/2),n.fill()}function Xd(){let n=zl(`<div class="film" style="--long:3.6"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${Is.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=Is.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let b=d[d.length-1];return b?.lane===u?b.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c){let l=Zv(e);if(!l)return;let[f,d,u]=l,p=e.getBoundingClientRect(),b=ce((c-.05)/.8)*Bl,P=d<600,_=P?0:104,h=(d-_)/90,M=I=>_+I/6*h,C=P?u<600?6:0:14,E=P?u<600?28:32:Math.min(48,u*.068),R=P?8:Math.min(16,E*.36),A=P?.7:2,D=I=>{f.font=`400 ${I}px "Inter Tight",system-ui,sans-serif`};f.textBaseline="middle";for(let I=0;I<4;I++){let L=C+E*(I+.5);f.strokeStyle=ba()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",f.lineWidth=1,f.beginPath(),f.moveTo(_,L+.5),f.lineTo(d,L+.5),f.stroke(),f.fillStyle=ba()?"#9a9fa4":"#666a6e",D(P?13:E<24?14:16),f.fillText(ey[I],0,P?L-14:L)}let y=M(b),v=s.map(I=>{let L=I.getBoundingClientRect();return[L.left-p.left,L.top-p.top+L.height/2,L.width]}),T=I=>{let L=Is[I][2].length,[U,F,k]=v[I];return P?[U+k-L*h,F]:[U+80,F]},w=I=>Gd((b-Is[I.e][1]-I.i*1.1)/34);for(let I of r){let L=!!Is[I.e][5],U=w(I),F=M(I.at),k=C+E*(I.lane+.5),[O,W]=T(I.e),G=I.n*h;U?zh(f,Qe(F,O+I.i*h,U),Qe(k,W,U)-Math.sin(U*Math.PI)*10,G-A*(1-U),R,L):(f.fillStyle=ba()?"rgba(255,255,255,.20)":"rgba(11,12,13,.13)",f.beginPath(),f.roundRect(F,k-R/2,G-A,R,Math.min(G-A,R)/2),f.fill(),b>I.at&&(f.save(),f.beginPath(),f.rect(F,k-R,y-F,R*2),f.clip(),zh(f,F,k,G-A,R,L),f.restore()))}Is.forEach(([I,L,U,,,F],k)=>{let O=ce((b-L-10)/26),W=ce((b-L-U.length*1.1-32)/8);W&&(f.globalAlpha=W,zh(f,...T(k),U.length*h,R,F),f.globalAlpha=1),s[k].style.setProperty("--k",O),s[k].style.setProperty("--in",`${(1-Wd(O))*14}px`)});let g=Mn(Bl-1,Bl,b);f.globalAlpha=1-g,f.fillStyle=ba()?"#f3f3ef":"#0b0c0d",f.fillRect(y-.5,0,1,C+E*4+4),f.globalAlpha=1;let S=Is.reduce((I,[L,U,,,,F])=>I+(b>U+14&&!F?(U-L)/60:0),0).toFixed(1),m=Math.min(b,Bl)+540,x=`${((m/60|0)+11)%12+1}:${String(Math.floor(m%60/6)*6).padStart(2,"0")}`;a!==S+x&&(a=S+x,t.textContent=S,i.textContent=x)}return{root:n,draw:o,scrub:!0}}function $d(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1}));function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=l.top>0?0:1),c.live=!1;continue}let d=e?1:ce(-l.top/(l.height-f)),u=c.p;c.p=c.p<0||e?d:c.p+(d-c.p)*(1-Math.exp(-o*9)),Math.abs(c.p-d)<1e-4&&(c.p=d);let p=innerWidth+"x"+f;(c.d.scrub?c.p!==u||!c.live||c.size!==p:!c.d.still||!c.live||c.size!==p)&&c.d.draw(c.p,o),c.live=!0,c.size=p}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var ft=n=>document.getElementById(n),Ls=document.body,ty=n=>[...document.querySelectorAll(n)],Ta=n=>n.getBoundingClientRect(),ds=()=>innerHeight,vi=matchMedia("(prefers-reduced-motion: reduce)").matches,Ca=matchMedia("(pointer: coarse)").matches,Kd=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},Xh=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),jd=matchMedia("(max-height:500px) and (orientation:landscape)"),fs=["constant","pointone","lab","essays","about"],Qd=Object.fromEntries(vr.map(n=>[n.id,n.name])),Yd=n=>Math.max(-1,fs.indexOf(n)-(n==="constant"?0:1)),ep=n=>{let e=Bf[n];return`<header class="lead"><h2 class="huge">${e.name}</h2><div class="intro"><p>${e.text}</p><a class="more" href="${e.link[1]}">${e.link[0]}</a></div></header>`};for(let n of["lab","essays","about"])ft(n).querySelector(".huge").insertAdjacentHTML("afterend",`<div class="intro"><p>${vr.find(e=>e.id===n).text}</p></div>`);ft("constant").innerHTML=`${ep("constant")}<div class="claim"><h3>Six paid orders. Six jobs in the queue. Two orders are missing.</h3><p><a class="more" href="https://constantmachines.com/order-check">Check your own</a></p></div><div id="demo1"></div>`;ft("pointone").innerHTML=`${ep("pointone")}<div class="claim"><h3>A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.</h3><p>A made-up day.</p></div><div id="demo2"></div>`;var tp=[["demo1",qd()],["demo2",Xd()]];for(let[n,e]of tp)ft(n).replaceWith(e.root);var Aa=$d(tp.map(n=>n[1]),vi);ft("list").innerHTML=Ai.map(n=>`<a href="#${n.id}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("");ft("jobs").innerHTML=zf.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("");ft("also").innerHTML=Hf.map(([n,e])=>`<div><dt>${n}</dt><dd>${e.map(([t,i])=>i?`<a href="${i}">${t}</a>`:`<span>${t}</span>`).join("")}</dd></div>`).join("");ft("contact").innerHTML=`<a class="mail" href="mailto:${Sl.mail}">${Sl.mail}</a><nav aria-label="Profiles">${Sl.links.map(([n,e])=>`<a class="more" href="${e}">${n}</a>`).join("")}</nav>`;var Gl={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},ny=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas></div><h3><a href="#lab-${n}">${As[n].name}</a></h3><p>${As[n].line}</p></article>`;for(let n in Gl)ft(n).insertAdjacentHTML("beforeend",Gl[n].map(ny).join(""));var Sa=ty("#tabs button"),Gh="";function Ra(n){if(n!==Gh){Gh=n;for(let e of Sa){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,ft(e.dataset.wall).hidden=!t}$n.see()}}Sa.forEach((n,e)=>{n.addEventListener("click",()=>Ra(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=Sa[(e+i+Sa.length)%Sa.length];Ra(s.dataset.wall),s.focus()})});var iy=new URLSearchParams(location.search),sy=["liquid","mercury","night"],Ds=iy.get("look")||Kd("look")||"liquid";sy.includes(Ds)||(Ds="liquid");var ln=null,gn="",Tn="",$h=!1,Yh=!1,ii="",Zd=0,np=null,Wh=innerWidth,ip=Vd(ft("menu"),{reduced:vi}),sp=()=>{let n=Ds==="night";Ls.dataset.look=Ds,Ls.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4"};function Fs(){let n=!!(gn||ii||Tn);if(ln){ln.on=!n;let e=gn?Math.min(1,Math.max(0,(scrollY-20)/(ds()*(Xh.matches?.42:.5)))):0;ln.drain(e),ln.see(!ii&&!Tn&&(!gn||scrollY<ds()*.8))}Ls.dataset.view=ii?"essay":gn,ft("bar").classList.toggle("solid",n&&scrollY>24),Ls.classList.toggle("named",!n&&ln?.at===0),ip.set(ii?2:gn?Yd(gn):ln?Yd(vr[ln.at].id):-1)}var rp=()=>{let n=ii?Ai.find(e=>e.id===ii).title:Tn?Tn==="desert"?"Desert":As[Tn].name:gn?Qd[gn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function ry(){if(innerWidth!==Wh)return;let n=ds();for(let e of[ft("post"),...fs.map(ft)]){let t=Ta(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){np={e,f:(n/2-t.top)/t.height};return}}}addEventListener("scroll",()=>{Yh||(ry(),Fs(),$n.see())},{passive:!0});addEventListener("resize",()=>{let n=np,e=Ca&&innerWidth!==Wh&&!Yh;Wh=innerWidth,Aa.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Ta(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-ds()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Aa.redraw());var ay="cubic-bezier(.6,.02,.1,1)",oy=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?ds()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function Hl(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),vi||!e||!n.animate)return i?.();let a=n.animate([{clipPath:oy(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-ds()+"px"} 0px round 0px)`}],{duration:720,easing:ay,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var $n=Hd({touch:Ca,reduced:vi,onleave:()=>Zh()}),Ps=kd({touch:Ca,reduced:vi,onleave:()=>Zh()}),ly=n=>document.querySelector(`a[href="#lab-${n}"]`).closest(".tile").querySelector(".pic"),Vl=n=>{let e=Ta(n);return e.height&&e.bottom>40&&e.top<ds()-40?e:null};function Hh(n){if(n===Tn)return;let e=Tn;Ra(Object.keys(Gl).find(s=>Gl[s].includes(n||e)));let t=ly(n||e);if(e==="desert"&&$n.open(!1),Tn=n,Yh=!!n,rp(),n){e&&e!=="desert"&&Ps.exit();let s=Vl(t);if(document.documentElement.style.overflow="hidden",Aa.pause(!0),n==="desert"){if(Ls.classList.add("playing"),!$n.open(!0))return Zh();Hl(ft("arena"),s)}else{$n.hide(),Ps.enter(n);let r=()=>{Tn===n&&Ls.classList.add("playing")};s?Hl(ft("room"),s,!1,r):r()}return Fs()}Ls.classList.remove("playing"),document.documentElement.style.overflow="",Aa.pause(!1),$h=!1;let i=t.closest(".tile").querySelector("a");if(Vl(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=Vl(t);s&&!vi?Hl(ft("room"),s,!0,()=>{Tn||Ps.exit()}):Ps.exit()}i.focus({preventScroll:!0}),Fs(),$n.see()}function Zh(){let n=Tn,e=()=>{history.replaceState(null,"","#lab"),Jh()};if(!$h)return e();history.back(),setTimeout(()=>{Tn===n&&e()},400)}ft("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&($h=!0)});var cy="cubic-bezier(.16,.9,.2,1)",Vh=n=>vr.findIndex(e=>e.id===n);function hy(){if(!gn)return null;let n=ft(gn),e=r=>Ta(n.querySelector(r)).top+scrollY,t=innerWidth,i=e(".claim,#tabs,#list,#jobs");if(Xh.matches){let r=Ta(n.querySelector(".huge")).bottom+scrollY+2;return[-t*.05,r,t*1.1,e(".intro")-22-r]}let s=jd.matches?56:76;return[t*.45,s,t*.55,Math.min(i-30,ds()*.95)-s]}var wa=null;function uy(n){if(n===gn)return;let e=gn,t=ft("home"),i=()=>{wa=null,t.hidden=!0;for(let c of fs)ft(c).classList.remove("now")};if(gn=n,wa?.cancel(),wa=null,!n){if(ln.to(Wl?0:Vh(e),!0),scrollTo({top:0,behavior:"instant"}),Fs(),ln.place(),vi||!t.animate)return i();wa=t.animate([{opacity:1},{opacity:0}],{duration:240,easing:"ease-out"}),wa.onfinish=i;return}let s=!e&&ln.at===Vh(n);ft("lander").classList.toggle("hop",!s),t.hidden=!1;for(let c of fs)ft(c).classList.toggle("now",c===n);let r=fs[(fs.indexOf(n)+1)%fs.length];if(ft("onward").href="#"+r,ft("onward").innerHTML=`<span>Next</span><b>${Qd[r]}</b>`,scrollTo({top:0,behavior:"instant"}),ln.to(Vh(n),!0),Fs(),ln.place(Ea),Aa.redraw(),$n.see(),Ea||vi||!t.animate)return;let a=ft(n),o=(c,l,f)=>c.animate([{opacity:0,transform:`translateY(${f}px)`},{opacity:1,transform:"none"}],{duration:900,delay:l,easing:cy,fill:"backwards"});s||o(a.querySelector(".huge"),60,24),[a.querySelector(".intro"),...a.querySelectorAll(":scope>:not(.lead,.huge,.intro)")].slice(0,4).forEach((c,l)=>o(c,120+l*90,70))}function fy(n){let e=Ai[(Ai.indexOf(n)+1)%Ai.length];ft("post").innerHTML=`<h1>${n.title}</h1><div class="text">${n.text.map(t=>`<p>${t}</p>`).join("")}</div><a class="next" href="#${e.id}"><span>Next essay</span><b>${e.title}</b></a>`}var Ea=!0,Wl=!1;function Jh(){let n=decodeURIComponent(location.hash.slice(1)),e=n.startsWith("lab-")?n.slice(4):"",t=e==="desert"||As[e]?e:"",i=Ai.find(r=>r.id===n),s=!!ii;if(i){Tn&&Hh(""),ii||(Zd=scrollY);let r=document.querySelector(`#list a[href="#${n}"]`),a=r&&Vl(r);ii=n,fy(i),ft("post").hidden=!1,ft("home").hidden=!0,Ps.quiet(!0),scrollTo({top:0,behavior:"instant"}),Ea||Hl(ft("post"),a,!1,null,ft("post").offsetHeight)}else{let r=t?"lab":n==="work"?"constant":n==="contact"?"about":fs.includes(n)?n:"";ii&&(ii="",ft("post").hidden=!0,ft("home").hidden=!gn,Ps.quiet(!1)),Tn&&!t&&Hh(""),r!==gn?uy(r):s&&!Ea&&scrollTo({top:Zd,behavior:"instant"}),t&&Hh(t)}Wl&&ln.to(0,!0),Ea=Wl=!1,rp(),Fs()}addEventListener("hashchange",Jh);document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');e&&(e.hash==="#top"?(n.preventDefault(),location.hash?(Wl=!0,location.hash=""):ln.to(0)):e.hash===location.hash&&!e.closest(".tile")&&(n.preventDefault(),scrollTo({top:0,behavior:vi?"instant":"smooth"})))});Ra("games");sp();ln=kf(ft("lander"),{reduced:vi,touch:Ca,cards:vr,look:Ds,upright:()=>Xh.matches,low:()=>jd.matches,dock:hy,tools:ft("bar"),onstep:()=>{ln&&Fs()},onlook:n=>{Ds=n,Kd("look",n),sp()}});Jh();window.__room=Ps;window.__nav=ip;window.__home=ln;window.__page={get view(){return gn},get look(){return Ds},get group(){return Gh},showGroup:Ra};Ca?new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{$n.build(),$n.see()},800))},{rootMargin:"130% 0px"}).observe(ft("arena")):setTimeout(()=>{$n.build(),$n.see()},2600);var qh=new Set,Jd=0;function ap(){document.hidden||!qh.size||Jd>5||(Jd++,qh.delete("world")&&$n.mend())}document.addEventListener("webglcontextlost",n=>{qh.add(n.target.id),setTimeout(ap,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(ap,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
