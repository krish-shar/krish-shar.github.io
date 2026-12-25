var yp=Object.defineProperty;var _p=(n,e)=>{for(var t in e)yp(n,t,{get:e[t],enumerable:!0})};var Pu=0,Ac=1,Lu=2;var sa=1,Du=2,xr=3,ss=0,Pn=1,fn=2,zt=0,vr=1,Rc=2,Cc=3,Ic=4,rs=5;var ui=100,Fu=101,Nu=102,Uu=103,zo=104,ku=200,fi=201,Ou=202,Bu=203,Pc=204,Lc=205,zu=206,Hu=207,Vu=208,Gu=209,Wu=210,qu=211,Xu=212,$u=213,Yu=214,co=0,ho=1,uo=2,lr=3,fo=4,po=5,mo=6,go=7,Dc=0,Zu=1,Ju=2,Vn=0,Fc=1,Nc=2,Uc=3,kc=4,Oc=5,Bc=6,zc=7;var Hc=300,as=301,Is=302,Ho=303,Vo=304,ra=306,xo=1e3,xi=1001,vo=1002,un=1003,Ku=1004;var aa=1005;var Mt=1006,Go=1007;var dn=1008;var Gn=1009,Vc=1010,Gc=1011,yr=1012,Wo=1013,Wn=1014,Ln=1015,Tt=1016,qo=1017,Xo=1018,_r=1020,Wc=35902,qc=35899,Xc=1021,$c=1022,on=1023,vi=1026,os=1027,oa=1028,$o=1029,wi=1030,Yo=1031;var Zo=1033,la=33776,ca=33777,ha=33778,ua=33779,Jo=35840,Ko=35841,jo=35842,Qo=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,fa=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,hl=37812,ul=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,yl=37821,_l=36492,Ml=36494,bl=36495,wl=36283,Sl=36284,da=36285,El=36286;var Wr=2300,yo=2301,oo=2302,Mc=2303,bc=2400,wc=2401,Sc=2402;var ju=3200;var Yc=0,Qu=1,Kn="",Bn="srgb",qr="srgb-linear",Xr="linear",kt="srgb";var lo=7680;var ef=519,tf=512,nf=513,sf=514,Tl=515,rf=516,af=517,Al=518,of=519,lf=35044;var pa="300 es",hi=2e3,$r=2001;function Mp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cf(){let n=Yr("canvas");return n.style.display="block",n}var uu={},Rs=null;function Zc(n){Rs=n}function Jc(...n){let e="THREE."+n.shift();Rs?Rs("log",e,...n):console.log(e,...n)}function hf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=hf(n);let e="THREE."+n.shift();if(Rs)Rs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=hf(n);let e="THREE."+n.shift();if(Rs)Rs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function As(...n){let e=n.join(" ");e in uu||(uu[e]=!0,nt(...n))}function uf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ff={[co]:ho,[uo]:mo,[fo]:go,[lr]:po,[ho]:co,[mo]:uo,[go]:fo,[po]:lr},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fu=1234567,Vr=Math.PI/180,cr=180/Math.PI;function Mr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Kc(n,e){return(n%e+e)%e}function wp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Sp(n,e,t){return n!==e?(t-n)/(e-n):0}function Gr(n,e,t){return(1-t)*n+t*e}function Ep(n,e,t,i){return Gr(n,e,1-Math.exp(-t*i))}function Tp(n,e=1){return e-Math.abs(Kc(n,e*2)-e)}function Ap(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Cp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ip(n,e){return n+Math.random()*(e-n)}function Pp(n){return n*(.5-Math.random())}function Lp(n){n!==void 0&&(fu=n);let e=fu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dp(n){return n*Vr}function Fp(n){return n*cr}function Np(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Up(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Op(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),M=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*M,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*M,o*l);break;case"ZYZ":n.set(c*M,c*p,o*f,o*l);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ar(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var jc={DEG2RAD:Vr,RAD2DEG:cr,generateUUID:Mr,clamp:vt,euclideanModulo:Kc,mapLinear:wp,inverseLerp:Sp,lerp:Gr,damp:Ep,pingpong:Tp,smoothstep:Ap,smootherstep:Rp,randInt:Cp,randFloat:Ip,randFloatSpread:Pp,seededRandom:Lp,degToRad:Dp,radToDeg:Fp,isPowerOfTwo:Np,ceilPowerOfTwo:Up,floorPowerOfTwo:kp,setQuaternionFromProperEuler:Op,normalize:Cn,denormalize:ar},ih=class ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var je=ih,zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],M=r[a+2],I=r[a+3];if(d!==I||c!==u||l!==p||f!==M){let y=c*u+l*p+f*M+d*I;y<0&&(u=-u,p=-p,M=-M,I=-I,y=-y);let h=1-o;if(y<.9995){let b=Math.acos(y),C=Math.sin(b);h=Math.sin(h*b)/C,o=Math.sin(o*b)/C,c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+I*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+I*o;let b=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=b,l*=b,f*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],M=r[a+3];return e[t]=o*M+f*d+c*p-l*u,e[t+1]=c*M+f*u+l*d-o*p,e[t+2]=l*M+f*p+o*u-c*d,e[t+3]=f*M-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),M=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"YXZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"ZXY":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"ZYX":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"YZX":this._x=u*f*d+l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d-u*p*M;break;case"XZY":this._x=u*f*d-l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d+u*p*M;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var ee=sh,tc=new ee,du=new zn,rh=class rh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],M=i[8],I=s[0],y=s[3],h=s[6],b=s[1],C=s[4],S=s[7],R=s[2],A=s[5],L=s[8];return r[0]=a*I+o*b+c*R,r[3]=a*y+o*C+c*A,r[6]=a*h+o*S+c*L,r[1]=l*I+f*b+d*R,r[4]=l*y+f*C+d*A,r[7]=l*h+f*S+d*L,r[2]=u*I+p*b+M*R,r[5]=u*y+p*C+M*A,r[8]=u*h+p*S+M*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,M=t*d+i*u+s*p;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=d*I,e[1]=(s*l-f*i)*I,e[2]=(o*i-s*a)*I,e[3]=u*I,e[4]=(f*t-s*c)*I,e[5]=(s*r-o*t)*I,e[6]=p*I,e[7]=(i*c-l*t)*I,e[8]=(a*t-i*r)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return As("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nc.makeScale(e,t)),this}rotate(e){return As("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nc.makeRotation(-e)),this}translate(e,t){return As("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var ot=rh,nc=new ot,pu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return As("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return As("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:e,whitePoint:i,transfer:Xr,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var _t=Bp();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function or(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $s,_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=Yr("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zp=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ic(s[a].image)):r.push(ic(s[a]))}else r=ic(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ic(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Hp=0,sc=new ee,In=class n extends yi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=xi,s=xi,r=Mt,a=dn,o=on,c=Gn,l=n.DEFAULT_ANISOTROPY,f=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Mr(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sc).x}get height(){return this.source.getSize(sc).y}get depth(){return this.source.getSize(sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Hc;In.DEFAULT_ANISOTROPY=1;var ah=class ah{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],M=c[9],I=c[2],y=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-I)<.01&&Math.abs(M-y)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+I)<.1&&Math.abs(M+y)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,S=(p+1)/2,R=(h+1)/2,A=(f+u)/4,L=(d+I)/4,_=(M+y)/4;return C>S&&C>R?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=A/i,r=L/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=A/s,r=_/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=L/r,s=_/r),this.set(i,s,r,t),this}let b=Math.sqrt((y-M)*(y-M)+(d-I)*(d-I)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(y-M)/b,this.y=(d-I)/b,this.z=(u-f)/b,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;var bt=ah,Mo=class extends yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new In(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zr=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bo=class extends In{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bo=class Bo{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=M,h[11]=I,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,M=o*f,I=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+M*l,t[5]=u-I*l,t[9]=-o*c,t[2]=I-u*l,t[6]=M+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,M=l*f,I=l*d;t[0]=u+I*o,t[4]=M*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-M,t[6]=I+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,M=l*f,I=l*d;t[0]=u-I*o,t[4]=-a*d,t[8]=M+p*o,t[1]=p+M*o,t[5]=a*f,t[9]=I-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,M=o*f,I=o*d;t[0]=c*f,t[4]=M*l-p,t[8]=u*l+I,t[1]=c*d,t[5]=I*l+u,t[9]=p*l-M,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,M=o*c,I=o*l;t[0]=c*f,t[4]=I-u*d,t[8]=M*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+M,t[10]=u-I*d}else if(e.order==="XZY"){let u=a*c,p=a*l,M=o*c,I=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+I,t[5]=a*f,t[9]=p*d-M,t[2]=M*d-p,t[6]=o*f,t[10]=I*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Gp)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Yi.crossVectors(i,kn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Yi.crossVectors(i,kn)),Yi.normalize(),Va.crossVectors(kn,Yi),s[0]=Yi.x,s[4]=Va.x,s[8]=kn.x,s[1]=Yi.y,s[5]=Va.y,s[9]=kn.y,s[2]=Yi.z,s[6]=Va.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],M=i[2],I=i[6],y=i[10],h=i[14],b=i[3],C=i[7],S=i[11],R=i[15],A=s[0],L=s[4],_=s[8],v=s[12],T=s[1],w=s[5],x=s[9],E=s[13],m=s[2],g=s[6],P=s[10],D=s[14],U=s[3],F=s[7],O=s[11],k=s[15];return r[0]=a*A+o*T+c*m+l*U,r[4]=a*L+o*w+c*g+l*F,r[8]=a*_+o*x+c*P+l*O,r[12]=a*v+o*E+c*D+l*k,r[1]=f*A+d*T+u*m+p*U,r[5]=f*L+d*w+u*g+p*F,r[9]=f*_+d*x+u*P+p*O,r[13]=f*v+d*E+u*D+p*k,r[2]=M*A+I*T+y*m+h*U,r[6]=M*L+I*w+y*g+h*F,r[10]=M*_+I*x+y*P+h*O,r[14]=M*v+I*E+y*D+h*k,r[3]=b*A+C*T+S*m+R*U,r[7]=b*L+C*w+S*g+R*F,r[11]=b*_+C*x+S*P+R*O,r[15]=b*v+C*E+S*D+R*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],M=e[3],I=e[7],y=e[11],h=e[15],b=c*p-l*u,C=o*p-l*d,S=o*u-c*d,R=a*p-l*f,A=a*u-c*f,L=a*d-o*f;return t*(I*b-y*C+h*S)-i*(M*b-y*R+h*A)+s*(M*C-I*R+h*L)-r*(M*S-I*A+y*L)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],M=e[12],I=e[13],y=e[14],h=e[15],b=t*o-i*a,C=t*c-s*a,S=t*l-r*a,R=i*c-s*o,A=i*l-r*o,L=s*l-r*c,_=f*I-d*M,v=f*y-u*M,T=f*h-p*M,w=d*y-u*I,x=d*h-p*I,E=u*h-p*y,m=b*E-C*x+S*w+R*T-A*v+L*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=(o*E-c*x+l*w)*g,e[1]=(s*x-i*E-r*w)*g,e[2]=(I*L-y*A+h*R)*g,e[3]=(u*A-d*L-p*R)*g,e[4]=(c*T-a*E-l*v)*g,e[5]=(t*E-s*T+r*v)*g,e[6]=(y*S-M*L-h*C)*g,e[7]=(f*L-u*S+p*C)*g,e[8]=(a*x-o*T+l*_)*g,e[9]=(i*T-t*x-r*_)*g,e[10]=(M*A-I*S+h*b)*g,e[11]=(d*S-f*A-p*b)*g,e[12]=(o*v-a*w-c*_)*g,e[13]=(t*w-i*v+s*_)*g,e[14]=(I*C-M*R-y*b)*g,e[15]=(f*R-d*C+u*b)*g,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,M=r*d,I=a*f,y=a*d,h=o*d,b=c*l,C=c*f,S=c*d,R=i.x,A=i.y,L=i.z;return s[0]=(1-(I+h))*R,s[1]=(p+S)*R,s[2]=(M-C)*R,s[3]=0,s[4]=(p-S)*A,s[5]=(1-(u+h))*A,s[6]=(y+b)*A,s[7]=0,s[8]=(M+C)*L,s[9]=(y-b)*L,s[10]=(1-(u+I))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),c=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let l=1/a,f=1/o,d=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=f,ai.elements[5]*=f,ai.elements[6]*=f,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=hi,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),M,I;if(c)M=r/(a-r),I=a*r/(a-r);else if(o===hi)M=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===$r)M=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=I,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),M,I;if(c)M=1/(a-r),I=a/(a-r);else if(o===hi)M=-2/(a-r),I=-(a+r)/(a-r);else if(o===$r)M=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=M,l[14]=I,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Bo.prototype.isMatrix4=!0;var Yt=Bo,Ys=new ee,ai=new Yt,Vp=new ee(0,0,0),Gp=new ee(1,1,1),Yi=new ee,Va=new ee,kn=new ee,gu=new Yt,xu=new zn,_i=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wp=0,vu=new ee,Zs=new zn,Pi=new Yt,Ga=new ee,Or=new ee,qp=new ee,Xp=new zn,yu=new ee(1,0,0),_u=new ee(0,1,0),Mu=new ee(0,0,1),bu={type:"added"},$p={type:"removed"},Js={type:"childadded",child:null},rc={type:"childremoved",child:null},Yn=class n extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new _i,i=new zn,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ot}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ga.copy(e):Ga.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Or,Ga,this.up):Pi.lookAt(Ga,Or,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Js.child=e,this.dispatchEvent(Js),Js.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),rc.child=e,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),M=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),M.length>0&&(i.nodes=M)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yn.DEFAULT_UP=new ee(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ts=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let I of e.hand.values()){let y=t.getJointPose(I,i),h=this._getHandJoint(l,I);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,M=.005;l.inputState.pinching&&u>p+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ts;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},Wa={h:0,s:0,l:0};function ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=Kc(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ac(a,r,e+1/3),this.g=ac(a,r,e),this.b=ac(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let i=df[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return _t.workingToColorSpace(Sn.copy(this),e),Math.round(vt(Sn.r*255,0,255))*65536+Math.round(vt(Sn.g*255,0,255))*256+Math.round(vt(Sn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Bn){_t.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(Wa);let i=Gr(Zi.h,Wa.h,t),s=Gr(Zi.s,Wa.s,t),r=Gr(Zi.l,Wa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new gt;gt.NAMES=df;var qt=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new ee,Li=new ee,oc=new ee,Di=new ee,Ks=new ee,js=new ee,wu=new ee,lc=new ee,cc=new ee,hc=new ee,uc=new bt,fc=new bt,dc=new bt,Qi=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),Li.subVectors(i,t),oc.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Li),c=oi.dot(oc),l=Li.dot(Li),f=Li.dot(oc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,M=(a*f-o*c)*u;return r.set(1-p-M,M,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return uc.setScalar(0),fc.setScalar(0),dc.setScalar(0),uc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,i),dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(fc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),Li.subVectors(e,t),oi.cross(Li).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),oi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ks.subVectors(s,i),js.subVectors(r,i),lc.subVectors(e,i);let c=Ks.dot(lc),l=js.dot(lc);if(c<=0&&l<=0)return t.copy(i);cc.subVectors(e,s);let f=Ks.dot(cc),d=js.dot(cc);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Ks,a);hc.subVectors(e,r);let p=Ks.dot(hc),M=js.dot(hc);if(M>=0&&p<=M)return t.copy(r);let I=p*l-c*M;if(I<=0&&l>=0&&M<=0)return o=l/(l-M),t.copy(i).addScaledVector(js,o);let y=f*M-p*d;if(y<=0&&d-f>=0&&p-M>=0)return wu.subVectors(r,s),o=(d-f)/(d-f+(p-M)),t.copy(s).addScaledVector(wu,o);let h=1/(y+I+u);return a=I*h,o=u*h,t.copy(i).addScaledVector(Ks,a).addScaledVector(js,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,li):li.fromBufferAttribute(r,a),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Xa.subVectors(this.max,Br),Qs.subVectors(e.a,Br),er.subVectors(e.b,Br),tr.subVectors(e.c,Br),Ji.subVectors(er,Qs),Ki.subVectors(tr,er),bs.subVectors(Qs,tr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-bs.z,bs.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,bs.z,0,-bs.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-bs.y,bs.x,0];return!pc(t,Qs,er,tr,Xa)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Qs,er,tr,Xa))?!1:($a.crossVectors(Ji,Ki),t=[$a.x,$a.y,$a.z],pc(t,Qs,er,tr,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],li=new ee,qa=new es,Qs=new ee,er=new ee,tr=new ee,Ji=new ee,Ki=new ee,bs=new ee,Br=new ee,Xa=new ee,$a=new ee,ws=new ee;function pc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),c=e.dot(ws),l=t.dot(ws),f=i.dot(ws);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Ui=Zp();function Zp(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Jp(n){Math.abs(n)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),n=vt(n,-65504,65504),Ui.floatView[0]=n;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Kp(n){let e=n>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(n&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var Zn=class{static toHalfFloat(e){return Jp(e)}static fromHalfFloat(e){return Kp(e)}},en=new ee,Ya=new je,jp=0,gn=class extends yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lf,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ar(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ar(t,this.array)),t}setX(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ar(t,this.array)),t}setY(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ar(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ar(t,this.array)),t}setW(e,t){return this.normalized&&(t=Cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Cn(t,this.array),i=Cn(i,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Kr=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jr=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qp=new es,zr=new ee,mc=new ee,fr=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(zr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(mc)),this.expandByPoint(zr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e0=0,$n=new Yt,gc=new Yn,nr=new ee,On=new es,Hr=new es,hn=new ee,xn=class n extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mp(e)?jr:Kr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(On.min,Hr.min),On.expandByPoint(hn),hn.addVectors(On.max,Hr.max),On.expandByPoint(hn)):(On.expandByPoint(Hr.min),On.expandByPoint(Hr.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)hn.fromBufferAttribute(o,l),c&&(nr.fromBufferAttribute(e,l),hn.add(nr)),s=Math.max(s,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new ee,c[_]=new ee;let l=new ee,f=new ee,d=new ee,u=new je,p=new je,M=new je,I=new ee,y=new ee;function h(_,v,T){l.fromBufferAttribute(i,_),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,v),M.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),M.sub(u);let w=1/(p.x*M.y-M.x*p.y);isFinite(w)&&(I.copy(f).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(w),y.copy(d).multiplyScalar(p.x).addScaledVector(f,-M.x).multiplyScalar(w),o[_].add(I),o[v].add(I),o[T].add(I),c[_].add(y),c[v].add(y),c[T].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,v=b.length;_<v;++_){let T=b[_],w=T.start,x=T.count;for(let E=w,m=w+x;E<m;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let C=new ee,S=new ee,R=new ee,A=new ee;function L(_){R.fromBufferAttribute(s,_),A.copy(R);let v=o[_];C.copy(v),C.sub(R.multiplyScalar(R.dot(v))).normalize(),S.crossVectors(A,v);let w=S.dot(c[_])<0?-1:1;a.setXYZW(_,C.x,C.y,C.z,w)}for(let _=0,v=b.length;_<v;++_){let T=b[_],w=T.start,x=T.count;for(let E=w,m=w+x;E<m;E+=3)L(e.getX(E+0)),L(e.getX(E+1)),L(e.getX(E+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,c=new ee,l=new ee,f=new ee,d=new ee;if(e)for(let u=0,p=e.count;u<p;u+=3){let M=e.getX(u+0),I=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,I),a.fromBufferAttribute(t,y),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,I),l.fromBufferAttribute(i,y),o.add(f),c.add(f),l.add(f),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(I,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,M=0;for(let I=0,y=c.length;I<y;I++){o.isInterleavedBufferAttribute?p=c[I]*o.data.stride+o.offset:p=c[I]*f;for(let h=0;h<f;h++)u[M++]=l[p++]}return new gn(u,f,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new ee,t0=new ee,n0=new ot,ci=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xc.subVectors(i,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n0.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i0=0,Cs=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=vr,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ni=new ee,vc=new ee,Za=new ee,Ja=new ee,wo=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),c=-Ja.dot(Za),l=Ja.lengthSq(),f=Math.abs(1-a*a),d,u,p,M;if(f>0)if(d=a*c-o,u=a*o-c,M=r*f,d>=0)if(u>=-M)if(u<=M){let I=1/f;d*=I,u*=I,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-M?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=M?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vc).addScaledVector(Za,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ni.subVectors(e.center,this.origin);let i=Ni.dot(this.direction),s=Ni.dot(Ni)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,M=t.x-a.x,I=t.y-a.y,y=t.z-a.z,h=i.x-a.x,b=i.y-a.y,C=i.z-a.z,S=Math.abs(c),R=Math.abs(l),A=Math.abs(f),L,_,v,T,w,x,E,m,g,P,D,U;if(S>=R&&S>=A?(v=c,x=d,g=M,U=h,c>=0?(L=l,_=f,T=u,w=p,E=I,m=y,P=b,D=C):(L=f,_=l,T=p,w=u,E=y,m=I,P=C,D=b)):R>=A?(v=l,x=u,g=I,U=b,l>=0?(L=f,_=c,T=p,w=d,E=y,m=M,P=C,D=h):(L=c,_=f,T=d,w=p,E=M,m=y,P=h,D=C)):(v=f,x=p,g=y,U=C,f>=0?(L=c,_=l,T=d,w=u,E=M,m=I,P=h,D=b):(L=l,_=c,T=u,w=d,E=I,m=M,P=b,D=h)),v===0)return null;let F=L/v,O=_/v,k=1/v,W=T-F*x,G=w-O*x,V=E-F*g,q=m-O*g,Q=P-F*U,z=D-O*U,X=Q*q-z*V,j=W*z-G*Q,fe=V*G-q*W;if(s){if(X<0||j<0||fe<0)return null}else if((X<0||j<0||fe<0)&&(X>0||j>0||fe>0))return null;let ae=X+j+fe;if(ae===0)return null;let me=k*(X*x+j*g+fe*U);return(ae>0?me<0:me>0)?null:this.at(me/ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qr=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new Yt,Ss=new wo,Ka=new fr,Eu=new ee,ja=new ee,Qa=new ee,eo=new ee,yc=new ee,to=new ee,Tu=new ee,no=new ee,mt=class extends Yn{constructor(e=new xn,t=new Qr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){to.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(yc.fromBufferAttribute(d,e),a?to.addScaledVector(yc,f):to.addScaledVector(yc.sub(t),f))}t.add(to)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(Ka.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Ka,Eu)===null||Ss.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,I=u.length;M<I;M++){let y=u[M],h=a[y.materialIndex],b=Math.max(y.start,p.start),C=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let S=b,R=C;S<R;S+=3){let A=o.getX(S),L=o.getX(S+1),_=o.getX(S+2);s=io(this,h,e,i,l,f,d,A,L,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),I=Math.min(o.count,p.start+p.count);for(let y=M,h=I;y<h;y+=3){let b=o.getX(y),C=o.getX(y+1),S=o.getX(y+2);s=io(this,a,e,i,l,f,d,b,C,S),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,I=u.length;M<I;M++){let y=u[M],h=a[y.materialIndex],b=Math.max(y.start,p.start),C=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let S=b,R=C;S<R;S+=3){let A=S,L=S+1,_=S+2;s=io(this,h,e,i,l,f,d,A,L,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),I=Math.min(c.count,p.start+p.count);for(let y=M,h=I;y<h;y+=3){let b=y,C=y+1,S=y+2;s=io(this,a,e,i,l,f,d,b,C,S),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function s0(n,e,t,i,s,r,a,o){let c;if(e.side===Pn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ss,o),c===null)return null;no.copy(o),no.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(no);return l<t.near||l>t.far?null:{distance:l,point:no.clone(),object:n}}function io(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ja),n.getVertexPosition(c,Qa),n.getVertexPosition(l,eo);let f=s0(n,e,t,i,ja,Qa,eo,Tu);if(f){let d=new ee;Qi.getBarycoord(Tu,ja,Qa,eo,d),s&&(f.uv=Qi.getInterpolatedAttribute(s,o,c,l,d,new je)),r&&(f.uv1=Qi.getInterpolatedAttribute(r,o,c,l,d,new je)),a&&(f.normal=Qi.getInterpolatedAttribute(a,o,c,l,d,new ee),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ee,materialIndex:0};Qi.getNormal(ja,Qa,eo,u.normal),f.face=u,f.barycoord=d}return f}var Jn=class extends In{constructor(e=null,t=1,i=1,s,r,a,o,c,l=un,f=un,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Es=new fr,r0=new je(.5,.5),so=new ee,ea=class{constructor(e=new ci,t=new ci,i=new ci,s=new ci,r=new ci,a=new ci){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],M=r[8],I=r[9],y=r[10],h=r[11],b=r[12],C=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,p-f,h-M,R-b).normalize(),s[1].setComponents(l+a,p+f,h+M,R+b).normalize(),s[2].setComponents(l+o,p+d,h+I,R+C).normalize(),s[3].setComponents(l-o,p-d,h-I,R-C).normalize(),i)s[4].setComponents(c,u,y,S).normalize(),s[5].setComponents(l-c,p-u,h-y,R-S).normalize();else if(s[4].setComponents(l-c,p-u,h-y,R-S).normalize(),t===hi)s[5].setComponents(l+c,p+u,h+y,R+S).normalize();else if(t===$r)s[5].setComponents(c,u,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=r0.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(so.x=s.normal.x>0?e.max.x:e.min.x,so.y=s.normal.y>0?e.max.y:e.min.y,so.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ta=class extends In{constructor(e=[],t=as,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dr=class extends In{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends In{constructor(e,t,i=Wn,s,r,a,o=un,c=un,l,f=vi,d=1){if(f!==vi&&f!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends Mi{constructor(e,t=Wn,i=as,s,r,a=un,o=un,c,l=vi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pr=class n extends xn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;M("z","y","x",-1,-1,i,t,e,a,r,0),M("z","y","x",1,-1,i,t,-e,a,r,1),M("x","z","y",1,1,e,i,t,s,a,2),M("x","z","y",1,-1,e,i,-t,s,a,3),M("x","y","z",1,-1,e,t,i,s,r,4),M("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function M(I,y,h,b,C,S,R,A,L,_,v){let T=S/L,w=R/_,x=S/2,E=R/2,m=A/2,g=L+1,P=_+1,D=0,U=0,F=new ee;for(let O=0;O<P;O++){let k=O*w-E;for(let W=0;W<g;W++){let G=W*T-x;F[I]=G*b,F[y]=k*C,F[h]=m,l.push(F.x,F.y,F.z),F[I]=0,F[y]=0,F[h]=A>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/L),d.push(1-O/_),D+=1}}for(let O=0;O<_;O++)for(let k=0;k<L;k++){let W=u+k+g*O,G=u+k+g*(O+1),V=u+(k+1)+g*(O+1),q=u+(k+1)+g*O;c.push(W,G,q),c.push(G,V,q),U+=6}o.addGroup(p,U,v),p+=U,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class n extends xn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],M=[],I=[],y=[];for(let h=0;h<f;h++){let b=h*u-a;for(let C=0;C<l;C++){let S=C*d-r;M.push(S,-b,0),I.push(0,0,1),y.push(C/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<o;b++){let C=b+l*h,S=b+l*(h+1),R=b+1+l*(h+1),A=b+1+l*h;p.push(C,S,A),p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new tn(M,3)),this.setAttribute("normal",new tn(I,3)),this.setAttribute("uv",new tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var mr=class n extends xn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new ee,u=new ee,p=[],M=[],I=[],y=[];for(let h=0;h<=i;h++){let b=[],C=h/i,S=a+C*o,R=e*Math.cos(S),A=Math.sqrt(e*e-R*R),L=0;h===0&&a===0?L=.5/t:h===i&&c===Math.PI&&(L=-.5/t);for(let _=0;_<=t;_++){let v=_/t,T=s+v*r;d.x=-A*Math.cos(T),d.y=R,d.z=A*Math.sin(T),M.push(d.x,d.y,d.z),u.copy(d).normalize(),I.push(u.x,u.y,u.z),y.push(v+L,1-C),b.push(l++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let C=f[h][b+1],S=f[h][b],R=f[h+1][b],A=f[h+1][b+1];(h!==0||a>0)&&p.push(C,S,A),(h!==i-1||c<Math.PI)&&p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new tn(M,3)),this.setAttribute("normal",new tn(I,3)),this.setAttribute("uv",new tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Au(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Au(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function En(n){let e={};for(let t=0;t<n.length;t++){let i=Ps(n[t]);for(let s in i)e[s]=i[s]}return e}function Au(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function a0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var pf={clone:Ps,merge:En},o0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=a0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var To=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ao=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _c(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ro=class extends ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wc:r=e,o=2*t-i;break;case Sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wc:a=e,c=2*i-t;break;case Sc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,M=(i-t)/(s-t),I=M*M,y=I*M,h=-u*y+2*u*I-u*M,b=(1+u)*y+(-1.5-2*u)*I+(-.5+u)*M+1,C=(-1-p)*y+(1.5+p)*I+.5*M,S=p*y-p*I;for(let R=0;R!==o;++R)r[R]=h*a[f+R]+b*a[l+R]+C*a[c+R]+S*a[d+R];return r}},Co=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},Io=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Po=class extends ts{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let M=(i-t)/(s-t),I=1-M;for(let y=0;y!==o;++y)r[y]=a[l+y]*I+a[c+y]*M;return r}let u=o*2,p=e-1;for(let M=0;M!==o;++M){let I=a[l+M],y=a[c+M],h=p*u+M*2,b=d[h],C=d[h+1],S=e*u+M*2,R=f[S],A=f[S+1],L=h0(i,t,b,R,s);r[M]=mf(L,I,C,A,y)}return r}};function mf(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function c0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function h0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=mf(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=c0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),_c(e.settings)&&(i.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case yo:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return yo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;_c(this.settings)&&(Ru(this.settings.inTangents,e),Ru(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){it("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){it("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&bp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){it("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===oo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let M=0;M!==i;++M){let I=t[d+M];if(I!==t[u+M]||I!==t[p+M]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,_c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ru(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=yo;var ns=class extends Hn{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Wr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Lo.prototype.ValueTypeName="color";var Do=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};Do.prototype.ValueTypeName="number";var Fo=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)zn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ia=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Hn{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Wr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};No.prototype.ValueTypeName="vector";var Uo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],M=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new Uo,ko=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=new ee,ao=new zn,gi=new ee,bi=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,ao,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ro,ao,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ro,ao,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new ee,Cu=new je,Iu=new je,mn=class extends bi{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,Iu),t.subVectors(Iu,Cu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Oi=class extends bi{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sr=-90,rr=1,gr=class extends Yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new mn(sr,rr,e,t);r.layers=this.layers,this.add(r);let a=new mn(sr,rr,e,t);a.layers=this.layers,this.add(a);let o=new mn(sr,rr,e,t);o.layers=this.layers,this.add(o);let c=new mn(sr,rr,e,t);c.layers=this.layers,this.add(c);let l=new mn(sr,rr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let I=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=I,e.setRenderTarget(i,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},Oo=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var eh="\\[\\]\\.:\\/",u0=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",f0="[^"+eh.replace("\\.","")+"]",d0=/((?:WC+[\/:])*)/.source.replace("WC",th),p0=/(WCOD+)?/.source.replace("WCOD",f0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),x0=new RegExp("^"+d0+p0+m0+g0+"$"),v0=["material","materials","bones","map"],Ec=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);v0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;it("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Ec;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Py=new Float32Array(1);var oh=class oh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};oh.prototype.isMatrix2=!0;var Tc=oh;function nh(n,e,t,i){let s=y0(i);switch(t){case Xc:return n*e;case oa:return n*e/s.components*s.byteLength;case $o:return n*e/s.components*s.byteLength;case wi:return n*e*2/s.components*s.byteLength;case Yo:return n*e*2/s.components*s.byteLength;case $c:return n*e*3/s.components*s.byteLength;case on:return n*e*4/s.components*s.byteLength;case Zo:return n*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Qo:return Math.max(n,16)*Math.max(e,8)/4;case Jo:case jo:return Math.max(n,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case nl:case fa:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case Ml:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case da:case El:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(n){switch(n){case Gn:case Vc:return{byteLength:1,components:1};case yr:case Gc:case Tt:return{byteLength:2,components:1};case qo:case Xo:return{byteLength:2,components:4};case Wn:case Wo:case Ln:return{byteLength:4,components:1};case Wc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Of(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function M0(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,M)=>p.start-M.start);let u=0;for(let p=1;p<d.length;p++){let M=d[u],I=d[p];I.start<=M.start+M.count+1?M.count=Math.max(M.count,I.start+I.count-M.start):(++u,d[u]=I)}d.length=u+1;for(let p=0,M=d.length;p<M;p++){let I=d[p];n.bufferSubData(l,I.start*f.BYTES_PER_ELEMENT,f,I.start,I.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var b0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,j0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,em=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,am=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,_m=`uniform sampler2D dfgLUT;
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
}`,Mm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`#ifdef USE_MORPHTARGETS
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
#endif`,Bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,og=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,qg=`#define PHONG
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
}`,Xg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Yg=`#define TOON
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
}`,Zg=`#define TOON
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
}`,Jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:b0,alphahash_pars_fragment:w0,alphamap_fragment:S0,alphamap_pars_fragment:E0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:R0,aomap_pars_fragment:C0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:F0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:G0,color_vertex:W0,common:q0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:$0,displacementmap_pars_vertex:Y0,displacementmap_vertex:Z0,emissivemap_fragment:J0,emissivemap_pars_fragment:K0,colorspace_fragment:j0,colorspace_pars_fragment:Q0,envmap_fragment:em,envmap_common_pars_fragment:tm,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:am,fog_fragment:om,fog_pars_fragment:lm,gradientmap_pars_fragment:cm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:_m,lights_fragment_begin:Mm,lights_fragment_maps:bm,lights_fragment_end:wm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Am,logdepthbuf_vertex:Rm,map_fragment:Cm,map_pars_fragment:Im,map_particle_fragment:Pm,map_particle_pars_fragment:Lm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Fm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:km,morphtarget_pars_vertex:Om,morphtarget_vertex:Bm,normal_fragment_begin:zm,normal_fragment_maps:Hm,normal_pars_fragment:Vm,normal_pars_vertex:Gm,normal_vertex:Wm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:Km,premultiplied_alpha_fragment:jm,project_vertex:Qm,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:_g,worldpos_vertex:Mg,background_vert:bg,background_frag:wg,backgroundCube_vert:Sg,backgroundCube_frag:Eg,cube_vert:Tg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Ig,distance_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Fg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:kg,meshlambert_vert:Og,meshlambert_frag:Bg,meshmatcap_vert:zg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Gg,meshphong_vert:Wg,meshphong_frag:qg,meshphysical_vert:Xg,meshphysical_frag:$g,meshtoon_vert:Yg,meshtoon_frag:Zg,points_vert:Jg,points_frag:Kg,shadow_vert:jg,shadow_frag:Qg,sprite_vert:e1,sprite_frag:t1},Ue={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ei={basic:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:En([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:En([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:En([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:En([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:En([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:En([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:En([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:En([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:En([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:En([Ue.common,Ue.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:En([Ue.lights,Ue.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ei.physical={uniforms:En([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Rl={r:0,b:0,g:0},n1=new Yt,Bf=new ot;Bf.set(-1,0,0,0,1,0,0,0,1);function i1(n,e,t,i,s,r){let a=new gt(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let S=b.backgroundBlurriness>0;C=e.get(C,S)}return C}function M(b){let C=!1,S=p(b);S===null?y(a,o):S&&S.isColor&&(y(S,1),C=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function I(b,C){let S=p(C);S&&(S.isCubeTexture||S.mapping===ra)?(l===void 0&&(l=new mt(new pr(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Ps(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n1.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bf),l.material.toneMapped=_t.getTransfer(S.colorSpace)!==kt,(f!==S||d!==S.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new mt(new Xt(2,2),new Et({name:"BackgroundMaterial",uniforms:Ps(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=_t.getTransfer(S.colorSpace)!==kt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function y(b,C){b.getRGB(Rl,Qc(n)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(a,o)},render:M,addToRenderList:I,dispose:h}}function s1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(w,x,E,m,g){let P=!1,D=d(w,m,E,x);r!==D&&(r=D,l(r.object)),P=p(w,m,E,g),P&&M(w,m,E,g),g!==null&&e.update(g,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,S(w,x,E,m),g!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(g).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function d(w,x,E,m){let g=m.wireframe===!0,P=i[x.id];P===void 0&&(P={},i[x.id]=P);let D=w.isInstancedMesh===!0?w.id:0,U=P[D];U===void 0&&(U={},P[D]=U);let F=U[E.id];F===void 0&&(F={},U[E.id]=F);let O=F[g];return O===void 0&&(O=u(c()),F[g]=O),O}function u(w){let x=[],E=[],m=[];for(let g=0;g<t;g++)x[g]=0,E[g]=0,m[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:E,attributeDivisors:m,object:w,attributes:{},index:null}}function p(w,x,E,m){let g=r.attributes,P=x.attributes,D=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let k=g[F],W=P[F];if(W===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(W=w.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==m}function M(w,x,E,m){let g={},P=x.attributes,D=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let k=P[F];k===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),g[F]=W,D++}r.attributes=g,r.attributesNum=D,r.index=m}function I(){let w=r.newAttributes;for(let x=0,E=w.length;x<E;x++)w[x]=0}function y(w){h(w,0)}function h(w,x){let E=r.newAttributes,m=r.enabledAttributes,g=r.attributeDivisors;E[w]=1,m[w]===0&&(n.enableVertexAttribArray(w),m[w]=1),g[w]!==x&&(n.vertexAttribDivisor(w,x),g[w]=x)}function b(){let w=r.newAttributes,x=r.enabledAttributes;for(let E=0,m=x.length;E<m;E++)x[E]!==w[E]&&(n.disableVertexAttribArray(E),x[E]=0)}function C(w,x,E,m,g,P,D){D===!0?n.vertexAttribIPointer(w,x,E,g,P):n.vertexAttribPointer(w,x,E,m,g,P)}function S(w,x,E,m){I();let g=m.attributes,P=E.getAttributes(),D=x.defaultAttributeValues;for(let U in P){let F=P[U];if(F.location>=0){let O=g[U];if(O===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let k=O.normalized,W=O.itemSize,G=e.get(O);if(G===void 0)continue;let V=G.buffer,q=G.type,Q=G.bytesPerElement,z=q===n.INT||q===n.UNSIGNED_INT||O.gpuType===Wo;if(O.isInterleavedBufferAttribute){let X=O.data,j=X.stride,fe=O.offset;if(X.isInstancedInterleavedBuffer){for(let ae=0;ae<F.locationSize;ae++)h(F.location+ae,X.meshPerAttribute);w.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<F.locationSize;ae++)y(F.location+ae);n.bindBuffer(n.ARRAY_BUFFER,V);for(let ae=0;ae<F.locationSize;ae++)C(F.location+ae,W/F.locationSize,q,k,j*Q,(fe+W/F.locationSize*ae)*Q,z)}else{if(O.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)h(F.location+X,O.meshPerAttribute);w.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let X=0;X<F.locationSize;X++)y(F.location+X);n.bindBuffer(n.ARRAY_BUFFER,V);for(let X=0;X<F.locationSize;X++)C(F.location+X,W/F.locationSize,q,k,W*Q,W/F.locationSize*X*Q,z)}}else if(D!==void 0){let k=D[U];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(F.location,k);break;case 3:n.vertexAttrib3fv(F.location,k);break;case 4:n.vertexAttrib4fv(F.location,k);break;default:n.vertexAttrib1fv(F.location,k)}}}}b()}function R(){v();for(let w in i){let x=i[w];for(let E in x){let m=x[E];for(let g in m){let P=m[g];for(let D in P)f(P[D].object),delete P[D];delete m[g]}}delete i[w]}}function A(w){if(i[w.id]===void 0)return;let x=i[w.id];for(let E in x){let m=x[E];for(let g in m){let P=m[g];for(let D in P)f(P[D].object),delete P[D];delete m[g]}}delete i[w.id]}function L(w){for(let x in i){let E=i[x];for(let m in E){let g=E[m];if(g[w.id]===void 0)continue;let P=g[w.id];for(let D in P)f(P[D].object),delete P[D];delete g[w.id]}}}function _(w){for(let x in i){let E=i[x],m=w.isInstancedMesh===!0?w.id:0,g=E[m];if(g!==void 0){for(let P in g){let D=g[P];for(let U in D)f(D[U].object),delete D[U];delete g[P]}delete E[m],Object.keys(E).length===0&&delete i[x]}}}function v(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:I,enableAttribute:y,disableUnusedAttributes:b}}function r1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function a1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==on&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let _=L===Tt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Gn&&L!==Ln&&!_&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(nt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:M,maxTextureSize:I,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:S,maxSamples:R,samples:A}}function o1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ci,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let M=d.clippingPlanes,I=d.clipIntersection,y=d.clipShadows,h=n.get(d);if(!s||M===null||M.length===0||r&&!y)r?f(null):l();else{let b=r?0:i,C=b*4,S=h.clippingState||null;c.value=S,S=f(M,u,C,p);for(let R=0;R!==C;++R)S[R]=t[R];h.clippingState=S,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,M){let I=d!==null?d.length:0,y=null;if(I!==0){if(y=c.value,M!==!0||y===null){let h=p+I*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(y===null||y.length<h)&&(y=new Float32Array(h));for(let C=0,S=p;C!==I;++C,S+=4)a.copy(d[C]).applyMatrix4(b,o),a.normal.toArray(y,S),y[S+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,y}}var wr=4,l1=6,c1=20,h1=256,ma=new Oi,xf=new gt,lh=null,ch=0,hh=0,uh=!1,u1=new ee,Ls=new ee,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=u1}=r;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Tt,format:on,colorSpace:qr,depthBuffer:!1},s=vf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=f1(r)),this._blurMaterial=p1(r,e,t),this._ggxMaterial=d1(r,e,t)}return s}_compileMaterial(e){let t=new mt(new xn,e);this._renderer.compile(t,ma)}_sceneToCubeUV(e,t,i,s,r){let c=new mn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(xf),d.toneMapping=Vn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new pr,new Qr({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let I=this._backgroundBox,y=I.material,h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(xf),h=!0);for(let C=0;C<6;C++){let S=C%3;S===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):S===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let R=this._cubeSize;br(s,S*R,C>2?R:0,R,R),d.setRenderTarget(s),h&&d.render(I,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===as||e.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;br(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,ma)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:M}=this,I=this._sizeLods[i],y=3*I*(i>M-wr?i-M+wr:0),h=4*(this._cubeSize-I);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=M-t,br(r,y,h,3*I,2*I),s.setRenderTarget(r),s.render(o,ma),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=M-i,br(e,y,h,3*I,2*I),s.setRenderTarget(e),s.render(o,ma)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-wr?s-this._lodMax+wr:0),u=4*(this._cubeSize-f);br(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,ma)}};function f1(n){let e=[],t=[],i=n,s=n-wr+1+l1;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,M=new Float32Array(p*u*d),I=new Float32Array(p*u*d);for(let h=0;h<d;h++){let b=h%3*2/3-1,C=h>2?0:-1,S=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];M.set(S,p*u*h);for(let R=0;R<u;R++){let A=f[R*2]*2-1,L=f[R*2+1]*2-1;h===0?Ls.set(1,L,A):h===1?Ls.set(-A,1,-L):h===2?Ls.set(-A,L,1):h===3?Ls.set(-1,L,-A):h===4?Ls.set(-A,-1,L):Ls.set(A,L,-1),Ls.toArray(I,(h*u+R)*p)}}let y=new xn;y.setAttribute("position",new gn(M,p)),y.setAttribute("outputDirection",new gn(I,p)),t.push(new mt(y,null)),i>wr&&i--}return{lodMeshes:t,sizeLods:e}}function vf(n,e,t){let i=new Ct(n,e,t);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function br(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function d1(n,e,t){return new Et({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:h1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function p1(n,e,t){return new Et({name:"SphericalGaussianBlur",defines:{SAMPLES:c1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function yf(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function _f(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Pl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Er=class extends Ct{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pr(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:zt});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===dn&&(t.minFilter=Mt),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function m1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ho||p===Vo)if(e.has(u)){let M=e.get(u).texture;return o(M,u.mapping)}else{let M=u.image;if(M&&M.height>0){let I=new Er(M.height);return I.fromEquirectangularTexture(n,u),e.set(u,I),u.addEventListener("dispose",l),o(I.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,M=p===Ho||p===Vo,I=p===as||p===Is;if(M||I){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Il(n)),y=M?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let b=u.image;return M&&b&&b.height>0||I&&b&&c(b)?(i===null&&(i=new Il(n)),y=M?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",f),y.texture):null}}}return u}function o(u,p){return p===Ho?u.mapping=as:p===Vo&&(u.mapping=Is),u}function c(u){let p=0,M=6;for(let I=0;I<M;I++)u[I]!==void 0&&p++;return p===M}function l(u){let p=u.target;p.removeEventListener("dispose",l);let M=e.get(p);M!==void 0&&(e.delete(p),M.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let M=t.get(p);M!==void 0&&(t.delete(p),M.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function g1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&As("WebGLRenderer: "+i+" extension not supported."),s}}}function x1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let M in u.attributes)e.remove(u.attributes[M]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,M=d.attributes.position,I=0;if(M===void 0)return;if(p!==null){let b=p.array;I=p.version;for(let C=0,S=b.length;C<S;C+=3){let R=b[C+0],A=b[C+1],L=b[C+2];u.push(R,A,A,L,L,R)}}else{let b=M.array;I=M.version;for(let C=0,S=b.length/3-1;C<S;C+=3){let R=C+0,A=C+1,L=C+2;u.push(R,A,A,L,L,R)}}let y=new(M.count>=65535?jr:Kr)(u,1);y.version=I;let h=r.get(d);h&&e.remove(h),r.set(d,y)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function v1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let I=0;for(let y=0;y<p;y++)I+=u[y];t.update(I,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function y1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _1(n,e,t){let i=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;p===!0&&(C=1),M===!0&&(C=2),I===!0&&(C=3);let S=o.attributes.position.count*C,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let A=new Float32Array(S*R*4*d),L=new Zr(A,S,R,d);L.type=Ln,L.needsUpdate=!0;let _=C*4;for(let T=0;T<d;T++){let w=y[T],x=h[T],E=b[T],m=S*R*4*T;for(let g=0;g<w.count;g++){let P=g*_;p===!0&&(s.fromBufferAttribute(w,g),A[m+P+0]=s.x,A[m+P+1]=s.y,A[m+P+2]=s.z,A[m+P+3]=0),M===!0&&(s.fromBufferAttribute(x,g),A[m+P+4]=s.x,A[m+P+5]=s.y,A[m+P+6]=s.z,A[m+P+7]=0),I===!0&&(s.fromBufferAttribute(E,g),A[m+P+8]=s.x,A[m+P+9]=s.y,A[m+P+10]=s.z,A[m+P+11]=E.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new je(S,R)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let I=0;I<l.length;I++)p+=l[I];let M=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",M),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function M1(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var b1={[Fc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[kc]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[zc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function w1(n,e,t,i,s,r){let a=new Ct(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new xn;l.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new tn([0,2,0,0,2,0],2));let f=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(l,f),u=new Oi(-1,1,1,-1,0,1),p=null,M=null,I=!1,y,h=null,b=[],C=!1;this.setSize=function(S,R){a.setSize(S,R),o!==null&&o.setSize(S,R),c!==null&&c.setSize(S,R);for(let A=0;A<b.length;A++){let L=b[A];L.setSize&&L.setSize(S,R)}},this.setEffects=function(S){b=S,C=b.length>0&&b[0].isRenderPass===!0;let R=a.width,A=a.height;b.length>0&&o===null&&(o=new Ct(R,A,{type:Tt,depthBuffer:!1,stencilBuffer:!1}),c=new Ct(R,A,{type:Tt,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<b.length;L++){let _=b[L];_.setSize&&_.setSize(R,A)}},this.begin=function(S,R){if(I||S.toneMapping===Vn&&b.length===0)return!1;if(h=R,R!==null){let A=R.width,L=R.height;(a.width!==A||a.height!==L)&&this.setSize(A,L)}return C===!1&&S.setRenderTarget(a),y=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return C},this.end=function(S,R){S.toneMapping=y,I=!0;let A=a,L=o;for(let _=0;_<b.length;_++){let v=b[_];v.enabled!==!1&&(v.render(S,L,A,R),v.needsSwap!==!1&&(A=L,L=L===o?c:o))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,f.defines={},_t.getTransfer(p)===kt&&(f.defines.SRGB_TRANSFER="");let _=b1[M];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(h),S.render(d,u),h=null,I=!1},this.isCompositing=function(){return I},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var zf=new In,ph=new Mi(1,1),Hf=new Zr,Vf=new bo,Gf=new ta,Mf=[],bf=[],wf=new Float32Array(16),Sf=new Float32Array(9),Ef=new Float32Array(4);function Tr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ll(n,e){let t=bf[e];t===void 0&&(t=new Int32Array(e),bf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function S1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function R1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Ef.set(i),n.uniformMatrix2fv(this.addr,!1,Ef),cn(t,i)}}function C1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),cn(t,i)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;wf.set(i),n.uniformMatrix4fv(this.addr,!1,wf),cn(t,i)}}function P1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function F1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function N1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function k1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function B1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ph.compareFunction=t.isReversedDepthBuffer()?Al:Tl,r=ph):r=zf,t.setTexture2D(e||r,s)}function z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Vf,s)}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Gf,s)}function V1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hf,s)}function G1(n){switch(n){case 5126:return S1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return F1;case 5125:return N1;case 36294:return U1;case 36295:return k1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return B1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(n,e){n.uniform1fv(this.addr,e)}function q1(n,e){let t=Tr(e,this.size,2);n.uniform2fv(this.addr,t)}function X1(n,e){let t=Tr(e,this.size,3);n.uniform3fv(this.addr,t)}function $1(n,e){let t=Tr(e,this.size,4);n.uniform4fv(this.addr,t)}function Y1(n,e){let t=Tr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Z1(n,e){let t=Tr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J1(n,e){let t=Tr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function K1(n,e){n.uniform1iv(this.addr,e)}function j1(n,e){n.uniform2iv(this.addr,e)}function Q1(n,e){n.uniform3iv(this.addr,e)}function ex(n,e){n.uniform4iv(this.addr,e)}function tx(n,e){n.uniform1uiv(this.addr,e)}function nx(n,e){n.uniform2uiv(this.addr,e)}function ix(n,e){n.uniform3uiv(this.addr,e)}function sx(n,e){n.uniform4uiv(this.addr,e)}function rx(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ph:a=zf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ax(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vf,r[a])}function ox(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Gf,r[a])}function lx(n,e,t){let i=this.cache,s=e.length,r=Ll(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function cx(n){switch(n){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return $1;case 35674:return Y1;case 35675:return Z1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return ex;case 5125:return tx;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}var mh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G1(t.type)}},gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cx(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},fh=/(\w+)(\])?(\[|\.)?/g;function Tf(n,e){n.seq.push(e),n.map[e.id]=e}function hx(n,e,t){let i=n.name,s=i.length;for(fh.lastIndex=0;;){let r=fh.exec(i),a=fh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tf(t,l===void 0?new mh(o,n,e):new gh(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new xh(o),Tf(t,d)),t=d}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);hx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Af(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ux=37297,fx=0;function dx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Rf=new ot;function px(n){_t._getMatrix(Rf,_t.workingColorSpace,n);let e=`mat3( ${Rf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case Xr:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(e),o)}else return r}function mx(n,e){let t=px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var gx={[Fc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[kc]:"ACESFilmic",[Bc]:"AgX",[zc]:"Neutral",[Oc]:"Custom"};function xx(n,e){let t=gx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new ee;function vx(){_t.getLuminanceCoefficients(Cl);let n=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function _x(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Mx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xa(n){return n!==""}function If(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(n){return n.replace(bx,Sx)}var wx=new Map;function Sx(n,e){let t=ft[e];if(t===void 0){let i=wx.get(e);if(i!==void 0)t=ft[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vh(t)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(n){return n.replace(Ex,Tx)}function Tx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Ax={[sa]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function Rx(n){return Ax[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cx={[as]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE",[ra]:"ENVMAP_TYPE_CUBE_UV"};function Ix(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Cx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Px={[Is]:"ENVMAP_MODE_REFRACTION"};function Lx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Px[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dx={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Fx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Dx[n.combine]||"ENVMAP_BLENDING_NONE"}function Nx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ux(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rx(t),l=Ix(t),f=Lx(t),d=Fx(t),u=Nx(t),p=yx(t),M=_x(r),I=s.createProgram(),y,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(xa).join(`
`),h.length>0&&(h+=`
`)):(y=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),h=[Df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ft.tonemapping_pars_fragment:"",t.toneMapping!==Vn?xx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=vh(a),a=If(a,t),a=Pf(a,t),o=vh(o),o=If(o,t),o=Pf(o,t),a=Lf(a),o=Lf(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===pa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=b+y+a,S=b+h+o,R=Af(s,s.VERTEX_SHADER,C),A=Af(s,s.FRAGMENT_SHADER,S);s.attachShader(I,R),s.attachShader(I,A),t.index0AttributeName!==void 0?s.bindAttribLocation(I,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(I,0,"position"),s.linkProgram(I);function L(w){if(n.debug.checkShaderErrors){let x=s.getProgramInfoLog(I)||"",E=s.getShaderInfoLog(R)||"",m=s.getShaderInfoLog(A)||"",g=x.trim(),P=E.trim(),D=m.trim(),U=!0,F=!0;if(s.getProgramParameter(I,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,I,R,A);else{let O=Cf(s,R,"vertex"),k=Cf(s,A,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(I,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+g+`
`+O+`
`+k)}else g!==""?nt("WebGLProgram: Program Info Log:",g):(P===""||D==="")&&(F=!1);F&&(w.diagnostics={runnable:U,programLog:g,vertexShader:{log:P,prefix:y},fragmentShader:{log:D,prefix:h}})}s.deleteShader(R),s.deleteShader(A),_=new Sr(s,I),v=Mx(s,I)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let v;this.getAttributes=function(){return v===void 0&&L(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(I,ux)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(I),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fx++,this.cacheKey=e,this.usedTimes=1,this.program=I,this.vertexShader=R,this.fragmentShader=A,this}var kx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _h(e),t.set(e,i)),i}},_h=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Ox(n){return n===wi||n===fa||n===da}function Bx(n,e,t,i,s,r){let a=new Jr,o=new yh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function I(_,v,T,w,x,E){let m=w.fog,g=x.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,D),F=U&&U.mapping===ra?U.image.height:null,O=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let k=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,W=k!==void 0?k.length:0,G=0;g.morphAttributes.position!==void 0&&(G=1),g.morphAttributes.normal!==void 0&&(G=2),g.morphAttributes.color!==void 0&&(G=3);let V,q,Q,z;if(O){let It=Ei[O];V=It.vertexShader,q=It.fragmentShader}else{V=_.vertexShader,q=_.fragmentShader;let It=o.getVertexShaderStage(_),pe=o.getFragmentShaderStage(_);o.update(_,It,pe),Q=It.id,z=pe.id}let X=n.getRenderTarget(),j=n.state.buffers.depth.getReversed(),fe=x.isInstancedMesh===!0,ae=x.isBatchedMesh===!0,me=!!_.map,Se=!!_.matcap,ve=!!U,Y=!!_.aoMap,de=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Ie=!!_.displacementMap,se=!!_.emissiveMap,Qe=!!_.metalnessMap,Oe=!!_.roughnessMap,$=_.anisotropy>0,Ye=_.clearcoat>0,Pe=_.dispersion>0,H=_.retroreflectivity>0,N=_.iridescence>0,K=_.sheen>0,te=_.transmission>0,le=$&&!!_.anisotropyMap,_e=Ye&&!!_.clearcoatMap,Te=Ye&&!!_.clearcoatNormalMap,ce=Ye&&!!_.clearcoatRoughnessMap,ue=N&&!!_.iridescenceMap,Ee=N&&!!_.iridescenceThicknessMap,He=K&&!!_.sheenColorMap,Ae=K&&!!_.sheenRoughnessMap,be=!!_.specularMap,Be=!!_.specularColorMap,De=!!_.specularIntensityMap,Je=te&&!!_.transmissionMap,Z=te&&!!_.thicknessMap,we=!!_.gradientMap,oe=!!_.alphaMap,ye=_.alphaTest>0,Re=!!_.alphaHash,xe=!!_.extensions,$e=Vn;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&($e=n.toneMapping);let qe={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:V,fragmentShader:q,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:ae,batchingColor:ae&&x._colorsTexture!==null,instancing:fe,instancingColor:fe&&x.instanceColor!==null,instancingMorph:fe&&x.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:me,matcap:Se,envMap:ve,envMapMode:ve&&U.mapping,envMapCubeUVHeight:F,aoMap:Y,lightMap:de,bumpMap:ge,normalMap:Me,displacementMap:Ie,emissiveMap:se,normalMapObjectSpace:Me&&_.normalMapType===Qu,normalMapTangentSpace:Me&&_.normalMapType===Yc,packedNormalMap:Me&&_.normalMapType===Yc&&Ox(_.normalMap.format),metalnessMap:Qe,roughnessMap:Oe,anisotropy:$,anisotropyMap:le,clearcoat:Ye,clearcoatMap:_e,clearcoatNormalMap:Te,clearcoatRoughnessMap:ce,dispersion:Pe,retroreflection:H,iridescence:N,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:K,sheenColorMap:He,sheenRoughnessMap:Ae,specularMap:be,specularColorMap:Be,specularIntensityMap:De,transmission:te,transmissionMap:Je,thicknessMap:Z,gradientMap:we,opaque:_.transparent===!1&&_.blending===vr&&_.alphaToCoverage===!1,alphaMap:oe,alphaTest:ye,alphaHash:Re,combine:_.combine,mapUv:me&&M(_.map.channel),aoMapUv:Y&&M(_.aoMap.channel),lightMapUv:de&&M(_.lightMap.channel),bumpMapUv:ge&&M(_.bumpMap.channel),normalMapUv:Me&&M(_.normalMap.channel),displacementMapUv:Ie&&M(_.displacementMap.channel),emissiveMapUv:se&&M(_.emissiveMap.channel),metalnessMapUv:Qe&&M(_.metalnessMap.channel),roughnessMapUv:Oe&&M(_.roughnessMap.channel),anisotropyMapUv:le&&M(_.anisotropyMap.channel),clearcoatMapUv:_e&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:Te&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:He&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&M(_.sheenRoughnessMap.channel),specularMapUv:be&&M(_.specularMap.channel),specularColorMapUv:Be&&M(_.specularColorMap.channel),specularIntensityMapUv:De&&M(_.specularIntensityMap.channel),transmissionMapUv:Je&&M(_.transmissionMap.channel),thicknessMapUv:Z&&M(_.thicknessMap.channel),alphaMapUv:oe&&M(_.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(Me||$),vertexNormals:!!g.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!g.attributes.uv&&(me||oe),fog:!!m,useFog:_.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||g.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:G,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:E.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:me&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===kt,decodeVideoTextureEmissive:se&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===kt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function y(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)v.push(T),v.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(h(v,_),b(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function h(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function b(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let v=p[_.type],T;if(v){let w=Ei[v];T=pf.clone(w.uniforms)}else T=_.uniforms;return T}function S(_,v){let T=f.get(v);return T!==void 0?++T.usedTimes:(T=new Ux(n,v,_,s),l.push(T),f.set(v,T)),T}function R(_){if(--_.usedTimes===0){let v=l.indexOf(_);l[v]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function L(){o.dispose()}return{getParameters:I,getProgramCacheKey:y,getUniforms:C,acquireProgram:S,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:L}}function zx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Hx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ff(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,M,I,y,h){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:M,materialVariant:a(u),groupOrder:I,renderOrder:u.renderOrder,z:y,group:h},n[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=M,b.materialVariant=a(u),b.groupOrder=I,b.renderOrder=u.renderOrder,b.z=y,b.group=h),e++,b}function c(u,p,M,I,y,h,b){b.reversedDepth===!0&&(y=-y);let C=o(u,p,M,I,y,h);M.transmission>0?i.push(C):M.transparent===!0?s.push(C):t.push(C)}function l(u,p,M,I,y,h){let b=o(u,p,M,I,y,h);M.transmission>0?i.unshift(b):M.transparent===!0?s.unshift(b):t.unshift(b)}function f(u,p){t.length>1&&t.sort(u||Hx),i.length>1&&i.sort(p||Ff),s.length>1&&s.sort(p||Ff)}function d(){for(let u=e,p=n.length;u<p;u++){let M=n[u];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function Vx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Nf,n.set(i,[a])):s>=r.length?(a=new Nf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new gt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function Wx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var qx=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $x(n){let e=new Gx,t=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ee);let s=new ee,r=new Yt,a=new Yt;function o(l){let f=0,d=0,u=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,M=0,I=0,y=0,h=0,b=0,C=0,S=0,R=0,A=0,L=0,_=0,v=0,T=0;l.sort(Xx);for(let x=0,E=l.length;x<E;x++){let m=l[x],g=m.color,P=m.intensity,D=m.distance,U=null;if(m.shadow&&m.shadow.map&&(m.shadow.map.texture.format===wi?U=m.shadow.map.texture:U=m.shadow.map.depthTexture||m.shadow.map.texture),m.isAmbientLight)f+=g.r*P,d+=g.g*P,u+=g.b*P;else if(m.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(m.sh.coefficients[F],P);T++}else if(m.isSunLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[M]=k,i.sunShadowMap[M]=U;let W=O.getViewportCount();for(let G=0;G<W;G++)i.sunShadowMatrix[I+G]=O.getMatrix(G),i.sunShadowCascade[I+G]=O._cascadeData[G];I+=W,M++}i.sun[p]=F,p++}else if(m.isDirectionalLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[y]=k,i.directionalShadowMap[y]=U,i.directionalShadowMatrix[y]=m.shadow.matrix,R++}i.directional[y]=F,y++}else if(m.isSpotLight){let F=e.get(m);F.position.setFromMatrixPosition(m.matrixWorld),F.color.copy(g).multiplyScalar(P),F.distance=D,F.coneCos=Math.cos(m.angle),F.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),F.decay=m.decay,i.spot[b]=F;let O=m.shadow;if(m.map&&(i.spotLightMap[_]=m.map,_++,O.updateMatrices(m),m.castShadow&&v++),i.spotLightMatrix[b]=O.matrix,m.castShadow){let k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[b]=k,i.spotShadowMap[b]=U,L++}b++}else if(m.isRectAreaLight){let F=e.get(m);F.color.copy(g).multiplyScalar(P),F.halfWidth.set(m.width*.5,0,0),F.halfHeight.set(0,m.height*.5,0),i.rectArea[C]=F,C++}else if(m.isPointLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),F.distance=m.distance,F.decay=m.decay,m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[h]=k,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=m.shadow.matrix,A++}i.point[h]=F,h++}else if(m.isHemisphereLight){let F=e.get(m);F.skyColor.copy(m.color).multiplyScalar(P),F.groundColor.copy(m.groundColor).multiplyScalar(P),i.hemi[S]=F,S++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==p||w.directionalLength!==y||w.pointLength!==h||w.spotLength!==b||w.rectAreaLength!==C||w.hemiLength!==S||w.numSunShadows!==M||w.numDirectionalShadows!==R||w.numPointShadows!==A||w.numSpotShadows!==L||w.numSpotMaps!==_||w.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=y,i.spot.length=b,i.rectArea.length=C,i.point.length=h,i.hemi.length=S,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+_-v,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=T,w.sunLength=p,w.directionalLength=y,w.pointLength=h,w.spotLength=b,w.rectAreaLength=C,w.hemiLength=S,w.numSunShadows=M,w.numDirectionalShadows=R,w.numPointShadows=A,w.numSpotShadows=L,w.numSpotMaps=_,w.numLightProbes=T,i.version=qx++)}function c(l,f){let d=0,u=0,p=0,M=0,I=0,y=0,h=f.matrixWorldInverse;for(let b=0,C=l.length;b<C;b++){let S=l[b];if(S.isSunLight){let R=i.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),d++}else if(S.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),u++}else if(S.isSpotLight){let R=i.spot[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),M++}else if(S.isRectAreaLight){let R=i.rectArea[I];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),I++}else if(S.isPointLight){let R=i.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){let R=i.hemi[y];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:i}}function Uf(n){let e=new $x(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function Yx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uf(n),e.set(s,[o])):r>=a.length?(o=new Uf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,Kx=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],jx=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],kf=new Yt,ga=new ee,dh=new ee;function Qx(n,e,t){let i=new ea,s=new je,r=new je,a=new bt,o=new To,c=new Ao,l={},f=t.maxTextureSize,d={[ss]:Pn,[Pn]:ss,[fn]:fn},u=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let M=new xn;M.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new mt(M,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let h=this.type;this.render=function(A,L,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;this.type===Du&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);let v=n.getRenderTarget(),T=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),x=n.state;x.setBlending(zt),x.buffers.depth.getReversed()===!0?x.buffers.color.setClear(0,0,0,0):x.buffers.color.setClear(1,1,1,1),x.buffers.depth.setTest(!0),x.setScissorTest(!1);let E=h!==this.type;E&&L.traverse(function(m){m.material&&(Array.isArray(m.material)?m.material.forEach(g=>g.needsUpdate=!0):m.material.needsUpdate=!0)});for(let m=0,g=A.length;m<g;m++){let P=A[m],D=P.shadow;if(D===void 0){nt("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let U=D.getFrameExtents();s.multiply(U),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===xr){if(P.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ct(s.x,s.y,{format:wi,type:Tt,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new Mi(s.x,s.y,Ln),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=vi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un}else P.isPointLight?(D.map=new Er(s.x),D.map.depthTexture=new So(s.x,Wn)):(D.map=new Ct(s.x,s.y),D.map.depthTexture=new Mi(s.x,s.y,Wn)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=vi,this.type===sa?(D.map.depthTexture.compareFunction=F?Al:Tl,D.map.depthTexture.minFilter=Mt,D.map.depthTexture.magFilter=Mt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=un,D.map.depthTexture.magFilter=un);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,_);for(let k=0;k<O;k++){let W=D.getCamera(k);if(P.isPointLight){let G=D.camera,V=D.matrix,q=P.distance||G.far;q!==G.far&&(G.far=q,G.updateProjectionMatrix()),ga.setFromMatrixPosition(P.matrixWorld),G.position.copy(ga),dh.copy(G.position),dh.add(Kx[k]),G.up.copy(jx[k]),G.lookAt(dh),G.updateMatrixWorld(),V.makeTranslation(-ga.x,-ga.y,-ga.z),kf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(kf,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,k),n.clear();else{k===0&&(n.setRenderTarget(D.map),n.clear());let G=D.getViewport(k);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),x.viewport(a)}i=D.getFrustum(k),S(L,_,W,P,this.type)}D.isPointLightShadow!==!0&&this.type===xr&&b(D,_),D.needsUpdate=!1}h=this.type,y.needsUpdate=!1,n.setRenderTarget(v,T,w)};function b(A,L){let _=e.update(I);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Ct(s.x,s.y,{format:wi,type:Tt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(L,null,_,u,I,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(L,null,_,p,I,null)}function C(A,L,_,v){let T=null,w=_.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)T=w;else if(T=_.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let x=T.uuid,E=L.uuid,m=l[x];m===void 0&&(m={},l[x]=m);let g=m[E];g===void 0&&(g=T.clone(),m[E]=g,L.addEventListener("dispose",R)),T=g}if(T.visible=L.visible,T.wireframe=L.wireframe,v===xr?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:d[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let x=n.properties.get(T);x.light=_}return T}function S(A,L,_,v,T){if(A.visible===!1)return;if(A.layers.test(L.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===xr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,A.matrixWorld);let E=e.update(A),m=A.material;if(Array.isArray(m)){let g=E.groups;for(let P=0,D=g.length;P<D;P++){let U=g[P],F=m[U.materialIndex];if(F&&F.visible){let O=C(A,F,v,T);A.onBeforeShadow(n,A,L,_,E,O,U),n.renderBufferDirect(_,null,E,O,A,U),A.onAfterShadow(n,A,L,_,E,O,U)}}}else if(m.visible){let g=C(A,m,v,T);A.onBeforeShadow(n,A,L,_,E,g,null),n.renderBufferDirect(_,null,E,g,A,null),A.onAfterShadow(n,A,L,_,E,g,null)}}let x=A.children;for(let E=0,m=x.length;E<m;E++)S(x[E],L,_,v,T)}function R(A){A.target.removeEventListener("dispose",R);for(let _ in l){let v=l[_],T=A.target.uuid;T in v&&(v[T].dispose(),delete v[T])}}}function ev(n,e){function t(){let Z=!1,we=new bt,oe=null,ye=new bt(0,0,0,0);return{setMask:function(Re){oe!==Re&&!Z&&(n.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){Z=Re},setClear:function(Re,xe,$e,qe,It){It===!0&&(Re*=qe,xe*=qe,$e*=qe),we.set(Re,xe,$e,qe),ye.equals(we)===!1&&(n.clearColor(Re,xe,$e,qe),ye.copy(we))},reset:function(){Z=!1,oe=null,ye.set(-1,0,0,0)}}}function i(){let Z=!1,we=!1,oe=null,ye=null,Re=null;return{setReversed:function(xe){if(we!==xe){let $e=e.get("EXT_clip_control");xe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),we=xe;let qe=Re;Re=null,this.setClear(qe)}},getReversed:function(){return we},setTest:function(xe){xe?X(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(xe){oe!==xe&&!Z&&(n.depthMask(xe),oe=xe)},setFunc:function(xe){if(we&&(xe=ff[xe]),ye!==xe){switch(xe){case co:n.depthFunc(n.NEVER);break;case ho:n.depthFunc(n.ALWAYS);break;case uo:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case fo:n.depthFunc(n.EQUAL);break;case po:n.depthFunc(n.GEQUAL);break;case mo:n.depthFunc(n.GREATER);break;case go:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=xe}},setLocked:function(xe){Z=xe},setClear:function(xe){Re!==xe&&(Re=xe,we&&(xe=1-xe),n.clearDepth(xe))},reset:function(){Z=!1,oe=null,ye=null,Re=null,we=!1}}}function s(){let Z=!1,we=null,oe=null,ye=null,Re=null,xe=null,$e=null,qe=null,It=null;return{setTest:function(pe){Z||(pe?X(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(pe){we!==pe&&!Z&&(n.stencilMask(pe),we=pe)},setFunc:function(pe,Ve,Ze){(oe!==pe||ye!==Ve||Re!==Ze)&&(n.stencilFunc(pe,Ve,Ze),oe=pe,ye=Ve,Re=Ze)},setOp:function(pe,Ve,Ze){(xe!==pe||$e!==Ve||qe!==Ze)&&(n.stencilOp(pe,Ve,Ze),xe=pe,$e=Ve,qe=Ze)},setLocked:function(pe){Z=pe},setClear:function(pe){It!==pe&&(n.clearStencil(pe),It=pe)},reset:function(){Z=!1,we=null,oe=null,ye=null,Re=null,xe=null,$e=null,qe=null,It=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,M=[],I=null,y=!1,h=null,b=null,C=null,S=null,R=null,A=null,L=null,_=new gt(0,0,0),v=0,T=!1,w=null,x=null,E=null,m=null,g=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=U>=2);let O=null,k={},W=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),V=new bt().fromArray(W),q=new bt().fromArray(G);function Q(Z,we,oe,ye){let Re=new Uint8Array(4),xe=n.createTexture();n.bindTexture(Z,xe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<oe;$e++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(we+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return xe}let z={};z[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(lr),ge(!1),Me(Ac),X(n.CULL_FACE),Y(zt);function X(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function j(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function fe(Z,we){return u[Z]!==we?(n.bindFramebuffer(Z,we),u[Z]=we,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=we),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=we),!0):!1}function ae(Z,we){let oe=M,ye=!1;if(Z){oe=p.get(we),oe===void 0&&(oe=[],p.set(we,oe));let Re=Z.textures;if(oe.length!==Re.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,$e=Re.length;xe<$e;xe++)oe[xe]=n.COLOR_ATTACHMENT0+xe;oe.length=Re.length,ye=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,ye=!0);ye&&n.drawBuffers(oe)}function me(Z){return I!==Z?(n.useProgram(Z),I=Z,!0):!1}let Se={[ui]:n.FUNC_ADD,[Fu]:n.FUNC_SUBTRACT,[Nu]:n.FUNC_REVERSE_SUBTRACT};Se[Uu]=n.MIN,Se[zo]=n.MAX;let ve={[ku]:n.ZERO,[fi]:n.ONE,[Ou]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[Wu]:n.SRC_ALPHA_SATURATE,[Vu]:n.DST_COLOR,[zu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[Lc]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[Hu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[Xu]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[Yu]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(Z,we,oe,ye,Re,xe,$e,qe,It,pe){if(Z===zt){y===!0&&(j(n.BLEND),y=!1);return}if(y===!1&&(X(n.BLEND),y=!0),Z!==rs){if(Z!==h||pe!==T){if((b!==ui||R!==ui)&&(n.blendEquation(n.FUNC_ADD),b=ui,R=ui),pe)switch(Z){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rc:n.blendFunc(n.ONE,n.ONE);break;case Cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",Z);break}else switch(Z){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",Z);break}C=null,S=null,A=null,L=null,_.set(0,0,0),v=0,h=Z,T=pe}return}Re=Re||we,xe=xe||oe,$e=$e||ye,(we!==b||Re!==R)&&(n.blendEquationSeparate(Se[we],Se[Re]),b=we,R=Re),(oe!==C||ye!==S||xe!==A||$e!==L)&&(n.blendFuncSeparate(ve[oe],ve[ye],ve[xe],ve[$e]),C=oe,S=ye,A=xe,L=$e),(qe.equals(_)===!1||It!==v)&&(n.blendColor(qe.r,qe.g,qe.b,It),_.copy(qe),v=It),h=Z,T=!1}function de(Z,we){Z.side===fn?j(n.CULL_FACE):X(n.CULL_FACE);let oe=Z.side===Pn;we&&(oe=!oe),ge(oe),Z.blending===vr&&Z.transparent===!1?Y(zt):Y(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ye=Z.stencilWrite;o.setTest(ye),ye&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),se(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(Z){w!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),w=Z)}function Me(Z){Z!==Pu?(X(n.CULL_FACE),Z!==x&&(Z===Ac?n.cullFace(n.BACK):Z===Lu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),x=Z}function Ie(Z){Z!==E&&(D&&n.lineWidth(Z),E=Z)}function se(Z,we,oe){Z?(X(n.POLYGON_OFFSET_FILL),(m!==we||g!==oe)&&(m=we,g=oe,a.getReversed()&&(we=-we),n.polygonOffset(we,oe))):j(n.POLYGON_OFFSET_FILL)}function Qe(Z){Z?X(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function Oe(Z){Z===void 0&&(Z=n.TEXTURE0+P-1),O!==Z&&(n.activeTexture(Z),O=Z)}function $(Z,we,oe){oe===void 0&&(O===null?oe=n.TEXTURE0+P-1:oe=O);let ye=k[oe];ye===void 0&&(ye={type:void 0,texture:void 0},k[oe]=ye),(ye.type!==Z||ye.texture!==we)&&(O!==oe&&(n.activeTexture(oe),O=oe),n.bindTexture(Z,we||z[Z]),ye.type=Z,ye.texture=we)}function Ye(){let Z=k[O];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(Z){it("WebGLState:",Z)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(Z){it("WebGLState:",Z)}}function N(){try{n.texSubImage2D(...arguments)}catch(Z){it("WebGLState:",Z)}}function K(){try{n.texSubImage3D(...arguments)}catch(Z){it("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){it("WebGLState:",Z)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){it("WebGLState:",Z)}}function _e(){try{n.texStorage2D(...arguments)}catch(Z){it("WebGLState:",Z)}}function Te(){try{n.texStorage3D(...arguments)}catch(Z){it("WebGLState:",Z)}}function ce(){try{n.texImage2D(...arguments)}catch(Z){it("WebGLState:",Z)}}function ue(){try{n.texImage3D(...arguments)}catch(Z){it("WebGLState:",Z)}}function Ee(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function He(Z,we){d[Z]!==we&&(n.pixelStorei(Z,we),d[Z]=we)}function Ae(Z){V.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),V.copy(Z))}function be(Z){q.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),q.copy(Z))}function Be(Z,we){let oe=l.get(we);oe===void 0&&(oe=new WeakMap,l.set(we,oe));let ye=oe.get(Z);ye===void 0&&(ye=n.getUniformBlockIndex(we,Z.name),oe.set(Z,ye))}function De(Z,we){let ye=l.get(we).get(Z);c.get(we)!==ye&&(n.uniformBlockBinding(we,ye,Z.__bindingPointIndex),c.set(we,ye))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},O=null,k={},u={},p=new WeakMap,M=[],I=null,y=!1,h=null,b=null,C=null,S=null,R=null,A=null,L=null,_=new gt(0,0,0),v=0,T=!1,w=null,x=null,E=null,m=null,g=null,V.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:j,bindFramebuffer:fe,drawBuffers:ae,useProgram:me,setBlending:Y,setMaterial:de,setFlipSided:ge,setCullFace:Me,setLineWidth:Ie,setPolygonOffset:se,setScissorTest:Qe,activeTexture:Oe,bindTexture:$,unbindTexture:Ye,compressedTexImage2D:Pe,compressedTexImage3D:H,texImage2D:ce,texImage3D:ue,pixelStorei:He,getParameter:Ee,updateUBOMapping:Be,uniformBlockBinding:De,texStorage2D:_e,texStorage3D:Te,texSubImage2D:N,texSubImage3D:K,compressedTexSubImage2D:te,compressedTexSubImage3D:le,scissor:Ae,viewport:be,reset:Je}}function tv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,f=new WeakMap,d=new Set,u,p=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(H,N){return M?new OffscreenCanvas(H,N):Yr("canvas")}function y(H,N,K){let te=1,le=Pe(H);if((le.width>K||le.height>K)&&(te=K/Math.max(le.width,le.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let _e=Math.floor(te*le.width),Te=Math.floor(te*le.height);u===void 0&&(u=I(_e,Te));let ce=N?I(_e,Te):u;return ce.width=_e,ce.height=Te,ce.getContext("2d").drawImage(H,0,0,_e,Te),nt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+Te+")."),ce}else return"data"in H&&nt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),H;return H}function h(H){return H.generateMipmaps}function b(H){n.generateMipmap(H)}function C(H){return H.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?n.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(H,N,K,te,le,_e=!1){if(H!==null){if(n[H]!==void 0)return n[H];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Te;te&&(Te=e.get("EXT_texture_norm16"),Te||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=N;if(N===n.RED&&(K===n.FLOAT&&(ce=n.R32F),K===n.HALF_FLOAT&&(ce=n.R16F),K===n.UNSIGNED_BYTE&&(ce=n.R8),K===n.UNSIGNED_SHORT&&Te&&(ce=Te.R16_EXT),K===n.SHORT&&Te&&(ce=Te.R16_SNORM_EXT)),N===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.R8UI),K===n.UNSIGNED_SHORT&&(ce=n.R16UI),K===n.UNSIGNED_INT&&(ce=n.R32UI),K===n.BYTE&&(ce=n.R8I),K===n.SHORT&&(ce=n.R16I),K===n.INT&&(ce=n.R32I)),N===n.RG&&(K===n.FLOAT&&(ce=n.RG32F),K===n.HALF_FLOAT&&(ce=n.RG16F),K===n.UNSIGNED_BYTE&&(ce=n.RG8),K===n.UNSIGNED_SHORT&&Te&&(ce=Te.RG16_EXT),K===n.SHORT&&Te&&(ce=Te.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RG8UI),K===n.UNSIGNED_SHORT&&(ce=n.RG16UI),K===n.UNSIGNED_INT&&(ce=n.RG32UI),K===n.BYTE&&(ce=n.RG8I),K===n.SHORT&&(ce=n.RG16I),K===n.INT&&(ce=n.RG32I)),N===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),K===n.UNSIGNED_INT&&(ce=n.RGB32UI),K===n.BYTE&&(ce=n.RGB8I),K===n.SHORT&&(ce=n.RGB16I),K===n.INT&&(ce=n.RGB32I)),N===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),K===n.UNSIGNED_INT&&(ce=n.RGBA32UI),K===n.BYTE&&(ce=n.RGBA8I),K===n.SHORT&&(ce=n.RGBA16I),K===n.INT&&(ce=n.RGBA32I)),N===n.RGB&&(K===n.UNSIGNED_SHORT&&Te&&(ce=Te.RGB16_EXT),K===n.SHORT&&Te&&(ce=Te.RGB16_SNORM_EXT),K===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),K===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),N===n.RGBA){let ue=_e?Xr:_t.getTransfer(le);K===n.FLOAT&&(ce=n.RGBA32F),K===n.HALF_FLOAT&&(ce=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ce=ue===kt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT&&Te&&(ce=Te.RGBA16_EXT),K===n.SHORT&&Te&&(ce=Te.RGBA16_SNORM_EXT),K===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function R(H,N){let K;return H?N===null||N===Wn||N===_r?K=n.DEPTH24_STENCIL8:N===Ln?K=n.DEPTH32F_STENCIL8:N===yr&&(K=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===Wn||N===_r?K=n.DEPTH_COMPONENT24:N===Ln?K=n.DEPTH_COMPONENT32F:N===yr&&(K=n.DEPTH_COMPONENT16),K}function A(H,N){return h(H)===!0||H.isFramebufferTexture&&H.minFilter!==un&&H.minFilter!==Mt?Math.log2(Math.max(N.width,N.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?N.mipmaps.length:1}function L(H){let N=H.target;N.removeEventListener("dispose",L),v(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function _(H){let N=H.target;N.removeEventListener("dispose",_),w(N)}function v(H){let N=i.get(H);if(N.__webglInit===void 0)return;let K=H.source,te=p.get(K);if(te){let le=te[N.__cacheKey];le.usedTimes--,le.usedTimes===0&&T(H),Object.keys(te).length===0&&p.delete(K)}i.remove(H)}function T(H){let N=i.get(H);n.deleteTexture(N.__webglTexture);let K=H.source,te=p.get(K);delete te[N.__cacheKey],a.memory.textures--}function w(H){let N=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(N.__webglFramebuffer[te]))for(let le=0;le<N.__webglFramebuffer[te].length;le++)n.deleteFramebuffer(N.__webglFramebuffer[te][le]);else n.deleteFramebuffer(N.__webglFramebuffer[te]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[te])}else{if(Array.isArray(N.__webglFramebuffer))for(let te=0;te<N.__webglFramebuffer.length;te++)n.deleteFramebuffer(N.__webglFramebuffer[te]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let te=0;te<N.__webglColorRenderbuffer.length;te++)N.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[te]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let K=H.textures;for(let te=0,le=K.length;te<le;te++){let _e=i.get(K[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(K[te])}i.remove(H)}let x=0;function E(){x=0}function m(){return x}function g(H){x=H}function P(){let H=x;return H>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),x+=1,H}function D(H){let N=[];return N.push(H.wrapS),N.push(H.wrapT),N.push(H.wrapR||0),N.push(H.magFilter),N.push(H.minFilter),N.push(H.anisotropy),N.push(H.internalFormat),N.push(H.format),N.push(H.type),N.push(H.generateMipmaps),N.push(H.premultiplyAlpha),N.push(H.flipY),N.push(H.unpackAlignment),N.push(H.colorSpace),N.join()}function U(H,N){let K=i.get(H);if(H.isVideoTexture&&$(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let te=H.image;if(te===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(K,H,N);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+N)}function F(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){j(K,H,N);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+N)}function O(H,N){let K=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){j(K,H,N);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+N)}function k(H,N){let K=i.get(H);if(H.isCubeDepthTexture!==!0&&H.version>0&&K.__version!==H.version){fe(K,H,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+N)}let W={[xo]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[vo]:n.MIRRORED_REPEAT},G={[un]:n.NEAREST,[Ku]:n.NEAREST_MIPMAP_NEAREST,[aa]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[Go]:n.LINEAR_MIPMAP_NEAREST,[dn]:n.LINEAR_MIPMAP_LINEAR},V={[tf]:n.NEVER,[of]:n.ALWAYS,[nf]:n.LESS,[Tl]:n.LEQUAL,[sf]:n.EQUAL,[Al]:n.GEQUAL,[rf]:n.GREATER,[af]:n.NOTEQUAL};function q(H,N){if(N.type===Ln&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Mt||N.magFilter===Go||N.magFilter===aa||N.magFilter===dn||N.minFilter===Mt||N.minFilter===Go||N.minFilter===aa||N.minFilter===dn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(H,n.TEXTURE_WRAP_S,W[N.wrapS]),n.texParameteri(H,n.TEXTURE_WRAP_T,W[N.wrapT]),(H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY)&&n.texParameteri(H,n.TEXTURE_WRAP_R,W[N.wrapR]),n.texParameteri(H,n.TEXTURE_MAG_FILTER,G[N.magFilter]),n.texParameteri(H,n.TEXTURE_MIN_FILTER,G[N.minFilter]),N.compareFunction&&(n.texParameteri(H,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(H,n.TEXTURE_COMPARE_FUNC,V[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===un||N.minFilter!==aa&&N.minFilter!==dn||N.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function Q(H,N){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,N.addEventListener("dispose",L));let te=N.source,le=p.get(te);le===void 0&&(le={},p.set(te,le));let _e=D(N);if(_e!==H.__cacheKey){le[_e]===void 0&&(le[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),le[_e].usedTimes++;let Te=le[H.__cacheKey];Te!==void 0&&(le[H.__cacheKey].usedTimes--,Te.usedTimes===0&&T(N)),H.__cacheKey=_e,H.__webglTexture=le[_e].texture}return K}function z(H,N,K){return Math.floor(Math.floor(H/K)/N)}function X(H,N,K,te){let _e=H.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,K,te,N.data);else{_e.sort((He,Ae)=>He.start-Ae.start);let Te=0;for(let He=1;He<_e.length;He++){let Ae=_e[Te],be=_e[He],Be=Ae.start+Ae.count,De=z(be.start,N.width,4),Je=z(Ae.start,N.width,4);be.start<=Be+1&&De===Je&&z(be.start+be.count-1,N.width,4)===De?Ae.count=Math.max(Ae.count,be.start+be.count-Ae.start):(++Te,_e[Te]=be)}_e.length=Te+1;let ce=t.getParameter(n.UNPACK_ROW_LENGTH),ue=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let He=0,Ae=_e.length;He<Ae;He++){let be=_e[He],Be=Math.floor(be.start/4),De=Math.ceil(be.count/4),Je=Be%N.width,Z=Math.floor(Be/N.width),we=De,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Je,Z,we,oe,K,te,N.data)}H.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function j(H,N,K){let te=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(te=n.TEXTURE_3D);let le=Q(H,N),_e=N.source;t.bindTexture(te,H.__webglTexture,n.TEXTURE0+K);let Te=i.get(_e);if(_e.version!==Te.__version||le===!0){if(t.activeTexture(n.TEXTURE0+K),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let oe=_t.getPrimaries(_t.workingColorSpace),ye=N.colorSpace===Kn?null:_t.getPrimaries(N.colorSpace),Re=N.colorSpace===Kn||oe===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let ue=y(N.image,!1,s.maxTextureSize);ue=Ye(N,ue);let Ee=r.convert(N.format,N.colorSpace),He=r.convert(N.type),Ae=S(N.internalFormat,Ee,He,N.normalized,N.colorSpace,N.isVideoTexture);q(te,N);let be,Be=N.mipmaps,De=N.isVideoTexture!==!0,Je=Te.__version===void 0||le===!0,Z=_e.dataReady,we=A(N,ue);if(N.isDepthTexture)Ae=R(N.format===os,N.type),Je&&(De?t.texStorage2D(n.TEXTURE_2D,1,Ae,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ue.width,ue.height,0,Ee,He,null));else if(N.isDataTexture)if(Be.length>0){De&&Je&&t.texStorage2D(n.TEXTURE_2D,we,Ae,Be[0].width,Be[0].height);for(let oe=0,ye=Be.length;oe<ye;oe++)be=Be[oe],De?Z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Ee,He,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ae,be.width,be.height,0,Ee,He,be.data);N.generateMipmaps=!1}else De?(Je&&t.texStorage2D(n.TEXTURE_2D,we,Ae,ue.width,ue.height),Z&&X(N,ue,Ee,He)):t.texImage2D(n.TEXTURE_2D,0,Ae,ue.width,ue.height,0,Ee,He,ue.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){De&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ae,Be[0].width,Be[0].height,ue.depth);for(let oe=0,ye=Be.length;oe<ye;oe++)if(be=Be[oe],N.format!==on)if(Ee!==null)if(De){if(Z)if(N.layerUpdates.size>0){let Re=nh(be.width,be.height,N.format,N.type);for(let xe of N.layerUpdates){let $e=be.data.subarray(xe*Re/be.data.BYTES_PER_ELEMENT,(xe+1)*Re/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,xe,be.width,be.height,1,Ee,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,ue.depth,Ee,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,Ae,be.width,be.height,ue.depth,0,be.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,ue.depth,Ee,He,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,Ae,be.width,be.height,ue.depth,0,Ee,He,be.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{De&&Je&&t.texStorage2D(n.TEXTURE_2D,we,Ae,Be[0].width,Be[0].height);for(let oe=0,ye=Be.length;oe<ye;oe++)be=Be[oe],N.format!==on?Ee!==null?De?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Ee,be.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,Ae,be.width,be.height,0,be.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,be.width,be.height,Ee,He,be.data):t.texImage2D(n.TEXTURE_2D,oe,Ae,be.width,be.height,0,Ee,He,be.data)}else if(N.isDataArrayTexture)if(De){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ae,ue.width,ue.height,ue.depth),Z)if(N.layerUpdates.size>0){let oe=nh(ue.width,ue.height,N.format,N.type);for(let ye of N.layerUpdates){let Re=ue.data.subarray(ye*oe/ue.data.BYTES_PER_ELEMENT,(ye+1)*oe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,ue.width,ue.height,1,Ee,He,Re)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ee,He,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ue.width,ue.height,ue.depth,0,Ee,He,ue.data);else if(N.isData3DTexture)De?(Je&&t.texStorage3D(n.TEXTURE_3D,we,Ae,ue.width,ue.height,ue.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ee,He,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ue.width,ue.height,ue.depth,0,Ee,He,ue.data);else if(N.isFramebufferTexture){if(Je)if(De)t.texStorage2D(n.TEXTURE_2D,we,Ae,ue.width,ue.height);else{let oe=ue.width,ye=ue.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ae,oe,ye,0,Ee,He,null),oe>>=1,ye>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ue.parentNode!==oe){oe.appendChild(ue),d.add(N),oe.onpaint=ye=>{let Re=ye.changedElements;for(let xe of d)Re.includes(xe.image)&&(xe.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ue);else{let Re=n.RGBA,xe=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,xe,$e,ue)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(De&&Je){let oe=Pe(Be[0]);t.texStorage2D(n.TEXTURE_2D,we,Ae,oe.width,oe.height)}for(let oe=0,ye=Be.length;oe<ye;oe++)be=Be[oe],De?Z&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Ee,He,be):t.texImage2D(n.TEXTURE_2D,oe,Ae,Ee,He,be);N.generateMipmaps=!1}else if(De){if(Je){let oe=Pe(ue);t.texStorage2D(n.TEXTURE_2D,we,Ae,oe.width,oe.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,He,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Ee,He,ue);h(N)&&b(te),Te.__version=_e.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function fe(H,N,K){if(N.image.length!==6)return;let te=Q(H,N),le=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+K);let _e=i.get(le);if(le.version!==_e.__version||te===!0){t.activeTexture(n.TEXTURE0+K);let Te=_t.getPrimaries(_t.workingColorSpace),ce=N.colorSpace===Kn?null:_t.getPrimaries(N.colorSpace),ue=N.colorSpace===Kn||Te===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ee=N.isCompressedTexture||N.image[0].isCompressedTexture,He=N.image[0]&&N.image[0].isDataTexture,Ae=[];for(let xe=0;xe<6;xe++)!Ee&&!He?Ae[xe]=y(N.image[xe],!0,s.maxCubemapSize):Ae[xe]=He?N.image[xe].image:N.image[xe],Ae[xe]=Ye(N,Ae[xe]);let be=Ae[0],Be=r.convert(N.format,N.colorSpace),De=r.convert(N.type),Je=S(N.internalFormat,Be,De,N.normalized,N.colorSpace),Z=N.isVideoTexture!==!0,we=_e.__version===void 0||te===!0,oe=le.dataReady,ye=A(N,be);q(n.TEXTURE_CUBE_MAP,N);let Re;if(Ee){Z&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Je,be.width,be.height);for(let xe=0;xe<6;xe++){Re=Ae[xe].mipmaps;for(let $e=0;$e<Re.length;$e++){let qe=Re[$e];N.format!==on?Be!==null?Z?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,Je,qe.width,qe.height,0,qe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,qe.width,qe.height,Be,De,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,Je,qe.width,qe.height,0,Be,De,qe.data)}}}else{if(Re=N.mipmaps,Z&&we){Re.length>0&&ye++;let xe=Pe(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(He){Z?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ae[xe].width,Ae[xe].height,Be,De,Ae[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Ae[xe].width,Ae[xe].height,0,Be,De,Ae[xe].data);for(let $e=0;$e<Re.length;$e++){let It=Re[$e].image[xe].image;Z?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,It.width,It.height,Be,De,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,Je,It.width,It.height,0,Be,De,It.data)}}else{Z?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be,De,Ae[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Be,De,Ae[xe]);for(let $e=0;$e<Re.length;$e++){let qe=Re[$e];Z?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Be,De,qe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,Je,Be,De,qe.image[xe])}}}h(N)&&b(n.TEXTURE_CUBE_MAP),_e.__version=le.version,N.onUpdate&&N.onUpdate(N)}H.__version=N.version}function ae(H,N,K,te,le,_e){let Te=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),ue=S(K.internalFormat,Te,ce,K.normalized,K.colorSpace),Ee=i.get(N),He=i.get(K);if(He.__renderTarget=N,!Ee.__hasExternalTextures){let Ae=Math.max(1,N.width>>_e),be=Math.max(1,N.height>>_e);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,ue,Ae,be,N.depth,0,Te,ce,null):t.texImage2D(le,_e,ue,Ae,be,0,Te,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,H),Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,le,He.__webglTexture,0,Qe(N)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,le,He.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(H,N,K){if(n.bindRenderbuffer(n.RENDERBUFFER,H),N.depthBuffer){let te=N.depthTexture,le=te&&te.isDepthTexture?te.type:null,_e=R(N.stencilBuffer,le),Te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(N),_e,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(N),_e,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,_e,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,H)}else{let te=N.textures;for(let le=0;le<te.length;le++){let _e=te[le],Te=r.convert(_e.format,_e.colorSpace),ce=r.convert(_e.type),ue=S(_e.internalFormat,Te,ce,_e.normalized,_e.colorSpace);Oe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(N),ue,N.width,N.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(N),ue,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,ue,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(H,N,K){let te=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,H),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=i.get(N.depthTexture);if(le.__renderTarget=N,(!le.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),te){if(le.__webglInit===void 0&&(le.__webglInit=!0,N.depthTexture.addEventListener("dispose",L)),le.__webglTexture===void 0){le.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),q(n.TEXTURE_CUBE_MAP,N.depthTexture);let Ee=r.convert(N.depthTexture.format),He=r.convert(N.depthTexture.type),Ae;N.depthTexture.format===vi?Ae=n.DEPTH_COMPONENT24:N.depthTexture.format===os&&(Ae=n.DEPTH24_STENCIL8);for(let be=0;be<6;be++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ae,N.width,N.height,0,Ee,He,null)}}else U(N.depthTexture,0);let _e=le.__webglTexture,Te=Qe(N),ce=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+K:n.TEXTURE_2D,ue=N.depthTexture.format===os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===vi)Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ce,_e,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ce,_e,0);else if(N.depthTexture.format===os)Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,ce,_e,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,ue,ce,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(H){let N=i.get(H),K=H.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),te){let le=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,te.removeEventListener("dispose",le)};te.addEventListener("dispose",le),N.__depthDisposeCallback=le}N.__boundDepthTexture=te}if(H.depthTexture&&!N.__autoAllocateDepthBuffer)if(K)for(let te=0;te<6;te++)Se(N.__webglFramebuffer[te],H,te);else{let te=H.texture.mipmaps;te&&te.length>0?Se(N.__webglFramebuffer[0],H,0):Se(N.__webglFramebuffer,H,0)}else if(K){N.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[te]),N.__webglDepthbuffer[te]===void 0)N.__webglDepthbuffer[te]=n.createRenderbuffer(),me(N.__webglDepthbuffer[te],H,!1);else{let le=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),me(N.__webglDepthbuffer,H,!1);else{let le=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(H,N,K){let te=i.get(H);N!==void 0&&ae(te.__webglFramebuffer,H,H.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ve(H)}function de(H){let N=H.texture,K=i.get(H),te=i.get(N);H.addEventListener("dispose",_);let le=H.textures,_e=H.isWebGLCubeRenderTarget===!0,Te=le.length>1;if(Te||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=N.version,a.memory.textures++),_e){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let ue=0;ue<N.mipmaps.length;ue++)K.__webglFramebuffer[ce][ue]=n.createFramebuffer()}else K.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<N.mipmaps.length;ce++)K.__webglFramebuffer[ce]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ce=0,ue=le.length;ce<ue;ce++){let Ee=i.get(le[ce]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(H.samples>0&&Oe(H)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<le.length;ce++){let ue=le[ce];K.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let Ee=r.convert(ue.format,ue.colorSpace),He=r.convert(ue.type),Ae=S(ue.internalFormat,Ee,He,ue.normalized,ue.colorSpace,H.isXRRenderTarget===!0),be=Qe(H);n.renderbufferStorageMultisample(n.RENDERBUFFER,be,Ae,H.width,H.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),me(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),q(n.TEXTURE_CUBE_MAP,N);for(let ce=0;ce<6;ce++)if(N.mipmaps&&N.mipmaps.length>0)for(let ue=0;ue<N.mipmaps.length;ue++)ae(K.__webglFramebuffer[ce][ue],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else ae(K.__webglFramebuffer[ce],H,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);h(N)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let ce=0,ue=le.length;ce<ue;ce++){let Ee=le[ce],He=i.get(Ee),Ae=n.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Ae=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,He.__webglTexture),q(Ae,Ee),ae(K.__webglFramebuffer,H,Ee,n.COLOR_ATTACHMENT0+ce,Ae,0),h(Ee)&&b(Ae)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ce=H.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,te.__webglTexture),q(ce,N),N.mipmaps&&N.mipmaps.length>0)for(let ue=0;ue<N.mipmaps.length;ue++)ae(K.__webglFramebuffer[ue],H,N,n.COLOR_ATTACHMENT0,ce,ue);else ae(K.__webglFramebuffer,H,N,n.COLOR_ATTACHMENT0,ce,0);h(N)&&b(ce),t.unbindTexture()}H.depthBuffer&&ve(H)}function ge(H){let N=H.textures;for(let K=0,te=N.length;K<te;K++){let le=N[K];if(h(le)){let _e=C(H),Te=i.get(le).__webglTexture;t.bindTexture(_e,Te),b(_e),t.unbindTexture()}}}let Me=[],Ie=[];function se(H){if(H.samples>0){if(Oe(H)===!1){let N=H.textures,K=H.width,te=H.height,le=n.COLOR_BUFFER_BIT,_e=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(H),ce=N.length>1;if(ce)for(let Ee=0;Ee<N.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let ue=H.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<N.length;Ee++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=i.get(N[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,K,te,0,0,K,te,le,n.NEAREST),c===!0&&(Me.length=0,Ie.length=0,Me.push(n.COLOR_ATTACHMENT0+Ee),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&(Me.push(_e),Ie.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let Ee=0;Ee<N.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=i.get(N[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let N=H.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function Qe(H){return Math.min(s.maxSamples,H.samples)}function Oe(H){let N=i.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function $(H){let N=a.render.frame;f.get(H)!==N&&(f.set(H,N),H.update())}function Ye(H,N){let K=H.colorSpace,te=H.format,le=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==qr&&K!==Kn&&(_t.getTransfer(K)===kt?(te!==on||le!==Gn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",K)),N}function Pe(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(l.width=H.naturalWidth||H.width,l.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(l.width=H.displayWidth,l.height=H.displayHeight):(l.width=H.width,l.height=H.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.getTextureUnits=m,this.setTextureUnits=g,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Y,this.setupRenderTarget=de,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function nv(n,e){function t(i,s=Kn){let r,a=_t.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===qo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vc)return n.BYTE;if(i===Gc)return n.SHORT;if(i===yr)return n.UNSIGNED_SHORT;if(i===Wo)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===Tt)return n.HALF_FLOAT;if(i===Xc)return n.ALPHA;if(i===$c)return n.RGB;if(i===on)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===os)return n.DEPTH_STENCIL;if(i===oa)return n.RED;if(i===$o)return n.RED_INTEGER;if(i===wi)return n.RG;if(i===Yo)return n.RG_INTEGER;if(i===Zo)return n.RGBA_INTEGER;if(i===la||i===ca||i===ha||i===ua)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jo||i===Ko||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===el||i===tl||i===nl||i===il||i===sl||i===fa||i===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===el||i===tl)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return r.COMPRESSED_R11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ol)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ul)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ml)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===Ml||i===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Sl||i===da||i===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends yi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,M=null,I=typeof XRWebGLBinding<"u",y=new Mh,h={},b=t.getContextAttributes(),C=null,S=null,R=[],A=[],L=new je,_=null,v=null,T=new mn;T.viewport=new bt;let w=new mn;w.viewport=new bt;let x=[T,w],E=new Oo,m=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=R[z];return X===void 0&&(X=new ur,R[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=R[z];return X===void 0&&(X=new ur,R[z]=X),X.getGripSpace()},this.getHand=function(z){let X=R[z];return X===void 0&&(X=new ur,R[z]=X),X.getHandSpace()};function P(z){let X=A.indexOf(z.inputSource);if(X===-1)return;let j=R[X];j!==void 0&&(j.update(z.inputSource,z.frame,l||a),j.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let z=0;z<R.length;z++){let X=A[z];X!==null&&(A[z]=null,R[z].disconnect(X))}m=null,g=null,y.reset();for(let z in h)delete h[z];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,S=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(L.width,L.height,!1),v!==null){let z=v.camera;z.fov=v.fov,z.zoom=v.zoom,z.updateProjectionMatrix(),v=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&I&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(L),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,fe=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=b.stencil?os:vi,fe=b.stencil?_r:Wn);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new Ct(u.textureWidth,u.textureHeight,{format:on,type:Gn,depthTexture:new Mi(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let j={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ct(p.framebufferWidth,p.framebufferHeight,{format:on,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(z){for(let X=0;X<z.removed.length;X++){let j=z.removed[X],fe=A.indexOf(j);fe>=0&&(A[fe]=null,R[fe].disconnect(j))}for(let X=0;X<z.added.length;X++){let j=z.added[X],fe=A.indexOf(j);if(fe===-1){for(let me=0;me<R.length;me++)if(me>=A.length){A.push(j),fe=me;break}else if(A[me]===null){A[me]=j,fe=me;break}if(fe===-1)break}let ae=R[fe];ae&&ae.connect(j)}}let F=new ee,O=new ee;function k(z,X,j){F.setFromMatrixPosition(X.matrixWorld),O.setFromMatrixPosition(j.matrixWorld);let fe=F.distanceTo(O),ae=X.projectionMatrix.elements,me=j.projectionMatrix.elements,Se=ae[14]/(ae[10]-1),ve=ae[14]/(ae[10]+1),Y=(ae[9]+1)/ae[5],de=(ae[9]-1)/ae[5],ge=(ae[8]-1)/ae[0],Me=(me[8]+1)/me[0],Ie=Se*ge,se=Se*Me,Qe=fe/(-ge+Me),Oe=Qe*-ge;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Oe),z.translateZ(Qe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),ae[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let $=Se+Qe,Ye=ve+Qe,Pe=Ie-Oe,H=se+(fe-Oe),N=Y*ve/Ye*$,K=de*ve/Ye*$;z.projectionMatrix.makePerspective(Pe,H,N,K,$,Ye),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,j=z.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(j=y.depthFar)),E.near=w.near=T.near=X,E.far=w.far=T.far=j,(m!==E.near||g!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),m=E.near,g=E.far),E.layers.mask=z.layers.mask|6,T.layers.mask=E.layers.mask&-5,w.layers.mask=E.layers.mask&-3;let fe=z.parent,ae=E.cameras;W(E,fe);for(let me=0;me<ae.length;me++)W(ae[me],fe);ae.length===2?k(E,T,w):E.projectionMatrix.copy(T.projectionMatrix),v===null&&z.isPerspectiveCamera&&(v={camera:z,fov:z.fov,zoom:z.zoom}),G(z,E,fe)};function G(z,X,j){j===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(j.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=cr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(z){return h[z]};let V=null;function q(z,X){if(f=X.getViewerPose(l||a),M=X,f!==null){let j=f.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let fe=!1;j.length!==E.cameras.length&&(E.cameras.length=0,fe=!0);for(let ve=0;ve<j.length;ve++){let Y=j[ve],de=null;if(p!==null)de=p.getViewport(Y);else{let Me=d.getViewSubImage(u,Y);de=Me.viewport,ve===0&&(e.setRenderTargetTextures(S,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(S))}let ge=x[ve];ge===void 0&&(ge=new mn,ge.layers.enable(ve),ge.viewport=new bt,x[ve]=ge),ge.matrix.fromArray(Y.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Y.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(de.x,de.y,de.width,de.height),ve===0&&(E.matrix.copy(ge.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),fe===!0&&E.cameras.push(ge)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){d=i.getBinding();let ve=d.getDepthInformation(j[0]);ve&&ve.isValid&&ve.texture&&y.init(ve,s.renderState)}if(ae&&ae.includes("camera-access")&&I){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<j.length;ve++){let Y=j[ve].camera;if(Y){let de=h[Y];de||(de=new na,h[Y]=de);let ge=d.getCameraImage(Y);de.sourceTexture=ge}}}}for(let j=0;j<R.length;j++){let fe=A[j],ae=R[j];fe!==null&&ae!==void 0&&ae.update(fe,X,l||a)}V&&V(z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),M=null}let Q=new Of;Q.setAnimationLoop(q),this.setAnimationLoop=function(z){V=z},this.dispose=function(){}}},rv=new Yt,Wf=new ot;Wf.set(-1,0,0,0,1,0,0,0,1);function av(n,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function i(y,h){h.color.getRGB(y.fogColor.value,Qc(n)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,b,C,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),d(y,h)):h.isMeshPhongMaterial?(r(y,h),f(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&p(y,h,S)):h.isMeshMatcapMaterial?(r(y,h),M(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),I(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,b,C):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===Pn&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===Pn&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let b=e.get(h),C=b.envMap,S=b.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(rv.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Wf),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,b,C){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*b,y.scale.value=C*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function f(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function d(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function p(y,h,b){y.ior.value=h.ior,h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pn&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,h){h.matcap&&(y.matcap.value=h.matcap)}function I(y,h){let b=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ov(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,R){let A=R.program;i.uniformBlockBinding(S,A)}function l(S,R){let A=s[S.id];A===void 0&&(y(S),A=f(S),s[S.id]=A,S.addEventListener("dispose",b));let L=R.program;i.updateUBOMapping(S,L);let _=e.render.frame;r[S.id]!==_&&(u(S),r[S.id]=_)}function f(S){let R=d();S.__bindingPointIndex=R;let A=n.createBuffer(),L=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,L,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,R,A),A}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let R=s[S.id],A=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let _=0,v=A.length;_<v;_++){let T=A[_];if(Array.isArray(T))for(let w=0,x=T.length;w<x;w++)p(T[w],_,w,L);else p(T,_,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(S,R,A,L){if(I(S,R,A,L)===!0){let _=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let w=0;w<v.length;w++){let x=v[w],E=h(x);M(x,S.__data,T),typeof x!="number"&&typeof x!="boolean"&&!x.isMatrix3&&!ArrayBuffer.isView(x)&&(T+=E.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function M(S,R,A){typeof S=="number"||typeof S=="boolean"?R[0]=S:S.isMatrix3?(R[0]=S.elements[0],R[1]=S.elements[1],R[2]=S.elements[2],R[3]=0,R[4]=S.elements[3],R[5]=S.elements[4],R[6]=S.elements[5],R[7]=0,R[8]=S.elements[6],R[9]=S.elements[7],R[10]=S.elements[8],R[11]=0):ArrayBuffer.isView(S)?R.set(new S.constructor(S.buffer,S.byteOffset,R.length)):S.toArray(R,A)}function I(S,R,A,L){let _=S.value,v=R+"_"+A;if(L[v]===void 0)return typeof _=="number"||typeof _=="boolean"?L[v]=_:ArrayBuffer.isView(_)?L[v]=_.slice():L[v]=_.clone(),!0;{let T=L[v];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return L[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function y(S){let R=S.uniforms,A=0,L=16;for(let v=0,T=R.length;v<T;v++){let w=Array.isArray(R[v])?R[v]:[R[v]];for(let x=0,E=w.length;x<E;x++){let m=w[x],g=Array.isArray(m.value)?m.value:[m.value];for(let P=0,D=g.length;P<D;P++){let U=g[P],F=h(U),O=A%L,k=O%F.boundary,W=O+k;A+=k,W!==0&&L-W<F.storage&&(A+=L-W),m.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=A,A+=F.storage}}}let _=A%L;return _>0&&(A+=L-_),S.__size=A,S.__cache={},this}function h(S){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=48,R.storage=48):S.isMatrix4?(R.boundary=64,R.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),R}function b(S){let R=S.target;R.removeEventListener("dispose",b);let A=a.indexOf(R.__bindingPointIndex);a.splice(A,1),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function C(){for(let S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var lv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function cv(){return Si===null&&(Si=new Jn(lv,16,16,wi,Tt),Si.name="DFG_LUT",Si.minFilter=Mt,Si.magFilter=Mt,Si.wrapS=xi,Si.wrapT=xi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var ls=class{constructor(e={}){let{canvas:t=cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Gn}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=a;let I=p,y=new Set([Zo,Yo,$o]),h=new Set([Gn,Wn,yr,_r,qo,Xo]),b=new Uint32Array(4),C=new Int32Array(4),S=new ee,R=null,A=null,L=[],_=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,x=null,E=null,m=null,g=null;this._outputColorSpace=Bn;let P=0,D=0,U=null,F=-1,O=null,k=new bt,W=new bt,G=null,V=new gt(0),q=0,Q=t.width,z=t.height,X=1,j=null,fe=null,ae=new bt(0,0,Q,z),me=new bt(0,0,Q,z),Se=!1,ve=new ea,Y=!1,de=!1,ge=new Yt,Me=new ee,Ie=new bt,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Oe(){return U===null?X:1}let $=i;function Ye(B,J){return t.getContext(B,J)}let Pe,H,N,K,te,le,_e,Te,ce,ue,Ee,He,Ae,be,Be,De,Je,Z,we,oe,ye,Re,xe;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),$===null){let J="webgl2";if($=Ye(J,B),$===null)throw Ye(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(B){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),it("WebGLRenderer: "+B.message),B}function $e(){Pe=new g1($),Pe.init(),ye=new nv($,Pe),H=new a1($,Pe,e,ye),N=new ev($,Pe),H.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),E=$.createFramebuffer(),m=$.createFramebuffer(),g=$.createFramebuffer(),K=new y1($),te=new zx,le=new tv($,Pe,N,te,H,ye,K),_e=new m1(T),Te=new M0($),Re=new s1($,Te),ce=new x1($,Te,K,Re),ue=new M1($,ce,Te,Re,K),Z=new _1($,H,le),Be=new o1(te),Ee=new Bx(T,_e,Pe,H,Re,Be),He=new av(T,te),Ae=new Vx,be=new Yx(Pe),Je=new i1(T,_e,N,ue,M,c),De=new Qx(T,ue,H),xe=new ov($,K,H,N),we=new r1($,Pe,K),oe=new v1($,Pe,K),K.programs=Ee.programs,T.capabilities=H,T.extensions=Pe,T.properties=te,T.renderLists=Ae,T.shadowMap=De,T.state=N,T.info=K}I!==Gn&&(v=new w1(I,t.width,t.height,o,s,r));let qe=new bh(T,$);this.xr=qe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let B=Pe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Pe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(B){B!==void 0&&(X=B,this.setSize(Q,z,!1))},this.getSize=function(B){return B.set(Q,z)},this.setSize=function(B,J,re=!0){if(qe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=B,z=J,t.width=Math.floor(B*X),t.height=Math.floor(J*X),re===!0&&(t.style.width=B+"px",t.style.height=J+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(Q*X,z*X).floor()},this.setDrawingBufferSize=function(B,J,re){Q=B,z=J,X=re,t.width=Math.floor(B*re),t.height=Math.floor(J*re),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(I===Gn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(k)},this.getViewport=function(B){return B.copy(ae)},this.setViewport=function(B,J,re,ne){B.isVector4?ae.set(B.x,B.y,B.z,B.w):ae.set(B,J,re,ne),N.viewport(k.copy(ae).multiplyScalar(X).round())},this.getScissor=function(B){return B.copy(me)},this.setScissor=function(B,J,re,ne){B.isVector4?me.set(B.x,B.y,B.z,B.w):me.set(B,J,re,ne),N.scissor(W.copy(me).multiplyScalar(X).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(B){N.setScissorTest(Se=B)},this.setOpaqueSort=function(B){j=B},this.setTransparentSort=function(B){fe=B},this.getClearColor=function(B){return B.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,re=!0){let ne=0;if(B){let ie=!1;if(U!==null){let Fe=U.texture.format;ie=y.has(Fe)}if(ie){let Fe=U.texture.type,Ne=h.has(Fe),Le=Je.getClearColor(),Xe=Je.getClearAlpha(),Ge=Le.r,lt=Le.g,pt=Le.b;Ne?(b[0]=Ge,b[1]=lt,b[2]=pt,b[3]=Xe,$.clearBufferuiv($.COLOR,0,b)):(C[0]=Ge,C[1]=lt,C[2]=pt,C[3]=Xe,$.clearBufferiv($.COLOR,0,C))}else ne|=$.COLOR_BUFFER_BIT}J&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),x=B},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Je.dispose(),Ae.dispose(),be.dispose(),te.dispose(),_e.dispose(),ue.dispose(),Re.dispose(),xe.dispose(),Ee.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",pn),qe.removeEventListener("sessionend",_n),Ce.stop()};function It(B){B.preventDefault(),Jc("WebGLRenderer: Context Lost."),w=!0}function pe(){Jc("WebGLRenderer: Context Restored."),w=!1;let B=K.autoReset,J=De.enabled,re=De.autoUpdate,ne=De.needsUpdate,ie=De.type;$e(),K.autoReset=B,De.enabled=J,De.autoUpdate=re,De.needsUpdate=ne,De.type=ie}function Ve(B){it("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ze(B){let J=B.target;J.removeEventListener("dispose",Ze),ut(J)}function ut(B){yn(B),te.remove(B)}function yn(B){let J=te.get(B).programs;J!==void 0&&(J.forEach(function(re){Ee.releaseProgram(re)}),B.isShaderMaterial&&Ee.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,re,ne,ie,Fe){J===null&&(J=se);let Ne=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Le=an(B,J,re,ne,ie);N.setMaterial(ne,Ne);let Xe=re.index,Ge=1;if(ne.wireframe===!0){if(Xe=ce.getWireframeAttribute(re),Xe===void 0)return;Ge=2}let lt=re.drawRange,pt=re.attributes.position,We=lt.start*Ge,St=(lt.start+lt.count)*Ge;Fe!==null&&(We=Math.max(We,Fe.start*Ge),St=Math.min(St,(Fe.start+Fe.count)*Ge)),Xe!==null?(We=Math.max(We,0),St=Math.min(St,Xe.count)):pt!=null&&(We=Math.max(We,0),St=Math.min(St,pt.count));let Vt=St-We;if(Vt<0||Vt===1/0)return;Re.setup(ie,ne,Le,re,Xe);let Pt,Nt=we;if(Xe!==null&&(Pt=Te.get(Xe),Nt=oe,Nt.setIndex(Pt)),ie.isMesh)ne.wireframe===!0?(N.setLineWidth(ne.wireframeLinewidth*Oe()),Nt.setMode($.LINES)):Nt.setMode($.TRIANGLES);else if(ie.isLine){let Qt=ne.linewidth;Qt===void 0&&(Qt=1),N.setLineWidth(Qt*Oe()),ie.isLineSegments?Nt.setMode($.LINES):ie.isLineLoop?Nt.setMode($.LINE_LOOP):Nt.setMode($.LINE_STRIP)}else ie.isPoints?Nt.setMode($.POINTS):ie.isSprite&&Nt.setMode($.TRIANGLES);if(ie.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Nt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Qt=ie._multiDrawStarts,ze=ie._multiDrawCounts,tt=ie._multiDrawCount,Ke=Xe?Te.get(Xe).bytesPerElement:1,Mn=te.get(ne).currentProgram.getUniforms();for(let bn=0;bn<tt;bn++)Mn.setValue($,"_gl_DrawID",bn),Nt.render(Qt[bn]/Ke,ze[bn])}else if(ie.isInstancedMesh)Nt.renderInstances(We,Vt,ie.count);else if(re.isInstancedBufferGeometry){let Qt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,ze=Math.min(re.instanceCount,Qt);Nt.renderInstances(We,Vt,ze)}else Nt.render(We,Vt)};function rn(B,J,re,ne){x!==null&&B.isNodeMaterial&&x.setObject(ne,B),Y===!0&&Be.setState(B,re,!1),B.transparent===!0&&B.side===fn&&B.forceSinglePass===!1?(B.side=Pn,B.needsUpdate=!0,xt(B,J,ne),B.side=ss,B.needsUpdate=!0,xt(B,J,ne),B.side=fn):xt(B,J,ne)}this.compile=function(B,J,re=null){re===null&&(re=B),x!==null&&x.renderStart(B,J,re),A=be.get(re),A.init(J),_.push(A),re.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),B!==re&&B.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(A.pushLight(ie),ie.castShadow&&A.pushShadow(ie))}),A.setupLights(),x!==null&&x.updateLights(A.state.lightsArray),de=this.localClippingEnabled,Y=Be.init(this.clippingPlanes,de),Y===!0&&Be.setGlobalState(this.clippingPlanes,J),x!==null&&De.render(A.state.shadowsArray,re,J);let ne=new Set;return B.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let Ne=0;Ne<Fe.length;Ne++){let Le=Fe[Ne];rn(Le,re,J,ie),ne.add(Le)}else rn(Fe,re,J,ie),ne.add(Fe)}),A=_.pop(),x!==null&&x.renderEnd(),ne},this.compileAsync=function(B,J,re=null){let ne=this.compile(B,J,re);return new Promise(ie=>{function Fe(){if(ne.forEach(function(Ne){let Xe=te.get(Ne).currentProgram;(Xe===void 0||Xe.isReady())&&ne.delete(Ne)}),ne.size===0){ie(B);return}setTimeout(Fe,10)}Pe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Jt=null;function Un(B){Jt&&Jt(B)}function pn(){Ce.stop()}function _n(){Ce.start()}let Ce=new Of;Ce.setAnimationLoop(Un),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(B){Jt=B,qe.setAnimationLoop(B),B===null?Ce.stop():Ce.start()},qe.addEventListener("sessionstart",pn),qe.addEventListener("sessionend",_n),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;x!==null&&x.renderStart(B,J);let re=qe.enabled===!0&&qe.isPresenting===!0,ne=v!==null&&(U===null||re)&&v.begin(T,U);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(J),J=qe.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,J,U),A=be.get(B,_.length),A.init(J),A.state.textureUnits=le.getTextureUnits(),_.push(A),ge.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ve.setFromProjectionMatrix(ge,hi,J.reversedDepth),de=this.localClippingEnabled,Y=Be.init(this.clippingPlanes,de),R=Ae.get(B,L.length),R.init(),L.push(R),qe.enabled===!0&&qe.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&ke(Ne,J,-1/0,T.sortObjects)}ke(B,J,0,T.sortObjects),R.finish(),x!==null&&x.updateLights(A.state.lightsArray),T.sortObjects===!0&&R.sort(j,fe),Qe=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Qe&&Je.addToRenderList(R,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Y===!0&&Be.beginShadows();let ie=A.state.shadowsArray;if(De.render(ie,B,J),Y===!0&&Be.endShadows(),(ne&&v.hasRenderPass())===!1){let Ne=R.opaque,Le=R.transmissive;if(A.setupLights(),J.isArrayCamera){let Xe=J.cameras;if(Le.length>0)for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge];st(Ne,Le,B,pt)}Qe&&Je.render(B);for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge];et(R,B,pt,pt.viewport)}}else Le.length>0&&st(Ne,Le,B,J),Qe&&Je.render(B),et(R,B,J)}U!==null&&D===0&&(le.updateMultisampleRenderTarget(U),le.updateRenderTargetMipmap(U)),ne&&v.end(T),B.isScene===!0&&B.onAfterRender(T,B,J),Re.resetDefaultState(),F=-1,O=null,_.pop(),_.length>0?(A=_[_.length-1],le.setTextureUnits(A.state.textureUnits),Y===!0&&Be.setGlobalState(T.clippingPlanes,A.state.camera)):A=null,L.pop(),L.length>0?R=L[L.length-1]:R=null,x!==null&&x.renderEnd()};function ke(B,J,re,ne){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)re=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLightProbeGrid)A.pushLightProbeGrid(B);else if(B.isLight)A.pushLight(B),B.castShadow&&A.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(ve)){ne&&Ie.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ge);let Ne=ue.update(B),Le=B.material;Le.visible&&R.push(B,Ne,Le,re,Ie.z,null,J)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(ve))){let Ne=ue.update(B),Le=B.material;if(ne&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Ie.copy(B.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ie.copy(Ne.boundingSphere.center)),Ie.applyMatrix4(B.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let Xe=Ne.groups;for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge],We=Le[pt.materialIndex];We&&We.visible&&R.push(B,Ne,We,re,Ie.z,pt,J)}}else Le.visible&&R.push(B,Ne,Le,re,Ie.z,null,J)}}let Fe=B.children;for(let Ne=0,Le=Fe.length;Ne<Le;Ne++)ke(Fe[Ne],J,re,ne)}function et(B,J,re,ne){let{opaque:ie,transmissive:Fe,transparent:Ne}=B;A.setupLightsView(re),Y===!0&&Be.setGlobalState(T.clippingPlanes,re),ne&&N.viewport(k.copy(ne)),ie.length>0&&at(ie,J,re),Fe.length>0&&at(Fe,J,re),Ne.length>0&&at(Ne,J,re),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function st(B,J,re,ne){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ne.id]===void 0){let We=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ne.id]=new Ct(1,1,{generateMipmaps:!0,type:We?Tt:Gn,minFilter:dn,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Fe=A.state.transmissionRenderTarget[ne.id],Ne=ne.viewport||k;Fe.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),Xe=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(V),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&Je.render(re);let lt=T.toneMapping;T.toneMapping=Vn;let pt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),A.setupLightsView(ne),Y===!0&&Be.setGlobalState(T.clippingPlanes,ne),at(B,re,ne),le.updateMultisampleRenderTarget(Fe),le.updateRenderTargetMipmap(Fe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let St=0,Vt=J.length;St<Vt;St++){let Pt=J[St],{object:Nt,geometry:Qt,material:ze,group:tt}=Pt;if(ze.side===fn&&Nt.layers.test(ne.layers)){let Ke=ze.side;ze.side=Pn,ze.needsUpdate=!0,dt(Nt,re,ne,Qt,ze,tt),ze.side=Ke,ze.needsUpdate=!0,We=!0}}We===!0&&(le.updateMultisampleRenderTarget(Fe),le.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Le,Xe,Ge),T.setClearColor(V,q),pt!==void 0&&(ne.viewport=pt),T.toneMapping=lt}function at(B,J,re){let ne=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Fe=B.length;ie<Fe;ie++){let Ne=B[ie],{object:Le,geometry:Xe,group:Ge}=Ne,lt=Ne.material;lt.allowOverride===!0&&ne!==null&&(lt=ne),Le.layers.test(re.layers)&&dt(Le,J,re,Xe,lt,Ge)}}function dt(B,J,re,ne,ie,Fe){x!==null&&ie.isNodeMaterial&&x.setObject(B,ie),B.onBeforeRender(T,J,re,ne,ie,Fe),B.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ie.onBeforeRender(T,J,re,ne,B,Fe),ie.transparent===!0&&ie.side===fn&&ie.forceSinglePass===!1?(ie.side=Pn,ie.needsUpdate=!0,T.renderBufferDirect(re,J,ne,ie,B,Fe),ie.side=ss,ie.needsUpdate=!0,T.renderBufferDirect(re,J,ne,ie,B,Fe),ie.side=fn):T.renderBufferDirect(re,J,ne,ie,B,Fe),B.onAfterRender(T,J,re,ne,ie,Fe)}function xt(B,J,re){J.isScene!==!0&&(J=se);let ne=te.get(B),ie=A.state.lights,Fe=A.state.shadowsArray,Ne=ie.state.version,Le=Ee.getParameters(B,ie.state,Fe,J,re,A.state.lightProbeGridArray),Xe=Ee.getProgramCacheKey(Le),Ge=ne.programs;ne.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ne.envMap=_e.get(B.envMap||ne.environment,lt),ne.envMapRotation=ne.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Ge===void 0&&(B.addEventListener("dispose",Ze),Ge=new Map,ne.programs=Ge);let pt=Ge.get(Xe);if(pt!==void 0){if(ne.currentProgram===pt&&ne.lightsStateVersion===Ne)return jt(B,Le),pt}else Le.uniforms=Ee.getUniforms(B),x!==null&&B.isNodeMaterial&&x.build(B,re,Le),B.onBeforeCompile(Le,T),pt=Ee.acquireProgram(Le,Xe),Ge.set(Xe,pt),ne.uniforms=Le.uniforms;let We=ne.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(We.clippingPlanes=Be.uniform),jt(B,Le),ne.needsLights=Ha(B),ne.lightsStateVersion=Ne,ne.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.sunLights.value=ie.state.sun,We.sunLightShadows.value=ie.state.sunShadow,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.sunShadowMatrix.value=ie.state.sunShadowMatrix,We.sunShadowCascade.value=ie.state.sunShadowCascade,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=A.state.lightProbeGridArray.length>0,ne.currentProgram=pt,ne.uniformsList=null,pt}function ct(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=Sr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function jt(B,J){let re=te.get(B);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}function Kt(B,J){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;S.setFromMatrixPosition(J.matrixWorld);for(let re=0,ne=B.length;re<ne;re++){let ie=B[re];if(ie.texture!==null&&ie.boundingBox.containsPoint(S))return ie}return null}function an(B,J,re,ne,ie){J.isScene!==!0&&(J=se),le.resetTextureUnits();let Fe=J.fog,Ne=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Le=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_t.workingColorSpace,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ge=_e.get(ne.envMap||Ne,Xe),lt=ne.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pt=!!re.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!re.morphAttributes.position,St=!!re.morphAttributes.normal,Vt=!!re.morphAttributes.color,Pt=Vn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pt=T.toneMapping);let Nt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,Qt=Nt!==void 0?Nt.length:0,ze=te.get(ne),tt=A.state.lights;if(Y===!0&&(de===!0||B!==O)){let Ot=B===O&&ne.id===F;Be.setState(ne,B,Ot)}let Ke=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==tt.state.version||ze.outputColorSpace!==Le||ie.isBatchedMesh&&ze.batching===!1||!ie.isBatchedMesh&&ze.batching===!0||ie.isBatchedMesh&&ze.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ze.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ze.instancing===!1||!ie.isInstancedMesh&&ze.instancing===!0||ie.isSkinnedMesh&&ze.skinning===!1||!ie.isSkinnedMesh&&ze.skinning===!0||ie.isInstancedMesh&&ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ze.instancingMorph===!1&&ie.morphTexture!==null||ze.envMap!==Ge||ne.fog===!0&&ze.fog!==Fe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Be.numPlanes||ze.numIntersection!==Be.numIntersection)||ze.vertexAlphas!==lt||ze.vertexTangents!==pt||ze.morphTargets!==We||ze.morphNormals!==St||ze.morphColors!==Vt||ze.toneMapping!==Pt||ze.morphTargetsCount!==Qt||!!ze.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(Ke=!0):(Ke=!0,ze.__version=ne.version);let Mn=ze.currentProgram;Ke===!0&&(Mn=xt(ne,J,ie),x&&ne.isNodeMaterial&&x.onUpdateProgram(ne,Mn,ze));let bn=!1,si=!1,$i=!1,Ut=Mn.getUniforms(),Wt=ze.uniforms;if(N.useProgram(Mn.program)&&(bn=!0,si=!0,$i=!0),ne.id!==F&&(F=ne.id,si=!0),ze.needsLights){let Ot=Kt(A.state.lightProbeGridArray,ie);ze.lightProbeGrid!==Ot&&(ze.lightProbeGrid=Ot,si=!0)}if(bn||O!==B){N.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Ut.setValue($,"projectionMatrix",B.projectionMatrix),Ut.setValue($,"viewMatrix",B.matrixWorldInverse);let ri=Ut.map.cameraPosition;ri!==void 0&&ri.setValue($,Me.setFromMatrixPosition(B.matrixWorld)),H.logarithmicDepthBuffer&&Ut.setValue($,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ut.setValue($,"isOrthographic",B.isOrthographicCamera===!0),O!==B&&(O=B,si=!0,$i=!0)}if(ze.needsLights&&(tt.state.sunShadowMap.length>0&&Ut.setValue($,"sunShadowMap",tt.state.sunShadowMap,le),tt.state.directionalShadowMap.length>0&&Ut.setValue($,"directionalShadowMap",tt.state.directionalShadowMap,le),tt.state.spotShadowMap.length>0&&Ut.setValue($,"spotShadowMap",tt.state.spotShadowMap,le),tt.state.pointShadowMap.length>0&&Ut.setValue($,"pointShadowMap",tt.state.pointShadowMap,le)),ie.isSkinnedMesh){Ut.setOptional($,ie,"bindMatrix"),Ut.setOptional($,ie,"bindMatrixInverse");let Ot=ie.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ut.setValue($,"boneTexture",Ot.boneTexture,le))}ie.isBatchedMesh&&(Ut.setOptional($,ie,"batchingTexture"),Ut.setValue($,"batchingTexture",ie._matricesTexture,le),Ut.setOptional($,ie,"batchingIdTexture"),Ut.setValue($,"batchingIdTexture",ie._indirectTexture,le),Ut.setOptional($,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ut.setValue($,"batchingColorTexture",ie._colorsTexture,le));let mi=re.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&Z.update(ie,re,Mn),(si||ze.receiveShadow!==ie.receiveShadow)&&(ze.receiveShadow=ie.receiveShadow,Ut.setValue($,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(Wt.envMapIntensity.value=J.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=cv()),si){if(Ut.setValue($,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&qs(Wt,$i),Fe&&ne.fog===!0&&He.refreshFogUniforms(Wt,Fe),He.refreshMaterialUniforms(Wt,ne,X,z,A.state.transmissionRenderTarget[B.id]),ze.needsLights&&ze.lightProbeGrid){let Ot=ze.lightProbeGrid;Wt.probesSH.value=Ot.texture,Wt.probesMin.value.copy(Ot.boundingBox.min),Wt.probesMax.value.copy(Ot.boundingBox.max),Wt.probesResolution.value.copy(Ot.resolution)}Sr.upload($,ct(ze),Wt,le)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Sr.upload($,ct(ze),Wt,le),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ut.setValue($,"center",ie.center),Ut.setValue($,"modelViewMatrix",ie.modelViewMatrix),Ut.setValue($,"normalMatrix",ie.normalMatrix),Ut.setValue($,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Ot=ne.uniformsGroups;for(let ri=0,Xs=Ot.length;ri<Xs;ri++){let hu=Ot[ri];xe.update(hu,Mn),xe.bind(hu,Mn)}}return Mn}function qs(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function Ha(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(B,J,re){let ne=te.get(B);ne.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),te.get(B.texture).__webglTexture=J,te.get(B.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:re,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let re=te.get(B);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,re=0){U=B,P=J,D=re;let ne=null,ie=!1,Fe=!1;if(B){let Le=te.get(B);if(Le.__useDefaultFramebuffer!==void 0){N.bindFramebuffer($.FRAMEBUFFER,Le.__webglFramebuffer),k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest,N.viewport(k),N.scissor(W),N.setScissorTest(G),F=-1;return}else if(Le.__webglFramebuffer===void 0)le.setupRenderTarget(B);else if(Le.__hasExternalTextures)le.rebindTextures(B,te.get(B.texture).__webglTexture,te.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let lt=B.depthTexture;if(Le.__boundDepthTexture!==lt){if(lt!==null&&te.has(lt)&&(B.width!==lt.image.width||B.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(B)}}let Xe=B.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Fe=!0);let Ge=te.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ge[J])?ne=Ge[J][re]:ne=Ge[J],ie=!0):B.samples>0&&le.useMultisampledRTT(B)===!1?ne=te.get(B).__webglMultisampledFramebuffer:Array.isArray(Ge)?ne=Ge[re]:ne=Ge,k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest}else k.copy(ae).multiplyScalar(X).floor(),W.copy(me).multiplyScalar(X).floor(),G=Se;if(re!==0&&(ne=E),N.bindFramebuffer($.FRAMEBUFFER,ne)&&N.drawBuffers(B,ne),N.viewport(k),N.scissor(W),N.setScissorTest(G),ie){let Le=te.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+J,Le.__webglTexture,re)}else if(Fe){let Le=J;for(let Xe=0;Xe<B.textures.length;Xe++){let Ge=te.get(B.textures[Xe]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Xe,Ge.__webglTexture,re,Le)}}else if(B!==null&&re!==0){let Le=te.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,re)}F=-1};function kr(B){let J=te.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=H.textureFormatReadable(B.format),J.__typeReadable=H.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,re,ne,ie,Fe,Ne,Le=0){if(!(B&&B.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe){N.bindFramebuffer($.FRAMEBUFFER,Xe);try{let Ge=B.textures[Le],lt=Ge.format,pt=Ge.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);let We=kr(Ge);if(We.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ne&&re>=0&&re<=B.height-ie&&$.readPixels(J,re,ne,ie,ye.convert(lt),ye.convert(pt),Fe)}finally{let Ge=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(B,J,re,ne,ie,Fe,Ne,Le=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe)if(J>=0&&J<=B.width-ne&&re>=0&&re<=B.height-ie){N.bindFramebuffer($.FRAMEBUFFER,Xe);let Ge=B.textures[Le],lt=Ge.format,pt=Ge.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);let We=kr(Ge);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,St),$.bufferData($.PIXEL_PACK_BUFFER,Fe.byteLength,$.STREAM_READ),$.readPixels(J,re,ne,ie,ye.convert(lt),ye.convert(pt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Vt=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,Vt);let Pt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await uf($,Pt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,St),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Fe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(St),$.deleteSync(Pt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,re=0){let ne=Math.pow(2,-re),ie=Math.floor(B.image.width*ne),Fe=Math.floor(B.image.height*ne),Ne=J!==null?J.x:0,Le=J!==null?J.y:0;le.setTexture2D(B,0),$.copyTexSubImage2D($.TEXTURE_2D,re,0,0,Ne,Le,ie,Fe),N.unbindTexture()},this.copyTextureToTexture=function(B,J,re=null,ne=null,ie=0,Fe=0){let Ne,Le,Xe,Ge,lt,pt,We,St,Vt,Pt=B.isCompressedTexture?B.mipmaps[Fe]:B.image;if(re!==null)Ne=re.max.x-re.min.x,Le=re.max.y-re.min.y,Xe=re.isBox3?re.max.z-re.min.z:1,Ge=re.min.x,lt=re.min.y,pt=re.isBox3?re.min.z:0;else{let Wt=Math.pow(2,-ie);Ne=Math.floor(Pt.width*Wt),Le=Math.floor(Pt.height*Wt),B.isDataArrayTexture?Xe=Pt.depth:B.isData3DTexture?Xe=Math.floor(Pt.depth*Wt):Xe=1,Ge=0,lt=0,pt=0}ne!==null?(We=ne.x,St=ne.y,Vt=ne.z):(We=0,St=0,Vt=0);let Nt=ye.convert(J.format),Qt=ye.convert(J.type),ze;J.isData3DTexture?(le.setTexture3D(J,0),ze=$.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(le.setTexture2DArray(J,0),ze=$.TEXTURE_2D_ARRAY):(le.setTexture2D(J,0),ze=$.TEXTURE_2D),N.activeTexture($.TEXTURE0),N.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment);let tt=N.getParameter($.UNPACK_ROW_LENGTH),Ke=N.getParameter($.UNPACK_IMAGE_HEIGHT),Mn=N.getParameter($.UNPACK_SKIP_PIXELS),bn=N.getParameter($.UNPACK_SKIP_ROWS),si=N.getParameter($.UNPACK_SKIP_IMAGES);N.pixelStorei($.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei($.UNPACK_SKIP_ROWS,lt),N.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let $i=B.isDataArrayTexture||B.isData3DTexture,Ut=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Wt=te.get(B),mi=te.get(J),Ot=te.get(Wt.__renderTarget),ri=te.get(mi.__renderTarget);N.bindFramebuffer($.READ_FRAMEBUFFER,Ot.__webglFramebuffer),N.bindFramebuffer($.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let Xs=0;Xs<Xe;Xs++)$i&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(B).__webglTexture,ie,pt+Xs),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Fe,Vt+Xs)),$.blitFramebuffer(Ge,lt,Ne,Le,We,St,Ne,Le,$.DEPTH_BUFFER_BIT,$.NEAREST);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ie!==0||B.isRenderTargetTexture||te.has(B)){let Wt=te.get(B),mi=te.get(J);N.bindFramebuffer($.READ_FRAMEBUFFER,m),N.bindFramebuffer($.DRAW_FRAMEBUFFER,g);for(let Ot=0;Ot<Xe;Ot++)$i?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Wt.__webglTexture,ie,pt+Ot):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Wt.__webglTexture,ie),Ut?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,mi.__webglTexture,Fe,Vt+Ot):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,mi.__webglTexture,Fe),ie!==0?$.blitFramebuffer(Ge,lt,Ne,Le,We,St,Ne,Le,$.COLOR_BUFFER_BIT,$.NEAREST):Ut?$.copyTexSubImage3D(ze,Fe,We,St,Vt+Ot,Ge,lt,Ne,Le):$.copyTexSubImage2D(ze,Fe,We,St,Ge,lt,Ne,Le);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ut?B.isDataTexture||B.isData3DTexture?$.texSubImage3D(ze,Fe,We,St,Vt,Ne,Le,Xe,Nt,Qt,Pt.data):J.isCompressedArrayTexture?$.compressedTexSubImage3D(ze,Fe,We,St,Vt,Ne,Le,Xe,Nt,Pt.data):$.texSubImage3D(ze,Fe,We,St,Vt,Ne,Le,Xe,Nt,Qt,Pt):B.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Fe,We,St,Ne,Le,Nt,Qt,Pt.data):B.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Fe,We,St,Pt.width,Pt.height,Nt,Pt.data):$.texSubImage2D($.TEXTURE_2D,Fe,We,St,Ne,Le,Nt,Qt,Pt);N.pixelStorei($.UNPACK_ROW_LENGTH,tt),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei($.UNPACK_SKIP_PIXELS,Mn),N.pixelStorei($.UNPACK_SKIP_ROWS,bn),N.pixelStorei($.UNPACK_SKIP_IMAGES,si),Fe===0&&J.generateMipmaps&&$.generateMipmap(ze),N.unbindTexture()},this.initRenderTarget=function(B){te.get(B).__webglFramebuffer===void 0&&le.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?le.setTextureCube(B,0):B.isData3DTexture?le.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?le.setTexture2DArray(B,0):le.setTexture2D(B,0),N.unbindTexture()},this.resetState=function(){P=0,D=0,U=null,N.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Ar=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var qf=21;function wh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<qf){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(qf=a*1.2,e(t=0),o=.25,r=0))}}var Xf=[1,.8,.62,.5];function Sh(n,{reduced:e=!1,dense:t=!1},i){let s=new ls({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,M()},r.sure=!1;let u=i(s,r),p=wh(Xf.length,h=>{r.scale=Xf[h],M()});function M(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function I(h){if(c)return;requestAnimationFrame(I);let b=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let C=Math.min(b,.09);e||(r.clock+=C);let S=1-Math.exp(-(t?4.2:3)*C),R=1-Math.exp(-3.2*C);for(let A in r.area)r.area[A]+=(r.aim[A]-r.area[A])*(e?1:S);r.sx+=(r.mx-r.sx)*R,r.sy+=(r.my-r.sy)*R,u.render(C,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&!r.hold&&p(b)}let y=new ResizeObserver(M);return y.observe(n),{start(){M(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(I)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,b,C,S,R){Object.assign(r.aim,{x:h,y:b,w:C,h:S}),(R||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,b,C){r.mx=h,r.my=b,r.near=C,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,y.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var Th=3.7,$f=.235,va={liquid:[0,0],mercury:[0,1],night:[1,0]},hv={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4},Eh=[{from:[0,.74,4.5],tilt:.02,zoom:2.15,wide:1.9,poles:[[0,-.15,1.75,1]],tall:.8,hill:.3,splay:.16,mirror:0,sharp:4.1},{from:[0,1.75,4.4],tilt:.25,zoom:2.15,wide:2.3,edge:.1,rings:[[-1.1,.05,.81,1],[.5,-.26,.54,-1],[1.65,.08,.38,1]],size:.34,tall:.62,hill:.04,mirror:0,mist:[5.2,2.4],sharp:4.6},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6},{from:[0,.7,4.6],drops:1,sharp:4.5},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65}].map(n=>({...hv,...n})),uv="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Ds="precision highp float; precision highp int; in vec2 uv0;",Dl=`
  const float HALF=${Th.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,fv=`${Ds} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,dv=`${Ds} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform vec2 teeth[3]; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${Dl}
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
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,pv=`${Ds} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${Dl}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,mv=`${Ds} out vec4 o; uniform sampler2D S,B; uniform float tall,hill;
  ${Dl}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); o=vec4(base+most*cone,base,a,base+most); }`,gv=`${Ds} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${Dl}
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
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,xv=`${Ds} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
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
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); col+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(2.,3.,night)/255.; o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,vv=`${Ds} out vec4 o; uniform sampler2D F; uniform vec2 px; void main(){ vec2 h=px*.62; o=(texture(F,uv0+vec2(h.x,h.y*.4))+texture(F,uv0+vec2(-h.x*.4,h.y))+texture(F,uv0+vec2(-h.x,-h.y*.4))+texture(F,uv0+vec2(h.x*.4,-h.y)))*.25; }`,Yf=(n,{reduced:e,look:t="liquid",start:i=0})=>Sh(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(pe=0,Ve=0,Ze=0)=>new ee(pe,Ve,Ze),f=(pe=0,Ve=0)=>new je(pe,Ve),d=pe=>Array.from({length:pe},()=>new bt),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),p=u?Ln:Tt,M=pe=>new Ct(pe,pe,{type:p,minFilter:Mt,magFilter:Mt,depthBuffer:!1}),I=M(o),y=M(o),h=M(c),b=M(c),C=M(o),S=M(o),R=M(a?896:1792),A=new Ct(4,4,{type:Tt,minFilter:Mt,magFilter:Mt,depthBuffer:!1}),L=new Ct(4,4,{minFilter:Mt,magFilter:Mt,depthBuffer:!1});A.texture.generateMipmaps=!0,A.texture.minFilter=dn;let _=new bi,v=new qt,T=new mt(new Xt(2,2));T.frustumCulled=!1,v.add(T);let w=$f/6.54*o/(2*Th),x=w*1.9,E=(pe,Ve,Ze={})=>new Et({glslVersion:pa,vertexShader:uv,fragmentShader:pe,uniforms:Ve,defines:Ze,depthTest:!1,depthWrite:!1,blending:zt}),m=pe=>Object.fromEntries(Object.entries(pe).map(([Ve,Ze])=>[Ve,{value:Ze}])),g=document.createElement("canvas"),P=new dr(g);g.width=g.height=4,P.generateMipmaps=!0,P.minFilter=dn,P.colorSpace=Kn;let D=m({S:null,dir:f(1,0),s1:w,s2:x,one:!0}),U=m({S:null,B:null,poles:d(2),rings:d(3),teeth:Array.from({length:3},()=>f()),mag:new bt(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:$f,finger:f(),fresh:!0}),F=m({V:null,hits:d(3),dt:1/120}),O=m({S:null,B:null,tall:0,hill:0}),k=m({H:R.texture,V:null,W:P,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:d(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),W=m({C:A.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0}),G=m({F:L.texture,px:f(1,1)});k.mag.value=new bt(9,9,0,0);let V={blur:E(fv,D,{TAPS:Math.ceil(x*2.6*1.45)}),grow:E(dv,U),waves:E(pv,F),raise:E(mv,O),scene:E(gv,k,{STEPS:a?160:240,FULL:"false",FINE:a?".0003":".0002",BOUNCE:a?24:40}),lens:E(xv,W,{BLUR:a?14:36}),clean:E(vv,G)},q=(pe,Ve)=>{T.material=pe,s.setRenderTarget(Ve),s.render(v,_)},Q=!1,z=!1,X=!1,j=0,fe=i,ae=i,me=-1,Se=new Uint8Array(4);(async()=>{await Promise.resolve();let pe=[];for(let Ve of Object.keys(V).reverse()){let Ze=new mt(T.geometry,V[Ve]),ut=new qt;Ze.frustumCulled=!1,ut.add(Ze),s.setRenderTarget(Ve==="scene"?A:Ve==="lens"?L:Ve==="clean"?null:I),pe.push(s.compileAsync(ut,_))}s.setRenderTarget(null),await Promise.all(pe),Q=!z})();let ve=jc.clamp,Y=(pe,Ve,Ze)=>pe+(Ve-pe)*Ze,de=(pe,Ve,Ze)=>{let ut=ve((Ze-pe)/(Ve-pe),0,1);return ut*ut*(3-2*ut)},ge=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp"],Me=pe=>({...Object.fromEntries(ge.map(Ve=>[Ve,pe[Ve]])),x:pe.from[0],y:pe.from[1],z:pe.from[2],m0:pe.mist[0],m1:pe.mist[1]}),Ie=Eh.map(Me),se={...Ie[i]},Qe={...se},Oe=9,$=1.7,Ye=pe=>pe<.5?8*pe*pe*pe*pe:1-Math.pow(-2*pe+2,4)/2,Pe={n:va[t][0],m:va[t][1],tn:va[t][0],tm:va[t][1]},H=0,N=1,K=0,te=0,le=0,_e=0,Te=0,ce=!1,ue=!0,Ee=400,He=0,Ae=0,be=0,Be=0,De=f(9,9),Je=f(9,9),Z=f(),we=[],oe=(pe,Ve,Ze,ut)=>{we.length<6&&we.push([pe,Ve,Ze,ut])};function ye(pe){D.one.value=!0,D.S.value=I.texture,D.dir.value.set(1,0),q(V.blur,C),D.one.value=!1,D.S.value=C.texture,D.dir.value.set(0,1),q(V.blur,S),U.S.value=I.texture,U.B.value=S.texture,U.dt.value=pe,U.t.value+=pe,q(V.grow,y),[I,y]=[y,I],U.fresh.value=!1}let Re=(pe,Ve)=>Math.round(2*Math.PI*pe/Ve);function xe(pe){let Ve=U.t.value*.2*2*Math.PI/pe.size,Ze=0;pe.rings.forEach((ut,yn)=>{let rn=Re(ut[2],pe.size),Jt=pe.rings[yn-1];if(Jt){let Un=Math.atan2(ut[1]-Jt[1],ut[0]-Jt[0]);Ze=Math.PI-(Re(Jt[2],pe.size)*Un+Ze)-rn*(Un+Math.PI)}U.teeth.value[yn].set(rn,Ze-Math.sign(ut[3])*Ve)})}function $e(pe){xe(pe),U.poles.value.forEach((Ve,Ze)=>{let ut=pe.poles[Ze];ut?Ve.set(ut[0],ut[1],ut[2],ut[3]):Ve.w=0}),U.rings.value.forEach((Ve,Ze)=>{let ut=pe.rings[Ze];ut?Ve.set(ut[0],ut[1],ut[2],ut[3]):Ve.w=0})}function qe(){D.s1.value=se.size/6.54*o/(2*Th),D.s2.value=D.s1.value*1.9,U.size.value=se.size,U.print.value=se.print,U.bias.value=se.bias}function It(pe){$e(Eh[fe]),qe(),U.press.value=pe,U.fresh.value=!0;for(let Ve=0;Ve<320;Ve++)ye(1/40)}return{show(pe,Ve){pe===fe&&!Ve||(fe=pe,Object.assign(Qe,se),Oe=0,(Ve||r.reduced)&&(Object.assign(se,Ie[pe]),Oe=9,r.reduced&&(He=0)))},tone(pe,Ve){[Pe.tn,Pe.tm]=va[pe],(Ve||r.reduced)&&(Pe.n=Pe.tn,Pe.m=Pe.tm)},words(pe){if(_e=0,!pe)return;(()=>{let Ze=r.W,ut=r.H,yn=Math.min(1,1400/Ze),rn=g.getContext("2d");g.width=Math.round(Ze*yn),g.height=Math.round(ut*yn),rn.scale(yn,yn),rn.fillStyle="#fff";let Jt=getComputedStyle(pe),Un=n.getBoundingClientRect();rn.font=`${Jt.fontWeight} ${Jt.fontSize} ${Jt.fontFamily}`,rn.letterSpacing=Jt.letterSpacing,rn.textBaseline="alphabetic";let pn=document.createRange(),_n=document.createTreeWalker(pe,NodeFilter.SHOW_TEXT),Ce;for(;Ce=_n.nextNode();){let ke="",et=null,st=0,at=0,dt=()=>{if(!ke.trim())return;let xt=rn.measureText(ke),ct=at-et;rn.fillText(ke,st-Un.left,et-Un.top+(ct+xt.fontBoundingBoxAscent-xt.fontBoundingBoxDescent)/2)};for(let xt=0;xt<Ce.length;xt++){pn.setStart(Ce,xt),pn.setEnd(Ce,xt+1);let ct=pn.getClientRects()[0];ct&&((et===null||Math.abs(ct.top-et)>4)&&(dt(),ke="",et=ct.top,st=ct.left,at=ct.bottom),ke+=Ce.data[xt])}dt()}P.dispose(),P.needsUpdate=!0,_e=1})()},room(pe){Ee=pe},hush(){_e=0},spin(pe){be+=pe},drain(pe){te=pe},splash:oe,resize(pe){let Ve=Math.round(r.W*pe),Ze=Math.round(r.H*pe);A.setSize(Ve,Ze),L.setSize(Ve,Ze),G.px.value.set(1/Ve,1/Ze),k.res.value.set(Ve,Ze),W.res.value.set(Ve,Ze)},render(pe,Ve){if(r.hold=!Q||me<0||r.clock-me<1.6||Oe<1,!Q)return;let Ze=r.clock,ut=tt=>r.reduced?1:1-Math.exp(-tt*pe),yn=me<0;yn&&(It(0),N=0,me=Ze),Oe+=pe/$;let rn=Oe>=1?1:Ye(Oe),Jt=Ie[fe];for(let tt in se)se[tt]=Y(Qe[tt],Jt[tt],rn);Oe<1&&(se.y+=Math.sin(Math.PI*rn)*.35),Pe.n+=(Pe.tn-Pe.n)*ut(3.2),Pe.m+=(Pe.tm-Pe.m)*ut(3.2),k.night.value=W.night.value=Pe.n,k.metal.value=W.metal.value=Pe.m,le+=(_e-le)*ut(_e?3:9),k.wordy.value=le*se.mirror;let Un=!yn&&(r.down||Ze-me<.42&&!r.reduced);N+=((Un?1:0)-N)*ut(Un?12:6),K+=(te-K)*ut(8);let{W:pn,H:_n,area:Ce}=r,ke=s.getPixelRatio(),et=Math.hypot(se.z,se.y*.4),st=Math.min(Ce.h*se.zoom,pn/2*et/se.wide,pn<_n*1.15?Ee/.52/Math.max(.01,se.print):1e5)*(1+.05*K),at=r.reduced?0:1,dt=se.x+r.sx*.42+at*.1*Math.sin(Ze*.13),xt=se.y-r.sy*.1+at*.03*Math.sin(Ze*.21)+K*.55,ct=se.tilt+K*.1,jt=k.eye.value.set(dt,Math.max(.2,xt),se.z),Kt=k.cz.value.set(-dt/se.z*.9,-Math.tan(ct),-1).normalize(),an=k.cx.value.set(-Kt.z,0,Kt.x).normalize();k.cy.value.crossVectors(an,Kt);let qs=Ce.x+Ce.w/2,Ha=Math.tan(ct),kr=xt*se.edge,B=Ce.y-st*(kr-Ha)/(1+kr*Ha);k.mid.value.set(qs*ke,(_n-B)*ke),k.foc.value=st*ke,k.mist.value.set(se.m0,se.m1),k.splay.value=se.splay,k.spire.value=se.spire*(1-.92*N)*(pn<_n*1.15?.35:1),k.girth.value=pn<_n*1.15?.56:1,k.floorY.value=(_n-Ce.y-Ee)*ke,W.foot.value=(_n-Ce.y-Ee-6)*ke,k.many.value=Math.max(se.drops,se.fall),k.lid.value=Math.max(.1,se.tall+se.hill+.06,se.spire*1.62,se.drops*1.95,se.fall*2),k.gentle.value=ve(.24*3.4/Math.max(.1,se.tall/se.size),.24,.6)*(a?1.1:1),W.sharp.value=se.sharp;let J=((r.mx*.5+.5)*pn-qs)/st,re=-((r.my*.5+.5)*_n-B)/st,ne=l().copy(Kt).addScaledVector(an,J).addScaledVector(k.cy.value,re),ie=ne.y<-.02?(jt.y-.12)/-ne.y:9,Fe=Math.min(ie,6.2/Math.max(.2,-ne.z));if(Z.set(jt.x+ne.x*Fe,ve(jt.z+ne.z*Fe,-2.2,1.35)),Ve&&(De.x>8&&De.copy(Z),De.lerp(Z,ut(9))),H+=((Ve?1:0)-H)*ut(Ve?5:1.6),De.x<8){let tt=Math.min(1.5,Math.hypot(De.x-Je.x,De.y-Je.y)/Math.max(pe,.008));Ve&&tt>.15&&!r.reduced&&oe(De.x,De.y,.16,-.0035*tt*Math.min(1,pe*60))}Je.copy(De),U.mag.value.set(De.x,De.y,0,H*(fe===0?.55:.95)),k.mag.value.set(De.x,De.y,H*.45,0),U.press.value=N,$e(Eh[fe]),fe===0&&U.poles.value[0].set(.16*Math.sin(Ze*.23)*at,-.15+.1*Math.sin(Ze*.31)*at,1.75,1),qe(),O.tall.value=se.tall,O.hill.value=se.hill;let Ne=pn<_n*1.15,Le=(tt,Ke=0)=>(Ne?Ke:tt)*pn/2/st*et;k.point.value.set(Le(.6,.46),-.1),U.finger.value.set(Le(.4),Ne?.1:-.12);let Xe=Math.floor(Ze/6);Xe!==Te&&(Te=Xe,se.spire>.5&&!r.reduced&&oe(k.point.value.x,k.point.value.y,.3,.024));let Ge=Ze%4.4,lt=Ge<.86,pt=1.9-2.45*Ge*Ge,We=ve((Ge-.98)/1.35,0,1),St=(Ne?.55:.92)*Math.sin(Math.PI*Math.pow(We,.8)),Vt=ve((Ge-1.35)/1.25,0,1),Pt=Le(.4,.42);if(!lt&&!ce&&(ce=!0,se.fall>.5&&!r.reduced&&oe(Pt,.1,.17,-.12)),lt&&(ce=ue=!1),!ue&&Ge>2.55&&(ue=!0,se.fall>.5&&!r.reduced&&oe(Pt,.1,.12,-.05)),k.drops.value.forEach((tt,Ke)=>{if(se.fall>se.drops){if(Ke&&!r.reduced){let Ot=Ne?.72:1;if(Ke===7)return tt.set(Pt,Vt>0&&Vt<1?St*.2+(Ne?.62:1.05)*Math.sin(Math.PI*(.38+.62*Vt)):-3,.1,.075*Ot*se.fall*de(0,.1,Vt));let ri=(Ke-1)/5;return tt.set(Pt,We>0&&We<1?St*ri:-3,.1,Y(.15,.06,Math.pow(ri,.7))*Ot*se.fall*de(0,.25,St))}let mi=Ke?.001:(Ne?.1:.145)*ve(Ge<.86?1:0,0,1)*se.fall;return tt.set(Pt,Ke?-3:r.reduced?.75:lt?pt:-3,.1,r.reduced&&!Ke?.145:mi)}let Mn=Ze*.2+Ke*2.39996+.4*Math.sin(Ze*.4+Ke),bn=Ke?.46+.14*Ke:.05,si=.78+.5*Math.sin(Ze*(.34+.03*Ke)+Ke*2.1)+(Ke?.14:.1),$i=Ne?.55:1.35,Ut=[.4,.25,.18,.22,.14,.17,.11,.13][Ke]*(Ne?.72:1);tt.set(Le(.34,.3)+Math.cos(Mn)*bn*$i,Y(-.7,Ne?si*.62+.04:si,se.drops),Math.sin(Mn)*bn*.75-.1,Ut*(1-.25*N));let Wt=tt.y-tt.w;se.drops>.8&&Wt<.02&&Wt>-.1&&Math.random()<pe*5&&!r.reduced&&oe(tt.x,tt.z,.12,-.01),H>.01&&(tt.x+=(De.x-tt.x)*H*.22,tt.z+=(De.y-tt.z)*H*.16)}),be*=Math.exp(-2*pe),Ae+=be*pe,Be=Math.min(Be+pe*(Oe<1.4?1.7:1),.07),r.reduced)for(let tt=0;tt<200;tt++)ye(1/40);else{let tt=0;for(;Be>=1/60&&tt++<3;)ye(1/60),Be-=1/60}for(let tt=0;tt<2;tt++)F.hits.value.forEach((Ke,Mn)=>{let bn=tt?0:we.shift();bn?Ke.set(...bn):Ke.set(9,9,1,0)}),F.V.value=h.texture,F.dt.value=Math.min(pe,.02)/2,q(V.waves,b),[h,b]=[b,h];D.one.value=!0,D.S.value=I.texture,D.dir.value.set(1,0),q(V.blur,C),D.one.value=!1,D.S.value=C.texture,D.dir.value.set(0,1),q(V.blur,S),O.S.value=I.texture,O.B.value=S.texture,q(V.raise,R),k.V.value=h.texture,k.t.value=r.reduced?3:Ze,W.grain.value=r.reduced?0:(Ze*60|0)%64;let Nt=()=>{q(V.scene,A),q(V.lens,L),q(V.clean,null)};if(Nt(),!yn)return;let Qt=s.getContext(),ze=()=>Qt.readPixels(0,0,1,1,Qt.RGBA,Qt.UNSIGNED_BYTE,Se);ze(),j=1e3;for(let tt=0;tt<2;tt++){let Ke=performance.now();Nt(),ze(),j=Math.min(j,performance.now()-Ke)}r.sure=j>.2&&j<(a?3:6),j>.2&&j<7?r.fit(a?j<3.5?1.25:1:1.33):j>11&&r.fit(ve(Math.sqrt(10/j),.4,1)),r.reduced||(It(1),N=1),X=!0},state:()=>({shot:fe,beat:+(r.clock%4.4).toFixed(2),go:+Math.min(1,Oe).toFixed(2),ready:X,cost:+j.toFixed(1),power:+H.toFixed(2),calm:+N.toFixed(2),night:+Pe.n.toFixed(2),metal:+Pe.m.toFixed(2),words:+le.toFixed(2)}),dispose(){z=!0;for(let pe of[I,y,C,S,R,h,b,A,L,P,T.geometry,...Object.values(V)])pe.dispose()}}});var Ah={liquid:"Black",mercury:"Mercury",night:"Night"};function Zf(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((Y,de)=>`<section class="scene" aria-label="${Y.name}" style="--em:${Y.em};--phone:${Y.em2||Y.em}"><h${de?2:1} class="huge">${Y.id?`<a href="#${Y.id}">${Y.name}</a>`:Y.name}</h${de?2:1}><div class="foot"><p>${Y.text}</p><div class="acts">${Y.acts.map(([ge,Me])=>`<a class="more" href="${Me}">${ge}</a>`).join("")}</div></div></section>`).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(Ah).map(Y=>`<button data-mat="${Y}" aria-label="${Ah[Y]}" title="${Ah[Y]}"></button>`).join("")}</div>`);let d=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],p=n.querySelector(".down"),M=i.length-1,I=-1,y=null,h=!0,b=!1,C=1,S=1,R=0;function A(Y){C=n.clientWidth,S=n.clientHeight;let de=d[Math.max(0,I)].querySelector(".huge"),ge=de.offsetTop+de.offsetHeight*.93;y?.frame(0,ge,C,Math.max(120,S-ge),Y),y?.view.room(Math.max(90,d[Math.max(0,I)].querySelector(".foot").offsetTop-14-ge))}let L=0,_=(Y=0)=>{clearTimeout(L),y?.view.words(null),L=setTimeout(()=>y?.view.words(d[I].querySelector(".huge")),Y)};function v(Y){s=Y;for(let de of u)de.setAttribute("aria-pressed",de.dataset.mat===Y);o(Y),y?.view.tone(Y)}function T(){if(y)return;let Y=n.querySelector("canvas"),de=Math.max(0,I),ge=new Image;ge.onload=()=>{y||de!==Math.max(0,I)||(Y.style.backgroundImage=`url("${ge.src}")`,Y.classList.add("ready"),n.classList.add("still"))},ge.src=new URL(`still/${c()?"p":"w"}${de}.webp`,import.meta.url).href}function w(){let Y=n.querySelector("canvas"),de=Y.cloneNode();de.classList.remove("ready"),y?.dispose(),Y.replaceWith(de);try{y=Yf(de,{reduced:e,look:s,start:Math.max(0,I)})}catch(Me){console.warn("No 3D graphics here, so the page is words only.",Me.message),y=null}if(n.classList.toggle("flat",!y),f.classList.toggle("flat",!y),!y)return s!=="liquid"&&v("liquid"),T();y.show(Math.max(0,I)),A(!0),y.visible(m),y.start(),_(300);let ge=()=>{y&&(y.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>de.classList.add("ready"))):setTimeout(ge,40))};ge()}function x(Y,de){if(Y=Math.max(0,Math.min(M,Y)),Y===I)return!1;let ge=Y<I;return I=Y,n.dataset.at=Y,n.classList.toggle("back",ge),n.classList.toggle("quick",!!de),d.forEach((Me,Ie)=>{Me.classList.toggle("on",Ie===Y),Me.classList.toggle("past",Ie<Y),Me.inert=Ie!==Y}),p.classList.toggle("on",!Y),p.tabIndex=Y?-1:0,y?y.show(Y):b&&T(),A(),_(de?60:900),a(Y),!0}let E=Y=>x(I+Y),m=!0,g=0,P=0,D=0,U=0,F=Y=>{if(!h||Y.ctrlKey)return;Y.preventDefault();let de=performance.now(),ge=Y.deltaMode===1?Y.deltaY*32:Y.deltaMode===2?Y.deltaY*S:Y.deltaY,Me=Math.abs(ge),Ie=de-P>140,se=Me>U*1.35+3,Qe=Me>=60&&Math.abs(Me-U)<.5;if(P=de,U=Me,de-D<620){g=0;return}if(Ie&&(g=0),!Ie&&!se&&!Qe&&!g||(g+=ge,Math.abs(g)<28))return;let Oe=Math.sign(g);g=0,E(Oe)&&(D=de)},O=Y=>y?.mouse(Y.clientX/C*2-1,Y.clientY/S*2-1,m),k=null,W=0,G=0,V=!1,q=()=>{clearTimeout(G),W=performance.now(),y?.drop(!0)},Q=Y=>{if(!W)return;let de=Y-(performance.now()-W);W=0,G=setTimeout(()=>{y?.drop(!1),y?.view.splash(0,0,.34,.035)},Math.max(0,de))},z=Y=>{V=!1;let de=!!Y.target.closest("a,button,p");!h||!Y.isPrimary||Y.pointerType==="mouse"&&(Y.button||de)||(k={id:Y.pointerId,link:de,x:Y.clientX,y:Y.clientY,done:!1,far:0},Y.pointerType==="mouse"?q():de||O(Y))},X=Y=>{if(O(Y),!k||Y.pointerId!==k.id||Y.pointerType==="mouse")return;let de=Y.clientX-k.x,ge=Y.clientY-k.y;k.far=Math.max(k.far,Math.hypot(de,ge)),!k.done&&Math.abs(ge)>36&&Math.abs(ge)>Math.abs(de)*1.1&&(k.done=V=!0,y?.away(),E(ge<0?1:-1))},j=Y=>{if(Q(500),Y.pointerType!=="mouse"&&y?.away(),!k)return;let de=k;k=null,Y.type==="pointerup"&&Y.pointerType!=="mouse"&&de.far<9&&!de.link&&(q(),Q(700))},fe=()=>y?.away(),ae=Y=>{if(!h||Y.ctrlKey||Y.metaKey||Y.altKey)return;let de=Y.target.closest?.("a,button");if(Y.key===" "&&de)return;let ge={ArrowDown:1,ArrowRight:1,PageDown:1," ":Y.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[Y.key];ge?(Y.preventDefault(),E(ge)):Y.key==="Home"?x(0):Y.key==="End"&&x(M)};n.addEventListener("wheel",F,{passive:!1}),n.addEventListener("pointerdown",z),n.addEventListener("pointermove",X),n.addEventListener("pointerup",j),n.addEventListener("pointercancel",j),n.addEventListener("pointerleave",fe),n.addEventListener("click",Y=>{V&&(V=!1,Y.preventDefault())},!0),addEventListener("keydown",ae),addEventListener("blur",()=>Q(0)),p.addEventListener("click",()=>E(1)),p.textContent=t?"Swipe up":"Scroll";for(let Y of u)Y.addEventListener("click",()=>v(Y.dataset.mat));let me=0;new ResizeObserver(()=>{A(!0),n.clientWidth!==me&&(me=n.clientWidth,_(120))}).observe(n),document.fonts?.ready.then(()=>{A(!0),_(60)});let Se=!1,ve=()=>{!Se||document.hidden||R>5||(Se=!1,R++,w())};return n.addEventListener("webglcontextlost",()=>{Se=!0,setTimeout(ve,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(ve,250)),x(r,!0),v(s),b=!0,w(),t||addEventListener("pointermove",Y=>{h||O(Y)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:x,step:E,pour:v,get at(){return I},get look(){return s},set on(Y){h=Y,n.inert=!Y,Y||y?.away()},get on(){return h},place:A,drain(Y){y?.drain(Y)},see(Y){Y!==m&&(m=Y,y?.visible(Y),Y||y?.away())},peek:()=>({at:I,on:h,look:s,shown:m,...y?y.state:{flat:!0}})}}var zi=[{id:"nearest-valley",title:"The Nearest Valley",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var Jf="krishsharma2308@gmail.com",Fs=[{id:"",name:"Krish Sharma",em:5.18,em2:2.99,text:'I work on AI for invoices, orders and billable hours, at <a href="#constant">Constant Machines</a> and <a href="#pointone">PointOne</a>.',acts:[]},{id:"constant",name:"Constant Machines",em:7.9,em2:4.12,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work","#constant"]]},{id:"pointone",name:"PointOne",em:4.12,text:"Where I work now. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work","#pointone"]]},{id:"lab",name:"Lab",em:1.67,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab","#lab"]]},{id:"essays",name:"Essays",em:3.13,text:"Three short essays on progress, luck and proof.",acts:[["Read them","#essays"]]},{id:"about",name:"About",em:2.71,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More","#about"],["Email me",`mailto:${Jf}`]]}],Kf={constant:{name:"Constant Machines",text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com","https://constantmachines.com/"]},pointone:{name:"PointOne",text:"Where I work now. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com","https://pointone.com/"]}},jf=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","AI time platform for law firms","Now"],["Morgan Stanley","Technology analyst intern, on portfolio optimization models for wealth management","2025"],["Fung Group, Georgia Tech","Machine learning intern, on graph networks that predict crystal structures","2024"]],Rh=[["Studied",[["Computer science at Georgia Tech, with a minor in FinTech"]]],["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Fl={mail:Jf,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"],["R\xE9sum\xE9","https://krish-shar.github.io/Krish_Sharma_Resume.pdf"]]};var yt="#0b0c0d",Lt="#0b0c0d",Vi="#6a6e72";var he=(n,e=0,t=1)=>n<e?e:n>t?t:n,rt=(n,e,t)=>n+(e-n)*t,nn=(n,e,t)=>(t=he((t-n)/(e-n)),t*t*(3-2*t)),At=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},vn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),yv=n=>Math.pow(he(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Qf=(n,e,t,i,s,r,a)=>1-nn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Rr=n=>n,ed=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),Ch=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),_v={black:[[.005,.005,.006],1.9,[1,1,1],0,Rr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Rr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Rr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Rr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Rr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,ed,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,ed,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,Ch,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,Ch,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,Ch,1,0]},Hi={},td=[.75,.5,.36];function Mv(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Hi[i])return Hi[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,M,I]=_v[n];for(let y=0;y<t;y++)for(let h=0;h<t;h++){let b=(h+.5)/t*2-1,C=1-(y+.5)/t*2,S=Math.hypot(b,C),R=he((1-S)*t/2);if(!R)continue;let A=u(Math.min(S,1))/(S||1),L=b*A,_=C*A,v=Math.sqrt(Math.max(0,1-L*L-_*_)),T=u===Rr?0:.16,w=2*v*L+b*T,x=2*v*_+C*T,E=2*v*v-1,m=Math.max(E,.02),g=w/m,P=x/m,D=.055+.945*Math.pow(1-v,5),U=nn(-.35,.35,E),F=.05+.1*nn(.88,1,S),O=.05+.16*Math.pow(1-he(E),2.6)+1.3*Math.pow(he(1-Math.hypot((g+.35)*.62,(P-1.02)*1.05)),1.6)+7.6*Qf(g,P,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*Qf(g,P,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(O=rt(F,O,U),d){let V=-.55*L+.75*_;O=rt(.1,.8,nn(-.62,.5,V))+.34*nn(.8,.98,S)*nn(.25,-.7,V),O+=2.6*nn(.3,0,Math.hypot(L+.34,(_-.42)*1.25)),O*=rt(1,.55,nn(.92,1,S)*nn(-.2,.6,V))}let k=(-.5*L+.6*_+.9*v)/1.19,W=(y*t+h)*4,G=M?1-.045*M*(.5+.5*Math.sin(C*34+Math.sin(b*3+C*2)*2.2))*nn(1,.5,S):1;for(let V=0;V<3;V++)o[W+V]=yv(c[V]*G*(I?.55+1.5*v*v:M?.16+.98*he((k+td[V]*M)/(1+td[V]*M)):.42+.66*Math.max(0,k))+O*(d?.92:D*l)*f[V]);o[W+3]=R*255}return r.putImageData(a,0,0),Hi[i]=s}function bv(){if(Hi.shade)return Hi.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Hi.shade=n}function Dt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(bv(),t+o*.75-a,i+o-a,a*2,a*2),$t(n,e,t,i,s)}var $t=(n,e,t,i,s)=>n.drawImage(Mv(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function nd(n,e,t,i){if(!Hi.spill){let r=document.createElement("canvas"),a=At(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Hi.spill=r}n.drawImage(Hi.spill,e-i,t-i,i*2,i*2)}function cs(n,e,t,i,s,r,a=yt){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function di(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Zt=(n,e,t,i,s,r=Vi,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Nl="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",Ul=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var wv=Uint16Array.from({length:257},(n,e)=>Zn.toHalfFloat(e/256)),Sv=Uint16Array.from({length:1024},(n,e)=>Zn.toHalfFloat(e/1024/256)),Cr=null,kl=0;function id(){if(Cr||kl>4)return Cr;kl++;try{let n=document.createElement("canvas"),e=new ls({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new je},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new bt(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Ar} ${Nl} ${Ul}
      float body(float w){ float s=clamp((w-lo)/(hi-lo),0.,1.); return pow(s,.6); }
      // Around the magnet the rim breaks into spikes that point away from it
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; float w=v.x+v.y; if(m.w<.01) return w; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return w*(1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42)); }
      float high(vec2 p){ float w=field(p,.45), l=body(w); return deep*1.3*l; }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        if(a>0.){ float e=max(1.4,cell*.16), h=high(p); vec3 n=normalize(vec3(h-high(p+vec2(e,0.)),high(p+vec2(0.,e))-h,e)); vec3 r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); c=vec3(.005)+room(r,.8)*f*1.9; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new qt,r=new mt(new Xt(2,2),i);r.frustumCulled=!1,s.add(r),Cr={canvas:n,r:e,u:t,scene:s,cam:new bi,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),Cr=null})}catch{kl=9,Cr=null}return Cr}function jn(n,e){let t=new Uint16Array(n*e*2),i=new Jn(t,n,e,wi,Tt);i.minFilter=i.magFilter=Mt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:M=.6,unit:I=14,magnet:y=null,far:h=10,t:b=0}={}){let C=id(),S=Math.round(l*d),R=Math.round(f*d);if(!S||!R)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let L=r.getContext("2d"),_=L.createImageData(n,e);for(let v=0;v<s.length;v++)_.data[v*4+3]=255*Math.max(0,Math.min(1,(s[v]-p)/(M-p)*2));L.putImageData(_,0,0),a.drawImage(r,o,c,l,f);return}for(let L=0;L<s.length;L++){let _=s[L]<=0?0:s[L]>=1?255.999:s[L]*256,v=_|0;t[L*2]=wv[v],t[L*2+1]=Sv[(_-v)*1024|0]}i.needsUpdate=!0,(S>C.w||R>C.h)&&(C.w=Math.max(C.w,S),C.h=Math.max(C.h,R),C.r.setSize(C.w,C.h,!1));let A=C.u;A.T.value=i,A.size.value.set(S,R),A.deep.value=u*d,A.lo.value=p,A.hi.value=M,A.unit.value=I,A.far.value=h*d,A.t.value=b,A.cell.value=S/n,y?A.m.value.set((y[0]-o)*d,(y[1]-c)*d,y[2]*d,y[3]):A.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,S,R),C.r.setScissor(0,0,S,R),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(kl=0),a.drawImage(C.canvas,0,C.h-R,S,R,o,c,l,f)},dispose(){i.dispose()}}}function Ti(n,e){let t=id();return t?((n>t.w||e>t.h)&&(t.w=Math.max(t.w,n),t.h=Math.max(t.h,e),t.r.setSize(t.w,t.h,!1)),t):null}function Ai(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i,s),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Ns=13;function sd(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,M=0,I=0,y=0,h=0,b=[],C=[0,0],S=n.preview?4:2,R=0,A=0,L=!1;function _(){let x=e>=t*.92,[E,m]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(M,4)];[s,r]=x?[E,m]:[m,E];let g=At(S+M*31),P=new Set,D=new Set([0]),U=[0],F={0:-1},O=(k,W)=>W*s+k;for(;U.length;){let k=U[U.length-1],W=k%s,G=k/s|0,V=[[1,0],[-1,0],[0,1],[0,-1]].map(([X,j])=>[W+X,G+j]).filter(([X,j])=>X>=0&&j>=0&&X<s&&j<r&&!D.has(O(X,j)));if(!V.length){U.pop();continue}let[q,Q]=V[g()*V.length|0],z=O(q,Q);D.add(z),F[z]=k,P.add(Math.min(k,z)+":"+Math.max(k,z)),U.push(z)}b=[];for(let k=s*r-1;k>=0;k=F[k])b.unshift([k%s+.5,(k/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let k=0;k<r;k++)for(let W=0;W<s;W++)W<s-1&&!P.has(O(W,k)+":"+O(W+1,k))&&l.push([W+1,k,W+1,k+1]),k<r-1&&!P.has(O(W,k)+":"+O(W,k+1))&&l.push([W,k+1,W+1,k+1]);u=Array.from({length:21},(k,W)=>{let G=W*2.4,V=.075*Math.sqrt(W);return{x:.5+Math.cos(G)*V,y:.5+Math.sin(G)*V,vx:0,vy:0}}),d?.dispose(),d=jn(s*Ns,r*Ns),p=null,h=0,R=0,A=0,v()}function v(){let x=n.preview,E=x?0:t>e?130:66,m=x?0:56;a=Math.min((e-(x?0:24)*2)/(s+(x?.55:.2)),(t-E-m)/(r+(x?.55:.2)),190),o=(e-a*s)/2,c=E+(t-E-m-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let P=f.getContext("2d");P.setTransform(i*a,0,0,i*a,o*i,c*i),P.lineCap="round",P.lineWidth=.13;for(let[D,U,F,O]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){P.shadowColor=D,P.shadowBlur=U*a*i,P.shadowOffsetX=F*a*i,P.shadowOffsetY=O*a*i,P.strokeStyle="#fdfdfc",P.beginPath();for(let[k,W,G,V]of l)P.moveTo(k,W),P.lineTo(G,V);P.stroke()}}function T(x){let m=x/3;for(let g=0;g<3;g++){for(let P of u){let D=0,U=0;if(p){let F=p[0]-P.x,O=p[1]-P.y,k=Math.hypot(F,O)||1e-6,W=15/(1+(k/.75)**2)*Math.min(1,k/.16);D=F/k*W,U=O/k*W}for(let F of u){if(P===F)continue;let O=F.x-P.x,k=F.y-P.y,W=Math.hypot(O,k)||1e-6;if(W<.42){let G=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;D+=O/W*G,U+=k/W*G}}P.vx=(P.vx+D*m)*Math.exp(-6.5*m),P.vy=(P.vy+U*m)*Math.exp(-6.5*m)}for(let P of u){P.x+=P.vx*m,P.y+=P.vy*m;for(let[D,U,F,O]of l){let k=F-D,W=O-U,G=he(((P.x-D)*k+(P.y-U)*W)/(k*k+W*W)),V=P.x-D-k*G,q=P.y-U-W*G,Q=Math.hypot(V,q)||1e-6,z=.165;if(Q<z){P.x+=V/Q*(z-Q),P.y+=q/Q*(z-Q);let X=(P.vx*V+P.vy*q)/Q;X<0&&(P.vx-=X*V/Q,P.vy-=X*q/Q)}}P.x=he(P.x,.16,s-.16),P.y=he(P.y,.16,r-.16)}}}let w=()=>{let x=0,E=0;for(let m of u)x+=m.x,E+=m.y;return[x/u.length,E/u.length]};return{size(x,E,m){let g=!l.length||x>=E*.92!=e>=t*.92;e=x,t=E,i=m,g?_():v()},step(x){if(y+=x,n.preview){let[E,m]=w();A<b.length-1&&Math.hypot(b[A][0]-E,b[A][1]-m)<.36&&A++;let g=b[A];p||=[E,m];let P=Math.hypot(g[0]-p[0],g[1]-p[1])||1;p[0]+=(g[0]-p[0])/P*Math.min(P,x*1.25),p[1]+=(g[1]-p[1])/P*Math.min(P,x*1.25)}else(C[0]||C[1])&&(p||=w(),p[0]=he(p[0]+C[0]*x*2.6,0,s),p[1]=he(p[1]+C[1]*x*2.6,0,r),L=!0);R+=((p?1:0)-R)*(1-Math.exp(-7*x)),h?(h+=x,p=[s-.5,r-.5],n.preview&&h>1.8&&(M=(M+1)%5,_())):L&&(I+=x),T(x),!h&&u.filter(E=>Math.hypot(E.x-s+.5,E.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(L=!1,n.tell?.(`${I.toFixed(1)} seconds. Tap for ${M<4?"a bigger maze":"another maze"}`,1e5)))},draw(x){let E=o+(s-.5)*a,m=c+(r-.5)*a;x.strokeStyle=Lt,x.lineWidth=a*.045,x.beginPath(),x.arc(E,m,a*(.3+.012*Math.sin(y*3)),0,7),x.stroke();let g=d.v,P=d.nx,D=d.ny;g.fill(0);let U=.105,F=Math.ceil(U*3*Ns);for(let k of u){let W=k.x*Ns-.5,G=k.y*Ns-.5,V=Math.round(W),q=Math.round(G);for(let Q=Math.max(0,q-F);Q<=Math.min(D-1,q+F);Q++)for(let z=Math.max(0,V-F);z<=Math.min(P-1,V+F);z++){let X=((z-W)**2+(Q-G)**2)/(Ns*Ns);g[Q*P+z]+=Math.exp(-X/(U*U))}}for(let k=0;k<g.length;k++)g[k]&&(g[k]=g[k]/(g[k]+1.7));let O=p&&[o+p[0]*a,c+p[1]*a,a*.36,R];d.paint(x,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:O,far:a*.1,t:y*.5}),x.drawImage(f,0,0,e,t),O&&!h&&!n.preview&&(x.strokeStyle="rgba(11,12,13,.45)",x.lineWidth=1.2,x.beginPath(),x.arc(O[0],O[1],15,0,7),x.stroke())},down(x,E){if(h){h>.5&&(M++,M>4&&(S+=7),I=0,_(),n.tell?.("",0));return}L=!0,p=[(x-o)/a,(E-c)/a]},move(x,E){h||(p=[(x-o)/a,(E-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(L=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(x,E){let m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[x];m&&(C[m[0]]=E?m[1]:0),E&&h&&(x==="Enter"||x===" ")&&this.down(0,0)},read:()=>[I.toFixed(1),"seconds"],restart(){I=0,L=!1,_()},dispose(){d?.dispose()},peek:()=>({level:M,won:h,t:I,at:w().map(x=>+x.toFixed(2)),C:s,R:r,route:b}),lead(x,E){p=[x,E],L=!0}}}var Ir=1/90,Ih=8.6;function rd(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],M=null,I=null,y=0,h=0,b=null,C=0,S=0,R=[0,5];function A(m,g,P){let D=f[0],U=f[1],F=P?[[D,U]]:null;for(let O=0;O<640;O++){[D,U,m,g]=L(D,U,m,g),P&&O%3===0&&F.push([D,U]);let k=_(D,U);if(k)return P&&F.push([D,U]),{hit:k===1,t:O*Ir,path:F}}return{hit:!1,t:9,path:F}}function L(m,g,P,D){let U=0,F=0;for(let O of l){let k=O.x-m,W=O.y-g,G=k*k+W*W,V=O.m/(G*Math.sqrt(G));U+=k*V,F+=W*V}return P+=U*Ir,D+=F*Ir,[m+P*Ir,g+D*Ir,P,D]}function _(m,g){if((m-d[0])**2+(g-d[1])**2<.2)return 1;for(let P of l)if((m-P.x)**2+(g-P.y)**2<(P.r+.08)**2)return 2;return m<-5||g<-5||m>s+5||g>r+5?3:0}function v(){let m=s>=r,g=Math.min(4,1+(o+1>>1));for(let P=0;P<60;P++){let D=At(c++),U=n.preview?.5:.24+D()*.5,F=.22+D()*.5;f=m?[s*.13,r*U]:[s*U,r*.8],d=m?[s*.87,r*F]:[s*F,r*.24],l=[];for(let k=0;k<g*12&&l.length<g;k++){let W=l.length?.22+D()*.6:.42+D()*.16,G=l.length?(D()-.5)*6:(D()-.5)*.7,V=d[0]-f[0],q=d[1]-f[1],Q=Math.hypot(V,q),z=.55+D()*.62,X=f[0]+V*W-q/Q*G,j=f[1]+q*W+V/Q*G;X<z+.4||j<z+.9||X>s-z-.4||j>r-z-.9||l.some(fe=>Math.hypot(fe.x-X,fe.y-j)<fe.r+z+.7)||Math.hypot(X-f[0],j-f[1])<z+1.1||Math.hypot(X-d[0],j-d[1])<z+.9||l.push({x:X,y:j,r:z,m:z*z*17})}if(l.length<g)continue;let O=0;u=null;for(let k=4.4;k<Ih;k+=.95)for(let W=0;W<90;W++){let G=W/90*6.2831853,V=A(Math.cos(G)*k,Math.sin(G)*k);V.hit&&(O++,(!u||V.t>u.t)&&(u={t:V.t,q:G,s:k}))}if(O>2&&O<30&&u.t>1.4)break}u||={q:0,s:6},R=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],M=null,h=0,C=n.preview?.7:0,b=null,n.preview&&T()}function T(){let m=document.createElement("canvas");m.width=e*a,m.height=t*a;let g=m.getContext("2d");g.scale(a*i,a*i);let P=[];for(let D=0;D<150;D++){let U=u.q+D/150*6.2831853,F=A(Math.cos(U)*u.s,Math.sin(U)*u.s,!0);F.hit?P.push(F.path):di(g,F.path,"rgba(11,12,13,.15)",.9/i)}for(let D of P)di(g,D,Lt,1.4/i);b=m}function w(m,g){M={x:f[0],y:f[1],vx:m,vy:g,path:[[...f]],n:0},y++}let x=()=>{o++,y=0,v(),n.tell?.("Drag back and let go",3500)},E=()=>{let m=I[0]-I[2],g=I[1]-I[3],P=Math.hypot(m,g)||1e-6,D=Math.min(Ih,P*3.1);return[m/P*D,g/P*D,P]};return{size(m,g,P){let D=!l.length||Math.abs(m/g-e/t)>.02;e=m,t=g,a=P,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,D?v():b&&T()},step(m){if(S+=m,h){h+=m,n.preview&&h>2.2&&(o=(o+1)%6,v());return}if(n.preview&&!M&&(C-=m)<0&&w(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!M)for(let g=0;g<Math.round(m/Ir*1.15)+1;g++){[M.x,M.y,M.vx,M.vy]=L(M.x,M.y,M.vx,M.vy),M.n++%3===0&&M.path.push([M.x,M.y]);let P=_(M.x,M.y);if(P||M.n>1500){M.path.push([M.x,M.y]),p.push(M.path),p.length>14&&p.shift(),P===1?(h=.001,n.preview||(T(),n.tell?.(`${y===1?"First shot":y+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),M=null;break}}},draw(m){b&&(m.globalAlpha=n.preview?1:he(h*1.6),m.drawImage(b,0,0,e,t),m.globalAlpha=1),m.save(),m.scale(i,i);let g=1.2/i;p.forEach((D,U)=>di(m,D,h&&U===p.length-1?Lt:`rgba(11,12,13,${n.preview?0:.1+.22*(U+1)/p.length})`,h&&U===p.length-1?2.2/i:g)),M&&di(m,M.path,yt,1.6/i);for(let D of l)Dt(m,"black",D.x,D.y,D.r);let P=.4+.05*Math.sin(S*3);if(m.strokeStyle=Lt,m.lineWidth=g,m.beginPath(),m.arc(d[0],d[1],P,0,7),m.stroke(),Dt(m,"steel",d[0],d[1],.2),I){let[D,U,F]=E(),O=f[0],k=f[1],W=D,G=U;m.fillStyle=yt;for(let q=0;q<80;q++)[O,k,W,G]=L(O,k,W,G),q%6===5&&(m.globalAlpha=1-q/90,m.beginPath(),m.arc(O,k,.045,0,7),m.fill());m.globalAlpha=1;let V=Math.min(1,2.8/F);di(m,[f,[f[0]-(I[0]-I[2])*V,f[1]-(I[1]-I[3])*V]],yt,1.4/i),Dt(m,"steel",f[0]-(I[0]-I[2])*V,f[1]-(I[1]-I[3])*V,.17)}else M||Dt(m,"steel",f[0],f[1],.17);m.strokeStyle="rgba(11,12,13,.35)",m.lineWidth=g,m.beginPath(),m.arc(f[0],f[1],.32,0,7),m.stroke(),M&&$t(m,"steel",M.x,M.y,.17),m.restore()},down(m,g){if(h)return x();M||(I=[m/i,g/i,m/i,g/i])},move(m,g){I&&(I[2]=m/i,I[3]=g/i)},up(){if(!I)return;let[m,g,P]=E();I=null,P>.3&&w(m,g)},key(m,g){if(g){if(h){(m==="Enter"||m===" ")&&x();return}if(!M){if(m==="Enter"||m===" ")return I=null,w(Math.cos(R[0])*R[1],Math.sin(R[0])*R[1]);if(m==="ArrowLeft"&&(R[0]-=.05),m==="ArrowRight"&&(R[0]+=.05),m==="ArrowUp"&&(R[1]=Math.min(Ih,R[1]+.2)),m==="ArrowDown"&&(R[1]=Math.max(2,R[1]-.2)),m.startsWith("Arrow")){let P=R[1]/3.1;I=[Math.cos(R[0])*P,Math.sin(R[0])*P,0,0]}}}},read:()=>[y,y===1?"shot":"shots"],restart(){o=0,y=0,c=3+Math.floor(S*7),v()},peek:()=>({level:o,shots:y,won:h,best:u,planets:l.length}),win(){w(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var ei=7,ti=6,Qn=(n,e)=>n*ti+e;function ad(n,e,t){let i=n[Qn(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=ei||d>=ti||n[Qn(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function Ev(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(ei),a=0,o=d=>{d.kids=[];for(let u=0;u<ei;u++)r[u]<ti&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let y=0;y<ei;y++){let h=0;for(;h<ti&&s[Qn(y,h)];)h++;r[y]=h}let d=i,u=e,p=0,M=[i];for(;d.kids||o(d),!!d.kids.length;){let y=null,h=-1e9,b=Math.log(d.n+1);for(let C of d.kids){let S=C.n?C.w/C.n+1.15*Math.sqrt(b/C.n):1e3+t();S>h&&(h=S,y=C)}if(s[Qn(y.c,r[y.c])]=u,r[y.c]++,M.push(y),y.over||y.n===0&&ad(s,y.c,r[y.c]-1)){y.over=1,p=u;break}if(u=-u,y.n===0){p=l(u);break}d=y}let I=e;for(let y=0;y<M.length;y++){let h=M[y];h.n++,y&&(h.w+=p===I?1:p?0:.5,I=-I)}a++}function l(d){for(;;){let u=0;for(let y=0;y<ei;y++)r[y]<ti&&u++;if(!u)return 0;let p=t()*u|0,M=0;for(;!(r[M]<ti&&p--===0);M++);s[Qn(M,r[M])]=d;let I=r[M]++;if(f(M,I,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[Qn(d,u-1)]===p&&s[Qn(d,u-2)]===p&&s[Qn(d,u-3)]===p)return!0;for(let M=-1;M<2;M++){let I=1;for(let y=d+1,h=u+M;y<ei&&h>=0&&h<ti&&s[Qn(y,h)]===p;y++,h+=M)I++;for(let y=d-1,h=u-M;y>=0&&h>=0&&h<ti&&s[Qn(y,h)]===p;y--,h-=M)I++;if(I>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(ei);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function od(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,M=new Float32Array(ei),I=new Float32Array(ei),y=.5,h=0,b=0,C=0,S=0,R=!1,A=At(n.preview?21:Date.now()&65535),L=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,I.fill(0),y=.5,C=0,h=n.preview?.5:0};L();let _=T=>{let w=0;for(;w<ti&&o[Qn(T,w)];)w++;return w<ti?w:-1};function v(T,w){let x=_(T);if(x<0)return!1;o[Qn(T,x)]=w,c.push({c:T,r:x,who:w,y:-1.1,v:0});let E=ad(o,T,x);return E?u={who:w,L:E,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-w,h=0,u&&!n.preview&&(u.who===1&&(S=Math.min(S+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,w){t=T,i=w;let x=n.preview;s=Math.min(t/(x?8.6:8.2),i/(x?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=x?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){b+=T;for(let g of c){let P=ti-1-g.r;(g.y<P||g.v)&&(g.v+=46*T,g.y+=g.v*T,g.y>P&&(g.y=P,g.v=g.v>5?-g.v*.28:0))}for(let g=0;g<ei;g++)M[g]+=(I[g]-M[g])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&L();return}if(!(n.preview||l===-1))return;h+=T,f||=Ev(o,l,A);let x=n.preview?900:e[S],E=performance.now();for(;f.count<x*he(h/.9)&&performance.now()-E<(n.preview?1.5:9);)f.run(25);I.set(f.share()),C=f.count;let m=f.move;if(m&&l===-1&&(y=m.w/m.n),h>(n.preview?1.15:1.05)&&f.count>=x){let g=m.c;f=null,v(g,l)}},draw(T){let w=g=>a-(ti-1-g)*s,x=g=>r+g*s,E=s*.43;T.lineCap="round";for(let g=0;g<ei;g++){let P=!n.preview&&!u&&l===1&&g===p;T.strokeStyle=P?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(x(g),w(0)-s*.62),T.lineTo(x(g),a+s*.62),T.stroke()}T.strokeStyle=yt,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&_(p)>=0&&(T.globalAlpha=.38,$t(T,"steel",x(p),w(0)-s*1.02,E),T.globalAlpha=1);for(let g of c)u?.who&&u.t>.45&&!u.L.some(([P,D])=>P===g.c&&D===g.r)&&(T.globalAlpha=.22),Dt(T,g.who===1?"steel":"black",x(g.c),w(g.y),E),T.globalAlpha=1;let m=a+s*.62+s*.16;for(let g=0;g<ei;g++){let P=M[g];T.fillStyle=P>.02&&P===Math.max(...M)?yt:"rgba(11,12,13,.28)",T.fillRect(x(g)-s*.2,m,s*.4,Math.max(1,P*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(R=!u,u){u.t>.5&&(L(),n.tell?.("",0));return}p=he(Math.round((T-r)/s),0,6)},move(T){p=he(Math.round((T-r)/s),0,6)},up(){R&&!u&&l===1&&v(p,1),R=!1},key(T,w){w&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?L():l===1&&v(p,1)))},read:()=>[`${Math.round(y*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:L,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:S})}}var zl=9.8,ya=.62,_a=.62,ld=.6,Ol=.6;function Tv(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(ld+Ol)*ya,l=Ol*_a*a,f=ya*a,d=_a,u=-Ol*_a*r*r*o+(ld+Ol)*(zl*Math.sin(t)-e*Math.cos(t)),p=ya*i*i*o+zl*Math.sin(s)-e*Math.cos(s),M=c*d-l*f;return[(u*d-l*p)/M,(c*p-f*u)/M]}var cd=(n,e)=>{let[t,i]=Tv(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Bl=(n,e,t)=>{let i=cd(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=cd(s,e);return n.map((a,o)=>a+r[o]*t)},Ph=null;function Av(){if(Ph)return Ph;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let M=Bl(u,0,n),I=Bl(p,0,n);for(let y=0;y<6;y++)i[y][d]=(M[y]-I[y])/2/t}let a=Bl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((M,I)=>p.reduce((y,h,b)=>y+h*u[b][I],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,M)=>u===M?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((b,C,S)=>b+C*a[S],0)),p=r+a.reduce((h,b,C)=>h+b*u[C],0),M=o(l,i),I=e.map((h,b)=>a.reduce((C,S,R)=>C+S*M[R][b],0));f=I.map(h=>h/p);let y=o(c,M).map((h,b)=>h.map((C,S)=>C-I[b]*f[S]+(b===S?s[b]:0)));l=y.map((h,b)=>h.map((C,S)=>(C+y[S][b])/2))}return Ph=f}function hd(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,M=0,I=0,y=Av(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(b,C){e=b,t=C},lanes(){let b=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:b?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(b){if(M+=b,d&&(d+=b),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*b));return}d||(a+=b),p-=b,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*b),I&&(l=he(l+I*b*2.6,-1.12,1.12));let C=Math.max(1,Math.round(b*240)),S=b/C,R=.26+.44*nn(0,30,a);for(let A=0;A<C;A++){let L=0;for(let _=0;_<6;_++)L-=y[_]*r[_];if(r=Bl(r,he(L,-60,60),S),s.down)s.v*=1-5*S,s.p+=zl*Math.sin(s.a)/s.L*S,Math.abs(s.a)<1.52&&(s.a+=s.p*S);else{let _=he((l-s.x)*190-s.v*25,-46,46);s.v+=_*S,s.x+=s.v*S,s.p+=(zl*R*Math.sin(s.a)-_*Math.cos(s.a))/s.L*S-s.p*.12*S,s.a+=s.p*S}}(r.some(A=>!(Math.abs(A)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*nn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(b){let[C,S]=this.lanes(),R=m=>{b.strokeStyle="rgba(11,12,13,.8)",b.lineWidth=1,b.beginPath(),b.moveTo(m.cx-m.half*m.S*1.06,m.y),b.lineTo(m.cx+m.half*m.S*1.06,m.y),b.stroke()},A=(m,g)=>{let P=m.cx+g*m.S,D=m.S*.16;return cs(b,P-D,m.y-m.S*.08,P+D,m.y-m.S*.08,m.S*.15),[P,m.y-m.S*.1]};if(C){R(C);let[m,g]=A(C,s.x),P=s.L*C.S*.86,D=m+Math.sin(s.a)*P,U=Math.min(C.y-C.S*.1,g-Math.cos(s.a)*P);cs(b,m,g,D,U,C.S*.062),$t(b,"steel",D,U,C.S*.135),Zt(b,"You",C.cx,C.y+32,17,yt,"center")}R(S);let[L,_]=A(S,he(r[0],-1.1,1.1)),v=S.S*(n.preview?1:.98),T=L+Math.sin(r[2])*ya*v,w=_-Math.cos(r[2])*ya*v,x=T+Math.sin(r[4])*_a*v,E=w-Math.cos(r[4])*_a*v;cs(b,L,_,T,w,S.S*.062),cs(b,T,w,x,E,S.S*.062),$t(b,"steel",T,w,S.S*.075),$t(b,"black",x,E,S.S*.135),n.preview||Zt(b,"The computer",S.cx,S.y+32,17,yt,"center")},down(b){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=b},move(b){let C=this.lanes()[0];C&&f!==null&&(l=he(l+(b-f)/C.S,-1.12,1.12)),f=b},up(){n.touch&&(f=null)},key(b,C){b==="ArrowLeft"&&(I=C?-1:0),b==="ArrowRight"&&(I=C?1:0),C&&I&&(c=!0),C&&(b===" "||b==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(b=>+b.toFixed(3)),a:+s.a.toFixed(3)})}}var Us=[-1.35,-.75,-.35,0,.35,.75,1.35],Rv=Us.length+1,Ma=6,Lh=(Rv+1)*Ma+(Ma+1)*2,pi=5.2,Hl=46;function Vl(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let b=u[h],C=u[(h+1)%u.length];p.push(p[h]+Math.hypot(C[0]-b[0],C[1]-b[1]))}let M=p[u.length],I=[],y=0;for(let h=0;h<s;h++){let b=h/s*M;for(;p[y+1]<b;)y++;let C=(b-p[y])/(p[y+1]-p[y]||1),S=u[y],R=u[(y+1)%u.length];I.push([S[0]+(R[0]-S[0])*C,S[1]+(R[1]-S[1])*C])}return[I,M]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,M)=>{let I=i[(M+s-1)%s],y=i[(M+1)%s];return[(I[0]+p[0]*2+y[0])/4,(I[1]+p[1]*2+y[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((pi+3)/o);for(let u=0;u<s;u++){let p=i[u],M=i[(u+1)%s],I=M[0]-p[0],y=M[1]-p[1],h=I*I+y*y||1,b=Math.round(p[0]/o),C=Math.round(p[1]/o);for(let S=Math.max(0,C-d);S<=Math.min(l-1,C+d);S++)for(let R=Math.max(0,b-d);R<=Math.min(c-1,b+d);R++){let A=R*o-p[0],L=S*o-p[1],_=he((A*I+L*y)/h),v=Math.hypot(A-I*_,L-y*_);v<f[S*c+R]&&(f[S*c+R]=v)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let M=u|0,I=p|0,y=u-M,h=p-I,b=I*c+M;return(f[b]*(1-y)+f[b+1]*y)*(1-h)+(f[b+c]*(1-y)+f[b+c+1]*y)*h}}}function ud(n,e){let t=n>=e;return Vl([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var Cv=n=>Vl([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function Iv(n,e,t=5,i){let s=At(t),r=new Float32Array(Ma),a=new Float32Array(Us.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:Lh},()=>vn(s)*.9),M=h=>{let b=n.p[0],C=n.p[2];return{w:h,x:b[0],y:b[1],a:Math.atan2(C[1]-b[1],C[0]-b[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Us.length)}};c=Array.from({length:e},(h,b)=>M(i?.[b%i.length]||p())),d=c[0];function I(h,b){for(let v=0;v<Us.length;v++){let T=h.a+Us[v],w=Math.cos(T),x=Math.sin(T),E=0;for(let m=0;m<16&&E<Hl;m++){let g=pi-n.at(h.x+w*E,h.y+x*E);if(g<.3)break;E+=Math.max(.5,g*.95)}a[v]=Math.min(E,Hl)/Hl}h.feel.set(a);let C=h.w,S=0;for(let v=0;v<Ma;v++){let T=C[S++];for(let w=0;w<Us.length;w++)T+=C[S++]*a[w]*2.4;T+=C[S++]*h.v/30,r[v]=Math.tanh(T)}let R=C[S++],A=C[S++];for(let v=0;v<Ma;v++)R+=C[S++]*r[v],A+=C[S++]*r[v];R=Math.tanh(R),A=Math.tanh(A+.4),h.v=he(h.v+((A>0?A*20:A*34)-h.v*.42)*b,0,40),h.a+=R*3.1*b*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*b,h.y+=Math.sin(h.a)*h.v*b;let L=0,_=1e9;for(let v=-4;v<=7;v++){let T=n.p[(h.i+v+n.n)%n.n],w=(T[0]-h.x)**2+(T[1]-h.y)**2;w<_&&(_=w,L=v)}h.i=(h.i+L+n.n)%n.n,h.went+=L,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=b,(n.at(h.x,h.y)>pi-.7||h.idle>2.2)&&(h.out=.001)}function y(){c.sort((S,R)=>R.went-S.went);let h=c.slice(0,Math.max(4,e*.16|0)),b=h.slice(0,Math.max(2,e*.07|0)).map(S=>S.w),C=h[0].went<n.n*.9;for(;b.length<e;){if(b.length>e*.94&&C){b.push(p());continue}let S=h[s()*s()*h.length|0].w,R=h[s()*h.length|0].w,A=new Float32Array(Lh),L=s()<.4,_=s()<.5?.1:.35;for(let v=0;v<Lh;v++)A[v]=(L&&s()<.5?R[v]:S[v])+(s()<.3?vn(s)*_:0);b.push(A)}o++,l=0,f=0,c=b.map(M),d=c[0]}return{step(h){l+=h;let b=0;for(let C of c){if(C.out){C.out+=h;continue}I(C,h),C.out||b++,C.went>f&&(f=C.went,C!==d&&(d.out||C.went>d.went+4)&&(d=C))}u=Math.max(u,f/n.n),(!b||l>34||f>n.n*3)&&y()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((b,C)=>C.went-b.went).slice(0,h).map(b=>b.w)}}function fd(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,M=h=>{a=h,o=Iv(a,n.preview||n.touch?36:48,7,u),I()};function I(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([R,A],L)=>L?h.lineTo(R,A):h.moveTo(R,A)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=pi*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[b,C]=[a.p[1],a.p[3]],S=Math.atan2(C[1]-b[1],C[0]-b[0]);h.save(),h.translate(...b),h.rotate(S),h.fillStyle=yt,h.fillRect(-.18,-pi,.36,pi*2),h.restore()}function y(h,b,C){h.save(),h.translate(b.x,b.y),h.rotate(b.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,b,C){let S=h/b,R=e/t;e=h,t=b,l=C;let A=n.preview?0:1,L=n.preview?Math.max(0,(t-e)/2):t>e?118:70,_=A*50,v=e,T=t-L-_;!a||Math.abs(S-R)>.02?(r=v>=T?100:100*T/v,s=v>=T?100*v/T:100,n.preview&&(s=r=96),p=null,i=v/s,this.top=L,M(n.preview?Cv(96):ud(s,r))):(i=v/s,I()),this.top=L},step(h){let b=n.preview?3:d;for(let C=0;C<b;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=he(.3-C.out*.05,.07,.3),y(h,C,yt));h.globalAlpha=1;let b=o.lead;b&&!b.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Us.forEach((C,S)=>{let R=b.feel[S]*Hl;h.beginPath(),h.moveTo(b.x,b.y),h.lineTo(b.x+Math.cos(b.a+C)*R,b.y+Math.sin(b.a+C)*R),h.stroke()}));for(let C of o.cars)!C.out&&C!==b&&y(h,C,yt);b&&!b.out&&y(h,b,Lt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=pi*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,S],R)=>R?h.lineTo(C,S):h.moveTo(C,S)),h.stroke()),h.restore()},down(h,b){f=[[h/i,(b-this.top)/i]]},move(h,b){if(!f)return;let C=f[f.length-1],S=[he(h/i,pi+1,s-pi-1),he((b-this.top)/i,pi+1,r-pi-1)];Math.hypot(S[0]-C[0],S[1]-C[1])>1.5&&f.push(S)},up(){let h=f;if(f=null,!h)return;let b=0;for(let C=1;C<h.length;C++)b+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);b>110?(p=h.slice(1),M(Vl(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):b>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){M(p?Vl(p,s,r):ud(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var Pv=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],ba=[2.2,1.6,.6,.45,.6,.45],Dh=15,wa=12,md=4,Kb=(Dh+1)*wa+(wa+1)*md,Gi=240,Lv=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},ks=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,dd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),pd=n=>n/(1+(n<0?-n:n));function gd(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(Dh),c=new Float64Array(wa),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,M=[0,0,0,0,0],I=0,y=1/Gi,h=(R,A)=>Lv(e[A]-e[R],t[A]-t[R]),b=(R,A,L)=>{let _=e[A]-e[R],v=t[A]-t[R],T=_*_+v*v,w=L/T;r[A]-=v*w,a[A]+=_*w,r[R]+=v*w,a[R]-=_*w};function C(R){let A=(e[0]-i[0])*Gi,L=(t[0]-s[0])*Gi,[_,v,T,w,x]=R,E=Gi/4,m=0;o[0]=_*2,o[1]=ks(_-M[0])*E*.25,o[2]=(t[0]-.9)*4,o[3]=A*.6,o[4]=L*.5,o[5]=v,o[6]=T,o[7]=w,o[8]=x,o[9]=(v-M[1])*E*.1,o[10]=(w-M[3])*E*.1,o[11]=f[0],o[12]=f[1],o[13]=dd(d*1.35),o[14]=dd(d*1.35+.25);for(let g=0;g<wa;g++){let P=n[m++];for(let D=0;D<Dh;D++)P+=n[m++]*o[D];c[g]=pd(P)*1.6}for(let g=0;g<md;g++){let P=n[m++];for(let D=0;D<wa;D++)P+=n[m++]*c[D];l[g]=pd(P)}for(let g=0;g<5;g++)M[g]=R[g]}function S(){let R=ks(h(0,1)-1.57079637),A=h(0,2),L=h(2,3),_=h(0,4),v=h(4,5),T=ks(A+1.57079637-R),w=ks(L-A),x=ks(_+1.57079637-R),E=ks(v-_);u%4===0&&C([R,T,w,x,E]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*ba[F];let m=(F,O,k,W,G,V,q)=>{let Q=ks(k-W)*Gi,z=G*(O-k)-V*Q;return z=z>q?q:z<-q?-q:z,I+=(z<0?-z:z)*(Q<0?-Q:Q)*y,z},g=m(0,.25+l[0]*1.1,T,S.h1??T,70,3.2,34),P=m(1,-.55+l[1]*.75,w,S.k1??w,60,2.4,28),D=m(2,.25+l[2]*1.1,x,S.h2??x,70,3.2,34),U=m(3,-.55+l[3]*.75,E,S.k2??E,60,2.4,28);S.h1=T,S.k1=w,S.h2=x,S.k2=E,b(0,2,g-P),b(0,1,-(g+D)),b(2,3,P),b(0,4,D-U),b(4,5,U);for(let F=0;F<6;F++){let O=e[F]+(e[F]-i[F])*.9995+r[F]/ba[F]*y*y,k=t[F]+(t[F]-s[F])*.9995+a[F]/ba[F]*y*y;i[F]=e[F],s[F]=t[F],e[F]=O,t[F]=k}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[O,k,W]of Pv){let G=e[k]-e[O],V=t[k]-t[O],q=Math.sqrt(G*G+V*V)||1e-6,Q=1/ba[O],z=1/ba[k],X=(q-W)/q/(Q+z);e[O]+=G*X*Q,t[O]+=V*X*Q,e[k]-=G*X*z,t[k]-=V*X*z}for(let O=0;O<6;O++)if(t[O]<0){let k=-t[O];t[O]=0;let W=e[O]-i[O],G=k*1.1+12e-5;e[O]=W>G?e[O]-G:W<-G?e[O]+G:i[O],s[O]<0&&(s[O]=0),O===3&&(f[0]=1),O===5&&(f[1]=1)}}d+=y,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:S,shove(R){i[0]-=R/Gi,i[1]-=R*1.2/Gi},get t(){return d},get down(){return p},get work(){return I}}}var xd=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function vd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:gd(xd[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=R=>[f.x[R]*d,-f.y[R]*d],[M,I]=p(0),[y,h]=p(1),b=(R,A,L,_)=>cs(l,...p(R),...p(A),L*u,_);b(0,4,.105*d,"#2b2d30"),b(4,5,.085*d,"#2b2d30");let C=rt(M,y,.8),S=rt(I,h,.8);cs(l,M,I,C,S,.17*d*u),b(0,2,.115*d,Lt),b(2,3,.092*d,Lt),$t(l,"black",y+(y-M)*.12,h+(h-I)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*Gi);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,M=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((I,y)=>{let h=d+p*(y+1)-(n.preview?t*.2:p*.12),b=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*y-M*.3,e,p+M*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(I.cam-b/M)-1,S=I.cam+(e-b)/M+1;l.strokeStyle="rgba(11,12,13,.4)";for(let R=Math.max(0,C);R<S;R++){let A=b+(R-I.cam)*M;l.beginPath(),l.moveTo(A,h),l.lineTo(A,h+(R%5?4:9)),l.stroke(),R%5===0&&!n.preview&&p>84&&Zt(l,R+" m",A+5,h+14,12)}if(l.translate(b+(I.b.x[0]-I.cam)*M-I.b.x[0]*M,h),c(l,I.b,M,1),l.restore(),!n.preview){let R=e>700?he(e*.024,18,40):18,A=`${Math.max(0,I.b.x[0]).toFixed(1)} m`;p<90?(Zt(l,r[I.k],R,h-11,17,yt),Zt(l,A,R+96,h-11,15)):(Zt(l,r[I.k],R,h-p*.3,p>110?22:17,yt),Zt(l,A,R,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=he(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var yd=5,Dv=.5,Fv=.5,Gl=1024/6.2831853,_d=Float32Array.from({length:1024},(n,e)=>Math.cos(e/Gl)),Md=Float32Array.from({length:1024},(n,e)=>Math.sin(e/Gl));function bd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,M=[],I=null,y=1,h=0,b=At(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,w])=>[T*e,w*t]);function S(){o.fill(0);for(let T=0;T<p;T++)R(T);A()}function R(T){f[T]=2+b()*(r-5),d[T]=2+b()*(a-5),u[T]=b()*1024}function A(){for(let T=0;T<a;T++)for(let w=0;w<r;w++){let x=Math.max(0,1-Math.min(w,r-1-w)/20),E=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+w]=-26*(x*x+E*E)}for(let[T,w]of M){let x=T/y,E=w/y;for(let m=Math.max(0,E-90|0);m<Math.min(a,E+90);m++)for(let g=Math.max(0,x-90|0);g<Math.min(r,x+90);g++)l[m*r+g]+=1.5*Math.exp(-Math.hypot(g-x,m-E)/25)}}function L(){let T=.10055555555555556;for(let x=1;x<a-1;x++){let E=x*r,m=o[E-r]+o[E]+o[E+r],g=o[E-r+1]+o[E+1]+o[E+r+1];for(let P=1;P<r-1;P++){E++;let D=o[E-r+1]+o[E+1]+o[E+r+1];c[E]=(m+g+D)*T,m=g,g=D}}let w=o;o=c,c=w}let _=(T,w,x)=>{x&=1023;let E=T+_d[x]*yd|0,m=w+Md[x]*yd|0;if(E<1||m<1||E>=r-1||m>=a-1)return-40;let g=m*r+E;return o[g]+l[g]};function v(){let T=Dv*Gl|0,w=Fv*Gl;for(let x=p*.002;x>0;x--)(x>=1||b()<x)&&R(b()*p|0);for(let x=0;x<p;x++){let E=u[x]|0,m=f[x],g=d[x],P=_(m,g,E),D=_(m,g,E-T),U=_(m,g,E+T);P<D||P<U?E+=D>U?-w:D<U||b()<.5?w:-w:E+=(b()-.5)*26,E&=1023;let F=m+_d[E]*.95,O=g+Md[E]*.95;(F<1||O<1||F>=r-1||O>=a-1)&&(E=b()*1024|0,F=m,O=g),f[x]=F,d[x]=O,u[x]=E;let k=(O|0)*r+(F|0);o[k]=Math.min(2,o[k]+.8)}for(let x of M){let E=x[0]/y|0,m=x[1]/y|0;for(let g=-3;g<=3;g++)for(let P=-3;P<=3;P++)if(P*P+g*g<10&&E+P>0&&E+P<r&&m+g>0&&m+g<a){let D=(m+g)*r+E+P;o[D]=Math.min(6,o[D]+1.2)}}}return{size(T,w,x){let E=n.preview?0:w>T?140:84,m=!n.preview&&w<500?34:0,g=e,P=t,D=r&&Math.abs(T-e)+Math.abs(w-E-m-t)<4;if(e=T,t=w-E-m,i=E,s=x,D)return;let U=n.preview?34e3:n.touch?46e3:92e3;y=Math.sqrt(e*t/U),r=Math.ceil(e/y)+1,a=Math.ceil(t/y)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=U*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),I?.dispose(),I=jn(r,a),M=M.length?M.map(([F,O])=>[F/g*e,O/P*t]):C(),S()},step(){h++,v(),L(),n.preview&&h%1500===0&&S()},draw(T){let w=I.v;for(let x=0;x<w.length;x++){let E=o[x];w[x]=E/(E+1.1)}I.paint(T,0,i,r*y,a*y,s,{deep:y*3.4,lo:.26,hi:.66,far:y*2.8});for(let[x,E]of M)Dt(T,"steel",x,E+i,n.preview?e*.024:n.touch?10:12)},down(T,w){w-=i;let x=M.findIndex(E=>Math.hypot(E[0]-T,E[1]-w)<24);x>=0&&M.length>2?M.splice(x,1):x<0&&M.length<24&&M.push([he(T,26,e-26),he(w,26,t-26)]),A()},read:()=>[M.length,"pieces of food"],restart(){M=C(),S()},dispose(){I?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:M.length})}}var ht=72,Nh=24,Ri=Nh*2,Rt=32,wd=160,hs=Ri*Rt+Rt+Rt*Rt+Rt+Rt+1,Nv={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function Fh(n){let e=At(n),t=new Float32Array(hs),i=new Float32Array(hs),s=new Float32Array(hs),r=new Float32Array(hs),a=Float32Array.from({length:Nh*2},()=>vn(e)*5.2),o=new Float32Array(Ri),c=new Float32Array(Rt),l=new Float32Array(Rt),f=new Float32Array(Rt),d=new Float32Array(Rt),u=Ri*Rt+Rt,p=u+Rt*Rt+Rt,M=0;for(let h=0;h<Ri*Rt;h++)t[h]=vn(e)*.2;for(let h=0;h<Rt*Rt;h++)t[u+h]=vn(e)*.25;for(let h=0;h<Rt;h++)t[p+h]=vn(e)*.2;t[hs-1]=-1.5;function I(h,b){h=h*2-1,b=b*2-1;for(let S=0;S<Nh;S++){let R=a[S*2]*h+a[S*2+1]*b;o[S*2]=Math.sin(R),o[S*2+1]=Math.cos(R)}for(let S=0;S<Rt;S++){let R=t[Ri*Rt+S],A=S*Ri;for(let L=0;L<Ri;L++)R+=t[A+L]*o[L];c[S]=R>0?R:R*.05}let C=t[hs-1];for(let S=0;S<Rt;S++){let R=t[u+Rt*Rt+S],A=u+S*Rt;for(let L=0;L<Rt;L++)R+=t[A+L]*c[L];l[S]=R>0?R:R*.05,C+=t[p+S]*l[S]}return 1/(1+Math.exp(-C))}function y(h,b){r.fill(0);for(let A=0;A<wd;A++){let L,_,v;b.length&&A%3===0?(v=b[e()*b.length|0],L=v%ht,_=v/ht|0):(L=e()*ht|0,_=e()*ht|0,v=_*ht+L);let T=(I((L+.5)/ht,(_+.5)/ht)-h[v])/wd;f.fill(0);for(let w=0;w<Rt;w++){let x=T*t[p+w]*(l[w]>0?1:.05);r[p+w]+=T*l[w],r[u+Rt*Rt+w]+=x;let E=u+w*Rt;for(let m=0;m<Rt;m++)r[E+m]+=x*c[m],f[m]+=x*t[E+m]}r[hs-1]+=T;for(let w=0;w<Rt;w++){let x=f[w]*(c[w]>0?1:.05);r[Ri*Rt+w]+=x;let E=w*Ri;for(let m=0;m<Ri;m++)r[E+m]+=x*o[m]}}M++;let C=1-.9**M,S=1-.995**M,R=.006/(1+M/1500);for(let A=0;A<hs;A++)i[A]=i[A]*.9+r[A]*.1,s[A]=s[A]*.995+r[A]*r[A]*.005,t[A]-=R*i[A]/C/(Math.sqrt(s[A]/S)+1e-7)}return{ask:I,teach:y,get t(){return M}}}function Sd(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(ht*ht),o=[],c=0,l=new Float32Array(ht*ht),f=new Float32Array(ht*ht),d=0,u=null,p=!1,M=0,I=0,y=3,h=jn(ht,ht),b=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=ht;let S=C.getContext("2d",{willReadFrequently:!0});function R(){S.clearRect(0,0,ht,ht),S.save(),S.scale(ht,ht);for(let w of s)di(S,w.length>1?w:[w[0],[w[0][0]+.002,w[0][1]]],"#000",.085);S.restore();let T=S.getImageData(0,0,ht,ht).data;o=[];for(let w=0;w<ht*ht;w++)a[w]=T[w*4+3]/255,a[w]>.4&&o.push(w)}let A=new Float32Array(ht*ht),L=(T,w)=>{for(let x=0;x<ht;x++)for(let E=0;E<ht;E++){let m=x*ht+E,g=E?-1:0,P=E<ht-1?1:0,D=x?-ht:0,U=x<ht-1?ht:0;w[m]=(T[m]*4+(T[m+g]+T[m+P]+T[m+D]+T[m+U])*2+T[m+g+D]+T[m+P+D]+T[m+g+U]+T[m+P+U])/16}},_=T=>{s=Nv[T].map(w=>w.map(x=>x.slice())),R(),r=Fh(y++),l.fill(0),I=0},v=()=>{let T=0,w=0;for(let x=0;x<ht*ht;x++){let E=l[x]>.5,m=a[x]>.5;E&&m&&T++,(E||m)&&w++}d=w?T/w:0};return _(n.preview?"star":"k"),p=!0,{size(T,w,x){e=T,t=w,i=x},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,w=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-w-14,(t-w)/2+16,w],[e/2+14,(t-w)/2+16,w]]:[[(e-w)/2,152,w],[(e-w)/2,152+w+40,w]]},step(T){I+=T;let w=performance.now(),x=n.preview?1.6:7,E=n.preview?1:6;if(!u)for(let D=0;D<E&&performance.now()-w<x;D++)r.teach(a,o);let m=n.preview?7:14;for(let D=0;D<m;D++){let U=c;for(let F=0;F<ht;F++)l[U*ht+F]=r.ask((F+.5)/ht,(U+.5)/ht);c=(c+1)%ht,c||v()}let g=h.v,P=1-Math.exp(-10*T);for(let D=0;D<ht*ht;D++)f[D]+=(l[D]-f[D])*P;L(f,A),L(A,g),L(g,A),L(A,g),n.preview&&I>11&&_(b[++M%b.length])},draw(T){let[w,x]=this.boxes();if(w){for(let[E,m,g]of[w,x])T.fillStyle="#ebebe8",T.fillRect(E,m,g,g);T.save(),T.beginPath(),T.rect(w[0],w[1],w[2],w[2]),T.clip(),T.translate(w[0],w[1]),T.scale(w[2],w[2]);for(let E of s)di(T,E.length>1?E:[E[0],[E[0][0]+.002,E[0][1]]],Lt,.085);T.restore(),Zt(T,"Yours. Draw here",w[0],w[1]+w[2]+26,16,yt),Zt(T,"The network\u2019s",x[0],x[1]+x[2]+26,16,yt)}h.paint(T,x[0],x[1],x[2],x[2],i,{deep:x[2]*.044,lo:.36,hi:.98,far:x[2]*.03})},down(T,w){let[x,E,m]=this.boxes()[0];T<x||w<E||T>x+m||w>E+m||(p&&(s=[],p=!1,r=Fh(y++)),u=[[(T-x)/m,(w-E)/m]],s.push(u),R())},move(T,w){if(!u)return;let[x,E,m]=this.boxes()[0],g=[he((T-x)/m),he((w-E)/m)],P=u[u.length-1];Math.hypot(g[0]-P[0],g[1]-P[1])>.008&&(u.push(g),R())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],R(),r=Fh(y++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function Uv(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,M=u/n|0,I=[];return p&&I.push(u-1),p<n-1&&I.push(u+1),M&&I.push(u-n),M<n-1&&I.push(u+n),I}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let M=d[u];a+=2;let I=1,y=0;for(s[0]=u,i[u]=a;I;){let h=t[s[--I]];for(let b=0;b<h.length;b++){let C=h[b];if(i[C]>=a)continue;let S=d[C];if(S===M)i[C]=a,s[I++]=C;else if(!S&&(i[C]=a+1,r[y++]=C,y>=p))return y}}return y}let c=(d,u)=>{let p=d[u],M=[u],I=new Set(M);for(let y of M)for(let h of t[y])d[h]===p&&!I.has(h)&&(I.add(h),M.push(h));return M};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let M=null;for(let I of t[u])d[I]===-p&&!o(d,I,1)&&(M=(M||[]).concat(c(d,I)));return d[u]=0,M},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let M=o(d,u,1)>0;if(!M)for(let I of t[u])d[I]===-p&&!o(d,I,1)&&(M=!0);return d[u]=0,M},at:r}}function kv(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),M={n:0,w:0,kids:null,c:i,end:0},I=0;function y(C,S){let R=[],A=-2;for(let L=0;L<c;L++)if(p[L]===-S&&d(p,L,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:S}];return}for(let L=0;L<c;L++)p[L]===S&&d(p,L,2)===1&&(A=A===-2||A===u[0]?u[0]:-1);for(let L=0;L<c;L++){if(p[L]||A!==-2&&A!==L)continue;p[L]=S;let _=d(p,L,5),v=0;if(_>1){let T=L%l,w=L/l|0,x=Math.min(T,w,l-1-T,l-1-w),E=0;for(let m of f[L])if(p[m]===-S){E++;let g=d(p,m,4);v+=g===1?.22:g===2?.12:g===3?.05:0}else p[m]===S&&E++;if(E?v+=.04:v-=x?0:.2,v+=_>3?.03:_<3?-.06:0,C.c>=0){let m=Math.abs(C.c%l-T)+Math.abs((C.c/l|0)-w);v+=m<3?.06:m<4?.03:0}x||(v-=.05),R.push({n:0,w:0,kids:null,c:L,p:v,end:0})}p[L]=0}C.kids=R,R.length||(C.end=-S)}function h(C,S){let R=-1;for(let A=0;A<c*1.5;A++){if(S>=0&&d(p,S,2)===1)return C;if(R>=0){let _=f[R];for(let v=0;v<_.length;v++)if(p[_[v]]===-C&&d(p,_[v],2)===1)return C}let L=-1;if(S>=0){let _=f[S],v=-1;for(let T=0;T<_.length;T++)if(p[_[T]]===C){let w=d(p,_[T],3);if(w===1){L=u[0];break}w===2&&s()<.5&&(v=u[s()*2|0])}if(L>=0){if(p[L]=C,d(p,L,2)<2)return-C}else{if(v<0&&s()<.5){let T=d(p,S,3);T<4&&(v=u[s()*T|0])}v>=0&&!p[v]&&(p[v]=C,d(p,v,2)<2?p[v]=0:L=v)}}if(L<0){let _=0;for(;_<9;_++){let v=s()*c|0;if(!p[v]){if(p[v]=C,d(p,v,2)<2){p[v]=0;continue}L=v;break}}if(L<0)return A&1?C:-C}R=S,S=L,C=-C}return 0}function b(){p.set(e);let C=M,S=t,R=0,A=[M];for(;;){if(C.kids||y(C,S),C.end){R=C.end;break}let _=null,v=-1e9,T=Math.log(C.n+1);for(let w of C.kids){let x=w.n?w.w/w.n+r*Math.sqrt(T/w.n)+o*w.p/(1+w.n*.1):a+o*w.p+s()*.01;x>v&&(v=x,_=w)}if(A.push(_),p[_.c]=S,_.end){R=_.end;break}if(S=-S,!_.n){R=h(S,_.c);break}C=_}let L=t;for(let _=0;_<A.length;_++){let v=A[_];v.n++,_&&(v.w+=R===L?1:R?0:.5,L=-L)}I++}return{run(C){for(let S=0;S<C;S++)b()},get count(){return I},get kids(){return M.kids||[]},get size(){return M.n},get move(){let C=null;for(let S of M.kids||[])(!C||S.n>C.n)&&(C=S);return C}}}function Ed(n){let e=n.preview?7:9,t=Uv(e),i=[150,600,2500,9e3,26e3],s=At(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,M,I=-1,y=new Float32Array(t.n),h=.5,b=0,C=0,S=0,R=!1,A=-1,L=0,_=[];function v(){f=new Int8Array(t.n),d=[],u=1,p=null,M=null,A=-1,h=.5,b=0,C=n.preview?.3:0,y.fill(0),_=[]}v();let T=m=>[c+m%e*o,l+(m/e|0)*o],w=(m,g)=>{let P=Math.round((m-c)/o),D=Math.round((g-l)/o);return P<0||D<0||P>=e||D>=e||Math.hypot(c+P*o-m,l+D*o-g)>o*.75?-1:D*e+P},x=()=>{_=[];let m=new Set;for(let g=0;g<t.n;g++)if(f[g]&&t.breath(f,g,2)===1){let P=t.at[0];m.has(P)||(m.add(P),_.push(P))}};function E(m,g){if(!t.legal(f,m,g))return!1;let P=t.takes(f,m,g);return f[m]=g,A=m,d.push({c:m,who:g,t:0,turn:s()*6}),u=-g,C=0,p=null,P?(M={who:g,t:0,hit:new Set(P)},_=[],n.preview||(g===1&&(S=Math.min(S+1,i.length-1)),n.tell?.(g===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(x(),d.length>t.n-6&&(M={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(m,g){r=m,a=g;let P=n.preview,D=a>r;o=(P?r*.8:D?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(P?a/2:a/2+(D?22:a<500?4:18))-o*(e-1)/2},step(m){L+=m;for(let W of d)W.t+=m;let g=p?.move?.n||1,P=1-Math.exp(-10*m),D=new Float32Array(t.n);if(p)for(let W of p.kids)D[W.c]=W.n/g;for(let W=0;W<t.n;W++)y[W]+=(D[W]-y[W])*P;if(M){M.t+=m,n.preview&&M.t>3&&v();return}if(!n.preview&&u===1)return;C+=m,p||=kv(t,f,u,A,s);let U=n.preview?500:i[S],F=performance.now(),O=n.preview?1.4:9;for(;p.count<U*he(C/.8)&&performance.now()-F<O;)p.run(4);let k=p.move;b=p.count,k&&k.n&&u===-1&&(h=k.w/k.n),C>.95&&(p.count>=U||C>4)&&(k?E(k.c,u):M={who:0,t:0,hit:new Set})},draw(m){let g=o*(e-1),P=o*.65;m.save(),m.shadowColor="rgba(12,13,18,.20)",m.shadowBlur=o*.6*(n.preview?1:1.2),m.shadowOffsetX=o*.18,m.shadowOffsetY=o*.26,m.fillStyle="#fff",m.fillRect(c-P,l-P,g+P*2,g+P*2),m.restore(),m.strokeStyle="rgba(11,12,13,.42)",m.lineWidth=Math.max(.75,o*.018),m.beginPath();for(let F=0;F<e;F++)m.moveTo(c,l+F*o),m.lineTo(c+g,l+F*o),m.moveTo(c+F*o,l),m.lineTo(c+F*o,l+g);m.stroke(),m.fillStyle="rgba(11,12,13,.55)";let D=e===9?[2,6]:[2,4];for(let F of D)for(let O of D)m.beginPath(),m.arc(c+F*o,l+O*o,o*.055,0,7),m.fill();m.beginPath(),m.arc(c+g/2,l+g/2,o*.055,0,7),m.fill();for(let F=0;F<t.n;F++)if(y[F]>.03&&!f[F]){let[O,k]=T(F);m.fillStyle=`rgba(11,12,13,${.18+.4*y[F]})`,m.beginPath(),m.arc(O,k,o*.27*Math.sqrt(y[F]),0,7),m.fill()}for(let F of _){let[O,k]=T(F);m.strokeStyle=Lt,m.lineWidth=Math.max(1.2,o*.045),m.beginPath(),m.arc(O,k,o*.2,0,7),m.stroke()}let U=o*.475;for(let F of d){let[O,k]=T(F.c),G=Math.max(0,1-F.t/.16)**2*.9,V=Math.min(1,F.t/.07);if(M?.hit.has(F.c)&&M.t>.35){let q=he((M.t-.35)/.9);G=q*q*1.6,V=1-q*q,k-=o*q*q*.9}m.globalAlpha=V,Dt(m,F.who===1?"slate":"shell",O,k,U*(1+G*.12),0+G*.5),F.c===A&&!M&&(m.fillStyle=F.who===1?"#f6f6f4":yt,m.beginPath(),m.arc(O,k,o*.075,0,7),m.fill()),m.globalAlpha=1}!n.preview&&!M&&u===1&&I>=0&&!f[I]&&t.legal(f,I,1)&&(m.globalAlpha=.45,$t(m,"slate",...T(I),U),m.globalAlpha=1)},down(m,g){if(R=!M,M){M.t>.6&&(v(),n.tell?.("",0));return}I=w(m,g)},move(m,g){I=w(m,g)},out(){I=-1},up(){R&&!M&&u===1&&I>=0&&(E(I,1)?n.touch&&(I=-1):f[I]||n.tell?.("That stone would have no space around it",2500)),R=!1},key(m,g){if(!g)return;I<0&&(I=t.n>>1);let P=I%e,D=I/e|0;m==="ArrowLeft"&&P&&I--,m==="ArrowRight"&&P<e-1&&I++,m==="ArrowUp"&&D&&(I-=e),m==="ArrowDown"&&D<e-1&&(I+=e),(m==="Enter"||m===" ")&&(M?v():u===1&&E(I,1))},read:()=>[`${Math.round(h*100)}%`,b?`chance it wins, after trying ${b.toLocaleString("en-US")} games`:"chance it wins"],restart:v,peek:()=>({stones:d.length,turn:u,over:M?.who,looked:b,level:S,X:c,Y:l,u:o})}}var Bt=100,Pr=40,Ht=4.6,Tn=6.6,ni=15,Uh=260;function Ov(n,e=Math.random){let t={x:Bt/2,y:n/2,vx:0,vy:0},i=[{x:Bt/2,y:n-16,vx:0,vy:0,tx:Bt/2,ty:n-16,max:420},{x:Bt/2,y:16,vx:0,vy:0,tx:Bt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Bt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,M=Ht,I=Bt-Ht,y=[[t.x,t.y]],h=t.x,b=t.y,C=t.vx,S=p;for(let R=0;R<7&&S>0;R++){let A=C>0?(I-h)/C:C<0?(M-h)/C:1e9,L=Math.min(A,S);h+=C*L,b+=t.vy*L,S-=L,y.push([h,b]),L===A&&(C=-C)}return{x:h,y:b,t:p,pts:y}}function f(u){let p=Math.max(1,Math.ceil(u*600)),M=u/p;for(let y=0;y<p&&!s;y++){i.forEach((A,L)=>{let _=L?Tn:n/2+Tn,v=L?n/2-Tn:n-Tn,T=he(A.tx,Tn,Bt-Tn)-A.x,w=he(A.ty,_,v)-A.y,x=Math.hypot(T,w),E=Math.min(A.max,x*42),m=x?E/x:0;A.vx=T*m,A.vy=w*m,A.x+=A.vx*M,A.y+=A.vy*M});let h=Math.exp(-.22*M);t.vx*=h,t.vy*=h,t.x+=t.vx*M,t.y+=t.vy*M;for(let A of i){let L=t.x-A.x,_=t.y-A.y,v=Math.hypot(L,_)||1e-6,T=Ht+Tn;if(v<T){let w=L/v,x=_/v,E=(t.vx-A.vx)*w+(t.vy-A.vy)*x;t.x=A.x+w*T,t.y=A.y+x*T,E<0&&(t.vx-=1.86*E*w,t.vy-=1.86*E*x,o++)}}let b=Math.abs(t.x-Bt/2)<Pr/2-Ht*.55;t.x<Ht&&(t.x=Ht,t.vx=Math.abs(t.vx)*.94),t.x>Bt-Ht&&(t.x=Bt-Ht,t.vx=-Math.abs(t.vx)*.94),b||(t.y<Ht&&t.y>-Ht&&(t.y=Ht,t.vy=Math.abs(t.vy)*.94),t.y>n-Ht&&t.y<n+Ht&&(t.y=n-Ht,t.vy=-Math.abs(t.vy)*.94));let C=t.x<ni?ni:t.x>Bt-ni?Bt-ni:0,S=t.y<ni?ni:t.y>n-ni?n-ni:0;if(C&&S&&!b){let A=t.x-C,L=t.y-S,_=Math.hypot(A,L)||1e-6,v=ni-Ht;if(_>v){let T=A/_,w=L/_,x=t.vx*T+t.vy*w;t.x=C+T*v,t.y=S+w*v,x>0&&(t.vx-=1.94*x*T,t.vy-=1.94*x*w)}}for(let A of i){let L=Math.hypot(t.x-A.x,t.y-A.y),_=Ht+Tn;L<_-.05&&(A.x-=(t.x-A.x)/(L||1)*(_-L),A.y-=(t.y-A.y)/(L||1)*(_-L))}let R=Math.hypot(t.vx,t.vy);R>Uh&&(t.vx*=Uh/R,t.vy*=Uh/R),t.y<-Ht*1.6&&(s=1),t.y>n+Ht*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Bt-t.x)<ni&&Math.min(t.y,n-t.y)<ni?a+u:0}function d(u,p,M,I){let y=i[u],h=u?1:-1,b=u?15:n-15,C=u?t.y<n/2:t.y>n/2,S=t.vy*h<-4,R=Math.hypot(t.vx,t.vy);y.max=rt(52,175,p),I.wait=(I.wait||0)-M;let A=S?l(b+h*2):null;if(I.wait<=0){I.wait=rt(.34,.09,p);let L=(e()+e()-1)*rt(21,10,p)*he(R/100,.35,2.1);I.see=A&&A.t<1.6?he((p<.3&&A.pts.length>2?t.x:A.x)+L,16,Bt-16):null}if(I.path=A&&A.t<2.2?A.pts:null,C&&(R<rt(70,130,p)||!S&&R<60)&&(t.y-y.y)*h>-1){let L=I.aim??=(e()<.5?-1:1)*Pr*(.12+e()*.2),_=I.bank??=e()<.45?e()<.5?-1:1:0,v=_?_>0?2*(Bt-Ht)-Bt/2:2*Ht-Bt/2:Bt/2+L,T=u?n:0,w=v-t.x,x=T-t.y,E=Math.hypot(w,x),m=.05,g=t.x+t.vx*m,P=t.y+t.vy*m,D=g-w/E*(Ht+Tn+3),U=P-x/E*(Ht+Tn+3);Math.hypot(y.x-D,y.y-U)<5||I.go>0?(y.max=rt(130,235,p),I.go=(I.go>0?I.go:.22)-M,y.tx=g+w/E*8,y.ty=P+x/E*8):(y.tx=D,y.ty=U)}else I.aim=I.bank=void 0,I.go=0,C&&(t.y-y.y)*h<0?(y.tx=t.x+(t.x>Bt/2?-13:13),y.ty=b-h*9):S&&I.see!=null?(y.tx=I.see,y.ty=b):(y.tx=Bt/2+(t.x-Bt/2)*.35,y.ty=b+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function Td(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,M=[],I=0,y=At(n.preview?11:Date.now()&65535),h=[{},{}],b={},C=5,S=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(R,A,L){let _=a?.H;e=R,t=A;let v=n.preview,T=v?t*.05:t>e?148:t<500?14:132,w=v?t*.05:t<500?14:t>e?60:56,x=!v&&e>t*1.1;this.lay=x;let E=x?e-(t<500?n.edge*2+234:300):t-T-w,m=x?t-T-w:e-(v?e*.18:36),g=he(E/m*100,128,178);i=Math.min(m/100,E/g),g=Math.round(g),x?(s=e/2-i*g/2+(t<500?17:0),r=T+(t-T-w-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-w-i*g)/2),(!a||Math.abs(_-g)>1)&&(a=Ov(g,y),S())},to(R,A){return this.lay?[s+(a.H-A)*i,r+R*i]:[s+R*i,r+A*i]},from(R,A){return this.lay?[(A-r)/i,a.H-(R-s)/i]:[(R-s)/i,(A-r)/i]},step(R){if(p=Math.max(0,p-R*2.2),c){c+=R,n.preview&&c>2&&S();return}let A=n.preview?.72:he(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=R,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,A,R,h[1]),n.preview)a.play(0,.66,R,h[0]);else{let _=a.m[0],v=95*R;if(b.ArrowLeft||b.ArrowRight||b.ArrowUp||b.ArrowDown){let T=(b.ArrowRight?1:0)-(b.ArrowLeft?1:0),w=(b.ArrowDown?1:0)-(b.ArrowUp?1:0);this.lay&&([T,w]=[w,-T]),_.tx=he(_.x+T*v*2.4,Tn,Bt-Tn),_.ty=he(_.y+w*v*2.4,a.H/2+Tn,a.H-Tn)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===C||o[1]===C)){c=.001;let _=o[0]===C;_&&f++,n.preview||n.tell?.(_?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(R),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let L=h[1].path;L?(M=L,I=1):I=Math.max(0,I-R*5)},draw(R){let A=this.lay,L=(A?a.H:100)*i,_=(A?100:a.H)*i,v=i*ni;R.save(),R.shadowColor="rgba(12,13,18,.20)",R.shadowBlur=i*9,R.shadowOffsetX=i*2.4,R.shadowOffsetY=i*3.4,R.fillStyle="#fff",R.beginPath(),R.roundRect?R.roundRect(s,r,L,_,v):R.rect(s,r,L,_),R.fill(),R.restore();let T=(x,E,m,g,P)=>{let[D,U]=this.to(x,E),F=A?Math.PI/2:0;R.beginPath(),R.arc(D,U,m*i,g+F,P+F),R.stroke()},w=(x,E,m,g)=>{R.beginPath(),R.moveTo(...this.to(x,E)),R.lineTo(...this.to(m,g)),R.stroke()};R.strokeStyle="rgba(11,12,13,.16)",R.lineWidth=Math.max(1,i*.4),w(0,a.H/2,Bt,a.H/2),T(Bt/2,a.H/2,13,0,7),T(Bt/2,0,Pr/2,0,Math.PI),T(Bt/2,a.H,Pr/2,Math.PI,Math.PI*2),R.lineCap="butt",R.lineWidth=Math.max(2,i*1.5);for(let[x,E]of[[0,0],[a.H,1]]){R.strokeStyle=p>0&&a.goal===(E?-1:1)?Lt:yt;let m=x?-.6:.6;w(Bt/2-Pr/2,x+m,Bt/2+Pr/2,x+m)}if(I>0&&!a.goal&&M.length>1){R.globalAlpha=I*.75,R.strokeStyle=Lt,R.lineWidth=Math.max(1,i*.36),R.lineJoin="round",R.beginPath(),M.forEach((E,m)=>m?R.lineTo(...this.to(...E)):R.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:E))),R.stroke();let x=M[M.length-1];R.beginPath(),R.arc(...this.to(...x),i*1.3,0,7),R.stroke(),R.globalAlpha=1}for(let x=0;x<d.length-1;x+=2){let E=x/d.length;R.fillStyle=`rgba(11,12,13,${E*E*.13})`,R.beginPath(),R.arc(...this.to(...d[x]),Ht*i*rt(.5,.95,E),0,7),R.fill()}a.p.y>-Ht*1.5&&a.p.y<a.H+Ht*1.5&&Dt(R,"disc",...this.to(a.p.x,a.p.y),Ht*i,0),a.m.forEach((x,E)=>{let[m,g]=this.to(x.x,x.y);Dt(R,E?"chalk":"plate",m,g,Tn*i,.05),Dt(R,E?"pearl":"steel",m,g,Tn*i*.44,.1)})},down(R,A){if(c){c>.7&&(S(),n.tell?.("",0));return}u=!0,this.move(R,A)},move(R,A){if(n.touch&&!u)return;let[L,_]=this.from(R,A-(n.touch?34:0));a.m[0].tx=L,a.m[0].ty=_},up(){u=!1},key(R,A){b[R]=A,A&&c>.7&&(R==="Enter"||R===" ")&&S()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){S()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function Bv(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let M=c[u],I=c[u+1],y=c[p],h=c[(p+1)%e],b=t[M][y]+t[I][h]-t[M][I]-t[y][h];b<l&&(l=b,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let M=c[(p+e-1)%e],I=c[p],y=c[(p+u-1)%e],h=c[(p+u)%e],b=t[M][I]+t[y][h]-t[M][h];for(let C=0;C<e-u-1;C++){let S=c[(p+u+C)%e],R=c[(p+u+C+1)%e],A=Math.min(t[S][I]+t[y][R],t[S][y]+t[I][R])-t[S][R]-b;A<l&&(l=A,d=[p,u,C,t[S][I]+t[y][R]>t[S][y]+t[I][R]])}}if(d){let[u,p,M,I]=d,y=Array.from({length:p},(b,C)=>c[(u+C)%e]),h=Array.from({length:e-p},(b,C)=>c[(u+p+C)%e]);return I&&y.reverse(),h.splice(M+1,0,...y),h}if(f){let u=c.slice(),[p,M]=f;for(let I=p+1,y=M;I<y;I++,y--)[u[I],u[y]]=[u[y],u[I]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):Ad(e,l);p=r(p);let M=i(p);M<d-1e-9&&(d=M,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var Ad=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function zv(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function Rd(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,M=0,I=9,y=null,h=[],b=0,C=0,S=At(u+1),R=w=>[s[0]+r[w][0]*s[2],s[1]+r[w][1]*s[3]];function A(){let w=n.preview?18:e[d],x=s[2]/s[3];r=zv(w,x,1,S).map(([E,m])=>[E/x,m]),a=Bv(r.map(([E,m])=>[E*x,m])),o=[],l=0,f=null,M=0,b=0,h=[],n.preview?y=Ad(w,S):f=a.best(26,S)}let L=(w,x)=>{let E=-1,m=Math.max(26,I*2.4);for(let g=0;g<r.length;g++){let[P,D]=R(g),U=Math.hypot(P-w,D-x);U<m&&(m=U,E=g)}return E};function _(w,x){if(l||w<0)return;let E=o.indexOf(w);E<0?(o.push(w),o.length===r.length&&v()):!x&&E===o.length-1?o.pop():x||(o.length=E+1)}function v(){l=.001;let w=a.long(o),x=a.long(f);C=Math.max(0,(w/x-1)*100);let E=C<.05;E&&(d=Math.min(d+1,e.length-1)),n.tell?.(E?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let m=(1-x/w)*100;return`${m<1?m.toFixed(1):Math.round(m)}% shorter`}),12e3)}function T(w,x,E,m,g=!0){let P=(D,U)=>{w.beginPath(),x.forEach(([F,O],k)=>k?w.lineTo(F+D,O+U):w.moveTo(F+D,O+U))};if(w.lineCap=w.lineJoin="round",g)for(let[D,U]of[[2.6,.05],[1.5,.07]])P(m*1.1,m*1.7),w.strokeStyle=`rgba(12,13,18,${U})`,w.lineWidth=m*D,w.stroke();P(0,0),w.strokeStyle=E,w.lineWidth=m,w.stroke()}return{size(w,x){t=w,i=x;let E=n.preview,m=s[2]/s[3],g=E?t*.13:i>t?34:Math.max(60,t*.12),P=E?i*.13:i>t?156:i<500?84:128,D=E?i*.13:i<500?52:84;s=[g,P,t-g*2,i-P-D],I=E?t*.024:he(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/m-1)>.05)&&A()},step(w){if(l&&(l+=w),!n.preview)return;for(let F of h)F.t+=w/.32;if(h.length&&h[0].t<1||(h=[],M-=w,M>0))return;let x=a.better(y);if(!x){if(f){A();return}f=y,M=3.2;return}let E=(F,O)=>F<O?`${F},${O}`:`${O},${F}`,m=F=>new Set(F.map((O,k)=>E(O,F[(k+1)%F.length]))),g=m(y),P=m(x),D=[...g].filter(F=>!P.has(F)).map(F=>F.split(",").map(Number)),U=[...P].filter(F=>!g.has(F)).map(F=>F.split(",").map(Number));for(let[F,O]of U){let k=D.findIndex(q=>q.includes(F)||q.includes(O));k<0&&(k=0);let W=D.splice(k,1)[0]||[F,O],G=W.includes(F)?F:O,V=G===F?O:F;h.push({keep:G,from:W[0]===G?W[1]:W[0],to:V,t:0,id:E(F,O)})}y=x,M=.1,b++},draw(w){let x=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let E=new Set(h.map(g=>g.id)),m=f?Lt:yt;y.forEach((g,P)=>{let D=y[(P+1)%y.length];E.has(g<D?`${g},${D}`:`${D},${g}`)||T(w,[R(g),R(D)],m,x)});for(let g of h){let P=he(g.t),D=P*P*(3-2*P),U=R(g.from),F=R(g.to);T(w,[R(g.keep),[rt(U[0],F[0],D),rt(U[1],F[1],D)]],m,x)}}else{let E=l?[...o,o[0]]:o,m=E.map(R);if(l>.35&&C>=.05){let g=he((l-.35)/1.3),P=[...f,f[0]].map(R),D=g*(P.length-1),U=P.slice(0,Math.floor(D)+1);if(D%1){let F=P[Math.floor(D)],O=P[Math.floor(D)+1];U.push([rt(F[0],O[0],D%1),rt(F[1],O[1],D%1)])}m.length>1&&T(w,m,"rgba(11,12,13,.30)",x,!1),T(w,U,Lt,x*1.15)}else m.length&&!l&&m.push(c),m.length>1&&T(w,m,l&&C<.05?Lt:yt,x)}r.forEach((E,m)=>{let[g,P]=R(m),D=!n.preview&&!l&&m===o[0]&&o.length>1;Dt(w,D?"steel":"black",g,P,I*(n.preview||o.includes(m)||l?1:1.12))})},down(w,x){if(c=[w,x],l){l>.8&&(A(),n.tell?.("",0));return}p=!0,_(L(w,x))},move(w,x){c=[w,x],p&&_(L(w,x),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=R(o[o.length-1]))},key(w,x){if(!x||l){x&&l>.8&&(w==="Enter"||w===" ")&&A();return}if(w==="ArrowLeft"&&o.length)o.pop(),c=o.length?R(o[o.length-1]):c;else if(w==="ArrowRight"||w==="ArrowUp"||w==="ArrowDown"||w==="Enter"||w===" "){let E=o.length?r[o[o.length-1]]:[0,0],m=-1,g=9;r.forEach((P,D)=>{let U=Math.hypot(P[0]-E[0],P[1]-E[1]);!o.includes(D)&&U<g&&(g=U,m=D)}),_(m),m>=0&&(c=R(m))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){A(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:d,tries:b,xy:r.map((w,x)=>R(x).map(Math.round)),top:f})}}var kh=5.6,Lr=3.4,Cd=3.4;function ql(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,S)=>{if(S===o)return;let R=Math.cos(C[2]),A=Math.sin(C[2]),L=r*A-a*R;if(Math.abs(L)<1e-6)return;let _=((C[0]-t)*A-(C[1]-i)*R)/L,v=((C[0]-t)*a-(C[1]-i)*r)/L;_>1e-4&&_<u&&Math.abs(v)<kh&&(u=_,p=["m",S])});let M=(C,S,R,A)=>{let L=C-t,_=S-i,v=L*r+_*a,T=L*L+_*_-R*R,w=v*v-T;if(w<0)return;let x=v-Math.sqrt(w);x>1e-4&&x<u&&(u=x,p=A)};for(let C of n.balls)M(C[0],C[1],Lr,["b"]);if(M(...n.goal,Cd,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let I=n.m[p[1]],y=Math.cos(I[2]),h=Math.sin(I[2]),b=2*(r*y+a*h);r=b*y-r,a=b*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var Hv=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},Wl=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=he(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function Vv(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[rt(.2,.8,i())*n,0,Math.PI/2]:[0,rt(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let I=0;I<=t&&c;I++){c=!1;for(let y=0;y<40;y++){let h;if(I)h=[rt(9,n-9,i()),rt(9,e-9,i())];else{let S=rt(.3,.85,i());h=r?[a[0],S*e]:[S*n,a[1]]}let b=o[o.length-1];if(!(Math.hypot(h[0]-b[0],h[1]-b[1])<34)){if(I){let S=o[o.length-2],R=Math.atan2(b[1]-S[1],b[0]-S[0]),A=Math.atan2(h[1]-b[1],h[0]-b[0]),L=Math.abs(Math.atan2(Math.sin(A-R),Math.cos(A-R)));if(L<.75||L>2.5)continue}if(!(o.some((S,R)=>R&&R<o.length-1&&Wl(S,b,h)<13)||o.slice(0,-1).some((S,R)=>Wl(h,S,o[R+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((I,y)=>[I[0],I[1],Hv(o[y],I,o[y+2])]),d=[],u=o.slice(1).map((I,y)=>[o[y],I]),p=I=>u.every(([y,h])=>Wl(I,y,h)>Lr+3.2)&&f.every(y=>Math.hypot(y[0]-I[0],y[1]-I[1])>kh+Lr+2.5)&&d.every(y=>Math.hypot(y[0]-I[0],y[1]-I[1])>Lr*2+2)&&Math.hypot(l[0]-I[0],l[1]-I[1])>13&&I[0]>6&&I[1]>6&&I[0]<n-6&&I[1]<e-6;for(let I=0;I<f.length-1&&c;I++)for(let y=I+2;y<=f.length;y++){let h=f[I],b=y===f.length?l:f[y];if(d.some(S=>Wl(S,h,b)<Lr*.6))continue;let C=!1;for(let S=0;S<30&&!C;S++){let R=rt(.25,.75,i()),A=[rt(h[0],b[0],R),rt(h[1],b[1],R)];p(A)&&(d.push(A),C=!0)}!C&&y===f.length&&(c=!1)}if(!c)continue;for(let I=0;I<60&&d.length<t+2;I++){let y=[rt(7,n-7,i()),rt(7,e-7,i())];p(y)&&d.push(y)}let M={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(I=>I[2])};if(ql(M).lit){for(let I=0;I<40;I++)if(M.m.forEach((y,h)=>{y[2]=M.answer[h]+(i()<.5?-1:1)*rt(.35,1.2,i())}),!ql(M).lit)return M}}return null}function Id(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,M=0,I=0,y=null,h=null,b=At(n.preview?8:Date.now()&65535);function C(){o=null;for(let v=n.preview?3:e[Math.min(c,e.length-1)];!o;v=Math.max(1,v-1))o=Vv(S.W,S.H,v,b);u=0,d=0,l=-1,p=0,I=0,y=o.m.map(v=>v[2]),h=ql(o)}let S={W:100,H:100},R=(v,T)=>[r+v*s,a+T*s],A=(v,T)=>{let w=-1,x=15;return o.m.forEach((E,m)=>{let g=Math.hypot(E[0]-(v-r)/s,E[1]-(T-a)/s);g<x&&(x=g,w=m)}),w},L=v=>{let T=o.m[v],w=o.answer[v],x=Math.atan2(Math.sin(T[2]-w),Math.cos(T[2]-w));Math.abs(x)<.022?T[2]=w:Math.abs(Math.abs(x)-Math.PI)<.022&&(T[2]=w+Math.PI)};return{size(v,T){t=v,i=T;let w=n.preview,x=w?0:i>t?14:Math.max(24,t*.05),E=w?0:i>t?148:i<500?14:132,m=w?0:i<500?14:56,g=!w&&i<500?Math.max(x,n.edge+117):x,P=t-g*2,D=i-E-m,U=Math.min(P,D)/100,F=Math.round(Math.min(P/U,190)),O=Math.round(Math.min(D/U,190)),k=o&&Math.abs(F-S.W)<3&&Math.abs(O-S.H)<3;s=Math.min(P/F,D/O),r=(t-F*s)/2+(!w&&i<500?17:0),a=E+(D-O*s)/2,k||(S.W=F,S.H=O,C())},step(v){if(M+=v,n.preview&&!u){I+=v;let T=Math.floor(I/1.7),w=he((I-T*1.7)/1.25);if(T<o.m.length){let x=w*w*(3-2*w),E=Math.atan2(Math.sin(o.answer[T]-y[T]),Math.cos(o.answer[T]-y[T]));o.m[T][2]=y[T]+E*x+Math.sin(w*Math.PI)*.12*(1-w)}}h=ql(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-v*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=v,n.preview&&u>3.2&&C())},draw(v){let{m:T,balls:w,goal:x}=o;v.fillStyle="#1b1d20",n.preview?v.fillRect(0,0,t,i):v.fillRect(r,a,o.W*s,o.H*s),v.save(),n.preview||(v.beginPath(),v.rect(r,a,o.W*s,o.H*s),v.clip());let[E,m]=R(...x),g=Cd*s;if(d>.01){let G=g*14;v.globalAlpha=d,nd(v,E,m,G),v.globalAlpha=1}v.lineJoin="miter",v.lineCap="butt";for(let[G,V]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])v.strokeStyle=`rgba(255,255,255,${V})`,v.lineWidth=s*G,v.lineJoin="round",v.beginPath(),h.pts.forEach((q,Q)=>Q?v.lineTo(...R(...q)):v.moveTo(...R(...q))),v.stroke();let P=Lr*s;for(let G of w)Dt(v,"stone",...R(...G),P);Dt(v,"pearl",E,m,g),d>.01&&(v.globalAlpha=d,$t(v,"lamp",E,m,g),v.globalAlpha=1);for(let G=0;G<T.length;G++)_(v,T[G],G===l||!n.preview&&!n.touch&&G===p&&l<0);v.strokeStyle="#fff",v.lineWidth=Math.max(1.4,s*.62),v.lineCap="round",v.beginPath(),h.pts.forEach((G,V)=>V?v.lineTo(...R(...G)):v.moveTo(...R(...G))),v.stroke();let D=h.pts[h.pts.length-1];if(!h.lit){let[G,V]=R(...D),q=v.createRadialGradient(G,V,0,G,V,s*4);q.addColorStop(0,"rgba(255,255,255,.5)"),q.addColorStop(1,"rgba(255,255,255,0)"),v.fillStyle=q,v.fillRect(G-s*4,V-s*4,s*8,s*8)}for(let G=0;G<T.length;G++)$t(v,"steel",...R(T[G][0],T[G][1]),s*1.15);v.fillStyle="#e4e5e6";let[U,F,O]=o.lamp,[k,W]=R(U,F);v.save(),v.translate(k,W),v.rotate(O),v.fillRect(-s,-s*2.6,s*3.4,s*5.2),v.restore(),v.restore()},down(v,T){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=A(v,T),l>=0){p=l;let w=o.m[l];f=[Math.atan2(T-a-w[1]*s,v-r-w[0]*s),w[2]],this.last=[v,T]}},move(v,T){if(l<0){let F=A(v,T);F>=0&&(p=F);return}let w=o.m[l],x=r+w[0]*s,E=a+w[1]*s,m=v-x,g=T-E;if(Math.hypot(m,g)<7){f=[Math.atan2(g,m),w[2]];return}let D=Math.atan2(g,m),U=Math.atan2(Math.sin(D-f[0]),Math.cos(D-f[0]));w[2]=f[1]+U,L(l)},up(){l=-1},key(v,T){if(T){if(u){(v==="Enter"||v===" ")&&C();return}v==="Enter"||v===" "||v==="ArrowUp"||v==="ArrowDown"?p=(p+(v==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=v==="ArrowLeft"?-.012:.012,L(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(v=>[...R(v[0],v[1]).map(Math.round),+v[2].toFixed(3)]),answer:o.answer,s})};function _(v,[T,w,x],E){let[m,g]=R(T,w),P=kh*s,D=Math.max(2,s*1.05);v.save(),v.translate(m,g),E&&(v.strokeStyle="rgba(255,255,255,.4)",v.lineWidth=1,v.beginPath(),v.arc(0,0,P*1.35,0,7),v.stroke()),v.save(),v.translate(s*.9,s*1.5),v.rotate(x),v.lineCap="round";for(let[O,k]of[[3.2,.05],[2,.09],[1.1,.12]])v.strokeStyle=`rgba(12,13,18,${k})`,v.lineWidth=D*O,v.beginPath(),v.moveTo(-P,0),v.lineTo(P,0),v.stroke();v.restore(),v.rotate(x);let U=Math.cos(x)>=0?1:-1,F=v.createLinearGradient(0,-D/2*U,0,D/2*U);for(let[O,k]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(O,k);v.fillStyle=F,v.fillRect(-P,-D/2,P*2,D),v.fillStyle="#e4e5e6",v.fillRect(-P-D*.35,-D*.7,D*.7,D*1.4),v.fillRect(P-D*.35,-D*.7,D*.7,D*1.4),v.restore()}}var Ea=" abcdefghijklmnopqrstuvwxyz.,\u2019",sn=Ea.length,qn=14,Wi=10,Dn=144,us=qn*Wi,Sa=sn*Wi+us*Dn+Dn+Dn*sn+sn,Gv=zi.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),Dr=Uint8Array.from(Gv,n=>Ea.indexOf(n));function Wv(n){let e=At(n),t=new Float32Array(Sa),i=new Float32Array(Sa),s=new Float32Array(Sa),r=new Float32Array(Sa),a=new Float32Array(us),o=new Float32Array(Dn),c=new Float32Array(Dn),l=new Float32Array(us),f=new Float32Array(sn),d=sn*Wi,u=d+us*Dn,p=u+Dn,M=p+Dn*sn,I=0,y=0,h=new Uint8Array(qn);for(let S=0;S<d;S++)t[S]=vn(e)*.5;for(let S=d;S<u;S++)t[S]=vn(e)*.14;for(let S=p;S<M;S++)t[S]=vn(e)*.05;function b(S,R,A=1){for(let v=0;v<qn;v++){let T=S[R+v]*Wi;for(let w=0;w<Wi;w++)a[v*Wi+w]=t[T+w]}for(let v=0;v<Dn;v++){let T=t[u+v],w=d+v*us;for(let x=0;x<us;x++)T+=t[w+x]*a[x];o[v]=Math.tanh(T)}let L=-1e9;for(let v=0;v<sn;v++){let T=t[M+v],w=p+v*Dn;for(let x=0;x<Dn;x++)T+=t[w+x]*o[x];f[v]=T/A,f[v]>L&&(L=f[v])}let _=0;for(let v=0;v<sn;v++)_+=f[v]=Math.exp(f[v]-L);for(let v=0;v<sn;v++)f[v]/=_;return f}function C(S=32){r.fill(0);for(let _=0;_<S;_++){let v=e()*(Dr.length-qn-1)|0,T=Dr[v+qn];for(let x=0;x<qn;x++)h[x]=e()<.01?e()*sn|0:Dr[v+x];b(h,0);let w=0;for(let x=1;x<sn;x++)f[x]>f[w]&&(w=x);y+=((w===T?1:0)-y)*.0012,c.fill(0);for(let x=0;x<sn;x++){let E=(f[x]-(x===T?1:0))/S,m=p+x*Dn;r[M+x]+=E;for(let g=0;g<Dn;g++)r[m+g]+=E*o[g],c[g]+=E*t[m+g]}l.fill(0);for(let x=0;x<Dn;x++){let E=c[x]*(1-o[x]*o[x]),m=d+x*us;r[u+x]+=E;for(let g=0;g<us;g++)r[m+g]+=E*a[g],l[g]+=E*t[m+g]}for(let x=0;x<qn;x++){let E=h[x]*Wi;for(let m=0;m<Wi;m++)r[E+m]+=l[x*Wi+m]}}I++;let R=1-.9**I,A=1-.99**I,L=.008/(1+I/1200);for(let _=0;_<Sa;_++)i[_]=i[_]*.9+r[_]*.1,s[_]=s[_]*.99+r[_]*r[_]*.01,t[_]-=L*i[_]/R/(Math.sqrt(s[_]/A)+1e-6)}return{guess:b,lesson:C,get t(){return I},get right(){return y},rnd:e}}var Pd=(n,e)=>{for(let t=0;t<sn;t++)if(e-=n[t],e<=0)return t;return 0};function Ld(n){let e=1,t=1,i,s,r=new Float32Array(sn),a=new Float32Array(sn),o=0,c=3,l,f=0,d=-1,u=[],p=-1,M=0,I=[0,100,1e3,5e3],y=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],b=()=>{let E=i.rnd()*(Dr.length-400)|0;for(;Dr[E+qn-1];)E++;return[...Dr.subarray(E,E+qn)]},C=0;function S(){i=Wv(c++),s=b(),C=qn,l=[],f=0,d=-1,o=0,M=0,A()}let R=()=>y+.35*Math.exp(-i.t/500),A=()=>{if(r.set(i.guess(s,s.length-qn,R())),s[s.length-1]===0&&r[0]<1){let E=1/(1-r[0]);r[0]=0;for(let m=1;m<sn;m++)r[m]*=E}},L=E=>E.map(m=>Ea[m]).join(""),_=()=>L(s.slice(C));function v(E){let m=b();for(let P=0;P<E+14;P++)m.push(Pd(i.guess(m,m.length-qn,R()),i.rnd()));let g=L(m.slice(qn)).trim().slice(0,E);return g.slice(0,Math.max(g.lastIndexOf(" "),E*.7|0))}S();let T=(E,m)=>{E.font=`400 ${m}px Newsreader,Georgia,serif`,E.textBaseline="alphabetic",E.textAlign="left"};function w(E,m,g){let P=[],D="";for(let U of m.split(" ")){let F=D?D+" "+U:U;for(D&&E.measureText(F).width>g?(P.push(D),D=U):D=F;E.measureText(D).width>g&&D.length>1;){let O=D.length-1;for(;O>1&&E.measureText(D.slice(0,O)).width>g;)O--;P.push(D.slice(0,O)),D=D.slice(O)}}return P.push(D),P}let x=()=>{let E=t>e,m=E?20:Math.max(40,e*.09),g=e-m*2,P=t-(t<500?58:96),D=E?27:t<500?25:he(e*.029,28,46);return{tall:E,x:m,wide:g,barY:P,size:D}};return{size(E,m){e=E,t=m},step(E){let m=performance.now(),g=n.preview?2.2:8;for(;performance.now()-m<g&&(!n.preview&&f<I.length&&i.t>=I[f]&&l.push([h[f++],v(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););M=Math.max(0,M-E),o+=E;let P=d>=0?0:n.preview?.05:.07;if(o>P&&!(M>0&&d<0)){o=0;let D=d>=0?d:Pd(r,i.rnd());d>=0&&(M=.45),d=-1,(D||s[s.length-1])&&s.push(D),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}A();for(let D=0;D<sn;D++)a[D]+=(r[D]-a[D])*(1-Math.exp(-E*14));n.preview&&i.t>9e3&&S()},draw(E){if(n.preview){let Y=e*.088,de=e*.09,ge=Y*1.24,Me=7;T(E,Y);let Ie=w(E,_(),e*.82),se=Math.max(0,Ie.length-Me),Qe=t*.5-Me*ge/2+Y*.95;E.fillStyle=yt,Ie.slice(se).forEach(($,Ye,Pe)=>{E.globalAlpha=Ye===Pe.length-1?1:.28+.72*(Ye+1)/Pe.length,E.fillText($,de,Qe+Ye*ge)}),E.globalAlpha=1;let Oe=Ie[Ie.length-1];E.fillStyle=Lt,E.fillRect(de+E.measureText(Oe).width+(s[s.length-1]===0?Y*.24:Y*.05),Qe+(Ie.length-se-1)*ge-Y*.74,Math.max(1.5,Y*.07),Y*.95);return}let{tall:m,x:g,wide:P,barY:D,size:U}=x(),F=m?150:t<500?122:Math.max(150,t*.19),O=m?17:t<500?16:he(e*.0145,17,23),k=m?13:15,W=t<500?0:l.length;for(let Y=0;Y<W;Y++){Zt(E,l[Y][0],g,F,k,Vi),T(E,O),E.fillStyle="rgba(11,12,13,.62)";let de=w(E,l[Y][1],m?P:P-210).slice(0,m?t<720?1:2:1);m?(de.forEach((ge,Me)=>E.fillText(ge,g,F+22+Me*O*1.25)),F+=22+de.length*O*1.25+14):(E.fillText(de[0],g+210,F+1),F+=O*1.95)}let G=U*1.22,V=F+(W?m?10:18:0),q=Math.max(1,Math.floor((D-(t<500?34:64)-V)/G));Zt(E,"Now",g,V,k,Vi),T(E,U);let Q=w(E,_(),P),z=Q.slice(-Math.min(q,m?7:4)),X=V+U*1.12;z.forEach((Y,de)=>{E.fillStyle=yt,E.globalAlpha=de===z.length-1?1:.35+.5*(de+1)/z.length,E.fillText(Y,g,X+de*G)}),E.globalAlpha=1;let j=z[z.length-1];E.fillStyle=Lt,E.fillRect(g+E.measureText(j).width+(s[s.length-1]===0?U*.24:U*.05),X+(z.length-1)*G-U*.74,3,U*.95),u=[];let fe=m?15:sn,ae=P/fe,me=Math.ceil(sn/fe),Se=t<500||m?26:52,ve=Se+28;for(let Y=0;Y<sn;Y++){let de=g+(Y%fe+.5)*ae,ge=D-(me-1-(Y/fe|0))*ve,Me=a[Y],Ie=Me===Math.max(...a);E.fillStyle=Ie?Lt:Y===p?yt:"rgba(11,12,13,.80)",E.fillRect(de-ae*.28,ge-Math.max(1.5,Me*Se),ae*.56,Math.max(1.5,Me*Se)),Zt(E,Y?Ea[Y]:"\u2423",de,ge+19,m?15:16,Y===p?yt:Vi,"center"),u.push([de,ge,ae,ve])}},hit(E,m){return u.findIndex(([g,P,D,U])=>Math.abs(E-g)<D/2&&m>P-U+24&&m<P+28)},down(E,m){let g=this.hit(E,m);g>=0&&(d=g)},move(E,m){p=n.touch?-1:this.hit(E,m)},out(){p=-1},up(){},type(E){let m=Ea.indexOf(E.toLowerCase()==="'"?"\u2019":E.toLowerCase());return m<0?!1:(s.push(m),M=1.1,A(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:S,peek:()=>({t:i.t,right:i.right,text:_().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var Oh=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[fs,ds,ps,ms,gs,xs,vs,ys]=Oh;function qv(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),M=new Uint8Array(i),I=new Uint8Array(s),y=new Float64Array(s),h=new Float64Array(s),b=new Float64Array(8),C=(A,L)=>{let _=A/n|0,v=(_*t+A-_*n)*2;b[0]=L[v],b[1]=L[v+1],b[2]=L[v+2],b[3]=L[v+3];let T=v+t*2;return b[6]=L[T],b[7]=L[T+1],b[4]=L[T+2],b[5]=L[T+3],v};function S(A,L){L.fill(0);for(let _=0;_<s;_++){let v=C(_,A),T=v+t*2,w=a[_],x=b[0]*w,E=b[1]*w,m=b[2]*w,g=b[3]*w,P=b[4]*w,D=b[5]*w,U=b[6]*w,F=b[7]*w;L[v]+=fs*x+ds*E+ps*m+ms*g+gs*P+xs*D+vs*U+ys*F,L[v+1]+=ds*x+fs*E+ys*m+vs*g+xs*P+gs*D+ms*U+ps*F,L[v+2]+=ps*x+ys*E+fs*m+xs*g+vs*P+ms*D+gs*U+ds*F,L[v+3]+=ms*x+vs*E+xs*m+fs*g+ys*P+ps*D+ds*U+gs*F,L[T+2]+=gs*x+xs*E+vs*m+ys*g+fs*P+ds*D+ps*U+ms*F,L[T+3]+=xs*x+gs*E+ms*m+ps*g+ds*P+fs*D+ys*U+vs*F,L[T]+=vs*x+ms*E+gs*m+ds*g+ps*P+ys*D+fs*U+xs*F,L[T+1]+=ys*x+ps*E+ds*m+gs*g+ms*P+vs*D+xs*U+fs*F}for(let _=0;_<i;_++)M[_]&&(L[_]=0)}function R(A,L){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let w=T/n|0,x=(w*t+T-w*n)*2,E=x+t*2,m=a[T]*Oh[0];for(let g=0;g<4;g++)p[x+g]+=m,p[E+g]+=m}S(o,u);let _=0;for(let T=0;T<i;T++)l[T]=M[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],_+=l[T]*f[T];let v=0;for(;v<A&&_>1e-12;v++){S(d,u);let T=0;for(let m=0;m<i;m++)T+=d[m]*u[m];let w=_/T,x=0;for(let m=0;m<i;m++)o[m]+=w*d[m],l[m]-=w*u[m],f[m]=l[m]/p[m],x+=l[m]*f[m];let E=x/_;_=x;for(let m=0;m<i;m++)d[m]=f[m]+E*d[m];if(v%4===3&&performance.now()>L)break}return v}return{nx:n,ny:e,x:r,u:o,set(A,L,_=.42){c.fill(0),M.fill(0),I.fill(0);let v=he(Math.round(_*e),2,e-3);for(let T=0;T<n;T++)I[v*n+T]=1;for(let T=0;T<=n;T++)c[(v*t+T)*2+1]=1.6/n;for(let[T,w,x]of A){let E=he(Math.round(T*n),1,n-1),m=he(Math.round(w*e),1,e-1);for(let g=-1;g<=1;g++)for(let P=-1;P<=1;P++){let D=((m+g)*t+E+P)*2;x?M[D]=M[D+1]=1:c[D+1]+=.5/9}for(let g=-2;g<2;g++)for(let P=-2;P<2;P++)E+P>=0&&E+P<n&&m+g>=0&&m+g<e&&Math.hypot(P+.5,g+.5)<2&&(I[(m+g)*n+E+P]=1)}for(let T=0;T<i;T++)M[T]&&(o[T]=0);L&&(r.fill(1),o.fill(0))},loosen(A){let L=0;for(let _=0;_<s;_++)L+=r[_];L/=s;for(let _=0;_<s;_++)r[_]=rt(r[_],L,A)},step(A,L,_){let v=performance.now();R(L,v+_);let T=0;for(let m=0;m<s;m++){C(m,o);let g=0;for(let P=0;P<8;P++){let D=0;for(let U=0;U<8;U++)D+=Oh[P*8+U]*b[U];g+=D*b[P]}y[m]=3*r[m]*r[m]*g,y[m]>T&&(T=y[m])}for(let m=0;m<e;m++)for(let g=0;g<n;g++){let P=0,D=0;for(let F=Math.max(0,m-1);F<=Math.min(e-1,m+1);F++)for(let O=Math.max(0,g-1);O<=Math.min(n-1,g+1);O++){let k=1.8-Math.hypot(O-g,F-m),W=F*n+O;k>0&&(P+=k*r[W]*y[W],D+=k)}let U=m*n+g;h[U]=Math.sqrt(P/D/r[U]/(T||1))}let w=0,x=1e3,E=(m,g)=>I[m]?1:he(r[m]*h[m]/g,Math.max(.02,r[m]-.1),Math.min(1,r[m]+.1));for(let m=0;m<34;m++){let g=(w+x)/2,P=0;for(let D=0;D<s;D++)P+=E(D,g);P>A*s?w=g:x=g}for(let m=0;m<s;m++)r[m]=E(m,x);return performance.now()-v}}}function Dd(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,M=.7,I=n.preview?.2:.22,y=n.preview,h=()=>y?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],b=L=>s.set(o,L,M);function C(){o=h(),M=y?.8:p?.66:.7,f=1,u=0,d=I,b(!0)}let S=(L,_)=>[he((L-a[0])/a[2],.03,.97),he((_-a[1])/a[3],.04,.96)],R=(L,_)=>o.findIndex(([v,T])=>Math.hypot(a[0]+v*a[2]-L,a[1]+T*a[3]-_)<30),A=()=>a[1]+M*a[3];return{size(L,_,v){let T=p;e=L,t=_,i=v,p=t>e;let w=y?t*.05:p?136:Math.min(104,t*.24),x=y?t*.05:p?92:62,E=y||p?0:Math.max(24,e*.05);if(a=[E,w,e-E*2,t-w-x],s&&T===p)return;let m=y?2500:n.touch?2300:4200,g=Math.sqrt(a[2]*a[3]/m),P=Math.round(a[2]/g),D=Math.round(a[3]/g);r?.dispose(),s=qv(P,D),r=jn(P+2,D+2),C()},step(L){if(u+=L,f+=(d-f)*(1-Math.exp(-L*.8)),y){let _=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(_-o[2][0])>.02&&(o[2]=[_,.76],b(),s.loosen(.02))}s.step(f,y?14:34,y?2:7)},draw(L){let{nx:_,ny:v,x:T}=s,w=r.v,x=_+2;w.fill(0);for(let P=0;P<v;P++)for(let D=0;D<_;D++)w[(P+1)*x+D+1]=T[P*_+D];let E=a[2]/_,m=a[3]/v;r.paint(L,a[0]-E,a[1]-m,a[2]+E*2,a[3]+m*2,i,{deep:E*1.4,lo:.34,hi:.98,far:E*.9});let g=y?e*.032:n.touch?13:15;for(let[P,D,U]of o)Dt(L,U?"steel":"pearl",a[0]+P*a[2],a[1]+D*a[3],g)},down(L,_){c=R(L,_),c<0&&Math.abs(_-A())<16&&(c=-2),l=[L,_,!1]},move(L,_){if(l&&(Math.hypot(L-l[0],_-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let v=M;if(M=he((_-a[1])/a[3],.12,.9),Math.abs(M-v)<.004){M=v;return}}else{let[v,T]=S(L,_);o[c]=[v,T,o[c][2]]}b(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let L=o.filter(_=>!_[2]).length;c>=0?!o[c][2]&&L>1&&o.splice(c,1):L<7&&o.push(S(l[0],c===-2?A()-12:l[1])),b(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let L=o.filter(_=>!_[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${L} ${L===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:M,left:s.x.reduce((L,_)=>L+_,0)/s.x.length})}}var _s=.1;function Xv(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(_s),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,M=1/36,I=[0,3,4,1,2,7,8,5,6],y=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],b=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(R,A,L,_)=>{let v=1-1.5*(L*L+_*_);R[0][A]=u*v;for(let T=1;T<9;T++){let w=3*(y[T]*L+h[T]*_);R[T][A]=(T<5?p:M)*(v+w+w*w/2)}};for(let R=0;R<i;R++)C(r,R,_s,0),C(a,R,_s,0);function S(){let[R,A,L,_,v,T,w,x,E]=r,[m,g,P,D,U,F,O,k,W]=a,G=[0,0,0,0,0,0,0,0,0],V=0,q=0;for(let z=1;z<e-1;z++)for(let X=1,j=z*n+1;X<n-1;X++,j++){if(l[j])continue;let fe=R[j],ae,me,Se,ve,Y,de,ge,Me;if(f[j]){for(let ye=1;ye<9;ye++)if(l[j+b[ye]]){let Re=r[I[ye]][j];G[ye]=Re,V-=2*Re*y[ye],q-=2*Re*h[ye]}else G[ye]=r[ye][j+b[ye]];ae=G[1],me=G[2],Se=G[3],ve=G[4],Y=G[5],de=G[6],ge=G[7],Me=G[8]}else ae=A[j-1],me=L[j-n],Se=_[j+1],ve=v[j+n],Y=T[j-1-n],de=w[j+1-n],ge=x[j+1+n],Me=E[j-1+n];let Ie=fe+ae+me+Se+ve+Y+de+ge+Me,se=(ae+Y+Me-Se-de-ge)/Ie,Qe=(me+Y+de-ve-ge-Me)/Ie,Oe=1-1.5*(se*se+Qe*Qe),$=Ie*p,Ye=Ie*M,Pe=3*se,H=3*Qe,N=Pe+H,K=Pe-H,te=Pe*Pe/2,le=H*H/2,_e=N*N/2,Te=K*K/2;o[j]=se,c[j]=Qe;let ce=$*(Oe+Pe+te),ue=$*(Oe+H+le),Ee=$*(Oe-Pe+te),He=$*(Oe-H+le),Ae=Ye*(Oe+N+_e),be=Ye*(Oe-K+Te),Be=Ye*(Oe-N+_e),De=Ye*(Oe+K+Te),Je=ae-ce+Se-Ee+Y-Ae+de-be+ge-Be+Me-De,Z=me-ue+ve-He+Y-Ae+de-be+ge-Be+Me-De,we=Y-Ae-de+be+ge-Be-Me+De,oe=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Je*Je+Z*Z+2*we*we)/Ie)));m[j]=fe+(Ie*u*Oe-fe)*oe,g[j]=ae+(ce-ae)*oe,P[j]=me+(ue-me)*oe,D[j]=Se+(Ee-Se)*oe,U[j]=ve+(He-ve)*oe,F[j]=Y+(Ae-Y)*oe,O[j]=de+(be-de)*oe,k[j]=ge+(Be-ge)*oe,W[j]=Me+(De-Me)*oe}for(let z=0;z<n;z++)C(a,z,_s,0),C(a,i-n+z,_s,0);for(let z=1;z<e-1;z++){let X=z*n;C(a,X,_s,0);for(let j=0;j<9;j++)a[j][X+n-1]=a[j][X+n-2];o[X+n-1]=o[X+n-2],c[X+n-1]=c[X+n-2]}d.fx=V,d.fy=q;let Q=r;r=a,a=Q}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:S,fill(R){let A=l.slice();l.fill(0);for(let L=2;L<e-2;L++)for(let _=3;_<n-3;_++){let v=!1;for(let T=0,w=R.length-1;T<R.length;w=T++){let[x,E]=R[T],[m,g]=R[w];E>L!=g>L&&_<(m-x)*(L-E)/(g-E)+x&&(v=!v)}v&&(l[L*n+_]=1)}for(let L=n+1;L<i-n-1;L++){l[L]?o[L]=c[L]=0:A[L]&&(C(r,L,0,0),C(a,L,0,0)),f[L]=0;for(let _=1;_<9;_++)l[L+b[_]]&&(f[L]=1)}},at(R,A){R=he(R,0,n-1.001),A=he(A,0,e-1.001);let L=R|0,_=A|0,v=R-L,T=A-_,w=_*n+L,x=(1-v)*(1-T),E=v*(1-T),m=(1-v)*T,g=v*T;return[o[w]*x+o[w+1]*E+o[w+n]*m+o[w+n+1]*g,c[w]*x+c[w+1]*E+c[w+n]*m+c[w+n+1]*g]}}}var $v=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),Bh={Wing:[$v,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function Fd(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],M=0,I=0,y=0,h=0,b=1,C=n.preview?6:5,S=(_,v)=>r?[t>e?e-v*a:0,_*a]:[_*a,v*a],R=(_,v)=>r?[v/a,(e-_)/a]:[_/a,v/a];function A(){let[_]=c?[c]:Bh[o],v=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:v,w=Math.cos(l),x=Math.sin(l),E=s.W*(n.preview?.36:.32),m=s.H/2,g=_.map(([V,q])=>[E+(V*w-q*x)*T,m+(V*x+q*w)*T]);b=Math.max(...g.map(V=>V[0]))-Math.min(...g.map(V=>V[0])),b=Math.max(b,Math.max(...g.map(V=>V[1]))-Math.min(...g.map(V=>V[1]))),s.fill(g);let P=u.v,D=s.W;P.fill(0);let U=g.map(V=>V[0]),F=g.map(V=>V[1]),O=Math.max(1,Math.min(...U)-6|0),k=Math.min(D-2,Math.max(...U)+7|0),W=Math.max(1,Math.min(...F)-6|0),G=Math.min(s.H-2,Math.max(...F)+7|0);for(let V=W;V<=G;V++)for(let q=O;q<=k;q++){let Q=!1,z=1e9;for(let X=0,j=g.length-1;X<g.length;j=X++){let[fe,ae]=g[X],[me,Se]=g[j],ve=me-fe,Y=Se-ae;ae>V!=Se>V&&q<ve*(V-ae)/Y+fe&&(Q=!Q);let de=he(((q-fe)*ve+(V-ae)*Y)/(ve*ve+Y*Y||1)),ge=q-fe-ve*de,Me=V-ae-Y*de;z=Math.min(z,ge*ge+Me*Me)}z=Math.sqrt(z)*(Q?1:-1),P[r?q*s.H+(s.H-1-V):V*D+q]=he(.42+(z+.6)*.11)}}function L(){let _=n.preview?22:he(Math.round(s.H*.26),20,44);p=Array.from({length:_},(v,T)=>{let w=(T+.5)/_*(s.H-4)+2;return{y:w,pts:Array.from({length:Math.ceil(s.W*.12/1.4)},(x,E)=>[s.W*.12-E*1.4,w]).filter(x=>x[0]>0)}})}return{size(_,v,T){let w=s&&r;e=_,t=v,i=T,r=t>e*1.15;let x=r?t:e,E=r?e:t,m=n.preview?9e3:n.touch?15e3:3e4,g=Math.sqrt(x*E/m);if(s&&w===r&&Math.abs(Math.ceil(x/g)-s.W)<3){a=x/(s.W-1);return}a=g,s=Xv(Math.ceil(x/g)+1,Math.ceil(E/g)+1,n.preview?.518:.512),u?.dispose(),u=jn(r?s.H:s.W,r?s.W:s.H),A(),L()},step(_){if(h+=_,M++,n.preview){let E=.1+.3*Math.max(0,Math.sin(h*.45-.6));Math.abs(E-l)>.02&&(l=E,A())}let v=performance.now(),T=0;for(;T<C&&(T<2||performance.now()-v<9);T++)s.step();let w=.5*_s*_s*b,x=.03;I+=(s.out.fx/w-I)*x,y+=(-s.out.fy/w-y)*x;for(let E of p){for(let m of E.pts){let[g,P]=s.at(m[0],m[1]),[D,U]=s.at(m[0]+g*T/2,m[1]+P*T/2);m[0]+=D*T,m[1]+=U*T}for((!E.pts.length||E.pts[E.pts.length-1][0]>1.3)&&E.pts.push([0,E.y]);E.pts.length&&E.pts[0][0]>s.W-1.5;)E.pts.shift();for(let m=E.pts.length-1;m>0;m--){let g=E.pts[m],P=E.pts[m-1];if(s.solid[(g[1]+.5|0)*s.W+(g[0]+.5|0)]){P&&(P[2]=1),E.pts.splice(m,1),E.pts[m]&&(E.pts[m][2]=1);continue}if(g[2])continue;let D=Math.hypot(g[0]-P[0],g[1]-P[1]);D>9?g[2]=1:D>2.4&&E.pts.length<(n.preview?260:560)&&E.pts.splice(m,0,[(g[0]+P[0])/2,(g[1]+P[1])/2])}E.pts.length>640&&E.pts.shift()}},draw(_){let v=n.preview?1:1.25,T=(p.length-1)/2;if(_.lineJoin=_.lineCap="round",p.forEach((E,m)=>{let g=Math.abs(m-T)<1.1;_.strokeStyle=g?Lt:"rgba(11,12,13,.62)",_.lineWidth=g?v*1.5:v,_.beginPath(),E.pts.forEach((P,D)=>{let[U,F]=S(P[0],P[1]);D&&!P[2]?_.lineTo(U,F):_.moveTo(U,F)}),_.stroke()}),!n.preview){let E=t>e,m=0,g=E?0:-20,P=E?250:270,D=E?200:170;_.save(),_.globalCompositeOperation="destination-out",_.translate(m,g),_.scale(P,D);let U=_.createRadialGradient(.3,E?.52:.44,0,.3,E?.52:.44,.62);U.addColorStop(0,"#000"),U.addColorStop(.55,"#000"),U.addColorStop(1,"#0000"),_.fillStyle=U,_.fillRect(-.4,0,1.6,1.2),_.restore()}let w=r?e-(s.H-1)*a-a/2:-a/2,x=-a/2;u.paint(_,w,x,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&di(_,d,yt,3)},down(_,v){let[T,w]=R(_,v),x=s.W*.32,E=s.H/2;Math.hypot(T-x,w-E)<b*.62?f=[Math.atan2(w-E,T-x),l,T,w]:d=[[_,v]]},move(_,v){if(f){let[,T]=R(_,v),w=he(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(w-l)>.012&&(l=w,A())}else if(d){let T=d[d.length-1];Math.hypot(_-T[0],v-T[1])>5&&d.push([_,v])}},up(){f=null;let _=d;if(d=null,!_)return;let v=_.map(([D,U])=>R(D,U)),T=v.map(D=>D[0]),w=v.map(D=>D[1]),x=Math.max(...T)-Math.min(...T),E=Math.max(...w)-Math.min(...w);if(Math.min(x,E)<5||v.length<8)return n.tell?.("Draw a closed shape",2500);let m=Math.min(1,s.W*.4/x,s.H*.6/E),g=(Math.max(...T)+Math.min(...T))/2,P=(Math.max(...w)+Math.min(...w))/2;c=v.map(([D,U])=>[(D-g)*m,(U-P)*m]),l=0,A()},key(_,v){if(v){if(_==="ArrowUp"||_==="ArrowRight")l=he(l+.05,-1.2,1.2);else if(_==="ArrowDown"||_==="ArrowLeft")l=he(l-.05,-1.2,1.2);else return;A()}},more:()=>[[c?"Yours":o,()=>{let _=Object.keys(Bh);o=c?_[0]:_[(_.indexOf(o)+1)%_.length],c=null,l=Bh[o][1],A()}]],read:()=>[Math.max(0,I).toFixed(2),`drag. Lift: ${y.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:I,lift:y,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function Yv(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,b)=>{b?t.set(h,b):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let b=20+18*Math.sqrt(h);d(e-h,Math.round(b*(.5+n()))),d(e+h,-Math.round(b*(.5+n())))}function p(h,b){let C=o,S=b,R=0;for(let A=0;A<400&&S>0;A++){u();let L=h>0?s:i,_=Math.abs(f(L)),v=Math.min(_,S);if(!v)break;d(L,f(L)+h*v),S-=v,R+=v*L,o=L,l.push([L,h*v])}return u(),{got:b-S,price:R/Math.max(1,b-S),from:C,to:o}}function M(h,b,C){(h>0?b>=s:b<=i)||(d(b,f(b)+h*C),h>0?i=Math.max(i,b):s=Math.min(s,b))}function I(h){c+=h,l=[],a+=vn(n)*5.5*Math.sqrt(h),r+=(-r*.5+vn(n)*.9/Math.sqrt(h)*.55)*h;let b=(i+s)/2;for(let C=y(420*h);C>0;C--){let S=n()<.5+he((a-b)*.006,-.2,.2)?1:-1,R=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),A=n()<.015&&R>6;M(S,S>0?s-R:i+R,A?260+n()*500|0:4+n()*26|0)}for(let[C,S]of t){let R=Math.abs(C-b);R>130?t.delete(C):n()<h*(.3+R*.004)&&d(C,Math.trunc(S*n()*.9))}for(let C=y(30*h*(1+Math.abs(r)*.9));C>0;C--){let S=.5+.34*Math.tanh(r*.9+(a-b)*.035);p(n()<S?1:-1,8+Math.exp(vn(n)*.9+3)|0)}u()}let y=h=>{let b=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+vn(n)*Math.sqrt(h)));let S=n();for(;S>C;)b++,S*=n();return b};return{step:I,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function Nd(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],M=[],I=0,y=1e4,h=0,b=90,C=0,S=0,R=60,A=new Map,L=At(n.preview?12:Date.now()&65535),_=n.preview?.1:.075,v=g=>`$${(g/100).toFixed(2)}`,T=()=>{s=Yv(L),p=[],M=[],A.clear();for(let g=0;g<40;g++)s.step(.1);if(u=y=s.mid,o)for(let g=0;g<o;g++)E()},w=()=>Math.ceil(R);function x(g){let P=1-Math.exp(-g*5);for(let[D,U]of s.book){let F=Math.abs(U),O=A.get(D)||0;A.set(D,O+(F-O)*P)}for(let[D,U]of A)s.book.has(D)||(U<1?A.delete(D):A.set(D,U*(1-P)))}function E(){s.step(_),x(_);let g=Math.floor(s.mid-75),P=new Uint8Array(150);for(let F=0;F<150;F++){let O=A.get(g+F)||0;P[F]=Math.round(255*(1-Math.exp(-O/420)))}let D=0,U=0;for(let[,F]of s.trades)F>0?D+=F:U-=F;p.push({lo:g,c:P,p:y+=(s.mid-y)*.45,bid:s.bid,ask:s.ask,buy:D,sell:U}),p.length>o+2&&(p.shift(),M=M.filter(F=>--F.i>0))}function m(g){let P=s.mid,D=s.take(g,900);if(!D.got)return;M.push({i:p.length-1,p:D.to,side:g});let U=Math.max(1,Math.round(Math.abs(s.mid-P)));n.tell?.(`You ${g>0?"bought":"sold"} ${D.got} at ${v(D.price)} on average. That moved the price ${U} ${U===1?"cent":"cents"}`,5e3)}return{size(g,P,D){e=g,t=P,i=D;let U=n.preview;for(b=U?e*.17:t>e?92:168,C=U?0:t>e?148:t<500?78:132,S=U?0:58,R=U||t<500?34:52,l=(t-C-S)/R,c=U?3:t>e?2.5:4,o=Math.ceil((e-b)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):E()}for(;p.length>o+2;)p.shift()},step(g){for(I+=g,d+=g;d>_;)d-=_,E();u+=(s.mid-u)*(1-Math.exp(-g*1.4))},draw(g){let P=t-C-S,D=z=>C+P/2-(z-u)*l,U=p.length,F=d/_,O=z=>e-b-(U-1-z+F)*c,k=Math.floor(u-75),W=a.createImageData(o+1,600),G=W.data;for(let z=Math.max(0,U-o-1),X=o+1-(U-z);z<U;z++,X++){let{lo:j,c:fe}=p[z];if(!(X<0))for(let ae=0;ae<150;ae++){let me=k+149-ae-j;if(me<0||me>149)continue;let Se=fe[me]*.62;for(let ve=0;ve<3;ve++){let Y=((ae*4+ve)*(o+1)+X)*4;G[Y]=11,G[Y+1]=12,G[Y+2]=13,G[Y+3]=Se}}}a.putImageData(W,0,0),g.save(),g.beginPath(),g.rect(0,C,e-b,P),g.clip(),g.imageSmoothingEnabled=!1,g.drawImage(r,O(U-1)-o*c,D(k+149)-l/2,(o+1)*c,150*l),g.imageSmoothingEnabled=!0;let V=n.preview?1.8:2.4;for(let[z,X]of[["rgba(246,246,244,.9)",V*3],[Lt,V]]){g.strokeStyle=z,g.lineWidth=X,g.lineJoin="round",g.beginPath();for(let j=0;j<U;j++){let fe=O(j)+c/2,ae=D(p[j].p);j?g.lineTo(fe,ae):g.moveTo(fe,ae)}g.lineTo(e-b,D(y)),g.stroke()}for(let z of M){let X=O(z.i)+c/2,j=D(p[z.i].p);g.fillStyle="#fff",g.strokeStyle=yt,g.lineWidth=2,g.beginPath(),g.arc(X,j,6,0,7),g.fill(),g.stroke()}g.restore();let q=e-b+(n.preview?6:10),Q=b-(n.preview?8:t>e?58:88);for(let[z,X]of A){let j=D(z);if(j<C||j>C+P)continue;let fe=Q*(1-Math.exp(-X/420));g.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",g.fillRect(q,j-l/2+.75,fe,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,X=10;for(let me=Math.ceil((u-R/2+2)/X)*X;me<u+R/2-1;me+=X)Math.abs(me-y)>3&&Zt(g,v(me),e-(t>e?8:18),D(me)+z*.35,z,Vi,"right");let j=D(y);g.fillStyle=Lt;let fe=t>e?50:66,ae=z+10;g.beginPath(),g.roundRect?g.roundRect(e-fe-(t>e?3:10),j-ae/2,fe,ae,4):g.rect(e-fe-10,j-ae/2,fe,ae),g.fill(),Zt(g,v(y),e-(t>e?8:18),j+z*.35,z,"#fff","right")}},key(g,P){P&&(g==="ArrowUp"&&m(1),g==="ArrowDown"&&m(-1))},more:()=>[["Buy 900",()=>m(1)],["Sell 900",()=>m(-1)]],read:()=>{let g=s.ask-s.bid;return[v(y),`buyers and sellers are ${g} ${g===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:M.length})}}var Zv=Uint16Array.from({length:65536},(n,e)=>Zn.toHalfFloat((e-32768)/4096)),zh=n=>Zv[n<=-8?0:n>=7.99?65535:n*4096+32768|0],Jv=.105,Ud=[.55,.75];function kd(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,M=null,I=!1,y=1.2,h=null,b=null,C=null,S=null,R=null,A=At(4),L=Array.from({length:7},(P,D)=>{let U=[.5,1.9,3.3,4.4,5.6,.1,2.6][D],F=[10,13.5,12,17,15,24,29][D];return{x:Math.cos(U)*F,y:Math.sin(U)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:D*1.7}}),_,v,T,w;function x(P,D,U,F){let O=P/f,k=D/f,W=Math.max(1.5,U/f),G=Math.ceil(W*2.2);for(let V=Math.max(1,k-G|0);V<Math.min(r-1,k+G);V++)for(let q=Math.max(1,O-G|0);q<Math.min(s-1,O+G);q++){let Q=((q-O)**2+(V-k)**2)/(W*W);Q<5&&(o[V*s+q]+=F*Math.exp(-Q)*(1-Q*.55))}}function E(){let P=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([D,U,F,O])=>({k:D,x:U*e,y:F*t,r:O*P*(n.preview?1.15:1),vx:0,vy:0}))}function m(P){if(R===P)return;R=P;let D=n.preview?150:n.touch?170:260,U=new Xt(1,1,D,Math.round(D*t/e));b=new Ct(8,8,{type:Tt,depthBuffer:!1});let F={T:{value:null},size:{value:new je},deep:{value:1}};h=new qt;let O=new mt(U,new Et({depthTest:!1,depthWrite:!1,side:fn,transparent:!0,blending:rs,blendEquation:ui,blendSrc:fi,blendDst:fi,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Ar} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:"precision highp float;varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);o=abs(ax.x*ay.y-ax.y*ay.x);n=abs(bx.x*by.y-bx.y*by.x);gl_FragColor=vec4(min(o/max(n,1e-4),14.));}"}));O.frustumCulled=!1,h.add(O);let k={...F,C:{value:b.texture},B:{value:[0,1,2].map(()=>new bt)},tile:{value:100},unit:{value:1}};S=new qt;let W=new mt(new Xt(2,2),new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:k,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Ar} ${Nl} ${Ul}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      vec3 light(vec2 f){vec2 s=f/size,d=vec2(deep*.010)/size;return vec3(texture2D(C,s-d).r,texture2D(C,s).r,texture2D(C,s+d).r);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${Ud[0]},${Ud[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.62+.05)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);col+=vec3(1.,.99,.97)*room(r,.6)*F*.85;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,S.add(W),S.u=k}let g=(P,D)=>{let U=he(P/f|0,1,s-2),F=he(D/f|0,1,r-2),O=F*s+U;return[c[O*4+4]-c[O*4-4],c[(O+s)*4]-c[(O-s)*4]]};return{size(P,D,U){let F=e,O=t;e=P,t=D,i=U;let k=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/k),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new Jn(new Uint16Array(s*r*4),s,r,on,Tt),l.minFilter=l.magFilter=Mt,[_,v]=[0,1].map(()=>L.map(()=>new Float32Array(s))),[T,w]=[0,1].map(()=>L.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/O;else E();R=null,b?.dispose()},step(P){d+=P;let D=n.preview?3:2;d>y&&(y=d+(I?.05+A()*.08:n.preview?1.6+A()*2:3+A()*3),(I||n.preview)&&x(A()*e,A()*t,Math.min(e,t)*(I?.012:.03),I?-.42:-.24));for(let V=0;V<D;V++){for(let q=1;q<r-1;q++)for(let Q=1,z=q*s+1;Q<s-1;Q++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let q=0;q<a.length;q++)a[q]+=o[q];for(let q=0;q<s;q++)a[q]=a[q+s],a[(r-1)*s+q]=a[(r-2)*s+q];for(let q=0;q<r;q++)a[q*s]=a[q*s+1],a[q*s+s-1]=a[q*s+s-2]}let U=Math.max(e,t);L.forEach((V,q)=>{for(let Q=0;Q<s;Q++){let z=V.x*Q*f/U*1.7-V.s*d+V.p;_[q][Q]=Math.sin(z)*V.a,v[q][Q]=Math.cos(z)*V.a}for(let Q=0;Q<r;Q++){let z=V.y*Q*f/U*1.7;T[q][Q]=Math.sin(z),w[q][Q]=Math.cos(z)}});let F=0;for(let V=0;V<a.length;V+=7)F+=a[V];F/=a.length/7;for(let V=0,q=0;V<r;V++)for(let Q=0;Q<s;Q++,q++){let z=a[q]-F;for(let X=0;X<7;X++)z+=_[X][Q]*w[X][V]+v[X][Q]*T[X][V];c[q*4]=z}let O=26/(U/f)*10,k=l.image.data,W=U/f/100*.56;for(let V=0,q=0;V<r;V++)for(let Q=0;Q<s;Q++,q++){let z=Q?q-1:q,X=Q<s-1?q+1:q,j=V?q-s:q,fe=V<r-1?q+s:q;k[q*4]=zh(c[q*4]),k[q*4+1]=zh((c[X*4]-c[z*4])*W),k[q*4+2]=zh((c[fe*4]-c[j*4])*W)}l.needsUpdate=!0;let G=Math.min(e,t);u.forEach((V,q)=>{if(q===p&&M){let z=V.x,X=V.y;V.x+=(M[0]-V.x)*Math.min(1,P*14),V.y+=(M[1]-V.y)*Math.min(1,P*14),V.vx=(V.x-z)/P,V.vy=(V.y-X)/P}else{let[z,X]=g(V.x,V.y);V.vx+=-z*W*G*1.5*P,V.vy+=-X*W*G*1.5*P;let j=Math.exp(-P*.9);V.vx*=j,V.vy*=j,V.x+=V.vx*P,V.y+=V.vy*P}V.x<V.r&&(V.x=V.r,V.vx=Math.abs(V.vx)*.6),V.x>e-V.r&&(V.x=e-V.r,V.vx=-Math.abs(V.vx)*.6),V.y<V.r&&(V.y=V.r,V.vy=Math.abs(V.vy)*.6),V.y>t-V.r&&(V.y=t-V.r,V.vy=-Math.abs(V.vy)*.6);let Q=Math.hypot(V.vx,V.vy);if(Q>G*.05){let z=Math.min(1,Q/G)*.1;x(V.x+V.vx/Q*V.r*.8,V.y+V.vy/Q*V.r*.8,V.r*.55,z),x(V.x-V.vx/Q*V.r*.8,V.y-V.vy/Q*V.r*.8,V.r*.55,-z)}for(let z of u){if(z===V)continue;let X=z.x-V.x,j=z.y-V.y,fe=Math.hypot(X,j)||1,ae=V.r+z.r-fe;if(ae>0){let me=X/fe,Se=j/fe;V.x-=me*ae/2,V.y-=Se*ae/2,z.x+=me*ae/2,z.y+=Se*ae/2;let ve=(V.vx-z.vx)*me+(V.vy-z.vy)*Se;ve>0&&(V.vx-=me*ve*.9,V.vy-=Se*ve*.9,z.vx+=me*ve*.9,z.vy+=Se*ve*.9)}}})},draw(P){let D=Math.round(e*i),U=Math.round(t*i),F=Ti(D,U);if(!F){P.fillStyle="#b9d3d6",P.fillRect(0,0,e,t);for(let G of u)$t(P,G.k,G.x,G.y,G.r);return}m(F);let O=S.u,k=Math.max(e,t),W=n.preview?.8:Math.min(1,1100/D);b.setSize(Math.round(D*W),Math.round(U*W)),O.T.value=l,O.size.value.set(D,U),O.deep.value=k*Jv*i*(n.preview?1.1:.8),O.tile.value=Math.min(e,t)*i/(n.preview?3:5),O.unit.value=Math.max(1,i*.9),u.forEach((G,V)=>O.B.value[V].set(G.x*i,G.y*i,G.r*i,0)),F.r.setRenderTarget(b),F.r.clear(),F.r.render(h,F.cam),Ai(F,S,P,D,U,0,0,e,t);for(let G of u)$t(P,G.k,G.x,G.y,G.r)},down(P,D){M=[P,D],p=u.findIndex(U=>Math.hypot(U.x-P,U.y-D)<U.r+14),p<0&&x(P,D,Math.min(e,t)*.034,-.42)},move(P,D){let U=M||[P,D],F=Math.hypot(P-U[0],D-U[1]);p<0&&F>1&&F<300&&x(P,D,Math.min(e,t)*.026,-Math.min(.11,F*.005)),M=[P,D]},up(){p=-1,n.touch&&(M=null)},out(){p<0&&(M=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],E()},redo:"Calm",more:()=>[[I?"Stop the rain":"Rain",()=>{I=!I,y=d}]],dispose(){l?.dispose(),b?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(P=>[P.x|0,P.y|0]),rain:I,top:a.reduce((P,D)=>Math.max(P,Math.abs(D)),0)})}}var Ta=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function Od(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,M=0,I=null,y=!1,h=[0,0],b=10,C=0,S=At(12);function R(v,T,w){let x=v/u,E=T/u;for(let m=Math.max(1,E-w|0);m<=Math.min(a-2,E+w);m++)for(let g=Math.max(1,x-w|0);g<=Math.min(r-2,x+w);g++)if((g-x)**2+(m-E)**2<=w*w){let P=m*r+g;c[P]=.5+S()*.1,o[P]=.35}}function A(){o.fill(1),c.fill(0),h=[e/2,t/2];for(let v=0;v<9;v++){let T=v/9*6.2832+S()*.5;R(h[0]+Math.cos(T)*b*(1.5+S()*.5),h[1]+Math.sin(T)*b*(1.5+S()*.5),2.6)}M=0}function L(){let[,v,T]=Ta[p],w=v+T;for(let x=1;x<a-1;x++){let E=x*r+1;for(let m=1;m<r-1;m++,E++){let g=o[E],P=c[E],D=g*P*P;l[E]=g+.208*(o[E-1]+o[E+1]+o[E-r]+o[E+r]-4*g)-D+v*(1-g),f[E]=P+.104*(c[E-1]+c[E+1]+c[E-r]+c[E+r]-4*P)+D-w*P}}for(let x=0;x<r;x++)l[x]=l[(a-1)*r+x]=1,f[x]=f[(a-1)*r+x]=0;for(let x=0;x<a;x++)l[x*r]=l[x*r+r-1]=1,f[x*r]=f[x*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function _(){let v=h[0]/u,T=h[1]/u,w=b/u*1.75;for(let x=Math.max(1,T-w|0);x<=Math.min(a-2,T+w);x++)for(let E=Math.max(1,v-w|0);E<=Math.min(r-2,v+w);E++){let m=Math.hypot(E-v,x-T)/w;if(m<1){let g=x*r+E,P=m<.72?0:(m-.72)/.28;c[g]*=.75+.25*P}}}return{size(v,T,w){let x=n.preview?0:T>v?148:108,E=!n.preview&&T<500?34:n.preview?0:54;if(r&&Math.abs(v-e)+Math.abs(T-x-E-t)<4){s=w;return}e=v,t=T-x-E,i=x,s=w;let m=n.preview?11500:n.touch?19e3:4e4;if(u=Math.sqrt(e*t/m),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),b=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=jn(r,a),A(),n.preview)for(let g=0;g<1500;g++)L(),_()},step(v){M+=v;let T=n.preview?7:n.touch?9:12;for(let x=0;x<T;x++)L();_(),I&&y==="draw"&&R(I[0],I[1],2.6),n.preview&&M>34&&(p=(p+1)%3,A());let w=0;for(let x=0;x<c.length;x+=5)c[x]>.16&&w++;C=w*5/c.length},draw(v){let T=d.v;for(let w=0;w<T.length;w++)T[w]=c[w]*2.3;d.paint(v,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),Dt(v,"steel",h[0],h[1]+i,b)},down(v,T){T-=i,Math.hypot(v-h[0],T-h[1])<b+14?y="stone":(y="draw",I=[v,T])},move(v,T){if(T-=i,y==="stone")h=[he(v,b,e-b),he(T,b,t-b)];else if(y==="draw"){let w=I,x=Math.hypot(v-w[0],T-w[1]),E=Math.ceil(x/(u*3));for(let m=1;m<=E;m++)R(w[0]+(v-w[0])*m/E,w[1]+(T-w[1])*m/E,2.6);I=[v,T]}},up(){y=!1,I=null},read:()=>[Math.round(C*100)+"%","of the dish covered"],restart:A,redo:"Clear",more:()=>[[Ta[(p+1)%Ta.length][0],()=>{p=(p+1)%Ta.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:C,kind:Ta[p][0],bad:c.some(v=>!(v>-1&&v<2))})}}function zd(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,M=0,I=0,y=0,h=null,b=4,C=1,S,R=0,A=At(21),L=new Int32Array(8),_=new Float32Array(8),v=null;function T(){for(let x=0;x<i;x++){let E=A()*6.2832,m=Math.sqrt(A())*C*.22;s[x]=e/2+Math.cos(E)*m,r[x]=t/2+Math.sin(E)*m,a[x]=.3+A()*.4,o[x]=C*.24,c[x]=(A()-.5)*C*.1,l[x]=0}}function w(){if(v)return v;v=document.createElement("canvas"),v.width=v.height=64;let x=v.getContext("2d"),E=x.createRadialGradient(32,32,0,32,32,32);for(let[m,g]of[[0,.34],[.4,.21],[.7,.07],[1,0]])E.addColorStop(m,`rgba(12,13,18,${g})`);return x.fillStyle=E,x.fillRect(0,0,64,64),v}return{size(x,E){let m=e,g=t,P=i;e=x,t=E,C=Math.min(Math.max(e,t*1.1),t*1.6);let D=n.preview?260:n.touch?420:900;if(b=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,D!==P)i=D,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),S=Array.from({length:i},(U,F)=>F),T();else for(let U=0;U<i;U++)s[U]*=e/m,r[U]*=t/g;p=C*.055,M=Math.ceil(e/p)+2,I=Math.ceil(t/p)+2,u=new Int32Array(M*I)},step(x){y+=x;let E=C*.27,m=e/2+Math.sin(y*.37)*e*.24+Math.sin(y*.91)*e*.06,g=t/2+Math.sin(y*.53+1)*t*.2,P=.5+.3*Math.sin(y*.61),D=h||(n.preview&&y%13>9.5?[e*((y%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(y/13)*2.4)**2)]:null),U=C*(n.preview?.17:.13),F=b*4.7;u.fill(-1);for(let k=0;k<i;k++){let W=he(r[k]/p|0,0,I-1)*M+he(s[k]/p|0,0,M-1);d[k]=u[W],u[W]=k}let O=0;for(let k=0;k<i;k++){let W=0,G=he(s[k]/p|0,0,M-1),V=he(r[k]/p|0,0,I-1);for(let ge=Math.max(0,V-1);ge<=Math.min(I-1,V+1);ge++)for(let Me=Math.max(0,G-1);Me<=Math.min(M-1,G+1);Me++){let Ie=0;for(let se=u[ge*M+Me];se>=0&&Ie<26;se=d[se]){if(se===k)continue;Ie++;let Qe=s[se]-s[k],Oe=r[se]-r[k],$=(a[se]-a[k])*C*.3,Ye=Qe*Qe+Oe*Oe+$*$;if(W<7||Ye<_[W-1]){let Pe=W<7?W++:6;for(;Pe>0&&_[Pe-1]>Ye;)_[Pe]=_[Pe-1],L[Pe]=L[Pe-1],Pe--;_[Pe]=Ye,L[Pe]=se}}}let q=0,Q=0,z=0;if(W){let ge=0,Me=0,Ie=0,se=0,Qe=0,Oe=0;for(let $=0;$<W;$++){let Ye=L[$],Pe=Math.sqrt(_[$])||1;if(ge+=s[Ye],Me+=r[Ye],Ie+=a[Ye],se+=o[Ye],Qe+=c[Ye],Oe+=l[Ye],Pe<F){let H=(1-Pe/F)*C*3.4;q-=(s[Ye]-s[k])/Pe*H,Q-=(r[Ye]-r[k])/Pe*H,z-=Math.sign(a[Ye]-a[k])*(1-Pe/F)*2.6}}q+=(ge/W-s[k])*5+(se/W-o[k])*4.2,Q+=(Me/W-r[k])*5+(Qe/W-c[k])*4.2,z+=(Ie/W-a[k])*3+(Oe/W-l[k])*3}let X=m-s[k],j=g-r[k],fe=Math.hypot(X,j)||1;q+=X/fe*Math.min(fe,C*.35)*1.05,Q+=j/fe*Math.min(fe,C*.35)*1.05,z+=(P-a[k])*1.4,O+=fe;let ae=0;if(D){let ge=s[k]-D[0],Me=r[k]-D[1],Ie=Math.hypot(ge,Me)||1;Ie<U&&(ae=1-Ie/U,q+=ge/Ie*ae*C*8,Q+=Me/Ie*ae*C*8,z+=(a[k]>.5?1:-1)*ae*5)}f[k]=Math.max(f[k]*Math.exp(-x*1.6),ae);let me=(s[k]-e/2)/(e*.43),Se=(r[k]-t/2)/(t*.4),ve=Math.hypot(me,Se);if(ve>.86){let ge=(ve-.86)*C*9/ve;q-=me*ge,Q-=Se*ge}o[k]+=(q+(A()-.5)*C*.6)*x,c[k]+=(Q+(A()-.5)*C*.6)*x,l[k]=he((l[k]+z*x)*.99,-.8,.8);let Y=Math.hypot(o[k],c[k])||1,de=he(Y,E*.7,E*(1.35+f[k]*.9))/Y;o[k]*=de,c[k]*=de}for(let k=0;k<i;k++)s[k]=he(s[k]+o[k]*x,1,e-1),r[k]=he(r[k]+c[k]*x,1,t-1),a[k]=he(a[k]+l[k]*x,.02,1);R=O/i/C,h&&(h[2]=(h[2]||0)+x),Bd.f=D},draw(x){let E=w();S.sort((g,P)=>a[g]-a[P]);for(let g of S){let P=b*(.62+a[g]*.95),D=b*(1+a[g]*6.5),U=P*(1.5+a[g]*1.5);x.globalAlpha=1-a[g]*.55,x.drawImage(E,s[g]+D*.62-U,r[g]+D-U,U*2,U*2)}x.globalAlpha=1;for(let g of S)$t(x,"black",s[g],r[g],b*(.62+a[g]*.95));let m=Bd.f;if(m&&(h||n.preview)){let g=b*2.6,P=g*2;x.drawImage(E,m[0]+g*1.1-P,m[1]+g*1.7-P,P*2,P*2),$t(x,"steel",m[0],m[1],g)}},down(x,E){h=[x,E,0]},move(x,E){(h||!n.touch)&&(h=[x,E,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:R,bad:s.some(x=>!(x>=0&&x<=e))})}}var Bd={};var Aa=56,Hd=["Prism","Drop","Lens","Block"],Kv=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<Aa;i++){let s=400+290*(i+.5)/Aa,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function Vd(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,M=null,I=null,y=0,h=[],b=!1,C=Aa*(n.preview?14:22)*7;function S(){let v=o;if(b=!1,s===0){let T=v*.27;h=[0,1,2].map(w=>[Math.cos(-Math.PI/2+w*2.0944)*T,Math.sin(-Math.PI/2+w*2.0944)*T])}else if(s===3){let T=v*.105,w=v*.25;h=[[-T,-w],[T,-w],[T,w],[-T,w]]}else if(s===1)b=!0,h=Array.from({length:120},(T,w)=>{let x=w/120*6.2832;return[Math.cos(x)*v*.21,Math.sin(x)*v*.21]});else{b=!0;let T=v*.4,w=v*.25,x=Math.sqrt(T*T-w*w),E=Math.asin(w/T);h=[];for(let m=0;m<60;m++){let g=-E+2*E*m/60;h.push([Math.cos(g)*T-x,Math.sin(g)*T])}for(let m=0;m<60;m++){let g=-E+2*E*m/60;h.push([x-Math.cos(g)*T,-Math.sin(g)*T])}}}function R(v,T,w,x){let E=1e9,m=0,g=0,P=Math.cos(a),D=Math.sin(a),U=h.length,F=(v-r[0]*e)*P+(T-r[1]*t)*D,O=-(v-r[0]*e)*D+(T-r[1]*t)*P,k=w*P+x*D,W=-w*D+x*P;for(let V=0;V<U;V++){let q=h[V],Q=h[(V+1)%U],z=Q[0]-q[0],X=Q[1]-q[1],j=k*X-W*z;if(Math.abs(j)<1e-9)continue;let fe=((q[0]-F)*X-(q[1]-O)*z)/j,ae=((q[0]-F)*W-(q[1]-O)*k)/j;if(fe>.02&&fe<E&&ae>=0&&ae<=1)if(E=fe,b&&s===1)m=q[0]+z*ae,g=q[1]+X*ae;else if(b){let me=o*.4,Se=Math.sqrt(me*me-(o*.25)**2),ve=V<60?1:-1;m=q[0]+z*ae+ve*Se,g=q[1]+X*ae}else m=X,g=-z}if(E>1e8)return null;let G=Math.hypot(m,g);return m/=G,g/=G,[E,m*P-g*D,m*D+g*P]}function A(){let v=d.attributes.position.array,T=d.attributes.color.array,w=d.attributes.side.array,x=C/Aa/7,E=o*(s===0?.02:s===3?.03:.2),m=s===0||s===3?o*.0042:o*.0032,g=0,P=e+t,D=t*(n.preview||t>e?.5:.52),U=(F,O,k,W,G,V)=>{if(g>=C)return;let q=k-F,Q=W-O,z=Math.hypot(q,Q)||1,X=-Q/z*m,j=q/z*m;for(let fe=0;fe<4;fe++){let ae=fe<2,me=fe%2?1:-1,Se=g*4+fe;v[Se*3]=(ae?F:k)+X*me,v[Se*3+1]=(ae?O:W)+j*me,w[Se]=me;for(let ve=0;ve<3;ve++)T[Se*3+ve]=G[ve]*V}g++};for(let F=0;F<x;F++){let O=((F+.5)/x-.5)*E,k=Math.exp(-1.6*((F+.5)/x*2-1)**2)*21/x;for(let W=0;W<Aa;W++){let[G,V]=Kv[W],q=[[-20,D+O+((W*7+F*3)%11/11-.5)*E/x,1,0,k,!1,0]];for(;q.length;){let[Q,z,X,j,fe,ae,me]=q.pop(),Se=R(Q,z,X,j);if(!Se){U(Q,z,Q+X*P,z+j*P,V,fe);continue}let ve=Q+X*Se[0],Y=z+j*Se[0];if(U(Q,z,ve,Y,V,fe*(ae?.75:1)),me>4)continue;let[,de,ge]=Se,Me=-(X*de+j*ge);Me<0&&(de=-de,ge=-ge,Me=-Me);let Ie=ae?G:1/G,se=Ie*Ie*(1-Me*Me),Qe=X+2*Me*de,Oe=j+2*Me*ge;if(se>=1){q.push([ve,Y,Qe,Oe,fe,ae,me+1]);continue}let $=Math.sqrt(1-se),Ye=ae?G:1,Pe=ae?1:G,H=((Ye*Me-Pe*$)/(Ye*Me+Pe*$))**2,N=((Ye*$-Pe*Me)/(Ye*$+Pe*Me))**2,K=(H+N)/2;fe*K>k*.018&&q.push([ve,Y,Qe,Oe,fe*K*.6,ae,me+1]),q.push([ve,Y,Ie*X+(Ie*Me-$)*de,Ie*j+(Ie*Me-$)*ge,fe*(1-K),!ae,me+1])}}}y=g,d.setDrawRange(0,g*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function L(v){if(I===v)return;I=v,d=new xn,d.setAttribute("position",new gn(new Float32Array(C*12),3)),d.setAttribute("color",new gn(new Float32Array(C*12),3)),d.setAttribute("side",new gn(new Float32Array(C*4),1));let T=new Uint32Array(C*6);for(let g=0;g<C;g++)T.set([g*4,g*4+1,g*4+2,g*4+2,g*4+1,g*4+3],g*6);d.setIndex(new gn(T,1));let w={value:new je(1,1)};u=new qt;let x=new mt(d,new Et({depthTest:!1,depthWrite:!1,side:fn,transparent:!0,blending:rs,blendEquation:ui,blendSrc:fi,blendDst:fi,uniforms:{size:w},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));x.frustumCulled=!1,u.add(x),M=new Ct(8,8,{type:Tt,depthBuffer:!1,generateMipmaps:!0,minFilter:dn});let E={L:{value:M.texture},size:w,at:{value:new ee},S:{value:1},kind:{value:0},px:{value:1}};p=new qt,p.u=E;let m=new mt(new Xt(2,2),new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:E,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));m.frustumCulled=!1,p.add(m),f=!0}let _=v=>{s=v,S(),a=[.12,0,0,.5][v],r=[e>t?.42:.44,.5],v===0&&(r[1]=.5+o*.045/t),f=!0};return{size(v,T,w){e=v,t=T,i=w,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),_(s),I=null,M?.dispose(),d?.dispose()},step(v){c+=v,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(v){let T=Math.round(e*i),w=Math.round(t*i),x=Ti(T,w);if(!x){v.fillStyle="#0b0c0d",v.fillRect(0,0,e,t),n.preview||(v.fillStyle="#c9ccce",v.font='400 18px "Inter Tight",system-ui,sans-serif',v.textAlign="center",v.fillText("This piece needs 3D graphics,",e/2,t/2-12),v.fillText("and this browser has them off.",e/2,t/2+12),v.textAlign="left");return}L(x);let E=p.u;E.size.value.set(e,t),E.at.value.set(r[0]*e,r[1]*t,a),E.S.value=o,E.kind.value=s,E.px.value=1/i,(f||M.width!==T)&&(f=!1,M.setSize(T,w),A(),x.r.setRenderTarget(M),x.r.clear(),x.r.render(u,x.cam)),Ai(x,p,v,T,w,0,0,e,t)},down(v,T){let w=v-r[0]*e,x=T-r[1]*t;l=Math.hypot(w,x)<o*.09?["move",w,x]:["turn",Math.atan2(x,w)-a]},move(v,T){l&&(l[0]==="move"?r=[he((v-l[1])/e,.1,.9),he((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,v-r[0]*e)-l[1],f=!0)},up(){l=null},key(v,T){if(!T)return;let w={ArrowLeft:-.05,ArrowRight:.05}[v];w&&(a+=w,f=!0)},read:()=>null,restart(){_(s)},dark:!0,more:()=>[[Hd[(s+1)%4],()=>_((s+1)%4)]],dispose(){d?.dispose(),M?.dispose()},peek:()=>({used:y,MOST:C,kind:Hd[s],a})}}function Gd(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,M=0,I=.012,y=()=>n.preview?2300:n.touch?4600:12e3;function h(){let S=At(d),R=()=>Math.sqrt(-2*Math.log(S()||1e-9))*Math.cos(6.2832*S());i=y(),s=new Float32Array(i*3),r=new Float32Array(i*3);let A=.45+S()*.5,L=S()<.5?1:-1,_=.3+S()*.24,v=1,T=v+A,w=1.5,x=Math.sqrt(2*T/w)*.94,E=Math.asin(he(_/w*1.5,0,.9))*L,m=-Math.cos(E)*x,g=Math.sin(E)*x;o=[{m:v,p:[-w*A/T,0,0],v:[-m*A/T,-g*A/T,0],r:.44},{m:A,p:[w*v/T,0,(S()-.5)*.2],v:[m*v/T,g*v/T,0],r:.3}];let P=[[S()*.7-.35,S()*6.28,L],[.5+S()*.9,S()*6.28,S()<.7?L:-L]];for(let D=0;D<i;D++){let U=D<i*.62?0:1,F=o[U],[O,k,W]=P[U],G=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-S()*.93)))),V=S()*6.2832,q=V-.62*Math.sin(2*(V+6.5*G/F.r*W)),Q=Math.sqrt(F.m*G*G/Math.pow(G*G+I,1.5))*W,z=Math.cos(q)*G,X=Math.sin(q)*G,j=R()*.012,fe=-Math.sin(q)*Q,ae=Math.cos(q)*Q,me=Math.cos(O),Se=Math.sin(O),ve=Math.cos(k),Y=Math.sin(k),de=(Ie,se,Qe)=>{let Oe=se*me-Qe*Se,$=se*Se+Qe*me;return[Ie*ve-Oe*Y,Ie*Y+Oe*ve,$]},ge=de(z,X,j),Me=de(fe,ae,R()*.03);for(let Ie=0;Ie<3;Ie++)s[D*3+Ie]=F.p[Ie]+ge[Ie],r[D*3+Ie]=F.v[Ie]+Me[Ie]}a=0}function b(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let S=u.getContext("2d"),R=S.createRadialGradient(8,8,0,8,8,8);return R.addColorStop(0,"rgba(11,12,13,1)"),R.addColorStop(.45,"rgba(11,12,13,.85)"),R.addColorStop(1,"rgba(11,12,13,0)"),S.fillStyle=R,S.fillRect(0,0,16,16),u}let C=(S,R,A)=>{let L=S*Math.cos(c)-R*Math.sin(c),_=S*Math.sin(c)+R*Math.cos(c),v=Math.cos(l),T=Math.sin(l),w=_*T-A*v,x=_*v+A*T,E=1/(1+x*.16);return[e/2+L*p*E,t/2+w*p*E,x,E]};return{size(S,R){e=S,t=R,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==y()&&h()},step(S){f||(c+=S*.05+M*S),M*=Math.exp(-S*2);let R=Math.min(S,.033)*.21,A=2,L=R/A;a+=S;for(let _=0;_<A;_++){let[v,T]=o,w=T.p[0]-v.p[0],x=T.p[1]-v.p[1],E=T.p[2]-v.p[2],m=w*w+x*x+E*E,g=1/Math.pow(m+.03,1.5),P=[0,1,2].map(Q=>T.v[Q]-v.v[Q]),D=.55*Math.exp(-m*5.5);[w,x,E].forEach((Q,z)=>{v.v[z]+=(Q*g*T.m+P[z]*D*T.m/(v.m+T.m))*L,T.v[z]-=(Q*g*v.m+P[z]*D*v.m/(v.m+T.m))*L});for(let Q of o)for(let z=0;z<3;z++)Q.p[z]+=Q.v[z]*L;let[U,F,O]=v.p,[k,W,G]=T.p,V=v.m*L,q=T.m*L;for(let Q=0;Q<i*3;Q+=3){let z=s[Q],X=s[Q+1],j=s[Q+2],fe=U-z,ae=F-X,me=O-j,Se=k-z,ve=W-X,Y=G-j,de=fe*fe+ae*ae+me*me+I,ge=Se*Se+ve*ve+Y*Y+I,Me=V/(de*Math.sqrt(de)),Ie=q/(ge*Math.sqrt(ge));r[Q]+=fe*Me+Se*Ie,r[Q+1]+=ae*Me+ve*Ie,r[Q+2]+=me*Me+Y*Ie,s[Q]=z+r[Q]*L,s[Q+1]=X+r[Q+1]*L,s[Q+2]=j+r[Q+2]*L}}a>(n.preview?30:75)&&(d++,h())},draw(S){let R=b(),A=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,L=Math.cos(c),_=Math.sin(c),v=Math.cos(l),T=Math.sin(l),w=he((n.preview?30:75)-a,0,1)*he(a*1.5);S.globalAlpha=.62*w;for(let x=0;x<i*3;x+=3){let E=s[x],m=s[x+1],g=s[x+2],P=E*_+m*L,D=P*v+g*T,U=1/(1+D*.16),F=A*U*(.75+x%7*.09);S.drawImage(R,e/2+(E*L-m*_)*p*U-F,t/2+(P*T-g*v)*p*U-F,F*2,F*2)}S.globalAlpha=w,o.map((x,E)=>[...C(...x.p),E]).sort((x,E)=>E[2]-x[2]).forEach(([x,E,,m,g])=>Dt(S,g?"steel":"black",x,E,p*(g?.024:.031)*m)),S.globalAlpha=1},down(S,R){f=[S,R],M=0},move(S,R){if(!f)return;let A=(S-f[0])/p;c-=A*1.6,M=-A*14,l=he(l+(R-f[1])/p*1.4,.05,1.5),f=[S,R]},up(){f=null,M=he(M,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(S=>!(Math.abs(S)<1e4)),apart:Math.hypot(...[0,1,2].map(S=>o[0].p[S]-o[1].p[S]))})}}var jv="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",Wd={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Fr(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,M=0,I=0,y=0,h=0,b=0,C=null,S=[],R=0,A=0,L=.016,_=(g,P)=>new Ct(g,P,{type:Tt,format:on,depthBuffer:!1,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),v=()=>{for(let g of[...c,...l,...f,d,u])g?.dispose();c=[],l=[],f=[],d=u=null};function T(g){if(s===g&&c.length)return;v(),s=g;let P=n.preview?96:n.touch?128:176,D=n.preview?360:n.touch?640:1100,U=Math.min(e,t);if(p=Math.round(P*e/U),M=Math.round(P*t/U),I=Math.min(1800,Math.round(D*e/U)),y=Math.min(1800,Math.round(D*t/U)),c=[_(p,M),_(p,M)],f=[_(p,M),_(p,M)],d=_(p,M),u=_(p,M),l=[_(I,y),_(I,y)],!o){o={};for(let F in Wd)o[F]=new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:{A:{value:null},B:{value:null},px:{value:new je},asp:{value:new je(1,1)},dt:{value:.016},k:{value:0},at:{value:new bt},what:{value:new ee}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:jv+Wd[F]});a=new mt(new Xt(2,2),o.push),a.frustumCulled=!1,r=new qt,r.add(a)}for(let F of[...c,...l,...f])g.r.setRenderTarget(F),g.r.clear();if(n.preview)for(let F=0;F<260;F++)m(1/60),E(g,1/60)}function w(g,P,D,U,F,O,k=0){let W=o[P],G=W.uniforms;return a.material=W,G.A.value=D.texture,G.B.value=U?U.texture:null,G.px.value.set(1/(P==="look"?I:p),1/(P==="look"?y:M)),G.asp.value.set(e/t,1),G.dt.value=O,G.k.value=k,F&&(g.r.setRenderTarget(F),g.r.render(r,g.cam)),G}function x(g,P,D,U,F,O,k,W){let G=(V,q,Q)=>{let z=o.push.uniforms;z.at.value.set(P/e,1-D/t,Q,0),z.what.value.set(...q),w(g,"push",V[0],null,V[1],0),V.reverse()};G(c,[U/t,-F/t,0],O*O*1.9),k&&G(l,W?[0,k,0]:[k,0,0],O*O)}function E(g,P){for(let D of S)x(g,...D);S=[],R>0&&(R-=P,w(g,"fade",l[0],null,l[1],P,.93),l.reverse()),w(g,"curl",c[0],null,d,P),w(g,"swirl",c[0],d,c[1],P,n.preview?9:13),c.reverse(),w(g,"spread",c[0],null,u,P),w(g,"fade",f[0],null,f[1],P,.8),f.reverse();for(let D=0;D<(n.touch||n.preview?14:22);D++)w(g,"press",f[0],u,f[1],P),f.reverse();w(g,"settle",c[0],f[0],c[1],P),c.reverse(),w(g,"carry",c[0],c[0],c[1],P,.16),c.reverse(),w(g,"carry",l[0],c[0],l[1],P,n.preview?.17:.05),l.reverse()}function m(g){if(h+=g,!(n.preview||A<1))return;let P=Math.min(e,t);for(let[D,U]of[[0,0],[1,0]]){let F=h*(.62+D*.17)+D*3.1,O=e/2+Math.cos(F)*e*.3,k=t/2+Math.sin(F*1.31+D)*t*.3,W=-Math.sin(F)*P*.9+Math.cos(h*2.1+D)*P*.35,G=Math.cos(F*1.31+D)*P*.9+Math.sin(h*1.7+D)*P*.35;S.push([O,k,W*.22,G*.22,.026,U?.15:.135,U])}}return{size(g,P,D){Math.abs(g-e)+Math.abs(P-t)>1&&v(),e=g,t=P,i=D},step(g){L=g,m(g)},draw(g){let P=Math.round(e*i),D=Math.round(t*i),U=Ti(P,D);if(!U){g.fillStyle="#ebebe8",g.fillRect(0,0,e,t),n.preview||Zt(g,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Vi,"center");return}T(U),E(U,he(L,.004,.033)),w(U,"look",l[0],null,null,0),Ai(U,r,g,P,D,0,0,e,t)},down(g,P){A=1,C=[g,P];let D=Math.min(e,t);S.push([g,P,0,0,.04,.95,b])},move(g,P){let D=C;if(!D){if(!n.touch){A=Math.max(A,.5);let k=Fr.last;k&&S.push([g,P,(g-k[0])*5,(P-k[1])*5,.03,0,0]),Fr.last=[g,P]}return}let U=g-D[0],F=P-D[1],O=Math.min(12,Math.ceil(Math.hypot(U,F)/14));for(let k=1;k<=O;k++)S.push([D[0]+U*k/O,D[1]+F*k/O,U*13/O,F*13/O,.02,b?.55:.42,b]);C=[g,P]},up(){C=null},out(){Fr.last=null},read:()=>null,restart(){R=.9,A=1},redo:"Clean water",dispose(){if(v(),o)for(let g in o)o[g].dispose();a?.geometry.dispose(),o=null,Fr.last=null},peek:()=>({gw:p,gh:M,dw:I,color:b,any:A,live:c.length})}}var Qv=Uint16Array.from({length:4097},(n,e)=>Zn.toHalfFloat(e/1024));function qd(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,M=0,I=.42,y=.001,h=null,b=0,C=0,S=[],R=.42,A=null,L=0,_=new Uint8Array(t*t),v=[];for(let g=1;g<t-1;g++)for(let P=1;P<t-1;P++){let D=P-e,U=g-e;Math.max(Math.abs(D),Math.abs(U),Math.abs(D+U))<e-1&&(_[g*t+P]=1,v.push(g*t+P))}let T=Int32Array.from(v),w=[1,-1,t,-t,t-1,1-t];function x(){R=.36+Math.random()*.16,S=Array.from({length:5},()=>[he(R+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let P of T)a[P]=S[0][0];let g=e*t+e;a[g]=1.2,p=1,M=0,L++,C=Math.random()*1.05}function E(){let g=S[Math.min(4,Math.floor(p/e*5.4))];I+=((h===null?g[0]:.3+h*.42)-I)*.02,y+=(g[1]-y)*.02;for(let D of T)l[D]=a[D]>=1?1:0;for(let D of T){let U=l[D]||l[D+1]||l[D-1]||l[D+t]||l[D-t]||l[D+t-1]||l[D-t+1]?1:0;c[D]=U,o[D]=U?0:a[D]}for(let D of T){let U=o[D],F=(_[D+1]?o[D+1]:I)+(_[D-1]?o[D-1]:I)+(_[D+t]?o[D+t]:I)+(_[D-t]?o[D-t]:I)+(_[D+t-1]?o[D+t-1]:I)+(_[D-t+1]?o[D-t+1]:I);a[D]=(c[D]?a[D]+y:0)+U+.5*(F/6-U)}let P=e*t+e;for(;p<e-2&&a[P+p+1]>=1;)p++}function m(g){if(u===g)return;u=g,f?.dispose(),f=new Jn(new Uint16Array(t*t),t,t,oa,Tt),f.minFilter=f.magFilter=Mt;let P={T:{value:f},res:{value:new je},c:{value:new ee},spin:{value:0},n:{value:t},sway:{value:0}},D=new mt(new Xt(2,2),new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:P,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));D.frustumCulled=!1,d=new qt,d.add(D),d.u=P,d.q=D}if(x(),n.preview)for(let g=0;g<700&&p<e*.6;g++)E();return{dark:!0,size(g,P,D){i=g,s=P,r=D},step(g){if(b+=g,p<e-3){let P=n.preview?2:n.touch?3:4;for(let D=0;D<P;D++)E()}else M+=g,n.preview&&M>4.5&&x()},draw(g){let P=Math.round(i*r),D=Math.round(s*r),U=Ti(P,D);if(!U){g.fillStyle="#141517",g.fillRect(0,0,i,s),n.preview||Zt(g,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}m(U);let F=f.image.data;for(let G=0;G<a.length;G++)F[G]=Qv[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let O=d.u,k=!n.preview&&s<500,W=(n.preview?.445:k?.42:i<s?.46:.43)*Math.min(i,s);O.res.value.set(P,D),O.c.value.set(P/2,D/2+(n.preview||k?0:6*r),W*r/e),O.spin.value=C+b*.035,Ai(U,d,g,P,D,0,0,i,s)},down(g,P){A=P,h=he(1-P/s)},move(g,P){A!==null&&(h=he(1-P/s))},up(){A=null},key(g,P){P&&(g==="ArrowUp"&&(h=he((h??.5)+.1)),g==="ArrowDown"&&(h=he((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:x,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:L,wet:h,bad:a.some(g=>!(g>=0&&g<1e3))})}}var ey=[0,3,5,7,10],ty=n=>98*Math.pow(2,(ey[n%5]+12*Math.floor(n/5))/12);function Xd(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function M(){let b=p||he(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:b},(S,R)=>({i:R,x:rt(C,e-C,b>1?R/(b-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:rt(n.preview?3.2:4.4,1.5,R/(b-1||1)),heat:0,buf:null}))}function I(b,C,S){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!b.buf){let _=l.sampleRate,v=ty(b.i),T=Math.round(_*3.2),w=Math.max(2,Math.round(_/v-.5)),x=l.createBuffer(1,T,_),E=x.getChannelData(0),m=new Float32Array(w),g=0;for(let D=0;D<w;D++)g+=(Math.random()*2-1-g)*.55,m[D]=g;let P=Math.pow(.001,1/(v*4.2));for(let D=0,U=0;D<T;D++){let F=(U+1)%w,O=m[U];E[D]=O*Math.min(1,(T-D)/(_*.3)),m[U]=(m[U]+m[F])*.5*P,U=F}b.buf=x}let R=l.createBufferSource(),A=l.createGain(),L=l.createBiquadFilter();if(R.buffer=b.buf,L.type="lowpass",L.frequency.value=900+5200*C+1800*Math.abs(S-.5),A.gain.value=.12+.42*C,R.connect(L),L.connect(A),l.createStereoPanner){let _=l.createStereoPanner();_.pan.value=he(b.x/e*2-1,-1,1)*.6,A.connect(_),_.connect(f)}else A.connect(f);R.start(),R.onended=()=>{R.disconnect(),A.disconnect()}}catch{c=!1}}function y(b,C,S){let R=he((C-r)/(a-r),.04,.96),A=he(S,.12,1),L=y.dir||1;for(let _=0;_<6;_++){let v=_+1;b.a[_]=b.a[_]*.4+L*A*2*Math.sin(v*Math.PI*R)/(v*v*Math.PI*Math.PI*R*(1-R)),b.p[_]=0}b.heat=1,u++,I(b,A,R)}function h(b,C,S){for(let R of i)if((b[0]-R.x)*(C[0]-R.x)<=0&&b[0]!==C[0]){let A=(R.x-b[0])/(C[0]-b[0]),L=b[1]+(C[1]-b[1])*A;L>r&&L<a&&(y.dir=Math.sign(C[0]-b[0]),y(R,L,S))}}return{size(b,C){e=b,t=C,M()},step(b){o+=b;for(let C of i){for(let S=0;S<6;S++)C.p[S]+=b*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(S+1),C.a[S]*=Math.exp(-b*(.75+S*.55));C.heat*=Math.exp(-b*1.3)}if(n.preview){let C=[d.x*e,d.y*t];d.x+=d.vx*b,d.y+=d.vy*b,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=he(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=he(d.y,.2,.8)),h(C,[d.x*e,d.y*t],.75)}},draw(b){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),S=34,R=(_,v,T)=>{let w=0;for(let x=0;x<6;x++)w+=_.a[x]*Math.sin((x+1)*Math.PI*v)*Math.cos(_.p[x]-T*(x+1));return w*C},A=(_,v,T,w)=>{b.beginPath();for(let x=0;x<=S;x++){let E=x/S,m=_.x+R(_,E,v)+T*(.4+Math.sin(Math.PI*E)),g=r+(a-r)*E+w;x?b.lineTo(m,g):b.moveTo(m,g)}};b.lineCap="butt",b.lineJoin="round";for(let _ of i){let v=n.preview?5:9;for(let[T,w]of[[5,.045],[3,.06],[1.4,.08]])A(_,0,v*.7,v),b.strokeStyle=`rgba(12,13,18,${w})`,b.lineWidth=_.s*T,b.stroke()}for(let _ of i){let v=he(_.heat),T=Math.abs(_.a[0])+Math.abs(_.a[1])>.02,w=[126,130,134].map(x=>Math.round(rt(x,9,v))).join();if(T)for(let x=1;x<=7;x++)A(_,x*.42,0,0),b.strokeStyle=`rgba(${w},${(.17*(1-x/8)).toFixed(3)})`,b.lineWidth=_.s,b.stroke();A(_,0,0,0),b.strokeStyle=`rgb(${w})`,b.lineWidth=_.s,b.stroke(),b.save(),b.translate(-_.s*.17,0),b.strokeStyle="rgba(255,255,255,.82)",b.lineWidth=_.s*.3,A(_,0,0,0),b.stroke(),b.restore()}let L=n.preview?t*.028:11;for(let _ of[r,a]){let v=i[0].x-L*1.6,T=i[i.length-1].x+L*1.6;b.save(),b.shadowColor="rgba(12,13,18,.30)",b.shadowBlur=L*1.5*b.getTransform().a,b.shadowOffsetY=L*.8*b.getTransform().a;let w=b.createLinearGradient(0,_-L/2,0,_+L/2);w.addColorStop(0,"#4a4d51"),w.addColorStop(.22,"#1d1f21"),w.addColorStop(1,"#08090a"),b.fillStyle=w,b.beginPath(),b.roundRect?b.roundRect(v,_-L/2,T-v,L,L/2):b.rect(v,_-L/2,T-v,L),b.fill(),b.restore();for(let x of i)Dt(b,"steel",x.x,_,L*.62,-.25)}n.preview&&Dt(b,"steel",d.x*e,d.y*t,e*.034,.5)},down(b,C){s=[b,C,performance.now()];let S=null,R=16;for(let A of i)Math.abs(A.x-b)<R&&(R=Math.abs(A.x-b),S=A);S&&C>r&&C<a&&(y.dir=1,y(S,C,.55))},move(b,C){let S=performance.now();if(s){let R=Math.abs(b-s[0])/Math.max(6,S-s[2]);h(s,[b,C],.16+R*.3)}s=[b,C,S]},up(){n.touch&&(s=null)},out(){s=null},key(b,C){if(!C)return;let S={ArrowLeft:-1,ArrowRight:1}[b];S&&(this.at=he((this.at??(S>0?-1:i.length))+S,0,i.length-1),y(i[this.at],rt(r,a,.3),.6))},type(b){let C="asdfghjkl;qwertyuiop".indexOf(b.toLowerCase());return C<0||!i[C]?!1:(y(i[C],rt(r,a,.3),.6),!0)},read:()=>null,restart(){for(let b of i)b.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(b=>Math.abs(b.a[0])))})}}function $d(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,M=n.preview?14:22;function I(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),b=(e-h*2)/(s-1);f=Math.min(b*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(R,A)=>h+A*b);let C=n.preview?t*.12:t>e?150:t<500?80:118,S=n.preview?t*.88:t-(t<500?52:84);d=(C+S)/2,u=(S-C)/2-f}let y=h=>{let b=(M+h)/p*6.28318,C=o?o[h]:c;return Math.cos(b*i)*C};return{size(h,b){e=h,t=b,I()},step(h){a<0&&(i+=h*r)},draw(h){let b=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=b,h.beginPath(),h.moveTo(l[C],d-u),h.lineTo(l[C],d+u),h.stroke();for(let C=0;C<s;C++){let S=y(C);Dt(h,C===s>>1?"steel":"black",l[C],d+S*u,f,.35+.55*S*S)}},down(h,b){let C=0;for(let S=0;S<s;S++)Math.abs(l[S]-h)<Math.abs(l[C]-h)&&(C=S);a=C,o||(o=l.map(()=>c)),this.move(h,b)},move(h,b){if(a<0)return;let C=0;for(let L=0;L<s;L++)Math.abs(l[L]-h)<Math.abs(l[C]-h)&&(C=L);let S=he((b-d)/u,-1,1),R=Math.min(a,C),A=Math.max(a,C);i=0;for(let L=R;L<=A;L++)o[L]=S;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var Os={magnet:{make:sd,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:rd,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:od,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:hd,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:Ed,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:Td,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:Rd,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:Id,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:fd,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:vd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:bd,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:Sd,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:Ld,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:Dd,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:Fd,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:Nd,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:kd,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:Od,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:zd,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:Vd,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Fr,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:qd,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:Xd,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:$d,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:Gd,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},Vh=()=>Math.min(devicePixelRatio||1,2);function Xl(n,e,t=Vh()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function Hh(n,e,t=Vh()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function Yd({touch:n,reduced:e,onleave:t}){let i=A=>document.getElementById(A),s=[...document.querySelectorAll("[data-toy]")].map(A=>({id:A.dataset.toy,c:A.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(A=>{for(let L of A){let _=s.find(v=>v.c===L.target);_.on=L.isIntersecting}},{rootMargin:"45% 0px"});for(let A of s)l.observe(A.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),M=f.querySelector(".say"),I=[i("extra"),i("extra2")],y="",h=0,b=(A,L)=>{clearTimeout(b.t),A&&(M.textContent=A),M.style.opacity=A?1:0,A&&L<5e4&&(b.t=setTimeout(()=>{M.style.opacity=0},L))},C=()=>{let A=a.toy.more?.()||[];I.forEach((L,_)=>{L.hidden=!A[_],A[_]&&L.textContent!==A[_][0]&&(L.textContent=A[_][0])})};function S(A){requestAnimationFrame(S);let L=Math.min(.05,(A-c)/1e3||.016);if(c=A,document.hidden)return;if(a){if(!Xl(d,a.toy))return;a.toy.step(L),Hh(d,a.toy);let w=a.toy.read(),x=w?w.join("|"):"";x!==y&&(y=x,u.textContent=w?w[0]:"",p.textContent=w?w[1]:""),C();return}if(r)return;o++;let _=!1,v=h>13?4:h>8?3:2,T=performance.now();s.forEach((w,x)=>{if(w.on){if(!w.toy){if(_)return;if(_=!0,w.toy=Os[w.id].make({preview:!0,touch:n}),Xl(w.c,w.toy),e)for(let E=0;E<420;E++)w.toy.step(1/60);w.c.classList.add("ready")}if(e){let E=w.c.width;(!w.still||!w.c.clientWidth||Math.round(w.c.clientWidth*Vh())!==E)&&(Xl(w.c,w.toy),Hh(w.c,w.toy),w.still=!0);return}(o+x)%v||Xl(w.c,w.toy)&&(w.toy.step(Math.min(.05,L*v)),Hh(w.c,w.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(S);let R=A=>{let L=d.getBoundingClientRect();return[A.clientX-L.left,A.clientY-L.top]};return d.addEventListener("pointerdown",A=>{!a||A.pointerType==="mouse"&&A.button||(d.setPointerCapture(A.pointerId),M.style.opacity!=="0"&&b.t&&b("",0),a.toy.down?.(...R(A)))}),d.addEventListener("pointermove",A=>{A.isPrimary&&a?.toy.move?.(...R(A))}),d.addEventListener("pointerup",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointercancel",A=>a?.toy.up?.(...R(A))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",A=>{if(a){if(A.key==="Escape")return t();if(!(A.target.closest("button")&&(A.key==="Enter"||A.key===" "))){if(A.key.length===1&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&a.toy.type?.(A.key))return A.preventDefault();/^Arrow|^ $|^Enter$/.test(A.key)&&(A.preventDefault(),a.toy.key?.(A.key,!0))}}}),addEventListener("keyup",A=>a?.toy.key?.(A.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),I.forEach((A,L)=>A.addEventListener("click",()=>a?.toy.more?.()[L]?.[1]())),{enter(A){let L=Os[A];this.exit(),f.hidden=!1,f.dataset.id=A,d.width=d.height=0;let _=L.make({preview:!1,touch:n,tell:b,get edge(){return u.parentElement.offsetLeft}});a={id:A,toy:_},f.setAttribute("aria-label",L.name),d.setAttribute("aria-label",`${L.name}. ${L.line} ${L.hint[n?1:0]}`),f.classList.toggle("dark",!!_.dark),i("redo").textContent=_.redo||"Restart",C(),y="",u.textContent=p.textContent="",b(L.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(b.t))},quiet(A){r=A},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var ny=new Oi(-1,1,1,-1,0,1),Gh=class extends xn{constructor(){super(),this.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tn([0,2,0,0,2,0],2))}},iy=new Gh,$l=class{constructor(e){this._mesh=new mt(iy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ny)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Yh={};_p(Yh,{N:()=>Ft,PROVEN:()=>Bs,R:()=>Pa,SIZE:()=>Ia,descend:()=>$h,makeLand:()=>Wh,newBall:()=>qh,step:()=>Xh});var Bs=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ia=160,Ft=512,Pa=.55,Yl=(n,e,t)=>Math.min(t,Math.max(e,n)),Zd=(n,e,t)=>{let i=Yl((t-n)/(e-n),0,1);return i*i*(3-2*i)},Ca=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},sy=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Ca(t,i),l=Ca(t+1,i),f=Ca(t,i+1),d=Ca(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},Ra=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*sy(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},ry=n=>{let e=i=>Ca(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function ay(n,e,{o:t,basins:i}){let s=(Ra(n*.021+3+t,e*.021+8)-.5)*46,r=(Ra(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*Zd(.3,.72,Ra(n*.03+21+t,e*.03+5,2)))+3.2*(Ra(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,M]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*M*M));let f=Math.hypot(n,e);return l+15*Zd(50,82,f+(Ra(n*.03,e*.03,2)-.5)*16)}function oy(n){let e=Math.tan(.4712041884816754)*Ia/(Ft-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Ft-1)*(Ft-1);a++){let o=r?(Ft-1)*(Ft-1)-1-a:a,c=o%(Ft-1),l=(o/(Ft-1)|0)*Ft+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+Ft],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+Ft]+=d,s++}}if(s<40)break}}function Wh(n=1){let e=ry(n),t=new Float32Array(Ft*Ft),i=d=>(d/(Ft-1)-.5)*Ia;for(let d=0;d<Ft;d++)for(let u=0;u<Ft;u++)t[d*Ft+u]=ay(i(u),i(d),e);oy(t);let s=(d,u)=>{let p=Yl((d/Ia+.5)*(Ft-1),0,Ft-1.001),M=Yl((u/Ia+.5)*(Ft-1),0,Ft-1.001),I=p|0,y=M|0,h=p-I,b=M-y,C=y*Ft+I;return(t[C]*(1-h)+t[C+1]*h)*(1-b)+(t[C+Ft]*(1-h)+t[C+Ft+1]*h)*b},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<Ft-6;d+=1)for(let u=6;u<Ft-6;u+=1){let p=t[d*Ft+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*Ft+u-1]&&p<=t[d*Ft+u+1]&&p<=t[(d-1)*Ft+u]&&p<=t[(d+1)*Ft+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var qh=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+Pa,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function Xh(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let I=e.vx*-a+e.vz*r,y=1-Math.exp(-1.5*s);e.vx-=-a*I*y,e.vz-=r*I*y}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let M=n.h(e.x,e.z)+Pa*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=M&&(e.land=Math.min(1,-e.vy/9),e.y=M,e.air=!1);else{let I=e.y-M,y=(M-e.y)/s;I>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=Yl(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=y,e.y=M)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+Pa&&(e.wet=e.time),e.wet){let I=n.water+Pa*.1;e.y<I&&(e.y=I)}}function $h(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:qi,N:An,R:zs}=Yh,Zh=new ee(.42,.2,-1).normalize(),Nr=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${qi.toFixed(1)}*${((An-1)/An).toFixed(8)}+.5; }`,Jd="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function Kd(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new ls({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Vn,i.autoClear=!1;let s=new qt,r=new mn(34,1,.12,400),a=new $l,o={uSun:{value:Zh},uSunC:{value:new gt(3.4,2.75,2.1)},uHor:{value:new gt(.66,.67,.68)},uZen:{value:new gt(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Ce,ke,et={},st={})=>new Et({vertexShader:Ce,fragmentShader:ke,uniforms:{...o,...et},...st}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new Jn(new Uint16Array(An*An*4),An,An,on,Tt);d.minFilter=d.magFilter=Mt;let u=1024,p=new Ct(u,u,{type:Tt,depthBuffer:!1,generateMipmaps:!0,minFilter:dn,anisotropy:8}),M=2048,I=new Ct(M,M,{depthBuffer:!1,generateMipmaps:!0,minFilter:dn,anisotropy:8}),y=c(Jd,Nr+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${qi.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Ce,ke)=>{a.material=Ce,i.setRenderTarget(ke),a.render(i)},b=new mt(new mr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Nr+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:fn,depthWrite:!1,depthTest:!1}));b.renderOrder=-10,b.layers.enable(1),b.frustumCulled=!1,s.add(b);let C={uH:{value:d},uL:{value:p.texture},uT:{value:I.texture},uC:{value:new je},uBall:{value:new ee},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new gt("#0b0c0d")}},S=c(Nr+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Nr+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${qi.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${qi.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(zs*.86).toFixed(3)},${(zs*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(zs*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(zs*zs).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:fn});function R(Ce,ke,et){let st=[0,0,0],at=[],dt=Math.log(et/.2+1)/Ce;for(let ct=1;ct<=Ce;ct++){let jt=.2*(Math.exp(dt*ct)-1);for(let Kt=0;Kt<ke;Kt++){let an=Kt/ke*Math.PI*2;st.push(Math.cos(an)*jt,0,Math.sin(an)*jt)}}for(let ct=0;ct<ke;ct++)at.push(0,1+(ct+1)%ke,1+ct);for(let ct=0;ct<Ce-1;ct++)for(let jt=0;jt<ke;jt++){let Kt=1+ct*ke+jt,an=1+ct*ke+(jt+1)%ke;at.push(Kt,an,Kt+ke,an,an+ke,Kt+ke)}let xt=new xn;return xt.setAttribute("position",new tn(st,3)),xt.setIndex(at),xt}let A=new mt(l?R(170,260,150):R(380,640,150),S),L=new mt(R(64,96,150),S);A.frustumCulled=L.frustumCulled=!1,L.layers.set(1),s.add(A,L);let _=new Ct(2,2,{type:Tt,samples:4}),v=new mn,T=new Yt;v.matrixAutoUpdate=v.matrixWorldAutoUpdate=!1,v.layers.enable(2),v.layers.disable(0),v.layers.enable(1);let w={uH:{value:d},uM:{value:_.texture},uRes:{value:new je},uHit:{value:new ee(0,0,-100)},uHasM:{value:0}},x=new mt(new Xt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Nr+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,w,{transparent:!0}));x.layers.set(2),s.add(x);let E=new Er(l?128:384,{type:Tt,generateMipmaps:!0,minFilter:dn}),m=new gr(.2,400,E);m.layers.disable(0),m.layers.enable(1);let g=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Nr+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:E.texture},uVis:{value:1}},{side:fn}),P=new mt(new mr(zs,128,96),g);P.layers.set(2),s.add(P,m),r.layers.enable(2);let D=new qt,U=new Oi(-qi/2,qi/2,qi/2,-qi/2,-1,1),F={a:{value:new je},b:{value:new je},w:{value:.6},ch:{value:new ee(1,0,0)}},O=new mt(new Xt(1,1),new Et({uniforms:F,depthTest:!1,blending:rs,blendEquation:zo,blendSrc:fi,blendDst:fi,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));O.frustumCulled=!1,D.add(O);function k(Ce,ke,et,st,at,dt){F.a.value.set(Ce,ke),F.b.value.set(et,st),F.w.value=at,F.ch.value.set(dt?0:1,dt?1:0,0),O.position.set((Ce+et)/2,(ke+st)/2,0),O.scale.set(Math.abs(et-Ce)+at*2.2,Math.abs(st-ke)+at*2.2,1),i.setRenderTarget(I),i.render(D,U)}let W=(Ce,ke)=>new Et({vertexShader:Jd,fragmentShader:Ce,uniforms:ke,depthTest:!1,depthWrite:!1,blending:zt}),G=()=>({value:null}),V=()=>({value:new je}),q=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:G(),dep:G(),px:V(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),Q=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:G()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:G(),d:V()}),X=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:G(),bl:G(),t:{value:0},asp:{value:1},expo:{value:.9}}),j=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],fe=l?2:devicePixelRatio>1.4?1:0,ae=fe,me=1,Se=1,ve,Y,de,ge,Me=wh(j.length-fe,Ce=>{ae=fe+Ce,Ie()});function Ie(){if(me=n.clientWidth,Se=n.clientHeight,!me||!Se)return;let[Ce,ke,et]=j[ae],st=Math.min(devicePixelRatio||1,Ce),at=Math.round(me*st),dt=Math.round(Se*st);i.setPixelRatio(1),i.setSize(at,dt,!1),[ve,Y,de,ge].forEach(ct=>ct?.dispose()),ve=new Ct(at,dt,{type:Tt,samples:4,depthTexture:new Mi(at,dt,Wn)});let xt={type:Tt,depthBuffer:!1};Y=new Ct(at,dt,xt),de=new Ct(at>>2,dt>>2,xt),ge=de.clone(),_.setSize(at>>1,dt>>1),q.uniforms.px.value.set(1/at,1/dt),q.uniforms.mx.value=et*st,q.uniforms.st.value=ke*Math.max(1,st*.8),X.uniforms.asp.value=me/Se,r.aspect=me/Se,we=!0}let se,Qe=[],Oe=null,$=0,Ye="watch",Pe=0,H=0,N=0,K=0,te=[0,0],le=new zn,_e=new zn,Te=new ee,ce=[0,0],ue=[0,0],Ee=[0,0],He=[0,0];function Ae(Ce){if(Ce!==$){$=Ce,f=Wh(Ce);let ke=d.image.data,et=Zn.toHalfFloat,st=2*qi/(An-1),at=et(1);for(let dt=0;dt<An;dt++)for(let xt=0;xt<An;xt++){let ct=dt*An+xt,jt=Math.max(0,xt-1),Kt=Math.min(An-1,xt+1),an=Math.max(0,dt-1),qs=Math.min(An-1,dt+1);ke[ct*4]=et(f.H[ct]),ke[ct*4+1]=et((f.H[dt*An+Kt]-f.H[dt*An+jt])/st),ke[ct*4+2]=et((f.H[qs*An+xt]-f.H[an*An+xt])/st),ke[ct*4+3]=at}d.needsUpdate=!0,h(y,p),Oe=null,x.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(I),i.setClearColor(0,1),i.clear(),se=qh(f),te=[se.x,se.z],Qe=[te],w.uHit.value.z=-100,C.uMap.value=0,K=0,N=0,le.identity().setFromEuler(new _i(.5,.35,.2))}let be=new ee,Be=new ee,De=new ee,Je=new ee,Z=new ee,we=!0,oe=34,ye=0,Re=[0,0],xe=[0,0],$e={x:.36,y:-.34,d:8.4},qe={watch(){let Ce=-.2+He[0]*.045+(Pe-.5)*.22,ke=me<Se*.9;De.set(se.x+Math.sin(Ce)*$e.d,se.y+.22-He[1]*.1,se.z+Math.cos(Ce)*$e.d),Je.set(se.x,se.y+.35,se.z),oe=ke?40:30,xe=me<Se*1.4?[0,me>420?.26:ke?-.24:-.16]:[$e.x,$e.y],q.uniforms.ap.value=1.5},play(Ce){let ke=Math.hypot(se.vx,se.vz),et=se.head-ye;et=Math.atan2(Math.sin(et),Math.cos(et)),ye+=et*(1-Math.exp(-3.6*Ce));let st=5.4+ke*.12;De.set(se.x-Math.sin(ye)*st,se.y+1.75+ke*.03,se.z+Math.cos(ye)*st),Je.set(se.x+Math.sin(ye)*3.4,se.y+.55,se.z-Math.cos(ye)*3.4),oe=(me<Se?58:46)+ke*.75,xe=[0,0],q.uniforms.ap.value=.85},win(){let Ce=.4+(H-N)*.1;De.set(se.x+Math.sin(Ce)*8.5,f.water+1.5,se.z+Math.cos(Ce)*8.5),Je.set(se.x,f.water+.5,se.z),oe=me<Se?56:42,xe=[0,.08],q.uniforms.ap.value=.8},map(){let Ce=(f.start[0]+f.low[0])/2,ke=(f.start[1]+f.low[1])/2,et=me<Se,st=f.low[0]-f.start[0],at=f.low[1]-f.start[1],dt=Math.hypot(st,at);st/=dt,at/=dt,et||([st,at]=[-at,st]),st*Zh.x+at*Zh.z<0&&(st=-st,at=-at);let xt=Qe.reduce((jt,Kt)=>Math.max(jt,Math.hypot(Kt[0]-Ce,Kt[1]-ke)),dt/2)+7,ct=xt*2.35;De.set(Ce-st*ct*.62,ct*.78,ke-at*ct*.62),Je.set(Ce,-3,ke),oe=46,xe=et?[0,.3]:[me<1100?.3:.16,.1],q.uniforms.ap.value=0}};function It(Ce){let ke=Ye;qe[ke](Ce);let et=we?1:1-Math.exp(-(ke==="play"?7:ke==="map"?1.5:2.2)*Ce);be.lerp(De,et),Be.lerp(Je,et),r.fov+=(oe-r.fov)*(we?1:1-Math.exp(-3*Ce)),Re[0]+=(xe[0]-Re[0])*et,Re[1]+=(xe[1]-Re[1])*et;let st=Math.max(f.h(be.x,be.z),f.water)+.42;be.y<st&&(be.y=st),r.position.copy(be),r.lookAt(Be),r.setViewOffset(me,Se,-Re[0]*me/2,Re[1]*Se/2,me,Se),r.updateMatrixWorld();let at=Ye==="map"?1:0,dt=we?1:1-Math.exp(-1.6*Ce);o.uFog.value+=((at?.0032:ke==="watch"?.0115:.0195)-o.uFog.value)*dt,o.uLow.value+=((at?0:1)-o.uLow.value)*dt,C.uMap.value+=(at-C.uMap.value)*dt;let xt=Math.max(1,Z.copy(P.position).applyMatrix4(r.matrixWorldInverse).z*-1);q.uniforms.focus.value+=(xt-q.uniforms.focus.value)*(we?1:1-Math.exp(-6*Ce)),we=!1}function pe(Ce){if(H+=Ce,He[0]+=(Ee[0]-He[0])*Math.min(1,Ce*2.5),He[1]+=(Ee[1]-He[1])*Math.min(1,Ce*2.5),Ye==="play"||Ye==="win"||Ye==="map"){let ke=Math.max(1,Math.round(Ce*240)),et=Ce/ke,st=Ye!=="play",at=1-Math.exp(-9*Ce);ue[0]+=((st?0:ce[0])-ue[0])*at,ue[1]+=((st?0:ce[1])-ue[1])*at;let dt=se.x,xt=se.z;for(let an=0;an<ke;an++)Xh(f,se,ue[0],ue[1],et);st&&(se.time=se.wet);let ct=se.x-dt,jt=se.z-xt,Kt=Math.hypot(ct,jt);if(Kt>1e-5&&(Te.set(jt,0,-ct).normalize(),_e.setFromAxisAngle(Te,Kt/zs),le.premultiply(_e)),se.land&&(t("land",se.land),se.land=0),!se.air&&!se.wet?Math.hypot(se.x-te[0],se.z-te[1])>.12&&(k(te[0],te[1],se.x,se.z,.5),te=[se.x,se.z],Qe.push(te)):te=[se.x,se.z],se.wet&&Ye==="play"&&(Ye="win",N=H,w.uHit.value.set(se.x,se.z,o.uTime.value),Oe=Oe||$h(f),t("win",{time:se.wet,above:Oe.above})),Ye==="map"&&Oe&&K<Oe.path.length-1)for(let an=0;an<Math.ceil(Oe.path.length/90)&&K<Oe.path.length-1;an++,K++)k(...Oe.path[K],...Oe.path[K+1],.55,!0)}P.position.set(se.x,se.y,se.z),P.quaternion.copy(le),C.uBall.value.copy(P.position)}function Ve(Ce){if(b.position.set(0,0,0),C.uC.value.set(P.position.x,P.position.z),(ae<3||Ce%3===0)&&(P.visible=!1,x.visible=!0,w.uHasM.value=0,m.position.copy(P.position),m.update(i,s),P.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&Ye!=="map"){let et=f.water;T.set(1,0,0,0,0,-1,0,2*et,0,0,1,0,0,0,0,1),v.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),v.matrixWorld.multiplyMatrices(T,r.matrixWorld),v.projectionMatrix.copy(r.projectionMatrix),v.projectionMatrixInverse.copy(r.projectionMatrixInverse),w.uRes.value.set(ve.width,ve.height),x.visible=!1,C.uClip.value=et-.03,v.layers.enable(0),v.layers.disable(1),i.setRenderTarget(_),i.clear(),i.render(s,v),x.visible=!0,C.uClip.value=-1e3,w.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(ve),i.clear(),i.render(s,r),q.uniforms.c.value=ve.texture,q.uniforms.dep.value=ve.depthTexture,h(q,Y),Q.uniforms.c.value=Y.texture,h(Q,de),z.uniforms.c.value=de.texture,z.uniforms.d.value.set(1.5/de.width,0),h(z,ge),z.uniforms.c.value=ge.texture,z.uniforms.d.value.set(0,1.5/de.height),h(z,de),X.uniforms.c.value=Y.texture,X.uniforms.bl.value=de.texture,h(X,null)}let Ze=!1,ut=0,yn=0,rn=!0,Jt=3,Un=!1;function pn(Ce){if(Un)return;requestAnimationFrame(pn);let ke=(Ce-ut)/1e3;if(ut=Ce,!Ze||!rn||document.hidden||!ve||e&&Ye==="watch"&&Jt<=0)return;Jt--;let et=Math.min(.04,ke||.016);o.uTime.value+=et,X.uniforms.t.value=o.uTime.value,pe(et),It(et),Ve(yn++),yn>40&&Me(ke)}let _n=new ResizeObserver(()=>{Ie(),Jt=3});return _n.observe(n),{start(){Ae(1),Ie(),P.position.set(se.x,se.y,se.z),Ze=!0,requestAnimationFrame(pn)},dispose(){Un=!0,_n.disconnect(),i.dispose(),i.forceContextLoss()},view(Ce){Ce!==Pe&&(Jt=Math.max(Jt,2)),Pe=Ce},visible(Ce){rn=Ce},play(Ce=1){Ae(Ce),Ye="play",ye=0,se.head=0,ce[0]=ce[1]=ue[0]=ue[1]=0},leave(){($!==1||se.time)&&Ae(1),Ye="watch",we=!0,Jt=3},map(){Ye="map"},steer(Ce,ke){ce[0]=Math.max(-1,Math.min(1,Ce)),ce[1]=Math.max(-1,Math.min(1,ke))},mouse(Ce,ke){Ee[0]=Ce,Ee[1]=ke},marks(){if(!Oe)return[];let Ce=Oe.path[Oe.path.length-1];return[f.start,f.low,Ce].map(([ke,et])=>(Z.set(ke,Math.max(f.h(ke,et),f.water),et).project(r),[(Z.x+1)/2*me,(1-Z.y)/2*Se]))},get ball(){return se},get land(){return f},get state(){return{mode:Ye,tier:ae,seed:$,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(se.x,se.z)-f.water)},get speed(){return Math.hypot(se.vx,se.vz)}}}function jd({touch:n,reduced:e,onleave:t}){let i=x=>document.getElementById(x),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let x=o.createBuffer(1,o.sampleRate*4,o.sampleRate),E=x.getChannelData(0);for(let g=0;g<E.length;g++)E[g]=Math.random()*2-1;let m=(g,P,D)=>{let U=o.createBufferSource();U.buffer=x,U.loop=!0;let F=o.createBiquadFilter();F.type=g,F.frequency.value=P,F.Q.value=D;let O=o.createGain();return O.gain.value=0,U.connect(F).connect(O).connect(o.destination),U.start(0,Math.random()*3),{f:F,g:O}};l=m("bandpass",380,.8),f=m("lowpass",240,.4)}function u(x,E,m,g){if(!c)return;let P=o.createOscillator(),D=o.createGain(),U=o.currentTime;P.frequency.setValueAtTime(x,U),g&&P.frequency.exponentialRampToValueAtTime(g,U+E),D.gain.setValueAtTime(m,U),D.gain.exponentialRampToValueAtTime(1e-4,U+E),P.connect(D).connect(o.destination),P.start(U),P.stop(U+E)}function p(x,E){x==="land"&&u(90,.16,.3*E,45),x==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${E.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${E.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let M=40,I=(x,E)=>{clearTimeout(I.t),i("hint").textContent=x,i("hint").style.opacity=1,I.t=setTimeout(()=>{i("hint").style.opacity=0},E)};function y(){let x=s.ball,[E,m]=s.land.low,g=E-x.x,P=m-x.z,D=Math.atan2(g,-P)-x.head;D=Math.atan2(Math.sin(D),Math.cos(D));let U=D<0?"left":"right",F=Math.abs(D);I(`The water is ${Math.round(Math.hypot(g,P)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+U:F<2.2?"to your "+U:"behind you"}.`,5e3)}function h(x){M=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(x),I(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function b(){if(s||b.off)return s;try{s=Kd(i("world"),{reduced:e,onEvent:p}),s.start()}catch(x){console.error(x),s=null,b.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(x){return x&&b(),s?(r=x,R.clear(),v=null,document.body.classList.toggle("desert",x),i("hud").hidden=!x,x?(a=0,s.visible(!0),h(Bs[0])):s.leave(),!0):!1}function S(){if(i("marks").hidden||!r)return;let x=s.marks();x.forEach(([E,m],g)=>{let P=i("marks").children[g],D=E<x[0][0],U=D?E-P.offsetWidth>20:E+P.offsetWidth<innerWidth-20;P.style.transform=`translate(${E}px,${m}px) translate(${g<2?"-50%,calc(-100% - 22px)":U?D?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(S)}let R=new Set,A={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},L=x=>x.key.length===1?x.key.toLowerCase():x.key,_=()=>{let x=0,E=0;R.forEach(m=>{x+=A[m][0],E+=A[m][1]}),s.steer(x*.8,E)};addEventListener("keydown",x=>{if(!r)return;if(x.key==="Escape")return t();let E=L(x);A[E]&&(x.preventDefault(),R.add(E),_())}),addEventListener("keyup",x=>{R.delete(L(x))&&r&&_()}),addEventListener("blur",()=>{R.clear(),r&&s.steer(0,0)});let v=null,T=i("arena");T.addEventListener("pointerdown",x=>{if(!(!r||x.target.closest("button,#end")))if(v=[x.clientX,x.clientY],T.setPointerCapture(x.pointerId),x.pointerType!=="mouse"){let E=i("stick");E.style.left=x.clientX+"px",E.style.top=x.clientY+"px",E.hidden=!1,E.firstElementChild.style.transform=""}else w(x)});function w(x){if(x.pointerType==="mouse")return s.steer((x.clientX/innerWidth-.5)*3,(.72-x.clientY/innerHeight)*3);let E=(x.clientX-v[0])/52,m=(x.clientY-v[1])/52,g=Math.max(1,Math.hypot(E,m));E/=g,m/=g,i("stick").firstElementChild.style.transform=`translate(${E*40}px,${m*40}px)`,s.steer(E*.85,-m)}T.addEventListener("pointermove",x=>{r&&v&&w(x)});for(let x of["pointerup","pointercancel"])T.addEventListener(x,()=>{v&&(v=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Bs[a%Bs.length])),i("next").addEventListener("click",()=>h(Bs[++a%Bs.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,S())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>M&&(M+=20,y()),o){let x=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+x*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+x*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,x*.035),o.currentTime,.06)}},70),{build:b,open:C,see(){if(!s)return;let x=i("arena").getBoundingClientRect(),E=x.height>0&&x.top<innerHeight&&x.bottom>0;s.visible(E),E&&s.view(Math.max(0,Math.min(1,(innerHeight-x.top)/(innerHeight+x.height))))},hide(){s?.visible(!1)},mouse(x,E){s?.mouse(x,E)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let x=i("world");x.replaceWith(x.cloneNode()),b()},get playing(){return r},get world(){return s}}}function Qd(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(C=>`<span>${C.innerHTML}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],M=0,I=()=>{let C=n.getBoundingClientRect();l=C.height,C.width&&document.documentElement.style.setProperty("--menu",C.width+"px"),u=t.map(S=>{let R=S.getBoundingClientRect();return[R.left-C.left,R.right-C.left]}),b()};function y(C){let S=Math.min(.03,(C-d)/1e3||.016);d=C;let R=r>=0?r:s,A=u[R],L=!0,_=4,v=S/_;for(let T=0;T<_;T++){let w=A?(A[0]+A[1])/2>(a[0]+o[0])/2:0,x=(E,m,g)=>{let P=(m-E[0])*g-E[1]*2*.8*Math.sqrt(g);E[1]+=P*v,E[0]+=E[1]*v,(Math.abs(m-E[0])>.15||Math.abs(E[1])>2)&&(L=!1)};A&&(x(a,A[0],w?190:620),x(o,A[1],w?620:190)),x(c,A?1:0,260),x(p,M,500)}h(),f=L?0:requestAnimationFrame(y)}function h(){let C=Math.max(0,c[0]),S=Math.min(1,C*1.15),R=(a[0]+Math.max(o[0],a[0]+4))/2,A=R-(R-a[0])*S,L=R+(Math.max(o[0],a[0]+4)-R)*S,_=u[r>=0?r:s],v=_?_[1]-_[0]:L-A,T=Math.max(0,(L-A)/Math.max(1,v)-1),w=l/2*C*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),x=l/2,E=Math.min(w,(L-A)/2),m=Math.min(.62,T*.42),g=(A+L)/2,P=w*(1-m),D=.5523*E,U=.5523*w;i.style.clipPath=C<.02?"inset(50%)":`path("M${A+E} ${x-w}C${A+E+(g-A-E)*.5} ${x-w} ${g-(g-A-E)*.45} ${x-P} ${g} ${x-P}C${g+(L-E-g)*.45} ${x-P} ${L-E-(L-E-g)*.5} ${x-w} ${L-E} ${x-w}C${L-E+D} ${x-w} ${L} ${x-U} ${L} ${x}C${L} ${x+U} ${L-E+D} ${x+w} ${L-E} ${x+w}C${L-E-(L-E-g)*.5} ${x+w} ${g+(L-E-g)*.45} ${x+P} ${g} ${x+P}C${g-(g-A-E)*.45} ${x+P} ${A+E+(g-A-E)*.5} ${x+w} ${A+E} ${x+w}C${A+E-D} ${x+w} ${A} ${x+U} ${A} ${x}C${A} ${x-U} ${A+E-D} ${x-w} ${A+E} ${x-w}Z")`,i.style.setProperty("--x",`${g}px`)}let b=()=>{if(u.length){if(e){let C=u[r>=0?r:s];return C&&(a=[C[0],0],o=[C[1],0]),c=[C?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(y))}};return t.forEach((C,S)=>{C.addEventListener("pointerenter",R=>{R.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[S][0]+18,0],o=[u[S][1]-18,0]),r=S,b())}),C.addEventListener("focus",()=>{C.matches(":focus-visible")&&(r=S,b())}),C.addEventListener("blur",()=>{r=-1,b()}),C.addEventListener("pointerdown",()=>{M=1,b()})}),n.addEventListener("pointerleave",()=>{r=-1,M=0,b()}),addEventListener("pointerup",()=>{M&&(M=0,b())}),new ResizeObserver(I).observe(n),document.fonts?.ready.then(I),I(),{set(C){C!==s&&(s<0&&u[C]&&(a=[u[C][0]+18,0],o=[u[C][1]-18,0]),s=C,t.forEach((S,R)=>R===C?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current")),b())},measure:I,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var La=36,ly=`precision highp float; precision highp int; varying vec2 q; uniform vec2 size; uniform vec4 A[${La}], B[${La}]; uniform int n; uniform float join,night,metal,far,t;
  // A drop is a rounded bar: how far a point is from its edge
  float bristle(vec2 p, vec4 a, vec4 b){ vec2 o=p-a.xy; float c=clamp(o.x,-a.z,a.z); vec2 v=vec2(o.x-c,o.y); float l=length(v), d=l-a.w, s=c+asin(clamp(v.x/max(l,1e-3),-1.,1.))*a.w, S=2.*a.z+3.14159*a.w, m=floor(S/(a.w*.72)+.5), z=6.28318*s/S*m; return d-b.x*a.w*(pow(.5+.5*cos(z),1.9)*(1.+.22*sin(t*1.9+s/a.w*2.3+b.z))-.16)*smoothstep(-a.w*.8,a.w*.05,d); }
  float R=1., calm=0., shine=0.;
  // All the drops at once. Where two come close, their edges flow together. Returns the distance and which way the surface slopes
  vec3 field(vec2 p){ float d=1e5; vec2 g=vec2(0.,1.); for(int i=0;i<${La};i++){ if(i>=n) break; vec4 a=A[i], b=B[i]; float e; vec2 f; if(b.x>.002){ e=bristle(p,a,b); f=vec2(bristle(p+vec2(1.,0.),a,b),bristle(p+vec2(0.,1.),a,b))-e; } else { vec2 o=p-a.xy; o.x-=clamp(o.x,-a.z,a.z); float l=length(o); e=l-a.w; f=o/max(l,1e-3); } float h=clamp(.5+.5*(d-e)/join,0.,1.); d=mix(d,e,h)-join*h*(1.-h); g=mix(g,f,h); R=mix(R,a.w,h); calm=mix(calm,b.y,h); shine=mix(shine,b.w,h); } return vec3(d,g); }
  float pane(vec3 r, vec3 c, vec2 h, float s){ vec3 u=normalize(vec3(c.z,0.,-c.x)), v=cross(c,u); float w=dot(r,c); vec2 e=abs(vec2(dot(r,u),dot(r,v)))/max(w,.05)-h; return w<.05?0.:1.-smoothstep(-s,s,max(e.x,e.y)); }
  void main(){ vec2 p=q*size; vec3 f=field(p); float deep=R, soft=calm, chromed=max(metal,shine), a=clamp(.5-f.x/max(length(f.yz),.4),0.,1.); vec3 c=vec3(0.);
    if(a>0.){ float x=clamp(1.+f.x/deep,0.,1.), k=.985*pow(x,2.1); vec2 g=normalize(f.yz+1e-5)*k; vec3 m=vec3(g.x,-g.y,sqrt(1.-k*k)), r=vec3(2.*m.z*m.xy,2.*m.z*m.z-1.); float F=pow(1.-m.z,5.);
      float key=pane(r,normalize(vec3(-.30,.72,.60)),vec2(.80,.085),.045), low=pane(r,normalize(vec3(.42,-.80,.30)),vec2(.70,.10),.12), top=smoothstep(.1,1.,r.y*.8+r.z*.35);
      vec3 black=vec3(.0035,.0037,.0042)+(key*vec3(6.)+low*vec3(1.5)+top*.35)*(.045+.955*F)*mix(1.,1.5,night)+vec3(.62)*night*pow(k,14.)*(.35+.65*smoothstep(-.6,.9,m.y));
      vec3 chrome=vec3(.80,.81,.825)*(mix(.13,.86,smoothstep(-.35,.80,r.z))+.55*smoothstep(.2,.95,r.y)*(1.-smoothstep(.5,.95,r.z))+key*1.2+low*.5);
      vec3 still=mix(vec3(.80,.805,.80),vec3(.0125,.0135,.0155),night)*(1.+.16*m.y*k)+mix(vec3(.10),vec3(.05),night)*key; c=mix(mix(black,chrome,chromed),still,soft); c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,mix(vec3(.908,.913,.906),vec3(.098,.106,.116),night)*(1.+.045*m.y*k),soft*.85); }
    float s=0.; if(a<1.){ s=(1.-smoothstep(-far*.35,far,field(p-vec2(far*.10,far*.62)).x)); s=s*s*.30*(1.-calm*.8)*(1.-night); } gl_FragColor=vec4(c*a+vec3(.045,.047,.06)*s*(1.-a),a+s*(1.-a)); }`,Zl=null,Jh=null;function cy(){let n=()=>Array.from({length:La},()=>new bt);Zl=new Et({depthTest:!1,depthWrite:!1,blending:zt,uniforms:{size:{value:new je},A:{value:n()},B:{value:n()},n:{value:0},join:{value:10},night:{value:0},metal:{value:0},far:{value:20},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:ly}),Jh=new qt;let e=new mt(new Xt(2,2),Zl);e.frustumCulled=!1,Jh.add(e)}function Kh(n,e,t,i,s,{join:r=10,far:a=20,look:o="liquid",t:c=0}={}){let l=s.filter(M=>M.r>.4).slice(0,La),f=Math.round(e*i),d=Math.round(t*i);if(!l.length||!f||!d)return!0;let u=Ti(f,d);if(!u){for(let M of l)n.fillStyle=M.calm>.5?o==="night"?"#1d2023":"#e4e5e3":o==="night"?"#e8e9e7":"#0b0c0d",n.beginPath(),n.roundRect(M.x-M.half-M.r,M.y-M.r,(M.half+M.r)*2,M.r*2,M.r),n.fill();return!1}Zl||cy();let p=Zl.uniforms;return l.forEach((M,I)=>{p.A.value[I].set(M.x*i,M.y*i,Math.max(0,M.half)*i,M.r*i),p.B.value[I].set(M.spike||0,M.calm||0,I*1.7,M.shine||0)}),p.n.value=l.length,p.size.value.set(f,d),p.join.value=r*i,p.far.value=a*i,p.night.value=+(o==="night"),p.metal.value=+(o==="mercury"),p.t.value=c,Ai(u,Jh,n,f,d,0,0,e,t),!0}var Da=()=>document.body.classList.contains("dark"),jh=()=>document.body.dataset.look||"liquid",Fa=n=>(n=he(n),n*n*(3-2*n)),ep=n=>1-(1-he(n))**3,Qh=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},tp=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},hy=["0041","0042","0043","0044","0045","0046"],uy=["0041","0042","0042","0044","0045","0099"],fy=[[0,0],[1,1],[3,3],[4,4]],dy={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function np(){let n=Qh('<div class="film" style="--long:2.4"><div class="still orders"><canvas aria-hidden="true"></canvas><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector("canvas"),t=n.querySelector(".board"),i=n.querySelector(".says"),[s,r,a]=n.querySelectorAll(".heads>div"),o=[...hy.map((d,u)=>({n:d,i:u,side:"L"})),...uy.map((d,u)=>({n:d,i:u,side:"R"}))].map(d=>({...d,e:t.appendChild(Qh(`<i class="card">${d.n}</i>`)),at:dy[d.side][d.i],pair:fy.some(u=>u[d.side==="L"?0:1]===d.i),turn:d.i*2+(d.side==="R"?1:0)})),c="",l=!1;function f(d,u,p=1,M=0){let I=tp(e);if(!I)return;let[y,h,b]=I,C=t.clientWidth,S=t.clientHeight,R=t.offsetLeft,A=t.offsetTop,L=C/3,_=Math.min(S/6,78),v=_*.76,T=he(L*.52,Math.min(78,L*.8),v*2.7),w=(d-.04)/.88*7,x=C/2,E=_*3,m=jh()==="night",g=[],P=o.map(G=>he((p-.42-G.turn*.026)/.3)),D=P.reduce((G,V)=>G+1-Fa(V),0),U=Math.min(S*.42,L*.8,Math.sqrt(D*T*v*.9/Math.PI)),F=0;l=!1,o.forEach((G,V)=>{let q=Fa(P[V]),Q=w-G.at,z=G.side==="L"?L/2:C-L/2,X=(G.i+.5)*_,j=G.pair?Fa(Q/.85):0,fe=Math.sin(j*Math.PI),ae=Math.sin(q*Math.PI),me=G.pair?nn(.8,1.25,Q):0,Se=G.pair?0:ep((Q-.1)/.9),ve=rt(x,rt(z,x,j),q),Y=rt(E,X,q),de=v/2,ge=rt(Math.max(U,de*.6),de,he(q*2.6))*(1-.14*fe),Me=Math.max(0,T/2-de)*he(q*1.6-.6)*(1+.55*fe+.55*nn(.7,1,j))+de*.5*ae;g.push({x:R+ve,y:A+Y,half:Me,r:ge*(1-.15*Se)*(G.side==="R"?1-me:1),spike:Se*.4,calm:me,shine:m?Se:0}),Se>.01&&(l=!0),me>.5&&G.side==="L"&&F++,G.e.style.transform=`translate3d(${ve.toFixed(2)}px,${Y.toFixed(2)}px,0) translate(-50%,-50%)`,G.e.style.opacity=nn(.86,1,q)*(G.pair&&G.side==="R"?1-nn(.62,.9,j):1),G.e.classList.toggle("done",me>.5),G.e.classList.toggle("odd",Se>.3)}),n.classList.toggle("plain",!Kh(y,h,b,e.width/h,g,{join:Math.min(v*.42,(_-v)*1.6),far:v*.42,look:jh(),t:M/1e3}));let O=w<0?0:w<6.4?1:2,k=O+":"+F;if(k===c)return;c=k,n.dataset.phase=O;let W=(G,V,q)=>{G.firstElementChild.textContent=V,G.lastElementChild.textContent=q};O?(W(r,String(F),"matched one to one"),O===2?(W(s,"2","paid for, never queued"),W(a,"2","jobs that shouldn\u2019t be there")):(W(s,"6","paid orders"),W(a,"6","jobs in the queue"))):(W(s,"6","paid orders"),W(r,"=","The totals match"),W(a,"6","jobs in the queue")),i.textContent=O===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":O?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:f,scrub:!0,alive:()=>l}}var Hs=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],py=["Documents","Email","Calls","Web"],Jl=540;function ip(){let n=Qh(`<div class="film" style="--long:2.7"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${Hs.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=Hs.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let M=d[d.length-1];return M?.lane===u?M.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c){let l=tp(e);if(!l)return;let[f,d,u]=l,p=e.getBoundingClientRect(),M=he((c-.03)/.9)*Jl,I=d<600,y=I?0:104,h=(d-y)/90,b=F=>y+F/6*h,C=I?u<600?7:12:14,S=I?u<600?28:32:Math.min(48,u*.068),R=I?9:Math.min(20,S*.42),A=I?.7:1.5,L=F=>{f.font=`400 ${F}px "Inter Tight",system-ui,sans-serif`};f.textBaseline="middle";for(let F=0;F<4;F++){let O=C+S*(F+.5);f.strokeStyle=Da()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",f.lineWidth=1,f.beginPath(),f.moveTo(y,O+.5),f.lineTo(d,O+.5),f.stroke(),f.fillStyle=Da()?"#9a9fa4":"#666a6e",L(I?13:S<24?14:16),f.fillText(py[F],0,I?O-14:O)}let _=b(M),v=[],T=s.map(F=>{let O=F.getBoundingClientRect();return[O.left-p.left,O.top-p.top+O.height/2,O.width,O.height]}),w=I?12:he(T[0][3]*.46,12,28),x=F=>{let O=Hs[F][2].length,[k,W,G]=T[F];return I?[k+G-O*h,W]:[k+80,W]},E=F=>Fa((M-Hs[F.e][1]-F.i*1.1)/34),m=(F,O,k,W,G)=>{if(k>.8){let V=Math.min(k,W)/2;v.push({x:F+k/2,y:O,half:k/2-V,r:V,calm:G?1:0,shine:Da()&&!G?1:0})}};Hs.forEach(([,F,O,,,k],W)=>{let G=he((M-F-10)/26),V=Fa((M-F-O.length*1.1-22)/14),[q,Q]=x(W);V>0&&m(q+O.length*h*(1-V)/2,Q,O.length*h*V,w,k),s[W].style.setProperty("--k",G),s[W].style.setProperty("--in",`${(1-ep(G))*14}px`),s[W].full=V>=1});for(let F of r){let O=!!Hs[F.e][5],k=E(F),W=b(F.at),G=C+S*(F.lane+.5),[V,q]=x(F.e),Q=F.n*h-A;f.fillStyle=Da()?`rgba(255,255,255,${.2-.11*k})`:`rgba(11,12,13,${.13-.07*k})`,f.beginPath(),f.roundRect(W,G-R/2,Q,R,Math.min(Q,R)/2),f.fill(),k?s[F.e].full||m(rt(W,V+F.i*h,k),rt(G,q,k)-Math.sin(k*Math.PI)*10,rt(Q,F.n*h,k),rt(R,w,nn(.5,1,k)),O):m(W,G,Math.min(Q,_-W),R,O)}Kh(f,d,u,e.width/d,v,{join:I?5:11,far:I?6:12,look:jh()});let g=nn(Jl-1,Jl,M);f.globalAlpha=1-g,f.fillStyle=Da()?"#f3f3ef":"#0b0c0d",f.fillRect(_-.5,0,1,C+S*4+4),f.globalAlpha=1;let P=Hs.reduce((F,[O,k,,,,W])=>F+(M>k+14&&!W?(k-O)/60:0),0).toFixed(1),D=Math.min(M,Jl)+540,U=`${((D/60|0)+11)%12+1}:${String(Math.floor(D%60/6)*6).padStart(2,"0")}`;a!==P+U&&(a=P+U,t.textContent=P,i.textContent=U)}return{root:n,draw:o,scrub:!0}}function sp(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1,q:0}));function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=c.q=l.top>0?0:1),c.live=!1;continue}let d=e?1:he(-l.top/(l.height-f)),u=e?1:he(1-l.top/f),p=c.p+c.q,M=1-Math.exp(-o*9);c.p=c.p<0||e?d:c.p+(d-c.p)*M,c.q=e?1:c.q+(u-c.q)*M,Math.abs(c.p-d)<1e-4&&(c.p=d),Math.abs(c.q-u)<1e-4&&(c.q=u);let I=innerWidth+"x"+f;(c.d.scrub?c.p+c.q!==p||!e&&c.d.alive?.()||!c.live||c.size!==I:!c.d.still||!c.live||c.size!==I)&&c.d.draw(c.p,o,c.q,e?0:a),c.live=!0,c.size=I}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var wt=n=>document.getElementById(n),Xi=document.body,my=n=>[...document.querySelectorAll(n)],ru=n=>n.getBoundingClientRect(),ii=()=>innerHeight,Ii=matchMedia("(prefers-reduced-motion: reduce)").matches,za=matchMedia("(pointer: coarse)").matches,hp=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},gy=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),xy=matchMedia("(max-height:500px) and (orientation:landscape)"),Ms=["constant","pointone","lab","essays","about"],tu=Object.fromEntries(Fs.map(n=>[n.id,n.name])),rp=n=>Ms.indexOf(n),vy=(()=>{try{let n=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!n)return!0;let e=n.getExtension("WEBGL_debug_renderer_info"),t=String(n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})();if(vy){let n=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(e,...t){return/webgl/.test(e)?null:n.call(this,e,...t)},Zc((e,t,...i)=>{/WebGL context/.test(t)||console[e](t,...i)})}var up=n=>{let e=Kf[n];return`<header class="intro"><p>${e.text}</p><a class="more" href="${e.link[1]}">${e.link[0]}</a></header>`};for(let n of["lab","essays","about"])wt(n).insertAdjacentHTML("afterbegin",`<header class="intro"><p>${Fs.find(e=>e.id===n).text}</p></header>`);wt("constant").innerHTML=`${up("constant")}<div class="claim"><h3>Six paid orders. Six jobs in the queue. Two orders are missing.</h3><p><a class="more" href="https://constantmachines.com/order-check">Check your own</a></p></div><div id="demo1"></div>`;wt("pointone").innerHTML=`${up("pointone")}<div class="claim"><h3>A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.</h3><p>A made-up day.</p></div><div id="demo2"></div>`;var fp=[["demo1",np()],["demo2",ip()]];for(let[n,e]of fp)wt(n).replaceWith(e.root);var Ur=sp(fp.map(n=>n[1]),Ii);wt("list").innerHTML=zi.map(n=>`<a href="#${n.id}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("");wt("jobs").innerHTML=jf.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("");var dp=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t.map(([i,s])=>s?`<a href="${s}">${i}</a>`:`<span>${i}</span>`).join("")}</dd></div>`).join("");wt("also").innerHTML=dp(Rh.slice(0,2));wt("past").innerHTML=dp(Rh.slice(2));wt("contact").innerHTML=`<a class="mail" href="mailto:${Fl.mail}">${Fl.mail}</a><nav aria-label="Profiles">${Fl.links.map(([n,e])=>`<a class="more" href="${e}">${n}</a>`).join("")}</nav>`;var Ql={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},yy=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas></div><h3><a href="#lab-${n}">${Os[n].name}</a></h3><p>${Os[n].line}</p></article>`;for(let n in Ql)wt(n).insertAdjacentHTML("beforeend",Ql[n].map(yy).join(""));var ka=my("#tabs button"),nu="";function Ba(n){if(n!==nu){nu=n;for(let e of ka){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,wt(e.dataset.wall).hidden=!t}Ci.see()}}ka.forEach((n,e)=>{n.addEventListener("click",()=>Ba(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=ka[(e+i+ka.length)%ka.length];Ba(s.dataset.wall),s.focus()})});var _y=new URLSearchParams(location.search),My=["liquid","mercury","night"],Gs=_y.get("look")||hp("look")||"liquid";My.includes(Gs)||(Gs="liquid");var Fn=null,Rn="",Nn="",au=!1,ou=!1,Xn="",ap=0,pp=null,iu=innerWidth,mp=Qd(wt("menu"),{reduced:Ii}),gp=()=>{let n=Gs==="night";Xi.dataset.look=Gs,Xi.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4",Ur.redraw()};function Ws(){let n=!!(Rn||Xn||Nn);Fn&&(Fn.on=!n,Fn.drain(Rn?Math.min(1,.35+Math.max(0,scrollY/ii())):0),Fn.see(!Xn&&!Nn&&(!Rn||scrollY<ii()*.85))),Xi.dataset.view=Xn?"essay":Rn,wt("bar").classList.toggle("solid",Xn?scrollY>24:!!Rn&&scrollY>wt("home").offsetTop-76),Xi.classList.toggle("named",!n&&Fn?.at===0),mp.set(Xn?3:Rn?rp(Rn):Fn?rp(Fs[Fn.at].id):-1)}var xp=()=>{let n=Xn?zi.find(e=>e.id===Xn).title:Nn?Nn==="desert"?"Desert":Os[Nn].name:Rn?tu[Rn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function by(){if(innerWidth!==iu)return;let n=ii();for(let e of[wt("post"),...Ms.map(wt)]){let t=ru(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){pp={e,f:(n/2-t.top)/t.height};return}}}var op=0,Na=0;function wy(){let n=scrollY,e=n-op;if(op=n,!e)return;Na=e>0==Na>0?Na+e:e,!(Rn||Xn)||n<ii()*.4||n+ii()>document.documentElement.scrollHeight-140||Na<-14?Xi.classList.remove("reading"):Na>30&&Xi.classList.add("reading")}addEventListener("scroll",()=>{ou||(by(),Ws(),wy(),Ci.see())},{passive:!0});addEventListener("resize",()=>{let n=pp,e=za&&innerWidth!==iu&&!ou;iu=innerWidth,Ur.redraw(),e&&n&&requestAnimationFrame(()=>{let t=ru(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-ii()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Ur.redraw());var Sy="cubic-bezier(.6,.02,.1,1)",Ey=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?ii()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function Kl(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),Ii||!e||!n.animate)return i?.();let a=n.animate([{clipPath:Ey(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-ii()+"px"} 0px round 0px)`}],{duration:720,easing:Sy,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Ci=jd({touch:za,reduced:Ii,onleave:()=>lu()}),Vs=Yd({touch:za,reduced:Ii,onleave:()=>lu()}),Ty=n=>document.querySelector(`a[href="#lab-${n}"]`).closest(".tile").querySelector(".pic"),jl=n=>{let e=ru(n);return e.height&&e.bottom>40&&e.top<ii()-40?e:null};function eu(n){if(n===Nn)return;let e=Nn;Ba(Object.keys(Ql).find(s=>Ql[s].includes(n||e)));let t=Ty(n||e);if(e==="desert"&&Ci.open(!1),Nn=n,ou=!!n,xp(),n){e&&e!=="desert"&&Vs.exit();let s=jl(t);if(document.documentElement.style.overflow="hidden",Ur.pause(!0),n==="desert"){if(Xi.classList.add("playing"),!Ci.open(!0))return lu();Kl(wt("arena"),s)}else{Ci.hide(),Vs.enter(n);let r=()=>{Nn===n&&Xi.classList.add("playing")};s?Kl(wt("room"),s,!1,r):r()}return Ws()}Xi.classList.remove("playing"),document.documentElement.style.overflow="",Ur.pause(!1),au=!1;let i=t.closest(".tile").querySelector("a");if(jl(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=jl(t);s&&!Ii?Kl(wt("room"),s,!0,()=>{Nn||Vs.exit()}):Vs.exit()}i.focus({preventScroll:!0}),Ws(),Ci.see()}function lu(){let n=Nn,e=()=>{history.replaceState(null,"","#lab"),cu()};if(!au)return e();history.back(),setTimeout(()=>{Nn===n&&e()},400)}wt("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&(au=!0)});var Ay="cubic-bezier(.16,.9,.2,1)",lp=n=>Fs.findIndex(e=>e.id===n),Ua=null;function Ry(n){if(n===Rn)return;let e=Rn,t=wt("home"),i=()=>{Ua=null,t.hidden=!0;for(let r of Ms)wt(r).classList.remove("now")};if(Rn=n,Ua?.cancel(),Ua=null,!n){Fn.to(ec?0:lp(e),!0);let r=Math.min(scrollY,ii());if(scrollTo({top:0,behavior:"instant"}),Ws(),Ii||!t.animate)return i();Ua=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${ii()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),Ua.onfinish=i;return}t.hidden=!1;for(let r of Ms)wt(r).classList.toggle("now",r===n);let s=Ms[(Ms.indexOf(n)+1)%Ms.length];wt("onward").href="#"+s,wt("onward").innerHTML=`<b>${tu[s]}</b><span>${Fs.find(r=>r.id===s).text}</span>`,wt("onward").setAttribute("aria-label","Next: "+tu[s]),scrollTo({top:0,behavior:"instant"}),Fn.to(lp(n),Oa),Ws(),Ur.redraw(),Ci.see(),!(Oa||Ii||!t.animate)&&t.animate([{transform:`translateY(${ii()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:Ay,fill:"backwards"})}function Cy(n){let e=zi[(zi.indexOf(n)+1)%zi.length];wt("post").innerHTML=`<h1>${n.title}</h1><div class="text">${n.text.map(t=>`<p>${t}</p>`).join("")}</div><a class="next" href="#${e.id}" aria-label="Next: ${e.title}"><b>${e.title}</b><span>${e.teaser}</span></a>`}var Oa=!0,ec=!1;function cu(){let n=decodeURIComponent(location.hash.slice(1)),e=n.startsWith("lab-")?n.slice(4):"",t=e==="desert"||Os[e]?e:"",i=zi.find(r=>r.id===n),s=!!Xn;if(i){Nn&&eu(""),Xn||(ap=scrollY);let r=document.querySelector(`#list a[href="#${n}"]`),a=r&&jl(r);Xn=n,Cy(i),wt("post").hidden=!1,wt("home").hidden=!0,Vs.quiet(!0),scrollTo({top:0,behavior:"instant"}),Oa||Kl(wt("post"),a,!1,null,wt("post").offsetHeight)}else{let r=t?"lab":n==="work"?"constant":n==="contact"?"about":Ms.includes(n)?n:"";Xn&&(Xn="",wt("post").hidden=!0,wt("home").hidden=!Rn,Vs.quiet(!1)),Nn&&!t&&eu(""),r!==Rn?Ry(r):s&&!Oa&&scrollTo({top:ap,behavior:"instant"}),t&&eu(t)}ec&&Fn.to(0,!0),Oa=ec=!1,xp(),Ws()}addEventListener("hashchange",cu);document.addEventListener("click",n=>{let e=n.target.closest('a[href^="#"]');e&&(e.hash==="#top"?(n.preventDefault(),location.hash?(ec=!0,location.hash=""):Fn.to(0)):e.hash===location.hash&&!e.closest(".tile")&&(n.preventDefault(),scrollTo({top:0,behavior:Ii?"instant":"smooth"})))});Ba("games");gp();Fn=Zf(wt("lander"),{reduced:Ii,touch:za,cards:Fs,look:Gs,upright:()=>gy.matches,low:()=>xy.matches,tools:wt("bar"),onstep:()=>{Fn&&Ws()},onlook:n=>{Gs=n,hp("look",n),gp()}});cu();window.__room=Vs;window.__nav=mp;window.__home=Fn;window.__page={get view(){return Rn},get look(){return Gs},get group(){return nu},showGroup:Ba};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Ci.build(),Ci.see()},za?800:1300))},{rootMargin:"130% 0px"}).observe(wt("arena"));var su=new Set,cp=0;function vp(){document.hidden||!su.size||cp>5||(cp++,su.delete("world")&&Ci.mend())}document.addEventListener("webglcontextlost",n=>{su.add(n.target.id),setTimeout(vp,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(vp,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
