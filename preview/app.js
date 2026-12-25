var hp=Object.defineProperty;var up=(n,e)=>{for(var t in e)hp(n,t,{get:e[t],enumerable:!0})};var bu=0,Sc=1,wu=2;var ia=1,Su=2,mr=3,es=0,En=1,ln=2,Bt=0,gr=1,Ec=2,Tc=3,Ac=4,ts=5;var oi=100,Eu=101,Tu=102,Au=103,Uo=104,Ru=200,li=201,Cu=202,Iu=203,Rc=204,Cc=205,Pu=206,Lu=207,Du=208,Fu=209,Nu=210,Uu=211,ku=212,Ou=213,Bu=214,ro=0,ao=1,oo=2,rr=3,lo=4,co=5,ho=6,uo=7,Ic=0,zu=1,Hu=2,Bn=0,Pc=1,Lc=2,Dc=3,Fc=4,Nc=5,Uc=6,kc=7;var Oc=300,ns=301,Rs=302,ko=303,Oo=304,sa=306,fo=1e3,pi=1001,po=1002,on=1003,Vu=1004;var ra=1005;var xt=1006,Bo=1007;var cn=1008;var zn=1009,Bc=1010,zc=1011,xr=1012,zo=1013,Hn=1014,Rn=1015,_t=1016,Ho=1017,Vo=1018,vr=1020,Hc=35902,Vc=35899,Gc=1021,Wc=1022,tn=1023,mi=1026,is=1027,aa=1028,Go=1029,_i=1030,Wo=1031;var qo=1033,oa=33776,la=33777,ca=33778,ha=33779,Xo=35840,$o=35841,Yo=35842,Zo=35843,Jo=36196,Ko=37492,jo=37496,Qo=37488,el=37489,ua=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,hl=37816,ul=37817,fl=37818,dl=37819,pl=37820,ml=37821,gl=36492,xl=36494,vl=36495,yl=36283,_l=36284,fa=36285,Ml=36286;var Gr=2300,mo=2301,io=2302,vc=2303,yc=2400,_c=2401,Mc=2402;var Gu=3200;var qc=0,Wu=1,Yn="",Un="srgb",Wr="srgb-linear",qr="linear",Ct="srgb";var so=7680;var qu=519,Xu=512,$u=513,Yu=514,bl=515,Zu=516,Ju=517,wl=518,Ku=519,ju=35044;var da="300 es",ai=2e3,Xr=2001;function fp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function dp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qu(){let n=$r("canvas");return n.style.display="block",n}var nu={},ar=null;function Xc(...n){let e="THREE."+n.shift();ar?ar("log",e,...n):console.log(e,...n)}function ef(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=ef(n);let e="THREE."+n.shift();if(ar)ar("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=ef(n);let e="THREE."+n.shift();if(ar)ar("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ts(...n){let e=n.join(" ");e in nu||(nu[e]=!0,Ke(...n))}function tf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var nf={[ro]:ao,[oo]:ho,[lo]:uo,[rr]:co,[ao]:ro,[ho]:oo,[uo]:lo,[co]:rr},gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,Hr=Math.PI/180,or=180/Math.PI;function yr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function pp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function mp(n,e,t){return n!==e?(t-n)/(e-n):0}function Vr(n,e,t){return(1-t)*n+t*e}function gp(n,e,t,i){return Vr(n,e,1-Math.exp(-t*i))}function xp(n,e=1){return e-Math.abs($c(n,e*2)-e)}function vp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function yp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _p(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Mp(n,e){return n+Math.random()*(e-n)}function bp(n){return n*(.5-Math.random())}function wp(n){n!==void 0&&(iu=n);let e=iu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(n){return n*Hr}function Ep(n){return n*or}function Tp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ap(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Rp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),w=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*w,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*w,o*l);break;case"ZYZ":n.set(c*w,c*p,o*f,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ir(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Yc={DEG2RAD:Hr,RAD2DEG:or,generateUUID:yr,clamp:ht,euclideanModulo:$c,mapLinear:pp,inverseLerp:mp,lerp:Vr,damp:gp,pingpong:xp,smoothstep:vp,smootherstep:yp,randInt:_p,randFloat:Mp,randFloatSpread:bp,seededRandom:wp,degToRad:Sp,radToDeg:Ep,isPowerOfTwo:Tp,ceilPowerOfTwo:Ap,floorPowerOfTwo:Rp,setQuaternionFromProperEuler:Cp,normalize:wn,denormalize:ir},Qc=class Qc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qc.prototype.isVector2=!0;var Je=Qc,kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],w=r[a+2],P=r[a+3];if(d!==P||c!==u||l!==p||f!==w){let y=c*u+l*p+f*w+d*P;y<0&&(u=-u,p=-p,w=-w,P=-P,y=-y);let h=1-o;if(y<.9995){let M=Math.acos(y),C=Math.sin(M);h=Math.sin(h*M)/C,o=Math.sin(o*M)/C,c=c*h+u*o,l=l*h+p*o,f=f*h+w*o,d=d*h+P*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+w*o,d=d*h+P*o;let M=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=M,l*=M,f*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],w=r[a+3];return e[t]=o*w+f*d+c*p-l*u,e[t+1]=c*w+f*u+l*d-o*p,e[t+2]=l*w+f*p+o*u-c*d,e[t+3]=f*w-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),w=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d-u*p*w;break;case"YXZ":this._x=u*f*d+l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d+u*p*w;break;case"ZXY":this._x=u*f*d-l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d-u*p*w;break;case"ZYX":this._x=u*f*d-l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d+u*p*w;break;case"YZX":this._x=u*f*d+l*p*w,this._y=l*p*d+u*f*w,this._z=l*f*w-u*p*d,this._w=l*f*d-u*p*w;break;case"XZY":this._x=u*f*d-l*p*w,this._y=l*p*d-u*f*w,this._z=l*f*w+u*p*d,this._w=l*f*d+u*p*w;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eh=class eh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eh.prototype.isVector3=!0;var Q=eh,jl=new Q,su=new kn,th=class th{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],w=i[8],P=s[0],y=s[3],h=s[6],M=s[1],C=s[4],E=s[7],A=s[2],R=s[5],D=s[8];return r[0]=a*P+o*M+c*A,r[3]=a*y+o*C+c*R,r[6]=a*h+o*E+c*D,r[1]=l*P+f*M+d*A,r[4]=l*y+f*C+d*R,r[7]=l*h+f*E+d*D,r[2]=u*P+p*M+w*A,r[5]=u*y+p*C+w*R,r[8]=u*h+p*E+w*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,w=t*d+i*u+s*p;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=d*P,e[1]=(s*l-f*i)*P,e[2]=(o*i-s*a)*P,e[3]=u*P,e[4]=(f*t-s*c)*P,e[5]=(s*r-o*t)*P,e[6]=p*P,e[7]=(i*c-l*t)*P,e[8]=(a*t-i*r)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return Ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return Ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};th.prototype.isMatrix3=!0;var tt=th,Ql=new tt,ru=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ts("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ts("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:qr,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:ru,fromXYZ:au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var mt=Ip();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,go=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=$r("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Lp=0,tc=new Q,Sn=class n extends gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=xt,a=cn,o=tn,c=zn,l=n.DEFAULT_ANISOTROPY,f=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=yr(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fo:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fo:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Oc;Sn.DEFAULT_ANISOTROPY=1;var nh=class nh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],w=c[9],P=c[2],y=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-P)<.01&&Math.abs(w-y)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+P)<.1&&Math.abs(w+y)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,E=(p+1)/2,A=(h+1)/2,R=(f+u)/4,D=(d+P)/4,_=(w+y)/4;return C>E&&C>A?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=R/i,r=D/i):E>A?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=R/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=D/r,s=_/r),this.set(i,s,r,t),this}let M=Math.sqrt((y-w)*(y-w)+(d-P)*(d-P)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(y-w)/M,this.y=(d-P)/M,this.z=(u-f)/M,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nh.prototype.isVector4=!0;var vt=nh,xo=class extends gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Sn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends xo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yr=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var No=class No{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,w,P,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=w,h[11]=P,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new No().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,w=o*f,P=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+w*l,t[5]=u-P*l,t[9]=-o*c,t[2]=P-u*l,t[6]=w+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,w=l*f,P=l*d;t[0]=u+P*o,t[4]=w*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-w,t[6]=P+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,w=l*f,P=l*d;t[0]=u-P*o,t[4]=-a*d,t[8]=w+p*o,t[1]=p+w*o,t[5]=a*f,t[9]=P-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,w=o*f,P=o*d;t[0]=c*f,t[4]=w*l-p,t[8]=u*l+P,t[1]=c*d,t[5]=P*l+u,t[9]=p*l-w,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,w=o*c,P=o*l;t[0]=c*f,t[4]=P-u*d,t[8]=w*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+w,t[10]=u-P*d}else if(e.order==="XZY"){let u=a*c,p=a*l,w=o*c,P=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+P,t[5]=a*f,t[9]=p*d-w,t[2]=w*d-p,t[6]=o*f,t[10]=P*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dp,e,Fp)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Wi.crossVectors(i,Fn),Wi.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Wi.crossVectors(i,Fn)),Wi.normalize(),Oa.crossVectors(Fn,Wi),s[0]=Wi.x,s[4]=Oa.x,s[8]=Fn.x,s[1]=Wi.y,s[5]=Oa.y,s[9]=Fn.y,s[2]=Wi.z,s[6]=Oa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],w=i[2],P=i[6],y=i[10],h=i[14],M=i[3],C=i[7],E=i[11],A=i[15],R=s[0],D=s[4],_=s[8],v=s[12],T=s[1],b=s[5],x=s[9],S=s[13],m=s[2],g=s[6],I=s[10],L=s[14],U=s[3],F=s[7],k=s[11],B=s[15];return r[0]=a*R+o*T+c*m+l*U,r[4]=a*D+o*b+c*g+l*F,r[8]=a*_+o*x+c*I+l*k,r[12]=a*v+o*S+c*L+l*B,r[1]=f*R+d*T+u*m+p*U,r[5]=f*D+d*b+u*g+p*F,r[9]=f*_+d*x+u*I+p*k,r[13]=f*v+d*S+u*L+p*B,r[2]=w*R+P*T+y*m+h*U,r[6]=w*D+P*b+y*g+h*F,r[10]=w*_+P*x+y*I+h*k,r[14]=w*v+P*S+y*L+h*B,r[3]=M*R+C*T+E*m+A*U,r[7]=M*D+C*b+E*g+A*F,r[11]=M*_+C*x+E*I+A*k,r[15]=M*v+C*S+E*L+A*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],w=e[3],P=e[7],y=e[11],h=e[15],M=c*p-l*u,C=o*p-l*d,E=o*u-c*d,A=a*p-l*f,R=a*u-c*f,D=a*d-o*f;return t*(P*M-y*C+h*E)-i*(w*M-y*A+h*R)+s*(w*C-P*A+h*D)-r*(w*E-P*R+y*D)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],w=e[12],P=e[13],y=e[14],h=e[15],M=t*o-i*a,C=t*c-s*a,E=t*l-r*a,A=i*c-s*o,R=i*l-r*o,D=s*l-r*c,_=f*P-d*w,v=f*y-u*w,T=f*h-p*w,b=d*y-u*P,x=d*h-p*P,S=u*h-p*y,m=M*S-C*x+E*b+A*T-R*v+D*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=(o*S-c*x+l*b)*g,e[1]=(s*x-i*S-r*b)*g,e[2]=(P*D-y*R+h*A)*g,e[3]=(u*R-d*D-p*A)*g,e[4]=(c*T-a*S-l*v)*g,e[5]=(t*S-s*T+r*v)*g,e[6]=(y*E-w*D-h*C)*g,e[7]=(f*D-u*E+p*C)*g,e[8]=(a*x-o*T+l*_)*g,e[9]=(i*T-t*x-r*_)*g,e[10]=(w*R-P*E+h*M)*g,e[11]=(d*E-f*R-p*M)*g,e[12]=(o*v-a*b-c*_)*g,e[13]=(t*b-i*v+s*_)*g,e[14]=(P*C-w*A-y*M)*g,e[15]=(f*A-d*C+u*M)*g,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,w=r*d,P=a*f,y=a*d,h=o*d,M=c*l,C=c*f,E=c*d,A=i.x,R=i.y,D=i.z;return s[0]=(1-(P+h))*A,s[1]=(p+E)*A,s[2]=(w-C)*A,s[3]=0,s[4]=(p-E)*R,s[5]=(1-(u+h))*R,s[6]=(y+M)*R,s[7]=0,s[8]=(w+C)*D,s[9]=(y-M)*D,s[10]=(1-(u+P))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let l=1/a,f=1/o,d=1/c;return ni.elements[0]*=l,ni.elements[1]*=l,ni.elements[2]*=l,ni.elements[4]*=f,ni.elements[5]*=f,ni.elements[6]*=f,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,t.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ai,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),w,P;if(c)w=r/(a-r),P=a*r/(a-r);else if(o===ai)w=-(a+r)/(a-r),P=-2*a*r/(a-r);else if(o===Xr)w=-a/(a-r),P=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=w,l[14]=P,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ai,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),w,P;if(c)w=1/(a-r),P=a/(a-r);else if(o===ai)w=-2/(a-r),P=-(a+r)/(a-r);else if(o===Xr)w=-1/(a-r),P=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=w,l[14]=P,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};No.prototype.isMatrix4=!0;var Vt=No,qs=new Q,ni=new Vt,Dp=new Q(0,0,0),Fp=new Q(1,1,1),Wi=new Q,Oa=new Q,Fn=new Q,ou=new Vt,lu=new kn,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ou,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lu.setFromEuler(this),this.setFromQuaternion(lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,cu=new Q,Xs=new kn,Ai=new Vt,Ba=new Q,kr=new Q,Up=new Q,kp=new kn,hu=new Q(1,0,0),uu=new Q(0,1,0),fu=new Q(0,0,1),du={type:"added"},Op={type:"removed"},$s={type:"childadded",child:null},nc={type:"childremoved",child:null},qn=class n extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new xi,i=new kn,s=new Q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new tt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(hu,e)}rotateY(e){return this.rotateOnAxis(uu,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hu,e)}translateY(e){return this.translateOnAxis(uu,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ba.copy(e):Ba.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(kr,Ba,this.up):Ai.lookAt(Ba,kr,this.up),this.quaternion.setFromRotationMatrix(Ai),s&&(Ai.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ai),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(du),$s.child=e,this.dispatchEvent($s),$s.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(du),$s.child=e,this.dispatchEvent($s),$s.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),w=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),w.length>0&&(i.nodes=w)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new Q(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Es=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Es,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Es,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Es,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let P of e.hand.values()){let y=t.getJointPose(P,i),h=this._getHandJoint(l,P);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,w=.005;l.inputState.pinching&&u>p+w?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-w&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Es;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},za={h:0,s:0,l:0};function ic(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=$c(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Un){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let i=sf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return mt.workingToColorSpace(xn.copy(this),e),Math.round(ht(xn.r*255,0,255))*65536+Math.round(ht(xn.g*255,0,255))*256+Math.round(ht(xn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(xn.copy(this),t);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Un){mt.workingToColorSpace(xn.copy(this),e);let t=xn.r,i=xn.g,s=xn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(za);let i=Vr(qi.h,za.h,t),s=Vr(qi.s,za.s,t),r=Vr(qi.l,za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ct;ct.NAMES=sf;var Wt=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new Q,Ri=new Q,sc=new Q,Ci=new Q,Ys=new Q,Zs=new Q,pu=new Q,rc=new Q,ac=new Q,oc=new Q,lc=new vt,cc=new vt,hc=new vt,Zi=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ii.subVectors(e,t),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ii.subVectors(s,t),Ri.subVectors(i,t),sc.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ri),c=ii.dot(sc),l=Ri.dot(Ri),f=Ri.dot(sc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,w=(a*f-o*c)*u;return r.set(1-p-w,w,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return lc.setScalar(0),cc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,i),hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(lc,r.x),a.addScaledVector(cc,r.y),a.addScaledVector(hc,r.z),a}static isFrontFacing(e,t,i,s){return ii.subVectors(i,t),Ri.subVectors(e,t),ii.cross(Ri).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ii.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,i),Zs.subVectors(r,i),rc.subVectors(e,i);let c=Ys.dot(rc),l=Zs.dot(rc);if(c<=0&&l<=0)return t.copy(i);ac.subVectors(e,s);let f=Ys.dot(ac),d=Zs.dot(ac);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Ys,a);oc.subVectors(e,r);let p=Ys.dot(oc),w=Zs.dot(oc);if(w>=0&&p<=w)return t.copy(r);let P=p*l-c*w;if(P<=0&&l>=0&&w<=0)return o=l/(l-w),t.copy(i).addScaledVector(Zs,o);let y=f*w-p*d;if(y<=0&&d-f>=0&&p-w>=0)return pu.subVectors(r,s),o=(d-f)/(d-f+(p-w)),t.copy(s).addScaledVector(pu,o);let h=1/(y+P+u);return a=P*h,o=u*h,t.copy(i).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(e.matrixWorld),this.union(Ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Or),Va.subVectors(this.max,Or),Js.subVectors(e.a,Or),Ks.subVectors(e.b,Or),js.subVectors(e.c,Or),Xi.subVectors(Ks,Js),$i.subVectors(js,Ks),Ms.subVectors(Js,js);let t=[0,-Xi.z,Xi.y,0,-$i.z,$i.y,0,-Ms.z,Ms.y,Xi.z,0,-Xi.x,$i.z,0,-$i.x,Ms.z,0,-Ms.x,-Xi.y,Xi.x,0,-$i.y,$i.x,0,-Ms.y,Ms.x,0];return!uc(t,Js,Ks,js,Va)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Js,Ks,js,Va))?!1:(Ga.crossVectors(Xi,$i),t=[Ga.x,Ga.y,Ga.z],uc(t,Js,Ks,js,Va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],si=new Q,Ha=new Ji,Js=new Q,Ks=new Q,js=new Q,Xi=new Q,$i=new Q,Ms=new Q,Or=new Q,Va=new Q,Ga=new Q,bs=new Q;function uc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){bs.fromArray(n,r);let o=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),f=i.dot(bs);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Li=zp();function zp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Hp(n){Math.abs(n)>65504&&Ke("DataUtils.toHalfFloat(): Value out of range."),n=ht(n,-65504,65504),Li.floatView[0]=n;let e=Li.uint32View[0],t=e>>23&511;return Li.baseTable[t]+((e&8388607)>>Li.shiftTable[t])}function Vp(n){let e=n>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[e]+(n&1023)]+Li.exponentTable[e],Li.floatView[0]}var Xn=class{static toHalfFloat(e){return Hp(e)}static fromHalfFloat(e){return Vp(e)}},Yt=new Q,Wa=new Je,Gp=0,dn=class extends gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ju,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ir(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ir(t,this.array)),t}setX(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ir(t,this.array)),t}setY(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ir(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ir(t,this.array)),t}setW(e,t){return this.normalized&&(t=wn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=wn(t,this.array),i=wn(i,this.array),s=wn(s,this.array),r=wn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Jr=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Kr=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Zt=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Wp=new Ji,Br=new Q,fc=new Q,hr=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Br,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(fc)),this.expandByPoint(Br.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qp=0,Wn=new Vt,dc=new qn,Qs=new Q,Nn=new Ji,zr=new Ji,an=new Q,pn=class n extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?Kr:Jr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,i){return Wn.makeTranslation(e,t,i),this.applyMatrix4(Wn),this}scale(e,t,i){return Wn.makeScale(e,t,i),this.applyMatrix4(Wn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];zr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Nn.min,zr.min),Nn.expandByPoint(an),an.addVectors(Nn.max,zr.max),Nn.expandByPoint(an)):(Nn.expandByPoint(zr.min),Nn.expandByPoint(zr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)an.fromBufferAttribute(o,l),c&&(Qs.fromBufferAttribute(e,l),an.add(Qs)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new Q,c[_]=new Q;let l=new Q,f=new Q,d=new Q,u=new Je,p=new Je,w=new Je,P=new Q,y=new Q;function h(_,v,T){l.fromBufferAttribute(i,_),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,v),w.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),w.sub(u);let b=1/(p.x*w.y-w.x*p.y);isFinite(b)&&(P.copy(f).multiplyScalar(w.y).addScaledVector(d,-p.y).multiplyScalar(b),y.copy(d).multiplyScalar(p.x).addScaledVector(f,-w.x).multiplyScalar(b),o[_].add(P),o[v].add(P),o[T].add(P),c[_].add(y),c[v].add(y),c[T].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,v=M.length;_<v;++_){let T=M[_],b=T.start,x=T.count;for(let S=b,m=b+x;S<m;S+=3)h(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let C=new Q,E=new Q,A=new Q,R=new Q;function D(_){A.fromBufferAttribute(s,_),R.copy(A);let v=o[_];C.copy(v),C.sub(A.multiplyScalar(A.dot(v))).normalize(),E.crossVectors(R,v);let b=E.dot(c[_])<0?-1:1;a.setXYZW(_,C.x,C.y,C.z,b)}for(let _=0,v=M.length;_<v;++_){let T=M[_],b=T.start,x=T.count;for(let S=b,m=b+x;S<m;S+=3)D(e.getX(S+0)),D(e.getX(S+1)),D(e.getX(S+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,c=new Q,l=new Q,f=new Q,d=new Q;if(e)for(let u=0,p=e.count;u<p;u+=3){let w=e.getX(u+0),P=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,w),r.fromBufferAttribute(t,P),a.fromBufferAttribute(t,y),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,w),c.fromBufferAttribute(i,P),l.fromBufferAttribute(i,y),o.add(f),c.add(f),l.add(f),i.setXYZ(w,o.x,o.y,o.z),i.setXYZ(P,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,w=0;for(let P=0,y=c.length;P<y;P++){o.isInterleavedBufferAttribute?p=c[P]*o.data.stride+o.offset:p=c[P]*f;for(let h=0;h<f;h++)u[w++]=l[p++]}return new dn(u,f,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new Q,Xp=new Q,$p=new tt,ri=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pc.subVectors(i,t).cross(Xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$p.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yp=0,As=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=gr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new Q,mc=new Q,qa=new Q,Xa=new Q,yo=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){mc.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Xa.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(qa),o=Xa.dot(this.direction),c=-Xa.dot(qa),l=Xa.lengthSq(),f=Math.abs(1-a*a),d,u,p,w;if(f>0)if(d=a*c-o,u=a*o-c,w=r*f,d>=0)if(u>=-w)if(u<=w){let P=1/f;d*=P,u*=P,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-w?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=w?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mc).addScaledVector(qa,u),p}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),s=Pi.dot(Pi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,w=t.x-a.x,P=t.y-a.y,y=t.z-a.z,h=i.x-a.x,M=i.y-a.y,C=i.z-a.z,E=Math.abs(c),A=Math.abs(l),R=Math.abs(f),D,_,v,T,b,x,S,m,g,I,L,U;if(E>=A&&E>=R?(v=c,x=d,g=w,U=h,c>=0?(D=l,_=f,T=u,b=p,S=P,m=y,I=M,L=C):(D=f,_=l,T=p,b=u,S=y,m=P,I=C,L=M)):A>=R?(v=l,x=u,g=P,U=M,l>=0?(D=f,_=c,T=p,b=d,S=y,m=w,I=C,L=h):(D=c,_=f,T=d,b=p,S=w,m=y,I=h,L=C)):(v=f,x=p,g=y,U=C,f>=0?(D=c,_=l,T=d,b=u,S=w,m=P,I=h,L=M):(D=l,_=c,T=u,b=d,S=P,m=w,I=M,L=h)),v===0)return null;let F=D/v,k=_/v,B=1/v,W=T-F*x,G=b-k*x,V=S-F*g,Y=m-k*g,se=I-F*U,z=L-k*U,X=se*Y-z*V,ee=W*z-G*se,xe=V*G-Y*W;if(s){if(X<0||ee<0||xe<0)return null}else if((X<0||ee<0||xe<0)&&(X>0||ee>0||xe>0))return null;let oe=X+ee+xe;if(oe===0)return null;let ve=B*(X*x+ee*g+xe*U);return(oe>0?ve<0:ve>0)?null:this.at(ve/oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jr=class extends As{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mu=new Vt,ws=new yo,$a=new hr,gu=new Q,Ya=new Q,Za=new Q,Ja=new Q,gc=new Q,Ka=new Q,xu=new Q,ja=new Q,ut=class extends qn{constructor(e=new pn,t=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(gc.fromBufferAttribute(d,e),a?Ka.addScaledVector(gc,f):Ka.addScaledVector(gc.sub(t),f))}t.add(Ka)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!($a.containsPoint(ws.origin)===!1&&(ws.intersectSphere($a,gu)===null||ws.origin.distanceToSquared(gu)>(e.far-e.near)**2))&&(mu.copy(r).invert(),ws.copy(e.ray).applyMatrix4(mu),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let w=0,P=u.length;w<P;w++){let y=u[w],h=a[y.materialIndex],M=Math.max(y.start,p.start),C=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let E=M,A=C;E<A;E+=3){let R=o.getX(E),D=o.getX(E+1),_=o.getX(E+2);s=Qa(this,h,e,i,l,f,d,R,D,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let w=Math.max(0,p.start),P=Math.min(o.count,p.start+p.count);for(let y=w,h=P;y<h;y+=3){let M=o.getX(y),C=o.getX(y+1),E=o.getX(y+2);s=Qa(this,a,e,i,l,f,d,M,C,E),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,P=u.length;w<P;w++){let y=u[w],h=a[y.materialIndex],M=Math.max(y.start,p.start),C=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let E=M,A=C;E<A;E+=3){let R=E,D=E+1,_=E+2;s=Qa(this,h,e,i,l,f,d,R,D,_),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let w=Math.max(0,p.start),P=Math.min(c.count,p.start+p.count);for(let y=w,h=P;y<h;y+=3){let M=y,C=y+1,E=y+2;s=Qa(this,a,e,i,l,f,d,M,C,E),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function Zp(n,e,t,i,s,r,a,o){let c;if(e.side===En?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===es,o),c===null)return null;ja.copy(o),ja.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ja);return l<t.near||l>t.far?null:{distance:l,point:ja.clone(),object:n}}function Qa(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ya),n.getVertexPosition(c,Za),n.getVertexPosition(l,Ja);let f=Zp(n,e,t,i,Ya,Za,Ja,xu);if(f){let d=new Q;Zi.getBarycoord(xu,Ya,Za,Ja,d),s&&(f.uv=Zi.getInterpolatedAttribute(s,o,c,l,d,new Je)),r&&(f.uv1=Zi.getInterpolatedAttribute(r,o,c,l,d,new Je)),a&&(f.normal=Zi.getInterpolatedAttribute(a,o,c,l,d,new Q),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Q,materialIndex:0};Zi.getNormal(Ya,Za,Ja,u.normal),f.face=u,f.barycoord=d}return f}var $n=class extends Sn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=on,f=on,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=new hr,Jp=new Je(.5,.5),eo=new Q,Qr=class{constructor(e=new ri,t=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ai,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],w=r[8],P=r[9],y=r[10],h=r[11],M=r[12],C=r[13],E=r[14],A=r[15];if(s[0].setComponents(l-a,p-f,h-w,A-M).normalize(),s[1].setComponents(l+a,p+f,h+w,A+M).normalize(),s[2].setComponents(l+o,p+d,h+P,A+C).normalize(),s[3].setComponents(l-o,p-d,h-P,A-C).normalize(),i)s[4].setComponents(c,u,y,E).normalize(),s[5].setComponents(l-c,p-u,h-y,A-E).normalize();else if(s[4].setComponents(l-c,p-u,h-y,A-E).normalize(),t===ai)s[5].setComponents(l+c,p+u,h+y,A+E).normalize();else if(t===Xr)s[5].setComponents(c,u,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Jp.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ea=class extends Sn{constructor(e=[],t=ns,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ur=class extends Sn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vi=class extends Sn{constructor(e,t,i=Hn,s,r,a,o=on,c=on,l,f=mi,d=1){if(f!==mi&&f!==is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends vi{constructor(e,t=Hn,i=ns,s,r,a=on,o=on,c,l=mi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ta=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fr=class n extends pn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;w("z","y","x",-1,-1,i,t,e,a,r,0),w("z","y","x",1,-1,i,t,-e,a,r,1),w("x","z","y",1,1,e,i,t,s,a,2),w("x","z","y",1,-1,e,i,-t,s,a,3),w("x","y","z",1,-1,e,t,i,s,r,4),w("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(d,2));function w(P,y,h,M,C,E,A,R,D,_,v){let T=E/D,b=A/_,x=E/2,S=A/2,m=R/2,g=D+1,I=_+1,L=0,U=0,F=new Q;for(let k=0;k<I;k++){let B=k*b-S;for(let W=0;W<g;W++){let G=W*T-x;F[P]=G*M,F[y]=B*C,F[h]=m,l.push(F.x,F.y,F.z),F[P]=0,F[y]=0,F[h]=R>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/D),d.push(1-k/_),L+=1}}for(let k=0;k<_;k++)for(let B=0;B<D;B++){let W=u+B+g*k,G=u+B+g*(k+1),V=u+(B+1)+g*(k+1),Y=u+(B+1)+g*k;c.push(W,G,Y),c.push(G,V,Y),U+=6}o.addGroup(p,U,v),p+=U,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var qt=class n extends pn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],w=[],P=[],y=[];for(let h=0;h<f;h++){let M=h*u-a;for(let C=0;C<l;C++){let E=C*d-r;w.push(E,-M,0),P.push(0,0,1),y.push(C/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<o;M++){let C=M+l*h,E=M+l*(h+1),A=M+1+l*(h+1),R=M+1+l*h;p.push(C,E,R),p.push(E,A,R)}this.setIndex(p),this.setAttribute("position",new Zt(w,3)),this.setAttribute("normal",new Zt(P,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var dr=class n extends pn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new Q,u=new Q,p=[],w=[],P=[],y=[];for(let h=0;h<=i;h++){let M=[],C=h/i,E=a+C*o,A=e*Math.cos(E),R=Math.sqrt(e*e-A*A),D=0;h===0&&a===0?D=.5/t:h===i&&c===Math.PI&&(D=-.5/t);for(let _=0;_<=t;_++){let v=_/t,T=s+v*r;d.x=-R*Math.cos(T),d.y=A,d.z=R*Math.sin(T),w.push(d.x,d.y,d.z),u.copy(d).normalize(),P.push(u.x,u.y,u.z),y.push(v+D,1-C),M.push(l++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let C=f[h][M+1],E=f[h][M],A=f[h+1][M],R=f[h+1][M+1];(h!==0||a>0)&&p.push(C,E,R),(h!==i-1||c<Math.PI)&&p.push(E,A,R)}this.setIndex(p),this.setAttribute("position",new Zt(w,3)),this.setAttribute("normal",new Zt(P,3)),this.setAttribute("uv",new Zt(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(vu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let s in i)e[s]=i[s]}return e}function vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var rf={clone:Cs,merge:vn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends As{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Vt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mo=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bo=class extends As{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wo=class extends As{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function xc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ki=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends Ki{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yc,endingEnd:yc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _c:r=e,o=2*t-i;break;case Mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _c:a=e,c=2*i-t;break;case Mc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,w=(i-t)/(s-t),P=w*w,y=P*w,h=-u*y+2*u*P-u*w,M=(1+u)*y+(-1.5-2*u)*P+(-.5+u)*w+1,C=(-1-p)*y+(1.5+p)*P+.5*w,E=p*y-p*P;for(let A=0;A!==o;++A)r[A]=h*a[f+A]+M*a[l+A]+C*a[c+A]+E*a[d+A];return r}},Eo=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},To=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Ki{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let w=(i-t)/(s-t),P=1-w;for(let y=0;y!==o;++y)r[y]=a[l+y]*P+a[c+y]*w;return r}let u=o*2,p=e-1;for(let w=0;w!==o;++w){let P=a[l+w],y=a[c+w],h=p*u+w*2,M=d[h],C=d[h+1],E=e*u+w*2,A=f[E],R=f[E+1],D=t0(i,t,M,A,s);r[w]=af(D,P,C,R,y)}return r}};function af(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function e0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function t0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=af(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=e0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var On=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),xc(e.settings)&&(i.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case io:t=this.InterpolantFactoryMethodSmooth;break;case vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;xc(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&dp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===io,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let w=0;w!==i;++w){let P=t[d+w];if(P!==t[u+w]||P!==t[p+w]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,xc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=mo;var ji=class extends On{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Gr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="number";var Io=class extends Ki{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},na=class extends On{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends On{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Gr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends On{constructor(e,t,i,s){super(e,t,i,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],w=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},of=new Lo,Do=class{constructor(e){this.manager=e!==void 0?e:of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=new Q,no=new kn,di=new Q,yi=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(to,no,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(to,no,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,no,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new Q,_u=new Je,Mu=new Je,fn=class extends yi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,_u,Mu),t.subVectors(Mu,_u)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fi=class extends yi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var tr=-90,nr=1,pr=class extends qn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new fn(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new fn(tr,nr,e,t);a.layers=this.layers,this.add(a);let o=new fn(tr,nr,e,t);o.layers=this.layers,this.add(o);let c=new fn(tr,nr,e,t);c.layers=this.layers,this.add(c);let l=new fn(tr,nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let P=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=P,e.setRenderTarget(i,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},Fo=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jc="\\[\\]\\.:\\/",n0=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",i0="[^"+Jc.replace("\\.","")+"]",s0=/((?:WC+[\/:])*)/.source.replace("WC",Kc),r0=/(WCOD+)?/.source.replace("WCOD",i0),a0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),l0=new RegExp("^"+s0+r0+a0+o0+"$"),c0=["material","materials","bones","map"],bc=class{constructor(e,t,i){let s=i||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n0,"")}static parseTrackName(e){let t=l0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=bc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var ih=class ih{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ih.prototype.isMatrix2=!0;var wc=ih;function jc(n,e,t,i){let s=h0(i);switch(t){case Gc:return n*e;case aa:return n*e/s.components*s.byteLength;case Go:return n*e/s.components*s.byteLength;case _i:return n*e*2/s.components*s.byteLength;case Wo:return n*e*2/s.components*s.byteLength;case Wc:return n*e*3/s.components*s.byteLength;case tn:return n*e*4/s.components*s.byteLength;case qo:return n*e*4/s.components*s.byteLength;case oa:case la:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ca:case ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $o:case Zo:return Math.max(n,16)*Math.max(e,8)/4;case Xo:case Yo:return Math.max(n,8)*Math.max(e,8)/2;case Jo:case Ko:case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jo:case ua:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case xl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case yl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fa:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h0(n){switch(n){case zn:case Bc:return{byteLength:1,components:1};case xr:case zc:case _t:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case Hn:case zo:case Rn:return{byteLength:4,components:1};case Hc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Cf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function f0(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,w)=>p.start-w.start);let u=0;for(let p=1;p<d.length;p++){let w=d[u],P=d[p];P.start<=w.start+w.count+1?w.count=Math.max(w.count,P.start+P.count-w.start):(++u,d[u]=P)}d.length=u+1;for(let p=0,w=d.length;p<w;p++){let P=d[p];n.bufferSubData(l,P.start*f.BYTES_PER_ELEMENT,f,P.start,P.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var d0=`#ifdef USE_ALPHAHASH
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
} // validated`,k0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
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
}`,kg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,at={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:x0,alphatest_pars_fragment:v0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:M0,batching_vertex:b0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:I0,clipping_planes_vertex:P0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:F0,color_vertex:N0,common:U0,cube_uv_reflection_fragment:k0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:V0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:q0,envmap_common_pars_fragment:X0,envmap_pars_fragment:$0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:rm,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:K0,fog_fragment:j0,fog_pars_fragment:Q0,gradientmap_pars_fragment:em,lightmap_pars_fragment:tm,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,lightprobes_pars_fragment:mm,logdepthbuf_fragment:gm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:ym,map_fragment:_m,map_pars_fragment:Mm,map_particle_fragment:bm,map_particle_pars_fragment:wm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:Rm,morphtarget_pars_vertex:Cm,morphtarget_vertex:Im,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Fm,normal_vertex:Nm,normalmap_pars_fragment:Um,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:Bm,iridescence_pars_fragment:zm,opaque_fragment:Hm,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:Wm,dithering_fragment:qm,dithering_pars_fragment:Xm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:Zm,shadowmap_pars_vertex:Jm,shadowmap_vertex:Km,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:vg,depth_vert:yg,depth_frag:_g,distance_vert:Mg,distance_frag:bg,equirect_vert:wg,equirect_frag:Sg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Fg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:kg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:Hg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:qg,sprite_frag:Xg},Ne={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Q},probesMax:{value:new Q},probesResolution:{value:new Q}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},bi={basic:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new ct(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:vn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:vn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:vn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:vn([Ne.lights,Ne.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Sl={r:0,b:0,g:0},$g=new Vt,If=new tt;If.set(-1,0,0,0,1,0,0,0,1);function Yg(n,e,t,i,s,r){let a=new ct(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(M){let C=M.isScene===!0?M.background:null;if(C&&C.isTexture){let E=M.backgroundBlurriness>0;C=e.get(C,E)}return C}function w(M){let C=!1,E=p(M);E===null?y(a,o):E&&E.isColor&&(y(E,1),C=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(M,C){let E=p(C);E&&(E.isCubeTexture||E.mapping===sa)?(l===void 0&&(l=new ut(new fr(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Cs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(C.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(If),l.material.toneMapped=mt.getTransfer(E.colorSpace)!==Ct,(f!==E||d!==E.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ut(new qt(2,2),new St({name:"BackgroundMaterial",uniforms:Cs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=mt.getTransfer(E.colorSpace)!==Ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=E,d=E.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function y(M,C){M.getRGB(Sl,Zc(n)),t.buffers.color.setClear(Sl.r,Sl.g,Sl.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,C=1){a.set(M),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,y(a,o)},render:w,addToRenderList:P,dispose:h}}function Zg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,x,S,m,g){let I=!1,L=d(b,m,S,x);r!==L&&(r=L,l(r.object)),I=p(b,m,S,g),I&&w(b,m,S,g),g!==null&&e.update(g,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,E(b,x,S,m),g!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(g).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function f(b){return n.deleteVertexArray(b)}function d(b,x,S,m){let g=m.wireframe===!0,I=i[x.id];I===void 0&&(I={},i[x.id]=I);let L=b.isInstancedMesh===!0?b.id:0,U=I[L];U===void 0&&(U={},I[L]=U);let F=U[S.id];F===void 0&&(F={},U[S.id]=F);let k=F[g];return k===void 0&&(k=u(c()),F[g]=k),k}function u(b){let x=[],S=[],m=[];for(let g=0;g<t;g++)x[g]=0,S[g]=0,m[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:S,attributeDivisors:m,object:b,attributes:{},index:null}}function p(b,x,S,m){let g=r.attributes,I=x.attributes,L=0,U=S.getAttributes();for(let F in U)if(U[F].location>=0){let B=g[F],W=I[F];if(W===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;L++}return r.attributesNum!==L||r.index!==m}function w(b,x,S,m){let g={},I=x.attributes,L=0,U=S.getAttributes();for(let F in U)if(U[F].location>=0){let B=I[F];B===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(B=b.instanceColor));let W={};W.attribute=B,B&&B.data&&(W.data=B.data),g[F]=W,L++}r.attributes=g,r.attributesNum=L,r.index=m}function P(){let b=r.newAttributes;for(let x=0,S=b.length;x<S;x++)b[x]=0}function y(b){h(b,0)}function h(b,x){let S=r.newAttributes,m=r.enabledAttributes,g=r.attributeDivisors;S[b]=1,m[b]===0&&(n.enableVertexAttribArray(b),m[b]=1),g[b]!==x&&(n.vertexAttribDivisor(b,x),g[b]=x)}function M(){let b=r.newAttributes,x=r.enabledAttributes;for(let S=0,m=x.length;S<m;S++)x[S]!==b[S]&&(n.disableVertexAttribArray(S),x[S]=0)}function C(b,x,S,m,g,I,L){L===!0?n.vertexAttribIPointer(b,x,S,g,I):n.vertexAttribPointer(b,x,S,m,g,I)}function E(b,x,S,m){P();let g=m.attributes,I=S.getAttributes(),L=x.defaultAttributeValues;for(let U in I){let F=I[U];if(F.location>=0){let k=g[U];if(k===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){let B=k.normalized,W=k.itemSize,G=e.get(k);if(G===void 0)continue;let V=G.buffer,Y=G.type,se=G.bytesPerElement,z=Y===n.INT||Y===n.UNSIGNED_INT||k.gpuType===zo;if(k.isInterleavedBufferAttribute){let X=k.data,ee=X.stride,xe=k.offset;if(X.isInstancedInterleavedBuffer){for(let oe=0;oe<F.locationSize;oe++)h(F.location+oe,X.meshPerAttribute);b.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let oe=0;oe<F.locationSize;oe++)y(F.location+oe);n.bindBuffer(n.ARRAY_BUFFER,V);for(let oe=0;oe<F.locationSize;oe++)C(F.location+oe,W/F.locationSize,Y,B,ee*se,(xe+W/F.locationSize*oe)*se,z)}else{if(k.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)h(F.location+X,k.meshPerAttribute);b.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let X=0;X<F.locationSize;X++)y(F.location+X);n.bindBuffer(n.ARRAY_BUFFER,V);for(let X=0;X<F.locationSize;X++)C(F.location+X,W/F.locationSize,Y,B,W*se,W/F.locationSize*X*se,z)}}else if(L!==void 0){let B=L[U];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}M()}function A(){v();for(let b in i){let x=i[b];for(let S in x){let m=x[S];for(let g in m){let I=m[g];for(let L in I)f(I[L].object),delete I[L];delete m[g]}}delete i[b]}}function R(b){if(i[b.id]===void 0)return;let x=i[b.id];for(let S in x){let m=x[S];for(let g in m){let I=m[g];for(let L in I)f(I[L].object),delete I[L];delete m[g]}}delete i[b.id]}function D(b){for(let x in i){let S=i[x];for(let m in S){let g=S[m];if(g[b.id]===void 0)continue;let I=g[b.id];for(let L in I)f(I[L].object),delete I[L];delete g[b.id]}}}function _(b){for(let x in i){let S=i[x],m=b.isInstancedMesh===!0?b.id:0,g=S[m];if(g!==void 0){for(let I in g){let L=g[I];for(let U in L)f(L[U].object),delete L[U];delete g[I]}delete S[m],Object.keys(S).length===0&&delete i[x]}}}function v(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:D,initAttributes:P,enableAttribute:y,disableUnusedAttributes:M}}function Jg(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==tn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let _=D===_t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==zn&&D!==Rn&&!_&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(Ke("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:w,maxTextureSize:P,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:E,maxSamples:A,samples:R}}function jg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ri,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let w=d.clippingPlanes,P=d.clipIntersection,y=d.clipShadows,h=n.get(d);if(!s||w===null||w.length===0||r&&!y)r?f(null):l();else{let M=r?0:i,C=M*4,E=h.clippingState||null;c.value=E,E=f(w,u,C,p);for(let A=0;A!==C;++A)E[A]=t[A];h.clippingState=E,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,w){let P=d!==null?d.length:0,y=null;if(P!==0){if(y=c.value,w!==!0||y===null){let h=p+P*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(y===null||y.length<h)&&(y=new Float32Array(h));for(let C=0,E=p;C!==P;++C,E+=4)a.copy(d[C]).applyMatrix4(M,o),a.normal.toArray(y,E),y[E+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,y}}var Mr=4,Qg=6,e1=20,t1=256,pa=new Fi,lf=new ct,sh=null,rh=0,ah=0,oh=!1,n1=new Q,Is=new Q,Tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=n1}=r;sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(sh,rh,ah),this._renderer.xr.enabled=oh,e.scissorTest=!1,_r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ns||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sh=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),ah=this._renderer.getActiveMipmapLevel(),oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:_t,format:tn,colorSpace:Wr,depthBuffer:!1},s=cf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=i1(r)),this._blurMaterial=r1(r,e,t),this._ggxMaterial=s1(r,e,t)}return s}_compileMaterial(e){let t=new ut(new pn,e);this._renderer.compile(t,pa)}_sceneToCubeUV(e,t,i,s,r){let c=new fn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(lf),d.toneMapping=Bn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ut(new fr,new jr({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1})));let P=this._backgroundBox,y=P.material,h=!1,M=e.background;M?M.isColor&&(y.color.copy(M),e.background=null,h=!0):(y.color.copy(lf),h=!0);for(let C=0;C<6;C++){let E=C%3;E===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):E===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let A=this._cubeSize;_r(s,E*A,C>2?A:0,A,A),d.setRenderTarget(s),h&&d.render(P,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ns||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;_r(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,pa)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:w}=this,P=this._sizeLods[i],y=3*P*(i>w-Mr?i-w+Mr:0),h=4*(this._cubeSize-P);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=w-t,_r(r,y,h,3*P,2*P),s.setRenderTarget(r),s.render(o,pa),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=w-i,_r(e,y,h,3*P,2*P),s.setRenderTarget(e),s.render(o,pa)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Mr?s-this._lodMax+Mr:0),u=4*(this._cubeSize-f);_r(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,pa)}};function i1(n){let e=[],t=[],i=n,s=n-Mr+1+Qg;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,w=new Float32Array(p*u*d),P=new Float32Array(p*u*d);for(let h=0;h<d;h++){let M=h%3*2/3-1,C=h>2?0:-1,E=[M,C,0,M+2/3,C,0,M+2/3,C+1,0,M,C,0,M+2/3,C+1,0,M,C+1,0];w.set(E,p*u*h);for(let A=0;A<u;A++){let R=f[A*2]*2-1,D=f[A*2+1]*2-1;h===0?Is.set(1,D,R):h===1?Is.set(-R,1,-D):h===2?Is.set(-R,D,1):h===3?Is.set(-1,D,-R):h===4?Is.set(-R,-1,D):Is.set(R,D,-1),Is.toArray(P,(h*u+A)*p)}}let y=new pn;y.setAttribute("position",new dn(w,p)),y.setAttribute("outputDirection",new dn(P,p)),t.push(new ut(y,null)),i>Mr&&i--}return{lodMeshes:t,sizeLods:e}}function cf(n,e,t){let i=new Et(n,e,t);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _r(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function s1(n,e,t){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:t1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function r1(n,e,t){return new St({name:"SphericalGaussianBlur",defines:{SAMPLES:e1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function hf(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Al(),fragmentShader:`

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
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function uf(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bt,depthTest:!1,depthWrite:!1})}function Al(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var wr=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ea(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fr(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Bt});r.uniforms.tEquirect.value=t;let a=new ut(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=xt),new pr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function a1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===ko||p===Oo)if(e.has(u)){let w=e.get(u).texture;return o(w,u.mapping)}else{let w=u.image;if(w&&w.height>0){let P=new wr(w.height);return P.fromEquirectangularTexture(n,u),e.set(u,P),u.addEventListener("dispose",l),o(P.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,w=p===ko||p===Oo,P=p===ns||p===Rs;if(w||P){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Tl(n)),y=w?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let M=u.image;return w&&M&&M.height>0||P&&M&&c(M)?(i===null&&(i=new Tl(n)),y=w?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",f),y.texture):null}}}return u}function o(u,p){return p===ko?u.mapping=ns:p===Oo&&(u.mapping=Rs),u}function c(u){let p=0,w=6;for(let P=0;P<w;P++)u[P]!==void 0&&p++;return p===w}function l(u){let p=u.target;p.removeEventListener("dispose",l);let w=e.get(p);w!==void 0&&(e.delete(p),w.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let w=t.get(p);w!==void 0&&(t.delete(p),w.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function o1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ts("WebGLRenderer: "+i+" extension not supported."),s}}}function l1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let w in u.attributes)e.remove(u.attributes[w]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,w=d.attributes.position,P=0;if(w===void 0)return;if(p!==null){let M=p.array;P=p.version;for(let C=0,E=M.length;C<E;C+=3){let A=M[C+0],R=M[C+1],D=M[C+2];u.push(A,R,R,D,D,A)}}else{let M=w.array;P=w.version;for(let C=0,E=M.length/3-1;C<E;C+=3){let A=C+0,R=C+1,D=C+2;u.push(A,R,R,D,D,A)}}let y=new(w.count>=65535?Kr:Jr)(u,1);y.version=P;let h=r.get(d);h&&e.remove(h),r.set(d,y)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function c1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let P=0;for(let y=0;y<p;y++)P+=u[y];t.update(P,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function h1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function u1(n,e,t){let i=new WeakMap,s=new vt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,w=o.morphAttributes.normal!==void 0,P=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;p===!0&&(C=1),w===!0&&(C=2),P===!0&&(C=3);let E=o.attributes.position.count*C,A=1;E>e.maxTextureSize&&(A=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let R=new Float32Array(E*A*4*d),D=new Yr(R,E,A,d);D.type=Rn,D.needsUpdate=!0;let _=C*4;for(let T=0;T<d;T++){let b=y[T],x=h[T],S=M[T],m=E*A*4*T;for(let g=0;g<b.count;g++){let I=g*_;p===!0&&(s.fromBufferAttribute(b,g),R[m+I+0]=s.x,R[m+I+1]=s.y,R[m+I+2]=s.z,R[m+I+3]=0),w===!0&&(s.fromBufferAttribute(x,g),R[m+I+4]=s.x,R[m+I+5]=s.y,R[m+I+6]=s.z,R[m+I+7]=0),P===!0&&(s.fromBufferAttribute(S,g),R[m+I+8]=s.x,R[m+I+9]=s.y,R[m+I+10]=s.z,R[m+I+11]=S.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new Je(E,A)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let P=0;P<l.length;P++)p+=l[P];let w=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",w),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function f1(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var d1={[Pc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function p1(n,e,t,i,s,r){let a=new Et(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new pn;l.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(l,f),u=new Fi(-1,1,1,-1,0,1),p=null,w=null,P=!1,y,h=null,M=[],C=!1;this.setSize=function(E,A){a.setSize(E,A),o!==null&&o.setSize(E,A),c!==null&&c.setSize(E,A);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(E,A)}},this.setEffects=function(E){M=E,C=M.length>0&&M[0].isRenderPass===!0;let A=a.width,R=a.height;M.length>0&&o===null&&(o=new Et(A,R,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new Et(A,R,{type:_t,depthBuffer:!1,stencilBuffer:!1}));for(let D=0;D<M.length;D++){let _=M[D];_.setSize&&_.setSize(A,R)}},this.begin=function(E,A){if(P||E.toneMapping===Bn&&M.length===0)return!1;if(h=A,A!==null){let R=A.width,D=A.height;(a.width!==R||a.height!==D)&&this.setSize(R,D)}return C===!1&&E.setRenderTarget(a),y=E.toneMapping,E.toneMapping=Bn,!0},this.hasRenderPass=function(){return C},this.end=function(E,A){E.toneMapping=y,P=!0;let R=a,D=o;for(let _=0;_<M.length;_++){let v=M[_];v.enabled!==!1&&(v.render(E,D,R,A),v.needsSwap!==!1&&(R=D,D=D===o?c:o))}if(p!==E.outputColorSpace||w!==E.toneMapping){p=E.outputColorSpace,w=E.toneMapping,f.defines={},mt.getTransfer(p)===Ct&&(f.defines.SRGB_TRANSFER="");let _=d1[w];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(h),E.render(d,u),h=null,P=!1},this.isCompositing=function(){return P},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Pf=new Sn,hh=new vi(1,1),Lf=new Yr,Df=new vo,Ff=new ea,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function Sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ff[s];if(r===void 0&&(r=new Float32Array(s),ff[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function sn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Rl(n,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function m1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),sn(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),sn(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),sn(t,e)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),sn(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),sn(t,i)}}function M1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),sn(t,i)}}function b1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),sn(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),sn(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),sn(t,e)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),sn(t,e)}}function R1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),sn(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),sn(t,e)}}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(hh.compareFunction=t.isReversedDepthBuffer()?wl:bl,r=hh):r=Pf,t.setTexture2D(e||r,s)}function P1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Df,s)}function L1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ff,s)}function D1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lf,s)}function F1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return v1;case 35674:return y1;case 35675:return _1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return w1;case 35668:case 35672:return S1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}function N1(n,e){n.uniform1fv(this.addr,e)}function U1(n,e){let t=Sr(e,this.size,2);n.uniform2fv(this.addr,t)}function k1(n,e){let t=Sr(e,this.size,3);n.uniform3fv(this.addr,t)}function O1(n,e){let t=Sr(e,this.size,4);n.uniform4fv(this.addr,t)}function B1(n,e){let t=Sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z1(n,e){let t=Sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function H1(n,e){let t=Sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V1(n,e){n.uniform1iv(this.addr,e)}function G1(n,e){n.uniform2iv(this.addr,e)}function W1(n,e){n.uniform3iv(this.addr,e)}function q1(n,e){n.uniform4iv(this.addr,e)}function X1(n,e){n.uniform1uiv(this.addr,e)}function $1(n,e){n.uniform2uiv(this.addr,e)}function Y1(n,e){n.uniform3uiv(this.addr,e)}function Z1(n,e){n.uniform4uiv(this.addr,e)}function J1(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hh:a=Pf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function K1(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Df,r[a])}function j1(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Ff,r[a])}function Q1(n,e,t){let i=this.cache,s=e.length,r=Rl(t,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lf,r[a])}function ex(n){switch(n){case 5126:return N1;case 35664:return U1;case 35665:return k1;case 35666:return O1;case 35674:return B1;case 35675:return z1;case 35676:return H1;case 5124:case 35670:return V1;case 35667:case 35671:return G1;case 35668:case 35672:return W1;case 35669:case 35673:return q1;case 5125:return X1;case 36294:return $1;case 36295:return Y1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return j1;case 36289:case 36303:case 36311:case 36292:return Q1}}var uh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=F1(t.type)}},fh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ex(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},lh=/(\w+)(\])?(\[|\.)?/g;function xf(n,e){n.seq.push(e),n.map[e.id]=e}function tx(n,e,t){let i=n.name,s=i.length;for(lh.lastIndex=0;;){let r=lh.exec(i),a=lh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){xf(t,l===void 0?new uh(o,n,e):new fh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new dh(o),xf(t,d)),t=d}}}var br=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);tx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function vf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var nx=37297,ix=0;function sx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var yf=new tt;function rx(n){mt._getMatrix(yf,mt.workingColorSpace,n);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case qr:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sx(n.getShaderSource(e),o)}else return r}function ax(n,e){let t=rx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var ox={[Pc]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[Fc]:"ACESFilmic",[Uc]:"AgX",[kc]:"Neutral",[Nc]:"Custom"};function lx(n,e){let t=ox[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new Q;function cx(){mt.getLuminanceCoefficients(El);let n=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function ux(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ga(n){return n!==""}function Mf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(n){return n.replace(dx,mx)}var px=new Map;function mx(n,e){let t=at[e];if(t===void 0){let i=px.get(e);if(i!==void 0)t=at[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ph(t)}var gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(n){return n.replace(gx,xx)}function xx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var vx={[ia]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function yx(n){return vx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[ns]:"ENVMAP_TYPE_CUBE",[Rs]:"ENVMAP_TYPE_CUBE",[sa]:"ENVMAP_TYPE_CUBE_UV"};function Mx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":_x[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var bx={[Rs]:"ENVMAP_MODE_REFRACTION"};function wx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sx={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Ex(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sx[n.combine]||"ENVMAP_BLENDING_NONE"}function Tx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ax(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=yx(t),l=Mx(t),f=wx(t),d=Ex(t),u=Tx(t),p=hx(t),w=ux(r),P=s.createProgram(),y,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ga).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(ga).join(`
`),h.length>0&&(h+=`
`)):(y=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),h=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?at.tonemapping_pars_fragment:"",t.toneMapping!==Bn?lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,ax("linearToOutputTexel",t.outputColorSpace),cx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=ph(a),a=Mf(a,t),a=bf(a,t),o=ph(o),o=Mf(o,t),o=bf(o,t),a=wf(a),o=wf(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===da?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===da?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=M+y+a,E=M+h+o,A=vf(s,s.VERTEX_SHADER,C),R=vf(s,s.FRAGMENT_SHADER,E);s.attachShader(P,A),s.attachShader(P,R),t.index0AttributeName!==void 0?s.bindAttribLocation(P,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(P,0,"position"),s.linkProgram(P);function D(b){if(n.debug.checkShaderErrors){let x=s.getProgramInfoLog(P)||"",S=s.getShaderInfoLog(A)||"",m=s.getShaderInfoLog(R)||"",g=x.trim(),I=S.trim(),L=m.trim(),U=!0,F=!0;if(s.getProgramParameter(P,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,P,A,R);else{let k=_f(s,A,"vertex"),B=_f(s,R,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(P,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+g+`
`+k+`
`+B)}else g!==""?Ke("WebGLProgram: Program Info Log:",g):(I===""||L==="")&&(F=!1);F&&(b.diagnostics={runnable:U,programLog:g,vertexShader:{log:I,prefix:y},fragmentShader:{log:L,prefix:h}})}s.deleteShader(A),s.deleteShader(R),_=new br(s,P),v=fx(s,P)}let _;this.getUniforms=function(){return _===void 0&&D(this),_};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(P,nx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(P),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ix++,this.cacheKey=e,this.usedTimes=1,this.program=P,this.vertexShader=A,this.fragmentShader=R,this}var Rx=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gh(e),t.set(e,i)),i}},gh=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Cx(n){return n===_i||n===ua||n===fa}function Ix(n,e,t,i,s,r){let a=new Zr,o=new mh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(_){return c.add(_),_===0?"uv":`uv${_}`}function P(_,v,T,b,x,S){let m=b.fog,g=x.geometry,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||I,L),F=U&&U.mapping===sa?U.image.height:null,k=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let B=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,W=B!==void 0?B.length:0,G=0;g.morphAttributes.position!==void 0&&(G=1),g.morphAttributes.normal!==void 0&&(G=2),g.morphAttributes.color!==void 0&&(G=3);let V,Y,se,z;if(k){let ot=bi[k];V=ot.vertexShader,Y=ot.fragmentShader}else{V=_.vertexShader,Y=_.fragmentShader;let ot=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,ot,lt),se=ot.id,z=lt.id}let X=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),xe=x.isInstancedMesh===!0,oe=x.isBatchedMesh===!0,ve=!!_.map,K=!!_.matcap,fe=!!U,ge=!!_.aoMap,_e=!!_.lightMap,le=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,Ie=!!_.displacementMap,ye=!!_.emissiveMap,je=!!_.metalnessMap,De=!!_.roughnessMap,q=_.anisotropy>0,ze=_.clearcoat>0,Be=_.dispersion>0,H=_.retroreflectivity>0,N=_.iridescence>0,J=_.sheen>0,te=_.transmission>0,ce=q&&!!_.anisotropyMap,Me=ze&&!!_.clearcoatMap,Ae=ze&&!!_.clearcoatNormalMap,he=ze&&!!_.clearcoatRoughnessMap,de=N&&!!_.iridescenceMap,Se=N&&!!_.iridescenceThicknessMap,Pe=J&&!!_.sheenColorMap,Ee=J&&!!_.sheenRoughnessMap,be=!!_.specularMap,He=!!_.specularColorMap,We=!!_.specularIntensityMap,Ze=te&&!!_.transmissionMap,$=te&&!!_.thicknessMap,we=!!_.gradientMap,ue=!!_.alphaMap,j=_.alphaTest>0,me=!!_.alphaHash,re=!!_.extensions,Te=Bn;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Te=n.toneMapping);let Oe={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:Y,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:oe,batchingColor:oe&&x._colorsTexture!==null,instancing:xe,instancingColor:xe&&x.instanceColor!==null,instancingMorph:xe&&x.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ve,matcap:K,envMap:fe,envMapMode:fe&&U.mapping,envMapCubeUVHeight:F,aoMap:ge,lightMap:_e,bumpMap:le,normalMap:Re,displacementMap:Ie,emissiveMap:ye,normalMapObjectSpace:Re&&_.normalMapType===Wu,normalMapTangentSpace:Re&&_.normalMapType===qc,packedNormalMap:Re&&_.normalMapType===qc&&Cx(_.normalMap.format),metalnessMap:je,roughnessMap:De,anisotropy:q,anisotropyMap:ce,clearcoat:ze,clearcoatMap:Me,clearcoatNormalMap:Ae,clearcoatRoughnessMap:he,dispersion:Be,retroreflection:H,iridescence:N,iridescenceMap:de,iridescenceThicknessMap:Se,sheen:J,sheenColorMap:Pe,sheenRoughnessMap:Ee,specularMap:be,specularColorMap:He,specularIntensityMap:We,transmission:te,transmissionMap:Ze,thicknessMap:$,gradientMap:we,opaque:_.transparent===!1&&_.blending===gr&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:j,alphaHash:me,combine:_.combine,mapUv:ve&&w(_.map.channel),aoMapUv:ge&&w(_.aoMap.channel),lightMapUv:_e&&w(_.lightMap.channel),bumpMapUv:le&&w(_.bumpMap.channel),normalMapUv:Re&&w(_.normalMap.channel),displacementMapUv:Ie&&w(_.displacementMap.channel),emissiveMapUv:ye&&w(_.emissiveMap.channel),metalnessMapUv:je&&w(_.metalnessMap.channel),roughnessMapUv:De&&w(_.roughnessMap.channel),anisotropyMapUv:ce&&w(_.anisotropyMap.channel),clearcoatMapUv:Me&&w(_.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&w(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&w(_.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&w(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&w(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&w(_.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&w(_.sheenRoughnessMap.channel),specularMapUv:be&&w(_.specularMap.channel),specularColorMapUv:He&&w(_.specularColorMap.channel),specularIntensityMapUv:We&&w(_.specularIntensityMap.channel),transmissionMapUv:Ze&&w(_.transmissionMap.channel),thicknessMapUv:$&&w(_.thicknessMap.channel),alphaMapUv:ue&&w(_.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(Re||q),vertexNormals:!!g.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!g.attributes.uv&&(ve||ue),fog:!!m,useFog:_.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||g.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:G,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:S.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Te,decodeVideoTexture:ve&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Ct,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Ct,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ln,flipSided:_.side===En,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function y(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)v.push(T),v.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(h(v,_),M(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function h(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function M(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let v=p[_.type],T;if(v){let b=bi[v];T=rf.clone(b.uniforms)}else T=_.uniforms;return T}function E(_,v){let T=f.get(v);return T!==void 0?++T.usedTimes:(T=new Ax(n,v,_,s),l.push(T),f.set(v,T)),T}function A(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function D(){o.dispose()}return{getParameters:P,getProgramCacheKey:y,getUniforms:C,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:D}}function Px(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Lx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ef(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,w,P,y,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:w,materialVariant:a(u),groupOrder:P,renderOrder:u.renderOrder,z:y,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=w,M.materialVariant=a(u),M.groupOrder=P,M.renderOrder=u.renderOrder,M.z=y,M.group=h),e++,M}function c(u,p,w,P,y,h,M){M.reversedDepth===!0&&(y=-y);let C=o(u,p,w,P,y,h);w.transmission>0?i.push(C):w.transparent===!0?s.push(C):t.push(C)}function l(u,p,w,P,y,h){let M=o(u,p,w,P,y,h);w.transmission>0?i.unshift(M):w.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||Lx),i.length>1&&i.sort(p||Ef),s.length>1&&s.sort(p||Ef)}function d(){for(let u=e,p=n.length;u<p;u++){let w=n[u];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function Dx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Tf,n.set(i,[a])):s>=r.length?(a=new Tf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Q,color:new ct};break;case"SpotLight":t={position:new Q,direction:new Q,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function Nx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ux=0;function kx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ox(n){let e=new Fx,t=Nx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let s=new Q,r=new Vt,a=new Vt;function o(l){let f=0,d=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,w=0,P=0,y=0,h=0,M=0,C=0,E=0,A=0,R=0,D=0,_=0,v=0,T=0;l.sort(kx);for(let x=0,S=l.length;x<S;x++){let m=l[x],g=m.color,I=m.intensity,L=m.distance,U=null;if(m.shadow&&m.shadow.map&&(m.shadow.map.texture.format===_i?U=m.shadow.map.texture:U=m.shadow.map.depthTexture||m.shadow.map.texture),m.isAmbientLight)f+=g.r*I,d+=g.g*I,u+=g.b*I;else if(m.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(m.sh.coefficients[F],I);T++}else if(m.isSunLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let k=m.shadow,B=t.get(m);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[w]=B,i.sunShadowMap[w]=U;let W=k.getViewportCount();for(let G=0;G<W;G++)i.sunShadowMatrix[P+G]=k.getMatrix(G),i.sunShadowCascade[P+G]=k._cascadeData[G];P+=W,w++}i.sun[p]=F,p++}else if(m.isDirectionalLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let k=m.shadow,B=t.get(m);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.directionalShadow[y]=B,i.directionalShadowMap[y]=U,i.directionalShadowMatrix[y]=m.shadow.matrix,A++}i.directional[y]=F,y++}else if(m.isSpotLight){let F=e.get(m);F.position.setFromMatrixPosition(m.matrixWorld),F.color.copy(g).multiplyScalar(I),F.distance=L,F.coneCos=Math.cos(m.angle),F.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),F.decay=m.decay,i.spot[M]=F;let k=m.shadow;if(m.map&&(i.spotLightMap[_]=m.map,_++,k.updateMatrices(m),m.castShadow&&v++),i.spotLightMatrix[M]=k.matrix,m.castShadow){let B=t.get(m);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,i.spotShadow[M]=B,i.spotShadowMap[M]=U,D++}M++}else if(m.isRectAreaLight){let F=e.get(m);F.color.copy(g).multiplyScalar(I),F.halfWidth.set(m.width*.5,0,0),F.halfHeight.set(0,m.height*.5,0),i.rectArea[C]=F,C++}else if(m.isPointLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),F.distance=m.distance,F.decay=m.decay,m.castShadow){let k=m.shadow,B=t.get(m);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,i.pointShadow[h]=B,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=m.shadow.matrix,R++}i.point[h]=F,h++}else if(m.isHemisphereLight){let F=e.get(m);F.skyColor.copy(m.color).multiplyScalar(I),F.groundColor.copy(m.groundColor).multiplyScalar(I),i.hemi[E]=F,E++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let b=i.hash;(b.sunLength!==p||b.directionalLength!==y||b.pointLength!==h||b.spotLength!==M||b.rectAreaLength!==C||b.hemiLength!==E||b.numSunShadows!==w||b.numDirectionalShadows!==A||b.numPointShadows!==R||b.numSpotShadows!==D||b.numSpotMaps!==_||b.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=y,i.spot.length=M,i.rectArea.length=C,i.point.length=h,i.hemi.length=E,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=D,i.spotShadowMap.length=D,i.spotLightMatrix.length=D+_-v,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,b.sunLength=p,b.directionalLength=y,b.pointLength=h,b.spotLength=M,b.rectAreaLength=C,b.hemiLength=E,b.numSunShadows=w,b.numDirectionalShadows=A,b.numPointShadows=R,b.numSpotShadows=D,b.numSpotMaps=_,b.numLightProbes=T,i.version=Ux++)}function c(l,f){let d=0,u=0,p=0,w=0,P=0,y=0,h=f.matrixWorldInverse;for(let M=0,C=l.length;M<C;M++){let E=l[M];if(E.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(h),d++}else if(E.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),u++}else if(E.isSpotLight){let A=i.spot[w];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),w++}else if(E.isRectAreaLight){let A=i.rectArea[P];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(h),a.identity(),r.copy(E.matrixWorld),r.premultiply(h),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),P++}else if(E.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(h),p++}else if(E.isHemisphereLight){let A=i.hemi[y];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:i}}function Af(n){let e=new Ox(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Bx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Af(n),e.set(s,[o])):r>=a.length?(o=new Af(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Gx=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],Rf=new Vt,ma=new Q,ch=new Q;function Wx(n,e,t){let i=new Qr,s=new Je,r=new Je,a=new vt,o=new bo,c=new wo,l={},f=t.maxTextureSize,d={[es]:En,[En]:es,[ln]:ln},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:zx,fragmentShader:Hx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let w=new pn;w.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ut(w,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let h=this.type;this.render=function(R,D,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;this.type===Su&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),x=n.state;x.setBlending(Bt),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let S=h!==this.type;S&&D.traverse(function(m){m.material&&(Array.isArray(m.material)?m.material.forEach(g=>g.needsUpdate=!0):m.material.needsUpdate=!0)});for(let m=0,g=R.length;m<g;m++){let I=R[m],L=I.shadow;if(L===void 0){Ke("WebGLShadowMap:",I,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let U=L.getFrameExtents();s.multiply(U),r.copy(L.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,L.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,L.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=F,L.map===null||S===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===mr){if(I.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Et(s.x,s.y,{format:_i,type:_t,minFilter:xt,magFilter:xt,generateMipmaps:!1}),L.map.texture.name=I.name+".shadowMap",L.map.depthTexture=new vi(s.x,s.y,Rn),L.map.depthTexture.name=I.name+".shadowMapDepth",L.map.depthTexture.format=mi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=on,L.map.depthTexture.magFilter=on}else I.isPointLight?(L.map=new wr(s.x),L.map.depthTexture=new _o(s.x,Hn)):(L.map=new Et(s.x,s.y),L.map.depthTexture=new vi(s.x,s.y,Hn)),L.map.depthTexture.name=I.name+".shadowMap",L.map.depthTexture.format=mi,this.type===ia?(L.map.depthTexture.compareFunction=F?wl:bl,L.map.depthTexture.minFilter=xt,L.map.depthTexture.magFilter=xt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=on,L.map.depthTexture.magFilter=on);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let k=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();I.isPointLight!==!0&&L.updateMatrices(I,_);for(let B=0;B<k;B++){let W=L.getCamera(B);if(I.isPointLight){let G=L.camera,V=L.matrix,Y=I.distance||G.far;Y!==G.far&&(G.far=Y,G.updateProjectionMatrix()),ma.setFromMatrixPosition(I.matrixWorld),G.position.copy(ma),ch.copy(G.position),ch.add(Vx[B]),G.up.copy(Gx[B]),G.lookAt(ch),G.updateMatrixWorld(),V.makeTranslation(-ma.x,-ma.y,-ma.z),Rf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Rf,G.coordinateSystem,G.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,B),n.clear();else{B===0&&(n.setRenderTarget(L.map),n.clear());let G=L.getViewport(B);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),x.viewport(a)}i=L.getFrustum(B),E(D,_,W,I,this.type)}L.isPointLightShadow!==!0&&this.type===mr&&M(L,_),L.needsUpdate=!1}h=this.type,y.needsUpdate=!1,n.setRenderTarget(v,T,b)};function M(R,D){let _=e.update(P);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Et(s.x,s.y,{format:_i,type:_t}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(D,null,_,u,P,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(D,null,_,p,P,null)}function C(R,D,_,v){let T=null,b=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(b!==void 0)T=b;else if(T=_.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let x=T.uuid,S=D.uuid,m=l[x];m===void 0&&(m={},l[x]=m);let g=m[S];g===void 0&&(g=T.clone(),m[S]=g,D.addEventListener("dispose",A)),T=g}if(T.visible=D.visible,T.wireframe=D.wireframe,v===mr?T.side=D.shadowSide!==null?D.shadowSide:D.side:T.side=D.shadowSide!==null?D.shadowSide:d[D.side],T.alphaMap=D.alphaMap,T.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,T.map=D.map,T.clipShadows=D.clipShadows,T.clippingPlanes=D.clippingPlanes,T.clipIntersection=D.clipIntersection,T.displacementMap=D.displacementMap,T.displacementScale=D.displacementScale,T.displacementBias=D.displacementBias,T.wireframeLinewidth=D.wireframeLinewidth,T.linewidth=D.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let x=n.properties.get(T);x.light=_}return T}function E(R,D,_,v,T){if(R.visible===!1)return;if(R.layers.test(D.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===mr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let S=e.update(R),m=R.material;if(Array.isArray(m)){let g=S.groups;for(let I=0,L=g.length;I<L;I++){let U=g[I],F=m[U.materialIndex];if(F&&F.visible){let k=C(R,F,v,T);R.onBeforeShadow(n,R,D,_,S,k,U),n.renderBufferDirect(_,null,S,k,R,U),R.onAfterShadow(n,R,D,_,S,k,U)}}}else if(m.visible){let g=C(R,m,v,T);R.onBeforeShadow(n,R,D,_,S,g,null),n.renderBufferDirect(_,null,S,g,R,null),R.onAfterShadow(n,R,D,_,S,g,null)}}let x=R.children;for(let S=0,m=x.length;S<m;S++)E(x[S],D,_,v,T)}function A(R){R.target.removeEventListener("dispose",A);for(let _ in l){let v=l[_],T=R.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function qx(n,e){function t(){let $=!1,we=new vt,ue=null,j=new vt(0,0,0,0);return{setMask:function(me){ue!==me&&!$&&(n.colorMask(me,me,me,me),ue=me)},setLocked:function(me){$=me},setClear:function(me,re,Te,Oe,ot){ot===!0&&(me*=Oe,re*=Oe,Te*=Oe),we.set(me,re,Te,Oe),j.equals(we)===!1&&(n.clearColor(me,re,Te,Oe),j.copy(we))},reset:function(){$=!1,ue=null,j.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,ue=null,j=null,me=null;return{setReversed:function(re){if(we!==re){let Te=e.get("EXT_clip_control");re?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),we=re;let Oe=me;me=null,this.setClear(Oe)}},getReversed:function(){return we},setTest:function(re){re?X(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(re){ue!==re&&!$&&(n.depthMask(re),ue=re)},setFunc:function(re){if(we&&(re=nf[re]),j!==re){switch(re){case ro:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case ho:n.depthFunc(n.GREATER);break;case uo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=re}},setLocked:function(re){$=re},setClear:function(re){me!==re&&(me=re,we&&(re=1-re),n.clearDepth(re))},reset:function(){$=!1,ue=null,j=null,me=null,we=!1}}}function s(){let $=!1,we=null,ue=null,j=null,me=null,re=null,Te=null,Oe=null,ot=null;return{setTest:function(lt){$||(lt?X(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(lt){we!==lt&&!$&&(n.stencilMask(lt),we=lt)},setFunc:function(lt,Kt,kt){(ue!==lt||j!==Kt||me!==kt)&&(n.stencilFunc(lt,Kt,kt),ue=lt,j=Kt,me=kt)},setOp:function(lt,Kt,kt){(re!==lt||Te!==Kt||Oe!==kt)&&(n.stencilOp(lt,Kt,kt),re=lt,Te=Kt,Oe=kt)},setLocked:function(lt){$=lt},setClear:function(lt){ot!==lt&&(n.clearStencil(lt),ot=lt)},reset:function(){$=!1,we=null,ue=null,j=null,me=null,re=null,Te=null,Oe=null,ot=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,w=[],P=null,y=!1,h=null,M=null,C=null,E=null,A=null,R=null,D=null,_=new ct(0,0,0),v=0,T=!1,b=null,x=null,S=null,m=null,g=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=U>=2);let k=null,B={},W=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),V=new vt().fromArray(W),Y=new vt().fromArray(G);function se($,we,ue,j){let me=new Uint8Array(4),re=n.createTexture();n.bindTexture($,re),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Te=0;Te<ue;Te++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(we+Te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return re}let z={};z[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(rr),le(!1),Re(Sc),X(n.CULL_FACE),ge(Bt);function X($){f[$]!==!0&&(n.enable($),f[$]=!0)}function ee($){f[$]!==!1&&(n.disable($),f[$]=!1)}function xe($,we){return u[$]!==we?(n.bindFramebuffer($,we),u[$]=we,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function oe($,we){let ue=w,j=!1;if($){ue=p.get(we),ue===void 0&&(ue=[],p.set(we,ue));let me=$.textures;if(ue.length!==me.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Te=me.length;re<Te;re++)ue[re]=n.COLOR_ATTACHMENT0+re;ue.length=me.length,j=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,j=!0);j&&n.drawBuffers(ue)}function ve($){return P!==$?(n.useProgram($),P=$,!0):!1}let K={[oi]:n.FUNC_ADD,[Eu]:n.FUNC_SUBTRACT,[Tu]:n.FUNC_REVERSE_SUBTRACT};K[Au]=n.MIN,K[Uo]=n.MAX;let fe={[Ru]:n.ZERO,[li]:n.ONE,[Cu]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[Nu]:n.SRC_ALPHA_SATURATE,[Du]:n.DST_COLOR,[Pu]:n.DST_ALPHA,[Iu]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Fu]:n.ONE_MINUS_DST_COLOR,[Lu]:n.ONE_MINUS_DST_ALPHA,[Uu]:n.CONSTANT_COLOR,[ku]:n.ONE_MINUS_CONSTANT_COLOR,[Ou]:n.CONSTANT_ALPHA,[Bu]:n.ONE_MINUS_CONSTANT_ALPHA};function ge($,we,ue,j,me,re,Te,Oe,ot,lt){if($===Bt){y===!0&&(ee(n.BLEND),y=!1);return}if(y===!1&&(X(n.BLEND),y=!0),$!==ts){if($!==h||lt!==T){if((M!==oi||A!==oi)&&(n.blendEquation(n.FUNC_ADD),M=oi,A=oi),lt)switch($){case gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",$);break}else switch($){case gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",$);break}C=null,E=null,R=null,D=null,_.set(0,0,0),v=0,h=$,T=lt}return}me=me||we,re=re||ue,Te=Te||j,(we!==M||me!==A)&&(n.blendEquationSeparate(K[we],K[me]),M=we,A=me),(ue!==C||j!==E||re!==R||Te!==D)&&(n.blendFuncSeparate(fe[ue],fe[j],fe[re],fe[Te]),C=ue,E=j,R=re,D=Te),(Oe.equals(_)===!1||ot!==v)&&(n.blendColor(Oe.r,Oe.g,Oe.b,ot),_.copy(Oe),v=ot),h=$,T=!1}function _e($,we){$.side===ln?ee(n.CULL_FACE):X(n.CULL_FACE);let ue=$.side===En;we&&(ue=!ue),le(ue),$.blending===gr&&$.transparent===!1?ge(Bt):ge($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let j=$.stencilWrite;o.setTest(j),j&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ye($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function le($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function Re($){$!==bu?(X(n.CULL_FACE),$!==x&&($===Sc?n.cullFace(n.BACK):$===wu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),x=$}function Ie($){$!==S&&(L&&n.lineWidth($),S=$)}function ye($,we,ue){$?(X(n.POLYGON_OFFSET_FILL),(m!==we||g!==ue)&&(m=we,g=ue,a.getReversed()&&(we=-we),n.polygonOffset(we,ue))):ee(n.POLYGON_OFFSET_FILL)}function je($){$?X(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function De($){$===void 0&&($=n.TEXTURE0+I-1),k!==$&&(n.activeTexture($),k=$)}function q($,we,ue){ue===void 0&&(k===null?ue=n.TEXTURE0+I-1:ue=k);let j=B[ue];j===void 0&&(j={type:void 0,texture:void 0},B[ue]=j),(j.type!==$||j.texture!==we)&&(k!==ue&&(n.activeTexture(ue),k=ue),n.bindTexture($,we||z[$]),j.type=$,j.texture=we)}function ze(){let $=B[k];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Be(){try{n.compressedTexImage2D(...arguments)}catch($){Qe("WebGLState:",$)}}function H(){try{n.compressedTexImage3D(...arguments)}catch($){Qe("WebGLState:",$)}}function N(){try{n.texSubImage2D(...arguments)}catch($){Qe("WebGLState:",$)}}function J(){try{n.texSubImage3D(...arguments)}catch($){Qe("WebGLState:",$)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch($){Qe("WebGLState:",$)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch($){Qe("WebGLState:",$)}}function Me(){try{n.texStorage2D(...arguments)}catch($){Qe("WebGLState:",$)}}function Ae(){try{n.texStorage3D(...arguments)}catch($){Qe("WebGLState:",$)}}function he(){try{n.texImage2D(...arguments)}catch($){Qe("WebGLState:",$)}}function de(){try{n.texImage3D(...arguments)}catch($){Qe("WebGLState:",$)}}function Se($){return d[$]!==void 0?d[$]:n.getParameter($)}function Pe($,we){d[$]!==we&&(n.pixelStorei($,we),d[$]=we)}function Ee($){V.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),V.copy($))}function be($){Y.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),Y.copy($))}function He($,we){let ue=l.get(we);ue===void 0&&(ue=new WeakMap,l.set(we,ue));let j=ue.get($);j===void 0&&(j=n.getUniformBlockIndex(we,$.name),ue.set($,j))}function We($,we){let j=l.get(we).get($);c.get(we)!==j&&(n.uniformBlockBinding(we,j,$.__bindingPointIndex),c.set(we,j))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},k=null,B={},u={},p=new WeakMap,w=[],P=null,y=!1,h=null,M=null,C=null,E=null,A=null,R=null,D=null,_=new ct(0,0,0),v=0,T=!1,b=null,x=null,S=null,m=null,g=null,V.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:ee,bindFramebuffer:xe,drawBuffers:oe,useProgram:ve,setBlending:ge,setMaterial:_e,setFlipSided:le,setCullFace:Re,setLineWidth:Ie,setPolygonOffset:ye,setScissorTest:je,activeTexture:De,bindTexture:q,unbindTexture:ze,compressedTexImage2D:Be,compressedTexImage3D:H,texImage2D:he,texImage3D:de,pixelStorei:Pe,getParameter:Se,updateUBOMapping:He,uniformBlockBinding:We,texStorage2D:Me,texStorage3D:Ae,texSubImage2D:N,texSubImage3D:J,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:Ee,viewport:be,reset:Ze}}function Xx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,f=new WeakMap,d=new Set,u,p=new WeakMap,w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function P(H,N){return w?new OffscreenCanvas(H,N):$r("canvas")}function y(H,N,J){let te=1,ce=Be(H);if((ce.width>J||ce.height>J)&&(te=J/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Me=Math.floor(te*ce.width),Ae=Math.floor(te*ce.height);u===void 0&&(u=P(Me,Ae));let he=N?P(Me,Ae):u;return he.width=Me,he.height=Ae,he.getContext("2d").drawImage(H,0,0,Me,Ae),Ke("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ae+")."),he}else return"data"in H&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),H;return H}function h(H){return H.generateMipmaps}function M(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(H,N,J,te,ce,Me=!1){if(H!==null){if(n[H]!==void 0)return n[H];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Ae;te&&(Ae=e.get("EXT_texture_norm16"),Ae||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=N;if(N===n.RED&&(J===n.FLOAT&&(he=n.R32F),J===n.HALF_FLOAT&&(he=n.R16F),J===n.UNSIGNED_BYTE&&(he=n.R8),J===n.UNSIGNED_SHORT&&Ae&&(he=Ae.R16_EXT),J===n.SHORT&&Ae&&(he=Ae.R16_SNORM_EXT)),N===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.R8UI),J===n.UNSIGNED_SHORT&&(he=n.R16UI),J===n.UNSIGNED_INT&&(he=n.R32UI),J===n.BYTE&&(he=n.R8I),J===n.SHORT&&(he=n.R16I),J===n.INT&&(he=n.R32I)),N===n.RG&&(J===n.FLOAT&&(he=n.RG32F),J===n.HALF_FLOAT&&(he=n.RG16F),J===n.UNSIGNED_BYTE&&(he=n.RG8),J===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RG16_EXT),J===n.SHORT&&Ae&&(he=Ae.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RG8UI),J===n.UNSIGNED_SHORT&&(he=n.RG16UI),J===n.UNSIGNED_INT&&(he=n.RG32UI),J===n.BYTE&&(he=n.RG8I),J===n.SHORT&&(he=n.RG16I),J===n.INT&&(he=n.RG32I)),N===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RGB8UI),J===n.UNSIGNED_SHORT&&(he=n.RGB16UI),J===n.UNSIGNED_INT&&(he=n.RGB32UI),J===n.BYTE&&(he=n.RGB8I),J===n.SHORT&&(he=n.RGB16I),J===n.INT&&(he=n.RGB32I)),N===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),J===n.UNSIGNED_INT&&(he=n.RGBA32UI),J===n.BYTE&&(he=n.RGBA8I),J===n.SHORT&&(he=n.RGBA16I),J===n.INT&&(he=n.RGBA32I)),N===n.RGB&&(J===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RGB16_EXT),J===n.SHORT&&Ae&&(he=Ae.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),N===n.RGBA){let de=Me?qr:mt.getTransfer(ce);J===n.FLOAT&&(he=n.RGBA32F),J===n.HALF_FLOAT&&(he=n.RGBA16F),J===n.UNSIGNED_BYTE&&(he=de===Ct?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RGBA16_EXT),J===n.SHORT&&Ae&&(he=Ae.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function A(H,N){let J;return H?N===null||N===Hn||N===vr?J=n.DEPTH24_STENCIL8:N===Rn?J=n.DEPTH32F_STENCIL8:N===xr&&(J=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Hn||N===vr?J=n.DEPTH_COMPONENT24:N===Rn?J=n.DEPTH_COMPONENT32F:N===xr&&(J=n.DEPTH_COMPONENT16),J}function R(H,N){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==on&&H.minFilter!==xt?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function D(H){let N=H.target;N.removeEventListener("dispose",D),v(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function _(H){let N=H.target;N.removeEventListener("dispose",_),b(N)}function v(H){let N=i.get(H);if(N.__webglInit===void 0)return;let J=H.source,te=p.get(J);if(te){let ce=te[N.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&T(H),Object.keys(te).length===0&&p.delete(J)}i.remove(H)}function T(H){let N=i.get(H);n.deleteTexture(N.__webglTexture);let J=H.source,te=p.get(J);delete te[N.__cacheKey],a.memory.textures--}function b(H){let N=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(N.__webglFramebuffer[te]))for(let ce=0;ce<N.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(N.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(N.__webglFramebuffer[te]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[te])}else{if(Array.isArray(N.__webglFramebuffer))for(let te=0;te<N.__webglFramebuffer.length;te++)n.deleteFramebuffer(N.__webglFramebuffer[te]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let te=0;te<N.__webglColorRenderbuffer.length;te++)N.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[te]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let J=H.textures;for(let te=0,ce=J.length;te<ce;te++){let Me=i.get(J[te]);Me.__webglTexture&&(n.deleteTexture(Me.__webglTexture),a.memory.textures--),i.remove(J[te])}i.remove(H)}let x=0;function S(){x=0}function m(){return x}function g(H){x=H}function I(){let H=x;return H>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),x+=1,H}function L(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function U(H,N){let J=i.get(H);if(H.isVideoTexture&&q(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&J.__version!==H.version){let te=H.image;if(te===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,H,N);return}}else H.isExternalTexture&&(J.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+N)}function F(H,N){let J=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){ee(J,H,N);return}else H.isExternalTexture&&(J.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+N)}function k(H,N){let J=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&J.__version!==H.version){ee(J,H,N);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+N)}function B(H,N){let J=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&J.__version!==H.version){xe(J,H,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+N)}let W={[fo]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[po]:n.MIRRORED_REPEAT},G={[on]:n.NEAREST,[Vu]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[xt]:n.LINEAR,[Bo]:n.LINEAR_MIPMAP_NEAREST,[cn]:n.LINEAR_MIPMAP_LINEAR},V={[Xu]:n.NEVER,[Ku]:n.ALWAYS,[$u]:n.LESS,[bl]:n.LEQUAL,[Yu]:n.EQUAL,[wl]:n.GEQUAL,[Zu]:n.GREATER,[Ju]:n.NOTEQUAL};function Y(H,N){if(N.type===Rn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===xt||N.magFilter===Bo||N.magFilter===ra||N.magFilter===cn||N.minFilter===xt||N.minFilter===Bo||N.minFilter===ra||N.minFilter===cn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,W[N.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,W[N.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,W[N.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,G[N.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,G[N.minFilter]),N.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,V[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===on||N.minFilter!==ra&&N.minFilter!==cn||N.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function se(H,N){let J=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",D));let te=N.source,ce=p.get(te);ce===void 0&&(ce={},p.set(te,ce));let Me=L(N);if(Me!==H.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ce[Me].usedTimes++;let Ae=ce[H.__cacheKey];Ae!==void 0&&(ce[H.__cacheKey].usedTimes--,Ae.usedTimes===0&&T(N)),H.__cacheKey=Me,H.__webglTexture=ce[Me].texture}return J}function z(H,N,J){return Math.floor(Math.floor(H/J)/N)}function X(H,N,J,te){let Me=H.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,J,te,N.data);else{Me.sort((Pe,Ee)=>Pe.start-Ee.start);let Ae=0;for(let Pe=1;Pe<Me.length;Pe++){let Ee=Me[Ae],be=Me[Pe],He=Ee.start+Ee.count,We=z(be.start,N.width,4),Ze=z(Ee.start,N.width,4);be.start<=He+1&&We===Ze&&z(be.start+be.count-1,N.width,4)===We?Ee.count=Math.max(Ee.count,be.start+be.count-Ee.start):(++Ae,Me[Ae]=be)}Me.length=Ae+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Se=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let Pe=0,Ee=Me.length;Pe<Ee;Pe++){let be=Me[Pe],He=Math.floor(be.start/4),We=Math.ceil(be.count/4),Ze=He%N.width,$=Math.floor(He/N.width),we=We,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,Ze,$,we,ue,J,te,N.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se)}}function ee(H,N,J){let te=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(te=n.TEXTURE_3D);let ce=se(H,N),Me=N.source;t.bindTexture(te,H.__webglTexture,n.TEXTURE0+J);let Ae=i.get(Me);if(Me.version!==Ae.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let ue=mt.getPrimaries(mt.workingColorSpace),j=N.colorSpace===Yn?null:mt.getPrimaries(N.colorSpace),me=N.colorSpace===Yn||ue===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let de=y(N.image,!1,s.maxTextureSize);de=ze(N,de);let Se=r.convert(N.format,N.colorSpace),Pe=r.convert(N.type),Ee=E(N.internalFormat,Se,Pe,N.normalized,N.colorSpace,N.isVideoTexture);Y(te,N);let be,He=N.mipmaps,We=N.isVideoTexture!==!0,Ze=Ae.__version===void 0||ce===!0,$=Me.dataReady,we=R(N,de);if(N.isDepthTexture)Ee=A(N.format===is,N.type),Ze&&(We?t.texStorage2D(n.TEXTURE_2D,1,Ee,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ee,de.width,de.height,0,Se,Pe,null));else if(N.isDataTexture)if(He.length>0){We&&Ze&&t.texStorage2D(n.TEXTURE_2D,we,Ee,He[0].width,He[0].height);for(let ue=0,j=He.length;ue<j;ue++)be=He[ue],We?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,be.width,be.height,Se,Pe,be.data):t.texImage2D(n.TEXTURE_2D,ue,Ee,be.width,be.height,0,Se,Pe,be.data);N.generateMipmaps=!1}else We?(Ze&&t.texStorage2D(n.TEXTURE_2D,we,Ee,de.width,de.height),$&&X(N,de,Se,Pe)):t.texImage2D(n.TEXTURE_2D,0,Ee,de.width,de.height,0,Se,Pe,de.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){We&&Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ee,He[0].width,He[0].height,de.depth);for(let ue=0,j=He.length;ue<j;ue++)if(be=He[ue],N.format!==tn)if(Se!==null)if(We){if($)if(N.layerUpdates.size>0){let me=jc(be.width,be.height,N.format,N.type);for(let re of N.layerUpdates){let Te=be.data.subarray(re*me/be.data.BYTES_PER_ELEMENT,(re+1)*me/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,re,be.width,be.height,1,Se,Te)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,de.depth,Se,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Ee,be.width,be.height,de.depth,0,be.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,de.depth,Se,Pe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Ee,be.width,be.height,de.depth,0,Se,Pe,be.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{We&&Ze&&t.texStorage2D(n.TEXTURE_2D,we,Ee,He[0].width,He[0].height);for(let ue=0,j=He.length;ue<j;ue++)be=He[ue],N.format!==tn?Se!==null?We?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,be.width,be.height,Se,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Ee,be.width,be.height,0,be.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,be.width,be.height,Se,Pe,be.data):t.texImage2D(n.TEXTURE_2D,ue,Ee,be.width,be.height,0,Se,Pe,be.data)}else if(N.isDataArrayTexture)if(We){if(Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ee,de.width,de.height,de.depth),$)if(N.layerUpdates.size>0){let ue=jc(de.width,de.height,N.format,N.type);for(let j of N.layerUpdates){let me=de.data.subarray(j*ue/de.data.BYTES_PER_ELEMENT,(j+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,de.width,de.height,1,Se,Pe,me)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Pe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ee,de.width,de.height,de.depth,0,Se,Pe,de.data);else if(N.isData3DTexture)We?(Ze&&t.texStorage3D(n.TEXTURE_3D,we,Ee,de.width,de.height,de.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Pe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ee,de.width,de.height,de.depth,0,Se,Pe,de.data);else if(N.isFramebufferTexture){if(Ze)if(We)t.texStorage2D(n.TEXTURE_2D,we,Ee,de.width,de.height);else{let ue=de.width,j=de.height;for(let me=0;me<we;me++)t.texImage2D(n.TEXTURE_2D,me,Ee,ue,j,0,Se,Pe,null),ue>>=1,j>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let ue=n.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),de.parentNode!==ue){ue.appendChild(de),d.add(N),ue.onpaint=j=>{let me=j.changedElements;for(let re of d)me.includes(re.image)&&(re.needsUpdate=!0)},ue.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let me=n.RGBA,re=n.RGBA,Te=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,me,re,Te,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(He.length>0){if(We&&Ze){let ue=Be(He[0]);t.texStorage2D(n.TEXTURE_2D,we,Ee,ue.width,ue.height)}for(let ue=0,j=He.length;ue<j;ue++)be=He[ue],We?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Se,Pe,be):t.texImage2D(n.TEXTURE_2D,ue,Ee,Se,Pe,be);N.generateMipmaps=!1}else if(We){if(Ze){let ue=Be(de);t.texStorage2D(n.TEXTURE_2D,we,Ee,ue.width,ue.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Pe,de)}else t.texImage2D(n.TEXTURE_2D,0,Ee,Se,Pe,de);h(N)&&M(te),Ae.__version=Me.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function xe(H,N,J){if(N.image.length!==6)return;let te=se(H,N),ce=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+J);let Me=i.get(ce);if(ce.version!==Me.__version||te===!0){t.activeTexture(n.TEXTURE0+J);let Ae=mt.getPrimaries(mt.workingColorSpace),he=N.colorSpace===Yn?null:mt.getPrimaries(N.colorSpace),de=N.colorSpace===Yn||Ae===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Se=N.isCompressedTexture||N.image[0].isCompressedTexture,Pe=N.image[0]&&N.image[0].isDataTexture,Ee=[];for(let re=0;re<6;re++)!Se&&!Pe?Ee[re]=y(N.image[re],!0,s.maxCubemapSize):Ee[re]=Pe?N.image[re].image:N.image[re],Ee[re]=ze(N,Ee[re]);let be=Ee[0],He=r.convert(N.format,N.colorSpace),We=r.convert(N.type),Ze=E(N.internalFormat,He,We,N.normalized,N.colorSpace),$=N.isVideoTexture!==!0,we=Me.__version===void 0||te===!0,ue=ce.dataReady,j=R(N,be);Y(n.TEXTURE_CUBE_MAP,N);let me;if(Se){$&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,j,Ze,be.width,be.height);for(let re=0;re<6;re++){me=Ee[re].mipmaps;for(let Te=0;Te<me.length;Te++){let Oe=me[Te];N.format!==tn?He!==null?$?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,Oe.width,Oe.height,He,Oe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Ze,Oe.width,Oe.height,0,Oe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,0,0,Oe.width,Oe.height,He,We,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te,Ze,Oe.width,Oe.height,0,He,We,Oe.data)}}}else{if(me=N.mipmaps,$&&we){me.length>0&&j++;let re=Be(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,j,Ze,re.width,re.height)}for(let re=0;re<6;re++)if(Pe){$?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee[re].width,Ee[re].height,He,We,Ee[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,Ee[re].width,Ee[re].height,0,He,We,Ee[re].data);for(let Te=0;Te<me.length;Te++){let ot=me[Te].image[re].image;$?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,ot.width,ot.height,He,We,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Ze,ot.width,ot.height,0,He,We,ot.data)}}else{$?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,He,We,Ee[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ze,He,We,Ee[re]);for(let Te=0;Te<me.length;Te++){let Oe=me[Te];$?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,0,0,He,We,Oe.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Te+1,Ze,He,We,Oe.image[re])}}}h(N)&&M(n.TEXTURE_CUBE_MAP),Me.__version=ce.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function oe(H,N,J,te,ce,Me){let Ae=r.convert(J.format,J.colorSpace),he=r.convert(J.type),de=E(J.internalFormat,Ae,he,J.normalized,J.colorSpace),Se=i.get(N),Pe=i.get(J);if(Pe.__renderTarget=N,!Se.__hasExternalTextures){let Ee=Math.max(1,N.width>>Me),be=Math.max(1,N.height>>Me);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,de,Ee,be,N.depth,0,Ae,he,null):t.texImage2D(ce,Me,de,Ee,be,0,Ae,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),De(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ce,Pe.__webglTexture,0,je(N)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ce,Pe.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(H,N,J){if(n.bindRenderbuffer(n.RENDERBUFFER,H),N.depthBuffer){let te=N.depthTexture,ce=te&&te.isDepthTexture?te.type:null,Me=A(N.stencilBuffer,ce),Ae=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;De(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(N),Me,N.width,N.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(N),Me,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,Me,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,H)}else{let te=N.textures;for(let ce=0;ce<te.length;ce++){let Me=te[ce],Ae=r.convert(Me.format,Me.colorSpace),he=r.convert(Me.type),de=E(Me.internalFormat,Ae,he,Me.normalized,Me.colorSpace);De(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(N),de,N.width,N.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(N),de,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,de,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(H,N,J){let te=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(N.depthTexture);if(ce.__renderTarget=N,(!ce.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),te){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,N.depthTexture.addEventListener("dispose",D)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Y(n.TEXTURE_CUBE_MAP,N.depthTexture);let Se=r.convert(N.depthTexture.format),Pe=r.convert(N.depthTexture.type),Ee;N.depthTexture.format===mi?Ee=n.DEPTH_COMPONENT24:N.depthTexture.format===is&&(Ee=n.DEPTH24_STENCIL8);for(let be=0;be<6;be++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ee,N.width,N.height,0,Se,Pe,null)}}else U(N.depthTexture,0);let Me=ce.__webglTexture,Ae=je(N),he=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,de=N.depthTexture.format===is?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===mi)De(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,he,Me,0,Ae):n.framebufferTexture2D(n.FRAMEBUFFER,de,he,Me,0);else if(N.depthTexture.format===is)De(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,he,Me,0,Ae):n.framebufferTexture2D(n.FRAMEBUFFER,de,he,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(H){let N=i.get(H),J=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),te){let ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),N.__depthDisposeCallback=ce}N.__boundDepthTexture=te}if(H.depthTexture&&!N.__autoAllocateDepthBuffer)if(J)for(let te=0;te<6;te++)K(N.__webglFramebuffer[te],H,te);else{let te=H.texture.mipmaps;te&&te.length>0?K(N.__webglFramebuffer[0],H,0):K(N.__webglFramebuffer,H,0)}else if(J){N.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[te]),N.__webglDepthbuffer[te]===void 0)N.__webglDepthbuffer[te]=n.createRenderbuffer(),ve(N.__webglDepthbuffer[te],H,!1);else{let ce=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=N.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),ve(N.__webglDepthbuffer,H,!1);else{let ce=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(H,N,J){let te=i.get(H);N!==void 0&&oe(te.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&fe(H)}function _e(H){let N=H.texture,J=i.get(H),te=i.get(N);H.addEventListener("dispose",_);let ce=H.textures,Me=H.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=N.version,a.memory.textures++),Me){J.__webglFramebuffer=[];for(let he=0;he<6;he++)if(N.mipmaps&&N.mipmaps.length>0){J.__webglFramebuffer[he]=[];for(let de=0;de<N.mipmaps.length;de++)J.__webglFramebuffer[he][de]=n.createFramebuffer()}else J.__webglFramebuffer[he]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){J.__webglFramebuffer=[];for(let he=0;he<N.mipmaps.length;he++)J.__webglFramebuffer[he]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let he=0,de=ce.length;he<de;he++){let Se=i.get(ce[he]);Se.__webglTexture===void 0&&(Se.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&De(H)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){let de=ce[he];J.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[he]);let Se=r.convert(de.format,de.colorSpace),Pe=r.convert(de.type),Ee=E(de.internalFormat,Se,Pe,de.normalized,de.colorSpace,H.isXRRenderTarget===!0),be=je(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Ee,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,J.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(J.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Y(n.TEXTURE_CUBE_MAP,N);for(let he=0;he<6;he++)if(N.mipmaps&&N.mipmaps.length>0)for(let de=0;de<N.mipmaps.length;de++)oe(J.__webglFramebuffer[he][de],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else oe(J.__webglFramebuffer[he],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);h(N)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let he=0,de=ce.length;he<de;he++){let Se=ce[he],Pe=i.get(Se),Ee=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ee=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Pe.__webglTexture),Y(Ee,Se),oe(J.__webglFramebuffer,H,Se,n.COLOR_ATTACHMENT0+he,Ee,0),h(Se)&&M(Ee)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(he=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),Y(he,N),N.mipmaps&&N.mipmaps.length>0)for(let de=0;de<N.mipmaps.length;de++)oe(J.__webglFramebuffer[de],H,N,n.COLOR_ATTACHMENT0,he,de);else oe(J.__webglFramebuffer,H,N,n.COLOR_ATTACHMENT0,he,0);h(N)&&M(he),t.unbindTexture()}H.depthBuffer&&fe(H)}function le(H){let N=H.textures;for(let J=0,te=N.length;J<te;J++){let ce=N[J];if(h(ce)){let Me=C(H),Ae=i.get(ce).__webglTexture;t.bindTexture(Me,Ae),M(Me),t.unbindTexture()}}}let Re=[],Ie=[];function ye(H){if(H.samples>0){if(De(H)===!1){let N=H.textures,J=H.width,te=H.height,ce=n.COLOR_BUFFER_BIT,Me=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(H),he=N.length>1;if(he)for(let Se=0;Se<N.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let de=H.texture.mipmaps;de&&de.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Se=0;Se<N.length;Se++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Pe=i.get(N[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pe,0)}n.blitFramebuffer(0,0,J,te,0,0,J,te,ce,n.NEAREST),c===!0&&(Re.length=0,Ie.length=0,Re.push(n.COLOR_ATTACHMENT0+Se),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Re.push(Me),Ie.push(Me),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Se=0;Se<N.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[Se]);let Pe=i.get(N[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let N=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function je(H){return Math.min(s.maxSamples,H.samples)}function De(H){let N=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function q(H){let N=a.render.frame;f.get(H)!==N&&(f.set(H,N),H.update())}function ze(H,N){let J=H.colorSpace,te=H.format,ce=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||J!==Wr&&J!==Yn&&(mt.getTransfer(J)===Ct?(te!==tn||ce!==zn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",J)),N}function Be(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=S,this.getTextureUnits=m,this.setTextureUnits=g,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=ge,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $x(n,e){function t(i,s=Yn){let r,a=mt.getTransfer(s);if(i===zn)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===zc)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===zo)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===_t)return n.HALF_FLOAT;if(i===Gc)return n.ALPHA;if(i===Wc)return n.RGB;if(i===tn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===is)return n.DEPTH_STENCIL;if(i===aa)return n.RED;if(i===Go)return n.RED_INTEGER;if(i===_i)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===qo)return n.RGBA_INTEGER;if(i===oa||i===la||i===ca||i===ha)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===$o||i===Yo||i===Zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jo||i===Ko||i===jo||i===Qo||i===el||i===ua||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jo||i===Ko)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===el)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ua)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ul)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===xl||i===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===_l||i===fa||i===Ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new St({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vh=class extends gi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,w=null,P=typeof XRWebGLBinding<"u",y=new xh,h={},M=t.getContextAttributes(),C=null,E=null,A=[],R=[],D=new Je,_=null,v=null,T=new fn;T.viewport=new vt;let b=new fn;b.viewport=new vt;let x=[T,b],S=new Fo,m=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=A[z];return X===void 0&&(X=new cr,A[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=A[z];return X===void 0&&(X=new cr,A[z]=X),X.getGripSpace()},this.getHand=function(z){let X=A[z];return X===void 0&&(X=new cr,A[z]=X),X.getHandSpace()};function I(z){let X=R.indexOf(z.inputSource);if(X===-1)return;let ee=A[X];ee!==void 0&&(ee.update(z.inputSource,z.frame,l||a),ee.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let z=0;z<A.length;z++){let X=R[z];X!==null&&(R[z]=null,A[z].disconnect(X))}m=null,g=null,y.reset();for(let z in h)delete h[z];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,E=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(D.width,D.height,!1),v!==null){let z=v.camera;z.fov=v.fov,z.zoom=v.zoom,z.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&P&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(D),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,xe=null,oe=null;M.depth&&(oe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=M.stencil?is:mi,xe=M.stencil?vr:Hn);let ve={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ve),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Et(u.textureWidth,u.textureHeight,{format:tn,type:zn,depthTexture:new vi(u.textureWidth,u.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Et(p.framebufferWidth,p.framebufferHeight,{format:tn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(z){for(let X=0;X<z.removed.length;X++){let ee=z.removed[X],xe=R.indexOf(ee);xe>=0&&(R[xe]=null,A[xe].disconnect(ee))}for(let X=0;X<z.added.length;X++){let ee=z.added[X],xe=R.indexOf(ee);if(xe===-1){for(let ve=0;ve<A.length;ve++)if(ve>=R.length){R.push(ee),xe=ve;break}else if(R[ve]===null){R[ve]=ee,xe=ve;break}if(xe===-1)break}let oe=A[xe];oe&&oe.connect(ee)}}let F=new Q,k=new Q;function B(z,X,ee){F.setFromMatrixPosition(X.matrixWorld),k.setFromMatrixPosition(ee.matrixWorld);let xe=F.distanceTo(k),oe=X.projectionMatrix.elements,ve=ee.projectionMatrix.elements,K=oe[14]/(oe[10]-1),fe=oe[14]/(oe[10]+1),ge=(oe[9]+1)/oe[5],_e=(oe[9]-1)/oe[5],le=(oe[8]-1)/oe[0],Re=(ve[8]+1)/ve[0],Ie=K*le,ye=K*Re,je=xe/(-le+Re),De=je*-le;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(De),z.translateZ(je),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),oe[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let q=K+je,ze=fe+je,Be=Ie-De,H=ye+(xe-De),N=ge*fe/ze*q,J=_e*fe/ze*q;z.projectionMatrix.makePerspective(Be,H,N,J,q,ze),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,ee=z.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(ee=y.depthFar)),S.near=b.near=T.near=X,S.far=b.far=T.far=ee,(m!==S.near||g!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),m=S.near,g=S.far),S.layers.mask=z.layers.mask|6,T.layers.mask=S.layers.mask&-5,b.layers.mask=S.layers.mask&-3;let xe=z.parent,oe=S.cameras;W(S,xe);for(let ve=0;ve<oe.length;ve++)W(oe[ve],xe);oe.length===2?B(S,T,b):S.projectionMatrix.copy(T.projectionMatrix),v===null&&z.isPerspectiveCamera&&(v={camera:z,fov:z.fov,zoom:z.zoom}),G(z,S,xe)};function G(z,X,ee){ee===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(ee.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=or*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)},this.getCameraTexture=function(z){return h[z]};let V=null;function Y(z,X){if(f=X.getViewerPose(l||a),w=X,f!==null){let ee=f.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let xe=!1;ee.length!==S.cameras.length&&(S.cameras.length=0,xe=!0);for(let fe=0;fe<ee.length;fe++){let ge=ee[fe],_e=null;if(p!==null)_e=p.getViewport(ge);else{let Re=d.getViewSubImage(u,ge);_e=Re.viewport,fe===0&&(e.setRenderTargetTextures(E,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(E))}let le=x[fe];le===void 0&&(le=new fn,le.layers.enable(fe),le.viewport=new vt,x[fe]=le),le.matrix.fromArray(ge.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ge.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(_e.x,_e.y,_e.width,_e.height),fe===0&&(S.matrix.copy(le.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xe===!0&&S.cameras.push(le)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){d=i.getBinding();let fe=d.getDepthInformation(ee[0]);fe&&fe.isValid&&fe.texture&&y.init(fe,s.renderState)}if(oe&&oe.includes("camera-access")&&P){e.state.unbindTexture(),d=i.getBinding();for(let fe=0;fe<ee.length;fe++){let ge=ee[fe].camera;if(ge){let _e=h[ge];_e||(_e=new ta,h[ge]=_e);let le=d.getCameraImage(ge);_e.sourceTexture=le}}}}for(let ee=0;ee<A.length;ee++){let xe=R[ee],oe=A[ee];xe!==null&&oe!==void 0&&oe.update(xe,X,l||a)}V&&V(z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),w=null}let se=new Cf;se.setAnimationLoop(Y),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},Jx=new Vt,Nf=new tt;Nf.set(-1,0,0,0,1,0,0,0,1);function Kx(n,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function i(y,h){h.color.getRGB(y.fogColor.value,Zc(n)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,M,C,E){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),d(y,h)):h.isMeshPhongMaterial?(r(y,h),f(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&p(y,h,E)):h.isMeshMatcapMaterial?(r(y,h),w(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),P(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,M,C):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===En&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===En&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let M=e.get(h),C=M.envMap,E=M.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Nf),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,M,C){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*M,y.scale.value=C*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function f(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function d(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function p(y,h,M){y.ior.value=h.ior,h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===En&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=M.texture,y.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function w(y,h){h.matcap&&(y.matcap.value=h.matcap)}function P(y,h){let M=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(M.matrixWorld),y.nearDistance.value=M.shadow.camera.near,y.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jx(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,A){let R=A.program;i.uniformBlockBinding(E,R)}function l(E,A){let R=s[E.id];R===void 0&&(y(E),R=f(E),s[E.id]=R,E.addEventListener("dispose",M));let D=A.program;i.updateUBOMapping(E,D);let _=e.render.frame;r[E.id]!==_&&(u(E),r[E.id]=_)}function f(E){let A=d();E.__bindingPointIndex=A;let R=n.createBuffer(),D=E.__size,_=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,D,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,R),R}function d(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return Qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){let A=s[E.id],R=E.uniforms,D=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,v=R.length;_<v;_++){let T=R[_];if(Array.isArray(T))for(let b=0,x=T.length;b<x;b++)p(T[b],_,b,D);else p(T,_,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,A,R,D){if(P(E,A,R,D)===!0){let _=E.__offset,v=E.value;if(Array.isArray(v)){let T=0;for(let b=0;b<v.length;b++){let x=v[b],S=h(x);w(x,E.__data,T),typeof x!="number"&&typeof x!="boolean"&&!x.isMatrix3&&!ArrayBuffer.isView(x)&&(T+=S.storage/Float32Array.BYTES_PER_ELEMENT)}}else w(v,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,E.__data)}}function w(E,A,R){typeof E=="number"||typeof E=="boolean"?A[0]=E:E.isMatrix3?(A[0]=E.elements[0],A[1]=E.elements[1],A[2]=E.elements[2],A[3]=0,A[4]=E.elements[3],A[5]=E.elements[4],A[6]=E.elements[5],A[7]=0,A[8]=E.elements[6],A[9]=E.elements[7],A[10]=E.elements[8],A[11]=0):ArrayBuffer.isView(E)?A.set(new E.constructor(E.buffer,E.byteOffset,A.length)):E.toArray(A,R)}function P(E,A,R,D){let _=E.value,v=A+"_"+R;if(D[v]===void 0)return typeof _=="number"||typeof _=="boolean"?D[v]=_:ArrayBuffer.isView(_)?D[v]=_.slice():D[v]=_.clone(),!0;{let T=D[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return D[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function y(E){let A=E.uniforms,R=0,D=16;for(let v=0,T=A.length;v<T;v++){let b=Array.isArray(A[v])?A[v]:[A[v]];for(let x=0,S=b.length;x<S;x++){let m=b[x],g=Array.isArray(m.value)?m.value:[m.value];for(let I=0,L=g.length;I<L;I++){let U=g[I],F=h(U),k=R%D,B=k%F.boundary,W=k+B;R+=B,W!==0&&D-W<F.storage&&(R+=D-W),m.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=R,R+=F.storage}}}let _=R%D;return _>0&&(R+=D-_),E.__size=R,E.__cache={},this}function h(E){let A={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(A.boundary=4,A.storage=4):E.isVector2?(A.boundary=8,A.storage=8):E.isVector3||E.isColor?(A.boundary=16,A.storage=12):E.isVector4?(A.boundary=16,A.storage=16):E.isMatrix3?(A.boundary=48,A.storage=48):E.isMatrix4?(A.boundary=64,A.storage=64):E.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(A.boundary=16,A.storage=E.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",E),A}function M(E){let A=E.target;A.removeEventListener("dispose",M);let R=a.indexOf(A.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function C(){for(let E in s)n.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function ev(){return Mi===null&&(Mi=new $n(Qx,16,16,_i,_t),Mi.name="DFG_LUT",Mi.minFilter=xt,Mi.magFilter=xt,Mi.wrapS=pi,Mi.wrapT=pi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var ss=class{constructor(e={}){let{canvas:t=Qu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zn}=e;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=a;let P=p,y=new Set([qo,Wo,Go]),h=new Set([zn,Hn,xr,vr,Ho,Vo]),M=new Uint32Array(4),C=new Int32Array(4),E=new Q,A=null,R=null,D=[],_=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,b=!1,x=null,S=null,m=null,g=null;this._outputColorSpace=Un;let I=0,L=0,U=null,F=-1,k=null,B=new vt,W=new vt,G=null,V=new ct(0),Y=0,se=t.width,z=t.height,X=1,ee=null,xe=null,oe=new vt(0,0,se,z),ve=new vt(0,0,se,z),K=!1,fe=new Qr,ge=!1,_e=!1,le=new Vt,Re=new Q,Ie=new vt,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function De(){return U===null?X:1}let q=i;function ze(O,Z){return t.getContext(O,Z)}let Be,H,N,J,te,ce,Me,Ae,he,de,Se,Pe,Ee,be,He,We,Ze,$,we,ue,j,me,re;try{let O={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Kt,!1),q===null){let Z="webgl2";if(q=ze(Z,O),q===null)throw ze(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(O){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Kt,!1),Qe("WebGLRenderer: "+O.message),O}function Te(){Be=new o1(q),Be.init(),j=new $x(q,Be),H=new Kg(q,Be,e,j),N=new qx(q,Be),H.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),S=q.createFramebuffer(),m=q.createFramebuffer(),g=q.createFramebuffer(),J=new h1(q),te=new Px,ce=new Xx(q,Be,N,te,H,j,J),Me=new a1(T),Ae=new f0(q),me=new Zg(q,Ae),he=new l1(q,Ae,J,me),de=new f1(q,he,Ae,me,J),$=new u1(q,H,ce),He=new jg(te),Se=new Ix(T,Me,Be,H,me,He),Pe=new Kx(T,te),Ee=new Dx,be=new Bx(Be),Ze=new Yg(T,Me,N,de,w,c),We=new Wx(T,de,H),re=new jx(q,J,H,N),we=new Jg(q,Be,J),ue=new c1(q,Be,J),J.programs=Se.programs,T.capabilities=H,T.extensions=Be,T.properties=te,T.renderLists=Ee,T.shadowMap=We,T.state=N,T.info=J}P!==zn&&(v=new p1(P,t.width,t.height,o,s,r));let Oe=new vh(T,q);this.xr=Oe,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let O=Be.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=Be.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(O){O!==void 0&&(X=O,this.setSize(se,z,!1))},this.getSize=function(O){return O.set(se,z)},this.setSize=function(O,Z,ae=!0){if(Oe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}se=O,z=Z,t.width=Math.floor(O*X),t.height=Math.floor(Z*X),ae===!0&&(t.style.width=O+"px",t.style.height=Z+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,O,Z)},this.getDrawingBufferSize=function(O){return O.set(se*X,z*X).floor()},this.setDrawingBufferSize=function(O,Z,ae){se=O,z=Z,X=ae,t.width=Math.floor(O*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,O,Z)},this.setEffects=function(O){if(P===zn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(O){for(let Z=0;Z<O.length;Z++)if(O[Z].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(O||[])},this.getCurrentViewport=function(O){return O.copy(B)},this.getViewport=function(O){return O.copy(oe)},this.setViewport=function(O,Z,ae,ne){O.isVector4?oe.set(O.x,O.y,O.z,O.w):oe.set(O,Z,ae,ne),N.viewport(B.copy(oe).multiplyScalar(X).round())},this.getScissor=function(O){return O.copy(ve)},this.setScissor=function(O,Z,ae,ne){O.isVector4?ve.set(O.x,O.y,O.z,O.w):ve.set(O,Z,ae,ne),N.scissor(W.copy(ve).multiplyScalar(X).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(O){N.setScissorTest(K=O)},this.setOpaqueSort=function(O){ee=O},this.setTransparentSort=function(O){xe=O},this.getClearColor=function(O){return O.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(O=!0,Z=!0,ae=!0){let ne=0;if(O){let ie=!1;if(U!==null){let Fe=U.texture.format;ie=y.has(Fe)}if(ie){let Fe=U.texture.type,Ve=h.has(Fe),Le=Ze.getClearColor(),qe=Ze.getClearAlpha(),$e=Le.r,Ue=Le.g,Ye=Le.b;Ve?(M[0]=$e,M[1]=Ue,M[2]=Ye,M[3]=qe,q.clearBufferuiv(q.COLOR,0,M)):(C[0]=$e,C[1]=Ue,C[2]=Ye,C[3]=qe,q.clearBufferiv(q.COLOR,0,C))}else ne|=q.COLOR_BUFFER_BIT}Z&&(ne|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&q.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(O){O.setRenderer(this),x=O},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Kt,!1),Ze.dispose(),Ee.dispose(),be.dispose(),te.dispose(),Me.dispose(),de.dispose(),me.dispose(),re.dispose(),Se.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Dn),Oe.removeEventListener("sessionend",ti),Ce.stop()};function ot(O){O.preventDefault(),Xc("WebGLRenderer: Context Lost."),b=!0}function lt(){Xc("WebGLRenderer: Context Restored."),b=!1;let O=J.autoReset,Z=We.enabled,ae=We.autoUpdate,ne=We.needsUpdate,ie=We.type;Te(),J.autoReset=O,We.enabled=Z,We.autoUpdate=ae,We.needsUpdate=ne,We.type=ie}function Kt(O){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function kt(O){let Z=O.target;Z.removeEventListener("dispose",kt),Mn(Z)}function Mn(O){hn(O),te.remove(O)}function hn(O){let Z=te.get(O).programs;Z!==void 0&&(Z.forEach(function(ae){Se.releaseProgram(ae)}),O.isShaderMaterial&&Se.releaseShaderCache(O))}this.renderBufferDirect=function(O,Z,ae,ne,ie,Fe){Z===null&&(Z=ye);let Ve=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Le=rn(O,Z,ae,ne,ie);N.setMaterial(ne,Ve);let qe=ae.index,$e=1;if(ne.wireframe===!0){if(qe=he.getWireframeAttribute(ae),qe===void 0)return;$e=2}let Ue=ae.drawRange,Ye=ae.attributes.position,Xe=Ue.start*$e,pt=(Ue.start+Ue.count)*$e;Fe!==null&&(Xe=Math.max(Xe,Fe.start*$e),pt=Math.min(pt,(Fe.start+Fe.count)*$e)),qe!==null?(Xe=Math.max(Xe,0),pt=Math.min(pt,qe.count)):Ye!=null&&(Xe=Math.max(Xe,0),pt=Math.min(pt,Ye.count));let Ht=pt-Xe;if(Ht<0||Ht===1/0)return;me.setup(ie,ne,Le,ae,qe);let Ft,It=we;if(qe!==null&&(Ft=Ae.get(qe),It=ue,It.setIndex(Ft)),ie.isMesh)ne.wireframe===!0?(N.setLineWidth(ne.wireframeLinewidth*De()),It.setMode(q.LINES)):It.setMode(q.TRIANGLES);else if(ie.isLine){let en=ne.linewidth;en===void 0&&(en=1),N.setLineWidth(en*De()),ie.isLineSegments?It.setMode(q.LINES):ie.isLineLoop?It.setMode(q.LINE_LOOP):It.setMode(q.LINE_STRIP)}else ie.isPoints?It.setMode(q.POINTS):ie.isSprite&&It.setMode(q.TRIANGLES);if(ie.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))It.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let en=ie._multiDrawStarts,Ge=ie._multiDrawCounts,bn=ie._multiDrawCount,yt=qe?Ae.get(qe).bytesPerElement:1,Gn=te.get(ne).currentProgram.getUniforms();for(let fi=0;fi<bn;fi++)Gn.setValue(q,"_gl_DrawID",fi),It.render(en[fi]/yt,Ge[fi])}else if(ie.isInstancedMesh)It.renderInstances(Xe,Ht,ie.count);else if(ae.isInstancedBufferGeometry){let en=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ge=Math.min(ae.instanceCount,en);It.renderInstances(Xe,Ht,Ge)}else It.render(Xe,Ht)};function un(O,Z,ae,ne){x!==null&&O.isNodeMaterial&&x.setObject(ne,O),ge===!0&&He.setState(O,ae,!1),O.transparent===!0&&O.side===ln&&O.forceSinglePass===!1?(O.side=En,O.needsUpdate=!0,Lt(O,Z,ne),O.side=es,O.needsUpdate=!0,Lt(O,Z,ne),O.side=ln):Lt(O,Z,ne)}this.compile=function(O,Z,ae=null){ae===null&&(ae=O),x!==null&&x.renderStart(O,Z,ae),R=be.get(ae),R.init(Z),_.push(R),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),O!==ae&&O.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Z.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),R.setupLights(),x!==null&&x.updateLights(R.state.lightsArray),_e=this.localClippingEnabled,ge=He.init(this.clippingPlanes,_e),ge===!0&&He.setGlobalState(this.clippingPlanes,Z),x!==null&&We.render(R.state.shadowsArray,ae,Z);let ne=new Set;return O.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let Ve=0;Ve<Fe.length;Ve++){let Le=Fe[Ve];un(Le,ae,Z,ie),ne.add(Le)}else un(Fe,ae,Z,ie),ne.add(Fe)}),R=_.pop(),x!==null&&x.renderEnd(),ne},this.compileAsync=function(O,Z,ae=null){let ne=this.compile(O,Z,ae);return new Promise(ie=>{function Fe(){if(ne.forEach(function(Ve){let qe=te.get(Ve).currentProgram;(qe===void 0||qe.isReady())&&ne.delete(Ve)}),ne.size===0){ie(O);return}setTimeout(Fe,10)}Be.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let jt=null;function Ln(O){jt&&jt(O)}function Dn(){Ce.stop()}function ti(){Ce.start()}let Ce=new Cf;Ce.setAnimationLoop(Ln),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(O){jt=O,Oe.setAnimationLoop(O),O===null?Ce.stop():Ce.start()},Oe.addEventListener("sessionstart",Dn),Oe.addEventListener("sessionend",ti),this.render=function(O,Z){if(Z!==void 0&&Z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;x!==null&&x.renderStart(O,Z);let ae=Oe.enabled===!0&&Oe.isPresenting===!0,ne=v!==null&&(U===null||ae)&&v.begin(T,U);if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera(Z),Z=Oe.getCamera()),O.isScene===!0&&O.onBeforeRender(T,O,Z,U),R=be.get(O,_.length),R.init(Z),R.state.textureUnits=ce.getTextureUnits(),_.push(R),le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),fe.setFromProjectionMatrix(le,ai,Z.reversedDepth),_e=this.localClippingEnabled,ge=He.init(this.clippingPlanes,_e),A=Ee.get(O,D.length),A.init(),D.push(A),Oe.enabled===!0&&Oe.isPresenting===!0){let Ve=T.xr.getDepthSensingMesh();Ve!==null&&ke(Ve,Z,-1/0,T.sortObjects)}ke(O,Z,0,T.sortObjects),A.finish(),x!==null&&x.updateLights(R.state.lightsArray),T.sortObjects===!0&&A.sort(ee,xe),je=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,je&&Ze.addToRenderList(A,O),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ge===!0&&He.beginShadows();let ie=R.state.shadowsArray;if(We.render(ie,O,Z),ge===!0&&He.endShadows(),(ne&&v.hasRenderPass())===!1){let Ve=A.opaque,Le=A.transmissive;if(R.setupLights(),Z.isArrayCamera){let qe=Z.cameras;if(Le.length>0)for(let $e=0,Ue=qe.length;$e<Ue;$e++){let Ye=qe[$e];nt(Ve,Le,O,Ye)}je&&Ze.render(O);for(let $e=0,Ue=qe.length;$e<Ue;$e++){let Ye=qe[$e];et(A,O,Ye,Ye.viewport)}}else Le.length>0&&nt(Ve,Le,O,Z),je&&Ze.render(O),et(A,O,Z)}U!==null&&L===0&&(ce.updateMultisampleRenderTarget(U),ce.updateRenderTargetMipmap(U)),ne&&v.end(T),O.isScene===!0&&O.onAfterRender(T,O,Z),me.resetDefaultState(),F=-1,k=null,_.pop(),_.length>0?(R=_[_.length-1],ce.setTextureUnits(R.state.textureUnits),ge===!0&&He.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,D.pop(),D.length>0?A=D[D.length-1]:A=null,x!==null&&x.renderEnd()};function ke(O,Z,ae,ne){if(O.visible===!1)return;if(O.layers.test(Z.layers)){if(O.isGroup)ae=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(Z);else if(O.isLightProbeGrid)R.pushLightProbeGrid(O);else if(O.isLight)R.pushLight(O),O.castShadow&&R.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||O.intersectsFrustum(fe)){ne&&Ie.setFromMatrixPosition(O.matrixWorld).applyMatrix4(le);let Ve=de.update(O),Le=O.material;Le.visible&&A.push(O,Ve,Le,ae,Ie.z,null,Z)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||O.intersectsFrustum(fe))){let Ve=de.update(O),Le=O.material;if(ne&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Ie.copy(O.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Ie.copy(Ve.boundingSphere.center)),Ie.applyMatrix4(O.matrixWorld).applyMatrix4(le)),Array.isArray(Le)){let qe=Ve.groups;for(let $e=0,Ue=qe.length;$e<Ue;$e++){let Ye=qe[$e],Xe=Le[Ye.materialIndex];Xe&&Xe.visible&&A.push(O,Ve,Xe,ae,Ie.z,Ye,Z)}}else Le.visible&&A.push(O,Ve,Le,ae,Ie.z,null,Z)}}let Fe=O.children;for(let Ve=0,Le=Fe.length;Ve<Le;Ve++)ke(Fe[Ve],Z,ae,ne)}function et(O,Z,ae,ne){let{opaque:ie,transmissive:Fe,transparent:Ve}=O;R.setupLightsView(ae),ge===!0&&He.setGlobalState(T.clippingPlanes,ae),ne&&N.viewport(B.copy(ne)),ie.length>0&&rt(ie,Z,ae),Fe.length>0&&rt(Fe,Z,ae),Ve.length>0&&rt(Ve,Z,ae),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function nt(O,Z,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ne.id]===void 0){let Xe=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ne.id]=new Et(1,1,{generateMipmaps:!0,type:Xe?_t:zn,minFilter:cn,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Fe=R.state.transmissionRenderTarget[ne.id],Ve=ne.viewport||B;Fe.setSize(Ve.z*T.transmissionResolutionScale,Ve.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),qe=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(V),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),je&&Ze.render(ae);let Ue=T.toneMapping;T.toneMapping=Bn;let Ye=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),R.setupLightsView(ne),ge===!0&&He.setGlobalState(T.clippingPlanes,ne),rt(O,ae,ne),ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let pt=0,Ht=Z.length;pt<Ht;pt++){let Ft=Z[pt],{object:It,geometry:en,material:Ge,group:bn}=Ft;if(Ge.side===ln&&It.layers.test(ne.layers)){let yt=Ge.side;Ge.side=En,Ge.needsUpdate=!0,dt(It,ae,ne,en,Ge,bn),Ge.side=yt,Ge.needsUpdate=!0,Xe=!0}}Xe===!0&&(ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Le,qe,$e),T.setClearColor(V,Y),Ye!==void 0&&(ne.viewport=Ye),T.toneMapping=Ue}function rt(O,Z,ae){let ne=Z.isScene===!0?Z.overrideMaterial:null;for(let ie=0,Fe=O.length;ie<Fe;ie++){let Ve=O[ie],{object:Le,geometry:qe,group:$e}=Ve,Ue=Ve.material;Ue.allowOverride===!0&&ne!==null&&(Ue=ne),Le.layers.test(ae.layers)&&dt(Le,Z,ae,qe,Ue,$e)}}function dt(O,Z,ae,ne,ie,Fe){x!==null&&ie.isNodeMaterial&&x.setObject(O,ie),O.onBeforeRender(T,Z,ae,ne,ie,Fe),O.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ie.onBeforeRender(T,Z,ae,ne,O,Fe),ie.transparent===!0&&ie.side===ln&&ie.forceSinglePass===!1?(ie.side=En,ie.needsUpdate=!0,T.renderBufferDirect(ae,Z,ne,ie,O,Fe),ie.side=es,ie.needsUpdate=!0,T.renderBufferDirect(ae,Z,ne,ie,O,Fe),ie.side=ln):T.renderBufferDirect(ae,Z,ne,ie,O,Fe),O.onAfterRender(T,Z,ae,ne,ie,Fe)}function Lt(O,Z,ae){Z.isScene!==!0&&(Z=ye);let ne=te.get(O),ie=R.state.lights,Fe=R.state.shadowsArray,Ve=ie.state.version,Le=Se.getParameters(O,ie.state,Fe,Z,ae,R.state.lightProbeGridArray),qe=Se.getProgramCacheKey(Le),$e=ne.programs;ne.environment=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?Z.environment:null,ne.fog=Z.fog;let Ue=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap;ne.envMap=Me.get(O.envMap||ne.environment,Ue),ne.envMapRotation=ne.environment!==null&&O.envMap===null?Z.environmentRotation:O.envMapRotation,$e===void 0&&(O.addEventListener("dispose",kt),$e=new Map,ne.programs=$e);let Ye=$e.get(qe);if(Ye!==void 0){if(ne.currentProgram===Ye&&ne.lightsStateVersion===Ve)return $t(O,Le),Ye}else Le.uniforms=Se.getUniforms(O),x!==null&&O.isNodeMaterial&&x.build(O,ae,Le),O.onBeforeCompile(Le,T),Ye=Se.acquireProgram(Le,qe),$e.set(qe,Ye),ne.uniforms=Le.uniforms;let Xe=ne.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Xe.clippingPlanes=He.uniform),$t(O,Le),ne.needsLights=Kl(O),ne.lightsStateVersion=Ve,ne.needsLights&&(Xe.ambientLightColor.value=ie.state.ambient,Xe.lightProbe.value=ie.state.probe,Xe.sunLights.value=ie.state.sun,Xe.sunLightShadows.value=ie.state.sunShadow,Xe.directionalLights.value=ie.state.directional,Xe.directionalLightShadows.value=ie.state.directionalShadow,Xe.spotLights.value=ie.state.spot,Xe.spotLightShadows.value=ie.state.spotShadow,Xe.rectAreaLights.value=ie.state.rectArea,Xe.ltc_1.value=ie.state.rectAreaLTC1,Xe.ltc_2.value=ie.state.rectAreaLTC2,Xe.pointLights.value=ie.state.point,Xe.pointLightShadows.value=ie.state.pointShadow,Xe.hemisphereLights.value=ie.state.hemi,Xe.sunShadowMatrix.value=ie.state.sunShadowMatrix,Xe.sunShadowCascade.value=ie.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ie.state.spotLightMatrix,Xe.spotLightMap.value=ie.state.spotLightMap,Xe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=R.state.lightProbeGridArray.length>0,ne.currentProgram=Ye,ne.uniformsList=null,Ye}function gt(O){if(O.uniformsList===null){let Z=O.currentProgram.getUniforms();O.uniformsList=br.seqWithValue(Z.seq,O.uniforms)}return O.uniformsList}function $t(O,Z){let ae=te.get(O);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function Qt(O,Z){if(O.length===0)return null;if(O.length===1)return O[0].texture!==null?O[0]:null;E.setFromMatrixPosition(Z.matrixWorld);for(let ae=0,ne=O.length;ae<ne;ae++){let ie=O[ae];if(ie.texture!==null&&ie.boundingBox.containsPoint(E))return ie}return null}function rn(O,Z,ae,ne,ie){Z.isScene!==!0&&(Z=ye),ce.resetTextureUnits();let Fe=Z.fog,Ve=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Z.environment:null,Le=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:mt.workingColorSpace,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,$e=Me.get(ne.envMap||Ve,qe),Ue=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ye=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Xe=!!ae.morphAttributes.position,pt=!!ae.morphAttributes.normal,Ht=!!ae.morphAttributes.color,Ft=Bn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ft=T.toneMapping);let It=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,en=It!==void 0?It.length:0,Ge=te.get(ne),bn=R.state.lights;if(ge===!0&&(_e===!0||O!==k)){let Nt=O===k&&ne.id===F;He.setState(ne,O,Nt)}let yt=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==bn.state.version||Ge.outputColorSpace!==Le||ie.isBatchedMesh&&Ge.batching===!1||!ie.isBatchedMesh&&Ge.batching===!0||ie.isBatchedMesh&&Ge.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ge.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ge.instancing===!1||!ie.isInstancedMesh&&Ge.instancing===!0||ie.isSkinnedMesh&&Ge.skinning===!1||!ie.isSkinnedMesh&&Ge.skinning===!0||ie.isInstancedMesh&&Ge.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ge.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ge.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ge.instancingMorph===!1&&ie.morphTexture!==null||Ge.envMap!==$e||ne.fog===!0&&Ge.fog!==Fe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==He.numPlanes||Ge.numIntersection!==He.numIntersection)||Ge.vertexAlphas!==Ue||Ge.vertexTangents!==Ye||Ge.morphTargets!==Xe||Ge.morphNormals!==pt||Ge.morphColors!==Ht||Ge.toneMapping!==Ft||Ge.morphTargetsCount!==en||!!Ge.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Ge.__version=ne.version);let Gn=Ge.currentProgram;yt===!0&&(Gn=Lt(ne,Z,ie),x&&ne.isNodeMaterial&&x.onUpdateProgram(ne,Gn,Ge));let fi=!1,Hi=!1,Vs=!1,Dt=Gn.getUniforms(),Xt=Ge.uniforms;if(N.useProgram(Gn.program)&&(fi=!0,Hi=!0,Vs=!0),ne.id!==F&&(F=ne.id,Hi=!0),Ge.needsLights){let Nt=Qt(R.state.lightProbeGridArray,ie);Ge.lightProbeGrid!==Nt&&(Ge.lightProbeGrid=Nt,Hi=!0)}if(fi||k!==O){N.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Dt.setValue(q,"projectionMatrix",O.projectionMatrix),Dt.setValue(q,"viewMatrix",O.matrixWorldInverse);let Gi=Dt.map.cameraPosition;Gi!==void 0&&Gi.setValue(q,Re.setFromMatrixPosition(O.matrixWorld)),H.logarithmicDepthBuffer&&Dt.setValue(q,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Dt.setValue(q,"isOrthographic",O.isOrthographicCamera===!0),k!==O&&(k=O,Hi=!0,Vs=!0)}if(Ge.needsLights&&(bn.state.sunShadowMap.length>0&&Dt.setValue(q,"sunShadowMap",bn.state.sunShadowMap,ce),bn.state.directionalShadowMap.length>0&&Dt.setValue(q,"directionalShadowMap",bn.state.directionalShadowMap,ce),bn.state.spotShadowMap.length>0&&Dt.setValue(q,"spotShadowMap",bn.state.spotShadowMap,ce),bn.state.pointShadowMap.length>0&&Dt.setValue(q,"pointShadowMap",bn.state.pointShadowMap,ce)),ie.isSkinnedMesh){Dt.setOptional(q,ie,"bindMatrix"),Dt.setOptional(q,ie,"bindMatrixInverse");let Nt=ie.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Dt.setValue(q,"boneTexture",Nt.boneTexture,ce))}ie.isBatchedMesh&&(Dt.setOptional(q,ie,"batchingTexture"),Dt.setValue(q,"batchingTexture",ie._matricesTexture,ce),Dt.setOptional(q,ie,"batchingIdTexture"),Dt.setValue(q,"batchingIdTexture",ie._indirectTexture,ce),Dt.setOptional(q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Dt.setValue(q,"batchingColorTexture",ie._colorsTexture,ce));let Vi=ae.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&$.update(ie,ae,Gn),(Hi||Ge.receiveShadow!==ie.receiveShadow)&&(Ge.receiveShadow=ie.receiveShadow,Dt.setValue(q,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Z.environment!==null&&(Xt.envMapIntensity.value=Z.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=ev()),Hi){if(Dt.setValue(q,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&Ti(Xt,Vs),Fe&&ne.fog===!0&&Pe.refreshFogUniforms(Xt,Fe),Pe.refreshMaterialUniforms(Xt,ne,X,z,R.state.transmissionRenderTarget[O.id]),Ge.needsLights&&Ge.lightProbeGrid){let Nt=Ge.lightProbeGrid;Xt.probesSH.value=Nt.texture,Xt.probesMin.value.copy(Nt.boundingBox.min),Xt.probesMax.value.copy(Nt.boundingBox.max),Xt.probesResolution.value.copy(Nt.resolution)}br.upload(q,gt(Ge),Xt,ce)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(br.upload(q,gt(Ge),Xt,ce),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Dt.setValue(q,"center",ie.center),Dt.setValue(q,"modelViewMatrix",ie.modelViewMatrix),Dt.setValue(q,"normalMatrix",ie.normalMatrix),Dt.setValue(q,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Nt=ne.uniformsGroups;for(let Gi=0,Gs=Nt.length;Gi<Gs;Gi++){let tu=Nt[Gi];re.update(tu,Gn),re.bind(tu,Gn)}}return Gn}function Ti(O,Z){O.ambientLightColor.needsUpdate=Z,O.lightProbe.needsUpdate=Z,O.sunLights.needsUpdate=Z,O.sunLightShadows.needsUpdate=Z,O.directionalLights.needsUpdate=Z,O.directionalLightShadows.needsUpdate=Z,O.pointLights.needsUpdate=Z,O.pointLightShadows.needsUpdate=Z,O.spotLights.needsUpdate=Z,O.spotLightShadows.needsUpdate=Z,O.rectAreaLights.needsUpdate=Z,O.hemisphereLights.needsUpdate=Z}function Kl(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(O,Z,ae){let ne=te.get(O);ne.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),te.get(O.texture).__webglTexture=Z,te.get(O.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,Z){let ae=te.get(O);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(O,Z=0,ae=0){U=O,I=Z,L=ae;let ne=null,ie=!1,Fe=!1;if(O){let Le=te.get(O);if(Le.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),B.copy(O.viewport),W.copy(O.scissor),G=O.scissorTest,N.viewport(B),N.scissor(W),N.setScissorTest(G),F=-1;return}else if(Le.__webglFramebuffer===void 0)ce.setupRenderTarget(O);else if(Le.__hasExternalTextures)ce.rebindTextures(O,te.get(O.texture).__webglTexture,te.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ue=O.depthTexture;if(Le.__boundDepthTexture!==Ue){if(Ue!==null&&te.has(Ue)&&(O.width!==Ue.image.width||O.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(O)}}let qe=O.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);let $e=te.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?ne=$e[Z][ae]:ne=$e[Z],ie=!0):O.samples>0&&ce.useMultisampledRTT(O)===!1?ne=te.get(O).__webglMultisampledFramebuffer:Array.isArray($e)?ne=$e[ae]:ne=$e,B.copy(O.viewport),W.copy(O.scissor),G=O.scissorTest}else B.copy(oe).multiplyScalar(X).floor(),W.copy(ve).multiplyScalar(X).floor(),G=K;if(ae!==0&&(ne=S),N.bindFramebuffer(q.FRAMEBUFFER,ne)&&N.drawBuffers(O,ne),N.viewport(B),N.scissor(W),N.setScissorTest(G),ie){let Le=te.get(O.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,ae)}else if(Fe){let Le=Z;for(let qe=0;qe<O.textures.length;qe++){let $e=te.get(O.textures[qe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+qe,$e.__webglTexture,ae,Le)}}else if(O!==null&&ae!==0){let Le=te.get(O.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,ae)}F=-1};function Ur(O){let Z=te.get(O);return(Z.__readFormat!==O.format||Z.__readType!==O.type)&&(Z.__readFormat=O.format,Z.__readType=O.type,Z.__formatReadable=H.textureFormatReadable(O.format),Z.__typeReadable=H.textureTypeReadable(O.type)),Z}this.readRenderTargetPixels=function(O,Z,ae,ne,ie,Fe,Ve,Le=0){if(!(O&&O.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=te.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe){N.bindFramebuffer(q.FRAMEBUFFER,qe);try{let $e=O.textures[Le],Ue=$e.format,Ye=$e.type;O.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let Xe=Ur($e);if(Xe.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=O.width-ne&&ae>=0&&ae<=O.height-ie&&q.readPixels(Z,ae,ne,ie,j.convert(Ue),j.convert(Ye),Fe)}finally{let $e=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer(q.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(O,Z,ae,ne,ie,Fe,Ve,Le=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=te.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ve!==void 0&&(qe=qe[Ve]),qe)if(Z>=0&&Z<=O.width-ne&&ae>=0&&ae<=O.height-ie){N.bindFramebuffer(q.FRAMEBUFFER,qe);let $e=O.textures[Le],Ue=$e.format,Ye=$e.type;O.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let Xe=Ur($e);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,pt),q.bufferData(q.PIXEL_PACK_BUFFER,Fe.byteLength,q.STREAM_READ),q.readPixels(Z,ae,ne,ie,j.convert(Ue),j.convert(Ye),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let Ht=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer(q.FRAMEBUFFER,Ht);let Ft=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await tf(q,Ft,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,pt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Fe),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(pt),q.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,Z=null,ae=0){let ne=Math.pow(2,-ae),ie=Math.floor(O.image.width*ne),Fe=Math.floor(O.image.height*ne),Ve=Z!==null?Z.x:0,Le=Z!==null?Z.y:0;ce.setTexture2D(O,0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Ve,Le,ie,Fe),N.unbindTexture()},this.copyTextureToTexture=function(O,Z,ae=null,ne=null,ie=0,Fe=0){let Ve,Le,qe,$e,Ue,Ye,Xe,pt,Ht,Ft=O.isCompressedTexture?O.mipmaps[Fe]:O.image;if(ae!==null)Ve=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,Ue=ae.min.y,Ye=ae.isBox3?ae.min.z:0;else{let Xt=Math.pow(2,-ie);Ve=Math.floor(Ft.width*Xt),Le=Math.floor(Ft.height*Xt),O.isDataArrayTexture?qe=Ft.depth:O.isData3DTexture?qe=Math.floor(Ft.depth*Xt):qe=1,$e=0,Ue=0,Ye=0}ne!==null?(Xe=ne.x,pt=ne.y,Ht=ne.z):(Xe=0,pt=0,Ht=0);let It=j.convert(Z.format),en=j.convert(Z.type),Ge;Z.isData3DTexture?(ce.setTexture3D(Z,0),Ge=q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ce.setTexture2DArray(Z,0),Ge=q.TEXTURE_2D_ARRAY):(ce.setTexture2D(Z,0),Ge=q.TEXTURE_2D),N.activeTexture(q.TEXTURE0),N.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment);let bn=N.getParameter(q.UNPACK_ROW_LENGTH),yt=N.getParameter(q.UNPACK_IMAGE_HEIGHT),Gn=N.getParameter(q.UNPACK_SKIP_PIXELS),fi=N.getParameter(q.UNPACK_SKIP_ROWS),Hi=N.getParameter(q.UNPACK_SKIP_IMAGES);N.pixelStorei(q.UNPACK_ROW_LENGTH,Ft.width),N.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ft.height),N.pixelStorei(q.UNPACK_SKIP_PIXELS,$e),N.pixelStorei(q.UNPACK_SKIP_ROWS,Ue),N.pixelStorei(q.UNPACK_SKIP_IMAGES,Ye);let Vs=O.isDataArrayTexture||O.isData3DTexture,Dt=Z.isDataArrayTexture||Z.isData3DTexture;if(O.isDepthTexture){let Xt=te.get(O),Vi=te.get(Z),Nt=te.get(Xt.__renderTarget),Gi=te.get(Vi.__renderTarget);N.bindFramebuffer(q.READ_FRAMEBUFFER,Nt.__webglFramebuffer),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,Gi.__webglFramebuffer);for(let Gs=0;Gs<qe;Gs++)Vs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(O).__webglTexture,ie,Ye+Gs),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(Z).__webglTexture,Fe,Ht+Gs)),q.blitFramebuffer($e,Ue,Ve,Le,Xe,pt,Ve,Le,q.DEPTH_BUFFER_BIT,q.NEAREST);N.bindFramebuffer(q.READ_FRAMEBUFFER,null),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||O.isRenderTargetTexture||te.has(O)){let Xt=te.get(O),Vi=te.get(Z);N.bindFramebuffer(q.READ_FRAMEBUFFER,m),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,g);for(let Nt=0;Nt<qe;Nt++)Vs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Xt.__webglTexture,ie,Ye+Nt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Xt.__webglTexture,ie),Dt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Vi.__webglTexture,Fe,Ht+Nt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Vi.__webglTexture,Fe),ie!==0?q.blitFramebuffer($e,Ue,Ve,Le,Xe,pt,Ve,Le,q.COLOR_BUFFER_BIT,q.NEAREST):Dt?q.copyTexSubImage3D(Ge,Fe,Xe,pt,Ht+Nt,$e,Ue,Ve,Le):q.copyTexSubImage2D(Ge,Fe,Xe,pt,$e,Ue,Ve,Le);N.bindFramebuffer(q.READ_FRAMEBUFFER,null),N.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Dt?O.isDataTexture||O.isData3DTexture?q.texSubImage3D(Ge,Fe,Xe,pt,Ht,Ve,Le,qe,It,en,Ft.data):Z.isCompressedArrayTexture?q.compressedTexSubImage3D(Ge,Fe,Xe,pt,Ht,Ve,Le,qe,It,Ft.data):q.texSubImage3D(Ge,Fe,Xe,pt,Ht,Ve,Le,qe,It,en,Ft):O.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Fe,Xe,pt,Ve,Le,It,en,Ft.data):O.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Fe,Xe,pt,Ft.width,Ft.height,It,Ft.data):q.texSubImage2D(q.TEXTURE_2D,Fe,Xe,pt,Ve,Le,It,en,Ft);N.pixelStorei(q.UNPACK_ROW_LENGTH,bn),N.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt),N.pixelStorei(q.UNPACK_SKIP_PIXELS,Gn),N.pixelStorei(q.UNPACK_SKIP_ROWS,fi),N.pixelStorei(q.UNPACK_SKIP_IMAGES,Hi),Fe===0&&Z.generateMipmaps&&q.generateMipmap(Ge),N.unbindTexture()},this.initRenderTarget=function(O){te.get(O).__webglFramebuffer===void 0&&ce.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?ce.setTextureCube(O,0):O.isData3DTexture?ce.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?ce.setTexture2DArray(O,0):ce.setTexture2D(O,0),N.unbindTexture()},this.resetState=function(){I=0,L=0,U=null,N.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Er=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var Uf=21;function yh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<Uf){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(Uf=a*1.2,e(t=0),o=.25,r=0))}}var kf=[1,.8,.62,.5];function _h(n,{reduced:e=!1,dense:t=!1},i){let s=new ss({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,w()},r.sure=!1;let u=i(s,r),p=yh(kf.length,h=>{r.scale=kf[h],w()});function w(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function P(h){if(c)return;requestAnimationFrame(P);let M=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let C=Math.min(M,.09);e||(r.clock+=C);let E=1-Math.exp(-(t?4.2:3)*C),A=1-Math.exp(-3.2*C);for(let R in r.area)r.area[R]+=(r.aim[R]-r.area[R])*(e?1:E);r.sx+=(r.mx-r.sx)*A,r.sy+=(r.my-r.sy)*A,u.render(C,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&!r.hold&&p(M)}let y=new ResizeObserver(w);return y.observe(n),{start(){w(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(P)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,M,C,E,A){Object.assign(r.aim,{x:h,y:M,w:C,h:E}),(A||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,M,C){r.mx=h,r.my=M,r.near=C,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,y.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var bh=3.7,Of=.235,xa={liquid:[0,0],mercury:[0,1],night:[1,0]},tv={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4},Mh=[{from:[0,.74,4.5],tilt:.02,zoom:2.15,wide:1.9,poles:[[0,-.15,1.75,1]],tall:.8,hill:.3,splay:.16,mirror:0,sharp:4.1},{from:[0,2.3,4.3],tilt:.36,zoom:2.2,wide:2,edge:.165,rings:[[-.98,.12,.9,1],[.44,-.34,.58,-1],[1.46,.26,.5,1]],tall:.52,hill:.2,mirror:0,mist:[4.95,1.25],sharp:4.7},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6},{from:[0,.7,4.6],drops:1,sharp:4.5},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65}].map(n=>({...tv,...n})),nv="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Tr="precision highp float; precision highp int; in vec2 uv0;",Cl=`
  const float HALF=${bh.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,iv=`${Tr} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,sv=`${Tr} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${Cl}
  void main(){ vec2 p=(uv0*2.-1.)*HALF, f=vec2(0.); float m=0.;
    for(int i=0;i<2;i++){ float k=length(p-poles[i].xy)/max(poles[i].z,.01); m+=poles[i].w*exp(-k*k*k*k*.55-k*k*.25); }
    for(int i=0;i<3;i++){ vec2 d=p-rings[i].xy; float l=length(d), k=(l-rings[i].z)/.25, on=smoothstep(0.,.4,abs(rings[i].w)); m=max(m,on*exp(-k*k*k*k)); f+=vec2(-d.y,d.x)/max(l,.05)*rings[i].w*.30*smoothstep(1.7,.9,abs(k)); }
    // About: a fingerprint. Rings in the middle, arches underneath, and the ridges sort out the rest
    float line=0.; if(print>.01){ vec2 q=(p-finger)*vec2(1.,-.82); float l=length(q-vec2(.03*q.y,.10)), arch=q.y+1.18-.34*exp(-q.x*q.x*2.2), tilt=.05*sin(q.y*5.+q.x*3.); float k=min(length((q-vec2(.03*q.y,.10))*vec2(1.10,.92)),arch*.86+.12*q.x)+tilt*.5; line=print*cos(k*6.2831853/size); m=max(m,print*smoothstep(1.16,.98,length((p-finger)/vec2(1.02,1.30)))); }
    float c=length(p-mag.xy)/.55; m+=mag.w*exp(-c*c); m*=1.-press; vec2 at=uv0-f*dt/(2.*HALF); vec4 s=textureLod(S,at,0.); vec2 g=textureLod(B,at,0.).xy;
    if(fresh) s=vec4(rnd(gl_FragCoord.xy)*.8-.4,0.,0.,0.);
    m=min(m,1.25)*smoothstep(1.,.84,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); float u=tanh((g.x-g.y)*9.+bias+line*1.9+(rnd(gl_FragCoord.xy+fract(t)*97.)-.5)*.03);
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,rv=`${Tr} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${Cl}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,av=`${Tr} out vec4 o; uniform sampler2D S,B; uniform float tall,hill;
  ${Cl}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); o=vec4(base+most*cone,base,a,base+most); }`,ov=`${Tr} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${Cl}
  vec2 toUv(vec2 p){ return p/(2.*HALF)+.5; }
  bool inside(vec2 p){ return max(abs(p.x),abs(p.y))<HALF*.99; }
  float swell(vec2 p){ return .0035*(sin(p.x*2.1+p.y*1.3+t*.7)+sin(-p.x*1.4+p.y*2.7-t*.55)+.6*sin(p.x*4.3-p.y*3.1+t*.9)); }
  // PointOne: one point
  float peak(vec2 p){ if(spire<.002) return 0.; float l=length(p-point); return spire*(1.50*pow(max(0.,1.-l*.80/girth),5.2)+.05*exp(-l*l*3./(girth*girth))); }
  // Spikes lean away from the top of their hill, and toward the pointer
  vec2 lean(vec3 p){ vec2 d=mag.xy-p.xz; return p.xz*(1.-splay*p.y)-d*mag.z*exp(-dot(d,d)*1.6)*p.y; }
  float smin(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
  float beads(vec3 p){ float d=9.; for(int i=0;i<8;i++) d=smin(d,length(p-drops[i].xyz)-drops[i].w,.16); return d; }
  float map(vec3 p){ vec2 q=lean(p); vec2 w=toUv(q); bool in0=inside(q); vec4 h=in0?textureLod(H,w,0.):vec4(0.); if(FULL&&in0&&abs(p.y-h.x)<.14) h.x=cubic(H,w).x; float v=in0?textureLod(V,w,0.).x:0., s=peak(q), d=max((p.y-h.x-v-s)*(spire>.002?.24:gentle),(p.y-h.w-s*1.05-.10-v)*(spire>.002?.24:.55)); return many>.01?smin(d,beads(p),.24):d; }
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
    if(night>.001){ b=vec3(.004,.0045,.0055)+vec3(.085,.09,.10)*exp(-pow(r.y/.17,2.))*smoothstep(.9,-.6,r.z); b+=vec3(20.,20.4,21.)*flatly*pane(r,normalize(vec3(-.80,.40,-.62)),vec2(.085,.62),.03+s)+vec3(13.,13.2,13.6)*flatly*pane(r,normalize(vec3(.92,.36,-.48)),vec2(.06,.70),.03+s)+vec3(4.5)*flatly*pane(r,normalize(vec3(.10,.97,-.20)),vec2(.60,.10),.05+s)+vec3(.16,.164,.175)*flatly*pane(r,normalize(vec3(.12,.80,-.58)),vec2(.95,.26),.42+s)+vec3(.55)*pane(r,normalize(vec3(.2,.55,.85)),vec2(.8,.22),.35+s); }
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
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,lv=`${Tr} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
  vec4 pic(vec2 u, float l){ vec4 c=textureLod(C,u,l); c.g=mix(c.r,c.b,.25); return c; }
  float deep(vec2 u){ return texelFetch(C,clamp(ivec2(u*res),ivec2(0),ivec2(res)-1),0).g; }
  float size(float z){ return clamp(open*abs(1./z-1./sharp)*res.y,0.,res.y*.022); }
  void main(){ vec2 px=1./res; vec4 mid=pic(uv0,0.), acc=mid; float z=deep(uv0), me=size(z), n=1., most=res.y*.022, far=me; float turn=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    #if BLUR>0
    // How far does any neighbour spread? Look no further than that
    for(int i=0;i<8;i++){ float a=float(i)*.7853982+turn*.125; float k=size(deep(uv0+vec2(cos(a),sin(a))*most*(i%2==0?.9:.45)*px)); far=max(far,k); } far=max(far,1.1);
    for(int i=1;i<BLUR;i++){ float r=far*sqrt(float(i)/float(BLUR)), a=turn+float(i)*2.3999632; vec2 u=uv0+vec2(cos(a),sin(a))*r*px; vec4 c=pic(u,0.); float y=deep(u), k=size(y); if(y>z) k=min(k,me*1.5); float m=smoothstep(r-1.2,r+1.2,k); acc+=mix(acc/n,c,m); n+=1.; }
    acc/=n;
    #endif
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); col+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(2.,3.,night)/255.; o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,Bf=(n,{reduced:e,look:t="liquid",start:i=0})=>_h(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(j=0,me=0,re=0)=>new Q(j,me,re),f=(j=0,me=0)=>new Je(j,me),d=j=>Array.from({length:j},()=>new vt),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),p=u?Rn:_t,w=j=>new Et(j,j,{type:p,minFilter:xt,magFilter:xt,depthBuffer:!1}),P=w(o),y=w(o),h=w(c),M=w(c),C=w(o),E=w(o),A=w(a?640:1792),R=new Et(4,4,{type:_t,minFilter:xt,magFilter:xt,depthBuffer:!1});R.texture.generateMipmaps=!0,R.texture.minFilter=cn;let D=new yi,_=new Wt,v=new ut(new qt(2,2));v.frustumCulled=!1,_.add(v);let T=Of/6.54*o/(2*bh),b=T*1.9,x=(j,me,re={})=>new St({glslVersion:da,vertexShader:nv,fragmentShader:j,uniforms:me,defines:re,depthTest:!1,depthWrite:!1,blending:Bt}),S=j=>Object.fromEntries(Object.entries(j).map(([me,re])=>[me,{value:re}])),m=document.createElement("canvas"),g=new ur(m);m.width=m.height=4,g.generateMipmaps=!0,g.minFilter=cn,g.colorSpace=Yn;let I=S({S:null,dir:f(1,0),s1:T,s2:b,one:!0}),L=S({S:null,B:null,poles:d(2),rings:d(3),mag:new vt(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:Of,finger:f(),fresh:!0}),U=S({V:null,hits:d(3),dt:1/120}),F=S({S:null,B:null,tall:0,hill:0}),k=S({H:A.texture,V:null,W:g,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:d(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),B=S({C:R.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0});k.mag.value=new vt(9,9,0,0);let W={blur:x(iv,I,{TAPS:Math.ceil(b*2.6)}),grow:x(sv,L),waves:x(rv,U),raise:x(av,F),scene:x(ov,k,{STEPS:a?96:240,FULL:"false",FINE:a?".0005":".0002",BOUNCE:a?16:40}),lens:x(lv,B,{BLUR:a?0:36})},G=(j,me)=>{v.material=j,s.setRenderTarget(me),s.render(_,D)},V=!1,Y=!1,se=!1,z=0,X=i,ee=i,xe=-1,oe=new Uint8Array(4);(async()=>{await Promise.resolve();let j=[];for(let me of Object.keys(W).reverse()){let re=new ut(v.geometry,W[me]),Te=new Wt;re.frustumCulled=!1,Te.add(re),s.setRenderTarget(me==="scene"?R:me==="lens"?null:P),j.push(s.compileAsync(Te,D))}s.setRenderTarget(null),await Promise.all(j),V=!Y})();let ve=Yc.clamp,K=(j,me,re)=>j+(me-j)*re,fe=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp"],ge=j=>({...Object.fromEntries(fe.map(me=>[me,j[me]])),x:j.from[0],y:j.from[1],z:j.from[2],m0:j.mist[0],m1:j.mist[1]}),_e=Mh.map(ge),le={..._e[i]},Re={...le},Ie=9,ye=1.7,je=j=>j<.5?8*j*j*j*j:1-Math.pow(-2*j+2,4)/2,De={n:xa[t][0],m:xa[t][1],tn:xa[t][0],tm:xa[t][1]},q=0,ze=1,Be=0,H=0,N=0,J=0,te=0,ce=!1,Me=400,Ae=0,he=0,de=0,Se=0,Pe=f(9,9),Ee=f(9,9),be=f(),He=[],We=(j,me,re,Te)=>{He.length<6&&He.push([j,me,re,Te])};function Ze(j){I.one.value=!0,I.S.value=P.texture,I.dir.value.set(1,0),G(W.blur,C),I.one.value=!1,I.S.value=C.texture,I.dir.value.set(0,1),G(W.blur,E),L.S.value=P.texture,L.B.value=E.texture,L.dt.value=j,L.t.value+=j,G(W.grow,y),[P,y]=[y,P],L.fresh.value=!1}function $(j){L.poles.value.forEach((me,re)=>{let Te=j.poles[re];Te?me.set(Te[0],Te[1],Te[2],Te[3]):me.w=0}),L.rings.value.forEach((me,re)=>{let Te=j.rings[re];Te?me.set(Te[0],Te[1],Te[2],Te[3]):me.w=0})}function we(){I.s1.value=le.size/6.54*o/(2*bh),I.s2.value=I.s1.value*1.9,L.size.value=le.size,L.print.value=le.print,L.bias.value=le.bias}function ue(j){$(Mh[X]),we(),L.press.value=j,L.fresh.value=!0;for(let me=0;me<320;me++)Ze(1/40)}return{show(j,me){j===X&&!me||(X=j,Object.assign(Re,le),Ie=0,(me||r.reduced)&&(Object.assign(le,_e[j]),Ie=9,r.reduced&&(Ae=0)))},tone(j,me){[De.tn,De.tm]=xa[j],(me||r.reduced)&&(De.n=De.tn,De.m=De.tm)},words(j){if(J=0,!j)return;(()=>{let re=r.W,Te=r.H,Oe=Math.min(1,1400/re),ot=m.getContext("2d");m.width=Math.round(re*Oe),m.height=Math.round(Te*Oe),ot.scale(Oe,Oe),ot.fillStyle="#fff";let lt=getComputedStyle(j),Kt=n.getBoundingClientRect();ot.font=`${lt.fontWeight} ${lt.fontSize} ${lt.fontFamily}`,ot.letterSpacing=lt.letterSpacing,ot.textBaseline="alphabetic";let kt=document.createRange(),Mn=document.createTreeWalker(j,NodeFilter.SHOW_TEXT),hn;for(;hn=Mn.nextNode();){let un="",jt=null,Ln=0,Dn=0,ti=()=>{if(!un.trim())return;let Ce=ot.measureText(un),ke=Dn-jt;ot.fillText(un,Ln-Kt.left,jt-Kt.top+(ke+Ce.fontBoundingBoxAscent-Ce.fontBoundingBoxDescent)/2)};for(let Ce=0;Ce<hn.length;Ce++){kt.setStart(hn,Ce),kt.setEnd(hn,Ce+1);let ke=kt.getClientRects()[0];ke&&((jt===null||Math.abs(ke.top-jt)>4)&&(ti(),un="",jt=ke.top,Ln=ke.left,Dn=ke.bottom),un+=hn.data[Ce])}ti()}g.dispose(),g.needsUpdate=!0,J=1})()},room(j){Me=j},hush(){J=0},spin(j){de+=j},drain(j){H=j},splash:We,resize(j){let me=Math.round(r.W*j),re=Math.round(r.H*j);R.setSize(me,re),k.res.value.set(me,re),B.res.value.set(me,re)},render(j,me){if(r.hold=!V||xe<0||r.clock-xe<1.6||Ie<1,!V)return;let re=r.clock,Te=Ue=>r.reduced?1:1-Math.exp(-Ue*j),Oe=xe<0;Oe&&(ue(0),ze=0,xe=re),Ie+=j/ye;let ot=Ie>=1?1:je(Ie),lt=_e[X];for(let Ue in le)le[Ue]=K(Re[Ue],lt[Ue],ot);Ie<1&&(le.y+=Math.sin(Math.PI*ot)*.35),De.n+=(De.tn-De.n)*Te(3.2),De.m+=(De.tm-De.m)*Te(3.2),k.night.value=B.night.value=De.n,k.metal.value=B.metal.value=De.m,N+=(J-N)*Te(J?3:9),k.wordy.value=N*le.mirror;let Kt=!Oe&&(r.down||re-xe<.42&&!r.reduced);ze+=((Kt?1:0)-ze)*Te(Kt?12:6),Be+=(H-Be)*Te(8);let{W:kt,H:Mn,area:hn}=r,un=s.getPixelRatio(),jt=Math.hypot(le.z,le.y*.4),Ln=Math.min(hn.h*le.zoom,kt/2*jt/le.wide,kt<Mn*1.15?Me/.52/Math.max(.01,le.print):1e5)*(1+.05*Be),Dn=r.reduced?0:1,ti=le.x+r.sx*.42+Dn*.1*Math.sin(re*.13),Ce=le.y-r.sy*.1+Dn*.03*Math.sin(re*.21)+Be*.55,ke=le.tilt+Be*.1,et=k.eye.value.set(ti,Math.max(.2,Ce),le.z),nt=k.cz.value.set(-ti/le.z*.9,-Math.tan(ke),-1).normalize(),rt=k.cx.value.set(-nt.z,0,nt.x).normalize();k.cy.value.crossVectors(rt,nt);let dt=hn.x+hn.w/2,Lt=Math.tan(ke),gt=Ce*le.edge,$t=hn.y-Ln*(gt-Lt)/(1+gt*Lt);k.mid.value.set(dt*un,(Mn-$t)*un),k.foc.value=Ln*un,k.mist.value.set(le.m0,le.m1),k.splay.value=le.splay,k.spire.value=le.spire*(1-.92*ze)*(kt<Mn*1.15?.5:1),k.girth.value=kt<Mn*1.15?.62:1,k.floorY.value=(Mn-hn.y-Me)*un,B.foot.value=(Mn-hn.y-Me-6)*un,k.many.value=Math.max(le.drops,le.fall),k.lid.value=Math.max(.1,le.tall+le.hill+.06,le.spire*1.62,le.drops*1.95,le.fall*2),k.gentle.value=ve(.24*3.4/Math.max(.1,le.tall/le.size),.24,.6)*(a?1.35:1),B.sharp.value=le.sharp;let Qt=((r.mx*.5+.5)*kt-dt)/Ln,rn=-((r.my*.5+.5)*Mn-$t)/Ln,Ti=l().copy(nt).addScaledVector(rt,Qt).addScaledVector(k.cy.value,rn),Kl=Ti.y<-.02?(et.y-.12)/-Ti.y:9,Ur=Math.min(Kl,6.2/Math.max(.2,-Ti.z));if(be.set(et.x+Ti.x*Ur,ve(et.z+Ti.z*Ur,-2.2,1.35)),me&&(Pe.x>8&&Pe.copy(be),Pe.lerp(be,Te(9))),q+=((me?1:0)-q)*Te(me?5:1.6),Pe.x<8){let Ue=Math.min(1.5,Math.hypot(Pe.x-Ee.x,Pe.y-Ee.y)/Math.max(j,.008));me&&Ue>.15&&!r.reduced&&We(Pe.x,Pe.y,.16,-.0035*Ue*Math.min(1,j*60))}Ee.copy(Pe),L.mag.value.set(Pe.x,Pe.y,0,q*(X===0?.55:.95)),k.mag.value.set(Pe.x,Pe.y,q*.45,0),L.press.value=ze,$(Mh[X]),X===0&&L.poles.value[0].set(.16*Math.sin(re*.23)*Dn,-.15+.1*Math.sin(re*.31)*Dn,1.75,1),we(),F.tall.value=le.tall,F.hill.value=le.hill;let O=kt<Mn*1.15,Z=(Ue,Ye=0)=>(O?Ye:Ue)*kt/2/Ln*jt;k.point.value.set(Z(.6,.46),-.1),L.finger.value.set(Z(.4),O?.1:-.12);let ae=Math.floor(re/6);ae!==te&&(te=ae,le.spire>.5&&!r.reduced&&We(k.point.value.x,k.point.value.y,.3,.024));let ne=re%4.4,ie=ne<.86,Fe=1.9-2.45*ne*ne,Ve=Z(.4,.42);if(!ie&&!ce&&(ce=!0,le.fall>.5&&!r.reduced&&We(Ve,.1,.17,-.12)),ie&&(ce=!1),k.drops.value.forEach((Ue,Ye)=>{if(le.fall>le.drops){let Ge=Ye?.001:(O?.1:.145)*ve(ne<.86?1:0,0,1)*le.fall;return Ue.set(Ve,Ye?-3:r.reduced?.75:ie?Fe:-3,.1,r.reduced&&!Ye?.145:Ge)}let Xe=re*.2+Ye*2.39996+.4*Math.sin(re*.4+Ye),pt=Ye?.46+.14*Ye:.05,Ht=.78+.5*Math.sin(re*(.34+.03*Ye)+Ye*2.1)+(Ye?.14:.1),Ft=O?.7:1.35,It=[.4,.25,.18,.22,.14,.17,.11,.13][Ye]*(O?.72:1);Ue.set(Z(.34,.3)+Math.cos(Xe)*pt*Ft,K(-.7,O?Ht*.62+.04:Ht,le.drops),Math.sin(Xe)*pt*.75-.1,It*(1-.25*ze));let en=Ue.y-Ue.w;le.drops>.8&&en<.02&&en>-.1&&Math.random()<j*5&&!r.reduced&&We(Ue.x,Ue.z,.12,-.01),q>.01&&(Ue.x+=(Pe.x-Ue.x)*q*.22,Ue.z+=(Pe.y-Ue.z)*q*.16)}),de*=Math.exp(-2*j),he+=de*j,Se=Math.min(Se+j*(Ie<1.4?1.7:1),.07),r.reduced)for(let Ue=0;Ue<200;Ue++)Ze(1/40);else{let Ue=0;for(;Se>=1/60&&Ue++<3;)Ze(1/60),Se-=1/60}for(let Ue=0;Ue<2;Ue++)U.hits.value.forEach((Ye,Xe)=>{let pt=Ue?0:He.shift();pt?Ye.set(...pt):Ye.set(9,9,1,0)}),U.V.value=h.texture,U.dt.value=Math.min(j,.02)/2,G(W.waves,M),[h,M]=[M,h];I.one.value=!0,I.S.value=P.texture,I.dir.value.set(1,0),G(W.blur,C),I.one.value=!1,I.S.value=C.texture,I.dir.value.set(0,1),G(W.blur,E),F.S.value=P.texture,F.B.value=E.texture,G(W.raise,A),k.V.value=h.texture,k.t.value=r.reduced?3:re,B.grain.value=r.reduced?0:(re*60|0)%64;let Le=()=>{G(W.scene,R),G(W.lens,null)};if(Le(),!Oe)return;let qe=s.getContext(),$e=()=>qe.readPixels(0,0,1,1,qe.RGBA,qe.UNSIGNED_BYTE,oe);$e(),z=1e3;for(let Ue=0;Ue<2;Ue++){let Ye=performance.now();Le(),$e(),z=Math.min(z,performance.now()-Ye)}r.sure=z>.2&&z<6,z>.2&&z<7?r.fit(a?1:1.33):z>11&&r.fit(ve(Math.sqrt(10/z),.4,1)),r.reduced||(ue(1),ze=1),se=!0},state:()=>({shot:X,go:+Math.min(1,Ie).toFixed(2),ready:se,cost:+z.toFixed(1),power:+q.toFixed(2),calm:+ze.toFixed(2),night:+De.n.toFixed(2),metal:+De.m.toFixed(2),words:+N.toFixed(2)}),dispose(){Y=!0;for(let j of[P,y,C,E,A,h,M,R,g,v.geometry,...Object.values(W)])j.dispose()}}});var wh={liquid:"Black",mercury:"Mercury",night:"Night"};function zf(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((K,fe)=>`<section class="scene" aria-label="${K.name}" style="--em:${K.em};--phone:${K.em2||K.em}"><h${fe?2:1} class="huge">${K.id?`<a href="#${K.id}">${K.name}</a>`:K.name}</h${fe?2:1}><div class="foot"><p>${K.text}</p><div class="acts">${K.acts.map(([ge,_e])=>`<a class="more" href="${_e}">${ge}</a>`).join("")}</div></div></section>`).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(wh).map(K=>`<button data-mat="${K}" aria-label="${wh[K]}" title="${wh[K]}"></button>`).join("")}</div>`);let d=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],p=n.querySelector(".down"),w=i.length-1,P=-1,y=null,h=!0,M=1,C=1,E=0;function A(K){M=n.clientWidth,C=n.clientHeight;let fe=d[Math.max(0,P)].querySelector(".huge"),ge=fe.offsetTop+fe.offsetHeight*.93;y?.frame(0,ge,M,Math.max(120,C-ge),K),y?.view.room(Math.max(90,d[Math.max(0,P)].querySelector(".foot").offsetTop-14-ge))}let R=0,D=(K=0)=>{clearTimeout(R),y?.view.words(null),R=setTimeout(()=>y?.view.words(d[P].querySelector(".huge")),K)};function _(K){s=K;for(let fe of u)fe.setAttribute("aria-pressed",fe.dataset.mat===K);o(K),y?.view.tone(K)}function v(){let K=n.querySelector("canvas"),fe=K.cloneNode();fe.classList.remove("ready"),y?.dispose(),K.replaceWith(fe);try{y=Bf(fe,{reduced:e,look:s,start:Math.max(0,P)})}catch(_e){console.warn("No 3D graphics here, so the page is words only.",_e.message),y=null}if(n.classList.toggle("flat",!y),f.classList.toggle("flat",!y),!y)return;y.show(Math.max(0,P)),A(!0),y.visible(x),y.start(),D(300);let ge=()=>{y&&(y.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>fe.classList.add("ready"))):setTimeout(ge,40))};ge()}function T(K,fe){if(K=Math.max(0,Math.min(w,K)),K===P)return!1;let ge=K<P;return P=K,n.dataset.at=K,n.classList.toggle("back",ge),n.classList.toggle("quick",!!fe),d.forEach((_e,le)=>{_e.classList.toggle("on",le===K),_e.classList.toggle("past",le<K),_e.inert=le!==K}),p.classList.toggle("on",!K),p.tabIndex=K?-1:0,y?.show(K),A(),D(fe?60:900),a(K),!0}let b=K=>T(P+K),x=!0,S=0,m=0,g=0,I=0,L=K=>{if(!h||K.ctrlKey)return;K.preventDefault();let fe=performance.now(),ge=K.deltaMode===1?K.deltaY*32:K.deltaMode===2?K.deltaY*C:K.deltaY,_e=Math.abs(ge),le=fe-m>140,Re=_e>I*1.35+3,Ie=_e>=60&&Math.abs(_e-I)<.5;if(m=fe,I=_e,fe-g<620){S=0;return}if(le&&(S=0),!le&&!Re&&!Ie&&!S||(S+=ge,Math.abs(S)<28))return;let ye=Math.sign(S);S=0,b(ye)&&(g=fe)},U=K=>y?.mouse(K.clientX/M*2-1,K.clientY/C*2-1,x),F=null,k=0,B=0,W=!1,G=()=>{clearTimeout(B),k=performance.now(),y?.drop(!0)},V=K=>{if(!k)return;let fe=K-(performance.now()-k);k=0,B=setTimeout(()=>{y?.drop(!1),y?.view.splash(0,0,.34,.035)},Math.max(0,fe))},Y=K=>{W=!1;let fe=!!K.target.closest("a,button,p");!h||!K.isPrimary||K.pointerType==="mouse"&&(K.button||fe)||(F={id:K.pointerId,link:fe,x:K.clientX,y:K.clientY,done:!1,far:0},K.pointerType==="mouse"?G():fe||U(K))},se=K=>{if(U(K),!F||K.pointerId!==F.id||K.pointerType==="mouse")return;let fe=K.clientX-F.x,ge=K.clientY-F.y;F.far=Math.max(F.far,Math.hypot(fe,ge)),!F.done&&Math.abs(ge)>36&&Math.abs(ge)>Math.abs(fe)*1.1&&(F.done=W=!0,y?.away(),b(ge<0?1:-1))},z=K=>{if(V(500),K.pointerType!=="mouse"&&y?.away(),!F)return;let fe=F;F=null,K.type==="pointerup"&&K.pointerType!=="mouse"&&fe.far<9&&!fe.link&&(G(),V(700))},X=()=>y?.away(),ee=K=>{if(!h||K.ctrlKey||K.metaKey||K.altKey)return;let fe=K.target.closest?.("a,button");if(K.key===" "&&fe)return;let ge={ArrowDown:1,ArrowRight:1,PageDown:1," ":K.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[K.key];ge?(K.preventDefault(),b(ge)):K.key==="Home"?T(0):K.key==="End"&&T(w)};n.addEventListener("wheel",L,{passive:!1}),n.addEventListener("pointerdown",Y),n.addEventListener("pointermove",se),n.addEventListener("pointerup",z),n.addEventListener("pointercancel",z),n.addEventListener("pointerleave",X),n.addEventListener("click",K=>{W&&(W=!1,K.preventDefault())},!0),addEventListener("keydown",ee),addEventListener("blur",()=>V(0)),p.addEventListener("click",()=>b(1)),p.textContent=t?"Swipe up":"Scroll";for(let K of u)K.addEventListener("click",()=>_(K.dataset.mat));let xe=0;new ResizeObserver(()=>{A(!0),n.clientWidth!==xe&&(xe=n.clientWidth,D(120))}).observe(n),document.fonts?.ready.then(()=>{A(!0),D(60)});let oe=!1,ve=()=>{!oe||document.hidden||E>5||(oe=!1,E++,v())};return n.addEventListener("webglcontextlost",()=>{oe=!0,setTimeout(ve,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(ve,250)),T(r,!0),_(s),v(),t||addEventListener("pointermove",K=>{h||U(K)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:T,step:b,pour:_,get at(){return P},get look(){return s},set on(K){h=K,n.inert=!K,K||y?.away()},get on(){return h},place:A,drain(K){y?.drain(K)},see(K){K!==x&&(x=K,y?.visible(K),K||y?.away())},peek:()=>({at:P,on:h,look:s,shown:x,...y?y.state:{flat:!0}})}}var Ni=[{id:"nearest-valley",title:"The Nearest Valley",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var Hf="krishsharma2308@gmail.com",Ar=[{id:"",name:"Krish Sharma",em:4.93,em2:2.86,text:"I work on AI for invoices, orders and billable hours.",acts:[]},{id:"constant",name:"Constant Machines",em:7.55,em2:3.95,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work","#constant"]]},{id:"pointone",name:"PointOne",em:3.95,text:"Where I work now. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work","#pointone"]]},{id:"lab",name:"Lab",em:1.6,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab","#lab"]]},{id:"essays",name:"Essays",em:3,text:"Three short essays on progress, luck and proof.",acts:[["Read them","#essays"]]},{id:"about",name:"About",em:2.6,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More","#about"],["Email me",`mailto:${Hf}`]]}],Vf={constant:{name:"Constant Machines",text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com","https://constantmachines.com/"]},pointone:{name:"PointOne",text:"Where I work now. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com","https://pointone.com/"]}},Gf=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","AI time platform for law firms","Now"],["Morgan Stanley","Technology analyst intern, on portfolio optimization models for wealth management","2025"],["Fung Group, Georgia Tech","Machine learning intern, on graph networks that predict crystal structures","2024"]],Wf=[["Studied",[["Computer science at Georgia Tech, with a minor in FinTech"]]],["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Il={mail:Hf,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"],["R\xE9sum\xE9","https://krish-shar.github.io/Krish_Sharma_Resume.pdf"]]};var ft="#0b0c0d",Tt="#0b0c0d",ki="#6a6e72";var pe=(n,e=0,t=1)=>n<e?e:n>t?t:n,it=(n,e,t)=>n+(e-n)*t,Tn=(n,e,t)=>(t=pe((t-n)/(e-n)),t*t*(3-2*t)),Mt=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},mn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),cv=n=>Math.pow(pe(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,qf=(n,e,t,i,s,r,a)=>1-Tn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Rr=n=>n,Xf=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),Sh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),hv={black:[[.005,.005,.006],1.9,[1,1,1],0,Rr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Rr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Rr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Rr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Rr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,Xf,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,Xf,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,Sh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,Sh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,Sh,1,0]},Ui={},$f=[.75,.5,.36];function uv(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Ui[i])return Ui[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,w,P]=hv[n];for(let y=0;y<t;y++)for(let h=0;h<t;h++){let M=(h+.5)/t*2-1,C=1-(y+.5)/t*2,E=Math.hypot(M,C),A=pe((1-E)*t/2);if(!A)continue;let R=u(Math.min(E,1))/(E||1),D=M*R,_=C*R,v=Math.sqrt(Math.max(0,1-D*D-_*_)),T=u===Rr?0:.16,b=2*v*D+M*T,x=2*v*_+C*T,S=2*v*v-1,m=Math.max(S,.02),g=b/m,I=x/m,L=.055+.945*Math.pow(1-v,5),U=Tn(-.35,.35,S),F=.05+.1*Tn(.88,1,E),k=.05+.16*Math.pow(1-pe(S),2.6)+1.3*Math.pow(pe(1-Math.hypot((g+.35)*.62,(I-1.02)*1.05)),1.6)+7.6*qf(g,I,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*qf(g,I,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(k=it(F,k,U),d){let V=-.55*D+.75*_;k=it(.1,.8,Tn(-.62,.5,V))+.34*Tn(.8,.98,E)*Tn(.25,-.7,V),k+=2.6*Tn(.3,0,Math.hypot(D+.34,(_-.42)*1.25)),k*=it(1,.55,Tn(.92,1,E)*Tn(-.2,.6,V))}let B=(-.5*D+.6*_+.9*v)/1.19,W=(y*t+h)*4,G=w?1-.045*w*(.5+.5*Math.sin(C*34+Math.sin(M*3+C*2)*2.2))*Tn(1,.5,E):1;for(let V=0;V<3;V++)o[W+V]=cv(c[V]*G*(P?.55+1.5*v*v:w?.16+.98*pe((B+$f[V]*w)/(1+$f[V]*w)):.42+.66*Math.max(0,B))+k*(d?.92:L*l)*f[V]);o[W+3]=A*255}return r.putImageData(a,0,0),Ui[i]=s}function fv(){if(Ui.shade)return Ui.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Ui.shade=n}function At(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(fv(),t+o*.75-a,i+o-a,a*2,a*2),zt(n,e,t,i,s)}var zt=(n,e,t,i,s)=>n.drawImage(uv(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function Yf(n,e,t,i){if(!Ui.spill){let r=document.createElement("canvas"),a=Mt(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Ui.spill=r}n.drawImage(Ui.spill,e-i,t-i,i*2,i*2)}function as(n,e,t,i,s,r,a=ft){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function ci(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Gt=(n,e,t,i,s,r=ki,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Pl="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Ll=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var dv=Uint16Array.from({length:257},(n,e)=>Xn.toHalfFloat(e/256)),pv=Uint16Array.from({length:1024},(n,e)=>Xn.toHalfFloat(e/1024/256)),Cr=null,Dl=0;function Zf(){if(Cr||Dl>4)return Cr;Dl++;try{let n=document.createElement("canvas"),e=new ss({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new Je},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new vt(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new St({depthTest:!1,depthWrite:!1,blending:Bt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Er} ${Pl} ${Ll}
      float body(float w){ float s=clamp((w-lo)/(hi-lo),0.,1.); return pow(s,.6); }
      // Around the magnet the rim breaks into spikes that point away from it
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; float w=v.x+v.y; if(m.w<.01) return w; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return w*(1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42)); }
      float high(vec2 p){ float w=field(p,.45), l=body(w); return deep*1.3*l; }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        if(a>0.){ float e=max(1.4,cell*.16), h=high(p); vec3 n=normalize(vec3(h-high(p+vec2(e,0.)),high(p+vec2(0.,e))-h,e)); vec3 r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); c=vec3(.005)+room(r,.8)*f*1.9; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new Wt,r=new ut(new qt(2,2),i);r.frustumCulled=!1,s.add(r),Cr={canvas:n,r:e,u:t,scene:s,cam:new yi,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),Cr=null})}catch{Dl=9,Cr=null}return Cr}function Zn(n,e){let t=new Uint16Array(n*e*2),i=new $n(t,n,e,_i,_t);i.minFilter=i.magFilter=xt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:w=.6,unit:P=14,magnet:y=null,far:h=10,t:M=0}={}){let C=Zf(),E=Math.round(l*d),A=Math.round(f*d);if(!E||!A)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let D=r.getContext("2d"),_=D.createImageData(n,e);for(let v=0;v<s.length;v++)_.data[v*4+3]=255*Math.max(0,Math.min(1,(s[v]-p)/(w-p)*2));D.putImageData(_,0,0),a.drawImage(r,o,c,l,f);return}for(let D=0;D<s.length;D++){let _=s[D]<=0?0:s[D]>=1?255.999:s[D]*256,v=_|0;t[D*2]=dv[v],t[D*2+1]=pv[(_-v)*1024|0]}i.needsUpdate=!0,(E>C.w||A>C.h)&&(C.w=Math.max(C.w,E),C.h=Math.max(C.h,A),C.r.setSize(C.w,C.h,!1));let R=C.u;R.T.value=i,R.size.value.set(E,A),R.deep.value=u*d,R.lo.value=p,R.hi.value=w,R.unit.value=P,R.far.value=h*d,R.t.value=M,R.cell.value=E/n,y?R.m.value.set((y[0]-o)*d,(y[1]-c)*d,y[2]*d,y[3]):R.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,E,A),C.r.setScissor(0,0,E,A),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(Dl=0),a.drawImage(C.canvas,0,C.h-A,E,A,o,c,l,f)},dispose(){i.dispose()}}}function os(n,e){let t=Zf();return t?((n>t.w||e>t.h)&&(t.w=Math.max(t.w,n),t.h=Math.max(t.h,e),t.r.setSize(t.w,t.h,!1)),t):null}function ls(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i,s),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Ps=13;function Jf(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,w=0,P=0,y=0,h=0,M=[],C=[0,0],E=n.preview?4:2,A=0,R=0,D=!1;function _(){let x=e>=t*.92,[S,m]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(w,4)];[s,r]=x?[S,m]:[m,S];let g=Mt(E+w*31),I=new Set,L=new Set([0]),U=[0],F={0:-1},k=(B,W)=>W*s+B;for(;U.length;){let B=U[U.length-1],W=B%s,G=B/s|0,V=[[1,0],[-1,0],[0,1],[0,-1]].map(([X,ee])=>[W+X,G+ee]).filter(([X,ee])=>X>=0&&ee>=0&&X<s&&ee<r&&!L.has(k(X,ee)));if(!V.length){U.pop();continue}let[Y,se]=V[g()*V.length|0],z=k(Y,se);L.add(z),F[z]=B,I.add(Math.min(B,z)+":"+Math.max(B,z)),U.push(z)}M=[];for(let B=s*r-1;B>=0;B=F[B])M.unshift([B%s+.5,(B/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let B=0;B<r;B++)for(let W=0;W<s;W++)W<s-1&&!I.has(k(W,B)+":"+k(W+1,B))&&l.push([W+1,B,W+1,B+1]),B<r-1&&!I.has(k(W,B)+":"+k(W,B+1))&&l.push([W,B+1,W+1,B+1]);u=Array.from({length:21},(B,W)=>{let G=W*2.4,V=.075*Math.sqrt(W);return{x:.5+Math.cos(G)*V,y:.5+Math.sin(G)*V,vx:0,vy:0}}),d?.dispose(),d=Zn(s*Ps,r*Ps),p=null,h=0,A=0,R=0,v()}function v(){let x=n.preview,S=x?0:t>e?130:66,m=x?0:56;a=Math.min((e-(x?0:24)*2)/(s+(x?.55:.2)),(t-S-m)/(r+(x?.55:.2)),190),o=(e-a*s)/2,c=S+(t-S-m-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let I=f.getContext("2d");I.setTransform(i*a,0,0,i*a,o*i,c*i),I.lineCap="round",I.lineWidth=.13;for(let[L,U,F,k]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){I.shadowColor=L,I.shadowBlur=U*a*i,I.shadowOffsetX=F*a*i,I.shadowOffsetY=k*a*i,I.strokeStyle="#fdfdfc",I.beginPath();for(let[B,W,G,V]of l)I.moveTo(B,W),I.lineTo(G,V);I.stroke()}}function T(x){let m=x/3;for(let g=0;g<3;g++){for(let I of u){let L=0,U=0;if(p){let F=p[0]-I.x,k=p[1]-I.y,B=Math.hypot(F,k)||1e-6,W=15/(1+(B/.75)**2)*Math.min(1,B/.16);L=F/B*W,U=k/B*W}for(let F of u){if(I===F)continue;let k=F.x-I.x,B=F.y-I.y,W=Math.hypot(k,B)||1e-6;if(W<.42){let G=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;L+=k/W*G,U+=B/W*G}}I.vx=(I.vx+L*m)*Math.exp(-6.5*m),I.vy=(I.vy+U*m)*Math.exp(-6.5*m)}for(let I of u){I.x+=I.vx*m,I.y+=I.vy*m;for(let[L,U,F,k]of l){let B=F-L,W=k-U,G=pe(((I.x-L)*B+(I.y-U)*W)/(B*B+W*W)),V=I.x-L-B*G,Y=I.y-U-W*G,se=Math.hypot(V,Y)||1e-6,z=.165;if(se<z){I.x+=V/se*(z-se),I.y+=Y/se*(z-se);let X=(I.vx*V+I.vy*Y)/se;X<0&&(I.vx-=X*V/se,I.vy-=X*Y/se)}}I.x=pe(I.x,.16,s-.16),I.y=pe(I.y,.16,r-.16)}}}let b=()=>{let x=0,S=0;for(let m of u)x+=m.x,S+=m.y;return[x/u.length,S/u.length]};return{size(x,S,m){let g=!l.length||x>=S*.92!=e>=t*.92;e=x,t=S,i=m,g?_():v()},step(x){if(y+=x,n.preview){let[S,m]=b();R<M.length-1&&Math.hypot(M[R][0]-S,M[R][1]-m)<.36&&R++;let g=M[R];p||=[S,m];let I=Math.hypot(g[0]-p[0],g[1]-p[1])||1;p[0]+=(g[0]-p[0])/I*Math.min(I,x*1.25),p[1]+=(g[1]-p[1])/I*Math.min(I,x*1.25)}else(C[0]||C[1])&&(p||=b(),p[0]=pe(p[0]+C[0]*x*2.6,0,s),p[1]=pe(p[1]+C[1]*x*2.6,0,r),D=!0);A+=((p?1:0)-A)*(1-Math.exp(-7*x)),h?(h+=x,p=[s-.5,r-.5],n.preview&&h>1.8&&(w=(w+1)%5,_())):D&&(P+=x),T(x),!h&&u.filter(S=>Math.hypot(S.x-s+.5,S.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(D=!1,n.tell?.(`${P.toFixed(1)} seconds. Tap for ${w<4?"a bigger maze":"another maze"}`,1e5)))},draw(x){let S=o+(s-.5)*a,m=c+(r-.5)*a;x.strokeStyle=Tt,x.lineWidth=a*.045,x.beginPath(),x.arc(S,m,a*(.3+.012*Math.sin(y*3)),0,7),x.stroke();let g=d.v,I=d.nx,L=d.ny;g.fill(0);let U=.105,F=Math.ceil(U*3*Ps);for(let B of u){let W=B.x*Ps-.5,G=B.y*Ps-.5,V=Math.round(W),Y=Math.round(G);for(let se=Math.max(0,Y-F);se<=Math.min(L-1,Y+F);se++)for(let z=Math.max(0,V-F);z<=Math.min(I-1,V+F);z++){let X=((z-W)**2+(se-G)**2)/(Ps*Ps);g[se*I+z]+=Math.exp(-X/(U*U))}}for(let B=0;B<g.length;B++)g[B]&&(g[B]=g[B]/(g[B]+1.7));let k=p&&[o+p[0]*a,c+p[1]*a,a*.36,A];d.paint(x,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:k,far:a*.1,t:y*.5}),x.drawImage(f,0,0,e,t),k&&!h&&!n.preview&&(x.strokeStyle="rgba(11,12,13,.45)",x.lineWidth=1.2,x.beginPath(),x.arc(k[0],k[1],15,0,7),x.stroke())},down(x,S){if(h){h>.5&&(w++,w>4&&(E+=7),P=0,_(),n.tell?.("",0));return}D=!0,p=[(x-o)/a,(S-c)/a]},move(x,S){h||(p=[(x-o)/a,(S-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(D=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(x,S){let m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[x];m&&(C[m[0]]=S?m[1]:0),S&&h&&(x==="Enter"||x===" ")&&this.down(0,0)},read:()=>[P.toFixed(1),"seconds"],restart(){P=0,D=!1,_()},dispose(){d?.dispose()},peek:()=>({level:w,won:h,t:P,at:b().map(x=>+x.toFixed(2)),C:s,R:r,route:M}),lead(x,S){p=[x,S],D=!0}}}var Ir=1/90,Eh=8.6;function Kf(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],w=null,P=null,y=0,h=0,M=null,C=0,E=0,A=[0,5];function R(m,g,I){let L=f[0],U=f[1],F=I?[[L,U]]:null;for(let k=0;k<640;k++){[L,U,m,g]=D(L,U,m,g),I&&k%3===0&&F.push([L,U]);let B=_(L,U);if(B)return I&&F.push([L,U]),{hit:B===1,t:k*Ir,path:F}}return{hit:!1,t:9,path:F}}function D(m,g,I,L){let U=0,F=0;for(let k of l){let B=k.x-m,W=k.y-g,G=B*B+W*W,V=k.m/(G*Math.sqrt(G));U+=B*V,F+=W*V}return I+=U*Ir,L+=F*Ir,[m+I*Ir,g+L*Ir,I,L]}function _(m,g){if((m-d[0])**2+(g-d[1])**2<.2)return 1;for(let I of l)if((m-I.x)**2+(g-I.y)**2<(I.r+.08)**2)return 2;return m<-5||g<-5||m>s+5||g>r+5?3:0}function v(){let m=s>=r,g=Math.min(4,1+(o+1>>1));for(let I=0;I<60;I++){let L=Mt(c++),U=n.preview?.5:.24+L()*.5,F=.22+L()*.5;f=m?[s*.13,r*U]:[s*U,r*.8],d=m?[s*.87,r*F]:[s*F,r*.24],l=[];for(let B=0;B<g*12&&l.length<g;B++){let W=l.length?.22+L()*.6:.42+L()*.16,G=l.length?(L()-.5)*6:(L()-.5)*.7,V=d[0]-f[0],Y=d[1]-f[1],se=Math.hypot(V,Y),z=.55+L()*.62,X=f[0]+V*W-Y/se*G,ee=f[1]+Y*W+V/se*G;X<z+.4||ee<z+.9||X>s-z-.4||ee>r-z-.9||l.some(xe=>Math.hypot(xe.x-X,xe.y-ee)<xe.r+z+.7)||Math.hypot(X-f[0],ee-f[1])<z+1.1||Math.hypot(X-d[0],ee-d[1])<z+.9||l.push({x:X,y:ee,r:z,m:z*z*17})}if(l.length<g)continue;let k=0;u=null;for(let B=4.4;B<Eh;B+=.95)for(let W=0;W<90;W++){let G=W/90*6.2831853,V=R(Math.cos(G)*B,Math.sin(G)*B);V.hit&&(k++,(!u||V.t>u.t)&&(u={t:V.t,q:G,s:B}))}if(k>2&&k<30&&u.t>1.4)break}u||={q:0,s:6},A=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],w=null,h=0,C=n.preview?.7:0,M=null,n.preview&&T()}function T(){let m=document.createElement("canvas");m.width=e*a,m.height=t*a;let g=m.getContext("2d");g.scale(a*i,a*i);let I=[];for(let L=0;L<150;L++){let U=u.q+L/150*6.2831853,F=R(Math.cos(U)*u.s,Math.sin(U)*u.s,!0);F.hit?I.push(F.path):ci(g,F.path,"rgba(11,12,13,.15)",.9/i)}for(let L of I)ci(g,L,Tt,1.4/i);M=m}function b(m,g){w={x:f[0],y:f[1],vx:m,vy:g,path:[[...f]],n:0},y++}let x=()=>{o++,y=0,v(),n.tell?.("Drag back and let go",3500)},S=()=>{let m=P[0]-P[2],g=P[1]-P[3],I=Math.hypot(m,g)||1e-6,L=Math.min(Eh,I*3.1);return[m/I*L,g/I*L,I]};return{size(m,g,I){let L=!l.length||Math.abs(m/g-e/t)>.02;e=m,t=g,a=I,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,L?v():M&&T()},step(m){if(E+=m,h){h+=m,n.preview&&h>2.2&&(o=(o+1)%6,v());return}if(n.preview&&!w&&(C-=m)<0&&b(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!w)for(let g=0;g<Math.round(m/Ir*1.15)+1;g++){[w.x,w.y,w.vx,w.vy]=D(w.x,w.y,w.vx,w.vy),w.n++%3===0&&w.path.push([w.x,w.y]);let I=_(w.x,w.y);if(I||w.n>1500){w.path.push([w.x,w.y]),p.push(w.path),p.length>14&&p.shift(),I===1?(h=.001,n.preview||(T(),n.tell?.(`${y===1?"First shot":y+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),w=null;break}}},draw(m){M&&(m.globalAlpha=n.preview?1:pe(h*1.6),m.drawImage(M,0,0,e,t),m.globalAlpha=1),m.save(),m.scale(i,i);let g=1.2/i;p.forEach((L,U)=>ci(m,L,h&&U===p.length-1?Tt:`rgba(11,12,13,${n.preview?0:.1+.22*(U+1)/p.length})`,h&&U===p.length-1?2.2/i:g)),w&&ci(m,w.path,ft,1.6/i);for(let L of l)At(m,"black",L.x,L.y,L.r);let I=.4+.05*Math.sin(E*3);if(m.strokeStyle=Tt,m.lineWidth=g,m.beginPath(),m.arc(d[0],d[1],I,0,7),m.stroke(),At(m,"steel",d[0],d[1],.2),P){let[L,U,F]=S(),k=f[0],B=f[1],W=L,G=U;m.fillStyle=ft;for(let Y=0;Y<80;Y++)[k,B,W,G]=D(k,B,W,G),Y%6===5&&(m.globalAlpha=1-Y/90,m.beginPath(),m.arc(k,B,.045,0,7),m.fill());m.globalAlpha=1;let V=Math.min(1,2.8/F);ci(m,[f,[f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V]],ft,1.4/i),At(m,"steel",f[0]-(P[0]-P[2])*V,f[1]-(P[1]-P[3])*V,.17)}else w||At(m,"steel",f[0],f[1],.17);m.strokeStyle="rgba(11,12,13,.35)",m.lineWidth=g,m.beginPath(),m.arc(f[0],f[1],.32,0,7),m.stroke(),w&&zt(m,"steel",w.x,w.y,.17),m.restore()},down(m,g){if(h)return x();w||(P=[m/i,g/i,m/i,g/i])},move(m,g){P&&(P[2]=m/i,P[3]=g/i)},up(){if(!P)return;let[m,g,I]=S();P=null,I>.3&&b(m,g)},key(m,g){if(g){if(h){(m==="Enter"||m===" ")&&x();return}if(!w){if(m==="Enter"||m===" ")return P=null,b(Math.cos(A[0])*A[1],Math.sin(A[0])*A[1]);if(m==="ArrowLeft"&&(A[0]-=.05),m==="ArrowRight"&&(A[0]+=.05),m==="ArrowUp"&&(A[1]=Math.min(Eh,A[1]+.2)),m==="ArrowDown"&&(A[1]=Math.max(2,A[1]-.2)),m.startsWith("Arrow")){let I=A[1]/3.1;P=[Math.cos(A[0])*I,Math.sin(A[0])*I,0,0]}}}},read:()=>[y,y===1?"shot":"shots"],restart(){o=0,y=0,c=3+Math.floor(E*7),v()},peek:()=>({level:o,shots:y,won:h,best:u,planets:l.length}),win(){b(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var Kn=7,jn=6,Jn=(n,e)=>n*jn+e;function jf(n,e,t){let i=n[Jn(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=Kn||d>=jn||n[Jn(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function mv(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(Kn),a=0,o=d=>{d.kids=[];for(let u=0;u<Kn;u++)r[u]<jn&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let y=0;y<Kn;y++){let h=0;for(;h<jn&&s[Jn(y,h)];)h++;r[y]=h}let d=i,u=e,p=0,w=[i];for(;d.kids||o(d),!!d.kids.length;){let y=null,h=-1e9,M=Math.log(d.n+1);for(let C of d.kids){let E=C.n?C.w/C.n+1.15*Math.sqrt(M/C.n):1e3+t();E>h&&(h=E,y=C)}if(s[Jn(y.c,r[y.c])]=u,r[y.c]++,w.push(y),y.over||y.n===0&&jf(s,y.c,r[y.c]-1)){y.over=1,p=u;break}if(u=-u,y.n===0){p=l(u);break}d=y}let P=e;for(let y=0;y<w.length;y++){let h=w[y];h.n++,y&&(h.w+=p===P?1:p?0:.5,P=-P)}a++}function l(d){for(;;){let u=0;for(let y=0;y<Kn;y++)r[y]<jn&&u++;if(!u)return 0;let p=t()*u|0,w=0;for(;!(r[w]<jn&&p--===0);w++);s[Jn(w,r[w])]=d;let P=r[w]++;if(f(w,P,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[Jn(d,u-1)]===p&&s[Jn(d,u-2)]===p&&s[Jn(d,u-3)]===p)return!0;for(let w=-1;w<2;w++){let P=1;for(let y=d+1,h=u+w;y<Kn&&h>=0&&h<jn&&s[Jn(y,h)]===p;y++,h+=w)P++;for(let y=d-1,h=u-w;y>=0&&h>=0&&h<jn&&s[Jn(y,h)]===p;y--,h-=w)P++;if(P>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(Kn);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function Qf(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,w=new Float32Array(Kn),P=new Float32Array(Kn),y=.5,h=0,M=0,C=0,E=0,A=!1,R=Mt(n.preview?21:Date.now()&65535),D=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,P.fill(0),y=.5,C=0,h=n.preview?.5:0};D();let _=T=>{let b=0;for(;b<jn&&o[Jn(T,b)];)b++;return b<jn?b:-1};function v(T,b){let x=_(T);if(x<0)return!1;o[Jn(T,x)]=b,c.push({c:T,r:x,who:b,y:-1.1,v:0});let S=jf(o,T,x);return S?u={who:b,L:S,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-b,h=0,u&&!n.preview&&(u.who===1&&(E=Math.min(E+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,b){t=T,i=b;let x=n.preview;s=Math.min(t/(x?8.6:8.2),i/(x?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=x?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){M+=T;for(let g of c){let I=jn-1-g.r;(g.y<I||g.v)&&(g.v+=46*T,g.y+=g.v*T,g.y>I&&(g.y=I,g.v=g.v>5?-g.v*.28:0))}for(let g=0;g<Kn;g++)w[g]+=(P[g]-w[g])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&D();return}if(!(n.preview||l===-1))return;h+=T,f||=mv(o,l,R);let x=n.preview?900:e[E],S=performance.now();for(;f.count<x*pe(h/.9)&&performance.now()-S<(n.preview?1.5:9);)f.run(25);P.set(f.share()),C=f.count;let m=f.move;if(m&&l===-1&&(y=m.w/m.n),h>(n.preview?1.15:1.05)&&f.count>=x){let g=m.c;f=null,v(g,l)}},draw(T){let b=g=>a-(jn-1-g)*s,x=g=>r+g*s,S=s*.43;T.lineCap="round";for(let g=0;g<Kn;g++){let I=!n.preview&&!u&&l===1&&g===p;T.strokeStyle=I?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(x(g),b(0)-s*.62),T.lineTo(x(g),a+s*.62),T.stroke()}T.strokeStyle=ft,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&_(p)>=0&&(T.globalAlpha=.38,zt(T,"steel",x(p),b(0)-s*1.02,S),T.globalAlpha=1);for(let g of c)u?.who&&u.t>.45&&!u.L.some(([I,L])=>I===g.c&&L===g.r)&&(T.globalAlpha=.22),At(T,g.who===1?"steel":"black",x(g.c),b(g.y),S),T.globalAlpha=1;let m=a+s*.62+s*.16;for(let g=0;g<Kn;g++){let I=w[g];T.fillStyle=I>.02&&I===Math.max(...w)?ft:"rgba(11,12,13,.28)",T.fillRect(x(g)-s*.2,m,s*.4,Math.max(1,I*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(A=!u,u){u.t>.5&&(D(),n.tell?.("",0));return}p=pe(Math.round((T-r)/s),0,6)},move(T){p=pe(Math.round((T-r)/s),0,6)},up(){A&&!u&&l===1&&v(p,1),A=!1},key(T,b){b&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?D():l===1&&v(p,1)))},read:()=>[`${Math.round(y*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:D,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:E})}}var Ul=9.8,va=.62,ya=.62,ed=.6,Fl=.6;function gv(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(ed+Fl)*va,l=Fl*ya*a,f=va*a,d=ya,u=-Fl*ya*r*r*o+(ed+Fl)*(Ul*Math.sin(t)-e*Math.cos(t)),p=va*i*i*o+Ul*Math.sin(s)-e*Math.cos(s),w=c*d-l*f;return[(u*d-l*p)/w,(c*p-f*u)/w]}var td=(n,e)=>{let[t,i]=gv(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Nl=(n,e,t)=>{let i=td(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=td(s,e);return n.map((a,o)=>a+r[o]*t)},Th=null;function xv(){if(Th)return Th;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let w=Nl(u,0,n),P=Nl(p,0,n);for(let y=0;y<6;y++)i[y][d]=(w[y]-P[y])/2/t}let a=Nl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((w,P)=>p.reduce((y,h,M)=>y+h*u[M][P],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,w)=>u===w?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((M,C,E)=>M+C*a[E],0)),p=r+a.reduce((h,M,C)=>h+M*u[C],0),w=o(l,i),P=e.map((h,M)=>a.reduce((C,E,A)=>C+E*w[A][M],0));f=P.map(h=>h/p);let y=o(c,w).map((h,M)=>h.map((C,E)=>C-P[M]*f[E]+(M===E?s[M]:0)));l=y.map((h,M)=>h.map((C,E)=>(C+y[E][M])/2))}return Th=f}function nd(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,w=0,P=0,y=xv(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(M,C){e=M,t=C},lanes(){let M=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:M?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(M){if(w+=M,d&&(d+=M),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*M));return}d||(a+=M),p-=M,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*M),P&&(l=pe(l+P*M*2.6,-1.12,1.12));let C=Math.max(1,Math.round(M*240)),E=M/C,A=.26+.44*Tn(0,30,a);for(let R=0;R<C;R++){let D=0;for(let _=0;_<6;_++)D-=y[_]*r[_];if(r=Nl(r,pe(D,-60,60),E),s.down)s.v*=1-5*E,s.p+=Ul*Math.sin(s.a)/s.L*E,Math.abs(s.a)<1.52&&(s.a+=s.p*E);else{let _=pe((l-s.x)*190-s.v*25,-46,46);s.v+=_*E,s.x+=s.v*E,s.p+=(Ul*A*Math.sin(s.a)-_*Math.cos(s.a))/s.L*E-s.p*.12*E,s.a+=s.p*E}}(r.some(R=>!(Math.abs(R)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*Tn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(M){let[C,E]=this.lanes(),A=m=>{M.strokeStyle="rgba(11,12,13,.8)",M.lineWidth=1,M.beginPath(),M.moveTo(m.cx-m.half*m.S*1.06,m.y),M.lineTo(m.cx+m.half*m.S*1.06,m.y),M.stroke()},R=(m,g)=>{let I=m.cx+g*m.S,L=m.S*.16;return as(M,I-L,m.y-m.S*.08,I+L,m.y-m.S*.08,m.S*.15),[I,m.y-m.S*.1]};if(C){A(C);let[m,g]=R(C,s.x),I=s.L*C.S*.86,L=m+Math.sin(s.a)*I,U=Math.min(C.y-C.S*.1,g-Math.cos(s.a)*I);as(M,m,g,L,U,C.S*.062),zt(M,"steel",L,U,C.S*.135),Gt(M,"You",C.cx,C.y+32,17,ft,"center")}A(E);let[D,_]=R(E,pe(r[0],-1.1,1.1)),v=E.S*(n.preview?1:.98),T=D+Math.sin(r[2])*va*v,b=_-Math.cos(r[2])*va*v,x=T+Math.sin(r[4])*ya*v,S=b-Math.cos(r[4])*ya*v;as(M,D,_,T,b,E.S*.062),as(M,T,b,x,S,E.S*.062),zt(M,"steel",T,b,E.S*.075),zt(M,"black",x,S,E.S*.135),n.preview||Gt(M,"The computer",E.cx,E.y+32,17,ft,"center")},down(M){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=M},move(M){let C=this.lanes()[0];C&&f!==null&&(l=pe(l+(M-f)/C.S,-1.12,1.12)),f=M},up(){n.touch&&(f=null)},key(M,C){M==="ArrowLeft"&&(P=C?-1:0),M==="ArrowRight"&&(P=C?1:0),C&&P&&(c=!0),C&&(M===" "||M==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(M=>+M.toFixed(3)),a:+s.a.toFixed(3)})}}var Ls=[-1.35,-.75,-.35,0,.35,.75,1.35],vv=Ls.length+1,_a=6,Ah=(vv+1)*_a+(_a+1)*2,hi=5.2,kl=46;function Ol(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let M=u[h],C=u[(h+1)%u.length];p.push(p[h]+Math.hypot(C[0]-M[0],C[1]-M[1]))}let w=p[u.length],P=[],y=0;for(let h=0;h<s;h++){let M=h/s*w;for(;p[y+1]<M;)y++;let C=(M-p[y])/(p[y+1]-p[y]||1),E=u[y],A=u[(y+1)%u.length];P.push([E[0]+(A[0]-E[0])*C,E[1]+(A[1]-E[1])*C])}return[P,w]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,w)=>{let P=i[(w+s-1)%s],y=i[(w+1)%s];return[(P[0]+p[0]*2+y[0])/4,(P[1]+p[1]*2+y[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((hi+3)/o);for(let u=0;u<s;u++){let p=i[u],w=i[(u+1)%s],P=w[0]-p[0],y=w[1]-p[1],h=P*P+y*y||1,M=Math.round(p[0]/o),C=Math.round(p[1]/o);for(let E=Math.max(0,C-d);E<=Math.min(l-1,C+d);E++)for(let A=Math.max(0,M-d);A<=Math.min(c-1,M+d);A++){let R=A*o-p[0],D=E*o-p[1],_=pe((R*P+D*y)/h),v=Math.hypot(R-P*_,D-y*_);v<f[E*c+A]&&(f[E*c+A]=v)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let w=u|0,P=p|0,y=u-w,h=p-P,M=P*c+w;return(f[M]*(1-y)+f[M+1]*y)*(1-h)+(f[M+c]*(1-y)+f[M+c+1]*y)*h}}}function id(n,e){let t=n>=e;return Ol([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var yv=n=>Ol([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function _v(n,e,t=5,i){let s=Mt(t),r=new Float32Array(_a),a=new Float32Array(Ls.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:Ah},()=>mn(s)*.9),w=h=>{let M=n.p[0],C=n.p[2];return{w:h,x:M[0],y:M[1],a:Math.atan2(C[1]-M[1],C[0]-M[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Ls.length)}};c=Array.from({length:e},(h,M)=>w(i?.[M%i.length]||p())),d=c[0];function P(h,M){for(let v=0;v<Ls.length;v++){let T=h.a+Ls[v],b=Math.cos(T),x=Math.sin(T),S=0;for(let m=0;m<16&&S<kl;m++){let g=hi-n.at(h.x+b*S,h.y+x*S);if(g<.3)break;S+=Math.max(.5,g*.95)}a[v]=Math.min(S,kl)/kl}h.feel.set(a);let C=h.w,E=0;for(let v=0;v<_a;v++){let T=C[E++];for(let b=0;b<Ls.length;b++)T+=C[E++]*a[b]*2.4;T+=C[E++]*h.v/30,r[v]=Math.tanh(T)}let A=C[E++],R=C[E++];for(let v=0;v<_a;v++)A+=C[E++]*r[v],R+=C[E++]*r[v];A=Math.tanh(A),R=Math.tanh(R+.4),h.v=pe(h.v+((R>0?R*20:R*34)-h.v*.42)*M,0,40),h.a+=A*3.1*M*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*M,h.y+=Math.sin(h.a)*h.v*M;let D=0,_=1e9;for(let v=-4;v<=7;v++){let T=n.p[(h.i+v+n.n)%n.n],b=(T[0]-h.x)**2+(T[1]-h.y)**2;b<_&&(_=b,D=v)}h.i=(h.i+D+n.n)%n.n,h.went+=D,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=M,(n.at(h.x,h.y)>hi-.7||h.idle>2.2)&&(h.out=.001)}function y(){c.sort((E,A)=>A.went-E.went);let h=c.slice(0,Math.max(4,e*.16|0)),M=h.slice(0,Math.max(2,e*.07|0)).map(E=>E.w),C=h[0].went<n.n*.9;for(;M.length<e;){if(M.length>e*.94&&C){M.push(p());continue}let E=h[s()*s()*h.length|0].w,A=h[s()*h.length|0].w,R=new Float32Array(Ah),D=s()<.4,_=s()<.5?.1:.35;for(let v=0;v<Ah;v++)R[v]=(D&&s()<.5?A[v]:E[v])+(s()<.3?mn(s)*_:0);M.push(R)}o++,l=0,f=0,c=M.map(w),d=c[0]}return{step(h){l+=h;let M=0;for(let C of c){if(C.out){C.out+=h;continue}P(C,h),C.out||M++,C.went>f&&(f=C.went,C!==d&&(d.out||C.went>d.went+4)&&(d=C))}u=Math.max(u,f/n.n),(!M||l>34||f>n.n*3)&&y()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((M,C)=>C.went-M.went).slice(0,h).map(M=>M.w)}}function sd(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,w=h=>{a=h,o=_v(a,n.preview||n.touch?36:48,7,u),P()};function P(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([A,R],D)=>D?h.lineTo(A,R):h.moveTo(A,R)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=hi*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[M,C]=[a.p[1],a.p[3]],E=Math.atan2(C[1]-M[1],C[0]-M[0]);h.save(),h.translate(...M),h.rotate(E),h.fillStyle=ft,h.fillRect(-.18,-hi,.36,hi*2),h.restore()}function y(h,M,C){h.save(),h.translate(M.x,M.y),h.rotate(M.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,M,C){let E=h/M,A=e/t;e=h,t=M,l=C;let R=n.preview?0:1,D=n.preview?Math.max(0,(t-e)/2):t>e?118:70,_=R*50,v=e,T=t-D-_;!a||Math.abs(E-A)>.02?(r=v>=T?100:100*T/v,s=v>=T?100*v/T:100,n.preview&&(s=r=96),p=null,i=v/s,this.top=D,w(n.preview?yv(96):id(s,r))):(i=v/s,P()),this.top=D},step(h){let M=n.preview?3:d;for(let C=0;C<M;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=pe(.3-C.out*.05,.07,.3),y(h,C,ft));h.globalAlpha=1;let M=o.lead;M&&!M.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Ls.forEach((C,E)=>{let A=M.feel[E]*kl;h.beginPath(),h.moveTo(M.x,M.y),h.lineTo(M.x+Math.cos(M.a+C)*A,M.y+Math.sin(M.a+C)*A),h.stroke()}));for(let C of o.cars)!C.out&&C!==M&&y(h,C,ft);M&&!M.out&&y(h,M,Tt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=hi*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,E],A)=>A?h.lineTo(C,E):h.moveTo(C,E)),h.stroke()),h.restore()},down(h,M){f=[[h/i,(M-this.top)/i]]},move(h,M){if(!f)return;let C=f[f.length-1],E=[pe(h/i,hi+1,s-hi-1),pe((M-this.top)/i,hi+1,r-hi-1)];Math.hypot(E[0]-C[0],E[1]-C[1])>1.5&&f.push(E)},up(){let h=f;if(f=null,!h)return;let M=0;for(let C=1;C<h.length;C++)M+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);M>110?(p=h.slice(1),w(Ol(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):M>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){w(p?Ol(p,s,r):id(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var Mv=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],Ma=[2.2,1.6,.6,.45,.6,.45],Rh=15,ba=12,od=4,B2=(Rh+1)*ba+(ba+1)*od,Oi=240,bv=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},Ds=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,rd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),ad=n=>n/(1+(n<0?-n:n));function ld(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(Rh),c=new Float64Array(ba),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,w=[0,0,0,0,0],P=0,y=1/Oi,h=(A,R)=>bv(e[R]-e[A],t[R]-t[A]),M=(A,R,D)=>{let _=e[R]-e[A],v=t[R]-t[A],T=_*_+v*v,b=D/T;r[R]-=v*b,a[R]+=_*b,r[A]+=v*b,a[A]-=_*b};function C(A){let R=(e[0]-i[0])*Oi,D=(t[0]-s[0])*Oi,[_,v,T,b,x]=A,S=Oi/4,m=0;o[0]=_*2,o[1]=Ds(_-w[0])*S*.25,o[2]=(t[0]-.9)*4,o[3]=R*.6,o[4]=D*.5,o[5]=v,o[6]=T,o[7]=b,o[8]=x,o[9]=(v-w[1])*S*.1,o[10]=(b-w[3])*S*.1,o[11]=f[0],o[12]=f[1],o[13]=rd(d*1.35),o[14]=rd(d*1.35+.25);for(let g=0;g<ba;g++){let I=n[m++];for(let L=0;L<Rh;L++)I+=n[m++]*o[L];c[g]=ad(I)*1.6}for(let g=0;g<od;g++){let I=n[m++];for(let L=0;L<ba;L++)I+=n[m++]*c[L];l[g]=ad(I)}for(let g=0;g<5;g++)w[g]=A[g]}function E(){let A=Ds(h(0,1)-1.57079637),R=h(0,2),D=h(2,3),_=h(0,4),v=h(4,5),T=Ds(R+1.57079637-A),b=Ds(D-R),x=Ds(_+1.57079637-A),S=Ds(v-_);u%4===0&&C([A,T,b,x,S]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*Ma[F];let m=(F,k,B,W,G,V,Y)=>{let se=Ds(B-W)*Oi,z=G*(k-B)-V*se;return z=z>Y?Y:z<-Y?-Y:z,P+=(z<0?-z:z)*(se<0?-se:se)*y,z},g=m(0,.25+l[0]*1.1,T,E.h1??T,70,3.2,34),I=m(1,-.55+l[1]*.75,b,E.k1??b,60,2.4,28),L=m(2,.25+l[2]*1.1,x,E.h2??x,70,3.2,34),U=m(3,-.55+l[3]*.75,S,E.k2??S,60,2.4,28);E.h1=T,E.k1=b,E.h2=x,E.k2=S,M(0,2,g-I),M(0,1,-(g+L)),M(2,3,I),M(0,4,L-U),M(4,5,U);for(let F=0;F<6;F++){let k=e[F]+(e[F]-i[F])*.9995+r[F]/Ma[F]*y*y,B=t[F]+(t[F]-s[F])*.9995+a[F]/Ma[F]*y*y;i[F]=e[F],s[F]=t[F],e[F]=k,t[F]=B}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[k,B,W]of Mv){let G=e[B]-e[k],V=t[B]-t[k],Y=Math.sqrt(G*G+V*V)||1e-6,se=1/Ma[k],z=1/Ma[B],X=(Y-W)/Y/(se+z);e[k]+=G*X*se,t[k]+=V*X*se,e[B]-=G*X*z,t[B]-=V*X*z}for(let k=0;k<6;k++)if(t[k]<0){let B=-t[k];t[k]=0;let W=e[k]-i[k],G=B*1.1+12e-5;e[k]=W>G?e[k]-G:W<-G?e[k]+G:i[k],s[k]<0&&(s[k]=0),k===3&&(f[0]=1),k===5&&(f[1]=1)}}d+=y,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:E,shove(A){i[0]-=A/Oi,i[1]-=A*1.2/Oi},get t(){return d},get down(){return p},get work(){return P}}}var cd=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function hd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:ld(cd[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=A=>[f.x[A]*d,-f.y[A]*d],[w,P]=p(0),[y,h]=p(1),M=(A,R,D,_)=>as(l,...p(A),...p(R),D*u,_);M(0,4,.105*d,"#2b2d30"),M(4,5,.085*d,"#2b2d30");let C=it(w,y,.8),E=it(P,h,.8);as(l,w,P,C,E,.17*d*u),M(0,2,.115*d,Tt),M(2,3,.092*d,Tt),zt(l,"black",y+(y-w)*.12,h+(h-P)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Oi);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,w=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((P,y)=>{let h=d+p*(y+1)-(n.preview?t*.2:p*.12),M=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*y-w*.3,e,p+w*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(P.cam-M/w)-1,E=P.cam+(e-M)/w+1;l.strokeStyle="rgba(11,12,13,.4)";for(let A=Math.max(0,C);A<E;A++){let R=M+(A-P.cam)*w;l.beginPath(),l.moveTo(R,h),l.lineTo(R,h+(A%5?4:9)),l.stroke(),A%5===0&&!n.preview&&p>84&&Gt(l,A+" m",R+5,h+14,12)}if(l.translate(M+(P.b.x[0]-P.cam)*w-P.b.x[0]*w,h),c(l,P.b,w,1),l.restore(),!n.preview){let A=e>700?pe(e*.024,18,40):18,R=`${Math.max(0,P.b.x[0]).toFixed(1)} m`;p<90?(Gt(l,r[P.k],A,h-11,17,ft),Gt(l,R,A+96,h-11,15)):(Gt(l,r[P.k],A,h-p*.3,p>110?22:17,ft),Gt(l,R,A,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=pe(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var ud=5,wv=.5,Sv=.5,Bl=1024/6.2831853,fd=Float32Array.from({length:1024},(n,e)=>Math.cos(e/Bl)),dd=Float32Array.from({length:1024},(n,e)=>Math.sin(e/Bl));function pd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,w=[],P=null,y=1,h=0,M=Mt(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,b])=>[T*e,b*t]);function E(){o.fill(0);for(let T=0;T<p;T++)A(T);R()}function A(T){f[T]=2+M()*(r-5),d[T]=2+M()*(a-5),u[T]=M()*1024}function R(){for(let T=0;T<a;T++)for(let b=0;b<r;b++){let x=Math.max(0,1-Math.min(b,r-1-b)/20),S=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+b]=-26*(x*x+S*S)}for(let[T,b]of w){let x=T/y,S=b/y;for(let m=Math.max(0,S-90|0);m<Math.min(a,S+90);m++)for(let g=Math.max(0,x-90|0);g<Math.min(r,x+90);g++)l[m*r+g]+=1.5*Math.exp(-Math.hypot(g-x,m-S)/25)}}function D(){let T=.10055555555555556;for(let x=1;x<a-1;x++){let S=x*r,m=o[S-r]+o[S]+o[S+r],g=o[S-r+1]+o[S+1]+o[S+r+1];for(let I=1;I<r-1;I++){S++;let L=o[S-r+1]+o[S+1]+o[S+r+1];c[S]=(m+g+L)*T,m=g,g=L}}let b=o;o=c,c=b}let _=(T,b,x)=>{x&=1023;let S=T+fd[x]*ud|0,m=b+dd[x]*ud|0;if(S<1||m<1||S>=r-1||m>=a-1)return-40;let g=m*r+S;return o[g]+l[g]};function v(){let T=wv*Bl|0,b=Sv*Bl;for(let x=p*.002;x>0;x--)(x>=1||M()<x)&&A(M()*p|0);for(let x=0;x<p;x++){let S=u[x]|0,m=f[x],g=d[x],I=_(m,g,S),L=_(m,g,S-T),U=_(m,g,S+T);I<L||I<U?S+=L>U?-b:L<U||M()<.5?b:-b:S+=(M()-.5)*26,S&=1023;let F=m+fd[S]*.95,k=g+dd[S]*.95;(F<1||k<1||F>=r-1||k>=a-1)&&(S=M()*1024|0,F=m,k=g),f[x]=F,d[x]=k,u[x]=S;let B=(k|0)*r+(F|0);o[B]=Math.min(2,o[B]+.8)}for(let x of w){let S=x[0]/y|0,m=x[1]/y|0;for(let g=-3;g<=3;g++)for(let I=-3;I<=3;I++)if(I*I+g*g<10&&S+I>0&&S+I<r&&m+g>0&&m+g<a){let L=(m+g)*r+S+I;o[L]=Math.min(6,o[L]+1.2)}}}return{size(T,b,x){let S=n.preview?0:b>T?140:84,m=!n.preview&&b<500?34:0,g=e,I=t,L=r&&Math.abs(T-e)+Math.abs(b-S-m-t)<4;if(e=T,t=b-S-m,i=S,s=x,L)return;let U=n.preview?34e3:n.touch?46e3:92e3;y=Math.sqrt(e*t/U),r=Math.ceil(e/y)+1,a=Math.ceil(t/y)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=U*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),P?.dispose(),P=Zn(r,a),w=w.length?w.map(([F,k])=>[F/g*e,k/I*t]):C(),E()},step(){h++,v(),D(),n.preview&&h%1500===0&&E()},draw(T){let b=P.v;for(let x=0;x<b.length;x++){let S=o[x];b[x]=S/(S+1.1)}P.paint(T,0,i,r*y,a*y,s,{deep:y*3.4,lo:.26,hi:.66,far:y*2.8});for(let[x,S]of w)At(T,"steel",x,S+i,n.preview?e*.024:n.touch?10:12)},down(T,b){b-=i;let x=w.findIndex(S=>Math.hypot(S[0]-T,S[1]-b)<24);x>=0&&w.length>2?w.splice(x,1):x<0&&w.length<24&&w.push([pe(T,26,e-26),pe(b,26,t-26)]),R()},read:()=>[w.length,"pieces of food"],restart(){w=C(),E()},dispose(){P?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:w.length})}}var st=72,Ih=24,wi=Ih*2,bt=32,md=160,cs=wi*bt+bt+bt*bt+bt+bt+1,Ev={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function Ch(n){let e=Mt(n),t=new Float32Array(cs),i=new Float32Array(cs),s=new Float32Array(cs),r=new Float32Array(cs),a=Float32Array.from({length:Ih*2},()=>mn(e)*5.2),o=new Float32Array(wi),c=new Float32Array(bt),l=new Float32Array(bt),f=new Float32Array(bt),d=new Float32Array(bt),u=wi*bt+bt,p=u+bt*bt+bt,w=0;for(let h=0;h<wi*bt;h++)t[h]=mn(e)*.2;for(let h=0;h<bt*bt;h++)t[u+h]=mn(e)*.25;for(let h=0;h<bt;h++)t[p+h]=mn(e)*.2;t[cs-1]=-1.5;function P(h,M){h=h*2-1,M=M*2-1;for(let E=0;E<Ih;E++){let A=a[E*2]*h+a[E*2+1]*M;o[E*2]=Math.sin(A),o[E*2+1]=Math.cos(A)}for(let E=0;E<bt;E++){let A=t[wi*bt+E],R=E*wi;for(let D=0;D<wi;D++)A+=t[R+D]*o[D];c[E]=A>0?A:A*.05}let C=t[cs-1];for(let E=0;E<bt;E++){let A=t[u+bt*bt+E],R=u+E*bt;for(let D=0;D<bt;D++)A+=t[R+D]*c[D];l[E]=A>0?A:A*.05,C+=t[p+E]*l[E]}return 1/(1+Math.exp(-C))}function y(h,M){r.fill(0);for(let R=0;R<md;R++){let D,_,v;M.length&&R%3===0?(v=M[e()*M.length|0],D=v%st,_=v/st|0):(D=e()*st|0,_=e()*st|0,v=_*st+D);let T=(P((D+.5)/st,(_+.5)/st)-h[v])/md;f.fill(0);for(let b=0;b<bt;b++){let x=T*t[p+b]*(l[b]>0?1:.05);r[p+b]+=T*l[b],r[u+bt*bt+b]+=x;let S=u+b*bt;for(let m=0;m<bt;m++)r[S+m]+=x*c[m],f[m]+=x*t[S+m]}r[cs-1]+=T;for(let b=0;b<bt;b++){let x=f[b]*(c[b]>0?1:.05);r[wi*bt+b]+=x;let S=b*wi;for(let m=0;m<wi;m++)r[S+m]+=x*o[m]}}w++;let C=1-.9**w,E=1-.995**w,A=.006/(1+w/1500);for(let R=0;R<cs;R++)i[R]=i[R]*.9+r[R]*.1,s[R]=s[R]*.995+r[R]*r[R]*.005,t[R]-=A*i[R]/C/(Math.sqrt(s[R]/E)+1e-7)}return{ask:P,teach:y,get t(){return w}}}function gd(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(st*st),o=[],c=0,l=new Float32Array(st*st),f=new Float32Array(st*st),d=0,u=null,p=!1,w=0,P=0,y=3,h=Zn(st,st),M=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=st;let E=C.getContext("2d",{willReadFrequently:!0});function A(){E.clearRect(0,0,st,st),E.save(),E.scale(st,st);for(let b of s)ci(E,b.length>1?b:[b[0],[b[0][0]+.002,b[0][1]]],"#000",.085);E.restore();let T=E.getImageData(0,0,st,st).data;o=[];for(let b=0;b<st*st;b++)a[b]=T[b*4+3]/255,a[b]>.4&&o.push(b)}let R=new Float32Array(st*st),D=(T,b)=>{for(let x=0;x<st;x++)for(let S=0;S<st;S++){let m=x*st+S,g=S?-1:0,I=S<st-1?1:0,L=x?-st:0,U=x<st-1?st:0;b[m]=(T[m]*4+(T[m+g]+T[m+I]+T[m+L]+T[m+U])*2+T[m+g+L]+T[m+I+L]+T[m+g+U]+T[m+I+U])/16}},_=T=>{s=Ev[T].map(b=>b.map(x=>x.slice())),A(),r=Ch(y++),l.fill(0),P=0},v=()=>{let T=0,b=0;for(let x=0;x<st*st;x++){let S=l[x]>.5,m=a[x]>.5;S&&m&&T++,(S||m)&&b++}d=b?T/b:0};return _(n.preview?"star":"k"),p=!0,{size(T,b,x){e=T,t=b,i=x},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,b=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-b-14,(t-b)/2+16,b],[e/2+14,(t-b)/2+16,b]]:[[(e-b)/2,152,b],[(e-b)/2,152+b+40,b]]},step(T){P+=T;let b=performance.now(),x=n.preview?1.6:7,S=n.preview?1:6;if(!u)for(let L=0;L<S&&performance.now()-b<x;L++)r.teach(a,o);let m=n.preview?7:14;for(let L=0;L<m;L++){let U=c;for(let F=0;F<st;F++)l[U*st+F]=r.ask((F+.5)/st,(U+.5)/st);c=(c+1)%st,c||v()}let g=h.v,I=1-Math.exp(-10*T);for(let L=0;L<st*st;L++)f[L]+=(l[L]-f[L])*I;D(f,R),D(R,g),D(g,R),D(R,g),n.preview&&P>11&&_(M[++w%M.length])},draw(T){let[b,x]=this.boxes();if(b){for(let[S,m,g]of[b,x])T.fillStyle="#ebebe8",T.fillRect(S,m,g,g);T.save(),T.beginPath(),T.rect(b[0],b[1],b[2],b[2]),T.clip(),T.translate(b[0],b[1]),T.scale(b[2],b[2]);for(let S of s)ci(T,S.length>1?S:[S[0],[S[0][0]+.002,S[0][1]]],Tt,.085);T.restore(),Gt(T,"Yours. Draw here",b[0],b[1]+b[2]+26,16,ft),Gt(T,"The network\u2019s",x[0],x[1]+x[2]+26,16,ft)}h.paint(T,x[0],x[1],x[2],x[2],i,{deep:x[2]*.044,lo:.36,hi:.98,far:x[2]*.03})},down(T,b){let[x,S,m]=this.boxes()[0];T<x||b<S||T>x+m||b>S+m||(p&&(s=[],p=!1,r=Ch(y++)),u=[[(T-x)/m,(b-S)/m]],s.push(u),A())},move(T,b){if(!u)return;let[x,S,m]=this.boxes()[0],g=[pe((T-x)/m),pe((b-S)/m)],I=u[u.length-1];Math.hypot(g[0]-I[0],g[1]-I[1])>.008&&(u.push(g),A())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],A(),r=Ch(y++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function Tv(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,w=u/n|0,P=[];return p&&P.push(u-1),p<n-1&&P.push(u+1),w&&P.push(u-n),w<n-1&&P.push(u+n),P}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let w=d[u];a+=2;let P=1,y=0;for(s[0]=u,i[u]=a;P;){let h=t[s[--P]];for(let M=0;M<h.length;M++){let C=h[M];if(i[C]>=a)continue;let E=d[C];if(E===w)i[C]=a,s[P++]=C;else if(!E&&(i[C]=a+1,r[y++]=C,y>=p))return y}}return y}let c=(d,u)=>{let p=d[u],w=[u],P=new Set(w);for(let y of w)for(let h of t[y])d[h]===p&&!P.has(h)&&(P.add(h),w.push(h));return w};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let w=null;for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(w=(w||[]).concat(c(d,P)));return d[u]=0,w},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let w=o(d,u,1)>0;if(!w)for(let P of t[u])d[P]===-p&&!o(d,P,1)&&(w=!0);return d[u]=0,w},at:r}}function Av(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),w={n:0,w:0,kids:null,c:i,end:0},P=0;function y(C,E){let A=[],R=-2;for(let D=0;D<c;D++)if(p[D]===-E&&d(p,D,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:E}];return}for(let D=0;D<c;D++)p[D]===E&&d(p,D,2)===1&&(R=R===-2||R===u[0]?u[0]:-1);for(let D=0;D<c;D++){if(p[D]||R!==-2&&R!==D)continue;p[D]=E;let _=d(p,D,5),v=0;if(_>1){let T=D%l,b=D/l|0,x=Math.min(T,b,l-1-T,l-1-b),S=0;for(let m of f[D])if(p[m]===-E){S++;let g=d(p,m,4);v+=g===1?.22:g===2?.12:g===3?.05:0}else p[m]===E&&S++;if(S?v+=.04:v-=x?0:.2,v+=_>3?.03:_<3?-.06:0,C.c>=0){let m=Math.abs(C.c%l-T)+Math.abs((C.c/l|0)-b);v+=m<3?.06:m<4?.03:0}x||(v-=.05),A.push({n:0,w:0,kids:null,c:D,p:v,end:0})}p[D]=0}C.kids=A,A.length||(C.end=-E)}function h(C,E){let A=-1;for(let R=0;R<c*1.5;R++){if(E>=0&&d(p,E,2)===1)return C;if(A>=0){let _=f[A];for(let v=0;v<_.length;v++)if(p[_[v]]===-C&&d(p,_[v],2)===1)return C}let D=-1;if(E>=0){let _=f[E],v=-1;for(let T=0;T<_.length;T++)if(p[_[T]]===C){let b=d(p,_[T],3);if(b===1){D=u[0];break}b===2&&s()<.5&&(v=u[s()*2|0])}if(D>=0){if(p[D]=C,d(p,D,2)<2)return-C}else{if(v<0&&s()<.5){let T=d(p,E,3);T<4&&(v=u[s()*T|0])}v>=0&&!p[v]&&(p[v]=C,d(p,v,2)<2?p[v]=0:D=v)}}if(D<0){let _=0;for(;_<9;_++){let v=s()*c|0;if(!p[v]){if(p[v]=C,d(p,v,2)<2){p[v]=0;continue}D=v;break}}if(D<0)return R&1?C:-C}A=E,E=D,C=-C}return 0}function M(){p.set(e);let C=w,E=t,A=0,R=[w];for(;;){if(C.kids||y(C,E),C.end){A=C.end;break}let _=null,v=-1e9,T=Math.log(C.n+1);for(let b of C.kids){let x=b.n?b.w/b.n+r*Math.sqrt(T/b.n)+o*b.p/(1+b.n*.1):a+o*b.p+s()*.01;x>v&&(v=x,_=b)}if(R.push(_),p[_.c]=E,_.end){A=_.end;break}if(E=-E,!_.n){A=h(E,_.c);break}C=_}let D=t;for(let _=0;_<R.length;_++){let v=R[_];v.n++,_&&(v.w+=A===D?1:A?0:.5,D=-D)}P++}return{run(C){for(let E=0;E<C;E++)M()},get count(){return P},get kids(){return w.kids||[]},get size(){return w.n},get move(){let C=null;for(let E of w.kids||[])(!C||E.n>C.n)&&(C=E);return C}}}function xd(n){let e=n.preview?7:9,t=Tv(e),i=[150,600,2500,9e3,26e3],s=Mt(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,w,P=-1,y=new Float32Array(t.n),h=.5,M=0,C=0,E=0,A=!1,R=-1,D=0,_=[];function v(){f=new Int8Array(t.n),d=[],u=1,p=null,w=null,R=-1,h=.5,M=0,C=n.preview?.3:0,y.fill(0),_=[]}v();let T=m=>[c+m%e*o,l+(m/e|0)*o],b=(m,g)=>{let I=Math.round((m-c)/o),L=Math.round((g-l)/o);return I<0||L<0||I>=e||L>=e||Math.hypot(c+I*o-m,l+L*o-g)>o*.75?-1:L*e+I},x=()=>{_=[];let m=new Set;for(let g=0;g<t.n;g++)if(f[g]&&t.breath(f,g,2)===1){let I=t.at[0];m.has(I)||(m.add(I),_.push(I))}};function S(m,g){if(!t.legal(f,m,g))return!1;let I=t.takes(f,m,g);return f[m]=g,R=m,d.push({c:m,who:g,t:0,turn:s()*6}),u=-g,C=0,p=null,I?(w={who:g,t:0,hit:new Set(I)},_=[],n.preview||(g===1&&(E=Math.min(E+1,i.length-1)),n.tell?.(g===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(x(),d.length>t.n-6&&(w={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(m,g){r=m,a=g;let I=n.preview,L=a>r;o=(I?r*.8:L?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(I?a/2:a/2+(L?22:a<500?4:18))-o*(e-1)/2},step(m){D+=m;for(let W of d)W.t+=m;let g=p?.move?.n||1,I=1-Math.exp(-10*m),L=new Float32Array(t.n);if(p)for(let W of p.kids)L[W.c]=W.n/g;for(let W=0;W<t.n;W++)y[W]+=(L[W]-y[W])*I;if(w){w.t+=m,n.preview&&w.t>3&&v();return}if(!n.preview&&u===1)return;C+=m,p||=Av(t,f,u,R,s);let U=n.preview?500:i[E],F=performance.now(),k=n.preview?1.4:9;for(;p.count<U*pe(C/.8)&&performance.now()-F<k;)p.run(4);let B=p.move;M=p.count,B&&B.n&&u===-1&&(h=B.w/B.n),C>.95&&(p.count>=U||C>4)&&(B?S(B.c,u):w={who:0,t:0,hit:new Set})},draw(m){let g=o*(e-1),I=o*.65;m.save(),m.shadowColor="rgba(12,13,18,.20)",m.shadowBlur=o*.6*(n.preview?1:1.2),m.shadowOffsetX=o*.18,m.shadowOffsetY=o*.26,m.fillStyle="#fff",m.fillRect(c-I,l-I,g+I*2,g+I*2),m.restore(),m.strokeStyle="rgba(11,12,13,.42)",m.lineWidth=Math.max(.75,o*.018),m.beginPath();for(let F=0;F<e;F++)m.moveTo(c,l+F*o),m.lineTo(c+g,l+F*o),m.moveTo(c+F*o,l),m.lineTo(c+F*o,l+g);m.stroke(),m.fillStyle="rgba(11,12,13,.55)";let L=e===9?[2,6]:[2,4];for(let F of L)for(let k of L)m.beginPath(),m.arc(c+F*o,l+k*o,o*.055,0,7),m.fill();m.beginPath(),m.arc(c+g/2,l+g/2,o*.055,0,7),m.fill();for(let F=0;F<t.n;F++)if(y[F]>.03&&!f[F]){let[k,B]=T(F);m.fillStyle=`rgba(11,12,13,${.18+.4*y[F]})`,m.beginPath(),m.arc(k,B,o*.27*Math.sqrt(y[F]),0,7),m.fill()}for(let F of _){let[k,B]=T(F);m.strokeStyle=Tt,m.lineWidth=Math.max(1.2,o*.045),m.beginPath(),m.arc(k,B,o*.2,0,7),m.stroke()}let U=o*.475;for(let F of d){let[k,B]=T(F.c),G=Math.max(0,1-F.t/.16)**2*.9,V=Math.min(1,F.t/.07);if(w?.hit.has(F.c)&&w.t>.35){let Y=pe((w.t-.35)/.9);G=Y*Y*1.6,V=1-Y*Y,B-=o*Y*Y*.9}m.globalAlpha=V,At(m,F.who===1?"slate":"shell",k,B,U*(1+G*.12),0+G*.5),F.c===R&&!w&&(m.fillStyle=F.who===1?"#f6f6f4":ft,m.beginPath(),m.arc(k,B,o*.075,0,7),m.fill()),m.globalAlpha=1}!n.preview&&!w&&u===1&&P>=0&&!f[P]&&t.legal(f,P,1)&&(m.globalAlpha=.45,zt(m,"slate",...T(P),U),m.globalAlpha=1)},down(m,g){if(A=!w,w){w.t>.6&&(v(),n.tell?.("",0));return}P=b(m,g)},move(m,g){P=b(m,g)},out(){P=-1},up(){A&&!w&&u===1&&P>=0&&(S(P,1)?n.touch&&(P=-1):f[P]||n.tell?.("That stone would have no space around it",2500)),A=!1},key(m,g){if(!g)return;P<0&&(P=t.n>>1);let I=P%e,L=P/e|0;m==="ArrowLeft"&&I&&P--,m==="ArrowRight"&&I<e-1&&P++,m==="ArrowUp"&&L&&(P-=e),m==="ArrowDown"&&L<e-1&&(P+=e),(m==="Enter"||m===" ")&&(w?v():u===1&&S(P,1))},read:()=>[`${Math.round(h*100)}%`,M?`chance it wins, after trying ${M.toLocaleString("en-US")} games`:"chance it wins"],restart:v,peek:()=>({stones:d.length,turn:u,over:w?.who,looked:M,level:E,X:c,Y:l,u:o})}}var Pt=100,Pr=40,Ut=4.6,yn=6.6,Qn=15,Ph=260;function Rv(n,e=Math.random){let t={x:Pt/2,y:n/2,vx:0,vy:0},i=[{x:Pt/2,y:n-16,vx:0,vy:0,tx:Pt/2,ty:n-16,max:420},{x:Pt/2,y:16,vx:0,vy:0,tx:Pt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Pt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,w=Ut,P=Pt-Ut,y=[[t.x,t.y]],h=t.x,M=t.y,C=t.vx,E=p;for(let A=0;A<7&&E>0;A++){let R=C>0?(P-h)/C:C<0?(w-h)/C:1e9,D=Math.min(R,E);h+=C*D,M+=t.vy*D,E-=D,y.push([h,M]),D===R&&(C=-C)}return{x:h,y:M,t:p,pts:y}}function f(u){let p=Math.max(1,Math.ceil(u*600)),w=u/p;for(let y=0;y<p&&!s;y++){i.forEach((R,D)=>{let _=D?yn:n/2+yn,v=D?n/2-yn:n-yn,T=pe(R.tx,yn,Pt-yn)-R.x,b=pe(R.ty,_,v)-R.y,x=Math.hypot(T,b),S=Math.min(R.max,x*42),m=x?S/x:0;R.vx=T*m,R.vy=b*m,R.x+=R.vx*w,R.y+=R.vy*w});let h=Math.exp(-.22*w);t.vx*=h,t.vy*=h,t.x+=t.vx*w,t.y+=t.vy*w;for(let R of i){let D=t.x-R.x,_=t.y-R.y,v=Math.hypot(D,_)||1e-6,T=Ut+yn;if(v<T){let b=D/v,x=_/v,S=(t.vx-R.vx)*b+(t.vy-R.vy)*x;t.x=R.x+b*T,t.y=R.y+x*T,S<0&&(t.vx-=1.86*S*b,t.vy-=1.86*S*x,o++)}}let M=Math.abs(t.x-Pt/2)<Pr/2-Ut*.55;t.x<Ut&&(t.x=Ut,t.vx=Math.abs(t.vx)*.94),t.x>Pt-Ut&&(t.x=Pt-Ut,t.vx=-Math.abs(t.vx)*.94),M||(t.y<Ut&&t.y>-Ut&&(t.y=Ut,t.vy=Math.abs(t.vy)*.94),t.y>n-Ut&&t.y<n+Ut&&(t.y=n-Ut,t.vy=-Math.abs(t.vy)*.94));let C=t.x<Qn?Qn:t.x>Pt-Qn?Pt-Qn:0,E=t.y<Qn?Qn:t.y>n-Qn?n-Qn:0;if(C&&E&&!M){let R=t.x-C,D=t.y-E,_=Math.hypot(R,D)||1e-6,v=Qn-Ut;if(_>v){let T=R/_,b=D/_,x=t.vx*T+t.vy*b;t.x=C+T*v,t.y=E+b*v,x>0&&(t.vx-=1.94*x*T,t.vy-=1.94*x*b)}}for(let R of i){let D=Math.hypot(t.x-R.x,t.y-R.y),_=Ut+yn;D<_-.05&&(R.x-=(t.x-R.x)/(D||1)*(_-D),R.y-=(t.y-R.y)/(D||1)*(_-D))}let A=Math.hypot(t.vx,t.vy);A>Ph&&(t.vx*=Ph/A,t.vy*=Ph/A),t.y<-Ut*1.6&&(s=1),t.y>n+Ut*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Pt-t.x)<Qn&&Math.min(t.y,n-t.y)<Qn?a+u:0}function d(u,p,w,P){let y=i[u],h=u?1:-1,M=u?15:n-15,C=u?t.y<n/2:t.y>n/2,E=t.vy*h<-4,A=Math.hypot(t.vx,t.vy);y.max=it(52,175,p),P.wait=(P.wait||0)-w;let R=E?l(M+h*2):null;if(P.wait<=0){P.wait=it(.34,.09,p);let D=(e()+e()-1)*it(21,10,p)*pe(A/100,.35,2.1);P.see=R&&R.t<1.6?pe((p<.3&&R.pts.length>2?t.x:R.x)+D,16,Pt-16):null}if(P.path=R&&R.t<2.2?R.pts:null,C&&(A<it(70,130,p)||!E&&A<60)&&(t.y-y.y)*h>-1){let D=P.aim??=(e()<.5?-1:1)*Pr*(.12+e()*.2),_=P.bank??=e()<.45?e()<.5?-1:1:0,v=_?_>0?2*(Pt-Ut)-Pt/2:2*Ut-Pt/2:Pt/2+D,T=u?n:0,b=v-t.x,x=T-t.y,S=Math.hypot(b,x),m=.05,g=t.x+t.vx*m,I=t.y+t.vy*m,L=g-b/S*(Ut+yn+3),U=I-x/S*(Ut+yn+3);Math.hypot(y.x-L,y.y-U)<5||P.go>0?(y.max=it(130,235,p),P.go=(P.go>0?P.go:.22)-w,y.tx=g+b/S*8,y.ty=I+x/S*8):(y.tx=L,y.ty=U)}else P.aim=P.bank=void 0,P.go=0,C&&(t.y-y.y)*h<0?(y.tx=t.x+(t.x>Pt/2?-13:13),y.ty=M-h*9):E&&P.see!=null?(y.tx=P.see,y.ty=M):(y.tx=Pt/2+(t.x-Pt/2)*.35,y.ty=M+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function vd(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,w=[],P=0,y=Mt(n.preview?11:Date.now()&65535),h=[{},{}],M={},C=5,E=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(A,R,D){let _=a?.H;e=A,t=R;let v=n.preview,T=v?t*.05:t>e?148:t<500?14:132,b=v?t*.05:t<500?14:t>e?60:56,x=!v&&e>t*1.1;this.lay=x;let S=x?e-(t<500?n.edge*2+234:300):t-T-b,m=x?t-T-b:e-(v?e*.18:36),g=pe(S/m*100,128,178);i=Math.min(m/100,S/g),g=Math.round(g),x?(s=e/2-i*g/2+(t<500?17:0),r=T+(t-T-b-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-b-i*g)/2),(!a||Math.abs(_-g)>1)&&(a=Rv(g,y),E())},to(A,R){return this.lay?[s+(a.H-R)*i,r+A*i]:[s+A*i,r+R*i]},from(A,R){return this.lay?[(R-r)/i,a.H-(A-s)/i]:[(A-s)/i,(R-r)/i]},step(A){if(p=Math.max(0,p-A*2.2),c){c+=A,n.preview&&c>2&&E();return}let R=n.preview?.72:pe(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=A,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,R,A,h[1]),n.preview)a.play(0,.66,A,h[0]);else{let _=a.m[0],v=95*A;if(M.ArrowLeft||M.ArrowRight||M.ArrowUp||M.ArrowDown){let T=(M.ArrowRight?1:0)-(M.ArrowLeft?1:0),b=(M.ArrowDown?1:0)-(M.ArrowUp?1:0);this.lay&&([T,b]=[b,-T]),_.tx=pe(_.x+T*v*2.4,yn,Pt-yn),_.ty=pe(_.y+b*v*2.4,a.H/2+yn,a.H-yn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===C||o[1]===C)){c=.001;let _=o[0]===C;_&&f++,n.preview||n.tell?.(_?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(A),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let D=h[1].path;D?(w=D,P=1):P=Math.max(0,P-A*5)},draw(A){let R=this.lay,D=(R?a.H:100)*i,_=(R?100:a.H)*i,v=i*Qn;A.save(),A.shadowColor="rgba(12,13,18,.20)",A.shadowBlur=i*9,A.shadowOffsetX=i*2.4,A.shadowOffsetY=i*3.4,A.fillStyle="#fff",A.beginPath(),A.roundRect?A.roundRect(s,r,D,_,v):A.rect(s,r,D,_),A.fill(),A.restore();let T=(x,S,m,g,I)=>{let[L,U]=this.to(x,S),F=R?Math.PI/2:0;A.beginPath(),A.arc(L,U,m*i,g+F,I+F),A.stroke()},b=(x,S,m,g)=>{A.beginPath(),A.moveTo(...this.to(x,S)),A.lineTo(...this.to(m,g)),A.stroke()};A.strokeStyle="rgba(11,12,13,.16)",A.lineWidth=Math.max(1,i*.4),b(0,a.H/2,Pt,a.H/2),T(Pt/2,a.H/2,13,0,7),T(Pt/2,0,Pr/2,0,Math.PI),T(Pt/2,a.H,Pr/2,Math.PI,Math.PI*2),A.lineCap="butt",A.lineWidth=Math.max(2,i*1.5);for(let[x,S]of[[0,0],[a.H,1]]){A.strokeStyle=p>0&&a.goal===(S?-1:1)?Tt:ft;let m=x?-.6:.6;b(Pt/2-Pr/2,x+m,Pt/2+Pr/2,x+m)}if(P>0&&!a.goal&&w.length>1){A.globalAlpha=P*.75,A.strokeStyle=Tt,A.lineWidth=Math.max(1,i*.36),A.lineJoin="round",A.beginPath(),w.forEach((S,m)=>m?A.lineTo(...this.to(...S)):A.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:S))),A.stroke();let x=w[w.length-1];A.beginPath(),A.arc(...this.to(...x),i*1.3,0,7),A.stroke(),A.globalAlpha=1}for(let x=0;x<d.length-1;x+=2){let S=x/d.length;A.fillStyle=`rgba(11,12,13,${S*S*.13})`,A.beginPath(),A.arc(...this.to(...d[x]),Ut*i*it(.5,.95,S),0,7),A.fill()}a.p.y>-Ut*1.5&&a.p.y<a.H+Ut*1.5&&At(A,"disc",...this.to(a.p.x,a.p.y),Ut*i,0),a.m.forEach((x,S)=>{let[m,g]=this.to(x.x,x.y);At(A,S?"chalk":"plate",m,g,yn*i,.05),At(A,S?"pearl":"steel",m,g,yn*i*.44,.1)})},down(A,R){if(c){c>.7&&(E(),n.tell?.("",0));return}u=!0,this.move(A,R)},move(A,R){if(n.touch&&!u)return;let[D,_]=this.from(A,R-(n.touch?34:0));a.m[0].tx=D,a.m[0].ty=_},up(){u=!1},key(A,R){M[A]=R,R&&c>.7&&(A==="Enter"||A===" ")&&E()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){E()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Cv(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let w=c[u],P=c[u+1],y=c[p],h=c[(p+1)%e],M=t[w][y]+t[P][h]-t[w][P]-t[y][h];M<l&&(l=M,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let w=c[(p+e-1)%e],P=c[p],y=c[(p+u-1)%e],h=c[(p+u)%e],M=t[w][P]+t[y][h]-t[w][h];for(let C=0;C<e-u-1;C++){let E=c[(p+u+C)%e],A=c[(p+u+C+1)%e],R=Math.min(t[E][P]+t[y][A],t[E][y]+t[P][A])-t[E][A]-M;R<l&&(l=R,d=[p,u,C,t[E][P]+t[y][A]>t[E][y]+t[P][A]])}}if(d){let[u,p,w,P]=d,y=Array.from({length:p},(M,C)=>c[(u+C)%e]),h=Array.from({length:e-p},(M,C)=>c[(u+p+C)%e]);return P&&y.reverse(),h.splice(w+1,0,...y),h}if(f){let u=c.slice(),[p,w]=f;for(let P=p+1,y=w;P<y;P++,y--)[u[P],u[y]]=[u[y],u[P]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):yd(e,l);p=r(p);let w=i(p);w<d-1e-9&&(d=w,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var yd=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function Iv(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function _d(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,w=0,P=9,y=null,h=[],M=0,C=0,E=Mt(u+1),A=b=>[s[0]+r[b][0]*s[2],s[1]+r[b][1]*s[3]];function R(){let b=n.preview?18:e[d],x=s[2]/s[3];r=Iv(b,x,1,E).map(([S,m])=>[S/x,m]),a=Cv(r.map(([S,m])=>[S*x,m])),o=[],l=0,f=null,w=0,M=0,h=[],n.preview?y=yd(b,E):f=a.best(26,E)}let D=(b,x)=>{let S=-1,m=Math.max(26,P*2.4);for(let g=0;g<r.length;g++){let[I,L]=A(g),U=Math.hypot(I-b,L-x);U<m&&(m=U,S=g)}return S};function _(b,x){if(l||b<0)return;let S=o.indexOf(b);S<0?(o.push(b),o.length===r.length&&v()):!x&&S===o.length-1?o.pop():x||(o.length=S+1)}function v(){l=.001;let b=a.long(o),x=a.long(f);C=Math.max(0,(b/x-1)*100);let S=C<.05;S&&(d=Math.min(d+1,e.length-1)),n.tell?.(S?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let m=(1-x/b)*100;return`${m<1?m.toFixed(1):Math.round(m)}% shorter`}),12e3)}function T(b,x,S,m,g=!0){let I=(L,U)=>{b.beginPath(),x.forEach(([F,k],B)=>B?b.lineTo(F+L,k+U):b.moveTo(F+L,k+U))};if(b.lineCap=b.lineJoin="round",g)for(let[L,U]of[[2.6,.05],[1.5,.07]])I(m*1.1,m*1.7),b.strokeStyle=`rgba(12,13,18,${U})`,b.lineWidth=m*L,b.stroke();I(0,0),b.strokeStyle=S,b.lineWidth=m,b.stroke()}return{size(b,x){t=b,i=x;let S=n.preview,m=s[2]/s[3],g=S?t*.13:i>t?34:Math.max(60,t*.12),I=S?i*.13:i>t?156:i<500?84:128,L=S?i*.13:i<500?52:84;s=[g,I,t-g*2,i-I-L],P=S?t*.024:pe(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/m-1)>.05)&&R()},step(b){if(l&&(l+=b),!n.preview)return;for(let F of h)F.t+=b/.32;if(h.length&&h[0].t<1||(h=[],w-=b,w>0))return;let x=a.better(y);if(!x){if(f){R();return}f=y,w=3.2;return}let S=(F,k)=>F<k?`${F},${k}`:`${k},${F}`,m=F=>new Set(F.map((k,B)=>S(k,F[(B+1)%F.length]))),g=m(y),I=m(x),L=[...g].filter(F=>!I.has(F)).map(F=>F.split(",").map(Number)),U=[...I].filter(F=>!g.has(F)).map(F=>F.split(",").map(Number));for(let[F,k]of U){let B=L.findIndex(Y=>Y.includes(F)||Y.includes(k));B<0&&(B=0);let W=L.splice(B,1)[0]||[F,k],G=W.includes(F)?F:k,V=G===F?k:F;h.push({keep:G,from:W[0]===G?W[1]:W[0],to:V,t:0,id:S(F,k)})}y=x,w=.1,M++},draw(b){let x=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let S=new Set(h.map(g=>g.id)),m=f?Tt:ft;y.forEach((g,I)=>{let L=y[(I+1)%y.length];S.has(g<L?`${g},${L}`:`${L},${g}`)||T(b,[A(g),A(L)],m,x)});for(let g of h){let I=pe(g.t),L=I*I*(3-2*I),U=A(g.from),F=A(g.to);T(b,[A(g.keep),[it(U[0],F[0],L),it(U[1],F[1],L)]],m,x)}}else{let S=l?[...o,o[0]]:o,m=S.map(A);if(l>.35&&C>=.05){let g=pe((l-.35)/1.3),I=[...f,f[0]].map(A),L=g*(I.length-1),U=I.slice(0,Math.floor(L)+1);if(L%1){let F=I[Math.floor(L)],k=I[Math.floor(L)+1];U.push([it(F[0],k[0],L%1),it(F[1],k[1],L%1)])}m.length>1&&T(b,m,"rgba(11,12,13,.30)",x,!1),T(b,U,Tt,x*1.15)}else m.length&&!l&&m.push(c),m.length>1&&T(b,m,l&&C<.05?Tt:ft,x)}r.forEach((S,m)=>{let[g,I]=A(m),L=!n.preview&&!l&&m===o[0]&&o.length>1;At(b,L?"steel":"black",g,I,P*(n.preview||o.includes(m)||l?1:1.12))})},down(b,x){if(c=[b,x],l){l>.8&&(R(),n.tell?.("",0));return}p=!0,_(D(b,x))},move(b,x){c=[b,x],p&&_(D(b,x),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=A(o[o.length-1]))},key(b,x){if(!x||l){x&&l>.8&&(b==="Enter"||b===" ")&&R();return}if(b==="ArrowLeft"&&o.length)o.pop(),c=o.length?A(o[o.length-1]):c;else if(b==="ArrowRight"||b==="ArrowUp"||b==="ArrowDown"||b==="Enter"||b===" "){let S=o.length?r[o[o.length-1]]:[0,0],m=-1,g=9;r.forEach((I,L)=>{let U=Math.hypot(I[0]-S[0],I[1]-S[1]);!o.includes(L)&&U<g&&(g=U,m=L)}),_(m),m>=0&&(c=A(m))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){R(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:d,tries:M,xy:r.map((b,x)=>A(x).map(Math.round)),top:f})}}var Lh=5.6,Lr=3.4,Md=3.4;function Hl(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,E)=>{if(E===o)return;let A=Math.cos(C[2]),R=Math.sin(C[2]),D=r*R-a*A;if(Math.abs(D)<1e-6)return;let _=((C[0]-t)*R-(C[1]-i)*A)/D,v=((C[0]-t)*a-(C[1]-i)*r)/D;_>1e-4&&_<u&&Math.abs(v)<Lh&&(u=_,p=["m",E])});let w=(C,E,A,R)=>{let D=C-t,_=E-i,v=D*r+_*a,T=D*D+_*_-A*A,b=v*v-T;if(b<0)return;let x=v-Math.sqrt(b);x>1e-4&&x<u&&(u=x,p=R)};for(let C of n.balls)w(C[0],C[1],Lr,["b"]);if(w(...n.goal,Md,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let P=n.m[p[1]],y=Math.cos(P[2]),h=Math.sin(P[2]),M=2*(r*y+a*h);r=M*y-r,a=M*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Pv=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},zl=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=pe(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Lv(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[it(.2,.8,i())*n,0,Math.PI/2]:[0,it(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let P=0;P<=t&&c;P++){c=!1;for(let y=0;y<40;y++){let h;if(P)h=[it(9,n-9,i()),it(9,e-9,i())];else{let E=it(.3,.85,i());h=r?[a[0],E*e]:[E*n,a[1]]}let M=o[o.length-1];if(!(Math.hypot(h[0]-M[0],h[1]-M[1])<34)){if(P){let E=o[o.length-2],A=Math.atan2(M[1]-E[1],M[0]-E[0]),R=Math.atan2(h[1]-M[1],h[0]-M[0]),D=Math.abs(Math.atan2(Math.sin(R-A),Math.cos(R-A)));if(D<.75||D>2.5)continue}if(!(o.some((E,A)=>A&&A<o.length-1&&zl(E,M,h)<13)||o.slice(0,-1).some((E,A)=>zl(h,E,o[A+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((P,y)=>[P[0],P[1],Pv(o[y],P,o[y+2])]),d=[],u=o.slice(1).map((P,y)=>[o[y],P]),p=P=>u.every(([y,h])=>zl(P,y,h)>Lr+3.2)&&f.every(y=>Math.hypot(y[0]-P[0],y[1]-P[1])>Lh+Lr+2.5)&&d.every(y=>Math.hypot(y[0]-P[0],y[1]-P[1])>Lr*2+2)&&Math.hypot(l[0]-P[0],l[1]-P[1])>13&&P[0]>6&&P[1]>6&&P[0]<n-6&&P[1]<e-6;for(let P=0;P<f.length-1&&c;P++)for(let y=P+2;y<=f.length;y++){let h=f[P],M=y===f.length?l:f[y];if(d.some(E=>zl(E,h,M)<Lr*.6))continue;let C=!1;for(let E=0;E<30&&!C;E++){let A=it(.25,.75,i()),R=[it(h[0],M[0],A),it(h[1],M[1],A)];p(R)&&(d.push(R),C=!0)}!C&&y===f.length&&(c=!1)}if(!c)continue;for(let P=0;P<60&&d.length<t+2;P++){let y=[it(7,n-7,i()),it(7,e-7,i())];p(y)&&d.push(y)}let w={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(P=>P[2])};if(Hl(w).lit){for(let P=0;P<40;P++)if(w.m.forEach((y,h)=>{y[2]=w.answer[h]+(i()<.5?-1:1)*it(.35,1.2,i())}),!Hl(w).lit)return w}}return null}function bd(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,w=0,P=0,y=null,h=null,M=Mt(n.preview?8:Date.now()&65535);function C(){o=null;for(let v=n.preview?3:e[Math.min(c,e.length-1)];!o;v=Math.max(1,v-1))o=Lv(E.W,E.H,v,M);u=0,d=0,l=-1,p=0,P=0,y=o.m.map(v=>v[2]),h=Hl(o)}let E={W:100,H:100},A=(v,T)=>[r+v*s,a+T*s],R=(v,T)=>{let b=-1,x=15;return o.m.forEach((S,m)=>{let g=Math.hypot(S[0]-(v-r)/s,S[1]-(T-a)/s);g<x&&(x=g,b=m)}),b},D=v=>{let T=o.m[v],b=o.answer[v],x=Math.atan2(Math.sin(T[2]-b),Math.cos(T[2]-b));Math.abs(x)<.022?T[2]=b:Math.abs(Math.abs(x)-Math.PI)<.022&&(T[2]=b+Math.PI)};return{size(v,T){t=v,i=T;let b=n.preview,x=b?0:i>t?14:Math.max(24,t*.05),S=b?0:i>t?148:i<500?14:132,m=b?0:i<500?14:56,g=!b&&i<500?Math.max(x,n.edge+117):x,I=t-g*2,L=i-S-m,U=Math.min(I,L)/100,F=Math.round(Math.min(I/U,190)),k=Math.round(Math.min(L/U,190)),B=o&&Math.abs(F-E.W)<3&&Math.abs(k-E.H)<3;s=Math.min(I/F,L/k),r=(t-F*s)/2+(!b&&i<500?17:0),a=S+(L-k*s)/2,B||(E.W=F,E.H=k,C())},step(v){if(w+=v,n.preview&&!u){P+=v;let T=Math.floor(P/1.7),b=pe((P-T*1.7)/1.25);if(T<o.m.length){let x=b*b*(3-2*b),S=Math.atan2(Math.sin(o.answer[T]-y[T]),Math.cos(o.answer[T]-y[T]));o.m[T][2]=y[T]+S*x+Math.sin(b*Math.PI)*.12*(1-b)}}h=Hl(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-v*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=v,n.preview&&u>3.2&&C())},draw(v){let{m:T,balls:b,goal:x}=o;v.fillStyle="#1b1d20",n.preview?v.fillRect(0,0,t,i):v.fillRect(r,a,o.W*s,o.H*s),v.save(),n.preview||(v.beginPath(),v.rect(r,a,o.W*s,o.H*s),v.clip());let[S,m]=A(...x),g=Md*s;if(d>.01){let G=g*14;v.globalAlpha=d,Yf(v,S,m,G),v.globalAlpha=1}v.lineJoin="miter",v.lineCap="butt";for(let[G,V]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])v.strokeStyle=`rgba(255,255,255,${V})`,v.lineWidth=s*G,v.lineJoin="round",v.beginPath(),h.pts.forEach((Y,se)=>se?v.lineTo(...A(...Y)):v.moveTo(...A(...Y))),v.stroke();let I=Lr*s;for(let G of b)At(v,"stone",...A(...G),I);At(v,"pearl",S,m,g),d>.01&&(v.globalAlpha=d,zt(v,"lamp",S,m,g),v.globalAlpha=1);for(let G=0;G<T.length;G++)_(v,T[G],G===l||!n.preview&&!n.touch&&G===p&&l<0);v.strokeStyle="#fff",v.lineWidth=Math.max(1.4,s*.62),v.lineCap="round",v.beginPath(),h.pts.forEach((G,V)=>V?v.lineTo(...A(...G)):v.moveTo(...A(...G))),v.stroke();let L=h.pts[h.pts.length-1];if(!h.lit){let[G,V]=A(...L),Y=v.createRadialGradient(G,V,0,G,V,s*4);Y.addColorStop(0,"rgba(255,255,255,.5)"),Y.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=Y,v.fillRect(G-s*4,V-s*4,s*8,s*8)}for(let G=0;G<T.length;G++)zt(v,"steel",...A(T[G][0],T[G][1]),s*1.15);v.fillStyle="#e4e5e6";let[U,F,k]=o.lamp,[B,W]=A(U,F);v.save(),v.translate(B,W),v.rotate(k),v.fillRect(-s,-s*2.6,s*3.4,s*5.2),v.restore(),v.restore()},down(v,T){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=R(v,T),l>=0){p=l;let b=o.m[l];f=[Math.atan2(T-a-b[1]*s,v-r-b[0]*s),b[2]],this.last=[v,T]}},move(v,T){if(l<0){let F=R(v,T);F>=0&&(p=F);return}let b=o.m[l],x=r+b[0]*s,S=a+b[1]*s,m=v-x,g=T-S;if(Math.hypot(m,g)<7){f=[Math.atan2(g,m),b[2]];return}let L=Math.atan2(g,m),U=Math.atan2(Math.sin(L-f[0]),Math.cos(L-f[0]));b[2]=f[1]+U,D(l)},up(){l=-1},key(v,T){if(T){if(u){(v==="Enter"||v===" ")&&C();return}v==="Enter"||v===" "||v==="ArrowUp"||v==="ArrowDown"?p=(p+(v==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=v==="ArrowLeft"?-.012:.012,D(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(v=>[...A(v[0],v[1]).map(Math.round),+v[2].toFixed(3)]),answer:o.answer,s})};function _(v,[T,b,x],S){let[m,g]=A(T,b),I=Lh*s,L=Math.max(2,s*1.05);v.save(),v.translate(m,g),S&&(v.strokeStyle="rgba(255,255,255,.4)",v.lineWidth=1,v.beginPath(),v.arc(0,0,I*1.35,0,7),v.stroke()),v.save(),v.translate(s*.9,s*1.5),v.rotate(x),v.lineCap="round";for(let[k,B]of[[3.2,.05],[2,.09],[1.1,.12]])v.strokeStyle=`rgba(12,13,18,${B})`,v.lineWidth=L*k,v.beginPath(),v.moveTo(-I,0),v.lineTo(I,0),v.stroke();v.restore(),v.rotate(x);let U=Math.cos(x)>=0?1:-1,F=v.createLinearGradient(0,-L/2*U,0,L/2*U);for(let[k,B]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(k,B);v.fillStyle=F,v.fillRect(-I,-L/2,I*2,L),v.fillStyle="#e4e5e6",v.fillRect(-I-L*.35,-L*.7,L*.7,L*1.4),v.fillRect(I-L*.35,-L*.7,L*.7,L*1.4),v.restore()}}var Sa=" abcdefghijklmnopqrstuvwxyz.,\u2019",Jt=Sa.length,Vn=14,Bi=10,Cn=144,hs=Vn*Bi,wa=Jt*Bi+hs*Cn+Cn+Cn*Jt+Jt,Dv=Ni.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Dr=Uint8Array.from(Dv,n=>Sa.indexOf(n));function Fv(n){let e=Mt(n),t=new Float32Array(wa),i=new Float32Array(wa),s=new Float32Array(wa),r=new Float32Array(wa),a=new Float32Array(hs),o=new Float32Array(Cn),c=new Float32Array(Cn),l=new Float32Array(hs),f=new Float32Array(Jt),d=Jt*Bi,u=d+hs*Cn,p=u+Cn,w=p+Cn*Jt,P=0,y=0,h=new Uint8Array(Vn);for(let E=0;E<d;E++)t[E]=mn(e)*.5;for(let E=d;E<u;E++)t[E]=mn(e)*.14;for(let E=p;E<w;E++)t[E]=mn(e)*.05;function M(E,A,R=1){for(let v=0;v<Vn;v++){let T=E[A+v]*Bi;for(let b=0;b<Bi;b++)a[v*Bi+b]=t[T+b]}for(let v=0;v<Cn;v++){let T=t[u+v],b=d+v*hs;for(let x=0;x<hs;x++)T+=t[b+x]*a[x];o[v]=Math.tanh(T)}let D=-1e9;for(let v=0;v<Jt;v++){let T=t[w+v],b=p+v*Cn;for(let x=0;x<Cn;x++)T+=t[b+x]*o[x];f[v]=T/R,f[v]>D&&(D=f[v])}let _=0;for(let v=0;v<Jt;v++)_+=f[v]=Math.exp(f[v]-D);for(let v=0;v<Jt;v++)f[v]/=_;return f}function C(E=32){r.fill(0);for(let _=0;_<E;_++){let v=e()*(Dr.length-Vn-1)|0,T=Dr[v+Vn];for(let x=0;x<Vn;x++)h[x]=e()<.01?e()*Jt|0:Dr[v+x];M(h,0);let b=0;for(let x=1;x<Jt;x++)f[x]>f[b]&&(b=x);y+=((b===T?1:0)-y)*.0012,c.fill(0);for(let x=0;x<Jt;x++){let S=(f[x]-(x===T?1:0))/E,m=p+x*Cn;r[w+x]+=S;for(let g=0;g<Cn;g++)r[m+g]+=S*o[g],c[g]+=S*t[m+g]}l.fill(0);for(let x=0;x<Cn;x++){let S=c[x]*(1-o[x]*o[x]),m=d+x*hs;r[u+x]+=S;for(let g=0;g<hs;g++)r[m+g]+=S*a[g],l[g]+=S*t[m+g]}for(let x=0;x<Vn;x++){let S=h[x]*Bi;for(let m=0;m<Bi;m++)r[S+m]+=l[x*Bi+m]}}P++;let A=1-.9**P,R=1-.99**P,D=.008/(1+P/1200);for(let _=0;_<wa;_++)i[_]=i[_]*.9+r[_]*.1,s[_]=s[_]*.99+r[_]*r[_]*.01,t[_]-=D*i[_]/A/(Math.sqrt(s[_]/R)+1e-6)}return{guess:M,lesson:C,get t(){return P},get right(){return y},rnd:e}}var wd=(n,e)=>{for(let t=0;t<Jt;t++)if(e-=n[t],e<=0)return t;return 0};function Sd(n){let e=1,t=1,i,s,r=new Float32Array(Jt),a=new Float32Array(Jt),o=0,c=3,l,f=0,d=-1,u=[],p=-1,w=0,P=[0,100,1e3,5e3],y=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],M=()=>{let S=i.rnd()*(Dr.length-400)|0;for(;Dr[S+Vn-1];)S++;return[...Dr.subarray(S,S+Vn)]},C=0;function E(){i=Fv(c++),s=M(),C=Vn,l=[],f=0,d=-1,o=0,w=0,R()}let A=()=>y+.35*Math.exp(-i.t/500),R=()=>{if(r.set(i.guess(s,s.length-Vn,A())),s[s.length-1]===0&&r[0]<1){let S=1/(1-r[0]);r[0]=0;for(let m=1;m<Jt;m++)r[m]*=S}},D=S=>S.map(m=>Sa[m]).join(""),_=()=>D(s.slice(C));function v(S){let m=M();for(let I=0;I<S+14;I++)m.push(wd(i.guess(m,m.length-Vn,A()),i.rnd()));let g=D(m.slice(Vn)).trim().slice(0,S);return g.slice(0,Math.max(g.lastIndexOf(" "),S*.7|0))}E();let T=(S,m)=>{S.font=`400 ${m}px Newsreader,Georgia,serif`,S.textBaseline="alphabetic",S.textAlign="left"};function b(S,m,g){let I=[],L="";for(let U of m.split(" ")){let F=L?L+" "+U:U;for(L&&S.measureText(F).width>g?(I.push(L),L=U):L=F;S.measureText(L).width>g&&L.length>1;){let k=L.length-1;for(;k>1&&S.measureText(L.slice(0,k)).width>g;)k--;I.push(L.slice(0,k)),L=L.slice(k)}}return I.push(L),I}let x=()=>{let S=t>e,m=S?20:Math.max(40,e*.09),g=e-m*2,I=t-(t<500?58:96),L=S?27:t<500?25:pe(e*.029,28,46);return{tall:S,x:m,wide:g,barY:I,size:L}};return{size(S,m){e=S,t=m},step(S){let m=performance.now(),g=n.preview?2.2:8;for(;performance.now()-m<g&&(!n.preview&&f<P.length&&i.t>=P[f]&&l.push([h[f++],v(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););w=Math.max(0,w-S),o+=S;let I=d>=0?0:n.preview?.05:.07;if(o>I&&!(w>0&&d<0)){o=0;let L=d>=0?d:wd(r,i.rnd());d>=0&&(w=.45),d=-1,(L||s[s.length-1])&&s.push(L),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}R();for(let L=0;L<Jt;L++)a[L]+=(r[L]-a[L])*(1-Math.exp(-S*14));n.preview&&i.t>9e3&&E()},draw(S){if(n.preview){let ge=e*.088,_e=e*.09,le=ge*1.24,Re=7;T(S,ge);let Ie=b(S,_(),e*.82),ye=Math.max(0,Ie.length-Re),je=t*.5-Re*le/2+ge*.95;S.fillStyle=ft,Ie.slice(ye).forEach((q,ze,Be)=>{S.globalAlpha=ze===Be.length-1?1:.28+.72*(ze+1)/Be.length,S.fillText(q,_e,je+ze*le)}),S.globalAlpha=1;let De=Ie[Ie.length-1];S.fillStyle=Tt,S.fillRect(_e+S.measureText(De).width+(s[s.length-1]===0?ge*.24:ge*.05),je+(Ie.length-ye-1)*le-ge*.74,Math.max(1.5,ge*.07),ge*.95);return}let{tall:m,x:g,wide:I,barY:L,size:U}=x(),F=m?150:t<500?122:Math.max(150,t*.19),k=m?17:t<500?16:pe(e*.0145,17,23),B=m?13:15,W=t<500?0:l.length;for(let ge=0;ge<W;ge++){Gt(S,l[ge][0],g,F,B,ki),T(S,k),S.fillStyle="rgba(11,12,13,.62)";let _e=b(S,l[ge][1],m?I:I-210).slice(0,m?t<720?1:2:1);m?(_e.forEach((le,Re)=>S.fillText(le,g,F+22+Re*k*1.25)),F+=22+_e.length*k*1.25+14):(S.fillText(_e[0],g+210,F+1),F+=k*1.95)}let G=U*1.22,V=F+(W?m?10:18:0),Y=Math.max(1,Math.floor((L-(t<500?34:64)-V)/G));Gt(S,"Now",g,V,B,ki),T(S,U);let se=b(S,_(),I),z=se.slice(-Math.min(Y,m?7:4)),X=V+U*1.12;z.forEach((ge,_e)=>{S.fillStyle=ft,S.globalAlpha=_e===z.length-1?1:.35+.5*(_e+1)/z.length,S.fillText(ge,g,X+_e*G)}),S.globalAlpha=1;let ee=z[z.length-1];S.fillStyle=Tt,S.fillRect(g+S.measureText(ee).width+(s[s.length-1]===0?U*.24:U*.05),X+(z.length-1)*G-U*.74,3,U*.95),u=[];let xe=m?15:Jt,oe=I/xe,ve=Math.ceil(Jt/xe),K=t<500||m?26:52,fe=K+28;for(let ge=0;ge<Jt;ge++){let _e=g+(ge%xe+.5)*oe,le=L-(ve-1-(ge/xe|0))*fe,Re=a[ge],Ie=Re===Math.max(...a);S.fillStyle=Ie?Tt:ge===p?ft:"rgba(11,12,13,.80)",S.fillRect(_e-oe*.28,le-Math.max(1.5,Re*K),oe*.56,Math.max(1.5,Re*K)),Gt(S,ge?Sa[ge]:"\u2423",_e,le+19,m?15:16,ge===p?ft:ki,"center"),u.push([_e,le,oe,fe])}},hit(S,m){return u.findIndex(([g,I,L,U])=>Math.abs(S-g)<L/2&&m>I-U+24&&m<I+28)},down(S,m){let g=this.hit(S,m);g>=0&&(d=g)},move(S,m){p=n.touch?-1:this.hit(S,m)},out(){p=-1},up(){},type(S){let m=Sa.indexOf(S.toLowerCase()==="'"?"\u2019":S.toLowerCase());return m<0?!1:(s.push(m),w=1.1,R(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:E,peek:()=>({t:i.t,right:i.right,text:_().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var Dh=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[us,fs,ds,ps,ms,gs,xs,vs]=Dh;function Nv(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),w=new Uint8Array(i),P=new Uint8Array(s),y=new Float64Array(s),h=new Float64Array(s),M=new Float64Array(8),C=(R,D)=>{let _=R/n|0,v=(_*t+R-_*n)*2;M[0]=D[v],M[1]=D[v+1],M[2]=D[v+2],M[3]=D[v+3];let T=v+t*2;return M[6]=D[T],M[7]=D[T+1],M[4]=D[T+2],M[5]=D[T+3],v};function E(R,D){D.fill(0);for(let _=0;_<s;_++){let v=C(_,R),T=v+t*2,b=a[_],x=M[0]*b,S=M[1]*b,m=M[2]*b,g=M[3]*b,I=M[4]*b,L=M[5]*b,U=M[6]*b,F=M[7]*b;D[v]+=us*x+fs*S+ds*m+ps*g+ms*I+gs*L+xs*U+vs*F,D[v+1]+=fs*x+us*S+vs*m+xs*g+gs*I+ms*L+ps*U+ds*F,D[v+2]+=ds*x+vs*S+us*m+gs*g+xs*I+ps*L+ms*U+fs*F,D[v+3]+=ps*x+xs*S+gs*m+us*g+vs*I+ds*L+fs*U+ms*F,D[T+2]+=ms*x+gs*S+xs*m+vs*g+us*I+fs*L+ds*U+ps*F,D[T+3]+=gs*x+ms*S+ps*m+ds*g+fs*I+us*L+vs*U+xs*F,D[T]+=xs*x+ps*S+ms*m+fs*g+ds*I+vs*L+us*U+gs*F,D[T+1]+=vs*x+ds*S+fs*m+ms*g+ps*I+xs*L+gs*U+us*F}for(let _=0;_<i;_++)w[_]&&(D[_]=0)}function A(R,D){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let b=T/n|0,x=(b*t+T-b*n)*2,S=x+t*2,m=a[T]*Dh[0];for(let g=0;g<4;g++)p[x+g]+=m,p[S+g]+=m}E(o,u);let _=0;for(let T=0;T<i;T++)l[T]=w[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],_+=l[T]*f[T];let v=0;for(;v<R&&_>1e-12;v++){E(d,u);let T=0;for(let m=0;m<i;m++)T+=d[m]*u[m];let b=_/T,x=0;for(let m=0;m<i;m++)o[m]+=b*d[m],l[m]-=b*u[m],f[m]=l[m]/p[m],x+=l[m]*f[m];let S=x/_;_=x;for(let m=0;m<i;m++)d[m]=f[m]+S*d[m];if(v%4===3&&performance.now()>D)break}return v}return{nx:n,ny:e,x:r,u:o,set(R,D,_=.42){c.fill(0),w.fill(0),P.fill(0);let v=pe(Math.round(_*e),2,e-3);for(let T=0;T<n;T++)P[v*n+T]=1;for(let T=0;T<=n;T++)c[(v*t+T)*2+1]=1.6/n;for(let[T,b,x]of R){let S=pe(Math.round(T*n),1,n-1),m=pe(Math.round(b*e),1,e-1);for(let g=-1;g<=1;g++)for(let I=-1;I<=1;I++){let L=((m+g)*t+S+I)*2;x?w[L]=w[L+1]=1:c[L+1]+=.5/9}for(let g=-2;g<2;g++)for(let I=-2;I<2;I++)S+I>=0&&S+I<n&&m+g>=0&&m+g<e&&Math.hypot(I+.5,g+.5)<2&&(P[(m+g)*n+S+I]=1)}for(let T=0;T<i;T++)w[T]&&(o[T]=0);D&&(r.fill(1),o.fill(0))},loosen(R){let D=0;for(let _=0;_<s;_++)D+=r[_];D/=s;for(let _=0;_<s;_++)r[_]=it(r[_],D,R)},step(R,D,_){let v=performance.now();A(D,v+_);let T=0;for(let m=0;m<s;m++){C(m,o);let g=0;for(let I=0;I<8;I++){let L=0;for(let U=0;U<8;U++)L+=Dh[I*8+U]*M[U];g+=L*M[I]}y[m]=3*r[m]*r[m]*g,y[m]>T&&(T=y[m])}for(let m=0;m<e;m++)for(let g=0;g<n;g++){let I=0,L=0;for(let F=Math.max(0,m-1);F<=Math.min(e-1,m+1);F++)for(let k=Math.max(0,g-1);k<=Math.min(n-1,g+1);k++){let B=1.8-Math.hypot(k-g,F-m),W=F*n+k;B>0&&(I+=B*r[W]*y[W],L+=B)}let U=m*n+g;h[U]=Math.sqrt(I/L/r[U]/(T||1))}let b=0,x=1e3,S=(m,g)=>P[m]?1:pe(r[m]*h[m]/g,Math.max(.02,r[m]-.1),Math.min(1,r[m]+.1));for(let m=0;m<34;m++){let g=(b+x)/2,I=0;for(let L=0;L<s;L++)I+=S(L,g);I>R*s?b=g:x=g}for(let m=0;m<s;m++)r[m]=S(m,x);return performance.now()-v}}}function Ed(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,w=.7,P=n.preview?.2:.22,y=n.preview,h=()=>y?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],M=D=>s.set(o,D,w);function C(){o=h(),w=y?.8:p?.66:.7,f=1,u=0,d=P,M(!0)}let E=(D,_)=>[pe((D-a[0])/a[2],.03,.97),pe((_-a[1])/a[3],.04,.96)],A=(D,_)=>o.findIndex(([v,T])=>Math.hypot(a[0]+v*a[2]-D,a[1]+T*a[3]-_)<30),R=()=>a[1]+w*a[3];return{size(D,_,v){let T=p;e=D,t=_,i=v,p=t>e;let b=y?t*.05:p?136:Math.min(104,t*.24),x=y?t*.05:p?92:62,S=y||p?0:Math.max(24,e*.05);if(a=[S,b,e-S*2,t-b-x],s&&T===p)return;let m=y?2500:n.touch?2300:4200,g=Math.sqrt(a[2]*a[3]/m),I=Math.round(a[2]/g),L=Math.round(a[3]/g);r?.dispose(),s=Nv(I,L),r=Zn(I+2,L+2),C()},step(D){if(u+=D,f+=(d-f)*(1-Math.exp(-D*.8)),y){let _=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(_-o[2][0])>.02&&(o[2]=[_,.76],M(),s.loosen(.02))}s.step(f,y?14:34,y?2:7)},draw(D){let{nx:_,ny:v,x:T}=s,b=r.v,x=_+2;b.fill(0);for(let I=0;I<v;I++)for(let L=0;L<_;L++)b[(I+1)*x+L+1]=T[I*_+L];let S=a[2]/_,m=a[3]/v;r.paint(D,a[0]-S,a[1]-m,a[2]+S*2,a[3]+m*2,i,{deep:S*1.4,lo:.34,hi:.98,far:S*.9});let g=y?e*.032:n.touch?13:15;for(let[I,L,U]of o)At(D,U?"steel":"pearl",a[0]+I*a[2],a[1]+L*a[3],g)},down(D,_){c=A(D,_),c<0&&Math.abs(_-R())<16&&(c=-2),l=[D,_,!1]},move(D,_){if(l&&(Math.hypot(D-l[0],_-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let v=w;if(w=pe((_-a[1])/a[3],.12,.9),Math.abs(w-v)<.004){w=v;return}}else{let[v,T]=E(D,_);o[c]=[v,T,o[c][2]]}M(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let D=o.filter(_=>!_[2]).length;c>=0?!o[c][2]&&D>1&&o.splice(c,1):D<7&&o.push(E(l[0],c===-2?R()-12:l[1])),M(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let D=o.filter(_=>!_[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${D} ${D===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:w,left:s.x.reduce((D,_)=>D+_,0)/s.x.length})}}var ys=.1;function Uv(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(ys),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,w=1/36,P=[0,3,4,1,2,7,8,5,6],y=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],M=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(A,R,D,_)=>{let v=1-1.5*(D*D+_*_);A[0][R]=u*v;for(let T=1;T<9;T++){let b=3*(y[T]*D+h[T]*_);A[T][R]=(T<5?p:w)*(v+b+b*b/2)}};for(let A=0;A<i;A++)C(r,A,ys,0),C(a,A,ys,0);function E(){let[A,R,D,_,v,T,b,x,S]=r,[m,g,I,L,U,F,k,B,W]=a,G=[0,0,0,0,0,0,0,0,0],V=0,Y=0;for(let z=1;z<e-1;z++)for(let X=1,ee=z*n+1;X<n-1;X++,ee++){if(l[ee])continue;let xe=A[ee],oe,ve,K,fe,ge,_e,le,Re;if(f[ee]){for(let j=1;j<9;j++)if(l[ee+M[j]]){let me=r[P[j]][ee];G[j]=me,V-=2*me*y[j],Y-=2*me*h[j]}else G[j]=r[j][ee+M[j]];oe=G[1],ve=G[2],K=G[3],fe=G[4],ge=G[5],_e=G[6],le=G[7],Re=G[8]}else oe=R[ee-1],ve=D[ee-n],K=_[ee+1],fe=v[ee+n],ge=T[ee-1-n],_e=b[ee+1-n],le=x[ee+1+n],Re=S[ee-1+n];let Ie=xe+oe+ve+K+fe+ge+_e+le+Re,ye=(oe+ge+Re-K-_e-le)/Ie,je=(ve+ge+_e-fe-le-Re)/Ie,De=1-1.5*(ye*ye+je*je),q=Ie*p,ze=Ie*w,Be=3*ye,H=3*je,N=Be+H,J=Be-H,te=Be*Be/2,ce=H*H/2,Me=N*N/2,Ae=J*J/2;o[ee]=ye,c[ee]=je;let he=q*(De+Be+te),de=q*(De+H+ce),Se=q*(De-Be+te),Pe=q*(De-H+ce),Ee=ze*(De+N+Me),be=ze*(De-J+Ae),He=ze*(De-N+Me),We=ze*(De+J+Ae),Ze=oe-he+K-Se+ge-Ee+_e-be+le-He+Re-We,$=ve-de+fe-Pe+ge-Ee+_e-be+le-He+Re-We,we=ge-Ee-_e+be+le-He-Re+We,ue=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Ze*Ze+$*$+2*we*we)/Ie)));m[ee]=xe+(Ie*u*De-xe)*ue,g[ee]=oe+(he-oe)*ue,I[ee]=ve+(de-ve)*ue,L[ee]=K+(Se-K)*ue,U[ee]=fe+(Pe-fe)*ue,F[ee]=ge+(Ee-ge)*ue,k[ee]=_e+(be-_e)*ue,B[ee]=le+(He-le)*ue,W[ee]=Re+(We-Re)*ue}for(let z=0;z<n;z++)C(a,z,ys,0),C(a,i-n+z,ys,0);for(let z=1;z<e-1;z++){let X=z*n;C(a,X,ys,0);for(let ee=0;ee<9;ee++)a[ee][X+n-1]=a[ee][X+n-2];o[X+n-1]=o[X+n-2],c[X+n-1]=c[X+n-2]}d.fx=V,d.fy=Y;let se=r;r=a,a=se}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:E,fill(A){let R=l.slice();l.fill(0);for(let D=2;D<e-2;D++)for(let _=3;_<n-3;_++){let v=!1;for(let T=0,b=A.length-1;T<A.length;b=T++){let[x,S]=A[T],[m,g]=A[b];S>D!=g>D&&_<(m-x)*(D-S)/(g-S)+x&&(v=!v)}v&&(l[D*n+_]=1)}for(let D=n+1;D<i-n-1;D++){l[D]?o[D]=c[D]=0:R[D]&&(C(r,D,0,0),C(a,D,0,0)),f[D]=0;for(let _=1;_<9;_++)l[D+M[_]]&&(f[D]=1)}},at(A,R){A=pe(A,0,n-1.001),R=pe(R,0,e-1.001);let D=A|0,_=R|0,v=A-D,T=R-_,b=_*n+D,x=(1-v)*(1-T),S=v*(1-T),m=(1-v)*T,g=v*T;return[o[b]*x+o[b+1]*S+o[b+n]*m+o[b+n+1]*g,c[b]*x+c[b+1]*S+c[b+n]*m+c[b+n+1]*g]}}}var kv=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),Fh={Wing:[kv,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function Td(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],w=0,P=0,y=0,h=0,M=1,C=n.preview?6:5,E=(_,v)=>r?[t>e?e-v*a:0,_*a]:[_*a,v*a],A=(_,v)=>r?[v/a,(e-_)/a]:[_/a,v/a];function R(){let[_]=c?[c]:Fh[o],v=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:v,b=Math.cos(l),x=Math.sin(l),S=s.W*(n.preview?.36:.32),m=s.H/2,g=_.map(([V,Y])=>[S+(V*b-Y*x)*T,m+(V*x+Y*b)*T]);M=Math.max(...g.map(V=>V[0]))-Math.min(...g.map(V=>V[0])),M=Math.max(M,Math.max(...g.map(V=>V[1]))-Math.min(...g.map(V=>V[1]))),s.fill(g);let I=u.v,L=s.W;I.fill(0);let U=g.map(V=>V[0]),F=g.map(V=>V[1]),k=Math.max(1,Math.min(...U)-6|0),B=Math.min(L-2,Math.max(...U)+7|0),W=Math.max(1,Math.min(...F)-6|0),G=Math.min(s.H-2,Math.max(...F)+7|0);for(let V=W;V<=G;V++)for(let Y=k;Y<=B;Y++){let se=!1,z=1e9;for(let X=0,ee=g.length-1;X<g.length;ee=X++){let[xe,oe]=g[X],[ve,K]=g[ee],fe=ve-xe,ge=K-oe;oe>V!=K>V&&Y<fe*(V-oe)/ge+xe&&(se=!se);let _e=pe(((Y-xe)*fe+(V-oe)*ge)/(fe*fe+ge*ge||1)),le=Y-xe-fe*_e,Re=V-oe-ge*_e;z=Math.min(z,le*le+Re*Re)}z=Math.sqrt(z)*(se?1:-1),I[r?Y*s.H+(s.H-1-V):V*L+Y]=pe(.42+(z+.6)*.11)}}function D(){let _=n.preview?22:pe(Math.round(s.H*.26),20,44);p=Array.from({length:_},(v,T)=>{let b=(T+.5)/_*(s.H-4)+2;return{y:b,pts:Array.from({length:Math.ceil(s.W*.12/1.4)},(x,S)=>[s.W*.12-S*1.4,b]).filter(x=>x[0]>0)}})}return{size(_,v,T){let b=s&&r;e=_,t=v,i=T,r=t>e*1.15;let x=r?t:e,S=r?e:t,m=n.preview?9e3:n.touch?15e3:3e4,g=Math.sqrt(x*S/m);if(s&&b===r&&Math.abs(Math.ceil(x/g)-s.W)<3){a=x/(s.W-1);return}a=g,s=Uv(Math.ceil(x/g)+1,Math.ceil(S/g)+1,n.preview?.518:.512),u?.dispose(),u=Zn(r?s.H:s.W,r?s.W:s.H),R(),D()},step(_){if(h+=_,w++,n.preview){let S=.1+.3*Math.max(0,Math.sin(h*.45-.6));Math.abs(S-l)>.02&&(l=S,R())}let v=performance.now(),T=0;for(;T<C&&(T<2||performance.now()-v<9);T++)s.step();let b=.5*ys*ys*M,x=.03;P+=(s.out.fx/b-P)*x,y+=(-s.out.fy/b-y)*x;for(let S of p){for(let m of S.pts){let[g,I]=s.at(m[0],m[1]),[L,U]=s.at(m[0]+g*T/2,m[1]+I*T/2);m[0]+=L*T,m[1]+=U*T}for((!S.pts.length||S.pts[S.pts.length-1][0]>1.3)&&S.pts.push([0,S.y]);S.pts.length&&S.pts[0][0]>s.W-1.5;)S.pts.shift();for(let m=S.pts.length-1;m>0;m--){let g=S.pts[m],I=S.pts[m-1];if(s.solid[(g[1]+.5|0)*s.W+(g[0]+.5|0)]){I&&(I[2]=1),S.pts.splice(m,1),S.pts[m]&&(S.pts[m][2]=1);continue}if(g[2])continue;let L=Math.hypot(g[0]-I[0],g[1]-I[1]);L>9?g[2]=1:L>2.4&&S.pts.length<(n.preview?260:560)&&S.pts.splice(m,0,[(g[0]+I[0])/2,(g[1]+I[1])/2])}S.pts.length>640&&S.pts.shift()}},draw(_){let v=n.preview?1:1.25,T=(p.length-1)/2;if(_.lineJoin=_.lineCap="round",p.forEach((S,m)=>{let g=Math.abs(m-T)<1.1;_.strokeStyle=g?Tt:"rgba(11,12,13,.62)",_.lineWidth=g?v*1.5:v,_.beginPath(),S.pts.forEach((I,L)=>{let[U,F]=E(I[0],I[1]);L&&!I[2]?_.lineTo(U,F):_.moveTo(U,F)}),_.stroke()}),!n.preview){let S=t>e,m=0,g=S?0:-20,I=S?250:270,L=S?200:170;_.save(),_.globalCompositeOperation="destination-out",_.translate(m,g),_.scale(I,L);let U=_.createRadialGradient(.3,S?.52:.44,0,.3,S?.52:.44,.62);U.addColorStop(0,"#000"),U.addColorStop(.55,"#000"),U.addColorStop(1,"#0000"),_.fillStyle=U,_.fillRect(-.4,0,1.6,1.2),_.restore()}let b=r?e-(s.H-1)*a-a/2:-a/2,x=-a/2;u.paint(_,b,x,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&ci(_,d,ft,3)},down(_,v){let[T,b]=A(_,v),x=s.W*.32,S=s.H/2;Math.hypot(T-x,b-S)<M*.62?f=[Math.atan2(b-S,T-x),l,T,b]:d=[[_,v]]},move(_,v){if(f){let[,T]=A(_,v),b=pe(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(b-l)>.012&&(l=b,R())}else if(d){let T=d[d.length-1];Math.hypot(_-T[0],v-T[1])>5&&d.push([_,v])}},up(){f=null;let _=d;if(d=null,!_)return;let v=_.map(([L,U])=>A(L,U)),T=v.map(L=>L[0]),b=v.map(L=>L[1]),x=Math.max(...T)-Math.min(...T),S=Math.max(...b)-Math.min(...b);if(Math.min(x,S)<5||v.length<8)return n.tell?.("Draw a closed shape",2500);let m=Math.min(1,s.W*.4/x,s.H*.6/S),g=(Math.max(...T)+Math.min(...T))/2,I=(Math.max(...b)+Math.min(...b))/2;c=v.map(([L,U])=>[(L-g)*m,(U-I)*m]),l=0,R()},key(_,v){if(v){if(_==="ArrowUp"||_==="ArrowRight")l=pe(l+.05,-1.2,1.2);else if(_==="ArrowDown"||_==="ArrowLeft")l=pe(l-.05,-1.2,1.2);else return;R()}},more:()=>[[c?"Yours":o,()=>{let _=Object.keys(Fh);o=c?_[0]:_[(_.indexOf(o)+1)%_.length],c=null,l=Fh[o][1],R()}]],read:()=>[Math.max(0,P).toFixed(2),`drag. Lift: ${y.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:P,lift:y,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Ov(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,M)=>{M?t.set(h,M):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let M=20+18*Math.sqrt(h);d(e-h,Math.round(M*(.5+n()))),d(e+h,-Math.round(M*(.5+n())))}function p(h,M){let C=o,E=M,A=0;for(let R=0;R<400&&E>0;R++){u();let D=h>0?s:i,_=Math.abs(f(D)),v=Math.min(_,E);if(!v)break;d(D,f(D)+h*v),E-=v,A+=v*D,o=D,l.push([D,h*v])}return u(),{got:M-E,price:A/Math.max(1,M-E),from:C,to:o}}function w(h,M,C){(h>0?M>=s:M<=i)||(d(M,f(M)+h*C),h>0?i=Math.max(i,M):s=Math.min(s,M))}function P(h){c+=h,l=[],a+=mn(n)*5.5*Math.sqrt(h),r+=(-r*.5+mn(n)*.9/Math.sqrt(h)*.55)*h;let M=(i+s)/2;for(let C=y(420*h);C>0;C--){let E=n()<.5+pe((a-M)*.006,-.2,.2)?1:-1,A=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),R=n()<.015&&A>6;w(E,E>0?s-A:i+A,R?260+n()*500|0:4+n()*26|0)}for(let[C,E]of t){let A=Math.abs(C-M);A>130?t.delete(C):n()<h*(.3+A*.004)&&d(C,Math.trunc(E*n()*.9))}for(let C=y(30*h*(1+Math.abs(r)*.9));C>0;C--){let E=.5+.34*Math.tanh(r*.9+(a-M)*.035);p(n()<E?1:-1,8+Math.exp(mn(n)*.9+3)|0)}u()}let y=h=>{let M=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+mn(n)*Math.sqrt(h)));let E=n();for(;E>C;)M++,E*=n();return M};return{step:P,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function Ad(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],w=[],P=0,y=1e4,h=0,M=90,C=0,E=0,A=60,R=new Map,D=Mt(n.preview?12:Date.now()&65535),_=n.preview?.1:.075,v=g=>`$${(g/100).toFixed(2)}`,T=()=>{s=Ov(D),p=[],w=[],R.clear();for(let g=0;g<40;g++)s.step(.1);if(u=y=s.mid,o)for(let g=0;g<o;g++)S()},b=()=>Math.ceil(A);function x(g){let I=1-Math.exp(-g*5);for(let[L,U]of s.book){let F=Math.abs(U),k=R.get(L)||0;R.set(L,k+(F-k)*I)}for(let[L,U]of R)s.book.has(L)||(U<1?R.delete(L):R.set(L,U*(1-I)))}function S(){s.step(_),x(_);let g=Math.floor(s.mid-75),I=new Uint8Array(150);for(let F=0;F<150;F++){let k=R.get(g+F)||0;I[F]=Math.round(255*(1-Math.exp(-k/420)))}let L=0,U=0;for(let[,F]of s.trades)F>0?L+=F:U-=F;p.push({lo:g,c:I,p:y+=(s.mid-y)*.45,bid:s.bid,ask:s.ask,buy:L,sell:U}),p.length>o+2&&(p.shift(),w=w.filter(F=>--F.i>0))}function m(g){let I=s.mid,L=s.take(g,900);if(!L.got)return;w.push({i:p.length-1,p:L.to,side:g});let U=Math.max(1,Math.round(Math.abs(s.mid-I)));n.tell?.(`You ${g>0?"bought":"sold"} ${L.got} at ${v(L.price)} on average. That moved the price ${U} ${U===1?"cent":"cents"}`,5e3)}return{size(g,I,L){e=g,t=I,i=L;let U=n.preview;for(M=U?e*.17:t>e?92:168,C=U?0:t>e?148:t<500?78:132,E=U?0:58,A=U||t<500?34:52,l=(t-C-E)/A,c=U?3:t>e?2.5:4,o=Math.ceil((e-M)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):S()}for(;p.length>o+2;)p.shift()},step(g){for(P+=g,d+=g;d>_;)d-=_,S();u+=(s.mid-u)*(1-Math.exp(-g*1.4))},draw(g){let I=t-C-E,L=z=>C+I/2-(z-u)*l,U=p.length,F=d/_,k=z=>e-M-(U-1-z+F)*c,B=Math.floor(u-75),W=a.createImageData(o+1,600),G=W.data;for(let z=Math.max(0,U-o-1),X=o+1-(U-z);z<U;z++,X++){let{lo:ee,c:xe}=p[z];if(!(X<0))for(let oe=0;oe<150;oe++){let ve=B+149-oe-ee;if(ve<0||ve>149)continue;let K=xe[ve]*.62;for(let fe=0;fe<3;fe++){let ge=((oe*4+fe)*(o+1)+X)*4;G[ge]=11,G[ge+1]=12,G[ge+2]=13,G[ge+3]=K}}}a.putImageData(W,0,0),g.save(),g.beginPath(),g.rect(0,C,e-M,I),g.clip(),g.imageSmoothingEnabled=!1,g.drawImage(r,k(U-1)-o*c,L(B+149)-l/2,(o+1)*c,150*l),g.imageSmoothingEnabled=!0;let V=n.preview?1.8:2.4;for(let[z,X]of[["rgba(246,246,244,.9)",V*3],[Tt,V]]){g.strokeStyle=z,g.lineWidth=X,g.lineJoin="round",g.beginPath();for(let ee=0;ee<U;ee++){let xe=k(ee)+c/2,oe=L(p[ee].p);ee?g.lineTo(xe,oe):g.moveTo(xe,oe)}g.lineTo(e-M,L(y)),g.stroke()}for(let z of w){let X=k(z.i)+c/2,ee=L(p[z.i].p);g.fillStyle="#fff",g.strokeStyle=ft,g.lineWidth=2,g.beginPath(),g.arc(X,ee,6,0,7),g.fill(),g.stroke()}g.restore();let Y=e-M+(n.preview?6:10),se=M-(n.preview?8:t>e?58:88);for(let[z,X]of R){let ee=L(z);if(ee<C||ee>C+I)continue;let xe=se*(1-Math.exp(-X/420));g.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",g.fillRect(Y,ee-l/2+.75,xe,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,X=10;for(let ve=Math.ceil((u-A/2+2)/X)*X;ve<u+A/2-1;ve+=X)Math.abs(ve-y)>3&&Gt(g,v(ve),e-(t>e?8:18),L(ve)+z*.35,z,ki,"right");let ee=L(y);g.fillStyle=Tt;let xe=t>e?50:66,oe=z+10;g.beginPath(),g.roundRect?g.roundRect(e-xe-(t>e?3:10),ee-oe/2,xe,oe,4):g.rect(e-xe-10,ee-oe/2,xe,oe),g.fill(),Gt(g,v(y),e-(t>e?8:18),ee+z*.35,z,"#fff","right")}},key(g,I){I&&(g==="ArrowUp"&&m(1),g==="ArrowDown"&&m(-1))},more:()=>[["Buy 900",()=>m(1)],["Sell 900",()=>m(-1)]],read:()=>{let g=s.ask-s.bid;return[v(y),`buyers and sellers are ${g} ${g===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:w.length})}}var Bv=Uint16Array.from({length:65536},(n,e)=>Xn.toHalfFloat((e-32768)/4096)),Nh=n=>Bv[n<=-8?0:n>=7.99?65535:n*4096+32768|0],zv=.105,Rd=[.55,.75];function Cd(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,w=null,P=!1,y=1.2,h=null,M=null,C=null,E=null,A=null,R=Mt(4),D=Array.from({length:7},(I,L)=>{let U=[.5,1.9,3.3,4.4,5.6,.1,2.6][L],F=[10,13.5,12,17,15,24,29][L];return{x:Math.cos(U)*F,y:Math.sin(U)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:L*1.7}}),_,v,T,b;function x(I,L,U,F){let k=I/f,B=L/f,W=Math.max(1.5,U/f),G=Math.ceil(W*2.2);for(let V=Math.max(1,B-G|0);V<Math.min(r-1,B+G);V++)for(let Y=Math.max(1,k-G|0);Y<Math.min(s-1,k+G);Y++){let se=((Y-k)**2+(V-B)**2)/(W*W);se<5&&(o[V*s+Y]+=F*Math.exp(-se)*(1-se*.55))}}function S(){let I=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([L,U,F,k])=>({k:L,x:U*e,y:F*t,r:k*I*(n.preview?1.15:1),vx:0,vy:0}))}function m(I){if(A===I)return;A=I;let L=n.preview?150:n.touch?170:260,U=new qt(1,1,L,Math.round(L*t/e));M=new Et(8,8,{type:_t,depthBuffer:!1});let F={T:{value:null},size:{value:new Je},deep:{value:1}};h=new Wt;let k=new ut(U,new St({depthTest:!1,depthWrite:!1,side:ln,transparent:!0,blending:ts,blendEquation:oi,blendSrc:li,blendDst:li,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Er} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:"precision highp float;varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);o=abs(ax.x*ay.y-ax.y*ay.x);n=abs(bx.x*by.y-bx.y*by.x);gl_FragColor=vec4(min(o/max(n,1e-4),14.));}"}));k.frustumCulled=!1,h.add(k);let B={...F,C:{value:M.texture},B:{value:[0,1,2].map(()=>new vt)},tile:{value:100},unit:{value:1}};E=new Wt;let W=new ut(new qt(2,2),new St({depthTest:!1,depthWrite:!1,blending:Bt,uniforms:B,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Er} ${Pl} ${Ll}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      vec3 light(vec2 f){vec2 s=f/size,d=vec2(deep*.010)/size;return vec3(texture2D(C,s-d).r,texture2D(C,s).r,texture2D(C,s+d).r);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${Rd[0]},${Rd[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.62+.05)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);col+=vec3(1.,.99,.97)*room(r,.6)*F*.85;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,E.add(W),E.u=B}let g=(I,L)=>{let U=pe(I/f|0,1,s-2),F=pe(L/f|0,1,r-2),k=F*s+U;return[c[k*4+4]-c[k*4-4],c[(k+s)*4]-c[(k-s)*4]]};return{size(I,L,U){let F=e,k=t;e=I,t=L,i=U;let B=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/B),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new $n(new Uint16Array(s*r*4),s,r,tn,_t),l.minFilter=l.magFilter=xt,[_,v]=[0,1].map(()=>D.map(()=>new Float32Array(s))),[T,b]=[0,1].map(()=>D.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/k;else S();A=null,M?.dispose()},step(I){d+=I;let L=n.preview?3:2;d>y&&(y=d+(P?.05+R()*.08:n.preview?1.6+R()*2:3+R()*3),(P||n.preview)&&x(R()*e,R()*t,Math.min(e,t)*(P?.012:.03),P?-.42:-.24));for(let V=0;V<L;V++){for(let Y=1;Y<r-1;Y++)for(let se=1,z=Y*s+1;se<s-1;se++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let Y=0;Y<a.length;Y++)a[Y]+=o[Y];for(let Y=0;Y<s;Y++)a[Y]=a[Y+s],a[(r-1)*s+Y]=a[(r-2)*s+Y];for(let Y=0;Y<r;Y++)a[Y*s]=a[Y*s+1],a[Y*s+s-1]=a[Y*s+s-2]}let U=Math.max(e,t);D.forEach((V,Y)=>{for(let se=0;se<s;se++){let z=V.x*se*f/U*1.7-V.s*d+V.p;_[Y][se]=Math.sin(z)*V.a,v[Y][se]=Math.cos(z)*V.a}for(let se=0;se<r;se++){let z=V.y*se*f/U*1.7;T[Y][se]=Math.sin(z),b[Y][se]=Math.cos(z)}});let F=0;for(let V=0;V<a.length;V+=7)F+=a[V];F/=a.length/7;for(let V=0,Y=0;V<r;V++)for(let se=0;se<s;se++,Y++){let z=a[Y]-F;for(let X=0;X<7;X++)z+=_[X][se]*b[X][V]+v[X][se]*T[X][V];c[Y*4]=z}let k=26/(U/f)*10,B=l.image.data,W=U/f/100*.56;for(let V=0,Y=0;V<r;V++)for(let se=0;se<s;se++,Y++){let z=se?Y-1:Y,X=se<s-1?Y+1:Y,ee=V?Y-s:Y,xe=V<r-1?Y+s:Y;B[Y*4]=Nh(c[Y*4]),B[Y*4+1]=Nh((c[X*4]-c[z*4])*W),B[Y*4+2]=Nh((c[xe*4]-c[ee*4])*W)}l.needsUpdate=!0;let G=Math.min(e,t);u.forEach((V,Y)=>{if(Y===p&&w){let z=V.x,X=V.y;V.x+=(w[0]-V.x)*Math.min(1,I*14),V.y+=(w[1]-V.y)*Math.min(1,I*14),V.vx=(V.x-z)/I,V.vy=(V.y-X)/I}else{let[z,X]=g(V.x,V.y);V.vx+=-z*W*G*1.5*I,V.vy+=-X*W*G*1.5*I;let ee=Math.exp(-I*.9);V.vx*=ee,V.vy*=ee,V.x+=V.vx*I,V.y+=V.vy*I}V.x<V.r&&(V.x=V.r,V.vx=Math.abs(V.vx)*.6),V.x>e-V.r&&(V.x=e-V.r,V.vx=-Math.abs(V.vx)*.6),V.y<V.r&&(V.y=V.r,V.vy=Math.abs(V.vy)*.6),V.y>t-V.r&&(V.y=t-V.r,V.vy=-Math.abs(V.vy)*.6);let se=Math.hypot(V.vx,V.vy);if(se>G*.05){let z=Math.min(1,se/G)*.1;x(V.x+V.vx/se*V.r*.8,V.y+V.vy/se*V.r*.8,V.r*.55,z),x(V.x-V.vx/se*V.r*.8,V.y-V.vy/se*V.r*.8,V.r*.55,-z)}for(let z of u){if(z===V)continue;let X=z.x-V.x,ee=z.y-V.y,xe=Math.hypot(X,ee)||1,oe=V.r+z.r-xe;if(oe>0){let ve=X/xe,K=ee/xe;V.x-=ve*oe/2,V.y-=K*oe/2,z.x+=ve*oe/2,z.y+=K*oe/2;let fe=(V.vx-z.vx)*ve+(V.vy-z.vy)*K;fe>0&&(V.vx-=ve*fe*.9,V.vy-=K*fe*.9,z.vx+=ve*fe*.9,z.vy+=K*fe*.9)}}})},draw(I){let L=Math.round(e*i),U=Math.round(t*i),F=os(L,U);if(!F){I.fillStyle="#b9d3d6",I.fillRect(0,0,e,t);for(let G of u)zt(I,G.k,G.x,G.y,G.r);return}m(F);let k=E.u,B=Math.max(e,t),W=n.preview?.8:Math.min(1,1100/L);M.setSize(Math.round(L*W),Math.round(U*W)),k.T.value=l,k.size.value.set(L,U),k.deep.value=B*zv*i*(n.preview?1.1:.8),k.tile.value=Math.min(e,t)*i/(n.preview?3:5),k.unit.value=Math.max(1,i*.9),u.forEach((G,V)=>k.B.value[V].set(G.x*i,G.y*i,G.r*i,0)),F.r.setRenderTarget(M),F.r.clear(),F.r.render(h,F.cam),ls(F,E,I,L,U,0,0,e,t);for(let G of u)zt(I,G.k,G.x,G.y,G.r)},down(I,L){w=[I,L],p=u.findIndex(U=>Math.hypot(U.x-I,U.y-L)<U.r+14),p<0&&x(I,L,Math.min(e,t)*.034,-.42)},move(I,L){let U=w||[I,L],F=Math.hypot(I-U[0],L-U[1]);p<0&&F>1&&F<300&&x(I,L,Math.min(e,t)*.026,-Math.min(.11,F*.005)),w=[I,L]},up(){p=-1,n.touch&&(w=null)},out(){p<0&&(w=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],S()},redo:"Calm",more:()=>[[P?"Stop the rain":"Rain",()=>{P=!P,y=d}]],dispose(){l?.dispose(),M?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(I=>[I.x|0,I.y|0]),rain:P,top:a.reduce((I,L)=>Math.max(I,Math.abs(L)),0)})}}var Ea=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function Id(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,w=0,P=null,y=!1,h=[0,0],M=10,C=0,E=Mt(12);function A(v,T,b){let x=v/u,S=T/u;for(let m=Math.max(1,S-b|0);m<=Math.min(a-2,S+b);m++)for(let g=Math.max(1,x-b|0);g<=Math.min(r-2,x+b);g++)if((g-x)**2+(m-S)**2<=b*b){let I=m*r+g;c[I]=.5+E()*.1,o[I]=.35}}function R(){o.fill(1),c.fill(0),h=[e/2,t/2];for(let v=0;v<9;v++){let T=v/9*6.2832+E()*.5;A(h[0]+Math.cos(T)*M*(1.5+E()*.5),h[1]+Math.sin(T)*M*(1.5+E()*.5),2.6)}w=0}function D(){let[,v,T]=Ea[p],b=v+T;for(let x=1;x<a-1;x++){let S=x*r+1;for(let m=1;m<r-1;m++,S++){let g=o[S],I=c[S],L=g*I*I;l[S]=g+.208*(o[S-1]+o[S+1]+o[S-r]+o[S+r]-4*g)-L+v*(1-g),f[S]=I+.104*(c[S-1]+c[S+1]+c[S-r]+c[S+r]-4*I)+L-b*I}}for(let x=0;x<r;x++)l[x]=l[(a-1)*r+x]=1,f[x]=f[(a-1)*r+x]=0;for(let x=0;x<a;x++)l[x*r]=l[x*r+r-1]=1,f[x*r]=f[x*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function _(){let v=h[0]/u,T=h[1]/u,b=M/u*1.75;for(let x=Math.max(1,T-b|0);x<=Math.min(a-2,T+b);x++)for(let S=Math.max(1,v-b|0);S<=Math.min(r-2,v+b);S++){let m=Math.hypot(S-v,x-T)/b;if(m<1){let g=x*r+S,I=m<.72?0:(m-.72)/.28;c[g]*=.75+.25*I}}}return{size(v,T,b){let x=n.preview?0:T>v?148:108,S=!n.preview&&T<500?34:n.preview?0:54;if(r&&Math.abs(v-e)+Math.abs(T-x-S-t)<4){s=b;return}e=v,t=T-x-S,i=x,s=b;let m=n.preview?11500:n.touch?19e3:4e4;if(u=Math.sqrt(e*t/m),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),M=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=Zn(r,a),R(),n.preview)for(let g=0;g<1500;g++)D(),_()},step(v){w+=v;let T=n.preview?7:n.touch?9:12;for(let x=0;x<T;x++)D();_(),P&&y==="draw"&&A(P[0],P[1],2.6),n.preview&&w>34&&(p=(p+1)%3,R());let b=0;for(let x=0;x<c.length;x+=5)c[x]>.16&&b++;C=b*5/c.length},draw(v){let T=d.v;for(let b=0;b<T.length;b++)T[b]=c[b]*2.3;d.paint(v,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),At(v,"steel",h[0],h[1]+i,M)},down(v,T){T-=i,Math.hypot(v-h[0],T-h[1])<M+14?y="stone":(y="draw",P=[v,T])},move(v,T){if(T-=i,y==="stone")h=[pe(v,M,e-M),pe(T,M,t-M)];else if(y==="draw"){let b=P,x=Math.hypot(v-b[0],T-b[1]),S=Math.ceil(x/(u*3));for(let m=1;m<=S;m++)A(b[0]+(v-b[0])*m/S,b[1]+(T-b[1])*m/S,2.6);P=[v,T]}},up(){y=!1,P=null},read:()=>[Math.round(C*100)+"%","of the dish covered"],restart:R,redo:"Clear",more:()=>[[Ea[(p+1)%Ea.length][0],()=>{p=(p+1)%Ea.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:C,kind:Ea[p][0],bad:c.some(v=>!(v>-1&&v<2))})}}function Ld(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,w=0,P=0,y=0,h=null,M=4,C=1,E,A=0,R=Mt(21),D=new Int32Array(8),_=new Float32Array(8),v=null;function T(){for(let x=0;x<i;x++){let S=R()*6.2832,m=Math.sqrt(R())*C*.22;s[x]=e/2+Math.cos(S)*m,r[x]=t/2+Math.sin(S)*m,a[x]=.3+R()*.4,o[x]=C*.24,c[x]=(R()-.5)*C*.1,l[x]=0}}function b(){if(v)return v;v=document.createElement("canvas"),v.width=v.height=64;let x=v.getContext("2d"),S=x.createRadialGradient(32,32,0,32,32,32);for(let[m,g]of[[0,.34],[.4,.21],[.7,.07],[1,0]])S.addColorStop(m,`rgba(12,13,18,${g})`);return x.fillStyle=S,x.fillRect(0,0,64,64),v}return{size(x,S){let m=e,g=t,I=i;e=x,t=S,C=Math.min(Math.max(e,t*1.1),t*1.6);let L=n.preview?260:n.touch?420:900;if(M=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,L!==I)i=L,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),E=Array.from({length:i},(U,F)=>F),T();else for(let U=0;U<i;U++)s[U]*=e/m,r[U]*=t/g;p=C*.055,w=Math.ceil(e/p)+2,P=Math.ceil(t/p)+2,u=new Int32Array(w*P)},step(x){y+=x;let S=C*.27,m=e/2+Math.sin(y*.37)*e*.24+Math.sin(y*.91)*e*.06,g=t/2+Math.sin(y*.53+1)*t*.2,I=.5+.3*Math.sin(y*.61),L=h||(n.preview&&y%13>9.5?[e*((y%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(y/13)*2.4)**2)]:null),U=C*(n.preview?.17:.13),F=M*4.7;u.fill(-1);for(let B=0;B<i;B++){let W=pe(r[B]/p|0,0,P-1)*w+pe(s[B]/p|0,0,w-1);d[B]=u[W],u[W]=B}let k=0;for(let B=0;B<i;B++){let W=0,G=pe(s[B]/p|0,0,w-1),V=pe(r[B]/p|0,0,P-1);for(let le=Math.max(0,V-1);le<=Math.min(P-1,V+1);le++)for(let Re=Math.max(0,G-1);Re<=Math.min(w-1,G+1);Re++){let Ie=0;for(let ye=u[le*w+Re];ye>=0&&Ie<26;ye=d[ye]){if(ye===B)continue;Ie++;let je=s[ye]-s[B],De=r[ye]-r[B],q=(a[ye]-a[B])*C*.3,ze=je*je+De*De+q*q;if(W<7||ze<_[W-1]){let Be=W<7?W++:6;for(;Be>0&&_[Be-1]>ze;)_[Be]=_[Be-1],D[Be]=D[Be-1],Be--;_[Be]=ze,D[Be]=ye}}}let Y=0,se=0,z=0;if(W){let le=0,Re=0,Ie=0,ye=0,je=0,De=0;for(let q=0;q<W;q++){let ze=D[q],Be=Math.sqrt(_[q])||1;if(le+=s[ze],Re+=r[ze],Ie+=a[ze],ye+=o[ze],je+=c[ze],De+=l[ze],Be<F){let H=(1-Be/F)*C*3.4;Y-=(s[ze]-s[B])/Be*H,se-=(r[ze]-r[B])/Be*H,z-=Math.sign(a[ze]-a[B])*(1-Be/F)*2.6}}Y+=(le/W-s[B])*5+(ye/W-o[B])*4.2,se+=(Re/W-r[B])*5+(je/W-c[B])*4.2,z+=(Ie/W-a[B])*3+(De/W-l[B])*3}let X=m-s[B],ee=g-r[B],xe=Math.hypot(X,ee)||1;Y+=X/xe*Math.min(xe,C*.35)*1.05,se+=ee/xe*Math.min(xe,C*.35)*1.05,z+=(I-a[B])*1.4,k+=xe;let oe=0;if(L){let le=s[B]-L[0],Re=r[B]-L[1],Ie=Math.hypot(le,Re)||1;Ie<U&&(oe=1-Ie/U,Y+=le/Ie*oe*C*8,se+=Re/Ie*oe*C*8,z+=(a[B]>.5?1:-1)*oe*5)}f[B]=Math.max(f[B]*Math.exp(-x*1.6),oe);let ve=(s[B]-e/2)/(e*.43),K=(r[B]-t/2)/(t*.4),fe=Math.hypot(ve,K);if(fe>.86){let le=(fe-.86)*C*9/fe;Y-=ve*le,se-=K*le}o[B]+=(Y+(R()-.5)*C*.6)*x,c[B]+=(se+(R()-.5)*C*.6)*x,l[B]=pe((l[B]+z*x)*.99,-.8,.8);let ge=Math.hypot(o[B],c[B])||1,_e=pe(ge,S*.7,S*(1.35+f[B]*.9))/ge;o[B]*=_e,c[B]*=_e}for(let B=0;B<i;B++)s[B]=pe(s[B]+o[B]*x,1,e-1),r[B]=pe(r[B]+c[B]*x,1,t-1),a[B]=pe(a[B]+l[B]*x,.02,1);A=k/i/C,h&&(h[2]=(h[2]||0)+x),Pd.f=L},draw(x){let S=b();E.sort((g,I)=>a[g]-a[I]);for(let g of E){let I=M*(.62+a[g]*.95),L=M*(1+a[g]*6.5),U=I*(1.5+a[g]*1.5);x.globalAlpha=1-a[g]*.55,x.drawImage(S,s[g]+L*.62-U,r[g]+L-U,U*2,U*2)}x.globalAlpha=1;for(let g of E)zt(x,"black",s[g],r[g],M*(.62+a[g]*.95));let m=Pd.f;if(m&&(h||n.preview)){let g=M*2.6,I=g*2;x.drawImage(S,m[0]+g*1.1-I,m[1]+g*1.7-I,I*2,I*2),zt(x,"steel",m[0],m[1],g)}},down(x,S){h=[x,S,0]},move(x,S){(h||!n.touch)&&(h=[x,S,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:A,bad:s.some(x=>!(x>=0&&x<=e))})}}var Pd={};var Ta=56,Dd=["Prism","Drop","Lens","Block"],Hv=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<Ta;i++){let s=400+290*(i+.5)/Ta,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Fd(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,w=null,P=null,y=0,h=[],M=!1,C=Ta*(n.preview?14:22)*7;function E(){let v=o;if(M=!1,s===0){let T=v*.27;h=[0,1,2].map(b=>[Math.cos(-Math.PI/2+b*2.0944)*T,Math.sin(-Math.PI/2+b*2.0944)*T])}else if(s===3){let T=v*.105,b=v*.25;h=[[-T,-b],[T,-b],[T,b],[-T,b]]}else if(s===1)M=!0,h=Array.from({length:120},(T,b)=>{let x=b/120*6.2832;return[Math.cos(x)*v*.21,Math.sin(x)*v*.21]});else{M=!0;let T=v*.4,b=v*.25,x=Math.sqrt(T*T-b*b),S=Math.asin(b/T);h=[];for(let m=0;m<60;m++){let g=-S+2*S*m/60;h.push([Math.cos(g)*T-x,Math.sin(g)*T])}for(let m=0;m<60;m++){let g=-S+2*S*m/60;h.push([x-Math.cos(g)*T,-Math.sin(g)*T])}}}function A(v,T,b,x){let S=1e9,m=0,g=0,I=Math.cos(a),L=Math.sin(a),U=h.length,F=(v-r[0]*e)*I+(T-r[1]*t)*L,k=-(v-r[0]*e)*L+(T-r[1]*t)*I,B=b*I+x*L,W=-b*L+x*I;for(let V=0;V<U;V++){let Y=h[V],se=h[(V+1)%U],z=se[0]-Y[0],X=se[1]-Y[1],ee=B*X-W*z;if(Math.abs(ee)<1e-9)continue;let xe=((Y[0]-F)*X-(Y[1]-k)*z)/ee,oe=((Y[0]-F)*W-(Y[1]-k)*B)/ee;if(xe>.02&&xe<S&&oe>=0&&oe<=1)if(S=xe,M&&s===1)m=Y[0]+z*oe,g=Y[1]+X*oe;else if(M){let ve=o*.4,K=Math.sqrt(ve*ve-(o*.25)**2),fe=V<60?1:-1;m=Y[0]+z*oe+fe*K,g=Y[1]+X*oe}else m=X,g=-z}if(S>1e8)return null;let G=Math.hypot(m,g);return m/=G,g/=G,[S,m*I-g*L,m*L+g*I]}function R(){let v=d.attributes.position.array,T=d.attributes.color.array,b=d.attributes.side.array,x=C/Ta/7,S=o*(s===0?.02:s===3?.03:.2),m=s===0||s===3?o*.0042:o*.0032,g=0,I=e+t,L=t*(n.preview||t>e?.5:.52),U=(F,k,B,W,G,V)=>{if(g>=C)return;let Y=B-F,se=W-k,z=Math.hypot(Y,se)||1,X=-se/z*m,ee=Y/z*m;for(let xe=0;xe<4;xe++){let oe=xe<2,ve=xe%2?1:-1,K=g*4+xe;v[K*3]=(oe?F:B)+X*ve,v[K*3+1]=(oe?k:W)+ee*ve,b[K]=ve;for(let fe=0;fe<3;fe++)T[K*3+fe]=G[fe]*V}g++};for(let F=0;F<x;F++){let k=((F+.5)/x-.5)*S,B=Math.exp(-1.6*((F+.5)/x*2-1)**2)*21/x;for(let W=0;W<Ta;W++){let[G,V]=Hv[W],Y=[[-20,L+k+((W*7+F*3)%11/11-.5)*S/x,1,0,B,!1,0]];for(;Y.length;){let[se,z,X,ee,xe,oe,ve]=Y.pop(),K=A(se,z,X,ee);if(!K){U(se,z,se+X*I,z+ee*I,V,xe);continue}let fe=se+X*K[0],ge=z+ee*K[0];if(U(se,z,fe,ge,V,xe*(oe?.75:1)),ve>4)continue;let[,_e,le]=K,Re=-(X*_e+ee*le);Re<0&&(_e=-_e,le=-le,Re=-Re);let Ie=oe?G:1/G,ye=Ie*Ie*(1-Re*Re),je=X+2*Re*_e,De=ee+2*Re*le;if(ye>=1){Y.push([fe,ge,je,De,xe,oe,ve+1]);continue}let q=Math.sqrt(1-ye),ze=oe?G:1,Be=oe?1:G,H=((ze*Re-Be*q)/(ze*Re+Be*q))**2,N=((ze*q-Be*Re)/(ze*q+Be*Re))**2,J=(H+N)/2;xe*J>B*.018&&Y.push([fe,ge,je,De,xe*J*.6,oe,ve+1]),Y.push([fe,ge,Ie*X+(Ie*Re-q)*_e,Ie*ee+(Ie*Re-q)*le,xe*(1-J),!oe,ve+1])}}}y=g,d.setDrawRange(0,g*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function D(v){if(P===v)return;P=v,d=new pn,d.setAttribute("position",new dn(new Float32Array(C*12),3)),d.setAttribute("color",new dn(new Float32Array(C*12),3)),d.setAttribute("side",new dn(new Float32Array(C*4),1));let T=new Uint32Array(C*6);for(let g=0;g<C;g++)T.set([g*4,g*4+1,g*4+2,g*4+2,g*4+1,g*4+3],g*6);d.setIndex(new dn(T,1));let b={value:new Je(1,1)};u=new Wt;let x=new ut(d,new St({depthTest:!1,depthWrite:!1,side:ln,transparent:!0,blending:ts,blendEquation:oi,blendSrc:li,blendDst:li,uniforms:{size:b},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));x.frustumCulled=!1,u.add(x),w=new Et(8,8,{type:_t,depthBuffer:!1,generateMipmaps:!0,minFilter:cn});let S={L:{value:w.texture},size:b,at:{value:new Q},S:{value:1},kind:{value:0},px:{value:1}};p=new Wt,p.u=S;let m=new ut(new qt(2,2),new St({depthTest:!1,depthWrite:!1,blending:Bt,uniforms:S,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));m.frustumCulled=!1,p.add(m),f=!0}let _=v=>{s=v,E(),a=[.12,0,0,.5][v],r=[e>t?.42:.44,.5],v===0&&(r[1]=.5+o*.045/t),f=!0};return{size(v,T,b){e=v,t=T,i=b,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),_(s),P=null,w?.dispose(),d?.dispose()},step(v){c+=v,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(v){let T=Math.round(e*i),b=Math.round(t*i),x=os(T,b);if(!x){v.fillStyle="#0b0c0d",v.fillRect(0,0,e,t),n.preview||(v.fillStyle="#c9ccce",v.font='400 18px "Inter Tight",system-ui,sans-serif',v.textAlign="center",v.fillText("This piece needs 3D graphics,",e/2,t/2-12),v.fillText("and this browser has them off.",e/2,t/2+12),v.textAlign="left");return}D(x);let S=p.u;S.size.value.set(e,t),S.at.value.set(r[0]*e,r[1]*t,a),S.S.value=o,S.kind.value=s,S.px.value=1/i,(f||w.width!==T)&&(f=!1,w.setSize(T,b),R(),x.r.setRenderTarget(w),x.r.clear(),x.r.render(u,x.cam)),ls(x,p,v,T,b,0,0,e,t)},down(v,T){let b=v-r[0]*e,x=T-r[1]*t;l=Math.hypot(b,x)<o*.09?["move",b,x]:["turn",Math.atan2(x,b)-a]},move(v,T){l&&(l[0]==="move"?r=[pe((v-l[1])/e,.1,.9),pe((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,v-r[0]*e)-l[1],f=!0)},up(){l=null},key(v,T){if(!T)return;let b={ArrowLeft:-.05,ArrowRight:.05}[v];b&&(a+=b,f=!0)},read:()=>null,restart(){_(s)},dark:!0,more:()=>[[Dd[(s+1)%4],()=>_((s+1)%4)]],dispose(){d?.dispose(),w?.dispose()},peek:()=>({used:y,MOST:C,kind:Dd[s],a})}}function Nd(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,w=0,P=.012,y=()=>n.preview?2300:n.touch?4600:12e3;function h(){let E=Mt(d),A=()=>Math.sqrt(-2*Math.log(E()||1e-9))*Math.cos(6.2832*E());i=y(),s=new Float32Array(i*3),r=new Float32Array(i*3);let R=.45+E()*.5,D=E()<.5?1:-1,_=.3+E()*.24,v=1,T=v+R,b=1.5,x=Math.sqrt(2*T/b)*.94,S=Math.asin(pe(_/b*1.5,0,.9))*D,m=-Math.cos(S)*x,g=Math.sin(S)*x;o=[{m:v,p:[-b*R/T,0,0],v:[-m*R/T,-g*R/T,0],r:.44},{m:R,p:[b*v/T,0,(E()-.5)*.2],v:[m*v/T,g*v/T,0],r:.3}];let I=[[E()*.7-.35,E()*6.28,D],[.5+E()*.9,E()*6.28,E()<.7?D:-D]];for(let L=0;L<i;L++){let U=L<i*.62?0:1,F=o[U],[k,B,W]=I[U],G=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-E()*.93)))),V=E()*6.2832,Y=V-.62*Math.sin(2*(V+6.5*G/F.r*W)),se=Math.sqrt(F.m*G*G/Math.pow(G*G+P,1.5))*W,z=Math.cos(Y)*G,X=Math.sin(Y)*G,ee=A()*.012,xe=-Math.sin(Y)*se,oe=Math.cos(Y)*se,ve=Math.cos(k),K=Math.sin(k),fe=Math.cos(B),ge=Math.sin(B),_e=(Ie,ye,je)=>{let De=ye*ve-je*K,q=ye*K+je*ve;return[Ie*fe-De*ge,Ie*ge+De*fe,q]},le=_e(z,X,ee),Re=_e(xe,oe,A()*.03);for(let Ie=0;Ie<3;Ie++)s[L*3+Ie]=F.p[Ie]+le[Ie],r[L*3+Ie]=F.v[Ie]+Re[Ie]}a=0}function M(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let E=u.getContext("2d"),A=E.createRadialGradient(8,8,0,8,8,8);return A.addColorStop(0,"rgba(11,12,13,1)"),A.addColorStop(.45,"rgba(11,12,13,.85)"),A.addColorStop(1,"rgba(11,12,13,0)"),E.fillStyle=A,E.fillRect(0,0,16,16),u}let C=(E,A,R)=>{let D=E*Math.cos(c)-A*Math.sin(c),_=E*Math.sin(c)+A*Math.cos(c),v=Math.cos(l),T=Math.sin(l),b=_*T-R*v,x=_*v+R*T,S=1/(1+x*.16);return[e/2+D*p*S,t/2+b*p*S,x,S]};return{size(E,A){e=E,t=A,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==y()&&h()},step(E){f||(c+=E*.05+w*E),w*=Math.exp(-E*2);let A=Math.min(E,.033)*.21,R=2,D=A/R;a+=E;for(let _=0;_<R;_++){let[v,T]=o,b=T.p[0]-v.p[0],x=T.p[1]-v.p[1],S=T.p[2]-v.p[2],m=b*b+x*x+S*S,g=1/Math.pow(m+.03,1.5),I=[0,1,2].map(se=>T.v[se]-v.v[se]),L=.55*Math.exp(-m*5.5);[b,x,S].forEach((se,z)=>{v.v[z]+=(se*g*T.m+I[z]*L*T.m/(v.m+T.m))*D,T.v[z]-=(se*g*v.m+I[z]*L*v.m/(v.m+T.m))*D});for(let se of o)for(let z=0;z<3;z++)se.p[z]+=se.v[z]*D;let[U,F,k]=v.p,[B,W,G]=T.p,V=v.m*D,Y=T.m*D;for(let se=0;se<i*3;se+=3){let z=s[se],X=s[se+1],ee=s[se+2],xe=U-z,oe=F-X,ve=k-ee,K=B-z,fe=W-X,ge=G-ee,_e=xe*xe+oe*oe+ve*ve+P,le=K*K+fe*fe+ge*ge+P,Re=V/(_e*Math.sqrt(_e)),Ie=Y/(le*Math.sqrt(le));r[se]+=xe*Re+K*Ie,r[se+1]+=oe*Re+fe*Ie,r[se+2]+=ve*Re+ge*Ie,s[se]=z+r[se]*D,s[se+1]=X+r[se+1]*D,s[se+2]=ee+r[se+2]*D}}a>(n.preview?30:75)&&(d++,h())},draw(E){let A=M(),R=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,D=Math.cos(c),_=Math.sin(c),v=Math.cos(l),T=Math.sin(l),b=pe((n.preview?30:75)-a,0,1)*pe(a*1.5);E.globalAlpha=.62*b;for(let x=0;x<i*3;x+=3){let S=s[x],m=s[x+1],g=s[x+2],I=S*_+m*D,L=I*v+g*T,U=1/(1+L*.16),F=R*U*(.75+x%7*.09);E.drawImage(A,e/2+(S*D-m*_)*p*U-F,t/2+(I*T-g*v)*p*U-F,F*2,F*2)}E.globalAlpha=b,o.map((x,S)=>[...C(...x.p),S]).sort((x,S)=>S[2]-x[2]).forEach(([x,S,,m,g])=>At(E,g?"steel":"black",x,S,p*(g?.024:.031)*m)),E.globalAlpha=1},down(E,A){f=[E,A],w=0},move(E,A){if(!f)return;let R=(E-f[0])/p;c-=R*1.6,w=-R*14,l=pe(l+(A-f[1])/p*1.4,.05,1.5),f=[E,A]},up(){f=null,w=pe(w,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(E=>!(Math.abs(E)<1e4)),apart:Math.hypot(...[0,1,2].map(E=>o[0].p[E]-o[1].p[E]))})}}var Vv="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",Ud={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Fr(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,w=0,P=0,y=0,h=0,M=0,C=null,E=[],A=0,R=0,D=.016,_=(g,I)=>new Et(g,I,{type:_t,format:tn,depthBuffer:!1,minFilter:xt,magFilter:xt,generateMipmaps:!1}),v=()=>{for(let g of[...c,...l,...f,d,u])g?.dispose();c=[],l=[],f=[],d=u=null};function T(g){if(s===g&&c.length)return;v(),s=g;let I=n.preview?96:n.touch?128:176,L=n.preview?360:n.touch?640:1100,U=Math.min(e,t);if(p=Math.round(I*e/U),w=Math.round(I*t/U),P=Math.min(1800,Math.round(L*e/U)),y=Math.min(1800,Math.round(L*t/U)),c=[_(p,w),_(p,w)],f=[_(p,w),_(p,w)],d=_(p,w),u=_(p,w),l=[_(P,y),_(P,y)],!o){o={};for(let F in Ud)o[F]=new St({depthTest:!1,depthWrite:!1,blending:Bt,uniforms:{A:{value:null},B:{value:null},px:{value:new Je},asp:{value:new Je(1,1)},dt:{value:.016},k:{value:0},at:{value:new vt},what:{value:new Q}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Vv+Ud[F]});a=new ut(new qt(2,2),o.push),a.frustumCulled=!1,r=new Wt,r.add(a)}for(let F of[...c,...l,...f])g.r.setRenderTarget(F),g.r.clear();if(n.preview)for(let F=0;F<260;F++)m(1/60),S(g,1/60)}function b(g,I,L,U,F,k,B=0){let W=o[I],G=W.uniforms;return a.material=W,G.A.value=L.texture,G.B.value=U?U.texture:null,G.px.value.set(1/(I==="look"?P:p),1/(I==="look"?y:w)),G.asp.value.set(e/t,1),G.dt.value=k,G.k.value=B,F&&(g.r.setRenderTarget(F),g.r.render(r,g.cam)),G}function x(g,I,L,U,F,k,B,W){let G=(V,Y,se)=>{let z=o.push.uniforms;z.at.value.set(I/e,1-L/t,se,0),z.what.value.set(...Y),b(g,"push",V[0],null,V[1],0),V.reverse()};G(c,[U/t,-F/t,0],k*k*1.9),B&&G(l,W?[0,B,0]:[B,0,0],k*k)}function S(g,I){for(let L of E)x(g,...L);E=[],A>0&&(A-=I,b(g,"fade",l[0],null,l[1],I,.93),l.reverse()),b(g,"curl",c[0],null,d,I),b(g,"swirl",c[0],d,c[1],I,n.preview?9:13),c.reverse(),b(g,"spread",c[0],null,u,I),b(g,"fade",f[0],null,f[1],I,.8),f.reverse();for(let L=0;L<(n.touch||n.preview?14:22);L++)b(g,"press",f[0],u,f[1],I),f.reverse();b(g,"settle",c[0],f[0],c[1],I),c.reverse(),b(g,"carry",c[0],c[0],c[1],I,.16),c.reverse(),b(g,"carry",l[0],c[0],l[1],I,n.preview?.17:.05),l.reverse()}function m(g){if(h+=g,!(n.preview||R<1))return;let I=Math.min(e,t);for(let[L,U]of[[0,0],[1,0]]){let F=h*(.62+L*.17)+L*3.1,k=e/2+Math.cos(F)*e*.3,B=t/2+Math.sin(F*1.31+L)*t*.3,W=-Math.sin(F)*I*.9+Math.cos(h*2.1+L)*I*.35,G=Math.cos(F*1.31+L)*I*.9+Math.sin(h*1.7+L)*I*.35;E.push([k,B,W*.22,G*.22,.026,U?.15:.135,U])}}return{size(g,I,L){Math.abs(g-e)+Math.abs(I-t)>1&&v(),e=g,t=I,i=L},step(g){D=g,m(g)},draw(g){let I=Math.round(e*i),L=Math.round(t*i),U=os(I,L);if(!U){g.fillStyle="#ebebe8",g.fillRect(0,0,e,t),n.preview||Gt(g,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,ki,"center");return}T(U),S(U,pe(D,.004,.033)),b(U,"look",l[0],null,null,0),ls(U,r,g,I,L,0,0,e,t)},down(g,I){R=1,C=[g,I];let L=Math.min(e,t);E.push([g,I,0,0,.04,.95,M])},move(g,I){let L=C;if(!L){if(!n.touch){R=Math.max(R,.5);let B=Fr.last;B&&E.push([g,I,(g-B[0])*5,(I-B[1])*5,.03,0,0]),Fr.last=[g,I]}return}let U=g-L[0],F=I-L[1],k=Math.min(12,Math.ceil(Math.hypot(U,F)/14));for(let B=1;B<=k;B++)E.push([L[0]+U*B/k,L[1]+F*B/k,U*13/k,F*13/k,.02,M?.55:.42,M]);C=[g,I]},up(){C=null},out(){Fr.last=null},read:()=>null,restart(){A=.9,R=1},redo:"Clean water",dispose(){if(v(),o)for(let g in o)o[g].dispose();a?.geometry.dispose(),o=null,Fr.last=null},peek:()=>({gw:p,gh:w,dw:P,color:M,any:R,live:c.length})}}var Gv=Uint16Array.from({length:4097},(n,e)=>Xn.toHalfFloat(e/1024));function kd(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,w=0,P=.42,y=.001,h=null,M=0,C=0,E=[],A=.42,R=null,D=0,_=new Uint8Array(t*t),v=[];for(let g=1;g<t-1;g++)for(let I=1;I<t-1;I++){let L=I-e,U=g-e;Math.max(Math.abs(L),Math.abs(U),Math.abs(L+U))<e-1&&(_[g*t+I]=1,v.push(g*t+I))}let T=Int32Array.from(v),b=[1,-1,t,-t,t-1,1-t];function x(){A=.36+Math.random()*.16,E=Array.from({length:5},()=>[pe(A+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let I of T)a[I]=E[0][0];let g=e*t+e;a[g]=1.2,p=1,w=0,D++,C=Math.random()*1.05}function S(){let g=E[Math.min(4,Math.floor(p/e*5.4))];P+=((h===null?g[0]:.3+h*.42)-P)*.02,y+=(g[1]-y)*.02;for(let L of T)l[L]=a[L]>=1?1:0;for(let L of T){let U=l[L]||l[L+1]||l[L-1]||l[L+t]||l[L-t]||l[L+t-1]||l[L-t+1]?1:0;c[L]=U,o[L]=U?0:a[L]}for(let L of T){let U=o[L],F=(_[L+1]?o[L+1]:P)+(_[L-1]?o[L-1]:P)+(_[L+t]?o[L+t]:P)+(_[L-t]?o[L-t]:P)+(_[L+t-1]?o[L+t-1]:P)+(_[L-t+1]?o[L-t+1]:P);a[L]=(c[L]?a[L]+y:0)+U+.5*(F/6-U)}let I=e*t+e;for(;p<e-2&&a[I+p+1]>=1;)p++}function m(g){if(u===g)return;u=g,f?.dispose(),f=new $n(new Uint16Array(t*t),t,t,aa,_t),f.minFilter=f.magFilter=xt;let I={T:{value:f},res:{value:new Je},c:{value:new Q},spin:{value:0},n:{value:t},sway:{value:0}},L=new ut(new qt(2,2),new St({depthTest:!1,depthWrite:!1,blending:Bt,uniforms:I,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));L.frustumCulled=!1,d=new Wt,d.add(L),d.u=I,d.q=L}if(x(),n.preview)for(let g=0;g<700&&p<e*.6;g++)S();return{dark:!0,size(g,I,L){i=g,s=I,r=L},step(g){if(M+=g,p<e-3){let I=n.preview?2:n.touch?3:4;for(let L=0;L<I;L++)S()}else w+=g,n.preview&&w>4.5&&x()},draw(g){let I=Math.round(i*r),L=Math.round(s*r),U=os(I,L);if(!U){g.fillStyle="#141517",g.fillRect(0,0,i,s),n.preview||Gt(g,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}m(U);let F=f.image.data;for(let G=0;G<a.length;G++)F[G]=Gv[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let k=d.u,B=!n.preview&&s<500,W=(n.preview?.445:B?.42:i<s?.46:.43)*Math.min(i,s);k.res.value.set(I,L),k.c.value.set(I/2,L/2+(n.preview||B?0:6*r),W*r/e),k.spin.value=C+M*.035,ls(U,d,g,I,L,0,0,i,s)},down(g,I){R=I,h=pe(1-I/s)},move(g,I){R!==null&&(h=pe(1-I/s))},up(){R=null},key(g,I){I&&(g==="ArrowUp"&&(h=pe((h??.5)+.1)),g==="ArrowDown"&&(h=pe((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:x,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:D,wet:h,bad:a.some(g=>!(g>=0&&g<1e3))})}}var Wv=[0,3,5,7,10],qv=n=>98*Math.pow(2,(Wv[n%5]+12*Math.floor(n/5))/12);function Od(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function w(){let M=p||pe(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:M},(E,A)=>({i:A,x:it(C,e-C,M>1?A/(M-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:it(n.preview?3.2:4.4,1.5,A/(M-1||1)),heat:0,buf:null}))}function P(M,C,E){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!M.buf){let _=l.sampleRate,v=qv(M.i),T=Math.round(_*3.2),b=Math.max(2,Math.round(_/v-.5)),x=l.createBuffer(1,T,_),S=x.getChannelData(0),m=new Float32Array(b),g=0;for(let L=0;L<b;L++)g+=(Math.random()*2-1-g)*.55,m[L]=g;let I=Math.pow(.001,1/(v*4.2));for(let L=0,U=0;L<T;L++){let F=(U+1)%b,k=m[U];S[L]=k*Math.min(1,(T-L)/(_*.3)),m[U]=(m[U]+m[F])*.5*I,U=F}M.buf=x}let A=l.createBufferSource(),R=l.createGain(),D=l.createBiquadFilter();if(A.buffer=M.buf,D.type="lowpass",D.frequency.value=900+5200*C+1800*Math.abs(E-.5),R.gain.value=.12+.42*C,A.connect(D),D.connect(R),l.createStereoPanner){let _=l.createStereoPanner();_.pan.value=pe(M.x/e*2-1,-1,1)*.6,R.connect(_),_.connect(f)}else R.connect(f);A.start(),A.onended=()=>{A.disconnect(),R.disconnect()}}catch{c=!1}}function y(M,C,E){let A=pe((C-r)/(a-r),.04,.96),R=pe(E,.12,1),D=y.dir||1;for(let _=0;_<6;_++){let v=_+1;M.a[_]=M.a[_]*.4+D*R*2*Math.sin(v*Math.PI*A)/(v*v*Math.PI*Math.PI*A*(1-A)),M.p[_]=0}M.heat=1,u++,P(M,R,A)}function h(M,C,E){for(let A of i)if((M[0]-A.x)*(C[0]-A.x)<=0&&M[0]!==C[0]){let R=(A.x-M[0])/(C[0]-M[0]),D=M[1]+(C[1]-M[1])*R;D>r&&D<a&&(y.dir=Math.sign(C[0]-M[0]),y(A,D,E))}}return{size(M,C){e=M,t=C,w()},step(M){o+=M;for(let C of i){for(let E=0;E<6;E++)C.p[E]+=M*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(E+1),C.a[E]*=Math.exp(-M*(.75+E*.55));C.heat*=Math.exp(-M*1.3)}if(n.preview){let C=[d.x*e,d.y*t];d.x+=d.vx*M,d.y+=d.vy*M,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=pe(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=pe(d.y,.2,.8)),h(C,[d.x*e,d.y*t],.75)}},draw(M){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),E=34,A=(_,v,T)=>{let b=0;for(let x=0;x<6;x++)b+=_.a[x]*Math.sin((x+1)*Math.PI*v)*Math.cos(_.p[x]-T*(x+1));return b*C},R=(_,v,T,b)=>{M.beginPath();for(let x=0;x<=E;x++){let S=x/E,m=_.x+A(_,S,v)+T*(.4+Math.sin(Math.PI*S)),g=r+(a-r)*S+b;x?M.lineTo(m,g):M.moveTo(m,g)}};M.lineCap="butt",M.lineJoin="round";for(let _ of i){let v=n.preview?5:9;for(let[T,b]of[[5,.045],[3,.06],[1.4,.08]])R(_,0,v*.7,v),M.strokeStyle=`rgba(12,13,18,${b})`,M.lineWidth=_.s*T,M.stroke()}for(let _ of i){let v=pe(_.heat),T=Math.abs(_.a[0])+Math.abs(_.a[1])>.02,b=[126,130,134].map(x=>Math.round(it(x,9,v))).join();if(T)for(let x=1;x<=7;x++)R(_,x*.42,0,0),M.strokeStyle=`rgba(${b},${(.17*(1-x/8)).toFixed(3)})`,M.lineWidth=_.s,M.stroke();R(_,0,0,0),M.strokeStyle=`rgb(${b})`,M.lineWidth=_.s,M.stroke(),M.save(),M.translate(-_.s*.17,0),M.strokeStyle="rgba(255,255,255,.82)",M.lineWidth=_.s*.3,R(_,0,0,0),M.stroke(),M.restore()}let D=n.preview?t*.028:11;for(let _ of[r,a]){let v=i[0].x-D*1.6,T=i[i.length-1].x+D*1.6;M.save(),M.shadowColor="rgba(12,13,18,.30)",M.shadowBlur=D*1.5*M.getTransform().a,M.shadowOffsetY=D*.8*M.getTransform().a;let b=M.createLinearGradient(0,_-D/2,0,_+D/2);b.addColorStop(0,"#4a4d51"),b.addColorStop(.22,"#1d1f21"),b.addColorStop(1,"#08090a"),M.fillStyle=b,M.beginPath(),M.roundRect?M.roundRect(v,_-D/2,T-v,D,D/2):M.rect(v,_-D/2,T-v,D),M.fill(),M.restore();for(let x of i)At(M,"steel",x.x,_,D*.62,-.25)}n.preview&&At(M,"steel",d.x*e,d.y*t,e*.034,.5)},down(M,C){s=[M,C,performance.now()];let E=null,A=16;for(let R of i)Math.abs(R.x-M)<A&&(A=Math.abs(R.x-M),E=R);E&&C>r&&C<a&&(y.dir=1,y(E,C,.55))},move(M,C){let E=performance.now();if(s){let A=Math.abs(M-s[0])/Math.max(6,E-s[2]);h(s,[M,C],.16+A*.3)}s=[M,C,E]},up(){n.touch&&(s=null)},out(){s=null},key(M,C){if(!C)return;let E={ArrowLeft:-1,ArrowRight:1}[M];E&&(this.at=pe((this.at??(E>0?-1:i.length))+E,0,i.length-1),y(i[this.at],it(r,a,.3),.6))},type(M){let C="asdfghjkl;qwertyuiop".indexOf(M.toLowerCase());return C<0||!i[C]?!1:(y(i[C],it(r,a,.3),.6),!0)},read:()=>null,restart(){for(let M of i)M.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(M=>Math.abs(M.a[0])))})}}function Bd(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,w=n.preview?14:22;function P(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),M=(e-h*2)/(s-1);f=Math.min(M*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(A,R)=>h+R*M);let C=n.preview?t*.12:t>e?150:t<500?80:118,E=n.preview?t*.88:t-(t<500?52:84);d=(C+E)/2,u=(E-C)/2-f}let y=h=>{let M=(w+h)/p*6.28318,C=o?o[h]:c;return Math.cos(M*i)*C};return{size(h,M){e=h,t=M,P()},step(h){a<0&&(i+=h*r)},draw(h){let M=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=M,h.beginPath(),h.moveTo(l[C],d-u),h.lineTo(l[C],d+u),h.stroke();for(let C=0;C<s;C++){let E=y(C);At(h,C===s>>1?"steel":"black",l[C],d+E*u,f,.35+.55*E*E)}},down(h,M){let C=0;for(let E=0;E<s;E++)Math.abs(l[E]-h)<Math.abs(l[C]-h)&&(C=E);a=C,o||(o=l.map(()=>c)),this.move(h,M)},move(h,M){if(a<0)return;let C=0;for(let D=0;D<s;D++)Math.abs(l[D]-h)<Math.abs(l[C]-h)&&(C=D);let E=pe((M-d)/u,-1,1),A=Math.min(a,C),R=Math.max(a,C);i=0;for(let D=A;D<=R;D++)o[D]=E;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var Fs={magnet:{make:Jf,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Kf,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:Qf,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:nd,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:xd,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:vd,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:_d,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:bd,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:sd,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:hd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:pd,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:gd,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:Sd,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:Ed,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:Td,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:Ad,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:Cd,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:Id,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:Ld,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Fd,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Fr,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:kd,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Od,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:Bd,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:Nd,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},kh=()=>Math.min(devicePixelRatio||1,2);function Vl(n,e,t=kh()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function Uh(n,e,t=kh()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function zd({touch:n,reduced:e,onleave:t}){let i=R=>document.getElementById(R),s=[...document.querySelectorAll("[data-toy]")].map(R=>({id:R.dataset.toy,c:R.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(R=>{for(let D of R){let _=s.find(v=>v.c===D.target);_.on=D.isIntersecting}},{rootMargin:"80px"});for(let R of s)l.observe(R.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),w=f.querySelector(".say"),P=[i("extra"),i("extra2")],y="",h=0,M=(R,D)=>{clearTimeout(M.t),R&&(w.textContent=R),w.style.opacity=R?1:0,R&&D<5e4&&(M.t=setTimeout(()=>{w.style.opacity=0},D))},C=()=>{let R=a.toy.more?.()||[];P.forEach((D,_)=>{D.hidden=!R[_],R[_]&&D.textContent!==R[_][0]&&(D.textContent=R[_][0])})};function E(R){requestAnimationFrame(E);let D=Math.min(.05,(R-c)/1e3||.016);if(c=R,document.hidden)return;if(a){if(!Vl(d,a.toy))return;a.toy.step(D),Uh(d,a.toy);let b=a.toy.read(),x=b?b.join("|"):"";x!==y&&(y=x,u.textContent=b?b[0]:"",p.textContent=b?b[1]:""),C();return}if(r)return;o++;let _=!1,v=h>13?4:h>8?3:2,T=performance.now();s.forEach((b,x)=>{if(b.on){if(!b.toy){if(_)return;if(_=!0,b.toy=Fs[b.id].make({preview:!0,touch:n}),Vl(b.c,b.toy),e)for(let S=0;S<420;S++)b.toy.step(1/60);b.c.classList.add("ready")}if(e){let S=b.c.width;(!b.still||!b.c.clientWidth||Math.round(b.c.clientWidth*kh())!==S)&&(Vl(b.c,b.toy),Uh(b.c,b.toy),b.still=!0);return}(o+x)%v||Vl(b.c,b.toy)&&(b.toy.step(Math.min(.05,D*v)),Uh(b.c,b.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(E);let A=R=>{let D=d.getBoundingClientRect();return[R.clientX-D.left,R.clientY-D.top]};return d.addEventListener("pointerdown",R=>{!a||R.pointerType==="mouse"&&R.button||(d.setPointerCapture(R.pointerId),w.style.opacity!=="0"&&M.t&&M("",0),a.toy.down?.(...A(R)))}),d.addEventListener("pointermove",R=>{R.isPrimary&&a?.toy.move?.(...A(R))}),d.addEventListener("pointerup",R=>a?.toy.up?.(...A(R))),d.addEventListener("pointercancel",R=>a?.toy.up?.(...A(R))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",R=>{if(a){if(R.key==="Escape")return t();if(!(R.target.closest("button")&&(R.key==="Enter"||R.key===" "))){if(R.key.length===1&&!R.ctrlKey&&!R.metaKey&&!R.altKey&&a.toy.type?.(R.key))return R.preventDefault();/^Arrow|^ $|^Enter$/.test(R.key)&&(R.preventDefault(),a.toy.key?.(R.key,!0))}}}),addEventListener("keyup",R=>a?.toy.key?.(R.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),P.forEach((R,D)=>R.addEventListener("click",()=>a?.toy.more?.()[D]?.[1]())),{enter(R){let D=Fs[R];this.exit(),f.hidden=!1,f.dataset.id=R,d.width=d.height=0;let _=D.make({preview:!1,touch:n,tell:M,get edge(){return u.parentElement.offsetLeft}});a={id:R,toy:_},f.setAttribute("aria-label",D.name),d.setAttribute("aria-label",`${D.name}. ${D.line} ${D.hint[n?1:0]}`),f.classList.toggle("dark",!!_.dark),i("redo").textContent=_.redo||"Restart",C(),y="",u.textContent=p.textContent="",M(D.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(M.t))},quiet(R){r=R},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var Xv=new Fi(-1,1,1,-1,0,1),Oh=class extends pn{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},$v=new Oh,Gl=class{constructor(e){this._mesh=new ut($v,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Xv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gh={};up(Gh,{N:()=>Rt,PROVEN:()=>Ns,R:()=>Ia,SIZE:()=>Ca,descend:()=>Vh,makeLand:()=>Bh,newBall:()=>zh,step:()=>Hh});var Ns=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ca=160,Rt=512,Ia=.55,Wl=(n,e,t)=>Math.min(t,Math.max(e,n)),Hd=(n,e,t)=>{let i=Wl((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ra=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Yv=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Ra(t,i),l=Ra(t+1,i),f=Ra(t,i+1),d=Ra(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},Aa=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*Yv(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},Zv=n=>{let e=i=>Ra(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function Jv(n,e,{o:t,basins:i}){let s=(Aa(n*.021+3+t,e*.021+8)-.5)*46,r=(Aa(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Hd(.3,.72,Aa(n*.03+21+t,e*.03+5,2)))+3.2*(Aa(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,w]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*w*w));let f=Math.hypot(n,e);return l+15*Hd(50,82,f+(Aa(n*.03,e*.03,2)-.5)*16)}function Kv(n){let e=Math.tan(.4712041884816754)*Ca/(Rt-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Rt-1)*(Rt-1);a++){let o=r?(Rt-1)*(Rt-1)-1-a:a,c=o%(Rt-1),l=(o/(Rt-1)|0)*Rt+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+Rt],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+Rt]+=d,s++}}if(s<40)break}}function Bh(n=1){let e=Zv(n),t=new Float32Array(Rt*Rt),i=d=>(d/(Rt-1)-.5)*Ca;for(let d=0;d<Rt;d++)for(let u=0;u<Rt;u++)t[d*Rt+u]=Jv(i(u),i(d),e);Kv(t);let s=(d,u)=>{let p=Wl((d/Ca+.5)*(Rt-1),0,Rt-1.001),w=Wl((u/Ca+.5)*(Rt-1),0,Rt-1.001),P=p|0,y=w|0,h=p-P,M=w-y,C=y*Rt+P;return(t[C]*(1-h)+t[C+1]*h)*(1-M)+(t[C+Rt]*(1-h)+t[C+Rt+1]*h)*M},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<Rt-6;d+=1)for(let u=6;u<Rt-6;u+=1){let p=t[d*Rt+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*Rt+u-1]&&p<=t[d*Rt+u+1]&&p<=t[(d-1)*Rt+u]&&p<=t[(d+1)*Rt+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var zh=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Ia,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function Hh(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let P=e.vx*-a+e.vz*r,y=1-Math.exp(-1.5*s);e.vx-=-a*P*y,e.vz-=r*P*y}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let w=n.h(e.x,e.z)+Ia*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=w&&(e.land=Math.min(1,-e.vy/9),e.y=w,e.air=!1);else{let P=e.y-w,y=(w-e.y)/s;P>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=Wl(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=y,e.y=w)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Ia&&(e.wet=e.time),e.wet){let P=n.water+Ia*.1;e.y<P&&(e.y=P)}}function Vh(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:zi,N:_n,R:Us}=Gh,Wh=new Q(.42,.2,-1).normalize(),Nr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${zi.toFixed(1)}*${((_n-1)/_n).toFixed(8)}+.5; }`,Vd="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Gd(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new ss({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Bn,i.autoClear=!1;let s=new Wt,r=new fn(34,1,.12,400),a=new Gl,o={uSun:{value:Wh},uSunC:{value:new ct(3.4,2.75,2.1)},uHor:{value:new ct(.66,.67,.68)},uZen:{value:new ct(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Ce,ke,et={},nt={})=>new St({vertexShader:Ce,fragmentShader:ke,uniforms:{...o,...et},...nt}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new $n(new Uint16Array(_n*_n*4),_n,_n,tn,_t);d.minFilter=d.magFilter=xt;let u=1024,p=new Et(u,u,{type:_t,depthBuffer:!1,generateMipmaps:!0,minFilter:cn,anisotropy:8}),w=2048,P=new Et(w,w,{depthBuffer:!1,generateMipmaps:!0,minFilter:cn,anisotropy:8}),y=c(Vd,Nr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${zi.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Ce,ke)=>{a.material=Ce,i.setRenderTarget(ke),a.render(i)},M=new ut(new dr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Nr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:ln,depthWrite:!1,depthTest:!1}));M.renderOrder=-10,M.layers.enable(1),M.frustumCulled=!1,s.add(M);let C={uH:{value:d},uL:{value:p.texture},uT:{value:P.texture},uC:{value:new Je},uBall:{value:new Q},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new ct("#0b0c0d")}},E=c(Nr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Nr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${zi.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${zi.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(Us*.86).toFixed(3)},${(Us*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(Us*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(Us*Us).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:ln});function A(Ce,ke,et){let nt=[0,0,0],rt=[],dt=Math.log(et/.2+1)/Ce;for(let gt=1;gt<=Ce;gt++){let $t=.2*(Math.exp(dt*gt)-1);for(let Qt=0;Qt<ke;Qt++){let rn=Qt/ke*Math.PI*2;nt.push(Math.cos(rn)*$t,0,Math.sin(rn)*$t)}}for(let gt=0;gt<ke;gt++)rt.push(0,1+(gt+1)%ke,1+gt);for(let gt=0;gt<Ce-1;gt++)for(let $t=0;$t<ke;$t++){let Qt=1+gt*ke+$t,rn=1+gt*ke+($t+1)%ke;rt.push(Qt,rn,Qt+ke,rn,rn+ke,Qt+ke)}let Lt=new pn;return Lt.setAttribute("position",new Zt(nt,3)),Lt.setIndex(rt),Lt}let R=new ut(l?A(170,260,150):A(380,640,150),E),D=new ut(A(64,96,150),E);R.frustumCulled=D.frustumCulled=!1,D.layers.set(1),s.add(R,D);let _=new Et(2,2,{type:_t,samples:4}),v=new fn,T=new Vt;v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,v.layers.enable(2),v.layers.disable(0),v.layers.enable(1);let b={uH:{value:d},uM:{value:_.texture},uRes:{value:new Je},uHit:{value:new Q(0,0,-100)},uHasM:{value:0}},x=new ut(new qt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Nr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,b,{transparent:!0}));x.layers.set(2),s.add(x);let S=new wr(l?128:384,{type:_t,generateMipmaps:!0,minFilter:cn}),m=new pr(.2,400,S);m.layers.disable(0),m.layers.enable(1);let g=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Nr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:S.texture},uVis:{value:1}},{side:ln}),I=new ut(new dr(Us,128,96),g);I.layers.set(2),s.add(I,m),r.layers.enable(2);let L=new Wt,U=new Fi(-zi/2,zi/2,zi/2,-zi/2,-1,1),F={a:{value:new Je},b:{value:new Je},w:{value:.6},ch:{value:new Q(1,0,0)}},k=new ut(new qt(1,1),new St({uniforms:F,depthTest:!1,blending:ts,blendEquation:Uo,blendSrc:li,blendDst:li,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));k.frustumCulled=!1,L.add(k);function B(Ce,ke,et,nt,rt,dt){F.a.value.set(Ce,ke),F.b.value.set(et,nt),F.w.value=rt,F.ch.value.set(dt?0:1,dt?1:0,0),k.position.set((Ce+et)/2,(ke+nt)/2,0),k.scale.set(Math.abs(et-Ce)+rt*2.2,Math.abs(nt-ke)+rt*2.2,1),i.setRenderTarget(P),i.render(L,U)}let W=(Ce,ke)=>new St({vertexShader:Vd,fragmentShader:Ce,uniforms:ke,depthTest:!1,depthWrite:!1,blending:Bt}),G=()=>({value:null}),V=()=>({value:new Je}),Y=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:G(),dep:G(),px:V(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),se=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:G()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:G(),d:V()}),X=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:G(),bl:G(),t:{value:0},asp:{value:1},expo:{value:.9}}),ee=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],xe=l?2:devicePixelRatio>1.4?1:0,oe=xe,ve=1,K=1,fe,ge,_e,le,Re=yh(ee.length-xe,Ce=>{oe=xe+Ce,Ie()});function Ie(){if(ve=n.clientWidth,K=n.clientHeight,!ve||!K)return;let[Ce,ke,et]=ee[oe],nt=Math.min(devicePixelRatio||1,Ce),rt=Math.round(ve*nt),dt=Math.round(K*nt);i.setPixelRatio(1),i.setSize(rt,dt,!1),[fe,ge,_e,le].forEach(gt=>gt?.dispose()),fe=new Et(rt,dt,{type:_t,samples:4,depthTexture:new vi(rt,dt,Hn)});let Lt={type:_t,depthBuffer:!1};ge=new Et(rt,dt,Lt),_e=new Et(rt>>2,dt>>2,Lt),le=_e.clone(),_.setSize(rt>>1,dt>>1),Y.uniforms.px.value.set(1/rt,1/dt),Y.uniforms.mx.value=et*nt,Y.uniforms.st.value=ke*Math.max(1,nt*.8),X.uniforms.asp.value=ve/K,r.aspect=ve/K,we=!0}let ye,je=[],De=null,q=0,ze="watch",Be=0,H=0,N=0,J=0,te=[0,0],ce=new kn,Me=new kn,Ae=new Q,he=[0,0],de=[0,0],Se=[0,0],Pe=[0,0];function Ee(Ce){if(Ce!==q){q=Ce,f=Bh(Ce);let ke=d.image.data,et=Xn.toHalfFloat,nt=2*zi/(_n-1),rt=et(1);for(let dt=0;dt<_n;dt++)for(let Lt=0;Lt<_n;Lt++){let gt=dt*_n+Lt,$t=Math.max(0,Lt-1),Qt=Math.min(_n-1,Lt+1),rn=Math.max(0,dt-1),Ti=Math.min(_n-1,dt+1);ke[gt*4]=et(f.H[gt]),ke[gt*4+1]=et((f.H[dt*_n+Qt]-f.H[dt*_n+$t])/nt),ke[gt*4+2]=et((f.H[Ti*_n+Lt]-f.H[rn*_n+Lt])/nt),ke[gt*4+3]=rt}d.needsUpdate=!0,h(y,p),De=null,x.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(P),i.setClearColor(0,1),i.clear(),ye=zh(f),te=[ye.x,ye.z],je=[te],b.uHit.value.z=-100,C.uMap.value=0,J=0,N=0,ce.identity().setFromEuler(new xi(.5,.35,.2))}let be=new Q,He=new Q,We=new Q,Ze=new Q,$=new Q,we=!0,ue=34,j=0,me=[0,0],re=[0,0],Te={x:.36,y:-.34,d:8.4},Oe={watch(){let Ce=-.2+Pe[0]*.045+(Be-.5)*.22,ke=ve<K*.9;We.set(ye.x+Math.sin(Ce)*Te.d,ye.y+.22-Pe[1]*.1,ye.z+Math.cos(Ce)*Te.d),Ze.set(ye.x,ye.y+.35,ye.z),ue=ke?40:30,re=ve<K*1.4?[0,ve>420?.26:ke?-.24:-.16]:[Te.x,Te.y],Y.uniforms.ap.value=1.5},play(Ce){let ke=Math.hypot(ye.vx,ye.vz),et=ye.head-j;et=Math.atan2(Math.sin(et),Math.cos(et)),j+=et*(1-Math.exp(-3.6*Ce));let nt=5.4+ke*.12;We.set(ye.x-Math.sin(j)*nt,ye.y+1.75+ke*.03,ye.z+Math.cos(j)*nt),Ze.set(ye.x+Math.sin(j)*3.4,ye.y+.55,ye.z-Math.cos(j)*3.4),ue=(ve<K?58:46)+ke*.75,re=[0,0],Y.uniforms.ap.value=.85},win(){let Ce=.4+(H-N)*.1;We.set(ye.x+Math.sin(Ce)*8.5,f.water+1.5,ye.z+Math.cos(Ce)*8.5),Ze.set(ye.x,f.water+.5,ye.z),ue=ve<K?56:42,re=[0,.08],Y.uniforms.ap.value=.8},map(){let Ce=(f.start[0]+f.low[0])/2,ke=(f.start[1]+f.low[1])/2,et=ve<K,nt=f.low[0]-f.start[0],rt=f.low[1]-f.start[1],dt=Math.hypot(nt,rt);nt/=dt,rt/=dt,et||([nt,rt]=[-rt,nt]),nt*Wh.x+rt*Wh.z<0&&(nt=-nt,rt=-rt);let Lt=je.reduce(($t,Qt)=>Math.max($t,Math.hypot(Qt[0]-Ce,Qt[1]-ke)),dt/2)+7,gt=Lt*2.35;We.set(Ce-nt*gt*.62,gt*.78,ke-rt*gt*.62),Ze.set(Ce,-3,ke),ue=46,re=et?[0,.3]:[ve<1100?.3:.16,.1],Y.uniforms.ap.value=0}};function ot(Ce){let ke=ze;Oe[ke](Ce);let et=we?1:1-Math.exp(-(ke==="play"?7:ke==="map"?1.5:2.2)*Ce);be.lerp(We,et),He.lerp(Ze,et),r.fov+=(ue-r.fov)*(we?1:1-Math.exp(-3*Ce)),me[0]+=(re[0]-me[0])*et,me[1]+=(re[1]-me[1])*et;let nt=Math.max(f.h(be.x,be.z),f.water)+.42;be.y<nt&&(be.y=nt),r.position.copy(be),r.lookAt(He),r.setViewOffset(ve,K,-me[0]*ve/2,me[1]*K/2,ve,K),r.updateMatrixWorld();let rt=ze==="map"?1:0,dt=we?1:1-Math.exp(-1.6*Ce);o.uFog.value+=((rt?.0032:ke==="watch"?.0115:.0195)-o.uFog.value)*dt,o.uLow.value+=((rt?0:1)-o.uLow.value)*dt,C.uMap.value+=(rt-C.uMap.value)*dt;let Lt=Math.max(1,$.copy(I.position).applyMatrix4(r.matrixWorldInverse).z*-1);Y.uniforms.focus.value+=(Lt-Y.uniforms.focus.value)*(we?1:1-Math.exp(-6*Ce)),we=!1}function lt(Ce){if(H+=Ce,Pe[0]+=(Se[0]-Pe[0])*Math.min(1,Ce*2.5),Pe[1]+=(Se[1]-Pe[1])*Math.min(1,Ce*2.5),ze==="play"||ze==="win"||ze==="map"){let ke=Math.max(1,Math.round(Ce*240)),et=Ce/ke,nt=ze!=="play",rt=1-Math.exp(-9*Ce);de[0]+=((nt?0:he[0])-de[0])*rt,de[1]+=((nt?0:he[1])-de[1])*rt;let dt=ye.x,Lt=ye.z;for(let rn=0;rn<ke;rn++)Hh(f,ye,de[0],de[1],et);nt&&(ye.time=ye.wet);let gt=ye.x-dt,$t=ye.z-Lt,Qt=Math.hypot(gt,$t);if(Qt>1e-5&&(Ae.set($t,0,-gt).normalize(),Me.setFromAxisAngle(Ae,Qt/Us),ce.premultiply(Me)),ye.land&&(t("land",ye.land),ye.land=0),!ye.air&&!ye.wet?Math.hypot(ye.x-te[0],ye.z-te[1])>.12&&(B(te[0],te[1],ye.x,ye.z,.5),te=[ye.x,ye.z],je.push(te)):te=[ye.x,ye.z],ye.wet&&ze==="play"&&(ze="win",N=H,b.uHit.value.set(ye.x,ye.z,o.uTime.value),De=De||Vh(f),t("win",{time:ye.wet,above:De.above})),ze==="map"&&De&&J<De.path.length-1)for(let rn=0;rn<Math.ceil(De.path.length/90)&&J<De.path.length-1;rn++,J++)B(...De.path[J],...De.path[J+1],.55,!0)}I.position.set(ye.x,ye.y,ye.z),I.quaternion.copy(ce),C.uBall.value.copy(I.position)}function Kt(Ce){if(M.position.set(0,0,0),C.uC.value.set(I.position.x,I.position.z),(oe<3||Ce%3===0)&&(I.visible=!1,x.visible=!0,b.uHasM.value=0,m.position.copy(I.position),m.update(i,s),I.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&ze!=="map"){let et=f.water;T.set(1,0,0,0,0,-1,0,2*et,0,0,1,0,0,0,0,1),v.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),v.matrixWorld.multiplyMatrices(T,r.matrixWorld),v.projectionMatrix.copy(r.projectionMatrix),v.projectionMatrixInverse.copy(r.projectionMatrixInverse),b.uRes.value.set(fe.width,fe.height),x.visible=!1,C.uClip.value=et-.03,v.layers.enable(0),v.layers.disable(1),i.setRenderTarget(_),i.clear(),i.render(s,v),x.visible=!0,C.uClip.value=-1e3,b.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(fe),i.clear(),i.render(s,r),Y.uniforms.c.value=fe.texture,Y.uniforms.dep.value=fe.depthTexture,h(Y,ge),se.uniforms.c.value=ge.texture,h(se,_e),z.uniforms.c.value=_e.texture,z.uniforms.d.value.set(1.5/_e.width,0),h(z,le),z.uniforms.c.value=le.texture,z.uniforms.d.value.set(0,1.5/_e.height),h(z,_e),X.uniforms.c.value=ge.texture,X.uniforms.bl.value=_e.texture,h(X,null)}let kt=!1,Mn=0,hn=0,un=!0,jt=3,Ln=!1;function Dn(Ce){if(Ln)return;requestAnimationFrame(Dn);let ke=(Ce-Mn)/1e3;if(Mn=Ce,!kt||!un||document.hidden||!fe||e&&ze==="watch"&&jt<=0)return;jt--;let et=Math.min(.04,ke||.016);o.uTime.value+=et,X.uniforms.t.value=o.uTime.value,lt(et),ot(et),Kt(hn++),hn>40&&Re(ke)}let ti=new ResizeObserver(()=>{Ie(),jt=3});return ti.observe(n),{start(){Ee(1),Ie(),I.position.set(ye.x,ye.y,ye.z),kt=!0,requestAnimationFrame(Dn)},dispose(){Ln=!0,ti.disconnect(),i.dispose(),i.forceContextLoss()},view(Ce){Ce!==Be&&(jt=Math.max(jt,2)),Be=Ce},visible(Ce){un=Ce},play(Ce=1){Ee(Ce),ze="play",j=0,ye.head=0,he[0]=he[1]=de[0]=de[1]=0},leave(){(q!==1||ye.time)&&Ee(1),ze="watch",we=!0,jt=3},map(){ze="map"},steer(Ce,ke){he[0]=Math.max(-1,Math.min(1,Ce)),he[1]=Math.max(-1,Math.min(1,ke))},mouse(Ce,ke){Se[0]=Ce,Se[1]=ke},marks(){if(!De)return[];let Ce=De.path[De.path.length-1];return[f.start,f.low,Ce].map(([ke,et])=>($.set(ke,Math.max(f.h(ke,et),f.water),et).project(r),[($.x+1)/2*ve,(1-$.y)/2*K]))},get ball(){return ye},get land(){return f},get state(){return{mode:ze,tier:oe,seed:q,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(ye.x,ye.z)-f.water)},get speed(){return Math.hypot(ye.vx,ye.vz)}}}function Wd({touch:n,reduced:e,onleave:t}){let i=x=>document.getElementById(x),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let x=o.createBuffer(1,o.sampleRate*4,o.sampleRate),S=x.getChannelData(0);for(let g=0;g<S.length;g++)S[g]=Math.random()*2-1;let m=(g,I,L)=>{let U=o.createBufferSource();U.buffer=x,U.loop=!0;let F=o.createBiquadFilter();F.type=g,F.frequency.value=I,F.Q.value=L;let k=o.createGain();return k.gain.value=0,U.connect(F).connect(k).connect(o.destination),U.start(0,Math.random()*3),{f:F,g:k}};l=m("bandpass",380,.8),f=m("lowpass",240,.4)}function u(x,S,m,g){if(!c)return;let I=o.createOscillator(),L=o.createGain(),U=o.currentTime;I.frequency.setValueAtTime(x,U),g&&I.frequency.exponentialRampToValueAtTime(g,U+S),L.gain.setValueAtTime(m,U),L.gain.exponentialRampToValueAtTime(1e-4,U+S),I.connect(L).connect(o.destination),I.start(U),I.stop(U+S)}function p(x,S){x==="land"&&u(90,.16,.3*S,45),x==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${S.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${S.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let w=40,P=(x,S)=>{clearTimeout(P.t),i("hint").textContent=x,i("hint").style.opacity=1,P.t=setTimeout(()=>{i("hint").style.opacity=0},S)};function y(){let x=s.ball,[S,m]=s.land.low,g=S-x.x,I=m-x.z,L=Math.atan2(g,-I)-x.head;L=Math.atan2(Math.sin(L),Math.cos(L));let U=L<0?"left":"right",F=Math.abs(L);P(`The water is ${Math.round(Math.hypot(g,I)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+U:F<2.2?"to your "+U:"behind you"}.`,5e3)}function h(x){w=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(x),P(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function M(){if(s||M.off)return s;try{s=Gd(i("world"),{reduced:e,onEvent:p}),s.start()}catch(x){console.error(x),s=null,M.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(x){return x&&M(),s?(r=x,A.clear(),v=null,document.body.classList.toggle("desert",x),i("hud").hidden=!x,x?(a=0,s.visible(!0),h(Ns[0])):s.leave(),!0):!1}function E(){if(i("marks").hidden||!r)return;let x=s.marks();x.forEach(([S,m],g)=>{let I=i("marks").children[g],L=S<x[0][0],U=L?S-I.offsetWidth>20:S+I.offsetWidth<innerWidth-20;I.style.transform=`translate(${S}px,${m}px) translate(${g<2?"-50%,calc(-100% - 22px)":U?L?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(E)}let A=new Set,R={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},D=x=>x.key.length===1?x.key.toLowerCase():x.key,_=()=>{let x=0,S=0;A.forEach(m=>{x+=R[m][0],S+=R[m][1]}),s.steer(x*.8,S)};addEventListener("keydown",x=>{if(!r)return;if(x.key==="Escape")return t();let S=D(x);R[S]&&(x.preventDefault(),A.add(S),_())}),addEventListener("keyup",x=>{A.delete(D(x))&&r&&_()}),addEventListener("blur",()=>{A.clear(),r&&s.steer(0,0)});let v=null,T=i("arena");T.addEventListener("pointerdown",x=>{if(!(!r||x.target.closest("button,#end")))if(v=[x.clientX,x.clientY],T.setPointerCapture(x.pointerId),x.pointerType!=="mouse"){let S=i("stick");S.style.left=x.clientX+"px",S.style.top=x.clientY+"px",S.hidden=!1,S.firstElementChild.style.transform=""}else b(x)});function b(x){if(x.pointerType==="mouse")return s.steer((x.clientX/innerWidth-.5)*3,(.72-x.clientY/innerHeight)*3);let S=(x.clientX-v[0])/52,m=(x.clientY-v[1])/52,g=Math.max(1,Math.hypot(S,m));S/=g,m/=g,i("stick").firstElementChild.style.transform=`translate(${S*40}px,${m*40}px)`,s.steer(S*.85,-m)}T.addEventListener("pointermove",x=>{r&&v&&b(x)});for(let x of["pointerup","pointercancel"])T.addEventListener(x,()=>{v&&(v=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Ns[a%Ns.length])),i("next").addEventListener("click",()=>h(Ns[++a%Ns.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,E())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>w&&(w+=20,y()),o){let x=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+x*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+x*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,x*.035),o.currentTime,.06)}},70),{build:M,open:C,see(){if(!s)return;let x=i("arena").getBoundingClientRect(),S=x.height>0&&x.top<innerHeight&&x.bottom>0;s.visible(S),S&&s.view(Math.max(0,Math.min(1,(innerHeight-x.top)/(innerHeight+x.height))))},hide(){s?.visible(!1)},mouse(x,S){s?.mouse(x,S)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let x=i("world");x.replaceWith(x.cloneNode()),M()},get playing(){return r},get world(){return s}}}function qd(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(C=>`<span>${C.textContent}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],w=0,P=()=>{let C=n.getBoundingClientRect();l=C.height,C.width&&document.documentElement.style.setProperty("--menu",C.width+"px"),u=t.map(E=>{let A=E.getBoundingClientRect();return[A.left-C.left,A.right-C.left]}),M()};function y(C){let E=Math.min(.03,(C-d)/1e3||.016);d=C;let A=r>=0?r:s,R=u[A],D=!0,_=4,v=E/_;for(let T=0;T<_;T++){let b=R?(R[0]+R[1])/2>(a[0]+o[0])/2:0,x=(S,m,g)=>{let I=(m-S[0])*g-S[1]*2*.8*Math.sqrt(g);S[1]+=I*v,S[0]+=S[1]*v,(Math.abs(m-S[0])>.15||Math.abs(S[1])>2)&&(D=!1)};R&&(x(a,R[0],b?190:620),x(o,R[1],b?620:190)),x(c,R?1:0,260),x(p,w,500)}h(),f=D?0:requestAnimationFrame(y)}function h(){let C=Math.max(0,c[0]),E=Math.min(1,C*1.15),A=(a[0]+Math.max(o[0],a[0]+4))/2,R=A-(A-a[0])*E,D=A+(Math.max(o[0],a[0]+4)-A)*E,_=u[r>=0?r:s],v=_?_[1]-_[0]:D-R,T=Math.max(0,(D-R)/Math.max(1,v)-1),b=l/2*C*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),x=l/2,S=Math.min(b,(D-R)/2),m=Math.min(.62,T*.42),g=(R+D)/2,I=b*(1-m),L=.5523*S,U=.5523*b;i.style.clipPath=C<.02?"inset(50%)":`path("M${R+S} ${x-b}C${R+S+(g-R-S)*.5} ${x-b} ${g-(g-R-S)*.45} ${x-I} ${g} ${x-I}C${g+(D-S-g)*.45} ${x-I} ${D-S-(D-S-g)*.5} ${x-b} ${D-S} ${x-b}C${D-S+L} ${x-b} ${D} ${x-U} ${D} ${x}C${D} ${x+U} ${D-S+L} ${x+b} ${D-S} ${x+b}C${D-S-(D-S-g)*.5} ${x+b} ${g+(D-S-g)*.45} ${x+I} ${g} ${x+I}C${g-(g-R-S)*.45} ${x+I} ${R+S+(g-R-S)*.5} ${x+b} ${R+S} ${x+b}C${R+S-L} ${x+b} ${R} ${x+U} ${R} ${x}C${R} ${x-U} ${R+S-L} ${x-b} ${R+S} ${x-b}Z")`,i.style.setProperty("--x",`${g}px`)}let M=()=>{if(u.length){if(e){let C=u[r>=0?r:s];return C&&(a=[C[0],0],o=[C[1],0]),c=[C?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(y))}};return t.forEach((C,E)=>{C.addEventListener("pointerenter",A=>{A.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[E][0]+18,0],o=[u[E][1]-18,0]),r=E,M())}),C.addEventListener("focus",()=>{C.matches(":focus-visible")&&(r=E,M())}),C.addEventListener("blur",()=>{r=-1,M()}),C.addEventListener("pointerdown",()=>{w=1,M()})}),n.addEventListener("pointerleave",()=>{r=-1,w=0,M()}),addEventListener("pointerup",()=>{w&&(w=0,M())}),new ResizeObserver(P).observe(n),document.fonts?.ready.then(P),P(),{set(C){C!==s&&(s<0&&u[C]&&(a=[u[C][0]+18,0],o=[u[C][1]-18,0]),s=C,t.forEach((E,A)=>A===C?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")),M())},measure:P,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var Pa=()=>document.body.classList.contains("dark"),Xd=n=>(n=pe(n),n*n*(3-2*n)),$d=n=>1-(1-pe(n))**3,Xl=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},jv=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},Qv=["0041","0042","0043","0044","0045","0046"],ey=["0041","0042","0042","0044","0045","0099"],ty=[[0,0],[1,1],[3,3],[4,4]],ny={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function Yd(){let n=Xl('<div class="film" style="--long:3.1"><div class="still orders"><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector(".board"),t=n.querySelector(".says"),[i,s,r]=n.querySelectorAll(".heads>div"),a=Qv.map(p=>e.appendChild(Xl(`<i class="card">${p}</i>`))),o=ey.map(p=>e.appendChild(Xl(`<i class="card">${p}</i>`))),c="",l=0,f=0,d=(p,w,P,y,h)=>{p.style.transform=`translate3d(${w.toFixed(2)}px,${P.toFixed(2)}px,0) scale(${y.toFixed(4)})`,p.style.opacity=h};function u(p){(e.clientWidth!==l||e.clientHeight!==f)&&(l=e.clientWidth,f=e.clientHeight);let w=l/3,P=Math.min(w*.84,300,l/4.15),y=Math.min(f/6,78),h=y*.8,M=(p-.13)/.7*7;n.style.setProperty("--cw",P+"px"),n.style.setProperty("--ch",h+"px");let C=0,E=pe(l/2-P*2-8,0,w/2-P/2),A=l/2,R=l-E-P,D=(b,x,S)=>{let m=ny[x][S],g=ty.findIndex(U=>U[x==="L"?0:1]===S),I=M-m,L=S*y;if(g>=0){let U=Xd(I/.75),F=P/2;d(b,it(x==="L"?E:R,x==="L"?A-P:A,U),it(L,g*y,U),1,1),b.classList.toggle("done",I>.72),b.dataset.side=x,I>.72&&x==="L"&&C++}else{let U=$d(I/.5);d(b,x==="L"?E:R,L,1+.05*Math.sin(pe(I/.5)*Math.PI),1),b.classList.toggle("odd",I>.12)}};a.forEach((b,x)=>D(b,"L",x)),o.forEach((b,x)=>D(b,"R",x));let _=M<0?0:M<6.6?1:2,v=_+":"+C;if(v===c)return;c=v,n.dataset.phase=_;let T=(b,x,S,m)=>{b.firstElementChild.textContent=x,b.lastElementChild.textContent=S,b.classList.toggle("odd",!!m)};_?(T(s,String(C),"matched one to one"),_===2?(T(i,"2","paid for, never queued",1),T(r,"2","jobs that shouldn\u2019t be there",1)):(T(i,"6","paid orders"),T(r,"6","jobs in the queue"))):(T(i,"6","paid orders"),T(s,"=","The totals match"),T(r,"6","jobs in the queue")),t.textContent=_===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":_?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:u,scrub:!0}}var ks=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],iy=["Documents","Email","Calls","Web"],ql=540;function qh(n,e,t,i,s,r){if(i<.3)return;let a=Pa(),o=n.createLinearGradient(0,t-s/2,0,t+s/2);for(let[c,l]of r?[[0,a?"#585d62":"#c3c6c7"],[1,a?"#474b4f":"#b4b8b9"]]:a?[[0,"#fff"],[.58,"#b4b7ba"],[1,"#dcdee0"]]:[[0,"#4a4d51"],[.42,"#0b0c0d"],[1,"#1d1f22"]])o.addColorStop(c,l);n.fillStyle=o,n.beginPath(),n.roundRect(e,t-s/2,i,s,Math.min(i,s)/2),n.fill()}function Zd(){let n=Xl(`<div class="film" style="--long:3.6"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${ks.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=ks.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let w=d[d.length-1];return w?.lane===u?w.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c){let l=jv(e);if(!l)return;let[f,d,u]=l,p=e.getBoundingClientRect(),w=pe((c-.05)/.8)*ql,P=d<600,y=P?0:104,h=(d-y)/90,M=I=>y+I/6*h,C=P?u<600?6:0:14,E=P?u<600?28:32:Math.min(48,u*.068),A=P?8:Math.min(16,E*.36),R=P?.7:2,D=I=>{f.font=`400 ${I}px "Inter Tight",system-ui,sans-serif`};f.textBaseline="middle";for(let I=0;I<4;I++){let L=C+E*(I+.5);f.strokeStyle=Pa()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",f.lineWidth=1,f.beginPath(),f.moveTo(y,L+.5),f.lineTo(d,L+.5),f.stroke(),f.fillStyle=Pa()?"#9a9fa4":"#666a6e",D(P?13:E<24?14:16),f.fillText(iy[I],0,P?L-14:L)}let _=M(w),v=s.map(I=>{let L=I.getBoundingClientRect();return[L.left-p.left,L.top-p.top+L.height/2,L.width]}),T=I=>{let L=ks[I][2].length,[U,F,k]=v[I];return P?[U+k-L*h,F]:[U+80,F]},b=I=>Xd((w-ks[I.e][1]-I.i*1.1)/34);for(let I of r){let L=!!ks[I.e][5],U=b(I),F=M(I.at),k=C+E*(I.lane+.5),[B,W]=T(I.e),G=I.n*h;U?qh(f,it(F,B+I.i*h,U),it(k,W,U)-Math.sin(U*Math.PI)*10,G-R*(1-U),A,L):(f.fillStyle=Pa()?"rgba(255,255,255,.20)":"rgba(11,12,13,.13)",f.beginPath(),f.roundRect(F,k-A/2,G-R,A,Math.min(G-R,A)/2),f.fill(),w>I.at&&(f.save(),f.beginPath(),f.rect(F,k-A,_-F,A*2),f.clip(),qh(f,F,k,G-R,A,L),f.restore()))}ks.forEach(([I,L,U,,,F],k)=>{let B=pe((w-L-10)/26),W=pe((w-L-U.length*1.1-32)/8);W&&(f.globalAlpha=W,qh(f,...T(k),U.length*h,A,F),f.globalAlpha=1),s[k].style.setProperty("--k",B),s[k].style.setProperty("--in",`${(1-$d(B))*14}px`)});let x=Tn(ql-1,ql,w);f.globalAlpha=1-x,f.fillStyle=Pa()?"#f3f3ef":"#0b0c0d",f.fillRect(_-.5,0,1,C+E*4+4),f.globalAlpha=1;let S=ks.reduce((I,[L,U,,,,F])=>I+(w>U+14&&!F?(U-L)/60:0),0).toFixed(1),m=Math.min(w,ql)+540,g=`${((m/60|0)+11)%12+1}:${String(Math.floor(m%60/6)*6).padStart(2,"0")}`;a!==S+g&&(a=S+g,t.textContent=S,i.textContent=g)}return{root:n,draw:o,scrub:!0}}function Jd(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1}));function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=l.top>0?0:1),c.live=!1;continue}let d=e?1:pe(-l.top/(l.height-f)),u=c.p;c.p=c.p<0||e?d:c.p+(d-c.p)*(1-Math.exp(-o*9)),Math.abs(c.p-d)<1e-4&&(c.p=d);let p=innerWidth+"x"+f;(c.d.scrub?c.p!==u||!c.live||c.size!==p:!c.d.still||!c.live||c.size!==p)&&c.d.draw(c.p,o),c.live=!0,c.size=p}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var wt=n=>document.getElementById(n),Bs=document.body,sy=n=>[...document.querySelectorAll(n)],Jh=n=>n.getBoundingClientRect(),ui=()=>innerHeight,Ei=matchMedia("(prefers-reduced-motion: reduce)").matches,ka=matchMedia("(pointer: coarse)").matches,tp=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},ry=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),ay=matchMedia("(max-height:500px) and (orientation:landscape)"),_s=["constant","pointone","lab","essays","about"],np=Object.fromEntries(Ar.map(n=>[n.id,n.name])),Kd=n=>Math.max(-1,_s.indexOf(n)-(n==="constant"?0:1)),ip=n=>{let e=Vf[n];return`<header class="intro"><p>${e.text}</p><a class="more" href="${e.link[1]}">${e.link[0]}</a></header>`};for(let n of["lab","essays","about"])wt(n).insertAdjacentHTML("afterbegin",`<header class="intro"><p>${Ar.find(e=>e.id===n).text}</p></header>`);wt("constant").innerHTML=`${ip("constant")}<div class="claim"><h3>Six paid orders. Six jobs in the queue. Two orders are missing.</h3><p><a class="more" href="https://constantmachines.com/order-check">Check your own</a></p></div><div id="demo1"></div>`;wt("pointone").innerHTML=`${ip("pointone")}<div class="claim"><h3>A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.</h3><p>A made-up day.</p></div><div id="demo2"></div>`;var sp=[["demo1",Yd()],["demo2",Zd()]];for(let[n,e]of sp)wt(n).replaceWith(e.root);var Na=Jd(sp.map(n=>n[1]),Ei);wt("list").innerHTML=Ni.map(n=>`<a href="#${n.id}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("");wt("jobs").innerHTML=Gf.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("");wt("also").innerHTML=Wf.map(([n,e])=>`<div><dt>${n}</dt><dd>${e.map(([t,i])=>i?`<a href="${i}">${t}</a>`:`<span>${t}</span>`).join("")}</dd></div>`).join("");wt("contact").innerHTML=`<a class="mail" href="mailto:${Il.mail}">${Il.mail}</a><nav aria-label="Profiles">${Il.links.map(([n,e])=>`<a class="more" href="${e}">${n}</a>`).join("")}</nav>`;var Zl={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},oy=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas></div><h3><a href="#lab-${n}">${Fs[n].name}</a></h3><p>${Fs[n].line}</p></article>`;for(let n in Zl)wt(n).insertAdjacentHTML("beforeend",Zl[n].map(oy).join(""));var Da=sy("#tabs button"),$h="";function Ua(n){if(n!==$h){$h=n;for(let e of Da){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,wt(e.dataset.wall).hidden=!t}Si.see()}}Da.forEach((n,e)=>{n.addEventListener("click",()=>Ua(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=Da[(e+i+Da.length)%Da.length];Ua(s.dataset.wall),s.focus()})});var ly=new URLSearchParams(location.search),cy=["liquid","mercury","night"],zs=ly.get("look")||tp("look")||"liquid";cy.includes(zs)||(zs="liquid");var In=null,An="",Pn="",Kh=!1,jh=!1,ei="",jd=0,rp=null,Yh=innerWidth,ap=qd(wt("menu"),{reduced:Ei}),op=()=>{let n=zs==="night";Bs.dataset.look=zs,Bs.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4"};function Hs(){let n=!!(An||ei||Pn);In&&(In.on=!n,In.drain(An?Math.min(1,.35+Math.max(0,scrollY/ui())):0),In.see(!ei&&!Pn&&(!An||scrollY<ui()*.85))),Bs.dataset.view=ei?"essay":An,wt("bar").classList.toggle("solid",ei?scrollY>24:!!An&&scrollY>ui()*.74-76),Bs.classList.toggle("named",!n&&In?.at===0),ap.set(ei?2:An?Kd(An):In?Kd(Ar[In.at].id):-1)}var lp=()=>{let n=ei?Ni.find(e=>e.id===ei).title:Pn?Pn==="desert"?"Desert":Fs[Pn].name:An?np[An]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function hy(){if(innerWidth!==Yh)return;let n=ui();for(let e of[wt("post"),..._s.map(wt)]){let t=Jh(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){rp={e,f:(n/2-t.top)/t.height};return}}}addEventListener("scroll",()=>{jh||(hy(),Hs(),Si.see())},{passive:!0});addEventListener("resize",()=>{let n=rp,e=ka&&innerWidth!==Yh&&!jh;Yh=innerWidth,Na.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Jh(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-ui()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Na.redraw());var uy="cubic-bezier(.6,.02,.1,1)",fy=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?ui()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function $l(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),Ei||!e||!n.animate)return i?.();let a=n.animate([{clipPath:fy(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-ui()+"px"} 0px round 0px)`}],{duration:720,easing:uy,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Si=Wd({touch:ka,reduced:Ei,onleave:()=>Qh()}),Os=zd({touch:ka,reduced:Ei,onleave:()=>Qh()}),dy=n=>document.querySelector(`a[href="#lab-${n}"]`).closest(".tile").querySelector(".pic"),Yl=n=>{let e=Jh(n);return e.height&&e.bottom>40&&e.top<ui()-40?e:null};function Xh(n){if(n===Pn)return;let e=Pn;Ua(Object.keys(Zl).find(s=>Zl[s].includes(n||e)));let t=dy(n||e);if(e==="desert"&&Si.open(!1),Pn=n,jh=!!n,lp(),n){e&&e!=="desert"&&Os.exit();let s=Yl(t);if(document.documentElement.style.overflow="hidden",Na.pause(!0),n==="desert"){if(Bs.classList.add("playing"),!Si.open(!0))return Qh();$l(wt("arena"),s)}else{Si.hide(),Os.enter(n);let r=()=>{Pn===n&&Bs.classList.add("playing")};s?$l(wt("room"),s,!1,r):r()}return Hs()}Bs.classList.remove("playing"),document.documentElement.style.overflow="",Na.pause(!1),Kh=!1;let i=t.closest(".tile").querySelector("a");if(Yl(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=Yl(t);s&&!Ei?$l(wt("room"),s,!0,()=>{Pn||Os.exit()}):Os.exit()}i.focus({preventScroll:!0}),Hs(),Si.see()}function Qh(){let n=Pn,e=()=>{history.replaceState(null,"","#lab"),eu()};if(!Kh)return e();history.back(),setTimeout(()=>{Pn===n&&e()},400)}wt("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&(Kh=!0)});var py="cubic-bezier(.16,.9,.2,1)",Qd=n=>Ar.findIndex(e=>e.id===n),La=null;function my(n){if(n===An)return;let e=An,t=wt("home"),i=()=>{La=null,t.hidden=!0;for(let r of _s)wt(r).classList.remove("now")};if(An=n,La?.cancel(),La=null,!n){In.to(Jl?0:Qd(e),!0);let r=Math.min(scrollY,ui());if(scrollTo({top:0,behavior:"instant"}),Hs(),Ei||!t.animate)return i();La=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${ui()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),La.onfinish=i;return}t.hidden=!1;for(let r of _s)wt(r).classList.toggle("now",r===n);let s=_s[(_s.indexOf(n)+1)%_s.length];wt("onward").href="#"+s,wt("onward").innerHTML=`<span>Next</span><b>${np[s]}</b>`,scrollTo({top:0,behavior:"instant"}),In.to(Qd(n),Fa),Hs(),Na.redraw(),Si.see(),!(Fa||Ei||!t.animate)&&t.animate([{transform:`translateY(${ui()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:py,fill:"backwards"})}function gy(n){let e=Ni[(Ni.indexOf(n)+1)%Ni.length];wt("post").innerHTML=`<h1>${n.title}</h1><div class="text">${n.text.map(t=>`<p>${t}</p>`).join("")}</div><a class="next" href="#${e.id}"><span>Next essay</span><b>${e.title}</b></a>`}var Fa=!0,Jl=!1;function eu(){let n=decodeURIComponent(location.hash.slice(1)),e=n.startsWith("lab-")?n.slice(4):"",t=e==="desert"||Fs[e]?e:"",i=Ni.find(r=>r.id===n),s=!!ei;if(i){Pn&&Xh(""),ei||(jd=scrollY);let r=document.querySelector(`#list a[href="#${n}"]`),a=r&&Yl(r);ei=n,gy(i),wt("post").hidden=!1,wt("home").hidden=!0,Os.quiet(!0),scrollTo({top:0,behavior:"instant"}),Fa||$l(wt("post"),a,!1,null,wt("post").offsetHeight)}else{let r=t?"lab":n==="work"?"constant":n==="contact"?"about":_s.includes(n)?n:"";ei&&(ei="",wt("post").hidden=!0,wt("home").hidden=!An,Os.quiet(!1)),Pn&&!t&&Xh(""),r!==An?my(r):s&&!Fa&&scrollTo({top:jd,behavior:"instant"}),t&&Xh(t)}Jl&&In.to(0,!0),Fa=Jl=!1,lp(),Hs()}addEventListener("hashchange",eu);document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');e&&(e.hash==="#top"?(n.preventDefault(),location.hash?(Jl=!0,location.hash=""):In.to(0)):e.hash===location.hash&&!e.closest(".tile")&&(n.preventDefault(),scrollTo({top:0,behavior:Ei?"instant":"smooth"})))});Ua("games");op();In=zf(wt("lander"),{reduced:Ei,touch:ka,cards:Ar,look:zs,upright:()=>ry.matches,low:()=>ay.matches,tools:wt("bar"),onstep:()=>{In&&Hs()},onlook:n=>{zs=n,tp("look",n),op()}});eu();window.__room=Os;window.__nav=ap;window.__home=In;window.__page={get view(){return An},get look(){return zs},get group(){return $h},showGroup:Ua};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Si.build(),Si.see()},ka?800:1300))},{rootMargin:"130% 0px"}).observe(wt("arena"));var Zh=new Set,ep=0;function cp(){document.hidden||!Zh.size||ep>5||(ep++,Zh.delete("world")&&Si.mend())}document.addEventListener("webglcontextlost",n=>{Zh.add(n.target.id),setTimeout(cp,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(cp,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
