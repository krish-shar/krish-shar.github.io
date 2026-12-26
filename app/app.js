var Vp=Object.defineProperty;var Gp=(n,e)=>{for(var t in e)Vp(n,t,{get:e[t],enumerable:!0})};var Xu=0,zc=1,$u=2;var ca=1,Yu=2,Mr=3,as=0,Ln=1,dn=2,zt=0,br=1,Hc=2,Vc=3,Gc=4,os=5;var fi=100,Zu=101,Ju=102,Ku=103,$o=104,ju=200,di=201,Qu=202,ef=203,Wc=204,qc=205,tf=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,xo=0,vo=1,yo=2,fr=3,_o=4,Mo=5,bo=6,wo=7,Xc=0,uf=1,ff=2,Gn=0,$c=1,Yc=2,Zc=3,Jc=4,Kc=5,jc=6,Qc=7;var eh=300,ls=301,Ds=302,Yo=303,Zo=304,ha=306,So=1e3,Mi=1001,Eo=1002,fn=1003,df=1004;var ua=1005;var Mt=1006,Jo=1007;var pn=1008;var Wn=1009,th=1010,nh=1011,wr=1012,Ko=1013,qn=1014,Dn=1015,Et=1016,jo=1017,Qo=1018,Sr=1020,ih=35902,sh=35899,rh=1021,ah=1022,ln=1023,bi=1026,cs=1027,fa=1028,el=1029,Ai=1030,tl=1031;var nl=1033,da=33776,pa=33777,ma=33778,ga=33779,il=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,ul=37489,xa=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,xl=37812,vl=37813,yl=37814,_l=37815,Ml=37816,bl=37817,wl=37818,Sl=37819,El=37820,Tl=37821,Al=36492,Rl=36494,Cl=36495,Il=36283,Pl=36284,va=36285,Ll=36286;var Zr=2300,To=2301,mo=2302,Fc=2303,Nc=2400,Uc=2401,kc=2402;var pf=3200;var oh=0,mf=1,jn="",zn="srgb",Jr="srgb-linear",Kr="linear",Ut="srgb";var go=7680;var gf=519,xf=512,vf=513,yf=514,Dl=515,_f=516,Mf=517,Fl=518,bf=519,wf=35044;var ya="300 es",ui=2e3,jr=2001;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sf(){let n=Qr("canvas");return n.style.display="block",n}var Tu={},Ps=null;function lh(n){Ps=n}function ch(...n){let e="THREE."+n.shift();Ps?Ps("log",e,...n):console.log(e,...n)}function Ef(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=Ef(n);let e="THREE."+n.shift();if(Ps)Ps("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Ef(n);let e="THREE."+n.shift();if(Ps)Ps("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Is(...n){let e=n.join(" ");e in Tu||(Tu[e]=!0,nt(...n))}function Tf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Af={[xo]:vo,[yo]:bo,[_o]:wo,[fr]:Mo,[vo]:xo,[bo]:yo,[wo]:_o,[Mo]:fr},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=1234567,$r=Math.PI/180,dr=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function hh(n,e){return(n%e+e)%e}function Xp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $p(n,e,t){return n!==e?(t-n)/(e-n):0}function Yr(n,e,t){return(1-t)*n+t*e}function Yp(n,e,t,i){return Yr(n,e,1-Math.exp(-t*i))}function Zp(n,e=1){return e-Math.abs(hh(n,e*2)-e)}function Jp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Qp(n,e){return n+Math.random()*(e-n)}function e0(n){return n*(.5-Math.random())}function t0(n){n!==void 0&&(Au=n);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function n0(n){return n*$r}function i0(n){return n*dr}function s0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function r0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function a0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),M=a((i-e)/2);switch(s){case"XYX":n.set(o*f,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*f,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*f,o*l);break;case"XZX":n.set(o*f,c*M,c*p,o*l);break;case"YXY":n.set(c*p,o*f,c*M,o*l);break;case"ZYZ":n.set(c*M,c*p,o*f,o*l);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function In(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var uh={DEG2RAD:$r,RAD2DEG:dr,generateUUID:Er,clamp:vt,euclideanModulo:hh,mapLinear:Xp,inverseLerp:$p,lerp:Yr,damp:Yp,pingpong:Zp,smoothstep:Jp,smootherstep:Kp,randInt:jp,randFloat:Qp,randFloatSpread:e0,seededRandom:t0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:a0,setQuaternionFromProperEuler:o0,normalize:In,denormalize:hr},gh=class gh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gh.prototype.isVector2=!0;var je=gh,Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],M=r[a+2],I=r[a+3];if(d!==I||c!==u||l!==p||f!==M){let y=c*u+l*p+f*M+d*I;y<0&&(u=-u,p=-p,M=-M,I=-I,y=-y);let h=1-o;if(y<.9995){let b=Math.acos(y),C=Math.sin(b);h=Math.sin(h*b)/C,o=Math.sin(o*b)/C,c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+I*o}else{c=c*h+u*o,l=l*h+p*o,f=f*h+M*o,d=d*h+I*o;let b=1/Math.sqrt(c*c+l*l+f*f+d*d);c*=b,l*=b,f*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],M=r[a+3];return e[t]=o*M+f*d+c*p-l*u,e[t+1]=c*M+f*u+l*d-o*p,e[t+2]=l*M+f*p+o*u-c*d,e[t+3]=f*M-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),M=c(r/2);switch(a){case"XYZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"YXZ":this._x=u*f*d+l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"ZXY":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d-u*p*M;break;case"ZYX":this._x=u*f*d-l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d+u*p*M;break;case"YZX":this._x=u*f*d+l*p*M,this._y=l*p*d+u*f*M,this._z=l*f*M-u*p*d,this._w=l*f*d-u*p*M;break;case"XZY":this._x=u*f*d-l*p*M,this._y=l*p*d-u*f*M,this._z=l*f*M+u*p*d,this._w=l*f*d+u*p*M;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+a*o+s*l-r*c,this._y=s*f+a*c+r*o-i*l,this._z=r*f+a*l+i*c-s*o,this._w=a*f-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),f=Math.sin(l);c=Math.sin(c*l)/f,t=Math.sin(t*l)/f,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xh=class xh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*f,this.y=i+c*f+o*l-r*d,this.z=s+c*d+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xh.prototype.isVector3=!0;var ee=xh,pc=new ee,Ru=new Hn,vh=class vh{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],d=i[7],u=i[2],p=i[5],M=i[8],I=s[0],y=s[3],h=s[6],b=s[1],C=s[4],w=s[7],A=s[2],R=s[5],L=s[8];return r[0]=a*I+o*b+c*A,r[3]=a*y+o*C+c*R,r[6]=a*h+o*w+c*L,r[1]=l*I+f*b+d*A,r[4]=l*y+f*C+d*R,r[7]=l*h+f*w+d*L,r[2]=u*I+p*b+M*A,r[5]=u*y+p*C+M*R,r[8]=u*h+p*w+M*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-i*r*f+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=f*a-o*l,u=o*c-f*r,p=l*r-a*c,M=t*d+i*u+s*p;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=d*I,e[1]=(s*l-f*i)*I,e[2]=(o*i-s*a)*I,e[3]=u*I,e[4]=(f*t-s*c)*I,e[5]=(s*r-o*t)*I,e[6]=p*I,e[7]=(i*c-l*t)*I,e[8]=(a*t-i*r)*I,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return Is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return Is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var ot=vh,mc=new ot,Cu=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function l0(){let n={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Is("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Is("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jr]:{primaries:e,whitePoint:i,transfer:Kr,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:Cu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),n}var _t=l0();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ks===void 0&&(Ks=Qr("canvas")),Ks.width=e.width,Ks.height=e.height;let s=Ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=zi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c0=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Er(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gc(s[a].image)):r.push(gc(s[a]))}else r=gc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var h0=0,xc=new ee,Pn=class n extends wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=Mt,a=pn,o=ln,c=Wn,l=n.DEFAULT_ANISOTROPY,f=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=Er(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==eh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case So:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case So:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=eh;Pn.DEFAULT_ANISOTROPY=1;var yh=class yh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],f=c[4],d=c[8],u=c[1],p=c[5],M=c[9],I=c[2],y=c[6],h=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-I)<.01&&Math.abs(M-y)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+I)<.1&&Math.abs(M+y)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,w=(p+1)/2,A=(h+1)/2,R=(f+u)/4,L=(d+I)/4,_=(M+y)/4;return C>w&&C>A?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=R/i,r=L/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=R/s,r=_/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=L/r,s=_/r),this.set(i,s,r,t),this}let b=Math.sqrt((y-M)*(y-M)+(d-I)*(d-I)+(u-f)*(u-f));return Math.abs(b)<.001&&(b=1),this.x=(y-M)/b,this.y=(d-I)/b,this.z=(u-f)/b,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yh.prototype.isVector4=!0;var bt=yh,Ro=class extends wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Pn(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rt=class extends Ro{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ea=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xo=class Xo{constructor(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y)}set(e,t,i,s,r,a,o,c,l,f,d,u,p,M,I,y){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=M,h[11]=I,h[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/js.setFromMatrixColumn(e,0).length(),r=1/js.setFromMatrixColumn(e,1).length(),a=1/js.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,M=o*f,I=o*d;t[0]=c*f,t[4]=-c*d,t[8]=l,t[1]=p+M*l,t[5]=u-I*l,t[9]=-o*c,t[2]=I-u*l,t[6]=M+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,M=l*f,I=l*d;t[0]=u+I*o,t[4]=M*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-M,t[6]=I+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,M=l*f,I=l*d;t[0]=u-I*o,t[4]=-a*d,t[8]=M+p*o,t[1]=p+M*o,t[5]=a*f,t[9]=I-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,M=o*f,I=o*d;t[0]=c*f,t[4]=M*l-p,t[8]=u*l+I,t[1]=c*d,t[5]=I*l+u,t[9]=p*l-M,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,M=o*c,I=o*l;t[0]=c*f,t[4]=I-u*d,t[8]=M*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*d+M,t[10]=u-I*d}else if(e.order==="XZY"){let u=a*c,p=a*l,M=o*c,I=o*l;t[0]=c*f,t[4]=-d,t[8]=l*f,t[1]=u*d+I,t[5]=a*f,t[9]=p*d-M,t[2]=M*d-p,t[6]=o*f,t[10]=I*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u0,e,f0)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ji.crossVectors(i,On),Ji.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ji.crossVectors(i,On)),Ji.normalize(),Za.crossVectors(On,Ji),s[0]=Ji.x,s[4]=Za.x,s[8]=On.x,s[1]=Ji.y,s[5]=Za.y,s[9]=On.y,s[2]=Ji.z,s[6]=Za.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],d=i[5],u=i[9],p=i[13],M=i[2],I=i[6],y=i[10],h=i[14],b=i[3],C=i[7],w=i[11],A=i[15],R=s[0],L=s[4],_=s[8],x=s[12],T=s[1],S=s[5],v=s[9],E=s[13],m=s[2],g=s[6],P=s[10],D=s[14],U=s[3],F=s[7],O=s[11],k=s[15];return r[0]=a*R+o*T+c*m+l*U,r[4]=a*L+o*S+c*g+l*F,r[8]=a*_+o*v+c*P+l*O,r[12]=a*x+o*E+c*D+l*k,r[1]=f*R+d*T+u*m+p*U,r[5]=f*L+d*S+u*g+p*F,r[9]=f*_+d*v+u*P+p*O,r[13]=f*x+d*E+u*D+p*k,r[2]=M*R+I*T+y*m+h*U,r[6]=M*L+I*S+y*g+h*F,r[10]=M*_+I*v+y*P+h*O,r[14]=M*x+I*E+y*D+h*k,r[3]=b*R+C*T+w*m+A*U,r[7]=b*L+C*S+w*g+A*F,r[11]=b*_+C*v+w*P+A*O,r[15]=b*x+C*E+w*D+A*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],f=e[2],d=e[6],u=e[10],p=e[14],M=e[3],I=e[7],y=e[11],h=e[15],b=c*p-l*u,C=o*p-l*d,w=o*u-c*d,A=a*p-l*f,R=a*u-c*f,L=a*d-o*f;return t*(I*b-y*C+h*w)-i*(M*b-y*A+h*R)+s*(M*C-I*A+h*L)-r*(M*w-I*R+y*L)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],f=e[10];return t*(a*f-o*l)-i*(r*f-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],f=e[8],d=e[9],u=e[10],p=e[11],M=e[12],I=e[13],y=e[14],h=e[15],b=t*o-i*a,C=t*c-s*a,w=t*l-r*a,A=i*c-s*o,R=i*l-r*o,L=s*l-r*c,_=f*I-d*M,x=f*y-u*M,T=f*h-p*M,S=d*y-u*I,v=d*h-p*I,E=u*h-p*y,m=b*E-C*v+w*S+A*T-R*x+L*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=(o*E-c*v+l*S)*g,e[1]=(s*v-i*E-r*S)*g,e[2]=(I*L-y*R+h*A)*g,e[3]=(u*R-d*L-p*A)*g,e[4]=(c*T-a*E-l*x)*g,e[5]=(t*E-s*T+r*x)*g,e[6]=(y*w-M*L-h*C)*g,e[7]=(f*L-u*w+p*C)*g,e[8]=(a*v-o*T+l*_)*g,e[9]=(i*T-t*v-r*_)*g,e[10]=(M*R-I*w+h*b)*g,e[11]=(d*w-f*R-p*b)*g,e[12]=(o*x-a*S-c*_)*g,e[13]=(t*S-i*x+s*_)*g,e[14]=(I*C-M*A-y*b)*g,e[15]=(f*A-d*C+u*b)*g,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,f=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,f*o+i,f*c-s*a,0,l*c-s*o,f*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,f=a+a,d=o+o,u=r*l,p=r*f,M=r*d,I=a*f,y=a*d,h=o*d,b=c*l,C=c*f,w=c*d,A=i.x,R=i.y,L=i.z;return s[0]=(1-(I+h))*A,s[1]=(p+w)*A,s[2]=(M-C)*A,s[3]=0,s[4]=(p-w)*R,s[5]=(1-(u+h))*R,s[6]=(y+b)*R,s[7]=0,s[8]=(M+C)*L,s[9]=(y-b)*L,s[10]=(1-(u+I))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),c=js.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,f=1/o,d=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=d,oi.elements[9]*=d,oi.elements[10]*=d,t.setFromRotationMatrix(oi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=ui,c=!1){let l=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),M,I;if(c)M=r/(a-r),I=a*r/(a-r);else if(o===ui)M=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===jr)M=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=M,l[14]=I,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ui,c=!1){let l=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),M,I;if(c)M=1/(a-r),I=a/(a-r);else if(o===ui)M=-2/(a-r),I=-(a+r)/(a-r);else if(o===jr)M=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=M,l[14]=I,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xo.prototype.isMatrix4=!0;var Yt=Xo,js=new ee,oi=new Yt,u0=new ee(0,0,0),f0=new ee(1,1,1),Ji=new ee,Za=new ee,On=new ee,Pu=new Yt,Lu=new Hn,Si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d0=0,Du=new ee,Qs=new Hn,Fi=new Yt,Ja=new ee,Gr=new ee,p0=new ee,m0=new Hn,Fu=new ee(1,0,0),Nu=new ee(0,1,0),Uu=new ee(0,0,1),ku={type:"added"},g0={type:"removed"},er={type:"childadded",child:null},vc={type:"childremoved",child:null},Zn=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new Si,i=new Hn,s=new ee(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new ot}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ja.copy(e):Ja.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Gr,Ja,this.up):Fi.lookAt(Ja,Gr,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ku),er.child=e,this.dispatchEvent(er),er.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g0),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ku),er.child=e,this.dispatchEvent(er),er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,p0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,m0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),M=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),M.length>0&&(i.nodes=M)}return i.object=s,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zn.DEFAULT_UP=new ee(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cs=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let I of e.hand.values()){let y=t.getJointPose(I,i),h=this._getHandJoint(l,I);y!==null&&(h.matrix.fromArray(y.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=y.radius),h.visible=y!==null}let f=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,M=.005;l.inputState.pinching&&u>p+M?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-M&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Cs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function yc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=hh(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=yc(a,r,e+1/3),this.g=yc(a,r,e),this.b=yc(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){let i=Rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return _t.workingToColorSpace(En.copy(this),e),Math.round(vt(En.r*255,0,255))*65536+Math.round(vt(En.g*255,0,255))*256+Math.round(vt(En.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(En.copy(this),t);let i=En.r,s=En.g,r=En.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=zn){_t.workingToColorSpace(En.copy(this),e);let t=En.r,i=En.g,s=En.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Ka);let i=Yr(Ki.h,Ka.h,t),s=Yr(Ki.s,Ka.s,t),r=Yr(Ki.l,Ka.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new gt;gt.NAMES=Rf;var qt=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new ee,Ni=new ee,_c=new ee,Ui=new ee,tr=new ee,nr=new ee,Ou=new ee,Mc=new ee,bc=new ee,wc=new ee,Sc=new bt,Ec=new bt,Tc=new bt,ts=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){li.subVectors(s,t),Ni.subVectors(i,t),_c.subVectors(e,t);let a=li.dot(li),o=li.dot(Ni),c=li.dot(_c),l=Ni.dot(Ni),f=Ni.dot(_c),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*f)*u,M=(a*f-o*c)*u;return r.set(1-p-M,M,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ui.x),c.addScaledVector(a,Ui.y),c.addScaledVector(o,Ui.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Sc.setScalar(0),Ec.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),Ec.fromBufferAttribute(e,i),Tc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(Ec,r.y),a.addScaledVector(Tc,r.z),a}static isFrontFacing(e,t,i,s){return li.subVectors(i,t),Ni.subVectors(e,t),li.cross(Ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),nr.subVectors(r,i),Mc.subVectors(e,i);let c=tr.dot(Mc),l=nr.dot(Mc);if(c<=0&&l<=0)return t.copy(i);bc.subVectors(e,s);let f=tr.dot(bc),d=nr.dot(bc);if(f>=0&&d<=f)return t.copy(s);let u=c*d-f*l;if(u<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(tr,a);wc.subVectors(e,r);let p=tr.dot(wc),M=nr.dot(wc);if(M>=0&&p<=M)return t.copy(r);let I=p*l-c*M;if(I<=0&&l>=0&&M<=0)return o=l/(l-M),t.copy(i).addScaledVector(nr,o);let y=f*M-p*d;if(y<=0&&d-f>=0&&p-M>=0)return Ou.subVectors(r,s),o=(d-f)/(d-f+(p-M)),t.copy(s).addScaledVector(Ou,o);let h=1/(y+I+u);return a=I*h,o=u*h,t.copy(i).addScaledVector(tr,a).addScaledVector(nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ns=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Qa.subVectors(this.max,Wr),ir.subVectors(e.a,Wr),sr.subVectors(e.b,Wr),rr.subVectors(e.c,Wr),ji.subVectors(sr,ir),Qi.subVectors(rr,sr),Es.subVectors(ir,rr);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Es.z,Es.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Es.z,0,-Es.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Es.y,Es.x,0];return!Ac(t,ir,sr,rr,Qa)||(t=[1,0,0,0,1,0,0,0,1],!Ac(t,ir,sr,rr,Qa))?!1:(eo.crossVectors(ji,Qi),t=[eo.x,eo.y,eo.z],Ac(t,ir,sr,rr,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ci=new ee,ja=new ns,ir=new ee,sr=new ee,rr=new ee,ji=new ee,Qi=new ee,Es=new ee,Wr=new ee,Qa=new ee,eo=new ee,Ts=new ee;function Ac(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=e.dot(Ts),l=t.dot(Ts),f=i.dot(Ts);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>o)return!1}return!0}var Bi=v0();function v0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,f=0;for(;(l&8388608)===0;)l<<=1,f-=8388608;l&=-8388609,f+=947912704,r[c]=l|f}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function y0(n){Math.abs(n)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),n=vt(n,-65504,65504),Bi.floatView[0]=n;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function _0(n){let e=n>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(n&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var Jn=class{static toHalfFloat(e){return y0(e)}static fromHalfFloat(e){return _0(e)}},en=new ee,to=new je,M0=0,xn=class extends wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wf,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=In(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),i=In(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),i=In(i,this.array),s=In(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=In(t,this.array),i=In(i,this.array),s=In(s,this.array),r=In(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var na=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ia=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var tn=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},b0=new ns,qr=new ee,Rc=new ee,gr=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Rc)),this.expandByPoint(qr.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},w0=0,Yn=new Yt,Cc=new Zn,ar=new ee,Bn=new ns,Xr=new ns,un=new ee,vn=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Xr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Bn.min,Xr.min),Bn.expandByPoint(un),un.addVectors(Bn.max,Xr.max),Bn.expandByPoint(un)):(Bn.expandByPoint(Xr.min),Bn.expandByPoint(Xr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)un.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(un));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)un.fromBufferAttribute(o,l),c&&(ar.fromBufferAttribute(e,l),un.add(ar)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new ee,c[_]=new ee;let l=new ee,f=new ee,d=new ee,u=new je,p=new je,M=new je,I=new ee,y=new ee;function h(_,x,T){l.fromBufferAttribute(i,_),f.fromBufferAttribute(i,x),d.fromBufferAttribute(i,T),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,x),M.fromBufferAttribute(r,T),f.sub(l),d.sub(l),p.sub(u),M.sub(u);let S=1/(p.x*M.y-M.x*p.y);isFinite(S)&&(I.copy(f).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(S),y.copy(d).multiplyScalar(p.x).addScaledVector(f,-M.x).multiplyScalar(S),o[_].add(I),o[x].add(I),o[T].add(I),c[_].add(y),c[x].add(y),c[T].add(y))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,x=b.length;_<x;++_){let T=b[_],S=T.start,v=T.count;for(let E=S,m=S+v;E<m;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let C=new ee,w=new ee,A=new ee,R=new ee;function L(_){A.fromBufferAttribute(s,_),R.copy(A);let x=o[_];C.copy(x),C.sub(A.multiplyScalar(A.dot(x))).normalize(),w.crossVectors(R,x);let S=w.dot(c[_])<0?-1:1;a.setXYZW(_,C.x,C.y,C.z,S)}for(let _=0,x=b.length;_<x;++_){let T=b[_],S=T.start,v=T.count;for(let E=S,m=S+v;E<m;E+=3)L(e.getX(E+0)),L(e.getX(E+1)),L(e.getX(E+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new ee,r=new ee,a=new ee,o=new ee,c=new ee,l=new ee,f=new ee,d=new ee;if(e)for(let u=0,p=e.count;u<p;u+=3){let M=e.getX(u+0),I=e.getX(u+1),y=e.getX(u+2);s.fromBufferAttribute(t,M),r.fromBufferAttribute(t,I),a.fromBufferAttribute(t,y),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,I),l.fromBufferAttribute(i,y),o.add(f),c.add(f),l.add(f),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(I,c.x,c.y,c.z),i.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(o,c){let l=o.array,f=o.itemSize,d=o.normalized,u=new l.constructor(c.length*f),p=0,M=0;for(let I=0,y=c.length;I<y;I++){o.isInterleavedBufferAttribute?p=c[I]*o.data.stride+o.offset:p=c[I]*f;for(let h=0;h<f;h++)u[M++]=l[p++]}return new xn(u,f,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let f=0,d=l.length;f<d;f++){let u=l[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];f.push(p.toJSON(e.data))}f.length>0&&(s[c]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],d=r[l];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new ee,S0=new ee,E0=new ot,hi=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ic.subVectors(i,t).cross(S0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E0.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T0=0,Ls=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=br,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=qc,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new ee,Pc=new ee,no=new ee,io=new ee,Io=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Pc.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(no),o=io.dot(this.direction),c=-io.dot(no),l=io.lengthSq(),f=Math.abs(1-a*a),d,u,p,M;if(f>0)if(d=a*c-o,u=a*o-c,M=r*f,d>=0)if(u>=-M)if(u<=M){let I=1/f;d*=I,u*=I,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-M?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=M?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(no,u),p}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,M=t.x-a.x,I=t.y-a.y,y=t.z-a.z,h=i.x-a.x,b=i.y-a.y,C=i.z-a.z,w=Math.abs(c),A=Math.abs(l),R=Math.abs(f),L,_,x,T,S,v,E,m,g,P,D,U;if(w>=A&&w>=R?(x=c,v=d,g=M,U=h,c>=0?(L=l,_=f,T=u,S=p,E=I,m=y,P=b,D=C):(L=f,_=l,T=p,S=u,E=y,m=I,P=C,D=b)):A>=R?(x=l,v=u,g=I,U=b,l>=0?(L=f,_=c,T=p,S=d,E=y,m=M,P=C,D=h):(L=c,_=f,T=d,S=p,E=M,m=y,P=h,D=C)):(x=f,v=p,g=y,U=C,f>=0?(L=c,_=l,T=d,S=u,E=M,m=I,P=h,D=b):(L=l,_=c,T=u,S=d,E=I,m=M,P=b,D=h)),x===0)return null;let F=L/x,O=_/x,k=1/x,W=T-F*v,G=S-O*v,H=E-F*g,q=m-O*g,Q=P-F*U,z=D-O*U,X=Q*q-z*H,K=W*z-G*Q,oe=H*G-q*W;if(s){if(X<0||K<0||oe<0)return null}else if((X<0||K<0||oe<0)&&(X>0||K>0||oe>0))return null;let se=X+K+oe;if(se===0)return null;let pe=k*(X*v+K*g+oe*U);return(se>0?pe<0:pe>0)?null:this.at(pe/se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sa=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bu=new Yt,As=new Io,so=new gr,zu=new ee,ro=new ee,ao=new ee,oo=new ee,Lc=new ee,lo=new ee,Hu=new ee,co=new ee,mt=class extends Zn{constructor(e=new vn,t=new sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let f=o[c],d=r[c];f!==0&&(Lc.fromBufferAttribute(d,e),a?lo.addScaledVector(Lc,f):lo.addScaledVector(Lc.sub(t),f))}t.add(lo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(so.containsPoint(As.origin)===!1&&(As.intersectSphere(so,zu)===null||As.origin.distanceToSquared(zu)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),As.copy(e.ray).applyMatrix4(Bu),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let M=0,I=u.length;M<I;M++){let y=u[M],h=a[y.materialIndex],b=Math.max(y.start,p.start),C=Math.min(o.count,Math.min(y.start+y.count,p.start+p.count));for(let w=b,A=C;w<A;w+=3){let R=o.getX(w),L=o.getX(w+1),_=o.getX(w+2);s=ho(this,h,e,i,l,f,d,R,L,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),I=Math.min(o.count,p.start+p.count);for(let y=M,h=I;y<h;y+=3){let b=o.getX(y),C=o.getX(y+1),w=o.getX(y+2);s=ho(this,a,e,i,l,f,d,b,C,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,I=u.length;M<I;M++){let y=u[M],h=a[y.materialIndex],b=Math.max(y.start,p.start),C=Math.min(c.count,Math.min(y.start+y.count,p.start+p.count));for(let w=b,A=C;w<A;w+=3){let R=w,L=w+1,_=w+2;s=ho(this,h,e,i,l,f,d,R,L,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{let M=Math.max(0,p.start),I=Math.min(c.count,p.start+p.count);for(let y=M,h=I;y<h;y+=3){let b=y,C=y+1,w=y+2;s=ho(this,a,e,i,l,f,d,b,C,w),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}};function A0(n,e,t,i,s,r,a,o){let c;if(e.side===Ln?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===as,o),c===null)return null;co.copy(o),co.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(co);return l<t.near||l>t.far?null:{distance:l,point:co.clone(),object:n}}function ho(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,ro),n.getVertexPosition(c,ao),n.getVertexPosition(l,oo);let f=A0(n,e,t,i,ro,ao,oo,Hu);if(f){let d=new ee;ts.getBarycoord(Hu,ro,ao,oo,d),s&&(f.uv=ts.getInterpolatedAttribute(s,o,c,l,d,new je)),r&&(f.uv1=ts.getInterpolatedAttribute(r,o,c,l,d,new je)),a&&(f.normal=ts.getInterpolatedAttribute(a,o,c,l,d,new ee),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new ee,materialIndex:0};ts.getNormal(ro,ao,oo,u.normal),f.face=u,f.barycoord=d}return f}var Kn=class extends Pn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=fn,f=fn,d,u){super(null,a,o,c,l,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=new gr,R0=new je(.5,.5),uo=new ee,ra=class{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],f=r[4],d=r[5],u=r[6],p=r[7],M=r[8],I=r[9],y=r[10],h=r[11],b=r[12],C=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,p-f,h-M,A-b).normalize(),s[1].setComponents(l+a,p+f,h+M,A+b).normalize(),s[2].setComponents(l+o,p+d,h+I,A+C).normalize(),s[3].setComponents(l-o,p-d,h-I,A-C).normalize(),i)s[4].setComponents(c,u,y,w).normalize(),s[5].setComponents(l-c,p-u,h-y,A-w).normalize();else if(s[4].setComponents(l-c,p-u,h-y,A-w).normalize(),t===ui)s[5].setComponents(l+c,p+u,h+y,A+w).normalize();else if(t===jr)s[5].setComponents(c,u,y,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=R0.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(uo.x=s.normal.x>0?e.max.x:e.min.x,uo.y=s.normal.y>0?e.max.y:e.min.y,uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var aa=class extends Pn{constructor(e=[],t=ls,i,s,r,a,o,c,l,f){super(e,t,i,s,r,a,o,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xr=class extends Pn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends Pn{constructor(e,t,i=qn,s,r,a,o=fn,c=fn,l,f=bi,d=1){if(f!==bi&&f!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends Ei{constructor(e,t=qn,i=ls,s,r,a=fn,o=fn,c,l=bi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},oa=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vr=class n extends vn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],f=[],d=[],u=0,p=0;M("z","y","x",-1,-1,i,t,e,a,r,0),M("z","y","x",1,-1,i,t,-e,a,r,1),M("x","z","y",1,1,e,i,t,s,a,2),M("x","z","y",1,-1,e,i,-t,s,a,3),M("x","y","z",1,-1,e,t,i,s,r,4),M("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(f,3)),this.setAttribute("uv",new tn(d,2));function M(I,y,h,b,C,w,A,R,L,_,x){let T=w/L,S=A/_,v=w/2,E=A/2,m=R/2,g=L+1,P=_+1,D=0,U=0,F=new ee;for(let O=0;O<P;O++){let k=O*S-E;for(let W=0;W<g;W++){let G=W*T-v;F[I]=G*b,F[y]=k*C,F[h]=m,l.push(F.x,F.y,F.z),F[I]=0,F[y]=0,F[h]=R>0?1:-1,f.push(F.x,F.y,F.z),d.push(W/L),d.push(1-O/_),D+=1}}for(let O=0;O<_;O++)for(let k=0;k<L;k++){let W=u+k+g*O,G=u+k+g*(O+1),H=u+(k+1)+g*(O+1),q=u+(k+1)+g*O;c.push(W,G,q),c.push(G,H,q),U+=6}o.addGroup(p,U,x),p+=U,u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xt=class n extends vn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,f=c+1,d=e/o,u=t/c,p=[],M=[],I=[],y=[];for(let h=0;h<f;h++){let b=h*u-a;for(let C=0;C<l;C++){let w=C*d-r;M.push(w,-b,0),I.push(0,0,1),y.push(C/o),y.push(1-h/c)}}for(let h=0;h<c;h++)for(let b=0;b<o;b++){let C=b+l*h,w=b+l*(h+1),A=b+1+l*(h+1),R=b+1+l*h;p.push(C,w,R),p.push(w,A,R)}this.setIndex(p),this.setAttribute("position",new tn(M,3)),this.setAttribute("normal",new tn(I,3)),this.setAttribute("uv",new tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var yr=class n extends vn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,f=[],d=new ee,u=new ee,p=[],M=[],I=[],y=[];for(let h=0;h<=i;h++){let b=[],C=h/i,w=a+C*o,A=e*Math.cos(w),R=Math.sqrt(e*e-A*A),L=0;h===0&&a===0?L=.5/t:h===i&&c===Math.PI&&(L=-.5/t);for(let _=0;_<=t;_++){let x=_/t,T=s+x*r;d.x=-R*Math.cos(T),d.y=A,d.z=R*Math.sin(T),M.push(d.x,d.y,d.z),u.copy(d).normalize(),I.push(u.x,u.y,u.z),y.push(x+L,1-C),b.push(l++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){let C=f[h][b+1],w=f[h][b],A=f[h+1][b],R=f[h+1][b+1];(h!==0||a>0)&&p.push(C,w,R),(h!==i-1||c<Math.PI)&&p.push(w,A,R)}this.setIndex(p),this.setAttribute("position",new tn(M,3)),this.setAttribute("normal",new tn(I,3)),this.setAttribute("uv",new tn(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Vu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function C0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function fh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Cf={clone:Fs,merge:Tn},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=C0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lo=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Do=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function or(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Dc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},No=class extends is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,o=2*t-i;break;case kc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:a=e,c=2*i-t;break;case kc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,M=(i-t)/(s-t),I=M*M,y=I*M,h=-u*y+2*u*I-u*M,b=(1+u)*y+(-1.5-2*u)*I+(-.5+u)*M+1,C=(-1-p)*y+(1.5+p)*I+.5*M,w=p*y-p*I;for(let A=0;A!==o;++A)r[A]=h*a[f+A]+b*a[l+A]+C*a[c+A]+w*a[d+A];return r}},Uo=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*f;return r}},ko=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Oo=class extends is{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let M=(i-t)/(s-t),I=1-M;for(let y=0;y!==o;++y)r[y]=a[l+y]*I+a[c+y]*M;return r}let u=o*2,p=e-1;for(let M=0;M!==o;++M){let I=a[l+M],y=a[c+M],h=p*u+M*2,b=d[h],C=d[h+1],w=e*u+M*2,A=f[w],R=f[w+1],L=D0(i,t,b,A,s);r[M]=If(L,I,C,R,y)}return r}};function If(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function L0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function D0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=If(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=L0(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Vn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=or(t,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:or(e.times,Array),values:or(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Dc(e.settings)&&(i.settings={inTangents:or(e.settings.inTangents,Array),outTangents:or(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new No(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Dc(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&qp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let M=0;M!==i;++M){let I=t[d+M];if(I!==t[u+M]||I!==t[p+M]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=To;var ss=class extends Vn{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Zr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Bo.prototype.ValueTypeName="color";var zo=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};zo.prototype.ValueTypeName="number";var Ho=class extends is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Hn.slerpFlat(r,0,a,l-o,a,l,c);return r}},la=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Vn{constructor(e,t,i){super(e,t,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Zr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Vn{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return l.push(f,d),this},this.removeHandler=function(f){let d=l.indexOf(f);return d!==-1&&l.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],M=l[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new Go,Wo=class{constructor(e){this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new ee,po=new Hn,_i=new ee,Ti=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(fo,po,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new ee,Wu=new je,qu=new je,gn=class extends Ti{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,qu),t.subVectors(qu,Wu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hi=class extends Ti{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lr=-90,cr=1,_r=class extends Zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(lr,cr,e,t);s.layers=this.layers,this.add(s);let r=new gn(lr,cr,e,t);r.layers=this.layers,this.add(r);let a=new gn(lr,cr,e,t);a.layers=this.layers,this.add(a);let o=new gn(lr,cr,e,t);o.layers=this.layers,this.add(o);let c=new gn(lr,cr,e,t);c.layers=this.layers,this.add(c);let l=new gn(lr,cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;let I=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=I,e.setRenderTarget(i,5,s),y&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},qo=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dh="\\[\\]\\.:\\/",F0=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",N0="[^"+dh.replace("\\.","")+"]",U0=/((?:WC+[\/:])*)/.source.replace("WC",ph),k0=/(WCOD+)?/.source.replace("WCOD",N0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),B0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),z0=new RegExp("^"+U0+k0+O0+B0+"$"),H0=["material","materials","bones","map"],Oc=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Oc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i_=new Float32Array(1);var _h=class _h{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Bc=_h;function mh(n,e,t,i){let s=V0(i);switch(t){case rh:return n*e;case fa:return n*e/s.components*s.byteLength;case el:return n*e/s.components*s.byteLength;case Ai:return n*e*2/s.components*s.byteLength;case tl:return n*e*2/s.components*s.byteLength;case ah:return n*e*3/s.components*s.byteLength;case ln:return n*e*4/s.components*s.byteLength;case nl:return n*e*4/s.components*s.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:case al:return Math.max(n,16)*Math.max(e,8)/4;case il:case rl:return Math.max(n,8)*Math.max(e,8)/2;case ol:case ll:case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cl:case xa:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Al:case Rl:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case va:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function V0(n){switch(n){case Wn:case th:return{byteLength:1,components:1};case wr:case nh:case Et:return{byteLength:2,components:1};case jo:case Qo:return{byteLength:2,components:4};case qn:case Ko:case Dn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Qf(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function W0(n){let e=new WeakMap;function t(o,c){let l=o.array,f=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let f=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,f);else{d.sort((p,M)=>p.start-M.start);let u=0;for(let p=1;p<d.length;p++){let M=d[u],I=d[p];I.start<=M.start+M.count+1?M.count=Math.max(M.count,I.start+I.count-M.start):(++u,d[u]=I)}d.length=u+1;for(let p=0,M=d.length;p<M;p++){let I=d[p];n.bufferSubData(l,I.start*f.BYTES_PER_ELEMENT,f,I.start,I.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,km=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Wm=`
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Qg=`#define DISTANCE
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
}`,e1=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,h1=`#define MATCAP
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
}`,u1=`#define NORMAL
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
}`,f1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,v1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,w1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:q0,alphahash_pars_fragment:X0,alphamap_fragment:$0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:K0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:em,begin_vertex:tm,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:fm,color_vertex:dm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:xm,displacementmap_vertex:vm,emissivemap_fragment:ym,emissivemap_pars_fragment:_m,colorspace_fragment:Mm,colorspace_pars_fragment:bm,envmap_fragment:wm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:km,envmap_vertex:Am,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Im,fog_pars_fragment:Pm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:qm,lights_fragment_end:Xm,lightprobes_pars_fragment:$m,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:sg,morphcolor_vertex:rg,morphnormal_vertex:ag,morphtarget_pars_vertex:og,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:fg,normal_vertex:dg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:vg,opaque_fragment:yg,packing:_g,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:wg,dithering_pars_fragment:Sg,roughnessmap_fragment:Eg,roughnessmap_pars_fragment:Tg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Rg,shadowmap_vertex:Cg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Fg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:kg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:zg,uv_pars_fragment:Hg,uv_pars_vertex:Vg,uv_vertex:Gg,worldpos_vertex:Wg,background_vert:qg,background_frag:Xg,backgroundCube_vert:$g,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:Jg,depth_vert:Kg,depth_frag:jg,distance_vert:Qg,distance_frag:e1,equirect_vert:t1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:o1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:h1,meshnormal_vert:u1,meshnormal_frag:f1,meshphong_vert:d1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:x1,meshtoon_frag:v1,points_vert:y1,points_frag:_1,shadow_vert:M1,shadow_frag:b1,sprite_vert:w1,sprite_frag:S1},Ue={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new ee},probesMax:{value:new ee},probesResolution:{value:new ee}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ci={basic:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Tn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Tn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Tn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new gt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Tn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Tn([Ue.points,Ue.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Tn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Tn([Ue.common,Ue.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Tn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Tn([Ue.sprite,Ue.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Tn([Ue.common,Ue.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Tn([Ue.lights,Ue.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ci.physical={uniforms:Tn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Nl={r:0,b:0,g:0},E1=new Yt,ed=new ot;ed.set(-1,0,0,0,1,0,0,0,1);function T1(n,e,t,i,s,r){let a=new gt(0),o=s===!0?0:1,c,l,f=null,d=0,u=null;function p(b){let C=b.isScene===!0?b.background:null;if(C&&C.isTexture){let w=b.backgroundBlurriness>0;C=e.get(C,w)}return C}function M(b){let C=!1,w=p(b);w===null?y(a,o):w&&w.isColor&&(y(w,1),C=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function I(b,C){let w=p(C);w&&(w.isCubeTexture||w.mapping===ha)?(l===void 0&&(l=new mt(new vr(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Fs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(C.backgroundRotation)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ed),l.material.toneMapped=_t.getTransfer(w.colorSpace)!==Ut,(f!==w||d!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=w,d=w.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new mt(new Xt(2,2),new St({name:"BackgroundMaterial",uniforms:Fs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=_t.getTransfer(w.colorSpace)!==Ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function y(b,C){b.getRGB(Nl,fh(n)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,C,r)}function h(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,C=1){a.set(b),o=C,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,y(a,o)},render:M,addToRenderList:I,dispose:h}}function A1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,v,E,m,g){let P=!1,D=d(S,m,E,v);r!==D&&(r=D,l(r.object)),P=p(S,m,E,g),P&&M(S,m,E,g),g!==null&&e.update(g,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,w(S,v,E,m),g!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(g).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function f(S){return n.deleteVertexArray(S)}function d(S,v,E,m){let g=m.wireframe===!0,P=i[v.id];P===void 0&&(P={},i[v.id]=P);let D=S.isInstancedMesh===!0?S.id:0,U=P[D];U===void 0&&(U={},P[D]=U);let F=U[E.id];F===void 0&&(F={},U[E.id]=F);let O=F[g];return O===void 0&&(O=u(c()),F[g]=O),O}function u(S){let v=[],E=[],m=[];for(let g=0;g<t;g++)v[g]=0,E[g]=0,m[g]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:E,attributeDivisors:m,object:S,attributes:{},index:null}}function p(S,v,E,m){let g=r.attributes,P=v.attributes,D=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let k=g[F],W=P[F];if(W===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),k===void 0||k.attribute!==W||W&&k.data!==W.data)return!0;D++}return r.attributesNum!==D||r.index!==m}function M(S,v,E,m){let g={},P=v.attributes,D=0,U=E.getAttributes();for(let F in U)if(U[F].location>=0){let k=P[F];k===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(k=S.instanceColor));let W={};W.attribute=k,k&&k.data&&(W.data=k.data),g[F]=W,D++}r.attributes=g,r.attributesNum=D,r.index=m}function I(){let S=r.newAttributes;for(let v=0,E=S.length;v<E;v++)S[v]=0}function y(S){h(S,0)}function h(S,v){let E=r.newAttributes,m=r.enabledAttributes,g=r.attributeDivisors;E[S]=1,m[S]===0&&(n.enableVertexAttribArray(S),m[S]=1),g[S]!==v&&(n.vertexAttribDivisor(S,v),g[S]=v)}function b(){let S=r.newAttributes,v=r.enabledAttributes;for(let E=0,m=v.length;E<m;E++)v[E]!==S[E]&&(n.disableVertexAttribArray(E),v[E]=0)}function C(S,v,E,m,g,P,D){D===!0?n.vertexAttribIPointer(S,v,E,g,P):n.vertexAttribPointer(S,v,E,m,g,P)}function w(S,v,E,m){I();let g=m.attributes,P=E.getAttributes(),D=v.defaultAttributeValues;for(let U in P){let F=P[U];if(F.location>=0){let O=g[U];if(O===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(O=S.instanceColor)),O!==void 0){let k=O.normalized,W=O.itemSize,G=e.get(O);if(G===void 0)continue;let H=G.buffer,q=G.type,Q=G.bytesPerElement,z=q===n.INT||q===n.UNSIGNED_INT||O.gpuType===Ko;if(O.isInterleavedBufferAttribute){let X=O.data,K=X.stride,oe=O.offset;if(X.isInstancedInterleavedBuffer){for(let se=0;se<F.locationSize;se++)h(F.location+se,X.meshPerAttribute);S.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<F.locationSize;se++)y(F.location+se);n.bindBuffer(n.ARRAY_BUFFER,H);for(let se=0;se<F.locationSize;se++)C(F.location+se,W/F.locationSize,q,k,K*Q,(oe+W/F.locationSize*se)*Q,z)}else{if(O.isInstancedBufferAttribute){for(let X=0;X<F.locationSize;X++)h(F.location+X,O.meshPerAttribute);S.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let X=0;X<F.locationSize;X++)y(F.location+X);n.bindBuffer(n.ARRAY_BUFFER,H);for(let X=0;X<F.locationSize;X++)C(F.location+X,W/F.locationSize,q,k,W*Q,W/F.locationSize*X*Q,z)}}else if(D!==void 0){let k=D[U];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(F.location,k);break;case 3:n.vertexAttrib3fv(F.location,k);break;case 4:n.vertexAttrib4fv(F.location,k);break;default:n.vertexAttrib1fv(F.location,k)}}}}b()}function A(){x();for(let S in i){let v=i[S];for(let E in v){let m=v[E];for(let g in m){let P=m[g];for(let D in P)f(P[D].object),delete P[D];delete m[g]}}delete i[S]}}function R(S){if(i[S.id]===void 0)return;let v=i[S.id];for(let E in v){let m=v[E];for(let g in m){let P=m[g];for(let D in P)f(P[D].object),delete P[D];delete m[g]}}delete i[S.id]}function L(S){for(let v in i){let E=i[v];for(let m in E){let g=E[m];if(g[S.id]===void 0)continue;let P=g[S.id];for(let D in P)f(P[D].object),delete P[D];delete g[S.id]}}}function _(S){for(let v in i){let E=i[v],m=S.isInstancedMesh===!0?S.id:0,g=E[m];if(g!==void 0){for(let P in g){let D=g[P];for(let U in D)f(D[U].object),delete D[U];delete g[P]}delete E[m],Object.keys(E).length===0&&delete i[v]}}}function x(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:L,initAttributes:I,enableAttribute:y,disableUnusedAttributes:b}}function R1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,f){f!==0&&(n.drawArraysInstanced(i,c,l,f),t.update(l,i,f))}function o(c,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,f);let u=0;for(let p=0;p<f;p++)u+=l[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==ln&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let _=L===Et&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Wn&&L!==Dn&&!_&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(nt("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:M,maxTextureSize:I,maxCubemapSize:y,maxAttributes:h,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:w,maxSamples:A,samples:R}}function I1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new hi,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let M=d.clippingPlanes,I=d.clipIntersection,y=d.clipShadows,h=n.get(d);if(!s||M===null||M.length===0||r&&!y)r?f(null):l();else{let b=r?0:i,C=b*4,w=h.clippingState||null;c.value=w,w=f(M,u,C,p);for(let A=0;A!==C;++A)w[A]=t[A];h.clippingState=w,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,M){let I=d!==null?d.length:0,y=null;if(I!==0){if(y=c.value,M!==!0||y===null){let h=p+I*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(y===null||y.length<h)&&(y=new Float32Array(h));for(let C=0,w=p;C!==I;++C,w+=4)a.copy(d[C]).applyMatrix4(b,o),a.normal.toArray(y,w),y[w+3]=a.constant}c.value=y,c.needsUpdate=!0}return e.numPlanes=I,e.numIntersection=0,y}}var Ar=4,P1=6,L1=20,D1=256,_a=new Hi,Lf=new gt,Mh=null,bh=0,wh=0,Sh=!1,F1=new ee,Ns=new ee,kl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=F1}=r;Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,bh,wh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,Tr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===Ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),wh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Et,format:ln,colorSpace:Jr,depthBuffer:!1},s=Df(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Df(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=N1(r)),this._blurMaterial=k1(r,e,t),this._ggxMaterial=U1(r,e,t)}return s}_compileMaterial(e){let t=new mt(new vn,e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,i,s,r){let c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Lf),d.toneMapping=Gn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new vr,new sa({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1})));let I=this._backgroundBox,y=I.material,h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(Lf),h=!0);for(let C=0;C<6;C++){let w=C%3;w===0?(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+f[C],r.y,r.z)):w===1?(c.up.set(0,0,l[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+f[C],r.z)):(c.up.set(0,l[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+f[C]));let A=this._cubeSize;Tr(s,w*A,C>2?A:0,A,A),d.setRenderTarget(s),h&&d.render(I,c),d.render(e,c)}d.toneMapping=p,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ls||e.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Tr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,_a)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let c=a.uniforms,l=i/(this._lodMeshes.length-1),f=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-f*f),u=l*1.25,p=d*u,{_lodMax:M}=this,I=this._sizeLods[i],y=3*I*(i>M-Ar?i-M+Ar:0),h=4*(this._cubeSize-I);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=M-t,Tr(r,y,h,3*I,2*I),s.setRenderTarget(r),s.render(o,_a),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=M-i,Tr(e,y,h,3*I,2*I),s.setRenderTarget(e),s.render(o,_a)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,a=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,a),this._blurPass(r,e,i,i,a)}_blurPass(e,t,i,s,r){let a=this._renderer,o=this._blurMaterial,c=this._lodMeshes[s];c.material=o;let l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let f=this._sizeLods[s],d=3*f*(s>this._lodMax-Ar?s-this._lodMax+Ar:0),u=4*(this._cubeSize-f);Tr(t,d,u,3*f,2*f),a.setRenderTarget(t),a.render(c,_a)}};function N1(n){let e=[],t=[],i=n,s=n-Ar+1+P1;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/(a-2),c=-o,l=1+o,f=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,p=3,M=new Float32Array(p*u*d),I=new Float32Array(p*u*d);for(let h=0;h<d;h++){let b=h%3*2/3-1,C=h>2?0:-1,w=[b,C,0,b+2/3,C,0,b+2/3,C+1,0,b,C,0,b+2/3,C+1,0,b,C+1,0];M.set(w,p*u*h);for(let A=0;A<u;A++){let R=f[A*2]*2-1,L=f[A*2+1]*2-1;h===0?Ns.set(1,L,R):h===1?Ns.set(-R,1,-L):h===2?Ns.set(-R,L,1):h===3?Ns.set(-1,L,-R):h===4?Ns.set(-R,-1,L):Ns.set(R,L,-1),Ns.toArray(I,(h*u+A)*p)}}let y=new vn;y.setAttribute("position",new xn(M,p)),y.setAttribute("outputDirection",new xn(I,p)),t.push(new mt(y,null)),i>Ar&&i--}return{lodMeshes:t,sizeLods:e}}function Df(n,e,t){let i=new Rt(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Tr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function U1(n,e,t){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:D1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function k1(n,e,t){return new St({name:"SphericalGaussianBlur",defines:{SAMPLES:L1,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Ff(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Nf(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zt,depthTest:!1,depthWrite:!1})}function Ol(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Cr=class extends Rt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vr(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:zt});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=Mt),new _r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function O1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Yo||p===Zo)if(e.has(u)){let M=e.get(u).texture;return o(M,u.mapping)}else{let M=u.image;if(M&&M.height>0){let I=new Cr(M.height);return I.fromEquirectangularTexture(n,u),e.set(u,I),u.addEventListener("dispose",l),o(I.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let p=u.mapping,M=p===Yo||p===Zo,I=p===ls||p===Ds;if(M||I){let y=t.get(u),h=y!==void 0?y.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new kl(n)),y=M?i.fromEquirectangular(u,y):i.fromCubemap(u,y),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),y.texture;if(y!==void 0)return y.texture;{let b=u.image;return M&&b&&b.height>0||I&&b&&c(b)?(i===null&&(i=new kl(n)),y=M?i.fromEquirectangular(u):i.fromCubemap(u),y.texture.pmremVersion=u.pmremVersion,t.set(u,y),u.addEventListener("dispose",f),y.texture):null}}}return u}function o(u,p){return p===Yo?u.mapping=ls:p===Zo&&(u.mapping=Ds),u}function c(u){let p=0,M=6;for(let I=0;I<M;I++)u[I]!==void 0&&p++;return p===M}function l(u){let p=u.target;p.removeEventListener("dispose",l);let M=e.get(p);M!==void 0&&(e.delete(p),M.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let M=t.get(p);M!==void 0&&(t.delete(p),M.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function B1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Is("WebGLRenderer: "+i+" extension not supported."),s}}}function z1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let M in u.attributes)e.remove(u.attributes[M]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)e.update(u[p],n.ARRAY_BUFFER)}function l(d){let u=[],p=d.index,M=d.attributes.position,I=0;if(M===void 0)return;if(p!==null){let b=p.array;I=p.version;for(let C=0,w=b.length;C<w;C+=3){let A=b[C+0],R=b[C+1],L=b[C+2];u.push(A,R,R,L,L,A)}}else{let b=M.array;I=M.version;for(let C=0,w=b.length/3-1;C<w;C+=3){let A=C+0,R=C+1,L=C+2;u.push(A,R,R,L,L,A)}}let y=new(M.count>=65535?ia:na)(u,1);y.version=I;let h=r.get(d);h&&e.remove(h),r.set(d,y)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:f}}function H1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let I=0;for(let y=0;y<p;y++)I+=u[y];t.update(I,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=f}function V1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G1(n,e,t){let i=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let x=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],C=0;p===!0&&(C=1),M===!0&&(C=2),I===!0&&(C=3);let w=o.attributes.position.count*C,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let R=new Float32Array(w*A*4*d),L=new ea(R,w,A,d);L.type=Dn,L.needsUpdate=!0;let _=C*4;for(let T=0;T<d;T++){let S=y[T],v=h[T],E=b[T],m=w*A*4*T;for(let g=0;g<S.count;g++){let P=g*_;p===!0&&(s.fromBufferAttribute(S,g),R[m+P+0]=s.x,R[m+P+1]=s.y,R[m+P+2]=s.z,R[m+P+3]=0),M===!0&&(s.fromBufferAttribute(v,g),R[m+P+4]=s.x,R[m+P+5]=s.y,R[m+P+6]=s.z,R[m+P+7]=0),I===!0&&(s.fromBufferAttribute(E,g),R[m+P+8]=s.x,R[m+P+9]=s.y,R[m+P+10]=s.z,R[m+P+11]=E.itemSize===4?s.w:1)}}u={count:d,texture:L,size:new je(w,A)},i.set(o,u),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let I=0;I<l.length;I++)p+=l[I];let M=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",M),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function W1(n,e,t,i,s){let r=new WeakMap;function a(l){let f=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,f))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function c(l){let f=l.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var q1={[$c]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[Jc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function X1(n,e,t,i,s,r){let a=new Rt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=new vn;l.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new tn([0,2,0,0,2,0],2));let f=new Lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(l,f),u=new Hi(-1,1,1,-1,0,1),p=null,M=null,I=!1,y,h=null,b=[],C=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),c!==null&&c.setSize(w,A);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(w,A)}},this.setEffects=function(w){b=w,C=b.length>0&&b[0].isRenderPass===!0;let A=a.width,R=a.height;b.length>0&&o===null&&(o=new Rt(A,R,{type:Et,depthBuffer:!1,stencilBuffer:!1}),c=new Rt(A,R,{type:Et,depthBuffer:!1,stencilBuffer:!1}));for(let L=0;L<b.length;L++){let _=b[L];_.setSize&&_.setSize(A,R)}},this.begin=function(w,A){if(I||w.toneMapping===Gn&&b.length===0)return!1;if(h=A,A!==null){let R=A.width,L=A.height;(a.width!==R||a.height!==L)&&this.setSize(R,L)}return C===!1&&w.setRenderTarget(a),y=w.toneMapping,w.toneMapping=Gn,!0},this.hasRenderPass=function(){return C},this.end=function(w,A){w.toneMapping=y,I=!0;let R=a,L=o;for(let _=0;_<b.length;_++){let x=b[_];x.enabled!==!1&&(x.render(w,L,R,A),x.needsSwap!==!1&&(R=L,L=L===o?c:o))}if(p!==w.outputColorSpace||M!==w.toneMapping){p=w.outputColorSpace,M=w.toneMapping,f.defines={},_t.getTransfer(p)===Ut&&(f.defines.SRGB_TRANSFER="");let _=q1[M];_&&(f.defines[_]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(h),w.render(d,u),h=null,I=!1},this.isCompositing=function(){return I},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var td=new Pn,Ah=new Ei(1,1),nd=new ea,id=new Co,sd=new aa,Uf=[],kf=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Ir(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uf[s];if(r===void 0&&(r=new Float32Array(s),Uf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bl(n,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;zf.set(i),n.uniformMatrix2fv(this.addr,!1,zf),hn(t,i)}}function j1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Bf.set(i),n.uniformMatrix3fv(this.addr,!1,Bf),hn(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,i))return;Of.set(i),n.uniformMatrix4fv(this.addr,!1,Of),hn(t,i)}}function ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function sx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function lx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Ah.compareFunction=t.isReversedDepthBuffer()?Fl:Dl,r=Ah):r=td,t.setTexture2D(e||r,s)}function cx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||id,s)}function hx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||sd,s)}function ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||nd,s)}function fx(n){switch(n){case 5126:return $1;case 35664:return Y1;case 35665:return Z1;case 35666:return J1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(n,e){n.uniform1fv(this.addr,e)}function px(n,e){let t=Ir(e,this.size,2);n.uniform2fv(this.addr,t)}function mx(n,e){let t=Ir(e,this.size,3);n.uniform3fv(this.addr,t)}function gx(n,e){let t=Ir(e,this.size,4);n.uniform4fv(this.addr,t)}function xx(n,e){let t=Ir(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vx(n,e){let t=Ir(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function yx(n,e){let t=Ir(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _x(n,e){n.uniform1iv(this.addr,e)}function Mx(n,e){n.uniform2iv(this.addr,e)}function bx(n,e){n.uniform3iv(this.addr,e)}function wx(n,e){n.uniform4iv(this.addr,e)}function Sx(n,e){n.uniform1uiv(this.addr,e)}function Ex(n,e){n.uniform2uiv(this.addr,e)}function Tx(n,e){n.uniform3uiv(this.addr,e)}function Ax(n,e){n.uniform4uiv(this.addr,e)}function Rx(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ah:a=td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cx(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||id,r[a])}function Ix(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sd,r[a])}function Px(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nd,r[a])}function Lx(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return vx;case 35676:return yx;case 5124:case 35670:return _x;case 35667:case 35671:return Mx;case 35668:case 35672:return bx;case 35669:case 35673:return wx;case 5125:return Sx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}},Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},Ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Hf(n,e){n.seq.push(e),n.map[e.id]=e}function Dx(n,e,t){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),a=Eh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Hf(t,l===void 0?new Rh(o,n,e):new Ch(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Ih(o),Hf(t,d)),t=d}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Dx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Vf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Fx=37297,Nx=0;function Ux(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Gf=new ot;function kx(n){_t._getMatrix(Gf,_t.workingColorSpace,n);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case Kr:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Wf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ux(n.getShaderSource(e),o)}else return r}function Ox(n,e){let t=kx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Bx={[$c]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[Jc]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[Kc]:"Custom"};function zx(n,e){let t=Bx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new ee;function Hx(){_t.getLuminanceCoefficients(Ul);let n=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function Gx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Wx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ba(n){return n!==""}function qf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(qx,$x)}var Xx=new Map;function $x(n,e){let t=ft[e];if(t===void 0){let i=Xx.get(e);if(i!==void 0)t=ft[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ph(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(Yx,Zx)}function Zx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Jx={[ca]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Kx(n){return Jx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[ls]:"ENVMAP_TYPE_CUBE",[Ds]:"ENVMAP_TYPE_CUBE",[ha]:"ENVMAP_TYPE_CUBE_UV"};function Qx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":jx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var ev={[Ds]:"ENVMAP_MODE_REFRACTION"};function tv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nv={[Xc]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function iv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nv[n.combine]||"ENVMAP_BLENDING_NONE"}function sv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function rv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Kx(t),l=Qx(t),f=tv(t),d=iv(t),u=sv(t),p=Vx(t),M=Gx(r),I=s.createProgram(),y,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ba).join(`
`),y.length>0&&(y+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(ba).join(`
`),h.length>0&&(h+=`
`)):(y=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),h=[Yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?ft.tonemapping_pars_fragment:"",t.toneMapping!==Gn?zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),Hx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ba).join(`
`)),a=Ph(a),a=qf(a,t),a=Xf(a,t),o=Ph(o),o=qf(o,t),o=Xf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,h=["#define varying in",t.glslVersion===ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let C=b+y+a,w=b+h+o,A=Vf(s,s.VERTEX_SHADER,C),R=Vf(s,s.FRAGMENT_SHADER,w);s.attachShader(I,A),s.attachShader(I,R),t.index0AttributeName!==void 0?s.bindAttribLocation(I,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(I,0,"position"),s.linkProgram(I);function L(S){if(n.debug.checkShaderErrors){let v=s.getProgramInfoLog(I)||"",E=s.getShaderInfoLog(A)||"",m=s.getShaderInfoLog(R)||"",g=v.trim(),P=E.trim(),D=m.trim(),U=!0,F=!0;if(s.getProgramParameter(I,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,I,A,R);else{let O=Wf(s,A,"vertex"),k=Wf(s,R,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(I,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+g+`
`+O+`
`+k)}else g!==""?nt("WebGLProgram: Program Info Log:",g):(P===""||D==="")&&(F=!1);F&&(S.diagnostics={runnable:U,programLog:g,vertexShader:{log:P,prefix:y},fragmentShader:{log:D,prefix:h}})}s.deleteShader(A),s.deleteShader(R),_=new Rr(s,I),x=Wx(s,I)}let _;this.getUniforms=function(){return _===void 0&&L(this),_};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(I,Fx)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(I),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=I,this.vertexShader=A,this.fragmentShader=R,this}var av=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=av++,this.code=e,this.usedTimes=0}};function ov(n){return n===Ai||n===xa||n===va}function lv(n,e,t,i,s,r){let a=new ta,o=new Lh,c=new Set,l=[],f=new Map,d=i.logarithmicDepthBuffer,u=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(_){return c.add(_),_===0?"uv":`uv${_}`}function I(_,x,T,S,v,E){let m=S.fog,g=v.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?S.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||P,D),F=U&&U.mapping===ha?U.image.height:null,O=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let k=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,W=k!==void 0?k.length:0,G=0;g.morphAttributes.position!==void 0&&(G=1),g.morphAttributes.normal!==void 0&&(G=2),g.morphAttributes.color!==void 0&&(G=3);let H,q,Q,z;if(O){let Ct=Ci[O];H=Ct.vertexShader,q=Ct.fragmentShader}else{H=_.vertexShader,q=_.fragmentShader;let Ct=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,Ct,me),Q=Ct.id,z=me.id}let X=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),oe=v.isInstancedMesh===!0,se=v.isBatchedMesh===!0,pe=!!_.map,be=!!_.matcap,ve=!!U,Y=!!_.aoMap,de=!!_.lightMap,ge=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Ie=!!_.displacementMap,re=!!_.emissiveMap,Qe=!!_.metalnessMap,Oe=!!_.roughnessMap,$=_.anisotropy>0,Ye=_.clearcoat>0,Pe=_.dispersion>0,V=_.retroreflectivity>0,N=_.iridescence>0,j=_.sheen>0,te=_.transmission>0,ce=$&&!!_.anisotropyMap,_e=Ye&&!!_.clearcoatMap,Te=Ye&&!!_.clearcoatNormalMap,he=Ye&&!!_.clearcoatRoughnessMap,fe=N&&!!_.iridescenceMap,Ee=N&&!!_.iridescenceThicknessMap,He=j&&!!_.sheenColorMap,Ae=j&&!!_.sheenRoughnessMap,we=!!_.specularMap,Be=!!_.specularColorMap,De=!!_.specularIntensityMap,Je=te&&!!_.transmissionMap,Z=te&&!!_.thicknessMap,Se=!!_.gradientMap,le=!!_.alphaMap,ye=_.alphaTest>0,Re=!!_.alphaHash,xe=!!_.extensions,$e=Gn;_.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&($e=n.toneMapping);let qe={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:H,fragmentShader:q,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:se,batchingColor:se&&v._colorsTexture!==null,instancing:oe,instancingColor:oe&&v.instanceColor!==null,instancingMorph:oe&&v.morphTexture!==null,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:be,envMap:ve,envMapMode:ve&&U.mapping,envMapCubeUVHeight:F,aoMap:Y,lightMap:de,bumpMap:ge,normalMap:Me,displacementMap:Ie,emissiveMap:re,normalMapObjectSpace:Me&&_.normalMapType===mf,normalMapTangentSpace:Me&&_.normalMapType===oh,packedNormalMap:Me&&_.normalMapType===oh&&ov(_.normalMap.format),metalnessMap:Qe,roughnessMap:Oe,anisotropy:$,anisotropyMap:ce,clearcoat:Ye,clearcoatMap:_e,clearcoatNormalMap:Te,clearcoatRoughnessMap:he,dispersion:Pe,retroreflection:V,iridescence:N,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:j,sheenColorMap:He,sheenRoughnessMap:Ae,specularMap:we,specularColorMap:Be,specularIntensityMap:De,transmission:te,transmissionMap:Je,thicknessMap:Z,gradientMap:Se,opaque:_.transparent===!1&&_.blending===br&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:Re,combine:_.combine,mapUv:pe&&M(_.map.channel),aoMapUv:Y&&M(_.aoMap.channel),lightMapUv:de&&M(_.lightMap.channel),bumpMapUv:ge&&M(_.bumpMap.channel),normalMapUv:Me&&M(_.normalMap.channel),displacementMapUv:Ie&&M(_.displacementMap.channel),emissiveMapUv:re&&M(_.emissiveMap.channel),metalnessMapUv:Qe&&M(_.metalnessMap.channel),roughnessMapUv:Oe&&M(_.roughnessMap.channel),anisotropyMapUv:ce&&M(_.anisotropyMap.channel),clearcoatMapUv:_e&&M(_.clearcoatMap.channel),clearcoatNormalMapUv:Te&&M(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&M(_.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&M(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&M(_.iridescenceThicknessMap.channel),sheenColorMapUv:He&&M(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&M(_.sheenRoughnessMap.channel),specularMapUv:we&&M(_.specularMap.channel),specularColorMapUv:Be&&M(_.specularColorMap.channel),specularIntensityMapUv:De&&M(_.specularIntensityMap.channel),transmissionMapUv:Je&&M(_.transmissionMap.channel),thicknessMapUv:Z&&M(_.thicknessMap.channel),alphaMapUv:le&&M(_.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(Me||$),vertexNormals:!!g.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!g.attributes.uv&&(pe||le),fog:!!m,useFog:_.fog===!0,fogExp2:!!m&&m.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||g.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:g.attributes.position!==void 0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:G,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:E.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&_t.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&_t.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===dn,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&_.extensions.multiDraw===!0||se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function y(_){let x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(h(x,_),b(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function h(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function b(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function C(_){let x=p[_.type],T;if(x){let S=Ci[x];T=Cf.clone(S.uniforms)}else T=_.uniforms;return T}function w(_,x){let T=f.get(x);return T!==void 0?++T.usedTimes:(T=new rv(n,x,_,s),l.push(T),f.set(x,T)),T}function A(_){if(--_.usedTimes===0){let x=l.indexOf(_);l[x]=l[l.length-1],l.pop(),f.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function L(){o.dispose()}return{getParameters:I,getProgramCacheKey:y,getUniforms:C,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:L}}function cv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jf(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,M,I,y,h){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:M,materialVariant:a(u),groupOrder:I,renderOrder:u.renderOrder,z:y,group:h},n[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=M,b.materialVariant=a(u),b.groupOrder=I,b.renderOrder=u.renderOrder,b.z=y,b.group=h),e++,b}function c(u,p,M,I,y,h,b){b.reversedDepth===!0&&(y=-y);let C=o(u,p,M,I,y,h);M.transmission>0?i.push(C):M.transparent===!0?s.push(C):t.push(C)}function l(u,p,M,I,y,h){let b=o(u,p,M,I,y,h);M.transmission>0?i.unshift(b):M.transparent===!0?s.unshift(b):t.unshift(b)}function f(u,p){t.length>1&&t.sort(u||hv),i.length>1&&i.sort(p||Zf),s.length>1&&s.sort(p||Zf)}function d(){for(let u=e,p=n.length;u<p;u++){let M=n[u];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:f}}function uv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Jf,n.set(i,[a])):s>=r.length?(a=new Jf,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function fv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ee,color:new gt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pv=0;function mv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gv(n){let e=new fv,t=dv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ee);let s=new ee,r=new Yt,a=new Yt;function o(l){let f=0,d=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,M=0,I=0,y=0,h=0,b=0,C=0,w=0,A=0,R=0,L=0,_=0,x=0,T=0;l.sort(mv);for(let v=0,E=l.length;v<E;v++){let m=l[v],g=m.color,P=m.intensity,D=m.distance,U=null;if(m.shadow&&m.shadow.map&&(m.shadow.map.texture.format===Ai?U=m.shadow.map.texture:U=m.shadow.map.depthTexture||m.shadow.map.texture),m.isAmbientLight)f+=g.r*P,d+=g.g*P,u+=g.b*P;else if(m.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(m.sh.coefficients[F],P);T++}else if(m.isSunLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[M]=k,i.sunShadowMap[M]=U;let W=O.getViewportCount();for(let G=0;G<W;G++)i.sunShadowMatrix[I+G]=O.getMatrix(G),i.sunShadowCascade[I+G]=O._cascadeData[G];I+=W,M++}i.sun[p]=F,p++}else if(m.isDirectionalLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.directionalShadow[y]=k,i.directionalShadowMap[y]=U,i.directionalShadowMatrix[y]=m.shadow.matrix,A++}i.directional[y]=F,y++}else if(m.isSpotLight){let F=e.get(m);F.position.setFromMatrixPosition(m.matrixWorld),F.color.copy(g).multiplyScalar(P),F.distance=D,F.coneCos=Math.cos(m.angle),F.penumbraCos=Math.cos(m.angle*(1-m.penumbra)),F.decay=m.decay,i.spot[b]=F;let O=m.shadow;if(m.map&&(i.spotLightMap[_]=m.map,_++,O.updateMatrices(m),m.castShadow&&x++),i.spotLightMatrix[b]=O.matrix,m.castShadow){let k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,i.spotShadow[b]=k,i.spotShadowMap[b]=U,L++}b++}else if(m.isRectAreaLight){let F=e.get(m);F.color.copy(g).multiplyScalar(P),F.halfWidth.set(m.width*.5,0,0),F.halfHeight.set(0,m.height*.5,0),i.rectArea[C]=F,C++}else if(m.isPointLight){let F=e.get(m);if(F.color.copy(m.color).multiplyScalar(m.intensity),F.distance=m.distance,F.decay=m.decay,m.castShadow){let O=m.shadow,k=t.get(m);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,i.pointShadow[h]=k,i.pointShadowMap[h]=U,i.pointShadowMatrix[h]=m.shadow.matrix,R++}i.point[h]=F,h++}else if(m.isHemisphereLight){let F=e.get(m);F.skyColor.copy(m.color).multiplyScalar(P),F.groundColor.copy(m.groundColor).multiplyScalar(P),i.hemi[w]=F,w++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let S=i.hash;(S.sunLength!==p||S.directionalLength!==y||S.pointLength!==h||S.spotLength!==b||S.rectAreaLength!==C||S.hemiLength!==w||S.numSunShadows!==M||S.numDirectionalShadows!==A||S.numPointShadows!==R||S.numSpotShadows!==L||S.numSpotMaps!==_||S.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=y,i.spot.length=b,i.rectArea.length=C,i.point.length=h,i.hemi.length=w,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=L,i.spotShadowMap.length=L,i.spotLightMatrix.length=L+_-x,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=x,i.numLightProbes=T,S.sunLength=p,S.directionalLength=y,S.pointLength=h,S.spotLength=b,S.rectAreaLength=C,S.hemiLength=w,S.numSunShadows=M,S.numDirectionalShadows=A,S.numPointShadows=R,S.numSpotShadows=L,S.numSpotMaps=_,S.numLightProbes=T,i.version=pv++)}function c(l,f){let d=0,u=0,p=0,M=0,I=0,y=0,h=f.matrixWorldInverse;for(let b=0,C=l.length;b<C;b++){let w=l[b];if(w.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(h),d++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),u++}else if(w.isSpotLight){let A=i.spot[M];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(h),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(h),M++}else if(w.isRectAreaLight){let A=i.rectArea[I];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(h),a.identity(),r.copy(w.matrixWorld),r.premultiply(h),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),I++}else if(w.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(h),p++}else if(w.isHemisphereLight){let A=i.hemi[y];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(h),y++}}}return{setup:o,setupView:c,state:i}}function Kf(n){let e=new gv(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function a(u){t.push(u)}function o(u){i.push(u)}function c(u){s.push(u)}function l(){e.setup(t)}function f(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:f,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function xv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kf(n),e.set(s,[o])):r>=a.length?(o=new Kf(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
}`,_v=[new ee(1,0,0),new ee(-1,0,0),new ee(0,1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1)],Mv=[new ee(0,-1,0),new ee(0,-1,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,-1,0),new ee(0,-1,0)],jf=new Yt,Ma=new ee,Th=new ee;function bv(n,e,t){let i=new ra,s=new je,r=new je,a=new bt,o=new Do,c=new Fo,l={},f=t.maxTextureSize,d={[as]:Ln,[Ln]:as,[dn]:dn},u=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:vv,fragmentShader:yv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let M=new vn;M.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new mt(M,u),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ca;let h=this.type;this.render=function(R,L,_){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||R.length===0)return;this.type===Yu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ca);let x=n.getRenderTarget(),T=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),v=n.state;v.setBlending(zt),v.buffers.depth.getReversed()===!0?v.buffers.color.setClear(0,0,0,0):v.buffers.color.setClear(1,1,1,1),v.buffers.depth.setTest(!0),v.setScissorTest(!1);let E=h!==this.type;E&&L.traverse(function(m){m.material&&(Array.isArray(m.material)?m.material.forEach(g=>g.needsUpdate=!0):m.material.needsUpdate=!0)});for(let m=0,g=R.length;m<g;m++){let P=R[m],D=P.shadow;if(D===void 0){nt("WebGLShadowMap:",P,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let U=D.getFrameExtents();s.multiply(U),r.copy(D.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,D.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,D.mapSize.y=r.y));let F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||E===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Mr){if(P.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Rt(s.x,s.y,{format:Ai,type:Et,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),D.map.texture.name=P.name+".shadowMap",D.map.depthTexture=new Ei(s.x,s.y,Dn),D.map.depthTexture.name=P.name+".shadowMapDepth",D.map.depthTexture.format=bi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn}else P.isPointLight?(D.map=new Cr(s.x),D.map.depthTexture=new Po(s.x,qn)):(D.map=new Rt(s.x,s.y),D.map.depthTexture=new Ei(s.x,s.y,qn)),D.map.depthTexture.name=P.name+".shadowMap",D.map.depthTexture.format=bi,this.type===ca?(D.map.depthTexture.compareFunction=F?Fl:Dl,D.map.depthTexture.minFilter=Mt,D.map.depthTexture.magFilter=Mt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=fn,D.map.depthTexture.magFilter=fn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();P.isPointLight!==!0&&D.updateMatrices(P,_);for(let k=0;k<O;k++){let W=D.getCamera(k);if(P.isPointLight){let G=D.camera,H=D.matrix,q=P.distance||G.far;q!==G.far&&(G.far=q,G.updateProjectionMatrix()),Ma.setFromMatrixPosition(P.matrixWorld),G.position.copy(Ma),Th.copy(G.position),Th.add(_v[k]),G.up.copy(Mv[k]),G.lookAt(Th),G.updateMatrixWorld(),H.makeTranslation(-Ma.x,-Ma.y,-Ma.z),jf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),D._frustum.setFromProjectionMatrix(jf,G.coordinateSystem,G.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,k),n.clear();else{k===0&&(n.setRenderTarget(D.map),n.clear());let G=D.getViewport(k);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),v.viewport(a)}i=D.getFrustum(k),w(L,_,W,P,this.type)}D.isPointLightShadow!==!0&&this.type===Mr&&b(D,_),D.needsUpdate=!1}h=this.type,y.needsUpdate=!1,n.setRenderTarget(x,T,S)};function b(R,L){let _=e.update(I);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Rt(s.x,s.y,{format:Ai,type:Et}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(L,null,_,u,I,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(L,null,_,p,I,null)}function C(R,L,_,x){let T=null,S=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)T=S;else if(T=_.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){let v=T.uuid,E=L.uuid,m=l[v];m===void 0&&(m={},l[v]=m);let g=m[E];g===void 0&&(g=T.clone(),m[E]=g,L.addEventListener("dispose",A)),T=g}if(T.visible=L.visible,T.wireframe=L.wireframe,x===Mr?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:d[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let v=n.properties.get(T);v.light=_}return T}function w(R,L,_,x,T){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===Mr)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let E=e.update(R),m=R.material;if(Array.isArray(m)){let g=E.groups;for(let P=0,D=g.length;P<D;P++){let U=g[P],F=m[U.materialIndex];if(F&&F.visible){let O=C(R,F,x,T);R.onBeforeShadow(n,R,L,_,E,O,U),n.renderBufferDirect(_,null,E,O,R,U),R.onAfterShadow(n,R,L,_,E,O,U)}}}else if(m.visible){let g=C(R,m,x,T);R.onBeforeShadow(n,R,L,_,E,g,null),n.renderBufferDirect(_,null,E,g,R,null),R.onAfterShadow(n,R,L,_,E,g,null)}}let v=R.children;for(let E=0,m=v.length;E<m;E++)w(v[E],L,_,x,T)}function A(R){R.target.removeEventListener("dispose",A);for(let _ in l){let x=l[_],T=R.target.uuid;T in x&&(x[T].dispose(),delete x[T])}}}function wv(n,e){function t(){let Z=!1,Se=new bt,le=null,ye=new bt(0,0,0,0);return{setMask:function(Re){le!==Re&&!Z&&(n.colorMask(Re,Re,Re,Re),le=Re)},setLocked:function(Re){Z=Re},setClear:function(Re,xe,$e,qe,Ct){Ct===!0&&(Re*=qe,xe*=qe,$e*=qe),Se.set(Re,xe,$e,qe),ye.equals(Se)===!1&&(n.clearColor(Re,xe,$e,qe),ye.copy(Se))},reset:function(){Z=!1,le=null,ye.set(-1,0,0,0)}}}function i(){let Z=!1,Se=!1,le=null,ye=null,Re=null;return{setReversed:function(xe){if(Se!==xe){let $e=e.get("EXT_clip_control");xe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Se=xe;let qe=Re;Re=null,this.setClear(qe)}},getReversed:function(){return Se},setTest:function(xe){xe?X(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(xe){le!==xe&&!Z&&(n.depthMask(xe),le=xe)},setFunc:function(xe){if(Se&&(xe=Af[xe]),ye!==xe){switch(xe){case xo:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case yo:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case _o:n.depthFunc(n.EQUAL);break;case Mo:n.depthFunc(n.GEQUAL);break;case bo:n.depthFunc(n.GREATER);break;case wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=xe}},setLocked:function(xe){Z=xe},setClear:function(xe){Re!==xe&&(Re=xe,Se&&(xe=1-xe),n.clearDepth(xe))},reset:function(){Z=!1,le=null,ye=null,Re=null,Se=!1}}}function s(){let Z=!1,Se=null,le=null,ye=null,Re=null,xe=null,$e=null,qe=null,Ct=null;return{setTest:function(me){Z||(me?X(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(me){Se!==me&&!Z&&(n.stencilMask(me),Se=me)},setFunc:function(me,Ve,Ze){(le!==me||ye!==Ve||Re!==Ze)&&(n.stencilFunc(me,Ve,Ze),le=me,ye=Ve,Re=Ze)},setOp:function(me,Ve,Ze){(xe!==me||$e!==Ve||qe!==Ze)&&(n.stencilOp(me,Ve,Ze),xe=me,$e=Ve,qe=Ze)},setLocked:function(me){Z=me},setClear:function(me){Ct!==me&&(n.clearStencil(me),Ct=me)},reset:function(){Z=!1,Se=null,le=null,ye=null,Re=null,xe=null,$e=null,qe=null,Ct=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,f={},d={},u={},p=new WeakMap,M=[],I=null,y=!1,h=null,b=null,C=null,w=null,A=null,R=null,L=null,_=new gt(0,0,0),x=0,T=!1,S=null,v=null,E=null,m=null,g=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=U>=2);let O=null,k={},W=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),H=new bt().fromArray(W),q=new bt().fromArray(G);function Q(Z,Se,le,ye){let Re=new Uint8Array(4),xe=n.createTexture();n.bindTexture(Z,xe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<le;$e++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(Se+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return xe}let z={};z[n.TEXTURE_2D]=Q(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=Q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=Q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=Q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),X(n.DEPTH_TEST),a.setFunc(fr),ge(!1),Me(zc),X(n.CULL_FACE),Y(zt);function X(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function K(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function oe(Z,Se){return u[Z]!==Se?(n.bindFramebuffer(Z,Se),u[Z]=Se,Z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Se),Z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function se(Z,Se){let le=M,ye=!1;if(Z){le=p.get(Se),le===void 0&&(le=[],p.set(Se,le));let Re=Z.textures;if(le.length!==Re.length||le[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,$e=Re.length;xe<$e;xe++)le[xe]=n.COLOR_ATTACHMENT0+xe;le.length=Re.length,ye=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,ye=!0);ye&&n.drawBuffers(le)}function pe(Z){return I!==Z?(n.useProgram(Z),I=Z,!0):!1}let be={[fi]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};be[Ku]=n.MIN,be[$o]=n.MAX;let ve={[ju]:n.ZERO,[di]:n.ONE,[Qu]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[af]:n.SRC_ALPHA_SATURATE,[sf]:n.DST_COLOR,[tf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[rf]:n.ONE_MINUS_DST_COLOR,[nf]:n.ONE_MINUS_DST_ALPHA,[of]:n.CONSTANT_COLOR,[lf]:n.ONE_MINUS_CONSTANT_COLOR,[cf]:n.CONSTANT_ALPHA,[hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(Z,Se,le,ye,Re,xe,$e,qe,Ct,me){if(Z===zt){y===!0&&(K(n.BLEND),y=!1);return}if(y===!1&&(X(n.BLEND),y=!0),Z!==os){if(Z!==h||me!==T){if((b!==fi||A!==fi)&&(n.blendEquation(n.FUNC_ADD),b=fi,A=fi),me)switch(Z){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFunc(n.ONE,n.ONE);break;case Vc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",Z);break}else switch(Z){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Vc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",Z);break}C=null,w=null,R=null,L=null,_.set(0,0,0),x=0,h=Z,T=me}return}Re=Re||Se,xe=xe||le,$e=$e||ye,(Se!==b||Re!==A)&&(n.blendEquationSeparate(be[Se],be[Re]),b=Se,A=Re),(le!==C||ye!==w||xe!==R||$e!==L)&&(n.blendFuncSeparate(ve[le],ve[ye],ve[xe],ve[$e]),C=le,w=ye,R=xe,L=$e),(qe.equals(_)===!1||Ct!==x)&&(n.blendColor(qe.r,qe.g,qe.b,Ct),_.copy(qe),x=Ct),h=Z,T=!1}function de(Z,Se){Z.side===dn?K(n.CULL_FACE):X(n.CULL_FACE);let le=Z.side===Ln;Se&&(le=!le),ge(le),Z.blending===br&&Z.transparent===!1?Y(zt):Y(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let ye=Z.stencilWrite;o.setTest(ye),ye&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),re(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(Z){S!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),S=Z)}function Me(Z){Z!==Xu?(X(n.CULL_FACE),Z!==v&&(Z===zc?n.cullFace(n.BACK):Z===$u?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),v=Z}function Ie(Z){Z!==E&&(D&&n.lineWidth(Z),E=Z)}function re(Z,Se,le){Z?(X(n.POLYGON_OFFSET_FILL),(m!==Se||g!==le)&&(m=Se,g=le,a.getReversed()&&(Se=-Se),n.polygonOffset(Se,le))):K(n.POLYGON_OFFSET_FILL)}function Qe(Z){Z?X(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function Oe(Z){Z===void 0&&(Z=n.TEXTURE0+P-1),O!==Z&&(n.activeTexture(Z),O=Z)}function $(Z,Se,le){le===void 0&&(O===null?le=n.TEXTURE0+P-1:le=O);let ye=k[le];ye===void 0&&(ye={type:void 0,texture:void 0},k[le]=ye),(ye.type!==Z||ye.texture!==Se)&&(O!==le&&(n.activeTexture(le),O=le),n.bindTexture(Z,Se||z[Z]),ye.type=Z,ye.texture=Se)}function Ye(){let Z=k[O];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(Z){st("WebGLState:",Z)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(Z){st("WebGLState:",Z)}}function N(){try{n.texSubImage2D(...arguments)}catch(Z){st("WebGLState:",Z)}}function j(){try{n.texSubImage3D(...arguments)}catch(Z){st("WebGLState:",Z)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){st("WebGLState:",Z)}}function ce(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){st("WebGLState:",Z)}}function _e(){try{n.texStorage2D(...arguments)}catch(Z){st("WebGLState:",Z)}}function Te(){try{n.texStorage3D(...arguments)}catch(Z){st("WebGLState:",Z)}}function he(){try{n.texImage2D(...arguments)}catch(Z){st("WebGLState:",Z)}}function fe(){try{n.texImage3D(...arguments)}catch(Z){st("WebGLState:",Z)}}function Ee(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function He(Z,Se){d[Z]!==Se&&(n.pixelStorei(Z,Se),d[Z]=Se)}function Ae(Z){H.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),H.copy(Z))}function we(Z){q.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),q.copy(Z))}function Be(Z,Se){let le=l.get(Se);le===void 0&&(le=new WeakMap,l.set(Se,le));let ye=le.get(Z);ye===void 0&&(ye=n.getUniformBlockIndex(Se,Z.name),le.set(Z,ye))}function De(Z,Se){let ye=l.get(Se).get(Z);c.get(Se)!==ye&&(n.uniformBlockBinding(Se,ye,Z.__bindingPointIndex),c.set(Se,ye))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},O=null,k={},u={},p=new WeakMap,M=[],I=null,y=!1,h=null,b=null,C=null,w=null,A=null,R=null,L=null,_=new gt(0,0,0),x=0,T=!1,S=null,v=null,E=null,m=null,g=null,H.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:X,disable:K,bindFramebuffer:oe,drawBuffers:se,useProgram:pe,setBlending:Y,setMaterial:de,setFlipSided:ge,setCullFace:Me,setLineWidth:Ie,setPolygonOffset:re,setScissorTest:Qe,activeTexture:Oe,bindTexture:$,unbindTexture:Ye,compressedTexImage2D:Pe,compressedTexImage3D:V,texImage2D:he,texImage3D:fe,pixelStorei:He,getParameter:Ee,updateUBOMapping:Be,uniformBlockBinding:De,texStorage2D:_e,texStorage3D:Te,texSubImage2D:N,texSubImage3D:j,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:Ae,viewport:we,reset:Je}}function Sv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new je,f=new WeakMap,d=new Set,u,p=new WeakMap,M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function I(V,N){return M?new OffscreenCanvas(V,N):Qr("canvas")}function y(V,N,j){let te=1,ce=Pe(V);if((ce.width>j||ce.height>j)&&(te=j/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let _e=Math.floor(te*ce.width),Te=Math.floor(te*ce.height);u===void 0&&(u=I(_e,Te));let he=N?I(_e,Te):u;return he.width=_e,he.height=Te,he.getContext("2d").drawImage(V,0,0,_e,Te),nt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+Te+")."),he}else return"data"in V&&nt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),V;return V}function h(V){return V.generateMipmaps}function b(V){n.generateMipmap(V)}function C(V){return V.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?n.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(V,N,j,te,ce,_e=!1){if(V!==null){if(n[V]!==void 0)return n[V];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Te;te&&(Te=e.get("EXT_texture_norm16"),Te||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=N;if(N===n.RED&&(j===n.FLOAT&&(he=n.R32F),j===n.HALF_FLOAT&&(he=n.R16F),j===n.UNSIGNED_BYTE&&(he=n.R8),j===n.UNSIGNED_SHORT&&Te&&(he=Te.R16_EXT),j===n.SHORT&&Te&&(he=Te.R16_SNORM_EXT)),N===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.R8UI),j===n.UNSIGNED_SHORT&&(he=n.R16UI),j===n.UNSIGNED_INT&&(he=n.R32UI),j===n.BYTE&&(he=n.R8I),j===n.SHORT&&(he=n.R16I),j===n.INT&&(he=n.R32I)),N===n.RG&&(j===n.FLOAT&&(he=n.RG32F),j===n.HALF_FLOAT&&(he=n.RG16F),j===n.UNSIGNED_BYTE&&(he=n.RG8),j===n.UNSIGNED_SHORT&&Te&&(he=Te.RG16_EXT),j===n.SHORT&&Te&&(he=Te.RG16_SNORM_EXT)),N===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RG8UI),j===n.UNSIGNED_SHORT&&(he=n.RG16UI),j===n.UNSIGNED_INT&&(he=n.RG32UI),j===n.BYTE&&(he=n.RG8I),j===n.SHORT&&(he=n.RG16I),j===n.INT&&(he=n.RG32I)),N===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RGB8UI),j===n.UNSIGNED_SHORT&&(he=n.RGB16UI),j===n.UNSIGNED_INT&&(he=n.RGB32UI),j===n.BYTE&&(he=n.RGB8I),j===n.SHORT&&(he=n.RGB16I),j===n.INT&&(he=n.RGB32I)),N===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),j===n.UNSIGNED_INT&&(he=n.RGBA32UI),j===n.BYTE&&(he=n.RGBA8I),j===n.SHORT&&(he=n.RGBA16I),j===n.INT&&(he=n.RGBA32I)),N===n.RGB&&(j===n.UNSIGNED_SHORT&&Te&&(he=Te.RGB16_EXT),j===n.SHORT&&Te&&(he=Te.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),N===n.RGBA){let fe=_e?Kr:_t.getTransfer(ce);j===n.FLOAT&&(he=n.RGBA32F),j===n.HALF_FLOAT&&(he=n.RGBA16F),j===n.UNSIGNED_BYTE&&(he=fe===Ut?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Te&&(he=Te.RGBA16_EXT),j===n.SHORT&&Te&&(he=Te.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function A(V,N){let j;return V?N===null||N===qn||N===Sr?j=n.DEPTH24_STENCIL8:N===Dn?j=n.DEPTH32F_STENCIL8:N===wr&&(j=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):N===null||N===qn||N===Sr?j=n.DEPTH_COMPONENT24:N===Dn?j=n.DEPTH_COMPONENT32F:N===wr&&(j=n.DEPTH_COMPONENT16),j}function R(V,N){return h(V)===!0||V.isFramebufferTexture&&V.minFilter!==fn&&V.minFilter!==Mt?Math.log2(Math.max(N.width,N.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?N.mipmaps.length:1}function L(V){let N=V.target;N.removeEventListener("dispose",L),x(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&d.delete(N)}function _(V){let N=V.target;N.removeEventListener("dispose",_),S(N)}function x(V){let N=i.get(V);if(N.__webglInit===void 0)return;let j=V.source,te=p.get(j);if(te){let ce=te[N.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&T(V),Object.keys(te).length===0&&p.delete(j)}i.remove(V)}function T(V){let N=i.get(V);n.deleteTexture(N.__webglTexture);let j=V.source,te=p.get(j);delete te[N.__cacheKey],a.memory.textures--}function S(V){let N=i.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),i.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(N.__webglFramebuffer[te]))for(let ce=0;ce<N.__webglFramebuffer[te].length;ce++)n.deleteFramebuffer(N.__webglFramebuffer[te][ce]);else n.deleteFramebuffer(N.__webglFramebuffer[te]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[te])}else{if(Array.isArray(N.__webglFramebuffer))for(let te=0;te<N.__webglFramebuffer.length;te++)n.deleteFramebuffer(N.__webglFramebuffer[te]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let te=0;te<N.__webglColorRenderbuffer.length;te++)N.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[te]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let j=V.textures;for(let te=0,ce=j.length;te<ce;te++){let _e=i.get(j[te]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(j[te])}i.remove(V)}let v=0;function E(){v=0}function m(){return v}function g(V){v=V}function P(){let V=v;return V>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),v+=1,V}function D(V){let N=[];return N.push(V.wrapS),N.push(V.wrapT),N.push(V.wrapR||0),N.push(V.magFilter),N.push(V.minFilter),N.push(V.anisotropy),N.push(V.internalFormat),N.push(V.format),N.push(V.type),N.push(V.generateMipmaps),N.push(V.premultiplyAlpha),N.push(V.flipY),N.push(V.unpackAlignment),N.push(V.colorSpace),N.join()}function U(V,N){let j=i.get(V);if(V.isVideoTexture&&$(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&j.__version!==V.version){let te=V.image;if(te===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(j,V,N);return}}else V.isExternalTexture&&(j.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+N)}function F(V,N){let j=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){K(j,V,N);return}else V.isExternalTexture&&(j.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+N)}function O(V,N){let j=i.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&j.__version!==V.version){K(j,V,N);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+N)}function k(V,N){let j=i.get(V);if(V.isCubeDepthTexture!==!0&&V.version>0&&j.__version!==V.version){oe(j,V,N);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+N)}let W={[So]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Eo]:n.MIRRORED_REPEAT},G={[fn]:n.NEAREST,[df]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Mt]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[pn]:n.LINEAR_MIPMAP_LINEAR},H={[xf]:n.NEVER,[bf]:n.ALWAYS,[vf]:n.LESS,[Dl]:n.LEQUAL,[yf]:n.EQUAL,[Fl]:n.GEQUAL,[_f]:n.GREATER,[Mf]:n.NOTEQUAL};function q(V,N){if(N.type===Dn&&e.has("OES_texture_float_linear")===!1&&(N.magFilter===Mt||N.magFilter===Jo||N.magFilter===ua||N.magFilter===pn||N.minFilter===Mt||N.minFilter===Jo||N.minFilter===ua||N.minFilter===pn)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(V,n.TEXTURE_WRAP_S,W[N.wrapS]),n.texParameteri(V,n.TEXTURE_WRAP_T,W[N.wrapT]),(V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY)&&n.texParameteri(V,n.TEXTURE_WRAP_R,W[N.wrapR]),n.texParameteri(V,n.TEXTURE_MAG_FILTER,G[N.magFilter]),n.texParameteri(V,n.TEXTURE_MIN_FILTER,G[N.minFilter]),N.compareFunction&&(n.texParameteri(V,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(V,n.TEXTURE_COMPARE_FUNC,H[N.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(N.magFilter===fn||N.minFilter!==ua&&N.minFilter!==pn||N.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(N.anisotropy>1||i.get(N).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(V,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(N.anisotropy,s.getMaxAnisotropy())),i.get(N).__currentAnisotropy=N.anisotropy}}}function Q(V,N){let j=!1;V.__webglInit===void 0&&(V.__webglInit=!0,N.addEventListener("dispose",L));let te=N.source,ce=p.get(te);ce===void 0&&(ce={},p.set(te,ce));let _e=D(N);if(_e!==V.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ce[_e].usedTimes++;let Te=ce[V.__cacheKey];Te!==void 0&&(ce[V.__cacheKey].usedTimes--,Te.usedTimes===0&&T(N)),V.__cacheKey=_e,V.__webglTexture=ce[_e].texture}return j}function z(V,N,j){return Math.floor(Math.floor(V/j)/N)}function X(V,N,j,te){let _e=V.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,N.width,N.height,j,te,N.data);else{_e.sort((He,Ae)=>He.start-Ae.start);let Te=0;for(let He=1;He<_e.length;He++){let Ae=_e[Te],we=_e[He],Be=Ae.start+Ae.count,De=z(we.start,N.width,4),Je=z(Ae.start,N.width,4);we.start<=Be+1&&De===Je&&z(we.start+we.count-1,N.width,4)===De?Ae.count=Math.max(Ae.count,we.start+we.count-Ae.start):(++Te,_e[Te]=we)}_e.length=Te+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,N.width);for(let He=0,Ae=_e.length;He<Ae;He++){let we=_e[He],Be=Math.floor(we.start/4),De=Math.ceil(we.count/4),Je=Be%N.width,Z=Math.floor(Be/N.width),Se=De,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(n.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(n.TEXTURE_2D,0,Je,Z,Se,le,j,te,N.data)}V.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function K(V,N,j){let te=n.TEXTURE_2D;(N.isDataArrayTexture||N.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),N.isData3DTexture&&(te=n.TEXTURE_3D);let ce=Q(V,N),_e=N.source;t.bindTexture(te,V.__webglTexture,n.TEXTURE0+j);let Te=i.get(_e);if(_e.version!==Te.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&N.image instanceof ImageBitmap)===!1){let le=_t.getPrimaries(_t.workingColorSpace),ye=N.colorSpace===jn?null:_t.getPrimaries(N.colorSpace),Re=N.colorSpace===jn||le===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment);let fe=y(N.image,!1,s.maxTextureSize);fe=Ye(N,fe);let Ee=r.convert(N.format,N.colorSpace),He=r.convert(N.type),Ae=w(N.internalFormat,Ee,He,N.normalized,N.colorSpace,N.isVideoTexture);q(te,N);let we,Be=N.mipmaps,De=N.isVideoTexture!==!0,Je=Te.__version===void 0||ce===!0,Z=_e.dataReady,Se=R(N,fe);if(N.isDepthTexture)Ae=A(N.format===cs,N.type),Je&&(De?t.texStorage2D(n.TEXTURE_2D,1,Ae,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,Ae,fe.width,fe.height,0,Ee,He,null));else if(N.isDataTexture)if(Be.length>0){De&&Je&&t.texStorage2D(n.TEXTURE_2D,Se,Ae,Be[0].width,Be[0].height);for(let le=0,ye=Be.length;le<ye;le++)we=Be[le],De?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ee,He,we.data):t.texImage2D(n.TEXTURE_2D,le,Ae,we.width,we.height,0,Ee,He,we.data);N.generateMipmaps=!1}else De?(Je&&t.texStorage2D(n.TEXTURE_2D,Se,Ae,fe.width,fe.height),Z&&X(N,fe,Ee,He)):t.texImage2D(n.TEXTURE_2D,0,Ae,fe.width,fe.height,0,Ee,He,fe.data);else if(N.isCompressedTexture)if(N.isCompressedArrayTexture){De&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ae,Be[0].width,Be[0].height,fe.depth);for(let le=0,ye=Be.length;le<ye;le++)if(we=Be[le],N.format!==ln)if(Ee!==null)if(De){if(Z)if(N.layerUpdates.size>0){let Re=mh(we.width,we.height,N.format,N.type);for(let xe of N.layerUpdates){let $e=we.data.subarray(xe*Re/we.data.BYTES_PER_ELEMENT,(xe+1)*Re/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,xe,we.width,we.height,1,Ee,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,fe.depth,Ee,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Ae,we.width,we.height,fe.depth,0,we.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,we.width,we.height,fe.depth,Ee,He,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Ae,we.width,we.height,fe.depth,0,Ee,He,we.data);N.layerUpdates.size>0&&N.clearLayerUpdates()}else{De&&Je&&t.texStorage2D(n.TEXTURE_2D,Se,Ae,Be[0].width,Be[0].height);for(let le=0,ye=Be.length;le<ye;le++)we=Be[le],N.format!==ln?Ee!==null?De?Z&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ee,we.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Ae,we.width,we.height,0,we.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,we.width,we.height,Ee,He,we.data):t.texImage2D(n.TEXTURE_2D,le,Ae,we.width,we.height,0,Ee,He,we.data)}else if(N.isDataArrayTexture)if(De){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Ae,fe.width,fe.height,fe.depth),Z)if(N.layerUpdates.size>0){let le=mh(fe.width,fe.height,N.format,N.type);for(let ye of N.layerUpdates){let Re=fe.data.subarray(ye*le/fe.data.BYTES_PER_ELEMENT,(ye+1)*le/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,fe.width,fe.height,1,Ee,He,Re)}N.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,He,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,fe.width,fe.height,fe.depth,0,Ee,He,fe.data);else if(N.isData3DTexture)De?(Je&&t.texStorage3D(n.TEXTURE_3D,Se,Ae,fe.width,fe.height,fe.depth),Z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,He,fe.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,fe.width,fe.height,fe.depth,0,Ee,He,fe.data);else if(N.isFramebufferTexture){if(Je)if(De)t.texStorage2D(n.TEXTURE_2D,Se,Ae,fe.width,fe.height);else{let le=fe.width,ye=fe.height;for(let Re=0;Re<Se;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ae,le,ye,0,Ee,He,null),le>>=1,ye>>=1}}else if(N.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),fe.parentNode!==le){le.appendChild(fe),d.add(N),le.onpaint=ye=>{let Re=ye.changedElements;for(let xe of d)Re.includes(xe.image)&&(xe.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{let Re=n.RGBA,xe=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Re,xe,$e,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Be.length>0){if(De&&Je){let le=Pe(Be[0]);t.texStorage2D(n.TEXTURE_2D,Se,Ae,le.width,le.height)}for(let le=0,ye=Be.length;le<ye;le++)we=Be[le],De?Z&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ee,He,we):t.texImage2D(n.TEXTURE_2D,le,Ae,Ee,He,we);N.generateMipmaps=!1}else if(De){if(Je){let le=Pe(fe);t.texStorage2D(n.TEXTURE_2D,Se,Ae,le.width,le.height)}Z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,He,fe)}else t.texImage2D(n.TEXTURE_2D,0,Ae,Ee,He,fe);h(N)&&b(te),Te.__version=_e.version,N.onUpdate&&N.onUpdate(N)}V.__version=N.version}function oe(V,N,j){if(N.image.length!==6)return;let te=Q(V,N),ce=N.source;t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+j);let _e=i.get(ce);if(ce.version!==_e.__version||te===!0){t.activeTexture(n.TEXTURE0+j);let Te=_t.getPrimaries(_t.workingColorSpace),he=N.colorSpace===jn?null:_t.getPrimaries(N.colorSpace),fe=N.colorSpace===jn||Te===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,N.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,N.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ee=N.isCompressedTexture||N.image[0].isCompressedTexture,He=N.image[0]&&N.image[0].isDataTexture,Ae=[];for(let xe=0;xe<6;xe++)!Ee&&!He?Ae[xe]=y(N.image[xe],!0,s.maxCubemapSize):Ae[xe]=He?N.image[xe].image:N.image[xe],Ae[xe]=Ye(N,Ae[xe]);let we=Ae[0],Be=r.convert(N.format,N.colorSpace),De=r.convert(N.type),Je=w(N.internalFormat,Be,De,N.normalized,N.colorSpace),Z=N.isVideoTexture!==!0,Se=_e.__version===void 0||te===!0,le=ce.dataReady,ye=R(N,we);q(n.TEXTURE_CUBE_MAP,N);let Re;if(Ee){Z&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Je,we.width,we.height);for(let xe=0;xe<6;xe++){Re=Ae[xe].mipmaps;for(let $e=0;$e<Re.length;$e++){let qe=Re[$e];N.format!==ln?Be!==null?Z?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,qe.width,qe.height,Be,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,Je,qe.width,qe.height,0,qe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,0,0,qe.width,qe.height,Be,De,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e,Je,qe.width,qe.height,0,Be,De,qe.data)}}}else{if(Re=N.mipmaps,Z&&Se){Re.length>0&&ye++;let xe=Pe(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ye,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(He){Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ae[xe].width,Ae[xe].height,Be,De,Ae[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Ae[xe].width,Ae[xe].height,0,Be,De,Ae[xe].data);for(let $e=0;$e<Re.length;$e++){let Ct=Re[$e].image[xe].image;Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Ct.width,Ct.height,Be,De,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,Je,Ct.width,Ct.height,0,Be,De,Ct.data)}}else{Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be,De,Ae[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Be,De,Ae[xe]);for(let $e=0;$e<Re.length;$e++){let qe=Re[$e];Z?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,0,0,Be,De,qe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,$e+1,Je,Be,De,qe.image[xe])}}}h(N)&&b(n.TEXTURE_CUBE_MAP),_e.__version=ce.version,N.onUpdate&&N.onUpdate(N)}V.__version=N.version}function se(V,N,j,te,ce,_e){let Te=r.convert(j.format,j.colorSpace),he=r.convert(j.type),fe=w(j.internalFormat,Te,he,j.normalized,j.colorSpace),Ee=i.get(N),He=i.get(j);if(He.__renderTarget=N,!Ee.__hasExternalTextures){let Ae=Math.max(1,N.width>>_e),we=Math.max(1,N.height>>_e);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,fe,Ae,we,N.depth,0,Te,he,null):t.texImage2D(ce,_e,fe,Ae,we,0,Te,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,V),Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ce,He.__webglTexture,0,Qe(N)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ce,He.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(V,N,j){if(n.bindRenderbuffer(n.RENDERBUFFER,V),N.depthBuffer){let te=N.depthTexture,ce=te&&te.isDepthTexture?te.type:null,_e=A(N.stencilBuffer,ce),Te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(N),_e,N.width,N.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(N),_e,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,_e,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,V)}else{let te=N.textures;for(let ce=0;ce<te.length;ce++){let _e=te[ce],Te=r.convert(_e.format,_e.colorSpace),he=r.convert(_e.type),fe=w(_e.internalFormat,Te,he,_e.normalized,_e.colorSpace);Oe(N)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe(N),fe,N.width,N.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe(N),fe,N.width,N.height):n.renderbufferStorage(n.RENDERBUFFER,fe,N.width,N.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(V,N,j){let te=N.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,V),!(N.depthTexture&&N.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(N.depthTexture);if(ce.__renderTarget=N,(!ce.__webglTexture||N.depthTexture.image.width!==N.width||N.depthTexture.image.height!==N.height)&&(N.depthTexture.image.width=N.width,N.depthTexture.image.height=N.height,N.depthTexture.needsUpdate=!0),te){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,N.depthTexture.addEventListener("dispose",L)),ce.__webglTexture===void 0){ce.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),q(n.TEXTURE_CUBE_MAP,N.depthTexture);let Ee=r.convert(N.depthTexture.format),He=r.convert(N.depthTexture.type),Ae;N.depthTexture.format===bi?Ae=n.DEPTH_COMPONENT24:N.depthTexture.format===cs&&(Ae=n.DEPTH24_STENCIL8);for(let we=0;we<6;we++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ae,N.width,N.height,0,Ee,He,null)}}else U(N.depthTexture,0);let _e=ce.__webglTexture,Te=Qe(N),he=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,fe=N.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(N.depthTexture.format===bi)Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,he,_e,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,fe,he,_e,0);else if(N.depthTexture.format===cs)Oe(N)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,he,_e,0,Te):n.framebufferTexture2D(n.FRAMEBUFFER,fe,he,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(V){let N=i.get(V),j=V.isWebGLCubeRenderTarget===!0;if(N.__boundDepthTexture!==V.depthTexture){let te=V.depthTexture;if(N.__depthDisposeCallback&&N.__depthDisposeCallback(),te){let ce=()=>{delete N.__boundDepthTexture,delete N.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),N.__depthDisposeCallback=ce}N.__boundDepthTexture=te}if(V.depthTexture&&!N.__autoAllocateDepthBuffer)if(j)for(let te=0;te<6;te++)be(N.__webglFramebuffer[te],V,te);else{let te=V.texture.mipmaps;te&&te.length>0?be(N.__webglFramebuffer[0],V,0):be(N.__webglFramebuffer,V,0)}else if(j){N.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[te]),N.__webglDepthbuffer[te]===void 0)N.__webglDepthbuffer[te]=n.createRenderbuffer(),pe(N.__webglDepthbuffer[te],V,!1);else{let ce=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,_e)}}else{let te=V.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,N.__webglFramebuffer),N.__webglDepthbuffer===void 0)N.__webglDepthbuffer=n.createRenderbuffer(),pe(N.__webglDepthbuffer,V,!1);else{let ce=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=N.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(V,N,j){let te=i.get(V);N!==void 0&&se(te.__webglFramebuffer,V,V.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&ve(V)}function de(V){let N=V.texture,j=i.get(V),te=i.get(N);V.addEventListener("dispose",_);let ce=V.textures,_e=V.isWebGLCubeRenderTarget===!0,Te=ce.length>1;if(Te||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=N.version,a.memory.textures++),_e){j.__webglFramebuffer=[];for(let he=0;he<6;he++)if(N.mipmaps&&N.mipmaps.length>0){j.__webglFramebuffer[he]=[];for(let fe=0;fe<N.mipmaps.length;fe++)j.__webglFramebuffer[he][fe]=n.createFramebuffer()}else j.__webglFramebuffer[he]=n.createFramebuffer()}else{if(N.mipmaps&&N.mipmaps.length>0){j.__webglFramebuffer=[];for(let he=0;he<N.mipmaps.length;he++)j.__webglFramebuffer[he]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Te)for(let he=0,fe=ce.length;he<fe;he++){let Ee=i.get(ce[he]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(V.samples>0&&Oe(V)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){let fe=ce[he];j.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[he]);let Ee=r.convert(fe.format,fe.colorSpace),He=r.convert(fe.type),Ae=w(fe.internalFormat,Ee,He,fe.normalized,fe.colorSpace,V.isXRRenderTarget===!0),we=Qe(V);n.renderbufferStorageMultisample(n.RENDERBUFFER,we,Ae,V.width,V.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,j.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),V.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(j.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),q(n.TEXTURE_CUBE_MAP,N);for(let he=0;he<6;he++)if(N.mipmaps&&N.mipmaps.length>0)for(let fe=0;fe<N.mipmaps.length;fe++)se(j.__webglFramebuffer[he][fe],V,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,fe);else se(j.__webglFramebuffer[he],V,N,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);h(N)&&b(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let he=0,fe=ce.length;he<fe;he++){let Ee=ce[he],He=i.get(Ee),Ae=n.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ae=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,He.__webglTexture),q(Ae,Ee),se(j.__webglFramebuffer,V,Ee,n.COLOR_ATTACHMENT0+he,Ae,0),h(Ee)&&b(Ae)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(he=V.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,te.__webglTexture),q(he,N),N.mipmaps&&N.mipmaps.length>0)for(let fe=0;fe<N.mipmaps.length;fe++)se(j.__webglFramebuffer[fe],V,N,n.COLOR_ATTACHMENT0,he,fe);else se(j.__webglFramebuffer,V,N,n.COLOR_ATTACHMENT0,he,0);h(N)&&b(he),t.unbindTexture()}V.depthBuffer&&ve(V)}function ge(V){let N=V.textures;for(let j=0,te=N.length;j<te;j++){let ce=N[j];if(h(ce)){let _e=C(V),Te=i.get(ce).__webglTexture;t.bindTexture(_e,Te),b(_e),t.unbindTexture()}}}let Me=[],Ie=[];function re(V){if(V.samples>0){if(Oe(V)===!1){let N=V.textures,j=V.width,te=V.height,ce=n.COLOR_BUFFER_BIT,_e=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(V),he=N.length>1;if(he)for(let Ee=0;Ee<N.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let fe=V.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Ee=0;Ee<N.length;Ee++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=i.get(N[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,He,0)}n.blitFramebuffer(0,0,j,te,0,0,j,te,ce,n.NEAREST),c===!0&&(Me.length=0,Ie.length=0,Me.push(n.COLOR_ATTACHMENT0+Ee),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&(Me.push(_e),Ie.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ee=0;Ee<N.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Te.__webglColorRenderbuffer[Ee]);let He=i.get(N[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,He,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&c){let N=V.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[N])}}}function Qe(V){return Math.min(s.maxSamples,V.samples)}function Oe(V){let N=i.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&N.__useRenderToTexture!==!1}function $(V){let N=a.render.frame;f.get(V)!==N&&(f.set(V,N),V.update())}function Ye(V,N){let j=V.colorSpace,te=V.format,ce=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||j!==Jr&&j!==jn&&(_t.getTransfer(j)===Ut?(te!==ln||ce!==Wn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",j)),N}function Pe(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=E,this.getTextureUnits=m,this.setTextureUnits=g,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=O,this.setTextureCube=k,this.rebindTextures=Y,this.setupRenderTarget=de,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ev(n,e){function t(i,s=jn){let r,a=_t.getTransfer(s);if(i===Wn)return n.UNSIGNED_BYTE;if(i===jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===th)return n.BYTE;if(i===nh)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===Ko)return n.INT;if(i===qn)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===Et)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===ah)return n.RGB;if(i===ln)return n.RGBA;if(i===bi)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===fa)return n.RED;if(i===el)return n.RED_INTEGER;if(i===Ai)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===rl||i===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl||i===hl||i===ul||i===xa||i===fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ol||i===ll)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml||i===bl||i===wl||i===Sl||i===El||i===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===Rl||i===Cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Pl||i===va||i===Ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new St({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Xt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,f=null,d=null,u=null,p=null,M=null,I=typeof XRWebGLBinding<"u",y=new Fh,h={},b=t.getContextAttributes(),C=null,w=null,A=[],R=[],L=new je,_=null,x=null,T=new gn;T.viewport=new bt;let S=new gn;S.viewport=new bt;let v=[T,S],E=new qo,m=null,g=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let X=A[z];return X===void 0&&(X=new mr,A[z]=X),X.getTargetRaySpace()},this.getControllerGrip=function(z){let X=A[z];return X===void 0&&(X=new mr,A[z]=X),X.getGripSpace()},this.getHand=function(z){let X=A[z];return X===void 0&&(X=new mr,A[z]=X),X.getHandSpace()};function P(z){let X=R.indexOf(z.inputSource);if(X===-1)return;let K=A[X];K!==void 0&&(K.update(z.inputSource,z.frame,l||a),K.dispatchEvent({type:z.type,data:z.inputSource}))}function D(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",U);for(let z=0;z<A.length;z++){let X=R[z];X!==null&&(R[z]=null,A[z].disconnect(X))}m=null,g=null,y.reset();for(let z in h)delete h[z];if(e.setRenderTarget(C),p=null,u=null,d=null,s=null,w=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(L.width,L.height,!1),x!==null){let z=x.camera;z.fov=x.fov,z.zoom=x.zoom,z.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&I&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",D),s.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(L),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,oe=null,se=null;b.depth&&(se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=b.stencil?cs:bi,oe=b.stencil?Sr:qn);let pe={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Rt(u.textureWidth,u.textureHeight,{format:ln,type:Wn,depthTexture:new Ei(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let K={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Rt(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function U(z){for(let X=0;X<z.removed.length;X++){let K=z.removed[X],oe=R.indexOf(K);oe>=0&&(R[oe]=null,A[oe].disconnect(K))}for(let X=0;X<z.added.length;X++){let K=z.added[X],oe=R.indexOf(K);if(oe===-1){for(let pe=0;pe<A.length;pe++)if(pe>=R.length){R.push(K),oe=pe;break}else if(R[pe]===null){R[pe]=K,oe=pe;break}if(oe===-1)break}let se=A[oe];se&&se.connect(K)}}let F=new ee,O=new ee;function k(z,X,K){F.setFromMatrixPosition(X.matrixWorld),O.setFromMatrixPosition(K.matrixWorld);let oe=F.distanceTo(O),se=X.projectionMatrix.elements,pe=K.projectionMatrix.elements,be=se[14]/(se[10]-1),ve=se[14]/(se[10]+1),Y=(se[9]+1)/se[5],de=(se[9]-1)/se[5],ge=(se[8]-1)/se[0],Me=(pe[8]+1)/pe[0],Ie=be*ge,re=be*Me,Qe=oe/(-ge+Me),Oe=Qe*-ge;if(X.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Oe),z.translateZ(Qe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),se[10]===-1)z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let $=be+Qe,Ye=ve+Qe,Pe=Ie-Oe,V=re+(oe-Oe),N=Y*ve/Ye*$,j=de*ve/Ye*$;z.projectionMatrix.makePerspective(Pe,V,N,j,$,Ye),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function W(z,X){X===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(X.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let X=z.near,K=z.far;y.texture!==null&&(y.depthNear>0&&(X=y.depthNear),y.depthFar>0&&(K=y.depthFar)),E.near=S.near=T.near=X,E.far=S.far=T.far=K,(m!==E.near||g!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),m=E.near,g=E.far),E.layers.mask=z.layers.mask|6,T.layers.mask=E.layers.mask&-5,S.layers.mask=E.layers.mask&-3;let oe=z.parent,se=E.cameras;W(E,oe);for(let pe=0;pe<se.length;pe++)W(se[pe],oe);se.length===2?k(E,T,S):E.projectionMatrix.copy(T.projectionMatrix),x===null&&z.isPerspectiveCamera&&(x={camera:z,fov:z.fov,zoom:z.zoom}),G(z,E,oe)};function G(z,X,K){K===null?z.matrix.copy(X.matrixWorld):(z.matrix.copy(K.matrixWorld),z.matrix.invert(),z.matrix.multiply(X.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(X.projectionMatrix),z.projectionMatrixInverse.copy(X.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=dr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(z){c=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)},this.getCameraTexture=function(z){return h[z]};let H=null;function q(z,X){if(f=X.getViewerPose(l||a),M=X,f!==null){let K=f.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let oe=!1;K.length!==E.cameras.length&&(E.cameras.length=0,oe=!0);for(let ve=0;ve<K.length;ve++){let Y=K[ve],de=null;if(p!==null)de=p.getViewport(Y);else{let Me=d.getViewSubImage(u,Y);de=Me.viewport,ve===0&&(e.setRenderTargetTextures(w,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(w))}let ge=v[ve];ge===void 0&&(ge=new gn,ge.layers.enable(ve),ge.viewport=new bt,v[ve]=ge),ge.matrix.fromArray(Y.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Y.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(de.x,de.y,de.width,de.height),ve===0&&(E.matrix.copy(ge.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),oe===!0&&E.cameras.push(ge)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&I){d=i.getBinding();let ve=d.getDepthInformation(K[0]);ve&&ve.isValid&&ve.texture&&y.init(ve,s.renderState)}if(se&&se.includes("camera-access")&&I){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<K.length;ve++){let Y=K[ve].camera;if(Y){let de=h[Y];de||(de=new oa,h[Y]=de);let ge=d.getCameraImage(Y);de.sourceTexture=ge}}}}for(let K=0;K<A.length;K++){let oe=R[K],se=A[K];oe!==null&&se!==void 0&&se.update(oe,X,l||a)}H&&H(z,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),M=null}let Q=new Qf;Q.setAnimationLoop(q),this.setAnimationLoop=function(z){H=z},this.dispose=function(){}}},Rv=new Yt,rd=new ot;rd.set(-1,0,0,0,1,0,0,0,1);function Cv(n,e){function t(y,h){y.matrixAutoUpdate===!0&&y.updateMatrix(),h.value.copy(y.matrix)}function i(y,h){h.color.getRGB(y.fogColor.value,fh(n)),h.isFog?(y.fogNear.value=h.near,y.fogFar.value=h.far):h.isFogExp2&&(y.fogDensity.value=h.density)}function s(y,h,b,C,w){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(y,h):h.isMeshLambertMaterial?(r(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(y,h),d(y,h)):h.isMeshPhongMaterial?(r(y,h),f(y,h),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(y,h),u(y,h),h.isMeshPhysicalMaterial&&p(y,h,w)):h.isMeshMatcapMaterial?(r(y,h),M(y,h)):h.isMeshDepthMaterial?r(y,h):h.isMeshDistanceMaterial?(r(y,h),I(y,h)):h.isMeshNormalMaterial?r(y,h):h.isLineBasicMaterial?(a(y,h),h.isLineDashedMaterial&&o(y,h)):h.isPointsMaterial?c(y,h,b,C):h.isSpriteMaterial?l(y,h):h.isShadowMaterial?(y.color.value.copy(h.color),y.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(y,h){y.opacity.value=h.opacity,h.color&&y.diffuse.value.copy(h.color),h.emissive&&y.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.bumpMap&&(y.bumpMap.value=h.bumpMap,t(h.bumpMap,y.bumpMapTransform),y.bumpScale.value=h.bumpScale,h.side===Ln&&(y.bumpScale.value*=-1)),h.normalMap&&(y.normalMap.value=h.normalMap,t(h.normalMap,y.normalMapTransform),y.normalScale.value.copy(h.normalScale),h.side===Ln&&y.normalScale.value.negate()),h.displacementMap&&(y.displacementMap.value=h.displacementMap,t(h.displacementMap,y.displacementMapTransform),y.displacementScale.value=h.displacementScale,y.displacementBias.value=h.displacementBias),h.emissiveMap&&(y.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,y.emissiveMapTransform)),h.specularMap&&(y.specularMap.value=h.specularMap,t(h.specularMap,y.specularMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest);let b=e.get(h),C=b.envMap,w=b.envMapRotation;C&&(y.envMap.value=C,y.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(rd),y.reflectivity.value=h.reflectivity,y.ior.value=h.ior,y.refractionRatio.value=h.refractionRatio),h.lightMap&&(y.lightMap.value=h.lightMap,y.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,y.lightMapTransform)),h.aoMap&&(y.aoMap.value=h.aoMap,y.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,y.aoMapTransform))}function a(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform))}function o(y,h){y.dashSize.value=h.dashSize,y.totalSize.value=h.dashSize+h.gapSize,y.scale.value=h.scale}function c(y,h,b,C){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.size.value=h.size*b,y.scale.value=C*.5,h.map&&(y.map.value=h.map,t(h.map,y.uvTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function l(y,h){y.diffuse.value.copy(h.color),y.opacity.value=h.opacity,y.rotation.value=h.rotation,h.map&&(y.map.value=h.map,t(h.map,y.mapTransform)),h.alphaMap&&(y.alphaMap.value=h.alphaMap,t(h.alphaMap,y.alphaMapTransform)),h.alphaTest>0&&(y.alphaTest.value=h.alphaTest)}function f(y,h){y.specular.value.copy(h.specular),y.shininess.value=Math.max(h.shininess,1e-4)}function d(y,h){h.gradientMap&&(y.gradientMap.value=h.gradientMap)}function u(y,h){y.metalness.value=h.metalness,h.metalnessMap&&(y.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,y.metalnessMapTransform)),y.roughness.value=h.roughness,h.roughnessMap&&(y.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,y.roughnessMapTransform)),h.envMap&&(y.envMapIntensity.value=h.envMapIntensity)}function p(y,h,b){y.ior.value=h.ior,h.sheen>0&&(y.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),y.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(y.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,y.sheenColorMapTransform)),h.sheenRoughnessMap&&(y.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,y.sheenRoughnessMapTransform))),h.clearcoat>0&&(y.clearcoat.value=h.clearcoat,y.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(y.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,y.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(y.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ln&&y.clearcoatNormalScale.value.negate())),h.dispersion>0&&(y.dispersion.value=h.dispersion),h.retroreflectivity>0&&(y.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(y.iridescence.value=h.iridescence,y.iridescenceIOR.value=h.iridescenceIOR,y.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(y.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,y.iridescenceMapTransform)),h.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),h.transmission>0&&(y.transmission.value=h.transmission,y.transmissionSamplerMap.value=b.texture,y.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(y.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,y.transmissionMapTransform)),y.thickness.value=h.thickness,h.thicknessMap&&(y.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=h.attenuationDistance,y.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(y.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(y.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=h.specularIntensity,y.specularColor.value.copy(h.specularColor),h.specularColorMap&&(y.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,y.specularColorMapTransform)),h.specularIntensityMap&&(y.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,h){h.matcap&&(y.matcap.value=h.matcap)}function I(y,h){let b=e.get(h).light;y.referencePosition.value.setFromMatrixPosition(b.matrixWorld),y.nearDistance.value=b.shadow.camera.near,y.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iv(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,A){let R=A.program;i.uniformBlockBinding(w,R)}function l(w,A){let R=s[w.id];R===void 0&&(y(w),R=f(w),s[w.id]=R,w.addEventListener("dispose",b));let L=A.program;i.updateUBOMapping(w,L);let _=e.render.frame;r[w.id]!==_&&(u(w),r[w.id]=_)}function f(w){let A=d();w.__bindingPointIndex=A;let R=n.createBuffer(),L=w.__size,_=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,L,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,R),R}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let A=s[w.id],R=w.uniforms,L=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,x=R.length;_<x;_++){let T=R[_];if(Array.isArray(T))for(let S=0,v=T.length;S<v;S++)p(T[S],_,S,L);else p(T,_,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,A,R,L){if(I(w,A,R,L)===!0){let _=w.__offset,x=w.value;if(Array.isArray(x)){let T=0;for(let S=0;S<x.length;S++){let v=x[S],E=h(v);M(v,w.__data,T),typeof v!="number"&&typeof v!="boolean"&&!v.isMatrix3&&!ArrayBuffer.isView(v)&&(T+=E.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(x,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,w.__data)}}function M(w,A,R){typeof w=="number"||typeof w=="boolean"?A[0]=w:w.isMatrix3?(A[0]=w.elements[0],A[1]=w.elements[1],A[2]=w.elements[2],A[3]=0,A[4]=w.elements[3],A[5]=w.elements[4],A[6]=w.elements[5],A[7]=0,A[8]=w.elements[6],A[9]=w.elements[7],A[10]=w.elements[8],A[11]=0):ArrayBuffer.isView(w)?A.set(new w.constructor(w.buffer,w.byteOffset,A.length)):w.toArray(A,R)}function I(w,A,R,L){let _=w.value,x=A+"_"+R;if(L[x]===void 0)return typeof _=="number"||typeof _=="boolean"?L[x]=_:ArrayBuffer.isView(_)?L[x]=_.slice():L[x]=_.clone(),!0;{let T=L[x];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return L[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function y(w){let A=w.uniforms,R=0,L=16;for(let x=0,T=A.length;x<T;x++){let S=Array.isArray(A[x])?A[x]:[A[x]];for(let v=0,E=S.length;v<E;v++){let m=S[v],g=Array.isArray(m.value)?m.value:[m.value];for(let P=0,D=g.length;P<D;P++){let U=g[P],F=h(U),O=R%L,k=O%F.boundary,W=O+k;R+=k,W!==0&&L-W<F.storage&&(R+=L-W),m.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),m.__offset=R,R+=F.storage}}}let _=R%L;return _>0&&(R+=L-_),w.__size=R,w.__cache={},this}function h(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",w),A}function b(w){let A=w.target;A.removeEventListener("dispose",b);let R=a.indexOf(A.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function C(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:C}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Lv(){return Ri===null&&(Ri=new Kn(Pv,16,16,Ai,Et),Ri.name="DFG_LUT",Ri.minFilter=Mt,Ri.magFilter=Mt,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var hs=class{constructor(e={}){let{canvas:t=Sf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Wn}=e;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=a;let I=p,y=new Set([nl,tl,el]),h=new Set([Wn,qn,wr,Sr,jo,Qo]),b=new Uint32Array(4),C=new Int32Array(4),w=new ee,A=null,R=null,L=[],_=[],x=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,S=!1,v=null,E=null,m=null,g=null;this._outputColorSpace=zn;let P=0,D=0,U=null,F=-1,O=null,k=new bt,W=new bt,G=null,H=new gt(0),q=0,Q=t.width,z=t.height,X=1,K=null,oe=null,se=new bt(0,0,Q,z),pe=new bt(0,0,Q,z),be=!1,ve=new ra,Y=!1,de=!1,ge=new Yt,Me=new ee,Ie=new bt,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Oe(){return U===null?X:1}let $=i;function Ye(B,J){return t.getContext(B,J)}let Pe,V,N,j,te,ce,_e,Te,he,fe,Ee,He,Ae,we,Be,De,Je,Z,Se,le,ye,Re,xe;try{let B={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),$===null){let J="webgl2";if($=Ye(J,B),$===null)throw Ye(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(B){throw t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),st("WebGLRenderer: "+B.message),B}function $e(){Pe=new B1($),Pe.init(),ye=new Ev($,Pe),V=new C1($,Pe,e,ye),N=new wv($,Pe),V.reversedDepthBuffer&&u&&N.buffers.depth.setReversed(!0),E=$.createFramebuffer(),m=$.createFramebuffer(),g=$.createFramebuffer(),j=new V1($),te=new cv,ce=new Sv($,Pe,N,te,V,ye,j),_e=new O1(T),Te=new W0($),Re=new A1($,Te),he=new z1($,Te,j,Re),fe=new W1($,he,Te,Re,j),Z=new G1($,V,ce),Be=new I1(te),Ee=new lv(T,_e,Pe,V,Re,Be),He=new Cv(T,te),Ae=new uv,we=new xv(Pe),Je=new T1(T,_e,N,fe,M,c),De=new bv(T,fe,V),xe=new Iv($,j,V,N),Se=new R1($,Pe,j),le=new H1($,Pe,j),j.programs=Ee.programs,T.capabilities=V,T.extensions=Pe,T.properties=te,T.renderLists=Ae,T.shadowMap=De,T.state=N,T.info=j}I!==Wn&&(x=new X1(I,t.width,t.height,o,s,r));let qe=new Nh(T,$);this.xr=qe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let B=Pe.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=Pe.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(B){B!==void 0&&(X=B,this.setSize(Q,z,!1))},this.getSize=function(B){return B.set(Q,z)},this.setSize=function(B,J,ae=!0){if(qe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=B,z=J,t.width=Math.floor(B*X),t.height=Math.floor(J*X),ae===!0&&(t.style.width=B+"px",t.style.height=J+"px"),x!==null&&x.setSize(t.width,t.height),this.setViewport(0,0,B,J)},this.getDrawingBufferSize=function(B){return B.set(Q*X,z*X).floor()},this.setDrawingBufferSize=function(B,J,ae){Q=B,z=J,X=ae,t.width=Math.floor(B*ae),t.height=Math.floor(J*ae),this.setViewport(0,0,B,J)},this.setEffects=function(B){if(I===Wn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(B){for(let J=0;J<B.length;J++)if(B[J].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(B||[])},this.getCurrentViewport=function(B){return B.copy(k)},this.getViewport=function(B){return B.copy(se)},this.setViewport=function(B,J,ae,ne){B.isVector4?se.set(B.x,B.y,B.z,B.w):se.set(B,J,ae,ne),N.viewport(k.copy(se).multiplyScalar(X).round())},this.getScissor=function(B){return B.copy(pe)},this.setScissor=function(B,J,ae,ne){B.isVector4?pe.set(B.x,B.y,B.z,B.w):pe.set(B,J,ae,ne),N.scissor(W.copy(pe).multiplyScalar(X).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(B){N.setScissorTest(be=B)},this.setOpaqueSort=function(B){K=B},this.setTransparentSort=function(B){oe=B},this.getClearColor=function(B){return B.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(B=!0,J=!0,ae=!0){let ne=0;if(B){let ie=!1;if(U!==null){let Fe=U.texture.format;ie=y.has(Fe)}if(ie){let Fe=U.texture.type,Ne=h.has(Fe),Le=Je.getClearColor(),Xe=Je.getClearAlpha(),Ge=Le.r,lt=Le.g,pt=Le.b;Ne?(b[0]=Ge,b[1]=lt,b[2]=pt,b[3]=Xe,$.clearBufferuiv($.COLOR,0,b)):(C[0]=Ge,C[1]=lt,C[2]=pt,C[3]=Xe,$.clearBufferiv($.COLOR,0,C))}else ne|=$.COLOR_BUFFER_BIT}J&&(ne|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&$.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(B){B.setRenderer(this),v=B},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),Je.dispose(),Ae.dispose(),we.dispose(),te.dispose(),_e.dispose(),fe.dispose(),Re.dispose(),xe.dispose(),Ee.dispose(),qe.dispose(),qe.removeEventListener("sessionstart",mn),qe.removeEventListener("sessionend",Mn),Ce.stop()};function Ct(B){B.preventDefault(),ch("WebGLRenderer: Context Lost."),S=!0}function me(){ch("WebGLRenderer: Context Restored."),S=!1;let B=j.autoReset,J=De.enabled,ae=De.autoUpdate,ne=De.needsUpdate,ie=De.type;$e(),j.autoReset=B,De.enabled=J,De.autoUpdate=ae,De.needsUpdate=ne,De.type=ie}function Ve(B){st("WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function Ze(B){let J=B.target;J.removeEventListener("dispose",Ze),ut(J)}function ut(B){_n(B),te.remove(B)}function _n(B){let J=te.get(B).programs;J!==void 0&&(J.forEach(function(ae){Ee.releaseProgram(ae)}),B.isShaderMaterial&&Ee.releaseShaderCache(B))}this.renderBufferDirect=function(B,J,ae,ne,ie,Fe){J===null&&(J=re);let Ne=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Le=on(B,J,ae,ne,ie);N.setMaterial(ne,Ne);let Xe=ae.index,Ge=1;if(ne.wireframe===!0){if(Xe=he.getWireframeAttribute(ae),Xe===void 0)return;Ge=2}let lt=ae.drawRange,pt=ae.attributes.position,We=lt.start*Ge,wt=(lt.start+lt.count)*Ge;Fe!==null&&(We=Math.max(We,Fe.start*Ge),wt=Math.min(wt,(Fe.start+Fe.count)*Ge)),Xe!==null?(We=Math.max(We,0),wt=Math.min(wt,Xe.count)):pt!=null&&(We=Math.max(We,0),wt=Math.min(wt,pt.count));let Vt=wt-We;if(Vt<0||Vt===1/0)return;Re.setup(ie,ne,Le,ae,Xe);let It,Ft=Se;if(Xe!==null&&(It=Te.get(Xe),Ft=le,Ft.setIndex(It)),ie.isMesh)ne.wireframe===!0?(N.setLineWidth(ne.wireframeLinewidth*Oe()),Ft.setMode($.LINES)):Ft.setMode($.TRIANGLES);else if(ie.isLine){let Qt=ne.linewidth;Qt===void 0&&(Qt=1),N.setLineWidth(Qt*Oe()),ie.isLineSegments?Ft.setMode($.LINES):ie.isLineLoop?Ft.setMode($.LINE_LOOP):Ft.setMode($.LINE_STRIP)}else ie.isPoints?Ft.setMode($.POINTS):ie.isSprite&&Ft.setMode($.TRIANGLES);if(ie.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Qt=ie._multiDrawStarts,ze=ie._multiDrawCounts,tt=ie._multiDrawCount,Ke=Xe?Te.get(Xe).bytesPerElement:1,bn=te.get(ne).currentProgram.getUniforms();for(let wn=0;wn<tt;wn++)bn.setValue($,"_gl_DrawID",wn),Ft.render(Qt[wn]/Ke,ze[wn])}else if(ie.isInstancedMesh)Ft.renderInstances(We,Vt,ie.count);else if(ae.isInstancedBufferGeometry){let Qt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ze=Math.min(ae.instanceCount,Qt);Ft.renderInstances(We,Vt,ze)}else Ft.render(We,Vt)};function an(B,J,ae,ne){v!==null&&B.isNodeMaterial&&v.setObject(ne,B),Y===!0&&Be.setState(B,ae,!1),B.transparent===!0&&B.side===dn&&B.forceSinglePass===!1?(B.side=Ln,B.needsUpdate=!0,xt(B,J,ne),B.side=as,B.needsUpdate=!0,xt(B,J,ne),B.side=dn):xt(B,J,ne)}this.compile=function(B,J,ae=null){ae===null&&(ae=B),v!==null&&v.renderStart(B,J,ae),R=we.get(ae),R.init(J),_.push(R),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),B!==ae&&B.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(R.pushLight(ie),ie.castShadow&&R.pushShadow(ie))}),R.setupLights(),v!==null&&v.updateLights(R.state.lightsArray),de=this.localClippingEnabled,Y=Be.init(this.clippingPlanes,de),Y===!0&&Be.setGlobalState(this.clippingPlanes,J),v!==null&&De.render(R.state.shadowsArray,ae,J);let ne=new Set;return B.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let Ne=0;Ne<Fe.length;Ne++){let Le=Fe[Ne];an(Le,ae,J,ie),ne.add(Le)}else an(Fe,ae,J,ie),ne.add(Fe)}),R=_.pop(),v!==null&&v.renderEnd(),ne},this.compileAsync=function(B,J,ae=null){let ne=this.compile(B,J,ae);return new Promise(ie=>{function Fe(){if(ne.forEach(function(Ne){let Xe=te.get(Ne).currentProgram;(Xe===void 0||Xe.isReady())&&ne.delete(Ne)}),ne.size===0){ie(B);return}setTimeout(Fe,10)}Pe.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Jt=null;function kn(B){Jt&&Jt(B)}function mn(){Ce.stop()}function Mn(){Ce.start()}let Ce=new Qf;Ce.setAnimationLoop(kn),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(B){Jt=B,qe.setAnimationLoop(B),B===null?Ce.stop():Ce.start()},qe.addEventListener("sessionstart",mn),qe.addEventListener("sessionend",Mn),this.render=function(B,J){if(J!==void 0&&J.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;v!==null&&v.renderStart(B,J);let ae=qe.enabled===!0&&qe.isPresenting===!0,ne=x!==null&&(U===null||ae)&&x.begin(T,U);if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),qe.enabled===!0&&qe.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(qe.cameraAutoUpdate===!0&&qe.updateCamera(J),J=qe.getCamera()),B.isScene===!0&&B.onBeforeRender(T,B,J,U),R=we.get(B,_.length),R.init(J),R.state.textureUnits=ce.getTextureUnits(),_.push(R),ge.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ve.setFromProjectionMatrix(ge,ui,J.reversedDepth),de=this.localClippingEnabled,Y=Be.init(this.clippingPlanes,de),A=Ae.get(B,L.length),A.init(),L.push(A),qe.enabled===!0&&qe.isPresenting===!0){let Ne=T.xr.getDepthSensingMesh();Ne!==null&&ke(Ne,J,-1/0,T.sortObjects)}ke(B,J,0,T.sortObjects),A.finish(),v!==null&&v.updateLights(R.state.lightsArray),T.sortObjects===!0&&A.sort(K,oe),Qe=qe.enabled===!1||qe.isPresenting===!1||qe.hasDepthSensing()===!1,Qe&&Je.addToRenderList(A,B),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Y===!0&&Be.beginShadows();let ie=R.state.shadowsArray;if(De.render(ie,B,J),Y===!0&&Be.endShadows(),(ne&&x.hasRenderPass())===!1){let Ne=A.opaque,Le=A.transmissive;if(R.setupLights(),J.isArrayCamera){let Xe=J.cameras;if(Le.length>0)for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge];rt(Ne,Le,B,pt)}Qe&&Je.render(B);for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge];et(A,B,pt,pt.viewport)}}else Le.length>0&&rt(Ne,Le,B,J),Qe&&Je.render(B),et(A,B,J)}U!==null&&D===0&&(ce.updateMultisampleRenderTarget(U),ce.updateRenderTargetMipmap(U)),ne&&x.end(T),B.isScene===!0&&B.onAfterRender(T,B,J),Re.resetDefaultState(),F=-1,O=null,_.pop(),_.length>0?(R=_[_.length-1],ce.setTextureUnits(R.state.textureUnits),Y===!0&&Be.setGlobalState(T.clippingPlanes,R.state.camera)):R=null,L.pop(),L.length>0?A=L[L.length-1]:A=null,v!==null&&v.renderEnd()};function ke(B,J,ae,ne){if(B.visible===!1)return;if(B.layers.test(J.layers)){if(B.isGroup)ae=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(J);else if(B.isLightProbeGrid)R.pushLightProbeGrid(B);else if(B.isLight)R.pushLight(B),B.castShadow&&R.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||B.intersectsFrustum(ve)){ne&&Ie.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ge);let Ne=fe.update(B),Le=B.material;Le.visible&&A.push(B,Ne,Le,ae,Ie.z,null,J)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||B.intersectsFrustum(ve))){let Ne=fe.update(B),Le=B.material;if(ne&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Ie.copy(B.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ie.copy(Ne.boundingSphere.center)),Ie.applyMatrix4(B.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let Xe=Ne.groups;for(let Ge=0,lt=Xe.length;Ge<lt;Ge++){let pt=Xe[Ge],We=Le[pt.materialIndex];We&&We.visible&&A.push(B,Ne,We,ae,Ie.z,pt,J)}}else Le.visible&&A.push(B,Ne,Le,ae,Ie.z,null,J)}}let Fe=B.children;for(let Ne=0,Le=Fe.length;Ne<Le;Ne++)ke(Fe[Ne],J,ae,ne)}function et(B,J,ae,ne){let{opaque:ie,transmissive:Fe,transparent:Ne}=B;R.setupLightsView(ae),Y===!0&&Be.setGlobalState(T.clippingPlanes,ae),ne&&N.viewport(k.copy(ne)),ie.length>0&&at(ie,J,ae),Fe.length>0&&at(Fe,J,ae),Ne.length>0&&at(Ne,J,ae),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function rt(B,J,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ne.id]===void 0){let We=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ne.id]=new Rt(1,1,{generateMipmaps:!0,type:We?Et:Wn,minFilter:pn,samples:Math.max(4,V.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Fe=R.state.transmissionRenderTarget[ne.id],Ne=ne.viewport||k;Fe.setSize(Ne.z*T.transmissionResolutionScale,Ne.w*T.transmissionResolutionScale);let Le=T.getRenderTarget(),Xe=T.getActiveCubeFace(),Ge=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(H),q=T.getClearAlpha(),q<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&Je.render(ae);let lt=T.toneMapping;T.toneMapping=Gn;let pt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),R.setupLightsView(ne),Y===!0&&Be.setGlobalState(T.clippingPlanes,ne),at(B,ae,ne),ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let wt=0,Vt=J.length;wt<Vt;wt++){let It=J[wt],{object:Ft,geometry:Qt,material:ze,group:tt}=It;if(ze.side===dn&&Ft.layers.test(ne.layers)){let Ke=ze.side;ze.side=Ln,ze.needsUpdate=!0,dt(Ft,ae,ne,Qt,ze,tt),ze.side=Ke,ze.needsUpdate=!0,We=!0}}We===!0&&(ce.updateMultisampleRenderTarget(Fe),ce.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Le,Xe,Ge),T.setClearColor(H,q),pt!==void 0&&(ne.viewport=pt),T.toneMapping=lt}function at(B,J,ae){let ne=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Fe=B.length;ie<Fe;ie++){let Ne=B[ie],{object:Le,geometry:Xe,group:Ge}=Ne,lt=Ne.material;lt.allowOverride===!0&&ne!==null&&(lt=ne),Le.layers.test(ae.layers)&&dt(Le,J,ae,Xe,lt,Ge)}}function dt(B,J,ae,ne,ie,Fe){v!==null&&ie.isNodeMaterial&&v.setObject(B,ie),B.onBeforeRender(T,J,ae,ne,ie,Fe),B.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ie.onBeforeRender(T,J,ae,ne,B,Fe),ie.transparent===!0&&ie.side===dn&&ie.forceSinglePass===!1?(ie.side=Ln,ie.needsUpdate=!0,T.renderBufferDirect(ae,J,ne,ie,B,Fe),ie.side=as,ie.needsUpdate=!0,T.renderBufferDirect(ae,J,ne,ie,B,Fe),ie.side=dn):T.renderBufferDirect(ae,J,ne,ie,B,Fe),B.onAfterRender(T,J,ae,ne,ie,Fe)}function xt(B,J,ae){J.isScene!==!0&&(J=re);let ne=te.get(B),ie=R.state.lights,Fe=R.state.shadowsArray,Ne=ie.state.version,Le=Ee.getParameters(B,ie.state,Fe,J,ae,R.state.lightProbeGridArray),Xe=Ee.getProgramCacheKey(Le),Ge=ne.programs;ne.environment=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let lt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap;ne.envMap=_e.get(B.envMap||ne.environment,lt),ne.envMapRotation=ne.environment!==null&&B.envMap===null?J.environmentRotation:B.envMapRotation,Ge===void 0&&(B.addEventListener("dispose",Ze),Ge=new Map,ne.programs=Ge);let pt=Ge.get(Xe);if(pt!==void 0){if(ne.currentProgram===pt&&ne.lightsStateVersion===Ne)return jt(B,Le),pt}else Le.uniforms=Ee.getUniforms(B),v!==null&&B.isNodeMaterial&&v.build(B,ae,Le),B.onBeforeCompile(Le,T),pt=Ee.acquireProgram(Le,Xe),Ge.set(Xe,pt),ne.uniforms=Le.uniforms;let We=ne.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(We.clippingPlanes=Be.uniform),jt(B,Le),ne.needsLights=Ya(B),ne.lightsStateVersion=Ne,ne.needsLights&&(We.ambientLightColor.value=ie.state.ambient,We.lightProbe.value=ie.state.probe,We.sunLights.value=ie.state.sun,We.sunLightShadows.value=ie.state.sunShadow,We.directionalLights.value=ie.state.directional,We.directionalLightShadows.value=ie.state.directionalShadow,We.spotLights.value=ie.state.spot,We.spotLightShadows.value=ie.state.spotShadow,We.rectAreaLights.value=ie.state.rectArea,We.ltc_1.value=ie.state.rectAreaLTC1,We.ltc_2.value=ie.state.rectAreaLTC2,We.pointLights.value=ie.state.point,We.pointLightShadows.value=ie.state.pointShadow,We.hemisphereLights.value=ie.state.hemi,We.sunShadowMatrix.value=ie.state.sunShadowMatrix,We.sunShadowCascade.value=ie.state.sunShadowCascade,We.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,We.spotLightMatrix.value=ie.state.spotLightMatrix,We.spotLightMap.value=ie.state.spotLightMap,We.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.lightProbeGrid=R.state.lightProbeGridArray.length>0,ne.currentProgram=pt,ne.uniformsList=null,pt}function ct(B){if(B.uniformsList===null){let J=B.currentProgram.getUniforms();B.uniformsList=Rr.seqWithValue(J.seq,B.uniforms)}return B.uniformsList}function jt(B,J){let ae=te.get(B);ae.outputColorSpace=J.outputColorSpace,ae.batching=J.batching,ae.batchingColor=J.batchingColor,ae.instancing=J.instancing,ae.instancingColor=J.instancingColor,ae.instancingMorph=J.instancingMorph,ae.skinning=J.skinning,ae.morphTargets=J.morphTargets,ae.morphNormals=J.morphNormals,ae.morphColors=J.morphColors,ae.morphTargetsCount=J.morphTargetsCount,ae.numClippingPlanes=J.numClippingPlanes,ae.numIntersection=J.numClipIntersection,ae.vertexAlphas=J.vertexAlphas,ae.vertexTangents=J.vertexTangents,ae.toneMapping=J.toneMapping}function Kt(B,J){if(B.length===0)return null;if(B.length===1)return B[0].texture!==null?B[0]:null;w.setFromMatrixPosition(J.matrixWorld);for(let ae=0,ne=B.length;ae<ne;ae++){let ie=B[ae];if(ie.texture!==null&&ie.boundingBox.containsPoint(w))return ie}return null}function on(B,J,ae,ne,ie){J.isScene!==!0&&(J=re),ce.resetTextureUnits();let Fe=J.fog,Ne=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,Le=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:_t.workingColorSpace,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Ge=_e.get(ne.envMap||Ne,Xe),lt=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pt=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),We=!!ae.morphAttributes.position,wt=!!ae.morphAttributes.normal,Vt=!!ae.morphAttributes.color,It=Gn;ne.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(It=T.toneMapping);let Ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qt=Ft!==void 0?Ft.length:0,ze=te.get(ne),tt=R.state.lights;if(Y===!0&&(de===!0||B!==O)){let Ot=B===O&&ne.id===F;Be.setState(ne,B,Ot)}let Ke=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==tt.state.version||ze.outputColorSpace!==Le||ie.isBatchedMesh&&ze.batching===!1||!ie.isBatchedMesh&&ze.batching===!0||ie.isBatchedMesh&&ze.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&ze.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&ze.instancing===!1||!ie.isInstancedMesh&&ze.instancing===!0||ie.isSkinnedMesh&&ze.skinning===!1||!ie.isSkinnedMesh&&ze.skinning===!0||ie.isInstancedMesh&&ze.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ze.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ze.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ze.instancingMorph===!1&&ie.morphTexture!==null||ze.envMap!==Ge||ne.fog===!0&&ze.fog!==Fe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Be.numPlanes||ze.numIntersection!==Be.numIntersection)||ze.vertexAlphas!==lt||ze.vertexTangents!==pt||ze.morphTargets!==We||ze.morphNormals!==wt||ze.morphColors!==Vt||ze.toneMapping!==It||ze.morphTargetsCount!==Qt||!!ze.lightProbeGrid!=R.state.lightProbeGridArray.length>0)&&(Ke=!0):(Ke=!0,ze.__version=ne.version);let bn=ze.currentProgram;Ke===!0&&(bn=xt(ne,J,ie),v&&ne.isNodeMaterial&&v.onUpdateProgram(ne,bn,ze));let wn=!1,ri=!1,Zi=!1,Nt=bn.getUniforms(),Wt=ze.uniforms;if(N.useProgram(bn.program)&&(wn=!0,ri=!0,Zi=!0),ne.id!==F&&(F=ne.id,ri=!0),ze.needsLights){let Ot=Kt(R.state.lightProbeGridArray,ie);ze.lightProbeGrid!==Ot&&(ze.lightProbeGrid=Ot,ri=!0)}if(wn||O!==B){N.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),Nt.setValue($,"projectionMatrix",B.projectionMatrix),Nt.setValue($,"viewMatrix",B.matrixWorldInverse);let ai=Nt.map.cameraPosition;ai!==void 0&&ai.setValue($,Me.setFromMatrixPosition(B.matrixWorld)),V.logarithmicDepthBuffer&&Nt.setValue($,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Nt.setValue($,"isOrthographic",B.isOrthographicCamera===!0),O!==B&&(O=B,ri=!0,Zi=!0)}if(ze.needsLights&&(tt.state.sunShadowMap.length>0&&Nt.setValue($,"sunShadowMap",tt.state.sunShadowMap,ce),tt.state.directionalShadowMap.length>0&&Nt.setValue($,"directionalShadowMap",tt.state.directionalShadowMap,ce),tt.state.spotShadowMap.length>0&&Nt.setValue($,"spotShadowMap",tt.state.spotShadowMap,ce),tt.state.pointShadowMap.length>0&&Nt.setValue($,"pointShadowMap",tt.state.pointShadowMap,ce)),ie.isSkinnedMesh){Nt.setOptional($,ie,"bindMatrix"),Nt.setOptional($,ie,"bindMatrixInverse");let Ot=ie.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Nt.setValue($,"boneTexture",Ot.boneTexture,ce))}ie.isBatchedMesh&&(Nt.setOptional($,ie,"batchingTexture"),Nt.setValue($,"batchingTexture",ie._matricesTexture,ce),Nt.setOptional($,ie,"batchingIdTexture"),Nt.setValue($,"batchingIdTexture",ie._indirectTexture,ce),Nt.setOptional($,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Nt.setValue($,"batchingColorTexture",ie._colorsTexture,ce));let yi=ae.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Z.update(ie,ae,bn),(ri||ze.receiveShadow!==ie.receiveShadow)&&(ze.receiveShadow=ie.receiveShadow,Nt.setValue($,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(Wt.envMapIntensity.value=J.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Lv()),ri){if(Nt.setValue($,"toneMappingExposure",T.toneMappingExposure),ze.needsLights&&Zs(Wt,Zi),Fe&&ne.fog===!0&&He.refreshFogUniforms(Wt,Fe),He.refreshMaterialUniforms(Wt,ne,X,z,R.state.transmissionRenderTarget[B.id]),ze.needsLights&&ze.lightProbeGrid){let Ot=ze.lightProbeGrid;Wt.probesSH.value=Ot.texture,Wt.probesMin.value.copy(Ot.boundingBox.min),Wt.probesMax.value.copy(Ot.boundingBox.max),Wt.probesResolution.value.copy(Ot.resolution)}Rr.upload($,ct(ze),Wt,ce)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Rr.upload($,ct(ze),Wt,ce),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Nt.setValue($,"center",ie.center),Nt.setValue($,"modelViewMatrix",ie.modelViewMatrix),Nt.setValue($,"normalMatrix",ie.normalMatrix),Nt.setValue($,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Ot=ne.uniformsGroups;for(let ai=0,Js=Ot.length;ai<Js;ai++){let Eu=Ot[ai];xe.update(Eu,bn),xe.bind(Eu,bn)}}return bn}function Zs(B,J){B.ambientLightColor.needsUpdate=J,B.lightProbe.needsUpdate=J,B.sunLights.needsUpdate=J,B.sunLightShadows.needsUpdate=J,B.directionalLights.needsUpdate=J,B.directionalLightShadows.needsUpdate=J,B.pointLights.needsUpdate=J,B.pointLightShadows.needsUpdate=J,B.spotLights.needsUpdate=J,B.spotLightShadows.needsUpdate=J,B.rectAreaLights.needsUpdate=J,B.hemisphereLights.needsUpdate=J}function Ya(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(B,J,ae){let ne=te.get(B);ne.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),te.get(B.texture).__webglTexture=J,te.get(B.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,J){let ae=te.get(B);ae.__webglFramebuffer=J,ae.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(B,J=0,ae=0){U=B,P=J,D=ae;let ne=null,ie=!1,Fe=!1;if(B){let Le=te.get(B);if(Le.__useDefaultFramebuffer!==void 0){N.bindFramebuffer($.FRAMEBUFFER,Le.__webglFramebuffer),k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest,N.viewport(k),N.scissor(W),N.setScissorTest(G),F=-1;return}else if(Le.__webglFramebuffer===void 0)ce.setupRenderTarget(B);else if(Le.__hasExternalTextures)ce.rebindTextures(B,te.get(B.texture).__webglTexture,te.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let lt=B.depthTexture;if(Le.__boundDepthTexture!==lt){if(lt!==null&&te.has(lt)&&(B.width!==lt.image.width||B.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(B)}}let Xe=B.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Fe=!0);let Ge=te.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(Ge[J])?ne=Ge[J][ae]:ne=Ge[J],ie=!0):B.samples>0&&ce.useMultisampledRTT(B)===!1?ne=te.get(B).__webglMultisampledFramebuffer:Array.isArray(Ge)?ne=Ge[ae]:ne=Ge,k.copy(B.viewport),W.copy(B.scissor),G=B.scissorTest}else k.copy(se).multiplyScalar(X).floor(),W.copy(pe).multiplyScalar(X).floor(),G=be;if(ae!==0&&(ne=E),N.bindFramebuffer($.FRAMEBUFFER,ne)&&N.drawBuffers(B,ne),N.viewport(k),N.scissor(W),N.setScissorTest(G),ie){let Le=te.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+J,Le.__webglTexture,ae)}else if(Fe){let Le=J;for(let Xe=0;Xe<B.textures.length;Xe++){let Ge=te.get(B.textures[Xe]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Xe,Ge.__webglTexture,ae,Le)}}else if(B!==null&&ae!==0){let Le=te.get(B.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Le.__webglTexture,ae)}F=-1};function Vr(B){let J=te.get(B);return(J.__readFormat!==B.format||J.__readType!==B.type)&&(J.__readFormat=B.format,J.__readType=B.type,J.__formatReadable=V.textureFormatReadable(B.format),J.__typeReadable=V.textureTypeReadable(B.type)),J}this.readRenderTargetPixels=function(B,J,ae,ne,ie,Fe,Ne,Le=0){if(!(B&&B.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe){N.bindFramebuffer($.FRAMEBUFFER,Xe);try{let Ge=B.textures[Le],lt=Ge.format,pt=Ge.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);let We=Vr(Ge);if(We.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=B.width-ne&&ae>=0&&ae<=B.height-ie&&$.readPixels(J,ae,ne,ie,ye.convert(lt),ye.convert(pt),Fe)}finally{let Ge=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(B,J,ae,ne,ie,Fe,Ne,Le=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=te.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe)if(J>=0&&J<=B.width-ne&&ae>=0&&ae<=B.height-ie){N.bindFramebuffer($.FRAMEBUFFER,Xe);let Ge=B.textures[Le],lt=Ge.format,pt=Ge.type;B.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Le);let We=Vr(Ge);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.bufferData($.PIXEL_PACK_BUFFER,Fe.byteLength,$.STREAM_READ),$.readPixels(J,ae,ne,ie,ye.convert(lt),ye.convert(pt),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Vt=U!==null?te.get(U).__webglFramebuffer:null;N.bindFramebuffer($.FRAMEBUFFER,Vt);let It=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Tf($,It,4),$.bindBuffer($.PIXEL_PACK_BUFFER,wt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Fe),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(wt),$.deleteSync(It),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,J=null,ae=0){let ne=Math.pow(2,-ae),ie=Math.floor(B.image.width*ne),Fe=Math.floor(B.image.height*ne),Ne=J!==null?J.x:0,Le=J!==null?J.y:0;ce.setTexture2D(B,0),$.copyTexSubImage2D($.TEXTURE_2D,ae,0,0,Ne,Le,ie,Fe),N.unbindTexture()},this.copyTextureToTexture=function(B,J,ae=null,ne=null,ie=0,Fe=0){let Ne,Le,Xe,Ge,lt,pt,We,wt,Vt,It=B.isCompressedTexture?B.mipmaps[Fe]:B.image;if(ae!==null)Ne=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,Xe=ae.isBox3?ae.max.z-ae.min.z:1,Ge=ae.min.x,lt=ae.min.y,pt=ae.isBox3?ae.min.z:0;else{let Wt=Math.pow(2,-ie);Ne=Math.floor(It.width*Wt),Le=Math.floor(It.height*Wt),B.isDataArrayTexture?Xe=It.depth:B.isData3DTexture?Xe=Math.floor(It.depth*Wt):Xe=1,Ge=0,lt=0,pt=0}ne!==null?(We=ne.x,wt=ne.y,Vt=ne.z):(We=0,wt=0,Vt=0);let Ft=ye.convert(J.format),Qt=ye.convert(J.type),ze;J.isData3DTexture?(ce.setTexture3D(J,0),ze=$.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(ce.setTexture2DArray(J,0),ze=$.TEXTURE_2D_ARRAY):(ce.setTexture2D(J,0),ze=$.TEXTURE_2D),N.activeTexture($.TEXTURE0),N.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment);let tt=N.getParameter($.UNPACK_ROW_LENGTH),Ke=N.getParameter($.UNPACK_IMAGE_HEIGHT),bn=N.getParameter($.UNPACK_SKIP_PIXELS),wn=N.getParameter($.UNPACK_SKIP_ROWS),ri=N.getParameter($.UNPACK_SKIP_IMAGES);N.pixelStorei($.UNPACK_ROW_LENGTH,It.width),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei($.UNPACK_SKIP_PIXELS,Ge),N.pixelStorei($.UNPACK_SKIP_ROWS,lt),N.pixelStorei($.UNPACK_SKIP_IMAGES,pt);let Zi=B.isDataArrayTexture||B.isData3DTexture,Nt=J.isDataArrayTexture||J.isData3DTexture;if(B.isDepthTexture){let Wt=te.get(B),yi=te.get(J),Ot=te.get(Wt.__renderTarget),ai=te.get(yi.__renderTarget);N.bindFramebuffer($.READ_FRAMEBUFFER,Ot.__webglFramebuffer),N.bindFramebuffer($.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let Js=0;Js<Xe;Js++)Zi&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(B).__webglTexture,ie,pt+Js),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,te.get(J).__webglTexture,Fe,Vt+Js)),$.blitFramebuffer(Ge,lt,Ne,Le,We,wt,Ne,Le,$.DEPTH_BUFFER_BIT,$.NEAREST);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(ie!==0||B.isRenderTargetTexture||te.has(B)){let Wt=te.get(B),yi=te.get(J);N.bindFramebuffer($.READ_FRAMEBUFFER,m),N.bindFramebuffer($.DRAW_FRAMEBUFFER,g);for(let Ot=0;Ot<Xe;Ot++)Zi?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Wt.__webglTexture,ie,pt+Ot):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Wt.__webglTexture,ie),Nt?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,yi.__webglTexture,Fe,Vt+Ot):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,yi.__webglTexture,Fe),ie!==0?$.blitFramebuffer(Ge,lt,Ne,Le,We,wt,Ne,Le,$.COLOR_BUFFER_BIT,$.NEAREST):Nt?$.copyTexSubImage3D(ze,Fe,We,wt,Vt+Ot,Ge,lt,Ne,Le):$.copyTexSubImage2D(ze,Fe,We,wt,Ge,lt,Ne,Le);N.bindFramebuffer($.READ_FRAMEBUFFER,null),N.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Nt?B.isDataTexture||B.isData3DTexture?$.texSubImage3D(ze,Fe,We,wt,Vt,Ne,Le,Xe,Ft,Qt,It.data):J.isCompressedArrayTexture?$.compressedTexSubImage3D(ze,Fe,We,wt,Vt,Ne,Le,Xe,Ft,It.data):$.texSubImage3D(ze,Fe,We,wt,Vt,Ne,Le,Xe,Ft,Qt,It):B.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Fe,We,wt,Ne,Le,Ft,Qt,It.data):B.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Fe,We,wt,It.width,It.height,Ft,It.data):$.texSubImage2D($.TEXTURE_2D,Fe,We,wt,Ne,Le,Ft,Qt,It);N.pixelStorei($.UNPACK_ROW_LENGTH,tt),N.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ke),N.pixelStorei($.UNPACK_SKIP_PIXELS,bn),N.pixelStorei($.UNPACK_SKIP_ROWS,wn),N.pixelStorei($.UNPACK_SKIP_IMAGES,ri),Fe===0&&J.generateMipmaps&&$.generateMipmap(ze),N.unbindTexture()},this.initRenderTarget=function(B){te.get(B).__webglFramebuffer===void 0&&ce.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?ce.setTextureCube(B,0):B.isData3DTexture?ce.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?ce.setTexture2DArray(B,0):ce.setTexture2D(B,0),N.unbindTexture()},this.resetState=function(){P=0,D=0,U=null,N.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Pr=`vec4 cubic(sampler2D T, vec2 uv, int l){ vec2 z=vec2(textureSize(T,l)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; float L=float(l);
  return (textureLod(T,h,L)*s.x+textureLod(T,vec2(k.x,h.y),L)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),L)*s.x+textureLod(T,k,L)*t.x)*t.y; }`;var ad=21;function Uh(n,e){let t=0,i=0,s=0,r=0,a=0,o=0;return c=>{if(c>1)return;if(o>0){o-=c;return}if(i+=c,++s<6||i<.7)return;let l=i/s*1e3;if(i=s=0,l<ad){r=0;return}++r<2||(t<n-1?(t||(a=l),e(++t),o=.25,r=1):t&&l>a*.92&&(ad=a*1.2,e(t=0),o=.25,r=0))}}var od=[1,.8,.62,.5];function kh(n,{reduced:e=!1,dense:t=!1},i){let s=new hs({canvas:n,antialias:!t,alpha:!0,powerPreference:"high-performance"});s.setClearColor(0,0);let r={W:0,H:0,area:{x:0,y:0,w:1,h:1},aim:{x:0,y:0,w:1,h:1},mx:0,my:0,sx:0,sy:0,scroll:0,near:!1,down:!1,which:0,clock:0,scale:1,boost:1,reduced:e,small:matchMedia("(pointer: coarse)").matches},a=!1,o=!1,c=!1,l=0,f=3,d=-9;r.fit=h=>{r.boost=h,r.scale=1,M()},r.sure=!1;let u=i(s,r),p=Uh(od.length,h=>{r.scale=od[h],M()});function M(){if(r.W=n.clientWidth,r.H=n.clientHeight,!r.W||!r.H)return;let h=devicePixelRatio||1;s.setPixelRatio((t?h<1.5?1.5:Math.min(h,2)*.8:Math.min(h,2))*r.scale*r.boost),s.setSize(r.W,r.H,!1),u.resize(s.getPixelRatio()),f=3}function I(h){if(c)return;requestAnimationFrame(I);let b=(h-l)/1e3||.016;if(l=h,!a||!o||document.hidden||!r.W||e&&f<=0)return;f--;let C=Math.min(b,.09);e||(r.clock+=C);let w=1-Math.exp(-(t?4.2:3)*C),A=1-Math.exp(-3.2*C);for(let R in r.area)r.area[R]+=(r.aim[R]-r.area[R])*(e?1:w);r.sx+=(r.mx-r.sx)*A,r.sy+=(r.my-r.sy)*A,u.render(C,r.near&&!r.down&&r.clock-d<2.6),!e&&!r.sure&&!r.hold&&p(b)}let y=new ResizeObserver(M);return y.observe(n),{start(){M(),Object.assign(r.area,r.aim),u.show(r.which,!0),a=!0,requestAnimationFrame(I)},show(h){h!==r.which&&(r.which=h,u.show(h,e),f=3)},visible(h){o=h,h&&(f=Math.max(f,2))},frame(h,b,C,w,A){Object.assign(r.aim,{x:h,y:b,w:C,h:w}),(A||!a)&&Object.assign(r.area,r.aim),u.frame?.(),f=Math.max(f,2)},mouse(h,b,C){r.mx=h,r.my=b,r.near=C,d=r.clock},away(){r.near=!1},drop(h){e||(r.down=h)},spin(h){e||u.spin?.(h)},sink(){u.sink?.()},drain(h){u.drain?.(h),f=Math.max(f,2)},dispose(){c=!0,y.disconnect(),u.dispose(),s.dispose(),s.forceContextLoss()},calm(...h){u.calm?.(...h),f=Math.max(f,2)},name(h){u.name?.(h),f=Math.max(f,2)},scroll(h){r.scroll=h},get which(){return r.which},get view(){return u},get state(){return{dropped:r.down,scale:r.scale,size:[r.W,r.H],...u.state?.()}}}}var Bh=3.7,ld=.235,wa={liquid:[0,0],mercury:[0,1],night:[1,0]},Dv={from:[0,.62,4.5],tilt:0,zoom:2.1,wide:1.5,edge:0,poles:[],rings:[],bias:-1.12,size:.235,tall:.4,hill:.12,splay:0,spire:0,drops:0,fall:0,print:0,mirror:1,mist:[5.2,3.4],sharp:4.4},Oh=[{from:[0,.74,4.5],tilt:.02,zoom:2.15,wide:1.9,poles:[[0,-.15,1.75,1]],tall:.8,hill:.3,splay:.16,mirror:0,sharp:4.1},{from:[0,1.75,4.4],tilt:.25,zoom:2.15,wide:2.3,edge:.1,rings:[[-1.1,.05,.81,1],[.5,-.26,.54,-1],[1.65,.08,.38,1]],size:.34,tall:.62,hill:.04,mirror:0,mist:[5.2,2.4],sharp:4.6},{from:[0,.6,4.6],wide:.9,spire:1,sharp:4.6},{from:[0,.7,4.6],drops:1,sharp:4.5},{from:[0,.95,4.5],tilt:.06,wide:.9,fall:1,sharp:4.4},{from:[0,3.2,3.5],tilt:.62,zoom:1.95,wide:1.35,edge:.18,bias:-.05,size:.15,tall:.085,hill:.1,print:1,mirror:0,mist:[5.5,.78],sharp:4.65}].map(n=>({...Dv,...n})),Fv="out vec2 uv0; void main(){ uv0=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",Us="precision highp float; precision highp int; in vec2 uv0;",zl=`
  const float HALF=${Bh.toFixed(3)};
  float rnd(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  vec4 cubic(sampler2D T, vec2 uv){ vec2 z=vec2(textureSize(T,0)), p=uv*z-.5, f=fract(p), g=1.-f; p-=f; vec2 a=g*g*g/6., b=(4.-6.*f*f+3.*f*f*f)/6., d=f*f*f/6., c=1.-a-b-d, s=a+b, t=c+d, h=(p-.5+b/s)/z, k=(p+1.5+d/t)/z; return (textureLod(T,h,0.)*s.x+textureLod(T,vec2(k.x,h.y),0.)*t.x)*s.y+(textureLod(T,vec2(h.x,k.y),0.)*s.x+textureLod(T,k,0.)*t.x)*t.y; }`,Nv=`${Us} out vec4 o; uniform sampler2D S; uniform vec2 dir; uniform float s1,s2; uniform bool one;
  void main(){ vec2 px=dir/vec2(textureSize(S,0)), acc=vec2(0.), w=vec2(0.); for(int i=-TAPS;i<=TAPS;i++){ float x=float(i); vec2 g=exp(-x*x*.5/vec2(s1*s1,s2*s2)); vec4 t=textureLod(S,uv0+px*x,0.); acc+=g*(one?t.xx:t.xy); w+=g; } o=vec4(acc/w,0.,1.); }`,Uv=`${Us} out vec4 o; uniform sampler2D S,B; uniform vec4 poles[2], rings[3], mag; uniform vec2 teeth[3]; uniform float dt,t,bias,press,print,size; uniform vec2 finger; uniform bool fresh;
  ${zl}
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
    o=vec4(mix(s.x,u,1.-exp(-dt*14.)),s.y+(m-s.y)*(1.-exp(-dt*(m>s.y?3.4:5.2))),0.,1.); }`,kv=`${Us} out vec4 o; uniform sampler2D V; uniform vec4 hits[3]; uniform float dt;
  ${zl}
  void main(){ vec2 e=1./vec2(textureSize(V,0)), p=(uv0*2.-1.)*HALF; vec4 s=textureLod(V,uv0,0.); float n=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++) n+=textureLod(V,uv0+e*vec2(i,j),0.).x*(i==0&&j==0?0.:(i==0||j==0?.2:.05)); float dx=2.*HALF*e.x, v=s.y+dt*(1.25*1.25/(dx*dx)*3.*(n-s.x)-s.x*.6); v*=exp(-dt*.85); float h=s.x+v*dt; for(int i=0;i<3;i++){ vec2 d=(p-hits[i].xy)/hits[i].z; h+=hits[i].w*(1.-dot(d,d))*exp(-dot(d,d)); } h*=smoothstep(1.,.9,max(abs(uv0.x*2.-1.),abs(uv0.y*2.-1.))); o=vec4(clamp(h,-.16,.16),v,0.,1.); }`,Ov=`${Us} out vec4 o; uniform sampler2D S,B; uniform float tall,hill;
  ${zl}
  void main(){ float a=cubic(S,uv0).y, c=clamp((cubic(B,uv0).x+.90)/1.80,0.,1.), cone=pow(1.-sqrt(max(0.,1.-c)),1.5), base=hill*a*a*(3.-2.*min(a,1.)); float most=tall*smoothstep(.10,.95,a)*(.30+.70*a); o=vec4(base+most*cone,base,a,base+most); }`,Bv=`${Us} out vec4 o; uniform sampler2D H,V,W; uniform vec3 eye,cx,cy,cz; uniform vec2 mid,res,mist,point; uniform vec4 mag,drops[8]; uniform float foc,t,gentle,lid,wordy,night,metal,splay,spire,girth,many,wall,floorY;
  ${zl}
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
    float bend=length(normal(p+side*reach,px*1.2)-n)/reach*px; vec3 col=min(shade(p,rd,g,n,clamp(bend*2.2,0.,.6),clamp(sqrt(bend*1.3),.02,.60)),vec3(14.)); float al=exp(-pow(max(0.,g-mist.x)/mist.y,2.)*1.4); o=vec4(col.r*al,g,col.b*al,al); }`,zv=`${Us} out vec4 o; uniform sampler2D C; uniform vec2 res; uniform float sharp,open,night,grain,foot,metal;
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
    vec4 glow=(pic(uv0,3.)+pic(uv0,4.)+pic(uv0,5.)+pic(uv0,6.))*.25; acc.rgb+=max(glow.rgb-vec3(.25)*glow.a,0.)*mix(.02,.09,night); vec3 col=acc.rgb/max(acc.a,.001); col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14); col=pow(clamp(col,0.,1.),vec3(1./2.2)); col*=mix(.36,1.,smoothstep(foot,foot+res.y*mix(.13,.26,metal),gl_FragCoord.y)); col+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+grain,vec2(.06711056,.00583715))))-.5)*mix(2.,3.,night)/255.; o=vec4(clamp(col,0.,1.)*acc.a,acc.a); }`,Hv=`${Us} out vec4 o; uniform sampler2D F; uniform vec2 px; void main(){ vec2 h=px*.62; o=(texture(F,uv0+vec2(h.x,h.y*.4))+texture(F,uv0+vec2(-h.x*.4,h.y))+texture(F,uv0+vec2(-h.x,-h.y*.4))+texture(F,uv0+vec2(h.x*.4,-h.y)))*.25; }`,cd=(n,{reduced:e,look:t="liquid",start:i=0})=>kh(n,{reduced:e,dense:!0},(s,r)=>{let a=r.small,o=a?384:640,c=a?96:160,l=(me=0,Ve=0,Ze=0)=>new ee(me,Ve,Ze),f=(me=0,Ve=0)=>new je(me,Ve),d=me=>Array.from({length:me},()=>new bt),u=s.extensions.has("OES_texture_float_linear")&&s.extensions.has("EXT_color_buffer_float"),p=u?Dn:Et,M=me=>new Rt(me,me,{type:p,minFilter:Mt,magFilter:Mt,depthBuffer:!1}),I=M(o),y=M(o),h=M(c),b=M(c),C=M(o),w=M(o),A=M(a?896:1792),R=new Rt(4,4,{type:Et,minFilter:Mt,magFilter:Mt,depthBuffer:!1}),L=new Rt(4,4,{minFilter:Mt,magFilter:Mt,depthBuffer:!1});R.texture.generateMipmaps=!0,R.texture.minFilter=pn;let _=new Ti,x=new qt,T=new mt(new Xt(2,2));T.frustumCulled=!1,x.add(T);let S=ld/6.54*o/(2*Bh),v=S*1.9,E=(me,Ve,Ze={})=>new St({glslVersion:ya,vertexShader:Fv,fragmentShader:me,uniforms:Ve,defines:Ze,depthTest:!1,depthWrite:!1,blending:zt}),m=me=>Object.fromEntries(Object.entries(me).map(([Ve,Ze])=>[Ve,{value:Ze}])),g=document.createElement("canvas"),P=new xr(g);g.width=g.height=4,P.generateMipmaps=!0,P.minFilter=pn,P.colorSpace=jn;let D=m({S:null,dir:f(1,0),s1:S,s2:v,one:!0}),U=m({S:null,B:null,poles:d(2),rings:d(3),teeth:Array.from({length:3},()=>f()),mag:new bt(9,9,0,0),dt:1/60,t:0,bias:-1.1,press:0,print:0,size:ld,finger:f(),fresh:!0}),F=m({V:null,hits:d(3),dt:1/120}),O=m({S:null,B:null,tall:0,hill:0}),k=m({H:A.texture,V:null,W:P,eye:l(),cx:l(),cy:l(),cz:l(),mid:f(),res:f(4,4),mist:f(5,3),point:f(),mag:l(9,9,0),drops:d(8),foc:1,t:0,gentle:.24,lid:1.6,wordy:0,night:0,metal:0,splay:0,spire:0,girth:1,floorY:0,many:0,wall:-3.4}),W=m({C:R.texture,res:f(4,4),sharp:4,open:.055,night:0,grain:0,foot:0,metal:0}),G=m({F:L.texture,px:f(1,1)});k.mag.value=new bt(9,9,0,0);let H={blur:E(Nv,D,{TAPS:Math.ceil(v*2.6*1.45)}),grow:E(Uv,U),waves:E(kv,F),raise:E(Ov,O),scene:E(Bv,k,{STEPS:a?160:240,FULL:"false",FINE:a?".0003":".0002",BOUNCE:a?24:40}),lens:E(zv,W,{BLUR:a?14:36}),clean:E(Hv,G)},q=(me,Ve)=>{T.material=me,s.setRenderTarget(Ve),s.render(x,_)},Q=!1,z=!1,X=!1,K=0,oe=i,se=i,pe=-1,be=new Uint8Array(4);(async()=>{await Promise.resolve();let me=[];for(let Ve of Object.keys(H).reverse()){let Ze=new mt(T.geometry,H[Ve]),ut=new qt;Ze.frustumCulled=!1,ut.add(Ze),s.setRenderTarget(Ve==="scene"?R:Ve==="lens"?L:Ve==="clean"?null:I),me.push(s.compileAsync(ut,_))}s.setRenderTarget(null),await Promise.all(me),Q=!z})();let ve=uh.clamp,Y=(me,Ve,Ze)=>me+(Ve-me)*Ze,de=(me,Ve,Ze)=>{let ut=ve((Ze-me)/(Ve-me),0,1);return ut*ut*(3-2*ut)},ge=["tilt","zoom","wide","edge","bias","size","tall","hill","splay","spire","drops","fall","print","mirror","sharp"],Me=me=>({...Object.fromEntries(ge.map(Ve=>[Ve,me[Ve]])),x:me.from[0],y:me.from[1],z:me.from[2],m0:me.mist[0],m1:me.mist[1]}),Ie=Oh.map(Me),re={...Ie[i]},Qe={...re},Oe=9,$=1.7,Ye=me=>me<.5?8*me*me*me*me:1-Math.pow(-2*me+2,4)/2,Pe={n:wa[t][0],m:wa[t][1],tn:wa[t][0],tm:wa[t][1]},V=0,N=1,j=0,te=0,ce=0,_e=0,Te=0,he=!1,fe=!0,Ee=400,He=0,Ae=0,we=0,Be=0,De=f(9,9),Je=f(9,9),Z=f(),Se=[],le=(me,Ve,Ze,ut)=>{Se.length<6&&Se.push([me,Ve,Ze,ut])};function ye(me){D.one.value=!0,D.S.value=I.texture,D.dir.value.set(1,0),q(H.blur,C),D.one.value=!1,D.S.value=C.texture,D.dir.value.set(0,1),q(H.blur,w),U.S.value=I.texture,U.B.value=w.texture,U.dt.value=me,U.t.value+=me,q(H.grow,y),[I,y]=[y,I],U.fresh.value=!1}let Re=(me,Ve)=>Math.round(2*Math.PI*me/Ve);function xe(me){let Ve=U.t.value*.2*2*Math.PI/me.size,Ze=0;me.rings.forEach((ut,_n)=>{let an=Re(ut[2],me.size),Jt=me.rings[_n-1];if(Jt){let kn=Math.atan2(ut[1]-Jt[1],ut[0]-Jt[0]);Ze=Math.PI-(Re(Jt[2],me.size)*kn+Ze)-an*(kn+Math.PI)}U.teeth.value[_n].set(an,Ze-Math.sign(ut[3])*Ve)})}function $e(me){xe(me),U.poles.value.forEach((Ve,Ze)=>{let ut=me.poles[Ze];ut?Ve.set(ut[0],ut[1],ut[2],ut[3]):Ve.w=0}),U.rings.value.forEach((Ve,Ze)=>{let ut=me.rings[Ze];ut?Ve.set(ut[0],ut[1],ut[2],ut[3]):Ve.w=0})}function qe(){D.s1.value=re.size/6.54*o/(2*Bh),D.s2.value=D.s1.value*1.9,U.size.value=re.size,U.print.value=re.print,U.bias.value=re.bias}function Ct(me){$e(Oh[oe]),qe(),U.press.value=me,U.fresh.value=!0;for(let Ve=0;Ve<320;Ve++)ye(1/40)}return{show(me,Ve){me===oe&&!Ve||(oe=me,Object.assign(Qe,re),Oe=0,(Ve||r.reduced)&&(Object.assign(re,Ie[me]),Oe=9,r.reduced&&(He=0)))},tone(me,Ve){[Pe.tn,Pe.tm]=wa[me],(Ve||r.reduced)&&(Pe.n=Pe.tn,Pe.m=Pe.tm)},words(me){if(_e=0,!me)return;(()=>{let Ze=r.W,ut=r.H,_n=Math.min(1,1400/Ze),an=g.getContext("2d");g.width=Math.round(Ze*_n),g.height=Math.round(ut*_n),an.scale(_n,_n),an.fillStyle="#fff";let Jt=getComputedStyle(me),kn=n.getBoundingClientRect();an.font=`${Jt.fontWeight} ${Jt.fontSize} ${Jt.fontFamily}`,an.letterSpacing=Jt.letterSpacing,an.textBaseline="alphabetic";let mn=document.createRange(),Mn=document.createTreeWalker(me,NodeFilter.SHOW_TEXT),Ce;for(;Ce=Mn.nextNode();){let ke="",et=null,rt=0,at=0,dt=()=>{if(!ke.trim())return;let xt=an.measureText(ke),ct=at-et;an.fillText(ke,rt-kn.left,et-kn.top+(ct+xt.fontBoundingBoxAscent-xt.fontBoundingBoxDescent)/2)};for(let xt=0;xt<Ce.length;xt++){mn.setStart(Ce,xt),mn.setEnd(Ce,xt+1);let ct=mn.getClientRects()[0];ct&&((et===null||Math.abs(ct.top-et)>4)&&(dt(),ke="",et=ct.top,rt=ct.left,at=ct.bottom),ke+=Ce.data[xt])}dt()}P.dispose(),P.needsUpdate=!0,_e=1})()},room(me){Ee=me},hush(){_e=0},spin(me){we+=me},drain(me){te=me},splash:le,resize(me){let Ve=Math.round(r.W*me),Ze=Math.round(r.H*me);R.setSize(Ve,Ze),L.setSize(Ve,Ze),G.px.value.set(1/Ve,1/Ze),k.res.value.set(Ve,Ze),W.res.value.set(Ve,Ze)},render(me,Ve){if(r.hold=!Q||pe<0||r.clock-pe<1.6||Oe<1,!Q)return;let Ze=r.clock,ut=tt=>r.reduced?1:1-Math.exp(-tt*me),_n=pe<0;_n&&(Ct(0),N=0,pe=Ze),Oe+=me/$;let an=Oe>=1?1:Ye(Oe),Jt=Ie[oe];for(let tt in re)re[tt]=Y(Qe[tt],Jt[tt],an);Oe<1&&(re.y+=Math.sin(Math.PI*an)*.35),Pe.n+=(Pe.tn-Pe.n)*ut(3.2),Pe.m+=(Pe.tm-Pe.m)*ut(3.2),k.night.value=W.night.value=Pe.n,k.metal.value=W.metal.value=Pe.m,ce+=(_e-ce)*ut(_e?3:9),k.wordy.value=ce*re.mirror;let kn=!_n&&(r.down||Ze-pe<.42&&!r.reduced);N+=((kn?1:0)-N)*ut(kn?12:6),j+=(te-j)*ut(8);let{W:mn,H:Mn,area:Ce}=r,ke=s.getPixelRatio(),et=Math.hypot(re.z,re.y*.4),rt=Math.min(Ce.h*re.zoom,mn/2*et/re.wide,mn<Mn*1.15?Ee/.52/Math.max(.01,re.print):1e5)*(1+.05*j),at=r.reduced?0:1,dt=re.x+r.sx*.42+at*.1*Math.sin(Ze*.13),xt=re.y-r.sy*.1+at*.03*Math.sin(Ze*.21)+j*.55,ct=re.tilt+j*.1,jt=k.eye.value.set(dt,Math.max(.2,xt),re.z),Kt=k.cz.value.set(-dt/re.z*.9,-Math.tan(ct),-1).normalize(),on=k.cx.value.set(-Kt.z,0,Kt.x).normalize();k.cy.value.crossVectors(on,Kt);let Zs=Ce.x+Ce.w/2,Ya=Math.tan(ct),Vr=xt*re.edge,B=Ce.y-rt*(Vr-Ya)/(1+Vr*Ya);k.mid.value.set(Zs*ke,(Mn-B)*ke),k.foc.value=rt*ke,k.mist.value.set(re.m0,re.m1),k.splay.value=re.splay,k.spire.value=re.spire*(1-.92*N)*(mn<Mn*1.15?.35:1),k.girth.value=mn<Mn*1.15?.56:1,k.floorY.value=(Mn-Ce.y-Ee)*ke,W.foot.value=(Mn-Ce.y-Ee-6)*ke,k.many.value=Math.max(re.drops,re.fall),k.lid.value=Math.max(.1,re.tall+re.hill+.06,re.spire*1.62,re.drops*1.95,re.fall*2),k.gentle.value=ve(.24*3.4/Math.max(.1,re.tall/re.size),.24,.6)*(a?1.1:1),W.sharp.value=re.sharp;let J=((r.mx*.5+.5)*mn-Zs)/rt,ae=-((r.my*.5+.5)*Mn-B)/rt,ne=l().copy(Kt).addScaledVector(on,J).addScaledVector(k.cy.value,ae),ie=ne.y<-.02?(jt.y-.12)/-ne.y:9,Fe=Math.min(ie,6.2/Math.max(.2,-ne.z));if(Z.set(jt.x+ne.x*Fe,ve(jt.z+ne.z*Fe,-2.2,1.35)),Ve&&(De.x>8&&De.copy(Z),De.lerp(Z,ut(9))),V+=((Ve?1:0)-V)*ut(Ve?5:1.6),De.x<8){let tt=Math.min(1.5,Math.hypot(De.x-Je.x,De.y-Je.y)/Math.max(me,.008));Ve&&tt>.15&&!r.reduced&&le(De.x,De.y,.16,-.0035*tt*Math.min(1,me*60))}Je.copy(De),U.mag.value.set(De.x,De.y,0,V*(oe===0?.55:.95)),k.mag.value.set(De.x,De.y,V*.45,0),U.press.value=N,$e(Oh[oe]),oe===0&&U.poles.value[0].set(.16*Math.sin(Ze*.23)*at,-.15+.1*Math.sin(Ze*.31)*at,1.75,1),qe(),O.tall.value=re.tall,O.hill.value=re.hill;let Ne=mn<Mn*1.15,Le=(tt,Ke=0)=>(Ne?Ke:tt)*mn/2/rt*et;k.point.value.set(Le(.6,.46),-.1),U.finger.value.set(Le(.4),Ne?.1:-.12);let Xe=Math.floor(Ze/6);Xe!==Te&&(Te=Xe,re.spire>.5&&!r.reduced&&le(k.point.value.x,k.point.value.y,.3,.024));let Ge=Ze%4.4,lt=Ge<.86,pt=1.9-2.45*Ge*Ge,We=ve((Ge-.98)/1.35,0,1),wt=(Ne?.55:.92)*Math.sin(Math.PI*Math.pow(We,.8)),Vt=ve((Ge-1.35)/1.25,0,1),It=Le(.4,.42);if(!lt&&!he&&(he=!0,re.fall>.5&&!r.reduced&&le(It,.1,.17,-.12)),lt&&(he=fe=!1),!fe&&Ge>2.55&&(fe=!0,re.fall>.5&&!r.reduced&&le(It,.1,.12,-.05)),k.drops.value.forEach((tt,Ke)=>{if(re.fall>re.drops){if(Ke&&!r.reduced){let Ot=Ne?.72:1;if(Ke===7)return tt.set(It,Vt>0&&Vt<1?wt*.2+(Ne?.62:1.05)*Math.sin(Math.PI*(.38+.62*Vt)):-3,.1,.075*Ot*re.fall*de(0,.1,Vt));let ai=(Ke-1)/5;return tt.set(It,We>0&&We<1?wt*ai:-3,.1,Y(.15,.06,Math.pow(ai,.7))*Ot*re.fall*de(0,.25,wt))}let yi=Ke?.001:(Ne?.1:.145)*ve(Ge<.86?1:0,0,1)*re.fall;return tt.set(It,Ke?-3:r.reduced?.75:lt?pt:-3,.1,r.reduced&&!Ke?.145:yi)}let bn=Ze*.2+Ke*2.39996+.4*Math.sin(Ze*.4+Ke),wn=Ke?.46+.14*Ke:.05,ri=.78+.5*Math.sin(Ze*(.34+.03*Ke)+Ke*2.1)+(Ke?.14:.1),Zi=Ne?.55:1.35,Nt=[.4,.25,.18,.22,.14,.17,.11,.13][Ke]*(Ne?.72:1);tt.set(Le(.34,.3)+Math.cos(bn)*wn*Zi,Y(-.7,Ne?ri*.62+.04:ri,re.drops),Math.sin(bn)*wn*.75-.1,Nt*(1-.25*N));let Wt=tt.y-tt.w;re.drops>.8&&Wt<.02&&Wt>-.1&&Math.random()<me*5&&!r.reduced&&le(tt.x,tt.z,.12,-.01),V>.01&&(tt.x+=(De.x-tt.x)*V*.22,tt.z+=(De.y-tt.z)*V*.16)}),we*=Math.exp(-2*me),Ae+=we*me,Be=Math.min(Be+me*(Oe<1.4?1.7:1),.07),r.reduced)for(let tt=0;tt<200;tt++)ye(1/40);else{let tt=0;for(;Be>=1/60&&tt++<3;)ye(1/60),Be-=1/60}for(let tt=0;tt<2;tt++)F.hits.value.forEach((Ke,bn)=>{let wn=tt?0:Se.shift();wn?Ke.set(...wn):Ke.set(9,9,1,0)}),F.V.value=h.texture,F.dt.value=Math.min(me,.02)/2,q(H.waves,b),[h,b]=[b,h];D.one.value=!0,D.S.value=I.texture,D.dir.value.set(1,0),q(H.blur,C),D.one.value=!1,D.S.value=C.texture,D.dir.value.set(0,1),q(H.blur,w),O.S.value=I.texture,O.B.value=w.texture,q(H.raise,A),k.V.value=h.texture,k.t.value=r.reduced?3:Ze,W.grain.value=r.reduced?0:(Ze*60|0)%64;let Ft=()=>{q(H.scene,R),q(H.lens,L),q(H.clean,null)};if(Ft(),!_n)return;let Qt=s.getContext(),ze=()=>Qt.readPixels(0,0,1,1,Qt.RGBA,Qt.UNSIGNED_BYTE,be);ze(),K=1e3;for(let tt=0;tt<2;tt++){let Ke=performance.now();Ft(),ze(),K=Math.min(K,performance.now()-Ke)}r.sure=K>.2&&K<(a?3:6),K>.2&&K<7?r.fit(a?K<3.5?1.25:1:1.33):K>11&&r.fit(ve(Math.sqrt(10/K),.4,1)),r.reduced||(Ct(1),N=1),X=!0},state:()=>({shot:oe,beat:+(r.clock%4.4).toFixed(2),go:+Math.min(1,Oe).toFixed(2),ready:X,cost:+K.toFixed(1),power:+V.toFixed(2),calm:+N.toFixed(2),night:+Pe.n.toFixed(2),metal:+Pe.m.toFixed(2),words:+ce.toFixed(2)}),dispose(){z=!0;for(let me of[I,y,C,w,A,h,b,R,L,P,T.geometry,...Object.values(H)])me.dispose()}}});var Hl={constant:"constant-machines",pointone:"pointone",lab:"lab",essays:"essays",about:"about"},pi=Object.keys(Hl),zh=typeof document>"u"?"/":new URL("..",import.meta.url).pathname,nn=n=>zh+(n?Hl[n]?Hl[n]+"/":n.startsWith("lab-")?`lab/${n.slice(4)}/`:`essays/${n}/`:"");function Hh(n){if(!n.startsWith(zh))return null;let[e,t,i]=n.slice(zh.length).replace(/index\.html$/,"").split("/").filter(Boolean);if(!e)return"";let s=pi.find(r=>Hl[r]===e);return!s||i?null:t?s==="lab"?"lab-"+t:s==="essays"?t:null:s}var ud="krishsharma2308@gmail.com",hd=(n,e)=>`<a href="${nn(n)}">${e}</a>`,us=[{id:"",name:"Krish Sharma",em:5.18,em2:2.99,text:`Engineer in New York. I work on AI for invoices, orders and billable hours, at ${hd("constant","Constant Machines")} and ${hd("pointone","PointOne")}.`,acts:[]},{id:"constant",name:"Constant Machines",em:7.9,em2:4.12,text:"AI that checks invoices, chases missing documents and keeps orders moving.",acts:[["See it work",nn("constant")]]},{id:"pointone",name:"PointOne",em:4.12,text:"Where I\u2019m an engineer. It writes up a lawyer\u2019s day as time entries.",acts:[["See it work",nn("pointone")]]},{id:"lab",name:"Lab",em:1.67,text:"Games, small AI models and simulations. All of them run in the page.",acts:[["Open the Lab",nn("lab")]]},{id:"essays",name:"Essays",em:3.13,text:"Three short essays on progress, luck and proof.",acts:[["Read them",nn("essays")]]},{id:"about",name:"About",em:2.71,text:"Before this, Morgan Stanley and machine learning research at Georgia Tech.",acts:[["More",nn("about")],["Email me",`mailto:${ud}`]]}],ks="https://constantmachines.com",fd="https://pointone.com",dd=fd+"/blog/join-startup-vs-start-company",Vh={constant:{text:"AI that works the way you do. We build and run tools that check invoices, chase missing documents and keep orders moving, inside the systems a business already uses.",link:["constantmachines.com",ks+"/"],first:["Six paid orders. Six jobs in the queue. Two orders are missing.","Check your own",ks+"/order-check"],second:["We had two AI models do the billing for 40 made-up customers.","Read the test",ks+"/billing-test"],more:[["The shift that missed Friday\u2019s invoice","Staffing. Eight hours approved twelve minutes late.",ks+"/staffing"],["Two shops, one booking number","Auto repair. An AI receptionist and a brake inspection.",ks+"/bookings"],["What happens when a buyer clicks Send twice?","A test of our own quote form.",ks+"/form-retries"],["How much time did the AI actually save?","Counting the checking and the corrections too.",ks+"/cost-of-review"]]},pointone:{text:"I\u2019ve been an engineer here since January 2026. PointOne captures a lawyer\u2019s work as it happens, writes it up as time entries, and checks each one against the client\u2019s billing rules before it reaches a bill.",link:["pointone.com",fd+"/"],first:["A lawyer\u2019s day comes in pieces. The bill needs it in tenths of an hour.","A made-up day."],second:["This client won\u2019t pay for three tasks billed as one.","A made-up entry."],figures:[["270+","firms use PointOne"],["9\u201315%","more billable hours captured"],["30 min","saved per person, every day"]],source:"PointOne\u2019s own figures, December 2026",quote:"I felt that if this exact same group of people were building in nearly any other space, they would still be one of the highest-performing teams.",from:["Why I joined PointOne",dd]}},Gh={lead:"I\u2019m an engineer at PointOne in New York, and I work on Constant Machines.",text:[`I joined PointOne in January 2026 instead of starting another company. I\u2019d cofounded a few by then. Some failed and one was acquired. What decided it was the team, and <a href="${dd}">PointOne wrote about why</a>.`,"At Constant Machines we look at the same kind of problem in other businesses: an order that never reached the queue, a shift that missed the invoice, one booking number used by two shops.","I studied computer science at Georgia Tech. Before PointOne I worked on portfolio models at Morgan Stanley, and on neural networks that predict crystal structures."]},pd=[["Constant Machines","AI consulting and implementation","Now"],["PointOne","Engineer","Since January 2026"],["Morgan Stanley","Technology analyst intern in wealth management. Portfolio optimization models and the data behind them","2025"],["Fung Group, Georgia Tech","Machine learning intern. Graph neural networks for new materials","2024"],["Georgia Tech","Computer science, with a minor in FinTech","2022 \u2013 2025"]],md=[["Cofounded",[["Deployo.ai, acquired 2025"],["Valence Ledger, 2025"]]],["Won",[["HackUTD"],["CornellRX"],["Hacklytics"],["Lightning Fast AI"],["VandyHacks, twice"],["UGA Idea Accelerator"],["Delta Innovation Hub pitch playoff"]]],["Built",[["InvestIQ","https://devpost.com/software/investiq-1b0cio"],["StepSync","https://devpost.com/software/stepsync-b9jz16"],["Music recognition","https://krish-shar.github.io/music-recognition-pages/"],["10-K insights","https://github.com/krish-shar/fintech-lab-project"],["Options pricing"]]]],Vl={mail:ud,links:[["GitHub","https://github.com/krish-shar"],["LinkedIn","https://www.linkedin.com/in/krish-shar"],["Devpost","https://devpost.com/Kraken2308"]]};var mi=[{id:"nearest-valley",title:"The Nearest Valley",date:"December 2026",teaser:"Doing more of what works is good advice with a flaw you can\u2019t see while you\u2019re following it.",text:["Most advice about getting better is the same advice. Notice what\u2019s working. Do more of it. Repeat.","It\u2019s good advice, and it has a flaw that\u2019s hard to see while you\u2019re following it. It can only take you to the nearest valley.","There\u2019s a procedure in machine learning that does exactly this. You put a ball on a hilly landscape where low is good, and at each step you move it a little in whichever direction goes down. It works surprisingly well. But if that\u2019s all you do, the ball comes to rest in the first dip it rolls into. There may be a much deeper valley one ridge over. The ball will never know, because every way out starts by going up.","What interests me is how the bottom of a small valley looks from inside. It doesn\u2019t look like failure. You tried things, they got better, and now every change you try makes things worse. That\u2019s also exactly what the best place in the world would look like. From where you\u2019re standing, you can\u2019t tell the two apart.","So people who are stuck rarely say they\u2019re stuck. They say they\u2019ve figured out what works. A company that has tuned the same product for five years says this. So does someone who is very good at a job they stopped liking. They aren\u2019t fooling themselves, or not in the usual way. Every experiment they run confirms it, because every experiment they run is small.","How do you get out? The people who train models had to solve this, and their answers are worth stealing.","One is noise. You deliberately move in directions that aren\u2019t the best one you can see. In a life, this is reading outside your field, or saying yes to a strange project. Any single one is probably a waste. That\u2019s the price of finding out what\u2019s over the ridge.","Another is momentum. A ball that\u2019s moving fast rolls straight through small dips. I think this is why some ambitious people seem oddly indifferent to their own successes. They noticed the valley. They were just going too fast to stop in it.","The third is to start again from somewhere else. This works best and nobody likes it, because you give back all the progress you made. It also gets more expensive every year, which is a good argument for doing it early.","A useful test is to ask when you last got worse at something on purpose. If you can\u2019t remember, you\u2019re in a valley. It might be the right one. But you haven\u2019t checked."]},{id:"one-life",title:"One Life at a Time",date:"December 2026",teaser:"A bet can be wonderful on average and ruinous for almost everyone who takes it.",text:["Here\u2019s a bet. I flip a coin. Heads, your money goes up by half. Tails, you lose 40% of it. You can play as many times as you like, but each time you bet everything you have.","The average outcome is wonderful. Each flip gains 5% on average, so after a hundred flips the average player has turned $100 into about $13,000.","But if you actually sit down and play, you\u2019ll probably lose nearly all of it. A win and a loss together leave you with 90 cents on the dollar, and a long run of flips is mostly wins and losses in equal number. After a hundred flips the typical player has about 52 cents.","Both of these are true. The average is huge because a few players get absurdly lucky and drag it up. If you could be all the players at once, you should take the bet. But you only get to be one of them.","I think this explains more about life than it should.","Take startups. An investor with a hundred companies gets something close to the average. A founder gets one draw. So when an investor tells a founder to swing for it, the advice is honest, but it\u2019s about a game the founder isn\u2019t playing. Neither of them is wrong. They\u2019re answering different questions, and the word \u201Cexpected\u201D hides it.","Or take advice from people who won. They\u2019ll tell you to go all in, because they went all in. They\u2019re reporting accurately. You just aren\u2019t hearing from everyone else who did.","The strange part is that you don\u2019t need a better coin. If you bet a quarter of your money each time instead of all of it, the typical player comes out ahead, with about $186. Same coin, same odds. Only the size of the bet changed.","People put most of their effort into deciding what to bet on, and almost none into deciding how much. I suspect it should be closer to even. An ordinary bet you can survive is worth more than a great one you can\u2019t, because surviving is how you get to the next one.","None of this is an argument for being timid. Before a big decision, most people ask whether it\u2019s a good bet. Ask instead whether you get to play again if it goes wrong. When the answer is yes, you can be much bolder than most people are. When it\u2019s no, the average is somebody else\u2019s number."]},{id:"easy-to-check",title:"Easy to Check",date:"December 2026",teaser:"Machines don\u2019t learn the easy jobs first. They learn the ones where you can tell who won.",text:["When people argue about which jobs machines will take, they usually sort them by difficulty. Easy ones first, hard ones later. This has turned out to be a bad way to predict anything. Machines beat the best Go players in the world years before they could reliably load a dishwasher.","A better way to sort them is by how easy they are to check.","Go is hard to play well, but checking is free: somebody won. Code passes its tests or it doesn\u2019t. When checking is cheap you can try a million things and keep what works, and something that can try a million things will eventually beat someone who can try ten.","Now think of the opposite kind of question. Was that a good decision? Did that conversation help? Is this essay true? You might find out in ten years, or never. There\u2019s nothing to practise against.","If that\u2019s right, it changes what\u2019s worth being good at. For most of history the bottleneck was making things, so we admired people who could make them. When making gets cheap, the bottleneck moves to knowing whether the thing you made is any good. We used to call that taste, and treat it as a luxury. I think it\u2019s about to become the job.","There\u2019s some arithmetic behind this. Suppose an agent gets each step of a task right 95% of the time. That sounds dependable. But over twenty steps it finishes without a mistake only about a third of the time. The agent didn\u2019t get worse. The task got longer. What rescues it is a check along the way: something that notices step six went wrong before step seven gets built on top of it.","So one question to ask about any piece of work is where the checks are. If there aren\u2019t any, going faster doesn\u2019t help. You just arrive at the wrong place sooner.","It also suggests something to do. Look for the things in your field that everyone agrees matter and nobody knows how to measure. Then figure out how to measure one of them. It\u2019s unglamorous work, and it\u2019s usually what everything else was waiting for.","But be careful which one you pick. Whatever you can check is what you\u2019ll get more of, even when it isn\u2019t quite what you wanted."]}];var Sa=(n,e)=>`<a class="more" href="${e}">${n}</a>`,gd=n=>us.find(e=>e.id===n).text,Vv=n=>n.map(([e,t])=>`<div><dt>${e}</dt><dd>${t.map(([i,s])=>s?`<a href="${s}">${i}</a>`:`<span>${i}</span>`).join("")}</dd></div>`).join(""),xd=n=>`<header class="intro"><p>${n.text}</p>${Sa(...n.link)}</header>`,Gl=([n,e,t])=>`<div class="claim"><h3>${n}</h3><p>${t?Sa(e,t):e}</p></div>`,vd=(n,e,t)=>`<section class="scene${t?" on":""}" aria-label="${n.name}" style="--em:${n.em};--phone:${n.em2||n.em}"><h${e?2:1} class="huge">${n.id?`<a href="${nn(n.id)}">${n.name}</a>`:n.name}</h${e?2:1}><div class="foot"><p>${n.text}</p><div class="acts">${n.acts.map(([i,s])=>Sa(i,s)).join("")}</div></div></section>`,Wh={constant(){let n=Vh.constant;return`${xd(n)}${Gl(n.first)}<div data-film="orders"></div>${Gl(n.second)}<div data-film="billing"></div><div class="reads"><h3>More from Constant Machines</h3>${n.more.map(([e,t,i])=>`<a href="${i}"><b>${e}</b><span>${t}</span></a>`).join("")}</div>`},pointone(){let n=Vh.pointone;return`${xd(n)}${Gl(n.first)}<div data-film="day"></div>${Gl(n.second)}<div data-film="split"></div><dl class="figures">${n.figures.map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join("")}</dl><p class="source">${n.source}</p><figure class="quote"><blockquote>\u201C${n.quote}\u201D</blockquote><figcaption>${Sa(...n.from)}</figcaption></figure>`},lab:()=>`<header class="intro"><p>${gd("lab")}</p></header>`,essays:()=>`<header class="intro"><p>${gd("essays")}</p></header><div id="list">${mi.map(n=>`<a href="${nn(n.id)}"><b>${n.title}</b><span>${n.teaser}</span></a>`).join("")}</div>`,about:()=>`<div class="who"><img src="${nn("")}app/img/krish.webp" width="1000" height="1250" alt="Krish Sharma" decoding="async"><div><p class="hello">${Gh.lead}</p><div class="text">${Gh.text.map(n=>`<p>${n}</p>`).join("")}</div></div></div><dl id="jobs" class="rows">${pd.map(([n,e,t])=>`<div><dt>${n}</dt><dd>${e}</dd><dd>${t}</dd></div>`).join("")}</dl><details id="more"><summary>Earlier companies, awards and projects</summary><dl id="past" class="rows">${Vv(md)}</dl></details><footer id="contact"><a class="mail" href="mailto:${Vl.mail}">${Vl.mail}</a><nav aria-label="Profiles">${Vl.links.map(([n,e])=>Sa(n,e)).join("")}</nav></footer>`};function yd(n){let e=mi[(mi.indexOf(n)+1)%mi.length];return`<h1>${n.title}</h1><div class="text"><p class="date">${n.date}</p>${n.text.map(t=>`<p>${t}</p>`).join("")}</div><a class="next" href="${nn(e.id)}" aria-label="Next: ${e.title}"><b>${e.title}</b><span>${e.teaser}</span></a>`}var qh={liquid:"Black",mercury:"Mercury",night:"Night"};function _d(n,{reduced:e,touch:t,cards:i,look:s,start:r=0,onstep:a,onlook:o,upright:c,low:l,tools:f}){n.innerHTML=`<canvas id="sea" aria-hidden="true"></canvas>${i.map((Y,de)=>vd(Y,de)).join("")}<button class="down">Scroll</button>`,f.insertAdjacentHTML("beforeend",`<div class="mats" role="group" aria-label="Finish of the liquid">${Object.keys(qh).map(Y=>`<button data-mat="${Y}" aria-label="${qh[Y]}" title="${qh[Y]}"></button>`).join("")}</div>`);let d=[...n.querySelectorAll(".scene")],u=[...f.querySelectorAll(".mats button")],p=n.querySelector(".down"),M=i.length-1,I=-1,y=null,h=!0,b=!1,C=1,w=1,A=0;function R(Y){C=n.clientWidth,w=n.clientHeight;let de=d[Math.max(0,I)].querySelector(".huge"),ge=de.offsetTop+de.offsetHeight*.93;y?.frame(0,ge,C,Math.max(120,w-ge),Y),y?.view.room(Math.max(90,d[Math.max(0,I)].querySelector(".foot").offsetTop-14-ge))}let L=0,_=(Y=0)=>{clearTimeout(L),y?.view.words(null),L=setTimeout(()=>y?.view.words(d[I].querySelector(".huge")),Y)};function x(Y){s=Y;for(let de of u)de.setAttribute("aria-pressed",de.dataset.mat===Y);o(Y),y?.view.tone(Y)}function T(){if(y)return;let Y=n.querySelector("canvas"),de=Math.max(0,I),ge=new Image;ge.onload=()=>{y||de!==Math.max(0,I)||(Y.style.backgroundImage=`url("${ge.src}")`,Y.classList.add("ready"),n.classList.add("still"))},ge.src=new URL(`still/${c()?"p":"w"}${de}.webp`,import.meta.url).href}function S(){let Y=n.querySelector("canvas"),de=Y.cloneNode();de.classList.remove("ready"),y?.dispose(),Y.replaceWith(de);try{y=cd(de,{reduced:e,look:s,start:Math.max(0,I)})}catch(Me){console.warn("No 3D graphics here, so the page is words only.",Me.message),y=null}if(n.classList.toggle("flat",!y),f.classList.toggle("flat",!y),!y)return s!=="liquid"&&x("liquid"),T();y.show(Math.max(0,I)),R(!0),y.visible(m),y.start(),_(300);let ge=()=>{y&&(y.state.ready?requestAnimationFrame(()=>requestAnimationFrame(()=>de.classList.add("ready"))):setTimeout(ge,40))};ge()}function v(Y,de){if(Y=Math.max(0,Math.min(M,Y)),Y===I)return!1;let ge=Y<I;return I=Y,n.dataset.at=Y,n.classList.toggle("back",ge),n.classList.toggle("quick",!!de),d.forEach((Me,Ie)=>{Me.classList.toggle("on",Ie===Y),Me.classList.toggle("past",Ie<Y),Me.inert=Ie!==Y}),p.classList.toggle("on",!Y),p.tabIndex=Y?-1:0,y?y.show(Y):b&&T(),R(),_(de?60:900),a(Y),!0}let E=Y=>v(I+Y),m=!0,g=0,P=0,D=0,U=0,F=Y=>{if(!h||Y.ctrlKey)return;Y.preventDefault();let de=performance.now(),ge=Y.deltaMode===1?Y.deltaY*32:Y.deltaMode===2?Y.deltaY*w:Y.deltaY,Me=Math.abs(ge),Ie=de-P>140,re=Me>U*1.35+3,Qe=Me>=60&&Math.abs(Me-U)<.5;if(P=de,U=Me,de-D<620){g=0;return}if(Ie&&(g=0),!Ie&&!re&&!Qe&&!g||(g+=ge,Math.abs(g)<28))return;let Oe=Math.sign(g);g=0,E(Oe)&&(D=de)},O=Y=>y?.mouse(Y.clientX/C*2-1,Y.clientY/w*2-1,m),k=null,W=0,G=0,H=!1,q=()=>{clearTimeout(G),W=performance.now(),y?.drop(!0)},Q=Y=>{if(!W)return;let de=Y-(performance.now()-W);W=0,G=setTimeout(()=>{y?.drop(!1),y?.view.splash(0,0,.34,.035)},Math.max(0,de))},z=Y=>{H=!1;let de=!!Y.target.closest("a,button,p");!h||!Y.isPrimary||Y.pointerType==="mouse"&&(Y.button||de)||(k={id:Y.pointerId,link:de,x:Y.clientX,y:Y.clientY,done:!1,far:0},Y.pointerType==="mouse"?q():de||O(Y))},X=Y=>{if(O(Y),!k||Y.pointerId!==k.id||Y.pointerType==="mouse")return;let de=Y.clientX-k.x,ge=Y.clientY-k.y;k.far=Math.max(k.far,Math.hypot(de,ge)),!k.done&&Math.abs(ge)>36&&Math.abs(ge)>Math.abs(de)*1.1&&(k.done=H=!0,y?.away(),E(ge<0?1:-1))},K=Y=>{if(Q(500),Y.pointerType!=="mouse"&&y?.away(),!k)return;let de=k;k=null,Y.type==="pointerup"&&Y.pointerType!=="mouse"&&de.far<9&&!de.link&&(q(),Q(700))},oe=()=>y?.away(),se=Y=>{if(!h||Y.ctrlKey||Y.metaKey||Y.altKey)return;let de=Y.target.closest?.("a,button");if(Y.key===" "&&de)return;let ge={ArrowDown:1,ArrowRight:1,PageDown:1," ":Y.shiftKey?-1:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[Y.key];ge?(Y.preventDefault(),E(ge)):Y.key==="Home"?v(0):Y.key==="End"&&v(M)};n.addEventListener("wheel",F,{passive:!1}),n.addEventListener("pointerdown",z),n.addEventListener("pointermove",X),n.addEventListener("pointerup",K),n.addEventListener("pointercancel",K),n.addEventListener("pointerleave",oe),n.addEventListener("click",Y=>{H&&(H=!1,Y.preventDefault())},!0),addEventListener("keydown",se),addEventListener("blur",()=>Q(0)),p.addEventListener("click",()=>E(1)),p.textContent=t?"Swipe up":"Scroll";for(let Y of u)Y.addEventListener("click",()=>x(Y.dataset.mat));let pe=0;new ResizeObserver(()=>{R(!0),n.clientWidth!==pe&&(pe=n.clientWidth,_(120))}).observe(n),document.fonts?.ready.then(()=>{R(!0),_(60)});let be=!1,ve=()=>{!be||document.hidden||A>5||(be=!1,A++,S())};return n.addEventListener("webglcontextlost",()=>{be=!0,setTimeout(ve,250)},!0),document.addEventListener("visibilitychange",()=>setTimeout(ve,250)),v(r,!0),x(s),b=!0,S(),t||addEventListener("pointermove",Y=>{h||O(Y)},{passive:!0}),requestAnimationFrame(()=>n.classList.remove("quick")),{to:v,step:E,pour:x,get at(){return I},get look(){return s},set on(Y){h=Y,n.inert=!Y,Y||y?.away()},get on(){return h},place:R,drain(Y){y?.drain(Y)},see(Y){Y!==m&&(m=Y,y?.visible(Y),Y||y?.away())},peek:()=>({at:I,on:h,look:s,shown:m,...y?y.state:{flat:!0}})}}var yt="#0b0c0d",Pt="#0b0c0d",Wi="#6a6e72";var ue=(n,e=0,t=1)=>n<e?e:n>t?t:n,it=(n,e,t)=>n+(e-n)*t,sn=(n,e,t)=>(t=ue((t-n)/(e-n)),t*t*(3-2*t)),Tt=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},yn=n=>Math.sqrt(-2*Math.log(n()||1e-9))*Math.cos(6.2831853*n()),Gv=n=>Math.pow(ue(n*(2.51*n+.03)/(n*(2.43*n+.59)+.14)),.45454545454545453)*255,Md=(n,e,t,i,s,r,a)=>1-sn(-a,a,Math.max(Math.abs(n-t)-s,Math.abs(e-i)-r)),Lr=n=>n,bd=n=>n<.8?.46*n/.8:.46+.54*Math.pow((n-.8)/.2,1.7),Xh=n=>n<.74?.05*n:.037+.963*Math.pow((n-.74)/.26,1.5),Wv={black:[[.005,.005,.006],1.9,[1,1,1],0,Lr,1,0],steel:[[.02,.02,.022],1,[.8,.805,.815],1,Lr,1,0],pearl:[[1.23,1.21,1.18],.9,[1,1,1],0,Lr,1,.7],stone:[[.1,.103,.108],1.3,[1,1,1],0,Lr,1.4,0],lamp:[[2.3,2.3,2.3],.6,[1,1,1],0,Lr,1,0,1],slate:[[.0075,.0078,.0085],1.35,[1,1,1],0,bd,7,0],shell:[[1.33,1.31,1.28],.6,[1,1,1],0,bd,4,1],chalk:[[1.3,1.29,1.27],.6,[1,1,1],0,Xh,2,.6],disc:[[.006,.006,.007],1.9,[1,1,1],0,Xh,2,0],plate:[[.02,.02,.022],1,[.8,.805,.815],1,Xh,1,0]},Gi={},wd=[.75,.5,.36];function qv(n,e){let t=e>250?512:e>120?256:e>60?128:64,i=n+t;if(Gi[i])return Gi[i];let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d"),a=r.createImageData(t,t),o=a.data,[c,l,f,d,u,p,M,I]=Wv[n];for(let y=0;y<t;y++)for(let h=0;h<t;h++){let b=(h+.5)/t*2-1,C=1-(y+.5)/t*2,w=Math.hypot(b,C),A=ue((1-w)*t/2);if(!A)continue;let R=u(Math.min(w,1))/(w||1),L=b*R,_=C*R,x=Math.sqrt(Math.max(0,1-L*L-_*_)),T=u===Lr?0:.16,S=2*x*L+b*T,v=2*x*_+C*T,E=2*x*x-1,m=Math.max(E,.02),g=S/m,P=v/m,D=.055+.945*Math.pow(1-x,5),U=sn(-.35,.35,E),F=.05+.1*sn(.88,1,w),O=.05+.16*Math.pow(1-ue(E),2.6)+1.3*Math.pow(ue(1-Math.hypot((g+.35)*.62,(P-1.02)*1.05)),1.6)+7.6*Md(g,P,-.95,.62,.4,.15,.03*p)/Math.sqrt(p)+3.2*Md(g,P,1.45,.35,.13,.95,.05*p)/Math.sqrt(p);if(O=it(F,O,U),d){let H=-.55*L+.75*_;O=it(.1,.8,sn(-.62,.5,H))+.34*sn(.8,.98,w)*sn(.25,-.7,H),O+=2.6*sn(.3,0,Math.hypot(L+.34,(_-.42)*1.25)),O*=it(1,.55,sn(.92,1,w)*sn(-.2,.6,H))}let k=(-.5*L+.6*_+.9*x)/1.19,W=(y*t+h)*4,G=M?1-.045*M*(.5+.5*Math.sin(C*34+Math.sin(b*3+C*2)*2.2))*sn(1,.5,w):1;for(let H=0;H<3;H++)o[W+H]=Gv(c[H]*G*(I?.55+1.5*x*x:M?.16+.98*ue((k+wd[H]*M)/(1+wd[H]*M)):.42+.66*Math.max(0,k))+O*(d?.92:D*l)*f[H]);o[W+3]=A*255}return r.putImageData(a,0,0),Gi[i]=s}function Xv(){if(Gi.shade)return Gi.shade;let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,.42],[.35,.3],[.6,.13],[.8,.035],[1,0]])t.addColorStop(i,`rgba(12,13,18,${s})`);return e.fillStyle=t,e.fillRect(0,0,128,128),Gi.shade=n}function Lt(n,e,t,i,s,r=0){let a=s*(1.75+r*.5),o=s*(.42+r);n.drawImage(Xv(),t+o*.75-a,i+o-a,a*2,a*2),$t(n,e,t,i,s)}var $t=(n,e,t,i,s)=>n.drawImage(qv(e,s*2*Math.abs(n.getTransform().a)),t-s,i-s,s*2,s*2);function Sd(n,e,t,i){if(!Gi.spill){let r=document.createElement("canvas"),a=Tt(9);r.width=r.height=256;let o=r.getContext("2d"),c=o.createImageData(256,256);for(let l=0;l<256*256;l++){let f=Math.hypot(l%256+.5-128,(l/256|0)+.5-128)/128,d=f<1?.62*(1/(1+42*f*f)-1/43)*(1-f*f):0;c.data[l*4]=c.data[l*4+1]=c.data[l*4+2]=255,c.data[l*4+3]=d*255+(d?a()*1.6-.3:0)}o.putImageData(c,0,0),Gi.spill=r}n.drawImage(Gi.spill,e-i,t-i,i*2,i*2)}function fs(n,e,t,i,s,r,a=yt){n.lineCap="round",n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(e,t),n.lineTo(i,s),n.stroke(),n.strokeStyle="rgba(255,255,255,.34)",n.lineWidth=r*.16;let o=r*.2;n.beginPath(),n.moveTo(e-o,t-o),n.lineTo(i-o,s-o),n.stroke()}function gi(n,e,t,i){if(!(e.length<2)){n.strokeStyle=t,n.lineWidth=i,n.lineJoin=n.lineCap="round",n.beginPath(),n.moveTo(e[0][0],e[0][1]);for(let s=1;s<e.length;s++)n.lineTo(e[s][0],e[s][1]);n.stroke()}}var Zt=(n,e,t,i,s,r=Wi,a="left")=>{n.font=`400 ${s}px "Inter Tight",system-ui,sans-serif`,n.fillStyle=r,n.textAlign=a,n.textBaseline="alphabetic",n.fillText(e,t,i)};var Wl="float soft(vec2 p, vec2 c, vec2 h, float r){ vec2 d=abs(p-c)-h; return 1.-smoothstep(-r,r,max(d.x,d.y)); }",ql=`vec3 room(vec3 r, float inside){ float up=max(r.z,.02), az=atan(r.y,r.x); vec2 c=r.xy/up; vec3 l=vec3(.060,.062,.070)+vec3(.70,.71,.73)*pow(1.-clamp(r.z,0.,1.),2.6); l+=vec3(1.25,1.3,1.42)*pow(clamp(1.-length((c-vec2(-.35,1.02))*vec2(.62,1.05)),0.,1.),1.6); l+=vec3(7.6,7.5,7.3)*soft(c,vec2(-.95,.62),vec2(.40,.15),.03); l+=vec3(3.2,3.3,3.5)*soft(c,vec2(1.45,.35),vec2(.13,.95),.05);
        // Tall lights at the sides, which run up every spike as one thin line
        float low=smoothstep(-.35,-.05,r.z)*(1.-smoothstep(.45,.75,r.z)); l+=low*(vec3(9.,8.9,8.7)*smoothstep(.17,.11,abs(az+2.62))+vec3(5.,5.2,5.6)*smoothstep(.12,.07,abs(az+.42))); vec3 below=mix(vec3(.62,.61,.60),vec3(.035,.037,.042),inside); return mix(below+l*low*.6,l,smoothstep(-.10,.06,r.z)); }`;var $v=Uint16Array.from({length:257},(n,e)=>Jn.toHalfFloat(e/256)),Yv=Uint16Array.from({length:1024},(n,e)=>Jn.toHalfFloat(e/1024/256)),Dr=null,Xl=0;function Ed(){if(Dr||Xl>4)return Dr;Xl++;try{let n=document.createElement("canvas"),e=new hs({canvas:n,alpha:!0,antialias:!1});e.setPixelRatio(1),e.setClearColor(0,0),e.setScissorTest(!0);let t={T:{value:null},size:{value:new je},deep:{value:20},lo:{value:.2},hi:{value:.6},unit:{value:12},m:{value:new bt(-1e4,0,1,0)},far:{value:10},t:{value:0},cell:{value:1}},i=new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:t,vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 q; uniform sampler2D T; uniform vec2 size; uniform vec4 m; uniform float deep,lo,hi,unit,far,t,cell; ${Pr} ${Wl} ${ql}
      float body(float w){ float s=clamp((w-lo)/(hi-lo),0.,1.); return pow(s,.6); }
      // Around the magnet the rim breaks into spikes that point away from it
      float field(vec2 p,float g){ vec2 v=cubic(T,p/size,0).rg; float w=v.x+v.y; if(m.w<.01) return w; vec2 d=p-m.xy; float r=length(d)/m.z, k=pow(.5+.5*cos(atan(d.y,d.x)*unit+t),1.6); return w*(1.+g*m.w*exp(-r*r*.55)*smoothstep(.25,.95,r)*(k*1.9-.42)); }
      float high(vec2 p){ float w=field(p,.45), l=body(w); return deep*1.3*l; }
      float shade(vec2 p){ return smoothstep(lo*.7,hi,textureLod(T,p/size,0.).r); }
      void main(){ vec2 p=q*size; float w=field(p,1.), a=clamp((w-lo)/max(fwidth(w)*1.2,1e-4)+.5,0.,1.), s=0.; for(int i=1;i<=6;i++){ float k=float(i)/6.; s+=shade(p-vec2(.62,.86)*far*k+vec2(.5-mod(float(i),2.))*far*.22)*(1.-k*.55); } s*=.115; vec3 c=vec3(0.);
        if(a>0.){ float e=max(1.4,cell*.16), h=high(p); vec3 n=normalize(vec3(h-high(p+vec2(e,0.)),high(p+vec2(0.,e))-h,e)); vec3 r=vec3(2.*n.z*n.x,2.*n.z*n.y,2.*n.z*n.z-1.); float f=.05+.34*pow(1.-n.z,5.); c=vec3(.005)+room(r,.8)*f*1.9; c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); }
        gl_FragColor=vec4(c*a+vec3(.05,.05,.07)*s*(1.-a),a+s*(1.-a)); }`}),s=new qt,r=new mt(new Xt(2,2),i);r.frustumCulled=!1,s.add(r),Dr={canvas:n,r:e,u:t,scene:s,cam:new Ti,w:0,h:0,n:0},n.addEventListener("webglcontextlost",a=>{a.preventDefault(),Dr=null})}catch{Xl=9,Dr=null}return Dr}function Qn(n,e){let t=new Uint16Array(n*e*2),i=new Kn(t,n,e,Ai,Et);i.minFilter=i.magFilter=Mt;let s=new Float32Array(n*e),r=null;return{v:s,nx:n,ny:e,paint(a,o,c,l,f,d,{deep:u=20,lo:p=.2,hi:M=.6,unit:I=14,magnet:y=null,far:h=10,t:b=0}={}){let C=Ed(),w=Math.round(l*d),A=Math.round(f*d);if(!w||!A)return;if(!C){r||=Object.assign(document.createElement("canvas"),{width:n,height:e});let L=r.getContext("2d"),_=L.createImageData(n,e);for(let x=0;x<s.length;x++)_.data[x*4+3]=255*Math.max(0,Math.min(1,(s[x]-p)/(M-p)*2));L.putImageData(_,0,0),a.drawImage(r,o,c,l,f);return}for(let L=0;L<s.length;L++){let _=s[L]<=0?0:s[L]>=1?255.999:s[L]*256,x=_|0;t[L*2]=$v[x],t[L*2+1]=Yv[(_-x)*1024|0]}i.needsUpdate=!0,(w>C.w||A>C.h)&&(C.w=Math.max(C.w,w),C.h=Math.max(C.h,A),C.r.setSize(C.w,C.h,!1));let R=C.u;R.T.value=i,R.size.value.set(w,A),R.deep.value=u*d,R.lo.value=p,R.hi.value=M,R.unit.value=I,R.far.value=h*d,R.t.value=b,R.cell.value=w/n,y?R.m.value.set((y[0]-o)*d,(y[1]-c)*d,y[2]*d,y[3]):R.m.value.set(-1e4,0,1,0),C.r.setViewport(0,0,w,A),C.r.setScissor(0,0,w,A),C.r.clear(),C.r.render(C.scene,C.cam),++C.n>600&&(Xl=0),a.drawImage(C.canvas,0,C.h-A,w,A,o,c,l,f)},dispose(){i.dispose()}}}function Ii(n,e){let t=Ed();return t?((n>t.w||e>t.h)&&(t.w=Math.max(t.w,n),t.h=Math.max(t.h,e),t.r.setSize(t.w,t.h,!1)),t):null}function Pi(n,e,t,i,s,r,a,o,c){n.r.setRenderTarget(null),n.r.setViewport(0,0,i,s),n.r.setScissor(0,0,i,s),n.r.clear(),n.r.render(e,n.cam),t.drawImage(n.canvas,0,n.h-s,i,s,r,a,o,c)}var Os=13;function Td(n){let e=1,t=1,i=1,s=5,r=3,a=60,o=0,c=0,l=[],f=null,d=null,u=[],p=null,M=0,I=0,y=0,h=0,b=[],C=[0,0],w=n.preview?4:2,A=0,R=0,L=!1;function _(){let v=e>=t*.92,[E,m]=n.preview?[4,4]:[[4,3],[6,4],[7,4],[8,5],[9,6]][Math.min(M,4)];[s,r]=v?[E,m]:[m,E];let g=Tt(w+M*31),P=new Set,D=new Set([0]),U=[0],F={0:-1},O=(k,W)=>W*s+k;for(;U.length;){let k=U[U.length-1],W=k%s,G=k/s|0,H=[[1,0],[-1,0],[0,1],[0,-1]].map(([X,K])=>[W+X,G+K]).filter(([X,K])=>X>=0&&K>=0&&X<s&&K<r&&!D.has(O(X,K)));if(!H.length){U.pop();continue}let[q,Q]=H[g()*H.length|0],z=O(q,Q);D.add(z),F[z]=k,P.add(Math.min(k,z)+":"+Math.max(k,z)),U.push(z)}b=[];for(let k=s*r-1;k>=0;k=F[k])b.unshift([k%s+.5,(k/s|0)+.5]);l=[[0,0,s,0],[0,r,s,r],[0,0,0,r],[s,0,s,r]];for(let k=0;k<r;k++)for(let W=0;W<s;W++)W<s-1&&!P.has(O(W,k)+":"+O(W+1,k))&&l.push([W+1,k,W+1,k+1]),k<r-1&&!P.has(O(W,k)+":"+O(W,k+1))&&l.push([W,k+1,W+1,k+1]);u=Array.from({length:21},(k,W)=>{let G=W*2.4,H=.075*Math.sqrt(W);return{x:.5+Math.cos(G)*H,y:.5+Math.sin(G)*H,vx:0,vy:0}}),d?.dispose(),d=Qn(s*Os,r*Os),p=null,h=0,A=0,R=0,x()}function x(){let v=n.preview,E=v?0:t>e?130:66,m=v?0:56;a=Math.min((e-(v?0:24)*2)/(s+(v?.55:.2)),(t-E-m)/(r+(v?.55:.2)),190),o=(e-a*s)/2,c=E+(t-E-m-a*r)/2,f=document.createElement("canvas"),f.width=e*i,f.height=t*i;let P=f.getContext("2d");P.setTransform(i*a,0,0,i*a,o*i,c*i),P.lineCap="round",P.lineWidth=.13;for(let[D,U,F,O]of[["rgba(12,13,18,.26)",.16,.06,.085],["rgba(12,13,18,.16)",.03,.012,.018]]){P.shadowColor=D,P.shadowBlur=U*a*i,P.shadowOffsetX=F*a*i,P.shadowOffsetY=O*a*i,P.strokeStyle="#fdfdfc",P.beginPath();for(let[k,W,G,H]of l)P.moveTo(k,W),P.lineTo(G,H);P.stroke()}}function T(v){let m=v/3;for(let g=0;g<3;g++){for(let P of u){let D=0,U=0;if(p){let F=p[0]-P.x,O=p[1]-P.y,k=Math.hypot(F,O)||1e-6,W=15/(1+(k/.75)**2)*Math.min(1,k/.16);D=F/k*W,U=O/k*W}for(let F of u){if(P===F)continue;let O=F.x-P.x,k=F.y-P.y,W=Math.hypot(O,k)||1e-6;if(W<.42){let G=W<.135?-(.135-W)*330:(1-(W-.135)/.285)*2.7;D+=O/W*G,U+=k/W*G}}P.vx=(P.vx+D*m)*Math.exp(-6.5*m),P.vy=(P.vy+U*m)*Math.exp(-6.5*m)}for(let P of u){P.x+=P.vx*m,P.y+=P.vy*m;for(let[D,U,F,O]of l){let k=F-D,W=O-U,G=ue(((P.x-D)*k+(P.y-U)*W)/(k*k+W*W)),H=P.x-D-k*G,q=P.y-U-W*G,Q=Math.hypot(H,q)||1e-6,z=.165;if(Q<z){P.x+=H/Q*(z-Q),P.y+=q/Q*(z-Q);let X=(P.vx*H+P.vy*q)/Q;X<0&&(P.vx-=X*H/Q,P.vy-=X*q/Q)}}P.x=ue(P.x,.16,s-.16),P.y=ue(P.y,.16,r-.16)}}}let S=()=>{let v=0,E=0;for(let m of u)v+=m.x,E+=m.y;return[v/u.length,E/u.length]};return{size(v,E,m){let g=!l.length||v>=E*.92!=e>=t*.92;e=v,t=E,i=m,g?_():x()},step(v){if(y+=v,n.preview){let[E,m]=S();R<b.length-1&&Math.hypot(b[R][0]-E,b[R][1]-m)<.36&&R++;let g=b[R];p||=[E,m];let P=Math.hypot(g[0]-p[0],g[1]-p[1])||1;p[0]+=(g[0]-p[0])/P*Math.min(P,v*1.25),p[1]+=(g[1]-p[1])/P*Math.min(P,v*1.25)}else(C[0]||C[1])&&(p||=S(),p[0]=ue(p[0]+C[0]*v*2.6,0,s),p[1]=ue(p[1]+C[1]*v*2.6,0,r),L=!0);A+=((p?1:0)-A)*(1-Math.exp(-7*v)),h?(h+=v,p=[s-.5,r-.5],n.preview&&h>1.8&&(M=(M+1)%5,_())):L&&(I+=v),T(v),!h&&u.filter(E=>Math.hypot(E.x-s+.5,E.y-r+.5)<.42).length>=u.length-1&&(h=.001,n.preview||(L=!1,n.tell?.(`${I.toFixed(1)} seconds. Tap for ${M<4?"a bigger maze":"another maze"}`,1e5)))},draw(v){let E=o+(s-.5)*a,m=c+(r-.5)*a;v.strokeStyle=Pt,v.lineWidth=a*.045,v.beginPath(),v.arc(E,m,a*(.3+.012*Math.sin(y*3)),0,7),v.stroke();let g=d.v,P=d.nx,D=d.ny;g.fill(0);let U=.105,F=Math.ceil(U*3*Os);for(let k of u){let W=k.x*Os-.5,G=k.y*Os-.5,H=Math.round(W),q=Math.round(G);for(let Q=Math.max(0,q-F);Q<=Math.min(D-1,q+F);Q++)for(let z=Math.max(0,H-F);z<=Math.min(P-1,H+F);z++){let X=((z-W)**2+(Q-G)**2)/(Os*Os);g[Q*P+z]+=Math.exp(-X/(U*U))}}for(let k=0;k<g.length;k++)g[k]&&(g[k]=g[k]/(g[k]+1.7));let O=p&&[o+p[0]*a,c+p[1]*a,a*.36,A];d.paint(v,o,c,a*s,a*r,i,{deep:a*.27,lo:.3,hi:.86,unit:13,magnet:O,far:a*.1,t:y*.5}),v.drawImage(f,0,0,e,t),O&&!h&&!n.preview&&(v.strokeStyle="rgba(11,12,13,.45)",v.lineWidth=1.2,v.beginPath(),v.arc(O[0],O[1],15,0,7),v.stroke())},down(v,E){if(h){h>.5&&(M++,M>4&&(w+=7),I=0,_(),n.tell?.("",0));return}L=!0,p=[(v-o)/a,(E-c)/a]},move(v,E){h||(p=[(v-o)/a,(E-c)/a],Math.hypot(p[0]-.5,p[1]-.5)<1.2&&(L=!0))},up(){n.touch&&!h&&(p=null)},out(){h||(p=null)},key(v,E){let m={ArrowLeft:[0,-1],ArrowRight:[0,1],ArrowUp:[1,-1],ArrowDown:[1,1]}[v];m&&(C[m[0]]=E?m[1]:0),E&&h&&(v==="Enter"||v===" ")&&this.down(0,0)},read:()=>[I.toFixed(1),"seconds"],restart(){I=0,L=!1,_()},dispose(){d?.dispose()},peek:()=>({level:M,won:h,t:I,at:S().map(v=>+v.toFixed(2)),C:s,R:r,route:b}),lead(v,E){p=[v,E],L=!0}}}var Fr=1/90,$h=8.6;function Ad(n){let e=1,t=1,i=1,s=10,r=10,a=1,o=0,c=n.preview?11:3,l=[],f=[0,0],d=[0,0],u=null,p=[],M=null,I=null,y=0,h=0,b=null,C=0,w=0,A=[0,5];function R(m,g,P){let D=f[0],U=f[1],F=P?[[D,U]]:null;for(let O=0;O<640;O++){[D,U,m,g]=L(D,U,m,g),P&&O%3===0&&F.push([D,U]);let k=_(D,U);if(k)return P&&F.push([D,U]),{hit:k===1,t:O*Fr,path:F}}return{hit:!1,t:9,path:F}}function L(m,g,P,D){let U=0,F=0;for(let O of l){let k=O.x-m,W=O.y-g,G=k*k+W*W,H=O.m/(G*Math.sqrt(G));U+=k*H,F+=W*H}return P+=U*Fr,D+=F*Fr,[m+P*Fr,g+D*Fr,P,D]}function _(m,g){if((m-d[0])**2+(g-d[1])**2<.2)return 1;for(let P of l)if((m-P.x)**2+(g-P.y)**2<(P.r+.08)**2)return 2;return m<-5||g<-5||m>s+5||g>r+5?3:0}function x(){let m=s>=r,g=Math.min(4,1+(o+1>>1));for(let P=0;P<60;P++){let D=Tt(c++),U=n.preview?.5:.24+D()*.5,F=.22+D()*.5;f=m?[s*.13,r*U]:[s*U,r*.8],d=m?[s*.87,r*F]:[s*F,r*.24],l=[];for(let k=0;k<g*12&&l.length<g;k++){let W=l.length?.22+D()*.6:.42+D()*.16,G=l.length?(D()-.5)*6:(D()-.5)*.7,H=d[0]-f[0],q=d[1]-f[1],Q=Math.hypot(H,q),z=.55+D()*.62,X=f[0]+H*W-q/Q*G,K=f[1]+q*W+H/Q*G;X<z+.4||K<z+.9||X>s-z-.4||K>r-z-.9||l.some(oe=>Math.hypot(oe.x-X,oe.y-K)<oe.r+z+.7)||Math.hypot(X-f[0],K-f[1])<z+1.1||Math.hypot(X-d[0],K-d[1])<z+.9||l.push({x:X,y:K,r:z,m:z*z*17})}if(l.length<g)continue;let O=0;u=null;for(let k=4.4;k<$h;k+=.95)for(let W=0;W<90;W++){let G=W/90*6.2831853,H=R(Math.cos(G)*k,Math.sin(G)*k);H.hit&&(O++,(!u||H.t>u.t)&&(u={t:H.t,q:G,s:k}))}if(O>2&&O<30&&u.t>1.4)break}u||={q:0,s:6},A=[Math.atan2(d[1]-f[1],d[0]-f[0]),6],p=[],M=null,h=0,C=n.preview?.7:0,b=null,n.preview&&T()}function T(){let m=document.createElement("canvas");m.width=e*a,m.height=t*a;let g=m.getContext("2d");g.scale(a*i,a*i);let P=[];for(let D=0;D<150;D++){let U=u.q+D/150*6.2831853,F=R(Math.cos(U)*u.s,Math.sin(U)*u.s,!0);F.hit?P.push(F.path):gi(g,F.path,"rgba(11,12,13,.15)",.9/i)}for(let D of P)gi(g,D,Pt,1.4/i);b=m}function S(m,g){M={x:f[0],y:f[1],vx:m,vy:g,path:[[...f]],n:0},y++}let v=()=>{o++,y=0,x(),n.tell?.("Drag back and let go",3500)},E=()=>{let m=I[0]-I[2],g=I[1]-I[3],P=Math.hypot(m,g)||1e-6,D=Math.min($h,P*3.1);return[m/P*D,g/P*D,P]};return{size(m,g,P){let D=!l.length||Math.abs(m/g-e/t)>.02;e=m,t=g,a=P,i=Math.min(e,t)/(n.preview?8.4:e>700?10:8.4),s=e/i,r=t/i,D?x():b&&T()},step(m){if(w+=m,h){h+=m,n.preview&&h>2.2&&(o=(o+1)%6,x());return}if(n.preview&&!M&&(C-=m)<0&&S(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s),!!M)for(let g=0;g<Math.round(m/Fr*1.15)+1;g++){[M.x,M.y,M.vx,M.vy]=L(M.x,M.y,M.vx,M.vy),M.n++%3===0&&M.path.push([M.x,M.y]);let P=_(M.x,M.y);if(P||M.n>1500){M.path.push([M.x,M.y]),p.push(M.path),p.length>14&&p.shift(),P===1?(h=.001,n.preview||(T(),n.tell?.(`${y===1?"First shot":y+" shots"}. Tap for the next one`,9e3))):n.preview&&(C=.8),M=null;break}}},draw(m){b&&(m.globalAlpha=n.preview?1:ue(h*1.6),m.drawImage(b,0,0,e,t),m.globalAlpha=1),m.save(),m.scale(i,i);let g=1.2/i;p.forEach((D,U)=>gi(m,D,h&&U===p.length-1?Pt:`rgba(11,12,13,${n.preview?0:.1+.22*(U+1)/p.length})`,h&&U===p.length-1?2.2/i:g)),M&&gi(m,M.path,yt,1.6/i);for(let D of l)Lt(m,"black",D.x,D.y,D.r);let P=.4+.05*Math.sin(w*3);if(m.strokeStyle=Pt,m.lineWidth=g,m.beginPath(),m.arc(d[0],d[1],P,0,7),m.stroke(),Lt(m,"steel",d[0],d[1],.2),I){let[D,U,F]=E(),O=f[0],k=f[1],W=D,G=U;m.fillStyle=yt;for(let q=0;q<80;q++)[O,k,W,G]=L(O,k,W,G),q%6===5&&(m.globalAlpha=1-q/90,m.beginPath(),m.arc(O,k,.045,0,7),m.fill());m.globalAlpha=1;let H=Math.min(1,2.8/F);gi(m,[f,[f[0]-(I[0]-I[2])*H,f[1]-(I[1]-I[3])*H]],yt,1.4/i),Lt(m,"steel",f[0]-(I[0]-I[2])*H,f[1]-(I[1]-I[3])*H,.17)}else M||Lt(m,"steel",f[0],f[1],.17);m.strokeStyle="rgba(11,12,13,.35)",m.lineWidth=g,m.beginPath(),m.arc(f[0],f[1],.32,0,7),m.stroke(),M&&$t(m,"steel",M.x,M.y,.17),m.restore()},down(m,g){if(h)return v();M||(I=[m/i,g/i,m/i,g/i])},move(m,g){I&&(I[2]=m/i,I[3]=g/i)},up(){if(!I)return;let[m,g,P]=E();I=null,P>.3&&S(m,g)},key(m,g){if(g){if(h){(m==="Enter"||m===" ")&&v();return}if(!M){if(m==="Enter"||m===" ")return I=null,S(Math.cos(A[0])*A[1],Math.sin(A[0])*A[1]);if(m==="ArrowLeft"&&(A[0]-=.05),m==="ArrowRight"&&(A[0]+=.05),m==="ArrowUp"&&(A[1]=Math.min($h,A[1]+.2)),m==="ArrowDown"&&(A[1]=Math.max(2,A[1]-.2)),m.startsWith("Arrow")){let P=A[1]/3.1;I=[Math.cos(A[0])*P,Math.sin(A[0])*P,0,0]}}}},read:()=>[y,y===1?"shot":"shots"],restart(){o=0,y=0,c=3+Math.floor(w*7),x()},peek:()=>({level:o,shots:y,won:h,best:u,planets:l.length}),win(){S(Math.cos(u.q)*u.s,Math.sin(u.q)*u.s)}}}var ti=7,ni=6,ei=(n,e)=>n*ni+e;function Rd(n,e,t){let i=n[ei(e,t)];for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=1,o=[[e,t]];for(let c of[1,-1])for(let l=1;l<4;l++){let f=e+s*l*c,d=t+r*l*c;if(f<0||d<0||f>=ti||d>=ni||n[ei(f,d)]!==i)break;a++,o.push([f,d])}if(a>3)return o}return null}function Zv(n,e,t=Math.random){let i={n:0,w:0,kids:null,c:-1},s=new Int8Array(42),r=new Int8Array(ti),a=0,o=d=>{d.kids=[];for(let u=0;u<ti;u++)r[u]<ni&&d.kids.push({n:0,w:0,kids:null,c:u,over:0})};function c(){s.set(n);for(let y=0;y<ti;y++){let h=0;for(;h<ni&&s[ei(y,h)];)h++;r[y]=h}let d=i,u=e,p=0,M=[i];for(;d.kids||o(d),!!d.kids.length;){let y=null,h=-1e9,b=Math.log(d.n+1);for(let C of d.kids){let w=C.n?C.w/C.n+1.15*Math.sqrt(b/C.n):1e3+t();w>h&&(h=w,y=C)}if(s[ei(y.c,r[y.c])]=u,r[y.c]++,M.push(y),y.over||y.n===0&&Rd(s,y.c,r[y.c]-1)){y.over=1,p=u;break}if(u=-u,y.n===0){p=l(u);break}d=y}let I=e;for(let y=0;y<M.length;y++){let h=M[y];h.n++,y&&(h.w+=p===I?1:p?0:.5,I=-I)}a++}function l(d){for(;;){let u=0;for(let y=0;y<ti;y++)r[y]<ni&&u++;if(!u)return 0;let p=t()*u|0,M=0;for(;!(r[M]<ni&&p--===0);M++);s[ei(M,r[M])]=d;let I=r[M]++;if(f(M,I,d))return d;d=-d}}function f(d,u,p){if(u>2&&s[ei(d,u-1)]===p&&s[ei(d,u-2)]===p&&s[ei(d,u-3)]===p)return!0;for(let M=-1;M<2;M++){let I=1;for(let y=d+1,h=u+M;y<ti&&h>=0&&h<ni&&s[ei(y,h)]===p;y++,h+=M)I++;for(let y=d-1,h=u-M;y>=0&&h>=0&&h<ni&&s[ei(y,h)]===p;y--,h-=M)I++;if(I>3)return!0}return!1}return{run(d){for(let u=0;u<d;u++)c()},get count(){return a},share(){let d=new Float32Array(ti);for(let u of i.kids||[])d[u.c]=u.n/(i.n||1);return d},get move(){let d=null;for(let u of i.kids||[])(!d||u.n>d.n)&&(d=u);return d}}}function Cd(n){let e=[500,1500,5e3,14e3,4e4],t=1,i=1,s=40,r=0,a=0,o,c,l,f,d,u,p=3,M=new Float32Array(ti),I=new Float32Array(ti),y=.5,h=0,b=0,C=0,w=0,A=!1,R=Tt(n.preview?21:Date.now()&65535),L=()=>{o=new Int8Array(42),c=[],l=1,f=null,u=null,I.fill(0),y=.5,C=0,h=n.preview?.5:0};L();let _=T=>{let S=0;for(;S<ni&&o[ei(T,S)];)S++;return S<ni?S:-1};function x(T,S){let v=_(T);if(v<0)return!1;o[ei(T,v)]=S,c.push({c:T,r:v,who:S,y:-1.1,v:0});let E=Rd(o,T,v);return E?u={who:S,L:E,t:0}:c.length===42&&(u={who:0,L:[],t:0}),l=-S,h=0,u&&!n.preview&&(u.who===1&&(w=Math.min(w+1,e.length-1)),n.tell?.(u.who===1?"You win. It looks further ahead next time. Tap to play again":u.who?"The computer wins. Tap to play again":"A draw. Tap to play again",9e3)),!0}return{size(T,S){t=T,i=S;let v=n.preview;s=Math.min(t/(v?8.6:8.2),i/(v?8.9:t>i?i<500?10.8:9.8:12)),r=t/2-s*3,a=v?i/2+s*2.75:i/2+s*(t>i?i<500?2.5:2.7:2.9)},step(T){b+=T;for(let g of c){let P=ni-1-g.r;(g.y<P||g.v)&&(g.v+=46*T,g.y+=g.v*T,g.y>P&&(g.y=P,g.v=g.v>5?-g.v*.28:0))}for(let g=0;g<ti;g++)M[g]+=(I[g]-M[g])*(1-Math.exp(-9*T));if(u){u.t+=T,n.preview&&u.t>2.6&&L();return}if(!(n.preview||l===-1))return;h+=T,f||=Zv(o,l,R);let v=n.preview?900:e[w],E=performance.now();for(;f.count<v*ue(h/.9)&&performance.now()-E<(n.preview?1.5:9);)f.run(25);I.set(f.share()),C=f.count;let m=f.move;if(m&&l===-1&&(y=m.w/m.n),h>(n.preview?1.15:1.05)&&f.count>=v){let g=m.c;f=null,x(g,l)}},draw(T){let S=g=>a-(ni-1-g)*s,v=g=>r+g*s,E=s*.43;T.lineCap="round";for(let g=0;g<ti;g++){let P=!n.preview&&!u&&l===1&&g===p;T.strokeStyle=P?"rgba(11,12,13,.75)":"rgba(11,12,13,.26)",T.lineWidth=Math.max(1,s*.022),T.beginPath(),T.moveTo(v(g),S(0)-s*.62),T.lineTo(v(g),a+s*.62),T.stroke()}T.strokeStyle=yt,T.lineWidth=Math.max(1,s*.03),T.beginPath(),T.moveTo(r-s*.5,a+s*.62),T.lineTo(r+s*6.5,a+s*.62),T.stroke(),!n.preview&&!u&&l===1&&_(p)>=0&&(T.globalAlpha=.38,$t(T,"steel",v(p),S(0)-s*1.02,E),T.globalAlpha=1);for(let g of c)u?.who&&u.t>.45&&!u.L.some(([P,D])=>P===g.c&&D===g.r)&&(T.globalAlpha=.22),Lt(T,g.who===1?"steel":"black",v(g.c),S(g.y),E),T.globalAlpha=1;let m=a+s*.62+s*.16;for(let g=0;g<ti;g++){let P=M[g];T.fillStyle=P>.02&&P===Math.max(...M)?yt:"rgba(11,12,13,.28)",T.fillRect(v(g)-s*.2,m,s*.4,Math.max(1,P*s*(n.preview?.9:i<500?.5:.85)))}},down(T){if(A=!u,u){u.t>.5&&(L(),n.tell?.("",0));return}p=ue(Math.round((T-r)/s),0,6)},move(T){p=ue(Math.round((T-r)/s),0,6)},up(){A&&!u&&l===1&&x(p,1),A=!1},key(T,S){S&&(T==="ArrowLeft"&&(p=Math.max(0,p-1)),T==="ArrowRight"&&(p=Math.min(6,p+1)),(T==="Enter"||T===" "||T==="ArrowDown")&&(u?L():l===1&&x(p,1)))},read:()=>[`${Math.round(y*100)}%`,C?`chance it wins, after trying ${C.toLocaleString("en-US")} games`:"chance it wins"],restart:L,peek:()=>({drops:c.length,turn:l,over:u?.who,looked:C,level:w})}}var Zl=9.8,Ea=.62,Ta=.62,Id=.6,$l=.6;function Jv(n,e){let[,,t,i,s,r]=n,a=Math.cos(t-s),o=Math.sin(t-s),c=(Id+$l)*Ea,l=$l*Ta*a,f=Ea*a,d=Ta,u=-$l*Ta*r*r*o+(Id+$l)*(Zl*Math.sin(t)-e*Math.cos(t)),p=Ea*i*i*o+Zl*Math.sin(s)-e*Math.cos(s),M=c*d-l*f;return[(u*d-l*p)/M,(c*p-f*u)/M]}var Pd=(n,e)=>{let[t,i]=Jv(n,e);return[n[1],e,n[3],t-n[3]*.05,n[5],i-n[5]*.05]},Yl=(n,e,t)=>{let i=Pd(n,e),s=n.map((a,o)=>a+i[o]*t/2),r=Pd(s,e);return n.map((a,o)=>a+r[o]*t)},Yh=null;function Kv(){if(Yh)return Yh;let n=1/120,e=[0,0,0,0,0,0],t=1e-4,i=e.map(()=>e.slice()),s=[6,.6,30,1,30,1],r=.012;for(let d=0;d<6;d++){let u=e.slice(),p=e.slice();u[d]=t,p[d]=-t;let M=Yl(u,0,n),I=Yl(p,0,n);for(let y=0;y<6;y++)i[y][d]=(M[y]-I[y])/2/t}let a=Yl(e,t,n).map(d=>d/t),o=(d,u)=>d.map(p=>e.map((M,I)=>p.reduce((y,h,b)=>y+h*u[b][I],0))),c=e.map((d,u)=>i.map(p=>p[u])),l=e.map((d,u)=>e.map((p,M)=>u===M?s[u]:0)),f=e;for(let d=0;d<900;d++){let u=l.map(h=>h.reduce((b,C,w)=>b+C*a[w],0)),p=r+a.reduce((h,b,C)=>h+b*u[C],0),M=o(l,i),I=e.map((h,b)=>a.reduce((C,w,A)=>C+w*M[A][b],0));f=I.map(h=>h/p);let y=o(c,M).map((h,b)=>h.map((C,w)=>C-I[b]*f[w]+(b===w?s[b]:0)));l=y.map((h,b)=>h.map((C,w)=>(C+y[w][b])/2))}return Yh=f}function Ld(n){let e=1,t=1,i=100,s,r,a=0,o=0,c=!1,l=0,f=null,d=0,u=0,p=2,M=0,I=0,y=Kv(),h=()=>{s={x:0,v:0,a:.03,p:0,L:1.35,down:0},r=[0,0,.03,0,-.02,0],a=0,c=n.preview,d=0,l=0,u=0,p=2.4};return h(),{size(b,C){e=b,t=C},lanes(){let b=e>t;return n.preview?[null,{cx:e/2,y:t*.74,S:e*.4,half:1}]:b?[{cx:e*.265,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12},{cx:e*.735,y:t*.76,S:Math.min(t*.4,e*.18),half:1.12}]:[{cx:e/2,y:t*.85,S:Math.min(t*.235,e*.38),half:1.12},{cx:e/2,y:t*.44,S:Math.min(t*.2,e*.38),half:1.12}]},step(b){if(M+=b,d&&(d+=b),!n.preview&&!c){s.x+=(l-s.x)*(1-Math.exp(-14*b));return}d||(a+=b),p-=b,p<0&&(u=(Math.random()<.5?-1:1)*(.35+Math.min(.55,a*.012))*(n.preview?.7:1),p=1.6+Math.random()*1.8,r[5]+=u*.55,r[3]+=u*.2,s.p+=u*.34),u*=Math.exp(-3*b),I&&(l=ue(l+I*b*2.6,-1.12,1.12));let C=Math.max(1,Math.round(b*240)),w=b/C,A=.26+.44*sn(0,30,a);for(let R=0;R<C;R++){let L=0;for(let _=0;_<6;_++)L-=y[_]*r[_];if(r=Yl(r,ue(L,-60,60),w),s.down)s.v*=1-5*w,s.p+=Zl*Math.sin(s.a)/s.L*w,Math.abs(s.a)<1.52&&(s.a+=s.p*w);else{let _=ue((l-s.x)*190-s.v*25,-46,46);s.v+=_*w,s.x+=s.v*w,s.p+=(Zl*A*Math.sin(s.a)-_*Math.cos(s.a))/s.L*w-s.p*.12*w,s.a+=s.p*w}}(r.some(R=>!(Math.abs(R)<9))||Math.abs(r[2])>1.2)&&(r=[0,0,.02,0,0,0]),s.L=1.35-.75*sn(4,70,a),!n.preview&&!s.down&&Math.abs(s.a)>1.05&&(s.down=1,d=.001,o=Math.max(o,a),n.tell?.(`${a.toFixed(1)} seconds. Tap to try again`,1e5))},draw(b){let[C,w]=this.lanes(),A=m=>{b.strokeStyle="rgba(11,12,13,.8)",b.lineWidth=1,b.beginPath(),b.moveTo(m.cx-m.half*m.S*1.06,m.y),b.lineTo(m.cx+m.half*m.S*1.06,m.y),b.stroke()},R=(m,g)=>{let P=m.cx+g*m.S,D=m.S*.16;return fs(b,P-D,m.y-m.S*.08,P+D,m.y-m.S*.08,m.S*.15),[P,m.y-m.S*.1]};if(C){A(C);let[m,g]=R(C,s.x),P=s.L*C.S*.86,D=m+Math.sin(s.a)*P,U=Math.min(C.y-C.S*.1,g-Math.cos(s.a)*P);fs(b,m,g,D,U,C.S*.062),$t(b,"steel",D,U,C.S*.135),Zt(b,"You",C.cx,C.y+32,17,yt,"center")}A(w);let[L,_]=R(w,ue(r[0],-1.1,1.1)),x=w.S*(n.preview?1:.98),T=L+Math.sin(r[2])*Ea*x,S=_-Math.cos(r[2])*Ea*x,v=T+Math.sin(r[4])*Ta*x,E=S-Math.cos(r[4])*Ta*x;fs(b,L,_,T,S,w.S*.062),fs(b,T,S,v,E,w.S*.062),$t(b,"steel",T,S,w.S*.075),$t(b,"black",v,E,w.S*.135),n.preview||Zt(b,"The computer",w.cx,w.y+32,17,yt,"center")},down(b){if(d){d>.6&&(h(),c=!0,n.tell?.("",0));return}c=!0,f=b},move(b){let C=this.lanes()[0];C&&f!==null&&(l=ue(l+(b-f)/C.S,-1.12,1.12)),f=b},up(){n.touch&&(f=null)},key(b,C){b==="ArrowLeft"&&(I=C?-1:0),b==="ArrowRight"&&(I=C?1:0),C&&I&&(c=!0),C&&(b===" "||b==="Enter")&&(d&&h(),c=!0)},read:()=>[a.toFixed(1),o?`seconds. Best: ${o.toFixed(1)}`:"seconds"],restart(){h()},peek:()=>({t:a,on:c,over:d,it:r.map(b=>+b.toFixed(3)),a:+s.a.toFixed(3)})}}var Bs=[-1.35,-.75,-.35,0,.35,.75,1.35],jv=Bs.length+1,Aa=6,Zh=(jv+1)*Aa+(Aa+1)*2,xi=5.2,Jl=46;function Kl(n,e,t){let i=n.map(u=>u.slice()),s=260,r=u=>{let p=[0];for(let h=0;h<u.length;h++){let b=u[h],C=u[(h+1)%u.length];p.push(p[h]+Math.hypot(C[0]-b[0],C[1]-b[1]))}let M=p[u.length],I=[],y=0;for(let h=0;h<s;h++){let b=h/s*M;for(;p[y+1]<b;)y++;let C=(b-p[y])/(p[y+1]-p[y]||1),w=u[y],A=u[(y+1)%u.length];I.push([w[0]+(A[0]-w[0])*C,w[1]+(A[1]-w[1])*C])}return[I,M]},a;[i]=r(i);for(let u=0;u<54;u++)i=i.map((p,M)=>{let I=i[(M+s-1)%s],y=i[(M+1)%s];return[(I[0]+p[0]*2+y[0])/4,(I[1]+p[1]*2+y[1])/4]});[i,a]=r(i);let o=1.25,c=Math.ceil(e/o)+1,l=Math.ceil(t/o)+1,f=new Float32Array(c*l).fill(30),d=Math.ceil((xi+3)/o);for(let u=0;u<s;u++){let p=i[u],M=i[(u+1)%s],I=M[0]-p[0],y=M[1]-p[1],h=I*I+y*y||1,b=Math.round(p[0]/o),C=Math.round(p[1]/o);for(let w=Math.max(0,C-d);w<=Math.min(l-1,C+d);w++)for(let A=Math.max(0,b-d);A<=Math.min(c-1,b+d);A++){let R=A*o-p[0],L=w*o-p[1],_=ue((R*I+L*y)/h),x=Math.hypot(R-I*_,L-y*_);x<f[w*c+A]&&(f[w*c+A]=x)}}return{p:i,n:s,all:a,W:e,H:t,at(u,p){if(u/=o,p/=o,u<0||p<0||u>=c-1||p>=l-1)return 30;let M=u|0,I=p|0,y=u-M,h=p-I,b=I*c+M;return(f[b]*(1-y)+f[b+1]*y)*(1-h)+(f[b+c]*(1-y)+f[b+c+1]*y)*h}}}function Dd(n,e){let t=n>=e;return Kl([[.1,.52],[.13,.2],[.32,.13],[.42,.34],[.54,.46],[.64,.22],[.8,.13],[.92,.32],[.86,.6],[.72,.66],[.7,.86],[.5,.87],[.4,.68],[.28,.84],[.13,.8]].map(([s,r])=>t?[s*n,r*e]:[(1-r)*n,s*e]),n,e)}var Qv=n=>Kl([[.12,.52],[.13,.24],[.3,.11],[.48,.2],[.62,.32],[.78,.24],[.9,.38],[.88,.66],[.76,.86],[.52,.88],[.4,.72],[.26,.78],[.15,.7]].map(([e,t])=>[e*n,t*n]),n,n);function ey(n,e,t=5,i){let s=Tt(t),r=new Float32Array(Aa),a=new Float32Array(Bs.length),o=1,c,l=0,f=0,d=null,u=0,p=()=>Float32Array.from({length:Zh},()=>yn(s)*.9),M=h=>{let b=n.p[0],C=n.p[2];return{w:h,x:b[0],y:b[1],a:Math.atan2(C[1]-b[1],C[0]-b[0]),v:6,i:0,went:0,mark:0,idle:0,out:0,feel:new Float32Array(Bs.length)}};c=Array.from({length:e},(h,b)=>M(i?.[b%i.length]||p())),d=c[0];function I(h,b){for(let x=0;x<Bs.length;x++){let T=h.a+Bs[x],S=Math.cos(T),v=Math.sin(T),E=0;for(let m=0;m<16&&E<Jl;m++){let g=xi-n.at(h.x+S*E,h.y+v*E);if(g<.3)break;E+=Math.max(.5,g*.95)}a[x]=Math.min(E,Jl)/Jl}h.feel.set(a);let C=h.w,w=0;for(let x=0;x<Aa;x++){let T=C[w++];for(let S=0;S<Bs.length;S++)T+=C[w++]*a[S]*2.4;T+=C[w++]*h.v/30,r[x]=Math.tanh(T)}let A=C[w++],R=C[w++];for(let x=0;x<Aa;x++)A+=C[w++]*r[x],R+=C[w++]*r[x];A=Math.tanh(A),R=Math.tanh(R+.4),h.v=ue(h.v+((R>0?R*20:R*34)-h.v*.42)*b,0,40),h.a+=A*3.1*b*Math.min(1,h.v/7),h.x+=Math.cos(h.a)*h.v*b,h.y+=Math.sin(h.a)*h.v*b;let L=0,_=1e9;for(let x=-4;x<=7;x++){let T=n.p[(h.i+x+n.n)%n.n],S=(T[0]-h.x)**2+(T[1]-h.y)**2;S<_&&(_=S,L=x)}h.i=(h.i+L+n.n)%n.n,h.went+=L,h.went>h.mark+1?(h.mark=h.went,h.idle=0):h.idle+=b,(n.at(h.x,h.y)>xi-.7||h.idle>2.2)&&(h.out=.001)}function y(){c.sort((w,A)=>A.went-w.went);let h=c.slice(0,Math.max(4,e*.16|0)),b=h.slice(0,Math.max(2,e*.07|0)).map(w=>w.w),C=h[0].went<n.n*.9;for(;b.length<e;){if(b.length>e*.94&&C){b.push(p());continue}let w=h[s()*s()*h.length|0].w,A=h[s()*h.length|0].w,R=new Float32Array(Zh),L=s()<.4,_=s()<.5?.1:.35;for(let x=0;x<Zh;x++)R[x]=(L&&s()<.5?A[x]:w[x])+(s()<.3?yn(s)*_:0);b.push(R)}o++,l=0,f=0,c=b.map(M),d=c[0]}return{step(h){l+=h;let b=0;for(let C of c){if(C.out){C.out+=h;continue}I(C,h),C.out||b++,C.went>f&&(f=C.went,C!==d&&(d.out||C.went>d.went+4)&&(d=C))}u=Math.max(u,f/n.n),(!b||l>34||f>n.n*3)&&y()},get gen(){return o},get cars(){return c},get lead(){return d},get laps(){return f/n.n},get ever(){return u},brains:h=>c.slice().sort((b,C)=>C.went-b.went).slice(0,h).map(b=>b.w)}}function Fd(n){let e=1,t=1,i=1,s=160,r=100,a=null,o=null,c=null,l=1,f=null,d=n.preview?1:2,u=null,p=null,M=h=>{a=h,o=ey(a,n.preview||n.touch?36:48,7,u),I()};function I(){c=document.createElement("canvas"),c.width=e*l,c.height=t*l;let h=c.getContext("2d");h.scale(i*l,i*l),h.lineJoin=h.lineCap="round",h.beginPath(),a.p.forEach(([A,R],L)=>L?h.lineTo(A,R):h.moveTo(A,R)),h.closePath(),h.shadowColor="rgba(12,13,18,.20)",h.shadowBlur=16*l,h.shadowOffsetX=5*l,h.shadowOffsetY=7*l,h.strokeStyle="#fff",h.lineWidth=xi*2,h.stroke(),h.shadowColor="transparent",h.strokeStyle="rgba(11,12,13,.13)",h.lineWidth=.22,h.setLineDash([1.6,2.4]),h.stroke(),h.setLineDash([]);let[b,C]=[a.p[1],a.p[3]],w=Math.atan2(C[1]-b[1],C[0]-b[0]);h.save(),h.translate(...b),h.rotate(w),h.fillStyle=yt,h.fillRect(-.18,-xi,.36,xi*2),h.restore()}function y(h,b,C){h.save(),h.translate(b.x,b.y),h.rotate(b.a),n.preview&&h.scale(1.5,1.5),h.fillStyle=C,h.beginPath(),h.roundRect?h.roundRect(-1.75,-.95,3.5,1.9,.85):h.rect(-1.75,-.95,3.5,1.9),h.fill(),h.fillStyle="rgba(255,255,255,.42)",h.fillRect(.25,-.6,.55,1.2),h.restore()}return{size(h,b,C){let w=h/b,A=e/t;e=h,t=b,l=C;let R=n.preview?0:1,L=n.preview?Math.max(0,(t-e)/2):t>e?118:70,_=R*50,x=e,T=t-L-_;!a||Math.abs(w-A)>.02?(r=x>=T?100:100*T/x,s=x>=T?100*x/T:100,n.preview&&(s=r=96),p=null,i=x/s,this.top=L,M(n.preview?Qv(96):Dd(s,r))):(i=x/s,I()),this.top=L},step(h){let b=n.preview?3:d;for(let C=0;C<b;C++)o.step(Math.min(h,1/50))},draw(h){h.save(),h.translate(0,this.top),h.drawImage(c,0,0,e,t),h.scale(i,i);for(let C of o.cars)C.out&&(h.globalAlpha=ue(.3-C.out*.05,.07,.3),y(h,C,yt));h.globalAlpha=1;let b=o.lead;b&&!b.out&&(h.strokeStyle="rgba(11,12,13,.55)",h.lineWidth=.2,Bs.forEach((C,w)=>{let A=b.feel[w]*Jl;h.beginPath(),h.moveTo(b.x,b.y),h.lineTo(b.x+Math.cos(b.a+C)*A,b.y+Math.sin(b.a+C)*A),h.stroke()}));for(let C of o.cars)!C.out&&C!==b&&y(h,C,yt);b&&!b.out&&y(h,b,Pt),f&&(h.strokeStyle="rgba(11,12,13,.12)",h.lineWidth=xi*2,h.lineCap=h.lineJoin="round",h.beginPath(),f.forEach(([C,w],A)=>A?h.lineTo(C,w):h.moveTo(C,w)),h.stroke()),h.restore()},down(h,b){f=[[h/i,(b-this.top)/i]]},move(h,b){if(!f)return;let C=f[f.length-1],w=[ue(h/i,xi+1,s-xi-1),ue((b-this.top)/i,xi+1,r-xi-1)];Math.hypot(w[0]-C[0],w[1]-C[1])>1.5&&f.push(w)},up(){let h=f;if(f=null,!h)return;let b=0;for(let C=1;C<h.length;C++)b+=Math.hypot(h[C][0]-h[C-1][0],h[C][1]-h[C-1][1]);b>110?(p=h.slice(1),M(Kl(p,s,r)),n.tell?.("New road. They start again from nothing",4e3)):b>8&&n.tell?.("Draw a longer loop",2500)},more:()=>[[`Speed ${d}\xD7`,()=>{d=d===2?8:d===8?1:2}]],read:()=>[o.gen,`${o.gen===1?"generation":"generations"}. Best run: ${o.laps.toFixed(1)} laps`],restart(){M(p?Kl(p,s,r):Dd(s,r))},peek:()=>({gen:o.gen,laps:o.laps,ever:o.ever})}}var ty=[[0,1,.62],[0,2,.5],[2,3,.5],[0,4,.5],[4,5,.5]],Ra=[2.2,1.6,.6,.45,.6,.45],Jh=15,Ca=12,kd=4,Iw=(Jh+1)*Ca+(Ca+1)*kd,qi=240,ny=(n,e)=>{let t=n<0?-n:n,i=e<0?-e:e,s=(t<i?t:i)/((t>i?t:i)||1),r=s*s,a=((-.0464964749*r+.15931422)*r-.327622764)*r*s+s;return i>t&&(a=1.57079637-a),n<0&&(a=3.14159274-a),e<0?-a:a},zs=n=>n>3.14159265?n-6.2831853:n<-3.14159265?n+6.2831853:n,Nd=n=>(n=(n-Math.floor(n))*2-1,4*n*(1-(n<0?-n:n))),Ud=n=>n/(1+(n<0?-n:n));function Od(n){let e=[0,.02,.12,.02,-.1,-.2],t=[.97,1.59,.485,0,.49,0],i=e.slice(),s=t.slice(),r=new Float64Array(6),a=new Float64Array(6),o=new Float64Array(Jh),c=new Float64Array(Ca),l=[0,0,0,0],f=[0,0],d=0,u=0,p=!1,M=[0,0,0,0,0],I=0,y=1/qi,h=(A,R)=>ny(e[R]-e[A],t[R]-t[A]),b=(A,R,L)=>{let _=e[R]-e[A],x=t[R]-t[A],T=_*_+x*x,S=L/T;r[R]-=x*S,a[R]+=_*S,r[A]+=x*S,a[A]-=_*S};function C(A){let R=(e[0]-i[0])*qi,L=(t[0]-s[0])*qi,[_,x,T,S,v]=A,E=qi/4,m=0;o[0]=_*2,o[1]=zs(_-M[0])*E*.25,o[2]=(t[0]-.9)*4,o[3]=R*.6,o[4]=L*.5,o[5]=x,o[6]=T,o[7]=S,o[8]=v,o[9]=(x-M[1])*E*.1,o[10]=(S-M[3])*E*.1,o[11]=f[0],o[12]=f[1],o[13]=Nd(d*1.35),o[14]=Nd(d*1.35+.25);for(let g=0;g<Ca;g++){let P=n[m++];for(let D=0;D<Jh;D++)P+=n[m++]*o[D];c[g]=Ud(P)*1.6}for(let g=0;g<kd;g++){let P=n[m++];for(let D=0;D<Ca;D++)P+=n[m++]*c[D];l[g]=Ud(P)}for(let g=0;g<5;g++)M[g]=A[g]}function w(){let A=zs(h(0,1)-1.57079637),R=h(0,2),L=h(2,3),_=h(0,4),x=h(4,5),T=zs(R+1.57079637-A),S=zs(L-R),v=zs(_+1.57079637-A),E=zs(x-_);u%4===0&&C([A,T,S,v,E]);for(let F=0;F<6;F++)r[F]=0,a[F]=-9.8*Ra[F];let m=(F,O,k,W,G,H,q)=>{let Q=zs(k-W)*qi,z=G*(O-k)-H*Q;return z=z>q?q:z<-q?-q:z,I+=(z<0?-z:z)*(Q<0?-Q:Q)*y,z},g=m(0,.25+l[0]*1.1,T,w.h1??T,70,3.2,34),P=m(1,-.55+l[1]*.75,S,w.k1??S,60,2.4,28),D=m(2,.25+l[2]*1.1,v,w.h2??v,70,3.2,34),U=m(3,-.55+l[3]*.75,E,w.k2??E,60,2.4,28);w.h1=T,w.k1=S,w.h2=v,w.k2=E,b(0,2,g-P),b(0,1,-(g+D)),b(2,3,P),b(0,4,D-U),b(4,5,U);for(let F=0;F<6;F++){let O=e[F]+(e[F]-i[F])*.9995+r[F]/Ra[F]*y*y,k=t[F]+(t[F]-s[F])*.9995+a[F]/Ra[F]*y*y;i[F]=e[F],s[F]=t[F],e[F]=O,t[F]=k}f[0]=f[1]=0;for(let F=0;F<7;F++){for(let[O,k,W]of ty){let G=e[k]-e[O],H=t[k]-t[O],q=Math.sqrt(G*G+H*H)||1e-6,Q=1/Ra[O],z=1/Ra[k],X=(q-W)/q/(Q+z);e[O]+=G*X*Q,t[O]+=H*X*Q,e[k]-=G*X*z,t[k]-=H*X*z}for(let O=0;O<6;O++)if(t[O]<0){let k=-t[O];t[O]=0;let W=e[O]-i[O],G=k*1.1+12e-5;e[O]=W>G?e[O]-G:W<-G?e[O]+G:i[O],s[O]<0&&(s[O]=0),O===3&&(f[0]=1),O===5&&(f[1]=1)}}d+=y,u++,(t[0]<.52||t[1]<t[0]+.12)&&(p=!0)}return{x:e,y:t,step:w,shove(A){i[0]-=A/qi,i[1]-=A*1.2/qi},get t(){return d},get down(){return p},get work(){return I}}}var Bd=[[0,[-.011,.125,-.161,-.469,.076,.334,-.391,-.358,-.397,.352,-.119,.21,-.164,-.136,.117,.193,.074,-.064,.039,-.006,.133,-.189,-.126,.115,.487,-.226,.019,-.268,-.093,.419,.652,.248,.207,.278,.056,.157,-.621,.103,.153,.136,-.234,-.323,-.019,-.108,-.08,-.527,-.242,.109,-.239,.076,.249,.184,-.153,-.342,.353,.103,.055,-.077,-.071,.34,.045,-.276,.103,.011,-.204,-.001,-.238,.219,.171,.044,-.272,-.155,-.198,.204,.315,-.177,-.096,-.322,.179,.314,.042,.154,-.04,.128,-.176,-.009,-.288,.007,-.319,.035,-.26,-.224,.024,.036,-.142,.604,.125,.021,.015,.218,-.283,.548,-.215,-.256,.068,-.006,.001,-.263,.297,-.1,-.298,-.036,.031,.068,-.44,.28,-.027,-.104,-.297,.117,-.215,.032,.165,.095,-.312,.05,-.228,-.167,-.199,.18,-.116,.041,.185,.411,.239,-.316,.068,-.018,-.08,.125,.036,-.026,-.481,.08,-.412,.09,.03,-.454,.424,.081,.284,-.121,-.136,.441,.091,-.081,-.486,-.058,.123,.063,.034,-.169,-.11,.01,.214,-.096,-.025,-.212,-.066,.177,.199,.132,-.022,-.225,.45,-.558,.138,-.044,-.102,.081,.232,.034,-.078,.036,.164,.071,.321,.113,-.226,.22,.073,.098,.118,-.245,-.1,.213,.102,-.011,-.158,-.072,-.26,.242,.09,.023,.207,.117,.236,.093,-.223,-.164,.078,.523,-.057,-.017,-.03,-.465,-.119,.352,.014,-.007,-.024,-.331,-.042,.022,-.215,-.169,.765,-.008,-.056,-.119,-.162,-.224,-.068,.254,.023,.293,.492,.368,.36,.119,-.037,.364,.063,.021]],[5,[-.087,.148,-.16,-.349,.087,.19,-.508,-.531,-.368,.515,-.163,.298,-.264,-.234,.198,.065,.04,-.045,.067,-.165,.155,-.156,-.168,.091,.464,-.217,.021,-.13,-.069,.267,.719,.267,.36,.38,.008,.034,-.573,.237,.314,.07,-.254,-.228,.061,-.051,-.174,-.409,-.258,.023,-.169,.164,.274,.313,-.025,-.24,.304,.093,.065,-.042,-.229,.199,.113,-.157,-.026,-.103,-.074,.102,-.128,.161,.155,-.095,-.208,-.178,-.079,.066,.224,-.215,.069,-.296,.155,.437,.03,.221,.069,.069,-.223,.095,-.315,.092,-.284,.024,-.178,-.081,.023,.094,-.279,.736,.159,.15,.075,.148,-.235,.62,-.073,-.301,-.084,-.132,.072,-.313,.19,-.03,-.242,.011,-.105,.111,-.523,.374,.027,-.17,-.412,.059,-.189,.143,.126,.143,-.218,-.096,-.07,-.194,-.267,.134,-.036,.119,.136,.458,.234,-.323,.07,.041,-.017,.073,-.066,-.157,-.564,.048,-.246,.131,.157,-.576,.522,.239,.161,-.18,-.275,.34,.032,.054,-.332,.034,.049,.07,.069,-.301,-.174,.124,.192,-.013,-.034,-.344,.019,.052,.231,.097,.152,-.088,.59,-.504,.135,-.037,-.174,.097,.201,.006,-.114,-.071,.208,.198,.284,.085,-.144,.275,.187,.172,.263,-.398,-.008,.068,.044,-.143,-.1,.1,-.239,.308,-.034,-.056,.179,.027,.382,-.062,-.098,-.083,.033,.418,-.074,-.043,.094,-.482,.045,.22,-.152,.113,.002,-.428,.034,-.038,-.171,-.086,.894,.081,-.148,-.064,-.205,-.156,-.028,.145,.169,.315,.336,.537,.411,.084,.086,.233,-.051,-.08]],[20,[-.135,-.015,-.017,-.412,-.086,.076,-.474,-.58,-.216,.591,-.184,.527,-.216,-.315,.268,-.067,.091,.028,.172,-.279,.014,-.111,-.186,.197,.611,-.223,.111,-.049,-.21,.032,.524,.199,.649,.484,.045,-.103,-.691,.284,.43,-.157,-.163,-.09,-.031,-.037,-.041,-.449,-.408,.047,-.031,.166,.237,.31,.073,-.243,.418,-.055,-.082,.108,-.266,.191,.148,-.136,-.281,-.04,.075,.027,-.195,-.106,.231,-.378,-.182,-.167,.028,-.088,.301,-.421,.101,-.286,.105,.61,.098,.441,.303,-.107,-.254,.198,-.122,.187,-.15,.05,-.056,.013,-.103,.231,-.578,.836,.115,.259,-.123,.104,-.308,.576,.035,-.5,-.143,-.293,.107,-.464,-.053,.082,-.383,.345,-.127,-.078,-.438,.307,.165,-.136,-.421,.132,-.222,.317,.295,.14,-.212,-.205,.144,.02,-.09,.14,-.058,.007,.085,.399,.248,-.452,.039,.055,-.02,.055,-.209,-.092,-.848,.093,.144,.146,.107,-.688,.571,.432,.338,-.315,-.41,.208,-.091,-.021,-.043,.189,.032,.002,-.044,-.294,-.051,.221,.215,-.022,.033,-.38,.084,.104,.364,.27,.312,.011,.599,-.549,.011,-.019,-.185,.051,-.053,-.17,-.182,-.099,.156,.311,.264,.309,-.182,.412,.055,.181,.285,-.295,-.164,-.09,-.075,-.285,.161,.395,-.305,.505,.014,-.298,.268,-.266,.664,.048,-.175,.125,.151,.197,-.223,.165,.133,-.52,.336,.083,-.243,.056,-.177,-.54,-.032,-.106,.142,-.073,.932,.109,-.261,.081,-.269,-.129,-.259,-.269,.464,.207,.393,.873,.443,-.074,.127,.208,-.335,.118]],[160,[.177,-.13,.575,.045,-.149,-.033,-.441,-.09,-.517,1.004,.034,.378,.338,-1.025,.4,-1.264,.108,.153,-.119,.457,.174,-.143,-.745,-.183,.421,.073,.187,.777,.052,-.07,.691,-.504,1.597,.276,-.438,-.565,-.898,.662,.567,-.835,.276,.029,.471,.238,-.197,-.683,-.521,-.231,-.378,.321,.255,.054,-.17,-.896,.263,-.682,.355,-.16,-.141,.16,.963,-.553,.56,.071,.031,.042,.133,-.164,.413,-.885,.001,.047,.247,.491,.089,-.131,.051,-.373,.024,.482,.563,.539,.616,-.612,.119,-.069,-.561,.709,-.39,-.116,.229,-.697,-.367,.437,-1.261,.689,-.544,.869,.57,.429,-.092,1.005,.611,-.336,.482,-.345,.007,-.825,-.287,.227,-.429,1.036,-.593,-.541,-.488,-.286,.547,-.191,-1.089,.341,-.213,.446,.043,.368,-.513,-.62,.566,1.013,-.047,.378,.233,.14,-.311,.624,-.17,.296,-.172,.149,.04,-.497,-.413,.363,-.69,.251,-.089,.719,.149,-1.014,.959,.39,.779,-.44,-.747,-.036,-.366,-.549,.192,.55,.626,.586,-.192,-.635,.395,.468,.041,.169,-.324,-.721,-.104,-.149,.158,-.148,-.638,-.533,.977,-.555,-.029,-.699,-.444,.232,-.365,-.228,-.403,.089,.161,.919,.79,1.173,-.453,.47,-.369,-.175,-.14,-.018,-.229,.186,.131,-.089,.292,.826,-.531,.564,.718,-1.094,.406,-.895,.727,.824,-1.037,.199,.614,.516,-.381,1.254,-.317,-1.145,.624,-.026,.099,.466,-.088,-.645,-.047,.583,-.114,-.101,.838,.428,.149,.255,-.047,.347,-.99,-.845,.39,.045,.826,1.374,.775,.51,.467,.157,-.633,-.599]]];function zd(n){let e=1,t=1,i=[],s=0,r=["No practice","5 rounds","20 rounds","160 rounds"],a=n.preview?[3]:[0,1,2,3],o=l=>({k:l,b:Od(Bd[l][1]),cam:0,fell:0,best:0,over:0,falls:0});i=a.map(o);function c(l,f,d,u){let p=A=>[f.x[A]*d,-f.y[A]*d],[M,I]=p(0),[y,h]=p(1),b=(A,R,L,_)=>fs(l,...p(A),...p(R),L*u,_);b(0,4,.105*d,"#2b2d30"),b(4,5,.085*d,"#2b2d30");let C=it(M,y,.8),w=it(I,h,.8);fs(l,M,I,C,w,.17*d*u),b(0,2,.115*d,Pt),b(2,3,.092*d,Pt),$t(l,"black",y+(y-M)*.12,h+(h-I)*.12,.125*d*u)}return{size(l,f){e=l,t=f},step(l){for(let f of i){let d=Math.round(l*qi);for(let u=0;u<d;u++)(!f.b.down||f.fell<.7)&&f.b.step();if(f.b.down&&(f.fell+=l),f.best=Math.max(f.best,f.b.x[0]),f.cam+=(f.b.x[0]-f.cam)*(1-Math.exp(-6*l)),f.fell>1.8||f.b.x[0]>400){let u=f.falls+1,p=f.best;Object.assign(f,o(f.k)),f.falls=u,f.best=p}}},draw(l){let f=i.length,d=n.preview?0:t>e?118:Math.min(96,t*.2),u=t-d-(n.preview?0:54),p=u/f,M=n.preview?t*.36:Math.min(p*.46,e*.2);i.forEach((I,y)=>{let h=d+p*(y+1)-(n.preview?t*.2:p*.12),b=n.preview?e*.5:e>t?e*.56:e*.6;l.save(),l.beginPath(),l.rect(0,d+p*y-M*.3,e,p+M*.4),l.clip(),l.strokeStyle="rgba(11,12,13,.8)",l.lineWidth=1,l.beginPath(),l.moveTo(0,h),l.lineTo(e,h),l.stroke();let C=Math.floor(I.cam-b/M)-1,w=I.cam+(e-b)/M+1;l.strokeStyle="rgba(11,12,13,.4)";for(let A=Math.max(0,C);A<w;A++){let R=b+(A-I.cam)*M;l.beginPath(),l.moveTo(R,h),l.lineTo(R,h+(A%5?4:9)),l.stroke(),A%5===0&&!n.preview&&p>84&&Zt(l,A+" m",R+5,h+14,12)}if(l.translate(b+(I.b.x[0]-I.cam)*M-I.b.x[0]*M,h),c(l,I.b,M,1),l.restore(),!n.preview){let A=e>700?ue(e*.024,18,40):18,R=`${Math.max(0,I.b.x[0]).toFixed(1)} m`;p<90?(Zt(l,r[I.k],A,h-11,17,yt),Zt(l,R,A+96,h-11,15)):(Zt(l,r[I.k],A,h-p*.3,p>110?22:17,yt),Zt(l,R,A,h-p*.3+(p>110?24:19),15))}})},down(l,f){if(n.preview)return;let d=t>e?118:Math.min(96,t*.2),u=ue(Math.floor((f-d)/((t-d-54)/i.length)),0,i.length-1);i[u].b.shove(l>e*.56?-1.3:1.3)},key(l,f){if(f&&(l===" "||l==="Enter"))for(let d of i)d.b.shove(1.3)},read:()=>null,restart(){i=a.map(o)},peek:()=>i.map(l=>[l.k,+l.b.x[0].toFixed(1),l.falls])}}var Hd=5,iy=.5,sy=.5,jl=1024/6.2831853,Vd=Float32Array.from({length:1024},(n,e)=>Math.cos(e/jl)),Gd=Float32Array.from({length:1024},(n,e)=>Math.sin(e/jl));function Wd(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d,u,p=0,M=[],I=null,y=1,h=0,b=Tt(9),C=()=>(e>t*1.2?[[.22,.34],[.36,.74],[.52,.26],[.66,.7],[.8,.32],[.13,.72],[.89,.76]]:[[.24,.2],[.76,.16],[.5,.42],[.17,.6],[.83,.56],[.34,.86],[.72,.84]]).map(([T,S])=>[T*e,S*t]);function w(){o.fill(0);for(let T=0;T<p;T++)A(T);R()}function A(T){f[T]=2+b()*(r-5),d[T]=2+b()*(a-5),u[T]=b()*1024}function R(){for(let T=0;T<a;T++)for(let S=0;S<r;S++){let v=Math.max(0,1-Math.min(S,r-1-S)/20),E=Math.max(0,1-Math.min(T,a-1-T)/20);l[T*r+S]=-26*(v*v+E*E)}for(let[T,S]of M){let v=T/y,E=S/y;for(let m=Math.max(0,E-90|0);m<Math.min(a,E+90);m++)for(let g=Math.max(0,v-90|0);g<Math.min(r,v+90);g++)l[m*r+g]+=1.5*Math.exp(-Math.hypot(g-v,m-E)/25)}}function L(){let T=.10055555555555556;for(let v=1;v<a-1;v++){let E=v*r,m=o[E-r]+o[E]+o[E+r],g=o[E-r+1]+o[E+1]+o[E+r+1];for(let P=1;P<r-1;P++){E++;let D=o[E-r+1]+o[E+1]+o[E+r+1];c[E]=(m+g+D)*T,m=g,g=D}}let S=o;o=c,c=S}let _=(T,S,v)=>{v&=1023;let E=T+Vd[v]*Hd|0,m=S+Gd[v]*Hd|0;if(E<1||m<1||E>=r-1||m>=a-1)return-40;let g=m*r+E;return o[g]+l[g]};function x(){let T=iy*jl|0,S=sy*jl;for(let v=p*.002;v>0;v--)(v>=1||b()<v)&&A(b()*p|0);for(let v=0;v<p;v++){let E=u[v]|0,m=f[v],g=d[v],P=_(m,g,E),D=_(m,g,E-T),U=_(m,g,E+T);P<D||P<U?E+=D>U?-S:D<U||b()<.5?S:-S:E+=(b()-.5)*26,E&=1023;let F=m+Vd[E]*.95,O=g+Gd[E]*.95;(F<1||O<1||F>=r-1||O>=a-1)&&(E=b()*1024|0,F=m,O=g),f[v]=F,d[v]=O,u[v]=E;let k=(O|0)*r+(F|0);o[k]=Math.min(2,o[k]+.8)}for(let v of M){let E=v[0]/y|0,m=v[1]/y|0;for(let g=-3;g<=3;g++)for(let P=-3;P<=3;P++)if(P*P+g*g<10&&E+P>0&&E+P<r&&m+g>0&&m+g<a){let D=(m+g)*r+E+P;o[D]=Math.min(6,o[D]+1.2)}}}return{size(T,S,v){let E=n.preview?0:S>T?140:84,m=!n.preview&&S<500?34:0,g=e,P=t,D=r&&Math.abs(T-e)+Math.abs(S-E-m-t)<4;if(e=T,t=S-E-m,i=E,s=v,D)return;let U=n.preview?34e3:n.touch?46e3:92e3;y=Math.sqrt(e*t/U),r=Math.ceil(e/y)+1,a=Math.ceil(t/y)+1,o=new Float32Array(r*a),c=new Float32Array(r*a),l=new Float32Array(r*a),p=U*.092|0,f=new Float32Array(p),d=new Float32Array(p),u=new Float32Array(p),I?.dispose(),I=Qn(r,a),M=M.length?M.map(([F,O])=>[F/g*e,O/P*t]):C(),w()},step(){h++,x(),L(),n.preview&&h%1500===0&&w()},draw(T){let S=I.v;for(let v=0;v<S.length;v++){let E=o[v];S[v]=E/(E+1.1)}I.paint(T,0,i,r*y,a*y,s,{deep:y*3.4,lo:.26,hi:.66,far:y*2.8});for(let[v,E]of M)Lt(T,"steel",v,E+i,n.preview?e*.024:n.touch?10:12)},down(T,S){S-=i;let v=M.findIndex(E=>Math.hypot(E[0]-T,E[1]-S)<24);v>=0&&M.length>2?M.splice(v,1):v<0&&M.length<24&&M.push([ue(T,26,e-26),ue(S,26,t-26)]),R()},read:()=>[M.length,"pieces of food"],restart(){M=C(),w()},dispose(){I?.dispose()},peek:()=>({n:p,nx:r,ny:a,food:M.length})}}var ht=72,jh=24,Li=jh*2,At=32,qd=160,ds=Li*At+At+At*At+At+At+1,ry={star:[Array.from({length:11},(n,e)=>{let t=-Math.PI/2+e*Math.PI/5,i=e%2?.17:.4;return[.5+Math.cos(t)*i,.53+Math.sin(t)*i]})],spiral:[Array.from({length:90},(n,e)=>{let t=e/89,i=t*14;return[.5+Math.cos(i)*t*.37,.5+Math.sin(i)*t*.37]})],face:[Array.from({length:41},(n,e)=>[.5+Math.cos(e/40*6.283)*.36,.5+Math.sin(e/40*6.283)*.36]),[[.38,.4],[.38,.45]],[[.62,.4],[.62,.45]],Array.from({length:15},(n,e)=>{let t=.5+e/14*2.14;return[.5+Math.cos(t)*.19,.51+Math.sin(t)*.17]})],k:[[[.3,.16],[.3,.84]],[[.72,.18],[.32,.55]],[[.45,.44],[.74,.84]]]};function Kh(n){let e=Tt(n),t=new Float32Array(ds),i=new Float32Array(ds),s=new Float32Array(ds),r=new Float32Array(ds),a=Float32Array.from({length:jh*2},()=>yn(e)*5.2),o=new Float32Array(Li),c=new Float32Array(At),l=new Float32Array(At),f=new Float32Array(At),d=new Float32Array(At),u=Li*At+At,p=u+At*At+At,M=0;for(let h=0;h<Li*At;h++)t[h]=yn(e)*.2;for(let h=0;h<At*At;h++)t[u+h]=yn(e)*.25;for(let h=0;h<At;h++)t[p+h]=yn(e)*.2;t[ds-1]=-1.5;function I(h,b){h=h*2-1,b=b*2-1;for(let w=0;w<jh;w++){let A=a[w*2]*h+a[w*2+1]*b;o[w*2]=Math.sin(A),o[w*2+1]=Math.cos(A)}for(let w=0;w<At;w++){let A=t[Li*At+w],R=w*Li;for(let L=0;L<Li;L++)A+=t[R+L]*o[L];c[w]=A>0?A:A*.05}let C=t[ds-1];for(let w=0;w<At;w++){let A=t[u+At*At+w],R=u+w*At;for(let L=0;L<At;L++)A+=t[R+L]*c[L];l[w]=A>0?A:A*.05,C+=t[p+w]*l[w]}return 1/(1+Math.exp(-C))}function y(h,b){r.fill(0);for(let R=0;R<qd;R++){let L,_,x;b.length&&R%3===0?(x=b[e()*b.length|0],L=x%ht,_=x/ht|0):(L=e()*ht|0,_=e()*ht|0,x=_*ht+L);let T=(I((L+.5)/ht,(_+.5)/ht)-h[x])/qd;f.fill(0);for(let S=0;S<At;S++){let v=T*t[p+S]*(l[S]>0?1:.05);r[p+S]+=T*l[S],r[u+At*At+S]+=v;let E=u+S*At;for(let m=0;m<At;m++)r[E+m]+=v*c[m],f[m]+=v*t[E+m]}r[ds-1]+=T;for(let S=0;S<At;S++){let v=f[S]*(c[S]>0?1:.05);r[Li*At+S]+=v;let E=S*Li;for(let m=0;m<Li;m++)r[E+m]+=v*o[m]}}M++;let C=1-.9**M,w=1-.995**M,A=.006/(1+M/1500);for(let R=0;R<ds;R++)i[R]=i[R]*.9+r[R]*.1,s[R]=s[R]*.995+r[R]*r[R]*.005,t[R]-=A*i[R]/C/(Math.sqrt(s[R]/w)+1e-7)}return{ask:I,teach:y,get t(){return M}}}function Xd(n){let e=1,t=1,i=1,s=[],r,a=new Float32Array(ht*ht),o=[],c=0,l=new Float32Array(ht*ht),f=new Float32Array(ht*ht),d=0,u=null,p=!1,M=0,I=0,y=3,h=Qn(ht,ht),b=["star","spiral","face","k"],C=document.createElement("canvas");C.width=C.height=ht;let w=C.getContext("2d",{willReadFrequently:!0});function A(){w.clearRect(0,0,ht,ht),w.save(),w.scale(ht,ht);for(let S of s)gi(w,S.length>1?S:[S[0],[S[0][0]+.002,S[0][1]]],"#000",.085);w.restore();let T=w.getImageData(0,0,ht,ht).data;o=[];for(let S=0;S<ht*ht;S++)a[S]=T[S*4+3]/255,a[S]>.4&&o.push(S)}let R=new Float32Array(ht*ht),L=(T,S)=>{for(let v=0;v<ht;v++)for(let E=0;E<ht;E++){let m=v*ht+E,g=E?-1:0,P=E<ht-1?1:0,D=v?-ht:0,U=v<ht-1?ht:0;S[m]=(T[m]*4+(T[m+g]+T[m+P]+T[m+D]+T[m+U])*2+T[m+g+D]+T[m+P+D]+T[m+g+U]+T[m+P+U])/16}},_=T=>{s=ry[T].map(S=>S.map(v=>v.slice())),A(),r=Kh(y++),l.fill(0),I=0},x=()=>{let T=0,S=0;for(let v=0;v<ht*ht;v++){let E=l[v]>.5,m=a[v]>.5;E&&m&&T++,(E||m)&&S++}d=S?T/S:0};return _(n.preview?"star":"k"),p=!0,{size(T,S,v){e=T,t=S,i=v},boxes(){if(n.preview)return[null,[0,0,e]];let T=e>t,S=T?Math.min(t-190,e*.4):Math.min(e-48,(t-276)/2);return T?[[e/2-S-14,(t-S)/2+16,S],[e/2+14,(t-S)/2+16,S]]:[[(e-S)/2,152,S],[(e-S)/2,152+S+40,S]]},step(T){I+=T;let S=performance.now(),v=n.preview?1.6:7,E=n.preview?1:6;if(!u)for(let D=0;D<E&&performance.now()-S<v;D++)r.teach(a,o);let m=n.preview?7:14;for(let D=0;D<m;D++){let U=c;for(let F=0;F<ht;F++)l[U*ht+F]=r.ask((F+.5)/ht,(U+.5)/ht);c=(c+1)%ht,c||x()}let g=h.v,P=1-Math.exp(-10*T);for(let D=0;D<ht*ht;D++)f[D]+=(l[D]-f[D])*P;L(f,R),L(R,g),L(g,R),L(R,g),n.preview&&I>11&&_(b[++M%b.length])},draw(T){let[S,v]=this.boxes();if(S){for(let[E,m,g]of[S,v])T.fillStyle="#ebebe8",T.fillRect(E,m,g,g);T.save(),T.beginPath(),T.rect(S[0],S[1],S[2],S[2]),T.clip(),T.translate(S[0],S[1]),T.scale(S[2],S[2]);for(let E of s)gi(T,E.length>1?E:[E[0],[E[0][0]+.002,E[0][1]]],Pt,.085);T.restore(),Zt(T,"Yours. Draw here",S[0],S[1]+S[2]+26,16,yt),Zt(T,"The network\u2019s",v[0],v[1]+v[2]+26,16,yt)}h.paint(T,v[0],v[1],v[2],v[2],i,{deep:v[2]*.044,lo:.36,hi:.98,far:v[2]*.03})},down(T,S){let[v,E,m]=this.boxes()[0];T<v||S<E||T>v+m||S>E+m||(p&&(s=[],p=!1,r=Kh(y++)),u=[[(T-v)/m,(S-E)/m]],s.push(u),A())},move(T,S){if(!u)return;let[v,E,m]=this.boxes()[0],g=[ue((T-v)/m),ue((S-E)/m)],P=u[u.length-1];Math.hypot(g[0]-P[0],g[1]-P[1])>.008&&(u.push(g),A())},up(){u=null},read:()=>[`${Math.round(d*100)}%`,`match after ${r.t.toLocaleString("en-US")} lessons`],restart(){s=[],A(),r=Kh(y++),p=!1},redo:"Clear",dispose(){h.dispose()},peek:()=>({match:d,t:r.t})}}function ay(n){let e=n*n,t=Array.from({length:e},(d,u)=>{let p=u%n,M=u/n|0,I=[];return p&&I.push(u-1),p<n-1&&I.push(u+1),M&&I.push(u-n),M<n-1&&I.push(u+n),I}),i=new Int32Array(e),s=new Int16Array(e),r=new Int16Array(e),a=0;function o(d,u,p){let M=d[u];a+=2;let I=1,y=0;for(s[0]=u,i[u]=a;I;){let h=t[s[--I]];for(let b=0;b<h.length;b++){let C=h[b];if(i[C]>=a)continue;let w=d[C];if(w===M)i[C]=a,s[I++]=C;else if(!w&&(i[C]=a+1,r[y++]=C,y>=p))return y}}return y}let c=(d,u)=>{let p=d[u],M=[u],I=new Set(M);for(let y of M)for(let h of t[y])d[h]===p&&!I.has(h)&&(I.add(h),M.push(h));return M};return{S:n,n:e,nb:t,breath:o,group:c,takes:(d,u,p)=>{d[u]=p;let M=null;for(let I of t[u])d[I]===-p&&!o(d,I,1)&&(M=(M||[]).concat(c(d,I)));return d[u]=0,M},legal:(d,u,p)=>{if(d[u])return!1;d[u]=p;let M=o(d,u,1)>0;if(!M)for(let I of t[u])d[I]===-p&&!o(d,I,1)&&(M=!0);return d[u]=0,M},at:r}}function oy(n,e,t,i=-1,s=Math.random,[r,a,o]=[.3,.7,2]){let{n:c,S:l,nb:f,breath:d,at:u}=n,p=new Int8Array(c),M={n:0,w:0,kids:null,c:i,end:0},I=0;function y(C,w){let A=[],R=-2;for(let L=0;L<c;L++)if(p[L]===-w&&d(p,L,2)===1){C.kids=[{n:0,w:0,kids:null,c:u[0],p:1,end:w}];return}for(let L=0;L<c;L++)p[L]===w&&d(p,L,2)===1&&(R=R===-2||R===u[0]?u[0]:-1);for(let L=0;L<c;L++){if(p[L]||R!==-2&&R!==L)continue;p[L]=w;let _=d(p,L,5),x=0;if(_>1){let T=L%l,S=L/l|0,v=Math.min(T,S,l-1-T,l-1-S),E=0;for(let m of f[L])if(p[m]===-w){E++;let g=d(p,m,4);x+=g===1?.22:g===2?.12:g===3?.05:0}else p[m]===w&&E++;if(E?x+=.04:x-=v?0:.2,x+=_>3?.03:_<3?-.06:0,C.c>=0){let m=Math.abs(C.c%l-T)+Math.abs((C.c/l|0)-S);x+=m<3?.06:m<4?.03:0}v||(x-=.05),A.push({n:0,w:0,kids:null,c:L,p:x,end:0})}p[L]=0}C.kids=A,A.length||(C.end=-w)}function h(C,w){let A=-1;for(let R=0;R<c*1.5;R++){if(w>=0&&d(p,w,2)===1)return C;if(A>=0){let _=f[A];for(let x=0;x<_.length;x++)if(p[_[x]]===-C&&d(p,_[x],2)===1)return C}let L=-1;if(w>=0){let _=f[w],x=-1;for(let T=0;T<_.length;T++)if(p[_[T]]===C){let S=d(p,_[T],3);if(S===1){L=u[0];break}S===2&&s()<.5&&(x=u[s()*2|0])}if(L>=0){if(p[L]=C,d(p,L,2)<2)return-C}else{if(x<0&&s()<.5){let T=d(p,w,3);T<4&&(x=u[s()*T|0])}x>=0&&!p[x]&&(p[x]=C,d(p,x,2)<2?p[x]=0:L=x)}}if(L<0){let _=0;for(;_<9;_++){let x=s()*c|0;if(!p[x]){if(p[x]=C,d(p,x,2)<2){p[x]=0;continue}L=x;break}}if(L<0)return R&1?C:-C}A=w,w=L,C=-C}return 0}function b(){p.set(e);let C=M,w=t,A=0,R=[M];for(;;){if(C.kids||y(C,w),C.end){A=C.end;break}let _=null,x=-1e9,T=Math.log(C.n+1);for(let S of C.kids){let v=S.n?S.w/S.n+r*Math.sqrt(T/S.n)+o*S.p/(1+S.n*.1):a+o*S.p+s()*.01;v>x&&(x=v,_=S)}if(R.push(_),p[_.c]=w,_.end){A=_.end;break}if(w=-w,!_.n){A=h(w,_.c);break}C=_}let L=t;for(let _=0;_<R.length;_++){let x=R[_];x.n++,_&&(x.w+=A===L?1:A?0:.5,L=-L)}I++}return{run(C){for(let w=0;w<C;w++)b()},get count(){return I},get kids(){return M.kids||[]},get size(){return M.n},get move(){let C=null;for(let w of M.kids||[])(!C||w.n>C.n)&&(C=w);return C}}}function $d(n){let e=n.preview?7:9,t=ay(e),i=[150,600,2500,9e3,26e3],s=Tt(n.preview?5:Date.now()&65535),r=1,a=1,o=40,c=0,l=0,f,d,u,p,M,I=-1,y=new Float32Array(t.n),h=.5,b=0,C=0,w=0,A=!1,R=-1,L=0,_=[];function x(){f=new Int8Array(t.n),d=[],u=1,p=null,M=null,R=-1,h=.5,b=0,C=n.preview?.3:0,y.fill(0),_=[]}x();let T=m=>[c+m%e*o,l+(m/e|0)*o],S=(m,g)=>{let P=Math.round((m-c)/o),D=Math.round((g-l)/o);return P<0||D<0||P>=e||D>=e||Math.hypot(c+P*o-m,l+D*o-g)>o*.75?-1:D*e+P},v=()=>{_=[];let m=new Set;for(let g=0;g<t.n;g++)if(f[g]&&t.breath(f,g,2)===1){let P=t.at[0];m.has(P)||(m.add(P),_.push(P))}};function E(m,g){if(!t.legal(f,m,g))return!1;let P=t.takes(f,m,g);return f[m]=g,R=m,d.push({c:m,who:g,t:0,turn:s()*6}),u=-g,C=0,p=null,P?(M={who:g,t:0,hit:new Set(P)},_=[],n.preview||(g===1&&(w=Math.min(w+1,i.length-1)),n.tell?.(g===1?"You took the first stone. It looks further ahead next time. Tap to play again":"It took the first stone. Tap to play again",9e3))):(v(),d.length>t.n-6&&(M={who:0,t:0,hit:new Set},n.tell?.("Nobody can take anything. A draw. Tap to play again",9e3))),!0}return{size(m,g){r=m,a=g;let P=n.preview,D=a>r;o=(P?r*.8:D?Math.min(r-40,a-330):Math.min(a-(a<500?96:210),r*.7))/(e-1+1.3),c=r/2-o*(e-1)/2,l=(P?a/2:a/2+(D?22:a<500?4:18))-o*(e-1)/2},step(m){L+=m;for(let W of d)W.t+=m;let g=p?.move?.n||1,P=1-Math.exp(-10*m),D=new Float32Array(t.n);if(p)for(let W of p.kids)D[W.c]=W.n/g;for(let W=0;W<t.n;W++)y[W]+=(D[W]-y[W])*P;if(M){M.t+=m,n.preview&&M.t>3&&x();return}if(!n.preview&&u===1)return;C+=m,p||=oy(t,f,u,R,s);let U=n.preview?500:i[w],F=performance.now(),O=n.preview?1.4:9;for(;p.count<U*ue(C/.8)&&performance.now()-F<O;)p.run(4);let k=p.move;b=p.count,k&&k.n&&u===-1&&(h=k.w/k.n),C>.95&&(p.count>=U||C>4)&&(k?E(k.c,u):M={who:0,t:0,hit:new Set})},draw(m){let g=o*(e-1),P=o*.65;m.save(),m.shadowColor="rgba(12,13,18,.20)",m.shadowBlur=o*.6*(n.preview?1:1.2),m.shadowOffsetX=o*.18,m.shadowOffsetY=o*.26,m.fillStyle="#fff",m.fillRect(c-P,l-P,g+P*2,g+P*2),m.restore(),m.strokeStyle="rgba(11,12,13,.42)",m.lineWidth=Math.max(.75,o*.018),m.beginPath();for(let F=0;F<e;F++)m.moveTo(c,l+F*o),m.lineTo(c+g,l+F*o),m.moveTo(c+F*o,l),m.lineTo(c+F*o,l+g);m.stroke(),m.fillStyle="rgba(11,12,13,.55)";let D=e===9?[2,6]:[2,4];for(let F of D)for(let O of D)m.beginPath(),m.arc(c+F*o,l+O*o,o*.055,0,7),m.fill();m.beginPath(),m.arc(c+g/2,l+g/2,o*.055,0,7),m.fill();for(let F=0;F<t.n;F++)if(y[F]>.03&&!f[F]){let[O,k]=T(F);m.fillStyle=`rgba(11,12,13,${.18+.4*y[F]})`,m.beginPath(),m.arc(O,k,o*.27*Math.sqrt(y[F]),0,7),m.fill()}for(let F of _){let[O,k]=T(F);m.strokeStyle=Pt,m.lineWidth=Math.max(1.2,o*.045),m.beginPath(),m.arc(O,k,o*.2,0,7),m.stroke()}let U=o*.475;for(let F of d){let[O,k]=T(F.c),G=Math.max(0,1-F.t/.16)**2*.9,H=Math.min(1,F.t/.07);if(M?.hit.has(F.c)&&M.t>.35){let q=ue((M.t-.35)/.9);G=q*q*1.6,H=1-q*q,k-=o*q*q*.9}m.globalAlpha=H,Lt(m,F.who===1?"slate":"shell",O,k,U*(1+G*.12),0+G*.5),F.c===R&&!M&&(m.fillStyle=F.who===1?"#f6f6f4":yt,m.beginPath(),m.arc(O,k,o*.075,0,7),m.fill()),m.globalAlpha=1}!n.preview&&!M&&u===1&&I>=0&&!f[I]&&t.legal(f,I,1)&&(m.globalAlpha=.45,$t(m,"slate",...T(I),U),m.globalAlpha=1)},down(m,g){if(A=!M,M){M.t>.6&&(x(),n.tell?.("",0));return}I=S(m,g)},move(m,g){I=S(m,g)},out(){I=-1},up(){A&&!M&&u===1&&I>=0&&(E(I,1)?n.touch&&(I=-1):f[I]||n.tell?.("That stone would have no space around it",2500)),A=!1},key(m,g){if(!g)return;I<0&&(I=t.n>>1);let P=I%e,D=I/e|0;m==="ArrowLeft"&&P&&I--,m==="ArrowRight"&&P<e-1&&I++,m==="ArrowUp"&&D&&(I-=e),m==="ArrowDown"&&D<e-1&&(I+=e),(m==="Enter"||m===" ")&&(M?x():u===1&&E(I,1))},read:()=>[`${Math.round(h*100)}%`,b?`chance it wins, after trying ${b.toLocaleString("en-US")} games`:"chance it wins"],restart:x,peek:()=>({stones:d.length,turn:u,over:M?.who,looked:b,level:w,X:c,Y:l,u:o})}}var Bt=100,Nr=40,Ht=4.6,An=6.6,ii=15,Qh=260;function ly(n,e=Math.random){let t={x:Bt/2,y:n/2,vx:0,vy:0},i=[{x:Bt/2,y:n-16,vx:0,vy:0,tx:Bt/2,ty:n-16,max:420},{x:Bt/2,y:16,vx:0,vy:0,tx:Bt/2,ty:16,max:150}],s=0,r=0,a=0,o=0,c=u=>{t.x=Bt/2+(e()-.5)*20,t.y=n/2+u*n*.12,t.vx=t.vy=0,s=0,r=a=0};function l(u){if(Math.abs(t.vy)<4||(u-t.y)/t.vy<0)return null;let p=(u-t.y)/t.vy,M=Ht,I=Bt-Ht,y=[[t.x,t.y]],h=t.x,b=t.y,C=t.vx,w=p;for(let A=0;A<7&&w>0;A++){let R=C>0?(I-h)/C:C<0?(M-h)/C:1e9,L=Math.min(R,w);h+=C*L,b+=t.vy*L,w-=L,y.push([h,b]),L===R&&(C=-C)}return{x:h,y:b,t:p,pts:y}}function f(u){let p=Math.max(1,Math.ceil(u*600)),M=u/p;for(let y=0;y<p&&!s;y++){i.forEach((R,L)=>{let _=L?An:n/2+An,x=L?n/2-An:n-An,T=ue(R.tx,An,Bt-An)-R.x,S=ue(R.ty,_,x)-R.y,v=Math.hypot(T,S),E=Math.min(R.max,v*42),m=v?E/v:0;R.vx=T*m,R.vy=S*m,R.x+=R.vx*M,R.y+=R.vy*M});let h=Math.exp(-.22*M);t.vx*=h,t.vy*=h,t.x+=t.vx*M,t.y+=t.vy*M;for(let R of i){let L=t.x-R.x,_=t.y-R.y,x=Math.hypot(L,_)||1e-6,T=Ht+An;if(x<T){let S=L/x,v=_/x,E=(t.vx-R.vx)*S+(t.vy-R.vy)*v;t.x=R.x+S*T,t.y=R.y+v*T,E<0&&(t.vx-=1.86*E*S,t.vy-=1.86*E*v,o++)}}let b=Math.abs(t.x-Bt/2)<Nr/2-Ht*.55;t.x<Ht&&(t.x=Ht,t.vx=Math.abs(t.vx)*.94),t.x>Bt-Ht&&(t.x=Bt-Ht,t.vx=-Math.abs(t.vx)*.94),b||(t.y<Ht&&t.y>-Ht&&(t.y=Ht,t.vy=Math.abs(t.vy)*.94),t.y>n-Ht&&t.y<n+Ht&&(t.y=n-Ht,t.vy=-Math.abs(t.vy)*.94));let C=t.x<ii?ii:t.x>Bt-ii?Bt-ii:0,w=t.y<ii?ii:t.y>n-ii?n-ii:0;if(C&&w&&!b){let R=t.x-C,L=t.y-w,_=Math.hypot(R,L)||1e-6,x=ii-Ht;if(_>x){let T=R/_,S=L/_,v=t.vx*T+t.vy*S;t.x=C+T*x,t.y=w+S*x,v>0&&(t.vx-=1.94*v*T,t.vy-=1.94*v*S)}}for(let R of i){let L=Math.hypot(t.x-R.x,t.y-R.y),_=Ht+An;L<_-.05&&(R.x-=(t.x-R.x)/(L||1)*(_-L),R.y-=(t.y-R.y)/(L||1)*(_-L))}let A=Math.hypot(t.vx,t.vy);A>Qh&&(t.vx*=Qh/A,t.vy*=Qh/A),t.y<-Ht*1.6&&(s=1),t.y>n+Ht*1.6&&(s=-1)}r=Math.hypot(t.vx,t.vy)<5?r+u:0,a=Math.min(t.x,Bt-t.x)<ii&&Math.min(t.y,n-t.y)<ii?a+u:0}function d(u,p,M,I){let y=i[u],h=u?1:-1,b=u?15:n-15,C=u?t.y<n/2:t.y>n/2,w=t.vy*h<-4,A=Math.hypot(t.vx,t.vy);y.max=it(52,175,p),I.wait=(I.wait||0)-M;let R=w?l(b+h*2):null;if(I.wait<=0){I.wait=it(.34,.09,p);let L=(e()+e()-1)*it(21,10,p)*ue(A/100,.35,2.1);I.see=R&&R.t<1.6?ue((p<.3&&R.pts.length>2?t.x:R.x)+L,16,Bt-16):null}if(I.path=R&&R.t<2.2?R.pts:null,C&&(A<it(70,130,p)||!w&&A<60)&&(t.y-y.y)*h>-1){let L=I.aim??=(e()<.5?-1:1)*Nr*(.12+e()*.2),_=I.bank??=e()<.45?e()<.5?-1:1:0,x=_?_>0?2*(Bt-Ht)-Bt/2:2*Ht-Bt/2:Bt/2+L,T=u?n:0,S=x-t.x,v=T-t.y,E=Math.hypot(S,v),m=.05,g=t.x+t.vx*m,P=t.y+t.vy*m,D=g-S/E*(Ht+An+3),U=P-v/E*(Ht+An+3);Math.hypot(y.x-D,y.y-U)<5||I.go>0?(y.max=it(130,235,p),I.go=(I.go>0?I.go:.22)-M,y.tx=g+S/E*8,y.ty=P+v/E*8):(y.tx=D,y.ty=U)}else I.aim=I.bank=void 0,I.go=0,C&&(t.y-y.y)*h<0?(y.tx=t.x+(t.x>Bt/2?-13:13),y.ty=b-h*9):w&&I.see!=null?(y.tx=I.see,y.ty=b):(y.tx=Bt/2+(t.x-Bt/2)*.35,y.ty=b+h*4)}return{H:n,p:t,m:i,meet:l,step:f,play:d,serve:c,get goal(){return s},get still(){return a>2.5?9:r},get hits(){return o}}}function Yd(n){let e=1,t=1,i=4,s=0,r=0,a=null,o=[0,0],c=0,l=0,f=0,d=[],u=!1,p=0,M=[],I=0,y=Tt(n.preview?11:Date.now()&65535),h=[{},{}],b={},C=5,w=()=>{o=[0,0],c=0,l=.7,d=[],a.serve(n.preview?-1:1),n.preview&&(a.p.vx=60,a.p.vy=-90)};return{size(A,R,L){let _=a?.H;e=A,t=R;let x=n.preview,T=x?t*.05:t>e?148:t<500?14:132,S=x?t*.05:t<500?14:t>e?60:56,v=!x&&e>t*1.1;this.lay=v;let E=v?e-(t<500?n.edge*2+234:300):t-T-S,m=v?t-T-S:e-(x?e*.18:36),g=ue(E/m*100,128,178);i=Math.min(m/100,E/g),g=Math.round(g),v?(s=e/2-i*g/2+(t<500?17:0),r=T+(t-T-S-i*100)/2):(s=(e-i*100)/2,r=T+(t-T-S-i*g)/2),(!a||Math.abs(_-g)>1)&&(a=ly(g,y),w())},to(A,R){return this.lay?[s+(a.H-R)*i,r+A*i]:[s+A*i,r+R*i]},from(A,R){return this.lay?[(R-r)/i,a.H-(A-s)/i]:[(A-s)/i,(R-r)/i]},step(A){if(p=Math.max(0,p-A*2.2),c){c+=A,n.preview&&c>2&&w();return}let R=n.preview?.72:ue(.18+f*.16+(o[0]-o[1])*.05,.08,1);if(l>0&&(l-=A,l<=0&&a.goal&&(a.serve(a.goal),d=[])),a.play(1,R,A,h[1]),n.preview)a.play(0,.66,A,h[0]);else{let _=a.m[0],x=95*A;if(b.ArrowLeft||b.ArrowRight||b.ArrowUp||b.ArrowDown){let T=(b.ArrowRight?1:0)-(b.ArrowLeft?1:0),S=(b.ArrowDown?1:0)-(b.ArrowUp?1:0);this.lay&&([T,S]=[S,-T]),_.tx=ue(_.x+T*x*2.4,An,Bt-An),_.ty=ue(_.y+S*x*2.4,a.H/2+An,a.H-An)}}if(a.goal&&l<=0&&(o[a.goal>0?0:1]++,l=.9,p=1,o[0]===C||o[1]===C)){c=.001;let _=o[0]===C;_&&f++,n.preview||n.tell?.(_?"You win. It gets quicker next time. Tap to play again":"The computer wins. Tap to play again",9e3);return}a.step(A),a.still>(n.preview?.8:3.5)&&(a.serve(a.p.y>a.H/2?1:-1),n.preview&&(a.p.vy=100,a.p.vx=50),d=[]),d.push([a.p.x,a.p.y]),d.length>16&&d.shift();let L=h[1].path;L?(M=L,I=1):I=Math.max(0,I-A*5)},draw(A){let R=this.lay,L=(R?a.H:100)*i,_=(R?100:a.H)*i,x=i*ii;A.save(),A.shadowColor="rgba(12,13,18,.20)",A.shadowBlur=i*9,A.shadowOffsetX=i*2.4,A.shadowOffsetY=i*3.4,A.fillStyle="#fff",A.beginPath(),A.roundRect?A.roundRect(s,r,L,_,x):A.rect(s,r,L,_),A.fill(),A.restore();let T=(v,E,m,g,P)=>{let[D,U]=this.to(v,E),F=R?Math.PI/2:0;A.beginPath(),A.arc(D,U,m*i,g+F,P+F),A.stroke()},S=(v,E,m,g)=>{A.beginPath(),A.moveTo(...this.to(v,E)),A.lineTo(...this.to(m,g)),A.stroke()};A.strokeStyle="rgba(11,12,13,.16)",A.lineWidth=Math.max(1,i*.4),S(0,a.H/2,Bt,a.H/2),T(Bt/2,a.H/2,13,0,7),T(Bt/2,0,Nr/2,0,Math.PI),T(Bt/2,a.H,Nr/2,Math.PI,Math.PI*2),A.lineCap="butt",A.lineWidth=Math.max(2,i*1.5);for(let[v,E]of[[0,0],[a.H,1]]){A.strokeStyle=p>0&&a.goal===(E?-1:1)?Pt:yt;let m=v?-.6:.6;S(Bt/2-Nr/2,v+m,Bt/2+Nr/2,v+m)}if(I>0&&!a.goal&&M.length>1){A.globalAlpha=I*.75,A.strokeStyle=Pt,A.lineWidth=Math.max(1,i*.36),A.lineJoin="round",A.beginPath(),M.forEach((E,m)=>m?A.lineTo(...this.to(...E)):A.moveTo(...this.to(...h[1].path?[a.p.x,a.p.y]:E))),A.stroke();let v=M[M.length-1];A.beginPath(),A.arc(...this.to(...v),i*1.3,0,7),A.stroke(),A.globalAlpha=1}for(let v=0;v<d.length-1;v+=2){let E=v/d.length;A.fillStyle=`rgba(11,12,13,${E*E*.13})`,A.beginPath(),A.arc(...this.to(...d[v]),Ht*i*it(.5,.95,E),0,7),A.fill()}a.p.y>-Ht*1.5&&a.p.y<a.H+Ht*1.5&&Lt(A,"disc",...this.to(a.p.x,a.p.y),Ht*i,0),a.m.forEach((v,E)=>{let[m,g]=this.to(v.x,v.y);Lt(A,E?"chalk":"plate",m,g,An*i,.05),Lt(A,E?"pearl":"steel",m,g,An*i*.44,.1)})},down(A,R){if(c){c>.7&&(w(),n.tell?.("",0));return}u=!0,this.move(A,R)},move(A,R){if(n.touch&&!u)return;let[L,_]=this.from(A,R-(n.touch?34:0));a.m[0].tx=L,a.m[0].ty=_},up(){u=!1},key(A,R){b[A]=R,R&&c>.7&&(A==="Enter"||A===" ")&&w()},read:()=>[`${o[0]}\u2013${o[1]}`,"you and the computer, first to 5"],restart(){w()},peek:()=>({score:[...o],puck:[Math.round(a.p.x),Math.round(a.p.y)],me:[Math.round(a.m[0].x),Math.round(a.m[0].y)],level:f,hits:a.hits,done:c})}}function cy(n){let e=n.length,t=n.map(c=>n.map(l=>Math.hypot(c[0]-l[0],c[1]-l[1]))),i=c=>{let l=0;for(let f=0;f<c.length;f++)l+=t[c[f]][c[(f+1)%c.length]];return l};function s(c){let l=-1e-7,f=null;for(let u=0;u<e-1;u++)for(let p=u+2;p<e;p++){if(!u&&p===e-1)continue;let M=c[u],I=c[u+1],y=c[p],h=c[(p+1)%e],b=t[M][y]+t[I][h]-t[M][I]-t[y][h];b<l&&(l=b,f=[u,p])}let d=null;for(let u=1;u<4&&u<e-2;u++)for(let p=0;p<e;p++){let M=c[(p+e-1)%e],I=c[p],y=c[(p+u-1)%e],h=c[(p+u)%e],b=t[M][I]+t[y][h]-t[M][h];for(let C=0;C<e-u-1;C++){let w=c[(p+u+C)%e],A=c[(p+u+C+1)%e],R=Math.min(t[w][I]+t[y][A],t[w][y]+t[I][A])-t[w][A]-b;R<l&&(l=R,d=[p,u,C,t[w][I]+t[y][A]>t[w][y]+t[I][A]])}}if(d){let[u,p,M,I]=d,y=Array.from({length:p},(b,C)=>c[(u+C)%e]),h=Array.from({length:e-p},(b,C)=>c[(u+p+C)%e]);return I&&y.reverse(),h.splice(M+1,0,...y),h}if(f){let u=c.slice(),[p,M]=f;for(let I=p+1,y=M;I<y;I++,y--)[u[I],u[y]]=[u[y],u[I]];return u}return null}let r=c=>{for(let l;l=s(c);)c=l;return c};function a(c,l=Math.random){let f=null,d=1e9;for(let u=0;u<c;u++){let p=f&&u>6?o(f,l):Zd(e,l);p=r(p);let M=i(p);M<d-1e-9&&(d=M,f=p)}return f}let o=(c,l)=>{let f=Array.from({length:3},()=>1+(l()*(e-1)|0)).sort((d,u)=>d-u);return[...c.slice(0,f[0]),...c.slice(f[1],f[2]),...c.slice(f[0],f[1]),...c.slice(f[2])]};return{long:i,better:s,best:a,settle:r}}var Zd=(n,e)=>{let t=Array.from({length:n},(i,s)=>s);for(let i=n-1;i>0;i--){let s=e()*(i+1)|0;[t[i],t[s]]=[t[s],t[i]]}return t};function hy(n,e,t,i){let s=[],r=Math.sqrt(e*t/n)*.78;for(let a=0;s.length<n;a++){a>400&&(a=0,r*=.94);let o=[i()*e,i()*t];s.every(c=>Math.hypot(o[0]-c[0],o[1]-c[1])>r)&&s.push(o)}return s}function Jd(n){let e=[7,9,11,13,16,20],t=1,i=1,s=[0,0,1,1],r=[],a=null,o=[],c=[0,0],l=0,f=null,d=0,u=n.preview?4:Date.now()&65535,p=!1,M=0,I=9,y=null,h=[],b=0,C=0,w=Tt(u+1),A=S=>[s[0]+r[S][0]*s[2],s[1]+r[S][1]*s[3]];function R(){let S=n.preview?18:e[d],v=s[2]/s[3];r=hy(S,v,1,w).map(([E,m])=>[E/v,m]),a=cy(r.map(([E,m])=>[E*v,m])),o=[],l=0,f=null,M=0,b=0,h=[],n.preview?y=Zd(S,w):f=a.best(26,w)}let L=(S,v)=>{let E=-1,m=Math.max(26,I*2.4);for(let g=0;g<r.length;g++){let[P,D]=A(g),U=Math.hypot(P-S,D-v);U<m&&(m=U,E=g)}return E};function _(S,v){if(l||S<0)return;let E=o.indexOf(S);E<0?(o.push(S),o.length===r.length&&x()):!v&&E===o.length-1?o.pop():v||(o.length=E+1)}function x(){l=.001;let S=a.long(o),v=a.long(f);C=Math.max(0,(S/v-1)*100);let E=C<.05;E&&(d=Math.min(d+1,e.length-1)),n.tell?.(E?"You found the shortest one. Tap for more pins":`The black loop is ${C<1?C.toFixed(1):Math.round(C)}% shorter. Tap for new pins`.replace(/(\d+(\.\d+)?)% shorter/,()=>{let m=(1-v/S)*100;return`${m<1?m.toFixed(1):Math.round(m)}% shorter`}),12e3)}function T(S,v,E,m,g=!0){let P=(D,U)=>{S.beginPath(),v.forEach(([F,O],k)=>k?S.lineTo(F+D,O+U):S.moveTo(F+D,O+U))};if(S.lineCap=S.lineJoin="round",g)for(let[D,U]of[[2.6,.05],[1.5,.07]])P(m*1.1,m*1.7),S.strokeStyle=`rgba(12,13,18,${U})`,S.lineWidth=m*D,S.stroke();P(0,0),S.strokeStyle=E,S.lineWidth=m,S.stroke()}return{size(S,v){t=S,i=v;let E=n.preview,m=s[2]/s[3],g=E?t*.13:i>t?34:Math.max(60,t*.12),P=E?i*.13:i>t?156:i<500?84:128,D=E?i*.13:i<500?52:84;s=[g,P,t-g*2,i-P-D],I=E?t*.024:ue(Math.min(t,i)*.019,10,16),(!r.length||Math.abs(s[2]/s[3]/m-1)>.05)&&R()},step(S){if(l&&(l+=S),!n.preview)return;for(let F of h)F.t+=S/.32;if(h.length&&h[0].t<1||(h=[],M-=S,M>0))return;let v=a.better(y);if(!v){if(f){R();return}f=y,M=3.2;return}let E=(F,O)=>F<O?`${F},${O}`:`${O},${F}`,m=F=>new Set(F.map((O,k)=>E(O,F[(k+1)%F.length]))),g=m(y),P=m(v),D=[...g].filter(F=>!P.has(F)).map(F=>F.split(",").map(Number)),U=[...P].filter(F=>!g.has(F)).map(F=>F.split(",").map(Number));for(let[F,O]of U){let k=D.findIndex(q=>q.includes(F)||q.includes(O));k<0&&(k=0);let W=D.splice(k,1)[0]||[F,O],G=W.includes(F)?F:O,H=G===F?O:F;h.push({keep:G,from:W[0]===G?W[1]:W[0],to:H,t:0,id:E(F,O)})}y=v,M=.1,b++},draw(S){let v=n.preview?Math.max(1.5,t*.008):3;if(n.preview){let E=new Set(h.map(g=>g.id)),m=f?Pt:yt;y.forEach((g,P)=>{let D=y[(P+1)%y.length];E.has(g<D?`${g},${D}`:`${D},${g}`)||T(S,[A(g),A(D)],m,v)});for(let g of h){let P=ue(g.t),D=P*P*(3-2*P),U=A(g.from),F=A(g.to);T(S,[A(g.keep),[it(U[0],F[0],D),it(U[1],F[1],D)]],m,v)}}else{let E=l?[...o,o[0]]:o,m=E.map(A);if(l>.35&&C>=.05){let g=ue((l-.35)/1.3),P=[...f,f[0]].map(A),D=g*(P.length-1),U=P.slice(0,Math.floor(D)+1);if(D%1){let F=P[Math.floor(D)],O=P[Math.floor(D)+1];U.push([it(F[0],O[0],D%1),it(F[1],O[1],D%1)])}m.length>1&&T(S,m,"rgba(11,12,13,.30)",v,!1),T(S,U,Pt,v*1.15)}else m.length&&!l&&m.push(c),m.length>1&&T(S,m,l&&C<.05?Pt:yt,v)}r.forEach((E,m)=>{let[g,P]=A(m),D=!n.preview&&!l&&m===o[0]&&o.length>1;Lt(S,D?"steel":"black",g,P,I*(n.preview||o.includes(m)||l?1:1.12))})},down(S,v){if(c=[S,v],l){l>.8&&(R(),n.tell?.("",0));return}p=!0,_(L(S,v))},move(S,v){c=[S,v],p&&_(L(S,v),!0)},up(){p=!1,n.touch&&o.length&&!l&&(c=A(o[o.length-1]))},key(S,v){if(!v||l){v&&l>.8&&(S==="Enter"||S===" ")&&R();return}if(S==="ArrowLeft"&&o.length)o.pop(),c=o.length?A(o[o.length-1]):c;else if(S==="ArrowRight"||S==="ArrowUp"||S==="ArrowDown"||S==="Enter"||S===" "){let E=o.length?r[o[o.length-1]]:[0,0],m=-1,g=9;r.forEach((P,D)=>{let U=Math.hypot(P[0]-E[0],P[1]-E[1]);!o.includes(D)&&U<g&&(g=U,m=D)}),_(m),m>=0&&(c=A(m))}},read:()=>l?[C<.05?"Best":`+${C<1?C.toFixed(1):Math.round(C)}%`,C<.05?"nothing shorter found":"longer than it has to be"]:[`${o.length}/${r.length}`,"pins joined"],redo:"New pins",restart(){R(),n.tell?.("",0)},peek:()=>({n:r.length,done:o.length,closed:l,extra:C,level:d,tries:b,xy:r.map((S,v)=>A(v).map(Math.round)),top:f})}}var eu=5.6,Ur=3.4,Kd=3.4;function ec(n,e=14){let[t,i,s]=n.lamp,r=Math.cos(s),a=Math.sin(s),o=-1,c=!1,l=[[t,i]],f=[];for(let d=0;d<e;d++){let u=1e9,p=null;r>1e-9&&(u=(n.W-t)/r),r<-1e-9&&(u=Math.min(u,-t/r)),a>1e-9&&(u=Math.min(u,(n.H-i)/a)),a<-1e-9&&(u=Math.min(u,-i/a)),n.m.forEach((C,w)=>{if(w===o)return;let A=Math.cos(C[2]),R=Math.sin(C[2]),L=r*R-a*A;if(Math.abs(L)<1e-6)return;let _=((C[0]-t)*R-(C[1]-i)*A)/L,x=((C[0]-t)*a-(C[1]-i)*r)/L;_>1e-4&&_<u&&Math.abs(x)<eu&&(u=_,p=["m",w])});let M=(C,w,A,R)=>{let L=C-t,_=w-i,x=L*r+_*a,T=L*L+_*_-A*A,S=x*x-T;if(S<0)return;let v=x-Math.sqrt(S);v>1e-4&&v<u&&(u=v,p=R)};for(let C of n.balls)M(C[0],C[1],Ur,["b"]);if(M(...n.goal,Kd,["g"]),t+=r*u,i+=a*u,l.push([t,i]),!p||p[0]==="b")break;if(p[0]==="g"){c=!0;break}let I=n.m[p[1]],y=Math.cos(I[2]),h=Math.sin(I[2]),b=2*(r*y+a*h);r=b*y-r,a=b*h-a,o=p[1],f.push(o)}return{pts:l,lit:c,hits:f,dir:[r,a]}}var uy=(n,e,t)=>{let i=Math.atan2(e[1]-n[1],e[0]-n[0]),s=Math.atan2(t[1]-e[1],t[0]-e[0]);return(i+s)/2},Ql=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=ue(((n[0]-e[0])*i+(n[1]-e[1])*s)/(i*i+s*s));return Math.hypot(n[0]-e[0]-i*r,n[1]-e[1]-s*r)};function fy(n,e,t,i){for(let s=0;s<4e3;s++){let r=e>n,a=r?[it(.2,.8,i())*n,0,Math.PI/2]:[0,it(.2,.8,i())*e,0],o=[[a[0],a[1]]],c=!0;for(let I=0;I<=t&&c;I++){c=!1;for(let y=0;y<40;y++){let h;if(I)h=[it(9,n-9,i()),it(9,e-9,i())];else{let w=it(.3,.85,i());h=r?[a[0],w*e]:[w*n,a[1]]}let b=o[o.length-1];if(!(Math.hypot(h[0]-b[0],h[1]-b[1])<34)){if(I){let w=o[o.length-2],A=Math.atan2(b[1]-w[1],b[0]-w[0]),R=Math.atan2(h[1]-b[1],h[0]-b[0]),L=Math.abs(Math.atan2(Math.sin(R-A),Math.cos(R-A)));if(L<.75||L>2.5)continue}if(!(o.some((w,A)=>A&&A<o.length-1&&Ql(w,b,h)<13)||o.slice(0,-1).some((w,A)=>Ql(h,w,o[A+1])<13))){o.push(h),c=!0;break}}}}if(!c)continue;let l=o[t+1],f=o.slice(1,-1).map((I,y)=>[I[0],I[1],uy(o[y],I,o[y+2])]),d=[],u=o.slice(1).map((I,y)=>[o[y],I]),p=I=>u.every(([y,h])=>Ql(I,y,h)>Ur+3.2)&&f.every(y=>Math.hypot(y[0]-I[0],y[1]-I[1])>eu+Ur+2.5)&&d.every(y=>Math.hypot(y[0]-I[0],y[1]-I[1])>Ur*2+2)&&Math.hypot(l[0]-I[0],l[1]-I[1])>13&&I[0]>6&&I[1]>6&&I[0]<n-6&&I[1]<e-6;for(let I=0;I<f.length-1&&c;I++)for(let y=I+2;y<=f.length;y++){let h=f[I],b=y===f.length?l:f[y];if(d.some(w=>Ql(w,h,b)<Ur*.6))continue;let C=!1;for(let w=0;w<30&&!C;w++){let A=it(.25,.75,i()),R=[it(h[0],b[0],A),it(h[1],b[1],A)];p(R)&&(d.push(R),C=!0)}!C&&y===f.length&&(c=!1)}if(!c)continue;for(let I=0;I<60&&d.length<t+2;I++){let y=[it(7,n-7,i()),it(7,e-7,i())];p(y)&&d.push(y)}let M={W:n,H:e,lamp:a,m:f,balls:d,goal:l,answer:f.map(I=>I[2])};if(ec(M).lit){for(let I=0;I<40;I++)if(M.m.forEach((y,h)=>{y[2]=M.answer[h]+(i()<.5?-1:1)*it(.35,1.2,i())}),!ec(M).lit)return M}}return null}function jd(n){let e=[1,2,3,3,4,4,5],t=1,i=1,s=4,r=0,a=0,o=null,c=0,l=-1,f=0,d=0,u=0,p=0,M=0,I=0,y=null,h=null,b=Tt(n.preview?8:Date.now()&65535);function C(){o=null;for(let x=n.preview?3:e[Math.min(c,e.length-1)];!o;x=Math.max(1,x-1))o=fy(w.W,w.H,x,b);u=0,d=0,l=-1,p=0,I=0,y=o.m.map(x=>x[2]),h=ec(o)}let w={W:100,H:100},A=(x,T)=>[r+x*s,a+T*s],R=(x,T)=>{let S=-1,v=15;return o.m.forEach((E,m)=>{let g=Math.hypot(E[0]-(x-r)/s,E[1]-(T-a)/s);g<v&&(v=g,S=m)}),S},L=x=>{let T=o.m[x],S=o.answer[x],v=Math.atan2(Math.sin(T[2]-S),Math.cos(T[2]-S));Math.abs(v)<.022?T[2]=S:Math.abs(Math.abs(v)-Math.PI)<.022&&(T[2]=S+Math.PI)};return{size(x,T){t=x,i=T;let S=n.preview,v=S?0:i>t?14:Math.max(24,t*.05),E=S?0:i>t?148:i<500?14:132,m=S?0:i<500?14:56,g=!S&&i<500?Math.max(v,n.edge+117):v,P=t-g*2,D=i-E-m,U=Math.min(P,D)/100,F=Math.round(Math.min(P/U,190)),O=Math.round(Math.min(D/U,190)),k=o&&Math.abs(F-w.W)<3&&Math.abs(O-w.H)<3;s=Math.min(P/F,D/O),r=(t-F*s)/2+(!S&&i<500?17:0),a=E+(D-O*s)/2,k||(w.W=F,w.H=O,C())},step(x){if(M+=x,n.preview&&!u){I+=x;let T=Math.floor(I/1.7),S=ue((I-T*1.7)/1.25);if(T<o.m.length){let v=S*S*(3-2*S),E=Math.atan2(Math.sin(o.answer[T]-y[T]),Math.cos(o.answer[T]-y[T]));o.m[T][2]=y[T]+E*v+Math.sin(S*Math.PI)*.12*(1-S)}}h=ec(o),d+=((h.lit?1:0)-d)*(1-Math.exp(-x*(h.lit?7:10))),h.lit&&l<0&&!u&&(u=.001,n.preview||(c++,n.tell?.(c<e.length?"There it is. Tap for the next one":"There it is. Tap for another",9e3))),u&&(u+=x,n.preview&&u>3.2&&C())},draw(x){let{m:T,balls:S,goal:v}=o;x.fillStyle="#1b1d20",n.preview?x.fillRect(0,0,t,i):x.fillRect(r,a,o.W*s,o.H*s),x.save(),n.preview||(x.beginPath(),x.rect(r,a,o.W*s,o.H*s),x.clip());let[E,m]=A(...v),g=Kd*s;if(d>.01){let G=g*14;x.globalAlpha=d,Sd(x,E,m,G),x.globalAlpha=1}x.lineJoin="miter",x.lineCap="butt";for(let[G,H]of[[10,.01],[8,.014],[6.2,.02],[4.6,.028],[3.2,.04],[2.1,.065],[1.3,.12]])x.strokeStyle=`rgba(255,255,255,${H})`,x.lineWidth=s*G,x.lineJoin="round",x.beginPath(),h.pts.forEach((q,Q)=>Q?x.lineTo(...A(...q)):x.moveTo(...A(...q))),x.stroke();let P=Ur*s;for(let G of S)Lt(x,"stone",...A(...G),P);Lt(x,"pearl",E,m,g),d>.01&&(x.globalAlpha=d,$t(x,"lamp",E,m,g),x.globalAlpha=1);for(let G=0;G<T.length;G++)_(x,T[G],G===l||!n.preview&&!n.touch&&G===p&&l<0);x.strokeStyle="#fff",x.lineWidth=Math.max(1.4,s*.62),x.lineCap="round",x.beginPath(),h.pts.forEach((G,H)=>H?x.lineTo(...A(...G)):x.moveTo(...A(...G))),x.stroke();let D=h.pts[h.pts.length-1];if(!h.lit){let[G,H]=A(...D),q=x.createRadialGradient(G,H,0,G,H,s*4);q.addColorStop(0,"rgba(255,255,255,.5)"),q.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=q,x.fillRect(G-s*4,H-s*4,s*8,s*8)}for(let G=0;G<T.length;G++)$t(x,"steel",...A(T[G][0],T[G][1]),s*1.15);x.fillStyle="#e4e5e6";let[U,F,O]=o.lamp,[k,W]=A(U,F);x.save(),x.translate(k,W),x.rotate(O),x.fillRect(-s,-s*2.6,s*3.4,s*5.2),x.restore(),x.restore()},down(x,T){if(u){u>.5&&(C(),n.tell?.("",0));return}if(l=R(x,T),l>=0){p=l;let S=o.m[l];f=[Math.atan2(T-a-S[1]*s,x-r-S[0]*s),S[2]],this.last=[x,T]}},move(x,T){if(l<0){let F=R(x,T);F>=0&&(p=F);return}let S=o.m[l],v=r+S[0]*s,E=a+S[1]*s,m=x-v,g=T-E;if(Math.hypot(m,g)<7){f=[Math.atan2(g,m),S[2]];return}let D=Math.atan2(g,m),U=Math.atan2(Math.sin(D-f[0]),Math.cos(D-f[0]));S[2]=f[1]+U,L(l)},up(){l=-1},key(x,T){if(T){if(u){(x==="Enter"||x===" ")&&C();return}x==="Enter"||x===" "||x==="ArrowUp"||x==="ArrowDown"?p=(p+(x==="ArrowUp"?o.m.length-1:1))%o.m.length:(o.m[p][2]+=x==="ArrowLeft"?-.012:.012,L(p))}},dark:!0,read:()=>[`${c+(u?0:1)}`,u?"lit":`room. ${o.m.length} ${o.m.length===1?"mirror":"mirrors"} to turn`],redo:"New room",restart(){C(),n.tell?.("",0)},peek:()=>({level:c,lit:h.lit,won:u,m:o.m.map(x=>[...A(x[0],x[1]).map(Math.round),+x[2].toFixed(3)]),answer:o.answer,s})};function _(x,[T,S,v],E){let[m,g]=A(T,S),P=eu*s,D=Math.max(2,s*1.05);x.save(),x.translate(m,g),E&&(x.strokeStyle="rgba(255,255,255,.4)",x.lineWidth=1,x.beginPath(),x.arc(0,0,P*1.35,0,7),x.stroke()),x.save(),x.translate(s*.9,s*1.5),x.rotate(v),x.lineCap="round";for(let[O,k]of[[3.2,.05],[2,.09],[1.1,.12]])x.strokeStyle=`rgba(12,13,18,${k})`,x.lineWidth=D*O,x.beginPath(),x.moveTo(-P,0),x.lineTo(P,0),x.stroke();x.restore(),x.rotate(v);let U=Math.cos(v)>=0?1:-1,F=x.createLinearGradient(0,-D/2*U,0,D/2*U);for(let[O,k]of[[0,"#f4f5f6"],[.35,"#c9cbce"],[.55,"#8d9094"],[.8,"#54575b"],[1,"#9a9da0"]])F.addColorStop(O,k);x.fillStyle=F,x.fillRect(-P,-D/2,P*2,D),x.fillStyle="#e4e5e6",x.fillRect(-P-D*.35,-D*.7,D*.7,D*1.4),x.fillRect(P-D*.35,-D*.7,D*.7,D*1.4),x.restore()}}var Pa=" abcdefghijklmnopqrstuvwxyz.,\u2019",rn=Pa.length,Xn=14,Xi=10,Fn=144,ps=Xn*Xi,Ia=rn*Xi+ps*Fn+Fn+Fn*rn+rn,dy=mi.flatMap(n=>n.text).join(" ").toLowerCase().replace(/[“”"()$%]/g,"").replace(/[?!:;]/g,".").replace(/[^a-z.,’ ]+/g," ").replace(/ +/g," ").replace(/ ([.,])/g,"$1"),kr=Uint8Array.from(dy,n=>Pa.indexOf(n));function py(n){let e=Tt(n),t=new Float32Array(Ia),i=new Float32Array(Ia),s=new Float32Array(Ia),r=new Float32Array(Ia),a=new Float32Array(ps),o=new Float32Array(Fn),c=new Float32Array(Fn),l=new Float32Array(ps),f=new Float32Array(rn),d=rn*Xi,u=d+ps*Fn,p=u+Fn,M=p+Fn*rn,I=0,y=0,h=new Uint8Array(Xn);for(let w=0;w<d;w++)t[w]=yn(e)*.5;for(let w=d;w<u;w++)t[w]=yn(e)*.14;for(let w=p;w<M;w++)t[w]=yn(e)*.05;function b(w,A,R=1){for(let x=0;x<Xn;x++){let T=w[A+x]*Xi;for(let S=0;S<Xi;S++)a[x*Xi+S]=t[T+S]}for(let x=0;x<Fn;x++){let T=t[u+x],S=d+x*ps;for(let v=0;v<ps;v++)T+=t[S+v]*a[v];o[x]=Math.tanh(T)}let L=-1e9;for(let x=0;x<rn;x++){let T=t[M+x],S=p+x*Fn;for(let v=0;v<Fn;v++)T+=t[S+v]*o[v];f[x]=T/R,f[x]>L&&(L=f[x])}let _=0;for(let x=0;x<rn;x++)_+=f[x]=Math.exp(f[x]-L);for(let x=0;x<rn;x++)f[x]/=_;return f}function C(w=32){r.fill(0);for(let _=0;_<w;_++){let x=e()*(kr.length-Xn-1)|0,T=kr[x+Xn];for(let v=0;v<Xn;v++)h[v]=e()<.01?e()*rn|0:kr[x+v];b(h,0);let S=0;for(let v=1;v<rn;v++)f[v]>f[S]&&(S=v);y+=((S===T?1:0)-y)*.0012,c.fill(0);for(let v=0;v<rn;v++){let E=(f[v]-(v===T?1:0))/w,m=p+v*Fn;r[M+v]+=E;for(let g=0;g<Fn;g++)r[m+g]+=E*o[g],c[g]+=E*t[m+g]}l.fill(0);for(let v=0;v<Fn;v++){let E=c[v]*(1-o[v]*o[v]),m=d+v*ps;r[u+v]+=E;for(let g=0;g<ps;g++)r[m+g]+=E*a[g],l[g]+=E*t[m+g]}for(let v=0;v<Xn;v++){let E=h[v]*Xi;for(let m=0;m<Xi;m++)r[E+m]+=l[v*Xi+m]}}I++;let A=1-.9**I,R=1-.99**I,L=.008/(1+I/1200);for(let _=0;_<Ia;_++)i[_]=i[_]*.9+r[_]*.1,s[_]=s[_]*.99+r[_]*r[_]*.01,t[_]-=L*i[_]/A/(Math.sqrt(s[_]/R)+1e-6)}return{guess:b,lesson:C,get t(){return I},get right(){return y},rnd:e}}var Qd=(n,e)=>{for(let t=0;t<rn;t++)if(e-=n[t],e<=0)return t;return 0};function ep(n){let e=1,t=1,i,s,r=new Float32Array(rn),a=new Float32Array(rn),o=0,c=3,l,f=0,d=-1,u=[],p=-1,M=0,I=[0,100,1e3,5e3],y=.35,h=["Before any lessons","After 100 lessons","After 1,000","After 5,000"],b=()=>{let E=i.rnd()*(kr.length-400)|0;for(;kr[E+Xn-1];)E++;return[...kr.subarray(E,E+Xn)]},C=0;function w(){i=py(c++),s=b(),C=Xn,l=[],f=0,d=-1,o=0,M=0,R()}let A=()=>y+.35*Math.exp(-i.t/500),R=()=>{if(r.set(i.guess(s,s.length-Xn,A())),s[s.length-1]===0&&r[0]<1){let E=1/(1-r[0]);r[0]=0;for(let m=1;m<rn;m++)r[m]*=E}},L=E=>E.map(m=>Pa[m]).join(""),_=()=>L(s.slice(C));function x(E){let m=b();for(let P=0;P<E+14;P++)m.push(Qd(i.guess(m,m.length-Xn,A()),i.rnd()));let g=L(m.slice(Xn)).trim().slice(0,E);return g.slice(0,Math.max(g.lastIndexOf(" "),E*.7|0))}w();let T=(E,m)=>{E.font=`400 ${m}px Newsreader,Georgia,serif`,E.textBaseline="alphabetic",E.textAlign="left"};function S(E,m,g){let P=[],D="";for(let U of m.split(" ")){let F=D?D+" "+U:U;for(D&&E.measureText(F).width>g?(P.push(D),D=U):D=F;E.measureText(D).width>g&&D.length>1;){let O=D.length-1;for(;O>1&&E.measureText(D.slice(0,O)).width>g;)O--;P.push(D.slice(0,O)),D=D.slice(O)}}return P.push(D),P}let v=()=>{let E=t>e,m=E?20:Math.max(40,e*.09),g=e-m*2,P=t-(t<500?58:96),D=E?27:t<500?25:ue(e*.029,28,46);return{tall:E,x:m,wide:g,barY:P,size:D}};return{size(E,m){e=E,t=m},step(E){let m=performance.now(),g=n.preview?2.2:8;for(;performance.now()-m<g&&(!n.preview&&f<I.length&&i.t>=I[f]&&l.push([h[f++],x(150)]),i.lesson(n.preview?12:32),!(n.preview&&i.t%3===0)););M=Math.max(0,M-E),o+=E;let P=d>=0?0:n.preview?.05:.07;if(o>P&&!(M>0&&d<0)){o=0;let D=d>=0?d:Qd(r,i.rnd());d>=0&&(M=.45),d=-1,(D||s[s.length-1])&&s.push(D),s.length>440&&(s.splice(0,60),C=Math.max(0,C-60))}R();for(let D=0;D<rn;D++)a[D]+=(r[D]-a[D])*(1-Math.exp(-E*14));n.preview&&i.t>9e3&&w()},draw(E){if(n.preview){let Y=e*.088,de=e*.09,ge=Y*1.24,Me=7;T(E,Y);let Ie=S(E,_(),e*.82),re=Math.max(0,Ie.length-Me),Qe=t*.5-Me*ge/2+Y*.95;E.fillStyle=yt,Ie.slice(re).forEach(($,Ye,Pe)=>{E.globalAlpha=Ye===Pe.length-1?1:.28+.72*(Ye+1)/Pe.length,E.fillText($,de,Qe+Ye*ge)}),E.globalAlpha=1;let Oe=Ie[Ie.length-1];E.fillStyle=Pt,E.fillRect(de+E.measureText(Oe).width+(s[s.length-1]===0?Y*.24:Y*.05),Qe+(Ie.length-re-1)*ge-Y*.74,Math.max(1.5,Y*.07),Y*.95);return}let{tall:m,x:g,wide:P,barY:D,size:U}=v(),F=m?150:t<500?122:Math.max(150,t*.19),O=m?17:t<500?16:ue(e*.0145,17,23),k=m?13:15,W=t<500?0:l.length;for(let Y=0;Y<W;Y++){Zt(E,l[Y][0],g,F,k,Wi),T(E,O),E.fillStyle="rgba(11,12,13,.62)";let de=S(E,l[Y][1],m?P:P-210).slice(0,m?t<720?1:2:1);m?(de.forEach((ge,Me)=>E.fillText(ge,g,F+22+Me*O*1.25)),F+=22+de.length*O*1.25+14):(E.fillText(de[0],g+210,F+1),F+=O*1.95)}let G=U*1.22,H=F+(W?m?10:18:0),q=Math.max(1,Math.floor((D-(t<500?34:64)-H)/G));Zt(E,"Now",g,H,k,Wi),T(E,U);let Q=S(E,_(),P),z=Q.slice(-Math.min(q,m?7:4)),X=H+U*1.12;z.forEach((Y,de)=>{E.fillStyle=yt,E.globalAlpha=de===z.length-1?1:.35+.5*(de+1)/z.length,E.fillText(Y,g,X+de*G)}),E.globalAlpha=1;let K=z[z.length-1];E.fillStyle=Pt,E.fillRect(g+E.measureText(K).width+(s[s.length-1]===0?U*.24:U*.05),X+(z.length-1)*G-U*.74,3,U*.95),u=[];let oe=m?15:rn,se=P/oe,pe=Math.ceil(rn/oe),be=t<500||m?26:52,ve=be+28;for(let Y=0;Y<rn;Y++){let de=g+(Y%oe+.5)*se,ge=D-(pe-1-(Y/oe|0))*ve,Me=a[Y],Ie=Me===Math.max(...a);E.fillStyle=Ie?Pt:Y===p?yt:"rgba(11,12,13,.80)",E.fillRect(de-se*.28,ge-Math.max(1.5,Me*be),se*.56,Math.max(1.5,Me*be)),Zt(E,Y?Pa[Y]:"\u2423",de,ge+19,m?15:16,Y===p?yt:Wi,"center"),u.push([de,ge,se,ve])}},hit(E,m){return u.findIndex(([g,P,D,U])=>Math.abs(E-g)<D/2&&m>P-U+24&&m<P+28)},down(E,m){let g=this.hit(E,m);g>=0&&(d=g)},move(E,m){p=n.touch?-1:this.hit(E,m)},out(){p=-1},up(){},type(E){let m=Pa.indexOf(E.toLowerCase()==="'"?"\u2019":E.toLowerCase());return m<0?!1:(s.push(m),M=1.1,R(),!0)},read:()=>[`${Math.round(i.right*100)}%`,`of next letters guessed right, after ${i.t.toLocaleString("en-US")} lessons`],redo:"Start over",restart:w,peek:()=>({t:i.t,right:i.right,text:_().slice(-60),sure:Math.max(...a),past:l.length,cells:u.length})}}var tu=(()=>{let e=[.45,.1625,-.275,-.012500000000000011,-.225,-.1625,.049999999999999996,.012500000000000011];return Float64Array.from([0,1,2,3,4,5,6,7,1,0,7,6,5,4,3,2,2,7,0,5,6,3,4,1,3,6,5,0,7,2,1,4,4,5,6,7,0,1,2,3,5,4,3,2,1,0,7,6,6,3,4,1,2,7,0,5,7,2,1,4,3,6,5,0],t=>e[t]/(1-.3*.3))})(),[ms,gs,xs,vs,ys,_s,Ms,bs]=tu;function my(n,e){let t=n+1,i=t*(e+1)*2,s=n*e,r=new Float64Array(s).fill(1),a=new Float64Array(s),o=new Float64Array(i),c=new Float64Array(i),l=new Float64Array(i),f=new Float64Array(i),d=new Float64Array(i),u=new Float64Array(i),p=new Float64Array(i),M=new Uint8Array(i),I=new Uint8Array(s),y=new Float64Array(s),h=new Float64Array(s),b=new Float64Array(8),C=(R,L)=>{let _=R/n|0,x=(_*t+R-_*n)*2;b[0]=L[x],b[1]=L[x+1],b[2]=L[x+2],b[3]=L[x+3];let T=x+t*2;return b[6]=L[T],b[7]=L[T+1],b[4]=L[T+2],b[5]=L[T+3],x};function w(R,L){L.fill(0);for(let _=0;_<s;_++){let x=C(_,R),T=x+t*2,S=a[_],v=b[0]*S,E=b[1]*S,m=b[2]*S,g=b[3]*S,P=b[4]*S,D=b[5]*S,U=b[6]*S,F=b[7]*S;L[x]+=ms*v+gs*E+xs*m+vs*g+ys*P+_s*D+Ms*U+bs*F,L[x+1]+=gs*v+ms*E+bs*m+Ms*g+_s*P+ys*D+vs*U+xs*F,L[x+2]+=xs*v+bs*E+ms*m+_s*g+Ms*P+vs*D+ys*U+gs*F,L[x+3]+=vs*v+Ms*E+_s*m+ms*g+bs*P+xs*D+gs*U+ys*F,L[T+2]+=ys*v+_s*E+Ms*m+bs*g+ms*P+gs*D+xs*U+vs*F,L[T+3]+=_s*v+ys*E+vs*m+xs*g+gs*P+ms*D+bs*U+Ms*F,L[T]+=Ms*v+vs*E+ys*m+gs*g+xs*P+bs*D+ms*U+_s*F,L[T+1]+=bs*v+xs*E+gs*m+ys*g+vs*P+Ms*D+_s*U+ms*F}for(let _=0;_<i;_++)M[_]&&(L[_]=0)}function A(R,L){p.fill(0);for(let T=0;T<s;T++){a[T]=.002+.998*r[T]**3;let S=T/n|0,v=(S*t+T-S*n)*2,E=v+t*2,m=a[T]*tu[0];for(let g=0;g<4;g++)p[v+g]+=m,p[E+g]+=m}w(o,u);let _=0;for(let T=0;T<i;T++)l[T]=M[T]?0:c[T]-u[T],f[T]=l[T]/p[T],d[T]=f[T],_+=l[T]*f[T];let x=0;for(;x<R&&_>1e-12;x++){w(d,u);let T=0;for(let m=0;m<i;m++)T+=d[m]*u[m];let S=_/T,v=0;for(let m=0;m<i;m++)o[m]+=S*d[m],l[m]-=S*u[m],f[m]=l[m]/p[m],v+=l[m]*f[m];let E=v/_;_=v;for(let m=0;m<i;m++)d[m]=f[m]+E*d[m];if(x%4===3&&performance.now()>L)break}return x}return{nx:n,ny:e,x:r,u:o,set(R,L,_=.42){c.fill(0),M.fill(0),I.fill(0);let x=ue(Math.round(_*e),2,e-3);for(let T=0;T<n;T++)I[x*n+T]=1;for(let T=0;T<=n;T++)c[(x*t+T)*2+1]=1.6/n;for(let[T,S,v]of R){let E=ue(Math.round(T*n),1,n-1),m=ue(Math.round(S*e),1,e-1);for(let g=-1;g<=1;g++)for(let P=-1;P<=1;P++){let D=((m+g)*t+E+P)*2;v?M[D]=M[D+1]=1:c[D+1]+=.5/9}for(let g=-2;g<2;g++)for(let P=-2;P<2;P++)E+P>=0&&E+P<n&&m+g>=0&&m+g<e&&Math.hypot(P+.5,g+.5)<2&&(I[(m+g)*n+E+P]=1)}for(let T=0;T<i;T++)M[T]&&(o[T]=0);L&&(r.fill(1),o.fill(0))},loosen(R){let L=0;for(let _=0;_<s;_++)L+=r[_];L/=s;for(let _=0;_<s;_++)r[_]=it(r[_],L,R)},step(R,L,_){let x=performance.now();A(L,x+_);let T=0;for(let m=0;m<s;m++){C(m,o);let g=0;for(let P=0;P<8;P++){let D=0;for(let U=0;U<8;U++)D+=tu[P*8+U]*b[U];g+=D*b[P]}y[m]=3*r[m]*r[m]*g,y[m]>T&&(T=y[m])}for(let m=0;m<e;m++)for(let g=0;g<n;g++){let P=0,D=0;for(let F=Math.max(0,m-1);F<=Math.min(e-1,m+1);F++)for(let O=Math.max(0,g-1);O<=Math.min(n-1,g+1);O++){let k=1.8-Math.hypot(O-g,F-m),W=F*n+O;k>0&&(P+=k*r[W]*y[W],D+=k)}let U=m*n+g;h[U]=Math.sqrt(P/D/r[U]/(T||1))}let S=0,v=1e3,E=(m,g)=>I[m]?1:ue(r[m]*h[m]/g,Math.max(.02,r[m]-.1),Math.min(1,r[m]+.1));for(let m=0;m<34;m++){let g=(S+v)/2,P=0;for(let D=0;D<s;D++)P+=E(D,g);P>R*s?S=g:v=g}for(let m=0;m<s;m++)r[m]=E(m,v);return performance.now()-x}}}function tp(n){let e=1,t=1,i=1,s=null,r=null,a=[0,0,1,1],o=[],c=-1,l=null,f=1,d=.22,u=0,p=!1,M=.7,I=n.preview?.2:.22,y=n.preview,h=()=>y?[[.09,.88,1],[.91,.88,1],[.5,.76]]:p?[[.09,.8,1],[.91,.8,1],[.5,.64]]:[[.06,.9,1],[.94,.9,1],[.34,.68],[.6,.68]],b=L=>s.set(o,L,M);function C(){o=h(),M=y?.8:p?.66:.7,f=1,u=0,d=I,b(!0)}let w=(L,_)=>[ue((L-a[0])/a[2],.03,.97),ue((_-a[1])/a[3],.04,.96)],A=(L,_)=>o.findIndex(([x,T])=>Math.hypot(a[0]+x*a[2]-L,a[1]+T*a[3]-_)<30),R=()=>a[1]+M*a[3];return{size(L,_,x){let T=p;e=L,t=_,i=x,p=t>e;let S=y?t*.05:p?136:Math.min(104,t*.24),v=y?t*.05:p?92:62,E=y||p?0:Math.max(24,e*.05);if(a=[E,S,e-E*2,t-S-v],s&&T===p)return;let m=y?2500:n.touch?2300:4200,g=Math.sqrt(a[2]*a[3]/m),P=Math.round(a[2]/g),D=Math.round(a[3]/g);r?.dispose(),s=my(P,D),r=Qn(P+2,D+2),C()},step(L){if(u+=L,f+=(d-f)*(1-Math.exp(-L*.8)),y){let _=.5+.32*Math.sin(Math.max(0,u-7)*.26);Math.abs(_-o[2][0])>.02&&(o[2]=[_,.76],b(),s.loosen(.02))}s.step(f,y?14:34,y?2:7)},draw(L){let{nx:_,ny:x,x:T}=s,S=r.v,v=_+2;S.fill(0);for(let P=0;P<x;P++)for(let D=0;D<_;D++)S[(P+1)*v+D+1]=T[P*_+D];let E=a[2]/_,m=a[3]/x;r.paint(L,a[0]-E,a[1]-m,a[2]+E*2,a[3]+m*2,i,{deep:E*1.4,lo:.34,hi:.98,far:E*.9});let g=y?e*.032:n.touch?13:15;for(let[P,D,U]of o)Lt(L,U?"steel":"pearl",a[0]+P*a[2],a[1]+D*a[3],g)},down(L,_){c=A(L,_),c<0&&Math.abs(_-R())<16&&(c=-2),l=[L,_,!1]},move(L,_){if(l&&(Math.hypot(L-l[0],_-l[1])>6&&(l[2]=!0),!(!l[2]||c===-1))){if(c===-2){let x=M;if(M=ue((_-a[1])/a[3],.12,.9),Math.abs(M-x)<.004){M=x;return}}else{let[x,T]=w(L,_);o[c]=[x,T,o[c][2]]}b(),s.loosen(.06),f=Math.max(f,d+.05)}},up(){if(l&&!l[2]){let L=o.filter(_=>!_[2]).length;c>=0?!o[c][2]&&L>1&&o.splice(c,1):L<7&&o.push(w(l[0],c===-2?R()-12:l[1])),b(),s.loosen(.5),f=Math.min(1,d+.25)}c=-1,l=null},more:()=>[[`Keep ${Math.round(d*100)}%`,()=>{d=d===.22?.35:d===.35?.15:.22,d>f&&s.loosen(.4)}]],read:()=>{let L=o.filter(_=>!_[2]).length;return[`${Math.round(f*100)}%`,`of the block left, holding a road and ${L} ${L===1?"weight":"weights"}`]},restart:C,dispose(){r?.dispose()},peek:()=>({keep:f,nx:s.nx,ny:s.ny,balls:o.length,road:M,left:s.x.reduce((L,_)=>L+_,0)/s.x.length})}}var ws=.1;function gy(n,e,t=.512){let i=n*e,s=()=>Array.from({length:9},()=>new Float32Array(i)),r=s(),a=s(),o=new Float32Array(i).fill(ws),c=new Float32Array(i),l=new Uint8Array(i),f=new Uint8Array(i),d={fx:0,fy:0},u=4/9,p=1/9,M=1/36,I=[0,3,4,1,2,7,8,5,6],y=[0,1,0,-1,0,1,-1,-1,1],h=[0,0,1,0,-1,1,1,-1,-1],b=[0,-1,-n,1,n,-1-n,1-n,1+n,n-1],C=(A,R,L,_)=>{let x=1-1.5*(L*L+_*_);A[0][R]=u*x;for(let T=1;T<9;T++){let S=3*(y[T]*L+h[T]*_);A[T][R]=(T<5?p:M)*(x+S+S*S/2)}};for(let A=0;A<i;A++)C(r,A,ws,0),C(a,A,ws,0);function w(){let[A,R,L,_,x,T,S,v,E]=r,[m,g,P,D,U,F,O,k,W]=a,G=[0,0,0,0,0,0,0,0,0],H=0,q=0;for(let z=1;z<e-1;z++)for(let X=1,K=z*n+1;X<n-1;X++,K++){if(l[K])continue;let oe=A[K],se,pe,be,ve,Y,de,ge,Me;if(f[K]){for(let ye=1;ye<9;ye++)if(l[K+b[ye]]){let Re=r[I[ye]][K];G[ye]=Re,H-=2*Re*y[ye],q-=2*Re*h[ye]}else G[ye]=r[ye][K+b[ye]];se=G[1],pe=G[2],be=G[3],ve=G[4],Y=G[5],de=G[6],ge=G[7],Me=G[8]}else se=R[K-1],pe=L[K-n],be=_[K+1],ve=x[K+n],Y=T[K-1-n],de=S[K+1-n],ge=v[K+1+n],Me=E[K-1+n];let Ie=oe+se+pe+be+ve+Y+de+ge+Me,re=(se+Y+Me-be-de-ge)/Ie,Qe=(pe+Y+de-ve-ge-Me)/Ie,Oe=1-1.5*(re*re+Qe*Qe),$=Ie*p,Ye=Ie*M,Pe=3*re,V=3*Qe,N=Pe+V,j=Pe-V,te=Pe*Pe/2,ce=V*V/2,_e=N*N/2,Te=j*j/2;o[K]=re,c[K]=Qe;let he=$*(Oe+Pe+te),fe=$*(Oe+V+ce),Ee=$*(Oe-Pe+te),He=$*(Oe-V+ce),Ae=Ye*(Oe+N+_e),we=Ye*(Oe-j+Te),Be=Ye*(Oe-N+_e),De=Ye*(Oe+j+Te),Je=se-he+be-Ee+Y-Ae+de-we+ge-Be+Me-De,Z=pe-fe+ve-He+Y-Ae+de-we+ge-Be+Me-De,Se=Y-Ae-de+we+ge-Be-Me+De,le=1/(.5*(t+Math.sqrt(t*t+.55*Math.sqrt(Je*Je+Z*Z+2*Se*Se)/Ie)));m[K]=oe+(Ie*u*Oe-oe)*le,g[K]=se+(he-se)*le,P[K]=pe+(fe-pe)*le,D[K]=be+(Ee-be)*le,U[K]=ve+(He-ve)*le,F[K]=Y+(Ae-Y)*le,O[K]=de+(we-de)*le,k[K]=ge+(Be-ge)*le,W[K]=Me+(De-Me)*le}for(let z=0;z<n;z++)C(a,z,ws,0),C(a,i-n+z,ws,0);for(let z=1;z<e-1;z++){let X=z*n;C(a,X,ws,0);for(let K=0;K<9;K++)a[K][X+n-1]=a[K][X+n-2];o[X+n-1]=o[X+n-2],c[X+n-1]=c[X+n-2]}d.fx=H,d.fy=q;let Q=r;r=a,a=Q}return{W:n,H:e,ux:o,uy:c,solid:l,out:d,step:w,fill(A){let R=l.slice();l.fill(0);for(let L=2;L<e-2;L++)for(let _=3;_<n-3;_++){let x=!1;for(let T=0,S=A.length-1;T<A.length;S=T++){let[v,E]=A[T],[m,g]=A[S];E>L!=g>L&&_<(m-v)*(L-E)/(g-E)+v&&(x=!x)}x&&(l[L*n+_]=1)}for(let L=n+1;L<i-n-1;L++){l[L]?o[L]=c[L]=0:R[L]&&(C(r,L,0,0),C(a,L,0,0)),f[L]=0;for(let _=1;_<9;_++)l[L+b[_]]&&(f[L]=1)}},at(A,R){A=ue(A,0,n-1.001),R=ue(R,0,e-1.001);let L=A|0,_=R|0,x=A-L,T=R-_,S=_*n+L,v=(1-x)*(1-T),E=x*(1-T),m=(1-x)*T,g=x*T;return[o[S]*v+o[S+1]*E+o[S+n]*m+o[S+n+1]*g,c[S]*v+c[S+1]*E+c[S+n]*m+c[S+n+1]*g]}}}var xy=Array.from({length:60},(n,e)=>{let t=e<30?1:-1,i=e<30?e/30:(60-e)/30,s=(1-Math.cos(i*Math.PI))/2,r=5*.17*(.2969*Math.sqrt(s)-.126*s-.3516*s*s+.2843*s**3-.1036*s**4)+.006,a=.07*Math.sin(Math.PI*s);return[s-.42,-a-t*r]}),nu={Wing:[xy,.1],Ball:[Array.from({length:40},(n,e)=>[Math.cos(e/40*6.2832)*.27,Math.sin(e/40*6.2832)*.27]),0],Plate:[[[-.05,-.4],[.05,-.4],[.05,.4],[-.05,.4]],.3]};function np(n){let e=1,t=1,i=1,s=null,r=!1,a=1,o="Wing",c=null,l=.1,f=null,d=null,u=null,p=[],M=0,I=0,y=0,h=0,b=1,C=n.preview?6:5,w=(_,x)=>r?[t>e?e-x*a:0,_*a]:[_*a,x*a],A=(_,x)=>r?[x/a,(e-_)/a]:[_/a,x/a];function R(){let[_]=c?[c]:nu[o],x=n.preview?s.W*.42:Math.min(s.W*.34,s.H*.6),T=c?1:x,S=Math.cos(l),v=Math.sin(l),E=s.W*(n.preview?.36:.32),m=s.H/2,g=_.map(([H,q])=>[E+(H*S-q*v)*T,m+(H*v+q*S)*T]);b=Math.max(...g.map(H=>H[0]))-Math.min(...g.map(H=>H[0])),b=Math.max(b,Math.max(...g.map(H=>H[1]))-Math.min(...g.map(H=>H[1]))),s.fill(g);let P=u.v,D=s.W;P.fill(0);let U=g.map(H=>H[0]),F=g.map(H=>H[1]),O=Math.max(1,Math.min(...U)-6|0),k=Math.min(D-2,Math.max(...U)+7|0),W=Math.max(1,Math.min(...F)-6|0),G=Math.min(s.H-2,Math.max(...F)+7|0);for(let H=W;H<=G;H++)for(let q=O;q<=k;q++){let Q=!1,z=1e9;for(let X=0,K=g.length-1;X<g.length;K=X++){let[oe,se]=g[X],[pe,be]=g[K],ve=pe-oe,Y=be-se;se>H!=be>H&&q<ve*(H-se)/Y+oe&&(Q=!Q);let de=ue(((q-oe)*ve+(H-se)*Y)/(ve*ve+Y*Y||1)),ge=q-oe-ve*de,Me=H-se-Y*de;z=Math.min(z,ge*ge+Me*Me)}z=Math.sqrt(z)*(Q?1:-1),P[r?q*s.H+(s.H-1-H):H*D+q]=ue(.42+(z+.6)*.11)}}function L(){let _=n.preview?22:ue(Math.round(s.H*.26),20,44);p=Array.from({length:_},(x,T)=>{let S=(T+.5)/_*(s.H-4)+2;return{y:S,pts:Array.from({length:Math.ceil(s.W*.12/1.4)},(v,E)=>[s.W*.12-E*1.4,S]).filter(v=>v[0]>0)}})}return{size(_,x,T){let S=s&&r;e=_,t=x,i=T,r=t>e*1.15;let v=r?t:e,E=r?e:t,m=n.preview?9e3:n.touch?15e3:3e4,g=Math.sqrt(v*E/m);if(s&&S===r&&Math.abs(Math.ceil(v/g)-s.W)<3){a=v/(s.W-1);return}a=g,s=gy(Math.ceil(v/g)+1,Math.ceil(E/g)+1,n.preview?.518:.512),u?.dispose(),u=Qn(r?s.H:s.W,r?s.W:s.H),R(),L()},step(_){if(h+=_,M++,n.preview){let E=.1+.3*Math.max(0,Math.sin(h*.45-.6));Math.abs(E-l)>.02&&(l=E,R())}let x=performance.now(),T=0;for(;T<C&&(T<2||performance.now()-x<9);T++)s.step();let S=.5*ws*ws*b,v=.03;I+=(s.out.fx/S-I)*v,y+=(-s.out.fy/S-y)*v;for(let E of p){for(let m of E.pts){let[g,P]=s.at(m[0],m[1]),[D,U]=s.at(m[0]+g*T/2,m[1]+P*T/2);m[0]+=D*T,m[1]+=U*T}for((!E.pts.length||E.pts[E.pts.length-1][0]>1.3)&&E.pts.push([0,E.y]);E.pts.length&&E.pts[0][0]>s.W-1.5;)E.pts.shift();for(let m=E.pts.length-1;m>0;m--){let g=E.pts[m],P=E.pts[m-1];if(s.solid[(g[1]+.5|0)*s.W+(g[0]+.5|0)]){P&&(P[2]=1),E.pts.splice(m,1),E.pts[m]&&(E.pts[m][2]=1);continue}if(g[2])continue;let D=Math.hypot(g[0]-P[0],g[1]-P[1]);D>9?g[2]=1:D>2.4&&E.pts.length<(n.preview?260:560)&&E.pts.splice(m,0,[(g[0]+P[0])/2,(g[1]+P[1])/2])}E.pts.length>640&&E.pts.shift()}},draw(_){let x=n.preview?1:1.25,T=(p.length-1)/2;if(_.lineJoin=_.lineCap="round",p.forEach((E,m)=>{let g=Math.abs(m-T)<1.1;_.strokeStyle=g?Pt:"rgba(11,12,13,.62)",_.lineWidth=g?x*1.5:x,_.beginPath(),E.pts.forEach((P,D)=>{let[U,F]=w(P[0],P[1]);D&&!P[2]?_.lineTo(U,F):_.moveTo(U,F)}),_.stroke()}),!n.preview){let E=t>e,m=0,g=E?0:-20,P=E?250:270,D=E?200:170;_.save(),_.globalCompositeOperation="destination-out",_.translate(m,g),_.scale(P,D);let U=_.createRadialGradient(.3,E?.52:.44,0,.3,E?.52:.44,.62);U.addColorStop(0,"#000"),U.addColorStop(.55,"#000"),U.addColorStop(1,"#0000"),_.fillStyle=U,_.fillRect(-.4,0,1.6,1.2),_.restore()}let S=r?e-(s.H-1)*a-a/2:-a/2,v=-a/2;u.paint(_,S,v,(r?s.H:s.W)*a,(r?s.W:s.H)*a,i,{deep:a*2.2,lo:.42,hi:1,far:a*1.6}),d&&gi(_,d,yt,3)},down(_,x){let[T,S]=A(_,x),v=s.W*.32,E=s.H/2;Math.hypot(T-v,S-E)<b*.62?f=[Math.atan2(S-E,T-v),l,T,S]:d=[[_,x]]},move(_,x){if(f){let[,T]=A(_,x),S=ue(f[1]+(T-f[3])/s.H*2.6*(f[2]<s.W*.32?-1:1),-1.2,1.2);Math.abs(S-l)>.012&&(l=S,R())}else if(d){let T=d[d.length-1];Math.hypot(_-T[0],x-T[1])>5&&d.push([_,x])}},up(){f=null;let _=d;if(d=null,!_)return;let x=_.map(([D,U])=>A(D,U)),T=x.map(D=>D[0]),S=x.map(D=>D[1]),v=Math.max(...T)-Math.min(...T),E=Math.max(...S)-Math.min(...S);if(Math.min(v,E)<5||x.length<8)return n.tell?.("Draw a closed shape",2500);let m=Math.min(1,s.W*.4/v,s.H*.6/E),g=(Math.max(...T)+Math.min(...T))/2,P=(Math.max(...S)+Math.min(...S))/2;c=x.map(([D,U])=>[(D-g)*m,(U-P)*m]),l=0,R()},key(_,x){if(x){if(_==="ArrowUp"||_==="ArrowRight")l=ue(l+.05,-1.2,1.2);else if(_==="ArrowDown"||_==="ArrowLeft")l=ue(l-.05,-1.2,1.2);else return;R()}},more:()=>[[c?"Yours":o,()=>{let _=Object.keys(nu);o=c?_[0]:_[(_.indexOf(o)+1)%_.length],c=null,l=nu[o][1],R()}]],read:()=>[Math.max(0,I).toFixed(2),`drag. Lift: ${y.toFixed(2)}`],restart(){c=null,o="Wing",l=.1,s=null,this.size(e,t,i)},dispose(){u?.dispose()},peek:()=>({drag:I,lift:y,tilt:l,name:o,own:!!c,W:s.W,H:s.H,ok:s.ux.every(isFinite)})}}function vy(n,e=1e4){let t=new Map,i=e-1,s=e+1,r=0,a=e,o=e,c=0,l=[],f=h=>t.get(h)||0,d=(h,b)=>{b?t.set(h,b):t.delete(h)},u=()=>{for(let h=0;f(i)<=0&&h<300;h++)i--;for(let h=0;f(s)>=0&&h<300;h++)s++};for(let h=1;h<90;h++){let b=20+18*Math.sqrt(h);d(e-h,Math.round(b*(.5+n()))),d(e+h,-Math.round(b*(.5+n())))}function p(h,b){let C=o,w=b,A=0;for(let R=0;R<400&&w>0;R++){u();let L=h>0?s:i,_=Math.abs(f(L)),x=Math.min(_,w);if(!x)break;d(L,f(L)+h*x),w-=x,A+=x*L,o=L,l.push([L,h*x])}return u(),{got:b-w,price:A/Math.max(1,b-w),from:C,to:o}}function M(h,b,C){(h>0?b>=s:b<=i)||(d(b,f(b)+h*C),h>0?i=Math.max(i,b):s=Math.min(s,b))}function I(h){c+=h,l=[],a+=yn(n)*5.5*Math.sqrt(h),r+=(-r*.5+yn(n)*.9/Math.sqrt(h)*.55)*h;let b=(i+s)/2;for(let C=y(420*h);C>0;C--){let w=n()<.5+ue((a-b)*.006,-.2,.2)?1:-1,A=1+Math.floor(-Math.log(n()||1e-9)*13*(n()<.3?2.4:1)),R=n()<.015&&A>6;M(w,w>0?s-A:i+A,R?260+n()*500|0:4+n()*26|0)}for(let[C,w]of t){let A=Math.abs(C-b);A>130?t.delete(C):n()<h*(.3+A*.004)&&d(C,Math.trunc(w*n()*.9))}for(let C=y(30*h*(1+Math.abs(r)*.9));C>0;C--){let w=.5+.34*Math.tanh(r*.9+(a-b)*.035);p(n()<w?1:-1,8+Math.exp(yn(n)*.9+3)|0)}u()}let y=h=>{let b=0,C=Math.exp(-h);if(h>30)return Math.max(0,Math.round(h+yn(n)*Math.sqrt(h)));let w=n();for(;w>C;)b++,w*=n();return b};return{step:I,take:p,book:t,get bid(){return i},get ask(){return s},get last(){return o},get trades(){return l},get mid(){return(i+s)/2},get time(){return c}}}function ip(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=0,c=3,l=6,f=0,d=0,u=1e4,p=[],M=[],I=0,y=1e4,h=0,b=90,C=0,w=0,A=60,R=new Map,L=Tt(n.preview?12:Date.now()&65535),_=n.preview?.1:.075,x=g=>`$${(g/100).toFixed(2)}`,T=()=>{s=vy(L),p=[],M=[],R.clear();for(let g=0;g<40;g++)s.step(.1);if(u=y=s.mid,o)for(let g=0;g<o;g++)E()},S=()=>Math.ceil(A);function v(g){let P=1-Math.exp(-g*5);for(let[D,U]of s.book){let F=Math.abs(U),O=R.get(D)||0;R.set(D,O+(F-O)*P)}for(let[D,U]of R)s.book.has(D)||(U<1?R.delete(D):R.set(D,U*(1-P)))}function E(){s.step(_),v(_);let g=Math.floor(s.mid-75),P=new Uint8Array(150);for(let F=0;F<150;F++){let O=R.get(g+F)||0;P[F]=Math.round(255*(1-Math.exp(-O/420)))}let D=0,U=0;for(let[,F]of s.trades)F>0?D+=F:U-=F;p.push({lo:g,c:P,p:y+=(s.mid-y)*.45,bid:s.bid,ask:s.ask,buy:D,sell:U}),p.length>o+2&&(p.shift(),M=M.filter(F=>--F.i>0))}function m(g){let P=s.mid,D=s.take(g,900);if(!D.got)return;M.push({i:p.length-1,p:D.to,side:g});let U=Math.max(1,Math.round(Math.abs(s.mid-P)));n.tell?.(`You ${g>0?"bought":"sold"} ${D.got} at ${x(D.price)} on average. That moved the price ${U} ${U===1?"cent":"cents"}`,5e3)}return{size(g,P,D){e=g,t=P,i=D;let U=n.preview;for(b=U?e*.17:t>e?92:168,C=U?0:t>e?148:t<500?78:132,w=U?0:58,A=U||t<500?34:52,l=(t-C-w)/A,c=U?3:t>e?2.5:4,o=Math.ceil((e-b)/c)+1,r=Object.assign(document.createElement("canvas"),{width:o+1,height:600}),a=r.getContext("2d"),s||T();p.length<o;){let F=p[0];F?p.unshift({...F,buy:0,sell:0}):E()}for(;p.length>o+2;)p.shift()},step(g){for(I+=g,d+=g;d>_;)d-=_,E();u+=(s.mid-u)*(1-Math.exp(-g*1.4))},draw(g){let P=t-C-w,D=z=>C+P/2-(z-u)*l,U=p.length,F=d/_,O=z=>e-b-(U-1-z+F)*c,k=Math.floor(u-75),W=a.createImageData(o+1,600),G=W.data;for(let z=Math.max(0,U-o-1),X=o+1-(U-z);z<U;z++,X++){let{lo:K,c:oe}=p[z];if(!(X<0))for(let se=0;se<150;se++){let pe=k+149-se-K;if(pe<0||pe>149)continue;let be=oe[pe]*.62;for(let ve=0;ve<3;ve++){let Y=((se*4+ve)*(o+1)+X)*4;G[Y]=11,G[Y+1]=12,G[Y+2]=13,G[Y+3]=be}}}a.putImageData(W,0,0),g.save(),g.beginPath(),g.rect(0,C,e-b,P),g.clip(),g.imageSmoothingEnabled=!1,g.drawImage(r,O(U-1)-o*c,D(k+149)-l/2,(o+1)*c,150*l),g.imageSmoothingEnabled=!0;let H=n.preview?1.8:2.4;for(let[z,X]of[["rgba(246,246,244,.9)",H*3],[Pt,H]]){g.strokeStyle=z,g.lineWidth=X,g.lineJoin="round",g.beginPath();for(let K=0;K<U;K++){let oe=O(K)+c/2,se=D(p[K].p);K?g.lineTo(oe,se):g.moveTo(oe,se)}g.lineTo(e-b,D(y)),g.stroke()}for(let z of M){let X=O(z.i)+c/2,K=D(p[z.i].p);g.fillStyle="#fff",g.strokeStyle=yt,g.lineWidth=2,g.beginPath(),g.arc(X,K,6,0,7),g.fill(),g.stroke()}g.restore();let q=e-b+(n.preview?6:10),Q=b-(n.preview?8:t>e?58:88);for(let[z,X]of R){let K=D(z);if(K<C||K>C+P)continue;let oe=Q*(1-Math.exp(-X/420));g.fillStyle=z<=s.bid?"rgba(11,12,13,.85)":"rgba(11,12,13,.42)",g.fillRect(q,K-l/2+.75,oe,Math.max(1,l-1.5))}if(!n.preview){let z=t>e?13:15,X=10;for(let pe=Math.ceil((u-A/2+2)/X)*X;pe<u+A/2-1;pe+=X)Math.abs(pe-y)>3&&Zt(g,x(pe),e-(t>e?8:18),D(pe)+z*.35,z,Wi,"right");let K=D(y);g.fillStyle=Pt;let oe=t>e?50:66,se=z+10;g.beginPath(),g.roundRect?g.roundRect(e-oe-(t>e?3:10),K-se/2,oe,se,4):g.rect(e-oe-10,K-se/2,oe,se),g.fill(),Zt(g,x(y),e-(t>e?8:18),K+z*.35,z,"#fff","right")}},key(g,P){P&&(g==="ArrowUp"&&m(1),g==="ArrowDown"&&m(-1))},more:()=>[["Buy 900",()=>m(1)],["Sell 900",()=>m(-1)]],read:()=>{let g=s.ask-s.bid;return[x(y),`buyers and sellers are ${g} ${g===1?"cent":"cents"} apart`]},restart:T,peek:()=>({last:s.last,bid:s.bid,ask:s.ask,levels:s.book.size,mine:M.length})}}var yy=Uint16Array.from({length:65536},(n,e)=>Jn.toHalfFloat((e-32768)/4096)),iu=n=>yy[n<=-8?0:n>=7.99?65535:n*4096+32768|0],_y=.105,sp=[.55,.75];function rp(n){let e=1,t=1,i=1,s=0,r=0,a,o,c,l,f=1,d=0,u=[],p=-1,M=null,I=!1,y=1.2,h=null,b=null,C=null,w=null,A=null,R=Tt(4),L=Array.from({length:7},(P,D)=>{let U=[.5,1.9,3.3,4.4,5.6,.1,2.6][D],F=[10,13.5,12,17,15,24,29][D];return{x:Math.cos(U)*F,y:Math.sin(U)*F,s:Math.sqrt(F)*.62,a:.74/Math.pow(F/9,1.05),p:D*1.7}}),_,x,T,S;function v(P,D,U,F){let O=P/f,k=D/f,W=Math.max(1.5,U/f),G=Math.ceil(W*2.2);for(let H=Math.max(1,k-G|0);H<Math.min(r-1,k+G);H++)for(let q=Math.max(1,O-G|0);q<Math.min(s-1,O+G);q++){let Q=((q-O)**2+(H-k)**2)/(W*W);Q<5&&(o[H*s+q]+=F*Math.exp(-Q)*(1-Q*.55))}}function E(){let P=Math.min(e,t);u=[["steel",.36,.42,.066],["black",.62,.6,.088],["pearl",.7,.3,.048]].map(([D,U,F,O])=>({k:D,x:U*e,y:F*t,r:O*P*(n.preview?1.15:1),vx:0,vy:0}))}function m(P){if(A===P)return;A=P;let D=n.preview?150:n.touch?170:260,U=new Xt(1,1,D,Math.round(D*t/e));b=new Rt(8,8,{type:Et,depthBuffer:!1});let F={T:{value:null},size:{value:new je},deep:{value:1}};h=new qt;let O=new mt(U,new St({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:os,blendEquation:fi,blendSrc:di,blendDst:di,uniforms:F,vertexShader:`precision highp float;uniform sampler2D T;uniform vec2 size;uniform float deep;varying vec2 a,b;${Pr} void main(){vec2 s=vec2(uv.x,1.-uv.y)*1.36-.18;vec2 G=cubic(T,clamp(s,0.,1.),0).gb;a=s*size;b=a-G*deep*1.0;vec2 q=b/size;gl_Position=vec4(q.x*2.-1.,q.y*2.-1.,0.,1.);}`,fragmentShader:"precision highp float;varying vec2 a,b;void main(){float o=length(dFdx(a))*length(dFdy(a)),n=length(dFdx(b))*length(dFdy(b));vec2 ax=dFdx(a),ay=dFdy(a),bx=dFdx(b),by=dFdy(b);o=abs(ax.x*ay.y-ax.y*ay.x);n=abs(bx.x*by.y-bx.y*by.x);gl_FragColor=vec4(min(o/max(n,1e-4),14.));}"}));O.frustumCulled=!1,h.add(O);let k={...F,C:{value:b.texture},B:{value:[0,1,2].map(()=>new bt)},tile:{value:100},unit:{value:1}};w=new qt;let W=new mt(new Xt(2,2),new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:k,vertexShader:"varying vec2 q;void main(){q=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D T,C;uniform vec2 size;uniform float deep,tile,unit;uniform vec4 B[3];${Pr} ${Wl} ${ql}
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      vec3 light(vec2 f){vec2 s=f/size,d=vec2(deep*.010)/size;return vec3(texture2D(C,s-d).r,texture2D(C,s).r,texture2D(C,s+d).r);}
      void main(){vec2 p=q*size;vec3 g=cubic(T,q,0).rgb;vec2 G=g.gb,f=p-G*deep*.62;vec2 c=abs(fract(f/tile)-.5)*tile,id=floor(f/tile);float j=tile*.5-max(c.x,c.y),seam=1.-smoothstep(unit*.8,unit*2.2,j),tone=hash(id+3.);vec3 stone=vec3(.80,.815,.80)*(.945+.075*tone);stone*=mix(1.,.60,seam);stone*=.985+.03*hash(floor(f/unit*.8));
       vec3 L=light(f);float sh=1.;for(int i=0;i<3;i++){float d=length(f-B[i].xy-vec2(${sp[0]},${sp[1]})*deep*.62)/B[i].z;sh*=mix(.16,1.,smoothstep(.72,1.22,d));float e=length(p-B[i].xy)/B[i].z;sh*=mix(.62,1.,smoothstep(.96,1.10,e));}
       vec3 col=stone*(vec3(.235,.27,.29)*(1.-.35*(1.-sh))+vec3(.80,.765,.70)*(L*.62+.05)*sh);col*=vec3(.66,.925,.95);
       vec3 n=normalize(vec3(-G*1.15,1.)),r=vec3(2.*n.z*n.x,-2.*n.z*n.y,2.*n.z*n.z-1.);float F=.035+.9*pow(1.-n.z,3.);col+=vec3(1.,.99,.97)*room(r,.6)*F*.85;
       col=col*1.18;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));W.frustumCulled=!1,w.add(W),w.u=k}let g=(P,D)=>{let U=ue(P/f|0,1,s-2),F=ue(D/f|0,1,r-2),O=F*s+U;return[c[O*4+4]-c[O*4-4],c[(O+s)*4]-c[(O-s)*4]]};return{size(P,D,U){let F=e,O=t;e=P,t=D,i=U;let k=n.preview?15e3:n.touch?22e3:46e3;if(f=Math.sqrt(e*t/k),s=Math.ceil(e/f)+1,r=Math.ceil(t/f)+1,a=new Float32Array(s*r),o=new Float32Array(s*r),c=new Float32Array(s*r*4),l?.dispose(),l=new Kn(new Uint16Array(s*r*4),s,r,ln,Et),l.minFilter=l.magFilter=Mt,[_,x]=[0,1].map(()=>L.map(()=>new Float32Array(s))),[T,S]=[0,1].map(()=>L.map(()=>new Float32Array(r))),u.length)for(let W of u)W.x*=e/F,W.y*=t/O;else E();A=null,b?.dispose()},step(P){d+=P;let D=n.preview?3:2;d>y&&(y=d+(I?.05+R()*.08:n.preview?1.6+R()*2:3+R()*3),(I||n.preview)&&v(R()*e,R()*t,Math.min(e,t)*(I?.012:.03),I?-.42:-.24));for(let H=0;H<D;H++){for(let q=1;q<r-1;q++)for(let Q=1,z=q*s+1;Q<s-1;Q++,z++)o[z]=(o[z]+((a[z-1]+a[z+1]+a[z-s]+a[z+s])*.25-a[z])*.62)*.9925;for(let q=0;q<a.length;q++)a[q]+=o[q];for(let q=0;q<s;q++)a[q]=a[q+s],a[(r-1)*s+q]=a[(r-2)*s+q];for(let q=0;q<r;q++)a[q*s]=a[q*s+1],a[q*s+s-1]=a[q*s+s-2]}let U=Math.max(e,t);L.forEach((H,q)=>{for(let Q=0;Q<s;Q++){let z=H.x*Q*f/U*1.7-H.s*d+H.p;_[q][Q]=Math.sin(z)*H.a,x[q][Q]=Math.cos(z)*H.a}for(let Q=0;Q<r;Q++){let z=H.y*Q*f/U*1.7;T[q][Q]=Math.sin(z),S[q][Q]=Math.cos(z)}});let F=0;for(let H=0;H<a.length;H+=7)F+=a[H];F/=a.length/7;for(let H=0,q=0;H<r;H++)for(let Q=0;Q<s;Q++,q++){let z=a[q]-F;for(let X=0;X<7;X++)z+=_[X][Q]*S[X][H]+x[X][Q]*T[X][H];c[q*4]=z}let O=26/(U/f)*10,k=l.image.data,W=U/f/100*.56;for(let H=0,q=0;H<r;H++)for(let Q=0;Q<s;Q++,q++){let z=Q?q-1:q,X=Q<s-1?q+1:q,K=H?q-s:q,oe=H<r-1?q+s:q;k[q*4]=iu(c[q*4]),k[q*4+1]=iu((c[X*4]-c[z*4])*W),k[q*4+2]=iu((c[oe*4]-c[K*4])*W)}l.needsUpdate=!0;let G=Math.min(e,t);u.forEach((H,q)=>{if(q===p&&M){let z=H.x,X=H.y;H.x+=(M[0]-H.x)*Math.min(1,P*14),H.y+=(M[1]-H.y)*Math.min(1,P*14),H.vx=(H.x-z)/P,H.vy=(H.y-X)/P}else{let[z,X]=g(H.x,H.y);H.vx+=-z*W*G*1.5*P,H.vy+=-X*W*G*1.5*P;let K=Math.exp(-P*.9);H.vx*=K,H.vy*=K,H.x+=H.vx*P,H.y+=H.vy*P}H.x<H.r&&(H.x=H.r,H.vx=Math.abs(H.vx)*.6),H.x>e-H.r&&(H.x=e-H.r,H.vx=-Math.abs(H.vx)*.6),H.y<H.r&&(H.y=H.r,H.vy=Math.abs(H.vy)*.6),H.y>t-H.r&&(H.y=t-H.r,H.vy=-Math.abs(H.vy)*.6);let Q=Math.hypot(H.vx,H.vy);if(Q>G*.05){let z=Math.min(1,Q/G)*.1;v(H.x+H.vx/Q*H.r*.8,H.y+H.vy/Q*H.r*.8,H.r*.55,z),v(H.x-H.vx/Q*H.r*.8,H.y-H.vy/Q*H.r*.8,H.r*.55,-z)}for(let z of u){if(z===H)continue;let X=z.x-H.x,K=z.y-H.y,oe=Math.hypot(X,K)||1,se=H.r+z.r-oe;if(se>0){let pe=X/oe,be=K/oe;H.x-=pe*se/2,H.y-=be*se/2,z.x+=pe*se/2,z.y+=be*se/2;let ve=(H.vx-z.vx)*pe+(H.vy-z.vy)*be;ve>0&&(H.vx-=pe*ve*.9,H.vy-=be*ve*.9,z.vx+=pe*ve*.9,z.vy+=be*ve*.9)}}})},draw(P){let D=Math.round(e*i),U=Math.round(t*i),F=Ii(D,U);if(!F){P.fillStyle="#b9d3d6",P.fillRect(0,0,e,t);for(let G of u)$t(P,G.k,G.x,G.y,G.r);return}m(F);let O=w.u,k=Math.max(e,t),W=n.preview?.8:Math.min(1,1100/D);b.setSize(Math.round(D*W),Math.round(U*W)),O.T.value=l,O.size.value.set(D,U),O.deep.value=k*_y*i*(n.preview?1.1:.8),O.tile.value=Math.min(e,t)*i/(n.preview?3:5),O.unit.value=Math.max(1,i*.9),u.forEach((G,H)=>O.B.value[H].set(G.x*i,G.y*i,G.r*i,0)),F.r.setRenderTarget(b),F.r.clear(),F.r.render(h,F.cam),Pi(F,w,P,D,U,0,0,e,t);for(let G of u)$t(P,G.k,G.x,G.y,G.r)},down(P,D){M=[P,D],p=u.findIndex(U=>Math.hypot(U.x-P,U.y-D)<U.r+14),p<0&&v(P,D,Math.min(e,t)*.034,-.42)},move(P,D){let U=M||[P,D],F=Math.hypot(P-U[0],D-U[1]);p<0&&F>1&&F<300&&v(P,D,Math.min(e,t)*.026,-Math.min(.11,F*.005)),M=[P,D]},up(){p=-1,n.touch&&(M=null)},out(){p<0&&(M=null)},read:()=>null,restart(){a.fill(0),o.fill(0),u=[],E()},redo:"Calm",more:()=>[[I?"Stop the rain":"Rain",()=>{I=!I,y=d}]],dispose(){l?.dispose(),b?.dispose()},peek:()=>({nx:s,ny:r,balls:u.map(P=>[P.x|0,P.y|0]),rain:I,top:a.reduce((P,D)=>Math.max(P,Math.abs(D)),0)})}}var La=[["Coral",.056,.062],["Maze",.03,.057],["Spots",.035,.0648],["Worms",.054,.063]];function ap(n){let e=1,t=1,i=0,s=1,r=0,a=0,o,c,l,f,d=null,u=1,p=0,M=0,I=null,y=!1,h=[0,0],b=10,C=0,w=Tt(12);function A(x,T,S){let v=x/u,E=T/u;for(let m=Math.max(1,E-S|0);m<=Math.min(a-2,E+S);m++)for(let g=Math.max(1,v-S|0);g<=Math.min(r-2,v+S);g++)if((g-v)**2+(m-E)**2<=S*S){let P=m*r+g;c[P]=.5+w()*.1,o[P]=.35}}function R(){o.fill(1),c.fill(0),h=[e/2,t/2];for(let x=0;x<9;x++){let T=x/9*6.2832+w()*.5;A(h[0]+Math.cos(T)*b*(1.5+w()*.5),h[1]+Math.sin(T)*b*(1.5+w()*.5),2.6)}M=0}function L(){let[,x,T]=La[p],S=x+T;for(let v=1;v<a-1;v++){let E=v*r+1;for(let m=1;m<r-1;m++,E++){let g=o[E],P=c[E],D=g*P*P;l[E]=g+.208*(o[E-1]+o[E+1]+o[E-r]+o[E+r]-4*g)-D+x*(1-g),f[E]=P+.104*(c[E-1]+c[E+1]+c[E-r]+c[E+r]-4*P)+D-S*P}}for(let v=0;v<r;v++)l[v]=l[(a-1)*r+v]=1,f[v]=f[(a-1)*r+v]=0;for(let v=0;v<a;v++)l[v*r]=l[v*r+r-1]=1,f[v*r]=f[v*r+r-1]=0;[o,l]=[l,o],[c,f]=[f,c]}function _(){let x=h[0]/u,T=h[1]/u,S=b/u*1.75;for(let v=Math.max(1,T-S|0);v<=Math.min(a-2,T+S);v++)for(let E=Math.max(1,x-S|0);E<=Math.min(r-2,x+S);E++){let m=Math.hypot(E-x,v-T)/S;if(m<1){let g=v*r+E,P=m<.72?0:(m-.72)/.28;c[g]*=.75+.25*P}}}return{size(x,T,S){let v=n.preview?0:T>x?148:108,E=!n.preview&&T<500?34:n.preview?0:54;if(r&&Math.abs(x-e)+Math.abs(T-v-E-t)<4){s=S;return}e=x,t=T-v-E,i=v,s=S;let m=n.preview?11500:n.touch?19e3:4e4;if(u=Math.sqrt(e*t/m),r=Math.ceil(e/u)+1,a=Math.ceil(t/u)+1,[o,c,l,f]=[0,1,2,3].map(()=>new Float32Array(r*a)),b=Math.max(12,Math.min(e,t)*(n.preview?.065:.042)),d?.dispose(),d=Qn(r,a),R(),n.preview)for(let g=0;g<1500;g++)L(),_()},step(x){M+=x;let T=n.preview?7:n.touch?9:12;for(let v=0;v<T;v++)L();_(),I&&y==="draw"&&A(I[0],I[1],2.6),n.preview&&M>34&&(p=(p+1)%3,R());let S=0;for(let v=0;v<c.length;v+=5)c[v]>.16&&S++;C=S*5/c.length},draw(x){let T=d.v;for(let S=0;S<T.length;S++)T[S]=c[S]*2.3;d.paint(x,0,i,r*u,a*u,s,{deep:u*3,lo:.3,hi:.86,far:u*3}),Lt(x,"steel",h[0],h[1]+i,b)},down(x,T){T-=i,Math.hypot(x-h[0],T-h[1])<b+14?y="stone":(y="draw",I=[x,T])},move(x,T){if(T-=i,y==="stone")h=[ue(x,b,e-b),ue(T,b,t-b)];else if(y==="draw"){let S=I,v=Math.hypot(x-S[0],T-S[1]),E=Math.ceil(v/(u*3));for(let m=1;m<=E;m++)A(S[0]+(x-S[0])*m/E,S[1]+(T-S[1])*m/E,2.6);I=[x,T]}},up(){y=!1,I=null},read:()=>[Math.round(C*100)+"%","of the dish covered"],restart:R,redo:"Clear",more:()=>[[La[(p+1)%La.length][0],()=>{p=(p+1)%La.length}]],dispose(){d?.dispose()},peek:()=>({nx:r,ny:a,full:C,kind:La[p][0],bad:c.some(x=>!(x>-1&&x<2))})}}function lp(n){let e=1,t=1,i=0,s,r,a,o,c,l,f,d,u,p=1,M=0,I=0,y=0,h=null,b=4,C=1,w,A=0,R=Tt(21),L=new Int32Array(8),_=new Float32Array(8),x=null;function T(){for(let v=0;v<i;v++){let E=R()*6.2832,m=Math.sqrt(R())*C*.22;s[v]=e/2+Math.cos(E)*m,r[v]=t/2+Math.sin(E)*m,a[v]=.3+R()*.4,o[v]=C*.24,c[v]=(R()-.5)*C*.1,l[v]=0}}function S(){if(x)return x;x=document.createElement("canvas"),x.width=x.height=64;let v=x.getContext("2d"),E=v.createRadialGradient(32,32,0,32,32,32);for(let[m,g]of[[0,.34],[.4,.21],[.7,.07],[1,0]])E.addColorStop(m,`rgba(12,13,18,${g})`);return v.fillStyle=E,v.fillRect(0,0,64,64),x}return{size(v,E){let m=e,g=t,P=i;e=v,t=E,C=Math.min(Math.max(e,t*1.1),t*1.6);let D=n.preview?260:n.touch?420:900;if(b=n.preview?Math.max(2.6,e*.0125):n.touch?4.4:6,D!==P)i=D,[s,r,a,o,c,l,f]=Array.from({length:7},()=>new Float32Array(i)),d=new Int32Array(i),w=Array.from({length:i},(U,F)=>F),T();else for(let U=0;U<i;U++)s[U]*=e/m,r[U]*=t/g;p=C*.055,M=Math.ceil(e/p)+2,I=Math.ceil(t/p)+2,u=new Int32Array(M*I)},step(v){y+=v;let E=C*.27,m=e/2+Math.sin(y*.37)*e*.24+Math.sin(y*.91)*e*.06,g=t/2+Math.sin(y*.53+1)*t*.2,P=.5+.3*Math.sin(y*.61),D=h||(n.preview&&y%13>9.5?[e*((y%13-9.5)/3.5),t*(.3+.4*Math.sin(Math.floor(y/13)*2.4)**2)]:null),U=C*(n.preview?.17:.13),F=b*4.7;u.fill(-1);for(let k=0;k<i;k++){let W=ue(r[k]/p|0,0,I-1)*M+ue(s[k]/p|0,0,M-1);d[k]=u[W],u[W]=k}let O=0;for(let k=0;k<i;k++){let W=0,G=ue(s[k]/p|0,0,M-1),H=ue(r[k]/p|0,0,I-1);for(let ge=Math.max(0,H-1);ge<=Math.min(I-1,H+1);ge++)for(let Me=Math.max(0,G-1);Me<=Math.min(M-1,G+1);Me++){let Ie=0;for(let re=u[ge*M+Me];re>=0&&Ie<26;re=d[re]){if(re===k)continue;Ie++;let Qe=s[re]-s[k],Oe=r[re]-r[k],$=(a[re]-a[k])*C*.3,Ye=Qe*Qe+Oe*Oe+$*$;if(W<7||Ye<_[W-1]){let Pe=W<7?W++:6;for(;Pe>0&&_[Pe-1]>Ye;)_[Pe]=_[Pe-1],L[Pe]=L[Pe-1],Pe--;_[Pe]=Ye,L[Pe]=re}}}let q=0,Q=0,z=0;if(W){let ge=0,Me=0,Ie=0,re=0,Qe=0,Oe=0;for(let $=0;$<W;$++){let Ye=L[$],Pe=Math.sqrt(_[$])||1;if(ge+=s[Ye],Me+=r[Ye],Ie+=a[Ye],re+=o[Ye],Qe+=c[Ye],Oe+=l[Ye],Pe<F){let V=(1-Pe/F)*C*3.4;q-=(s[Ye]-s[k])/Pe*V,Q-=(r[Ye]-r[k])/Pe*V,z-=Math.sign(a[Ye]-a[k])*(1-Pe/F)*2.6}}q+=(ge/W-s[k])*5+(re/W-o[k])*4.2,Q+=(Me/W-r[k])*5+(Qe/W-c[k])*4.2,z+=(Ie/W-a[k])*3+(Oe/W-l[k])*3}let X=m-s[k],K=g-r[k],oe=Math.hypot(X,K)||1;q+=X/oe*Math.min(oe,C*.35)*1.05,Q+=K/oe*Math.min(oe,C*.35)*1.05,z+=(P-a[k])*1.4,O+=oe;let se=0;if(D){let ge=s[k]-D[0],Me=r[k]-D[1],Ie=Math.hypot(ge,Me)||1;Ie<U&&(se=1-Ie/U,q+=ge/Ie*se*C*8,Q+=Me/Ie*se*C*8,z+=(a[k]>.5?1:-1)*se*5)}f[k]=Math.max(f[k]*Math.exp(-v*1.6),se);let pe=(s[k]-e/2)/(e*.43),be=(r[k]-t/2)/(t*.4),ve=Math.hypot(pe,be);if(ve>.86){let ge=(ve-.86)*C*9/ve;q-=pe*ge,Q-=be*ge}o[k]+=(q+(R()-.5)*C*.6)*v,c[k]+=(Q+(R()-.5)*C*.6)*v,l[k]=ue((l[k]+z*v)*.99,-.8,.8);let Y=Math.hypot(o[k],c[k])||1,de=ue(Y,E*.7,E*(1.35+f[k]*.9))/Y;o[k]*=de,c[k]*=de}for(let k=0;k<i;k++)s[k]=ue(s[k]+o[k]*v,1,e-1),r[k]=ue(r[k]+c[k]*v,1,t-1),a[k]=ue(a[k]+l[k]*v,.02,1);A=O/i/C,h&&(h[2]=(h[2]||0)+v),op.f=D},draw(v){let E=S();w.sort((g,P)=>a[g]-a[P]);for(let g of w){let P=b*(.62+a[g]*.95),D=b*(1+a[g]*6.5),U=P*(1.5+a[g]*1.5);v.globalAlpha=1-a[g]*.55,v.drawImage(E,s[g]+D*.62-U,r[g]+D-U,U*2,U*2)}v.globalAlpha=1;for(let g of w)$t(v,"black",s[g],r[g],b*(.62+a[g]*.95));let m=op.f;if(m&&(h||n.preview)){let g=b*2.6,P=g*2;v.drawImage(E,m[0]+g*1.1-P,m[1]+g*1.7-P,P*2,P*2),$t(v,"steel",m[0],m[1],g)}},down(v,E){h=[v,E,0]},move(v,E){(h||!n.touch)&&(h=[v,E,h?.[2]||0])},up(){n.touch&&(h=null)},out(){h=null},read:()=>[i,"birds, each watching seven"],restart:T,redo:"Regroup",peek:()=>({n:i,loose:A,bad:s.some(v=>!(v>=0&&v<=e))})}}var op={};var Da=56,cp=["Prism","Drop","Lens","Block"],My=(()=>{let n=(i,s,r,a,o)=>s*Math.exp(-.5*((i-r)*(i<r?a:o))**2),e=[],t=[0,0,0];for(let i=0;i<Da;i++){let s=400+290*(i+.5)/Da,r=n(s,.362,442,.0624,.0374)+n(s,1.056,599.8,.0264,.0323)+n(s,-.065,501.1,.049,.0382),a=n(s,.821,568.8,.0213,.0247)+n(s,.286,530.9,.0613,.0322),o=n(s,1.217,437,.0845,.0278)+n(s,.681,459,.0385,.0725),c=[3.2406*r-1.5372*a-.4986*o,-.9689*r+1.8758*a+.0415*o,.0557*r-.204*a+1.057*o].map(l=>Math.max(0,l+.02));c.forEach((l,f)=>{t[f]+=l}),e.push([s/1e3,c])}return e.map(([i,s])=>[1.385+.0345/(i*i),s.map((r,a)=>r/t[a])])})();function hp(n){let e=1,t=1,i=1,s=0,r=[.5,.5],a=.12,o=1,c=0,l=null,f=!0,d=null,u=null,p=null,M=null,I=null,y=0,h=[],b=!1,C=Da*(n.preview?14:22)*7;function w(){let x=o;if(b=!1,s===0){let T=x*.27;h=[0,1,2].map(S=>[Math.cos(-Math.PI/2+S*2.0944)*T,Math.sin(-Math.PI/2+S*2.0944)*T])}else if(s===3){let T=x*.105,S=x*.25;h=[[-T,-S],[T,-S],[T,S],[-T,S]]}else if(s===1)b=!0,h=Array.from({length:120},(T,S)=>{let v=S/120*6.2832;return[Math.cos(v)*x*.21,Math.sin(v)*x*.21]});else{b=!0;let T=x*.4,S=x*.25,v=Math.sqrt(T*T-S*S),E=Math.asin(S/T);h=[];for(let m=0;m<60;m++){let g=-E+2*E*m/60;h.push([Math.cos(g)*T-v,Math.sin(g)*T])}for(let m=0;m<60;m++){let g=-E+2*E*m/60;h.push([v-Math.cos(g)*T,-Math.sin(g)*T])}}}function A(x,T,S,v){let E=1e9,m=0,g=0,P=Math.cos(a),D=Math.sin(a),U=h.length,F=(x-r[0]*e)*P+(T-r[1]*t)*D,O=-(x-r[0]*e)*D+(T-r[1]*t)*P,k=S*P+v*D,W=-S*D+v*P;for(let H=0;H<U;H++){let q=h[H],Q=h[(H+1)%U],z=Q[0]-q[0],X=Q[1]-q[1],K=k*X-W*z;if(Math.abs(K)<1e-9)continue;let oe=((q[0]-F)*X-(q[1]-O)*z)/K,se=((q[0]-F)*W-(q[1]-O)*k)/K;if(oe>.02&&oe<E&&se>=0&&se<=1)if(E=oe,b&&s===1)m=q[0]+z*se,g=q[1]+X*se;else if(b){let pe=o*.4,be=Math.sqrt(pe*pe-(o*.25)**2),ve=H<60?1:-1;m=q[0]+z*se+ve*be,g=q[1]+X*se}else m=X,g=-z}if(E>1e8)return null;let G=Math.hypot(m,g);return m/=G,g/=G,[E,m*P-g*D,m*D+g*P]}function R(){let x=d.attributes.position.array,T=d.attributes.color.array,S=d.attributes.side.array,v=C/Da/7,E=o*(s===0?.02:s===3?.03:.2),m=s===0||s===3?o*.0042:o*.0032,g=0,P=e+t,D=t*(n.preview||t>e?.5:.52),U=(F,O,k,W,G,H)=>{if(g>=C)return;let q=k-F,Q=W-O,z=Math.hypot(q,Q)||1,X=-Q/z*m,K=q/z*m;for(let oe=0;oe<4;oe++){let se=oe<2,pe=oe%2?1:-1,be=g*4+oe;x[be*3]=(se?F:k)+X*pe,x[be*3+1]=(se?O:W)+K*pe,S[be]=pe;for(let ve=0;ve<3;ve++)T[be*3+ve]=G[ve]*H}g++};for(let F=0;F<v;F++){let O=((F+.5)/v-.5)*E,k=Math.exp(-1.6*((F+.5)/v*2-1)**2)*21/v;for(let W=0;W<Da;W++){let[G,H]=My[W],q=[[-20,D+O+((W*7+F*3)%11/11-.5)*E/v,1,0,k,!1,0]];for(;q.length;){let[Q,z,X,K,oe,se,pe]=q.pop(),be=A(Q,z,X,K);if(!be){U(Q,z,Q+X*P,z+K*P,H,oe);continue}let ve=Q+X*be[0],Y=z+K*be[0];if(U(Q,z,ve,Y,H,oe*(se?.75:1)),pe>4)continue;let[,de,ge]=be,Me=-(X*de+K*ge);Me<0&&(de=-de,ge=-ge,Me=-Me);let Ie=se?G:1/G,re=Ie*Ie*(1-Me*Me),Qe=X+2*Me*de,Oe=K+2*Me*ge;if(re>=1){q.push([ve,Y,Qe,Oe,oe,se,pe+1]);continue}let $=Math.sqrt(1-re),Ye=se?G:1,Pe=se?1:G,V=((Ye*Me-Pe*$)/(Ye*Me+Pe*$))**2,N=((Ye*$-Pe*Me)/(Ye*$+Pe*Me))**2,j=(V+N)/2;oe*j>k*.018&&q.push([ve,Y,Qe,Oe,oe*j*.6,se,pe+1]),q.push([ve,Y,Ie*X+(Ie*Me-$)*de,Ie*K+(Ie*Me-$)*ge,oe*(1-j),!se,pe+1])}}}y=g,d.setDrawRange(0,g*6);for(let F of["position","color","side"])d.attributes[F].needsUpdate=!0}function L(x){if(I===x)return;I=x,d=new vn,d.setAttribute("position",new xn(new Float32Array(C*12),3)),d.setAttribute("color",new xn(new Float32Array(C*12),3)),d.setAttribute("side",new xn(new Float32Array(C*4),1));let T=new Uint32Array(C*6);for(let g=0;g<C;g++)T.set([g*4,g*4+1,g*4+2,g*4+2,g*4+1,g*4+3],g*6);d.setIndex(new xn(T,1));let S={value:new je(1,1)};u=new qt;let v=new mt(d,new St({depthTest:!1,depthWrite:!1,side:dn,transparent:!0,blending:os,blendEquation:fi,blendSrc:di,blendDst:di,uniforms:{size:S},vertexShader:"attribute vec3 color;attribute float side;uniform vec2 size;varying vec3 c;varying float s;void main(){c=color;s=side;gl_Position=vec4(position.x/size.x*2.-1.,1.-position.y/size.y*2.,0.,1.);}",fragmentShader:"varying vec3 c;varying float s;void main(){float k=1.-s*s;gl_FragColor=vec4(c*k*k*1.5,1.);}"}));v.frustumCulled=!1,u.add(v),M=new Rt(8,8,{type:Et,depthBuffer:!1,generateMipmaps:!0,minFilter:pn});let E={L:{value:M.texture},size:S,at:{value:new ee},S:{value:1},kind:{value:0},px:{value:1}};p=new qt,p.u=E;let m=new mt(new Xt(2,2),new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:E,vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;varying vec2 q;uniform sampler2D L;uniform vec2 size;uniform vec3 at;uniform float S,kind,px;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float glass(vec2 p){p-=at.xy;float c=cos(at.z),s=sin(at.z);p=vec2(p.x*c+p.y*s,-p.x*s+p.y*c);if(kind<.5){float d=-1e9;for(int i=0;i<3;i++){float b=float(i)*2.0944+1.5708;d=max(d,dot(p,vec2(cos(b),sin(b)))-S*.135);}return d;}if(kind<1.5)return length(p)-S*.21;if(kind<2.5){float R=S*.40,o=sqrt(R*R-S*S*.0625);return max(length(p+vec2(o,0))-R,length(p-vec2(o,0))-R);}vec2 e=abs(p)-vec2(S*.105,S*.25);return max(e.x,e.y);}
      void main(){vec2 p=vec2(q.x,1.-q.y)*size;vec3 c=texture2D(L,q).rgb,g=vec3(0);for(int i=0;i<4;i++){float l=float(i)+3.+log2(1./px);vec2 o=exp2(l)*.35/(size/px);g+=(textureLod(L,q+o*vec2(1.,.4),l).rgb+textureLod(L,q+o*vec2(-.4,1.),l).rgb+textureLod(L,q-o*vec2(1.,.4),l).rgb+textureLod(L,q-o*vec2(-.4,1.),l).rgb)*.25*(i==0?.05:i==1?.045:i==2?.04:.035);}c+=g;
       float d=glass(p),e=S*.0016+px*.5,in0=smoothstep(px*.7,-px*.7,d);vec2 n=vec2(glass(p+vec2(e,0))-glass(p-vec2(e,0)),glass(p+vec2(0,e))-glass(p-vec2(0,e)))/(2.*e);float rim=exp(min(d,0.)/(S*.0055)),mid=exp(min(d,0.)/(S*.05)),top=max(dot(n,normalize(vec2(-.5,-.85))),0.),low=max(dot(n,normalize(vec2(.6,.8))),0.);
       vec3 base=vec3(.0042,.0044,.0050)+vec3(.010,.0105,.012)*exp(-dot(q-vec2(.42,.62),q-vec2(.42,.62))*2.6);vec2 o=p-at.xy-vec2(S*.035,S*.05);base*=mix(.45,1.,smoothstep(-S*.02,S*.09,glass(p-vec2(S*.03,S*.045))));
       base=mix(base,vec3(.0125,.0135,.0155)+vec3(.030,.033,.037)*mid*(.3+top*1.5+low*.5)+vec3(.55,.58,.62)*rim*(.05+.75*top*top+.30*low*low),in0);c+=base;c*=1.25;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`}));m.frustumCulled=!1,p.add(m),f=!0}let _=x=>{s=x,w(),a=[.12,0,0,.5][x],r=[e>t?.42:.44,.5],x===0&&(r[1]=.5+o*.045/t),f=!0};return{size(x,T,S){e=x,t=T,i=S,o=Math.min(e*1.05,t)*(n.preview?1.25:1.05),o=Math.min(o,e*1.5),_(s),I=null,M?.dispose(),d?.dispose()},step(x){c+=x,n.preview&&(a=.12+Math.sin(c*.42)*.24,f=!0)},draw(x){let T=Math.round(e*i),S=Math.round(t*i),v=Ii(T,S);if(!v){x.fillStyle="#0b0c0d",x.fillRect(0,0,e,t),n.preview||(x.fillStyle="#c9ccce",x.font='400 18px "Inter Tight",system-ui,sans-serif',x.textAlign="center",x.fillText("This piece needs 3D graphics,",e/2,t/2-12),x.fillText("and this browser has them off.",e/2,t/2+12),x.textAlign="left");return}L(v);let E=p.u;E.size.value.set(e,t),E.at.value.set(r[0]*e,r[1]*t,a),E.S.value=o,E.kind.value=s,E.px.value=1/i,(f||M.width!==T)&&(f=!1,M.setSize(T,S),R(),v.r.setRenderTarget(M),v.r.clear(),v.r.render(u,v.cam)),Pi(v,p,x,T,S,0,0,e,t)},down(x,T){let S=x-r[0]*e,v=T-r[1]*t;l=Math.hypot(S,v)<o*.09?["move",S,v]:["turn",Math.atan2(v,S)-a]},move(x,T){l&&(l[0]==="move"?r=[ue((x-l[1])/e,.1,.9),ue((T-l[2])/t,.15,.85)]:a=Math.atan2(T-r[1]*t,x-r[0]*e)-l[1],f=!0)},up(){l=null},key(x,T){if(!T)return;let S={ArrowLeft:-.05,ArrowRight:.05}[x];S&&(a+=S,f=!0)},read:()=>null,restart(){_(s)},dark:!0,more:()=>[[cp[(s+1)%4],()=>_((s+1)%4)]],dispose(){d?.dispose(),M?.dispose()},peek:()=>({used:y,MOST:C,kind:cp[s],a})}}function up(n){let e=1,t=1,i=0,s,r,a=0,o=[],c=.5,l=.62,f=null,d=3,u=null,p=1,M=0,I=.012,y=()=>n.preview?2300:n.touch?4600:12e3;function h(){let w=Tt(d),A=()=>Math.sqrt(-2*Math.log(w()||1e-9))*Math.cos(6.2832*w());i=y(),s=new Float32Array(i*3),r=new Float32Array(i*3);let R=.45+w()*.5,L=w()<.5?1:-1,_=.3+w()*.24,x=1,T=x+R,S=1.5,v=Math.sqrt(2*T/S)*.94,E=Math.asin(ue(_/S*1.5,0,.9))*L,m=-Math.cos(E)*v,g=Math.sin(E)*v;o=[{m:x,p:[-S*R/T,0,0],v:[-m*R/T,-g*R/T,0],r:.44},{m:R,p:[S*x/T,0,(w()-.5)*.2],v:[m*x/T,g*x/T,0],r:.3}];let P=[[w()*.7-.35,w()*6.28,L],[.5+w()*.9,w()*6.28,w()<.7?L:-L]];for(let D=0;D<i;D++){let U=D<i*.62?0:1,F=o[U],[O,k,W]=P[U],G=Math.min(F.r*1.25,F.r*(.1+.42*Math.sqrt(-Math.log(1-w()*.93)))),H=w()*6.2832,q=H-.62*Math.sin(2*(H+6.5*G/F.r*W)),Q=Math.sqrt(F.m*G*G/Math.pow(G*G+I,1.5))*W,z=Math.cos(q)*G,X=Math.sin(q)*G,K=A()*.012,oe=-Math.sin(q)*Q,se=Math.cos(q)*Q,pe=Math.cos(O),be=Math.sin(O),ve=Math.cos(k),Y=Math.sin(k),de=(Ie,re,Qe)=>{let Oe=re*pe-Qe*be,$=re*be+Qe*pe;return[Ie*ve-Oe*Y,Ie*Y+Oe*ve,$]},ge=de(z,X,K),Me=de(oe,se,A()*.03);for(let Ie=0;Ie<3;Ie++)s[D*3+Ie]=F.p[Ie]+ge[Ie],r[D*3+Ie]=F.v[Ie]+Me[Ie]}a=0}function b(){if(u)return u;u=document.createElement("canvas"),u.width=u.height=16;let w=u.getContext("2d"),A=w.createRadialGradient(8,8,0,8,8,8);return A.addColorStop(0,"rgba(11,12,13,1)"),A.addColorStop(.45,"rgba(11,12,13,.85)"),A.addColorStop(1,"rgba(11,12,13,0)"),w.fillStyle=A,w.fillRect(0,0,16,16),u}let C=(w,A,R)=>{let L=w*Math.cos(c)-A*Math.sin(c),_=w*Math.sin(c)+A*Math.cos(c),x=Math.cos(l),T=Math.sin(l),S=_*T-R*x,v=_*x+R*T,E=1/(1+v*.16);return[e/2+L*p*E,t/2+S*p*E,v,E]};return{size(w,A){e=w,t=A,p=Math.min(e,t*1.25)*(n.preview?.5:.44),i!==y()&&h()},step(w){f||(c+=w*.05+M*w),M*=Math.exp(-w*2);let A=Math.min(w,.033)*.21,R=2,L=A/R;a+=w;for(let _=0;_<R;_++){let[x,T]=o,S=T.p[0]-x.p[0],v=T.p[1]-x.p[1],E=T.p[2]-x.p[2],m=S*S+v*v+E*E,g=1/Math.pow(m+.03,1.5),P=[0,1,2].map(Q=>T.v[Q]-x.v[Q]),D=.55*Math.exp(-m*5.5);[S,v,E].forEach((Q,z)=>{x.v[z]+=(Q*g*T.m+P[z]*D*T.m/(x.m+T.m))*L,T.v[z]-=(Q*g*x.m+P[z]*D*x.m/(x.m+T.m))*L});for(let Q of o)for(let z=0;z<3;z++)Q.p[z]+=Q.v[z]*L;let[U,F,O]=x.p,[k,W,G]=T.p,H=x.m*L,q=T.m*L;for(let Q=0;Q<i*3;Q+=3){let z=s[Q],X=s[Q+1],K=s[Q+2],oe=U-z,se=F-X,pe=O-K,be=k-z,ve=W-X,Y=G-K,de=oe*oe+se*se+pe*pe+I,ge=be*be+ve*ve+Y*Y+I,Me=H/(de*Math.sqrt(de)),Ie=q/(ge*Math.sqrt(ge));r[Q]+=oe*Me+be*Ie,r[Q+1]+=se*Me+ve*Ie,r[Q+2]+=pe*Me+Y*Ie,s[Q]=z+r[Q]*L,s[Q+1]=X+r[Q+1]*L,s[Q+2]=K+r[Q+2]*L}}a>(n.preview?30:75)&&(d++,h())},draw(w){let A=b(),R=n.preview?Math.max(.75,e*.003):n.touch?1:1.45,L=Math.cos(c),_=Math.sin(c),x=Math.cos(l),T=Math.sin(l),S=ue((n.preview?30:75)-a,0,1)*ue(a*1.5);w.globalAlpha=.62*S;for(let v=0;v<i*3;v+=3){let E=s[v],m=s[v+1],g=s[v+2],P=E*_+m*L,D=P*x+g*T,U=1/(1+D*.16),F=R*U*(.75+v%7*.09);w.drawImage(A,e/2+(E*L-m*_)*p*U-F,t/2+(P*T-g*x)*p*U-F,F*2,F*2)}w.globalAlpha=S,o.map((v,E)=>[...C(...v.p),E]).sort((v,E)=>E[2]-v[2]).forEach(([v,E,,m,g])=>Lt(w,g?"steel":"black",v,E,p*(g?.024:.031)*m)),w.globalAlpha=1},down(w,A){f=[w,A],M=0},move(w,A){if(!f)return;let R=(w-f[0])/p;c-=R*1.6,M=-R*14,l=ue(l+(A-f[1])/p*1.4,.05,1.5),f=[w,A]},up(){f=null,M=ue(M,-2,2)},read:()=>[i.toLocaleString("en-US"),"stars"],restart(){d++,h()},redo:"New pair",peek:()=>({n:i,t:a,bad:s.some(w=>!(Math.abs(w)<1e4)),apart:Math.hypot(...[0,1,2].map(w=>o[0].p[w]-o[1].p[w]))})}}var by="precision highp float;varying vec2 q;uniform sampler2D A,B;uniform vec2 px,asp;uniform float dt,k;",fp={push:"uniform vec4 at;uniform vec3 what;void main(){vec2 d=(q-at.xy)*asp;vec4 c=texture2D(A,q);gl_FragColor=c+vec4(what,0.)*exp(-dot(d,d)/at.z);}",carry:"void main(){vec2 c=q-dt*texture2D(B,q).xy/asp;gl_FragColor=texture2D(A,c)/(1.+k*dt);}",curl:"void main(){float l=texture2D(A,q-vec2(px.x,0)).y,r=texture2D(A,q+vec2(px.x,0)).y,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((r-l-t+b)*.5,0,0,1);}",swirl:"void main(){float l=abs(texture2D(B,q-vec2(px.x,0)).x),r=abs(texture2D(B,q+vec2(px.x,0)).x),b=abs(texture2D(B,q-vec2(0,px.y)).x),t=abs(texture2D(B,q+vec2(0,px.y)).x),c=texture2D(B,q).x;vec2 f=vec2(t-b,l-r)*.5;f=f/(length(f)+1e-4)*k*c;gl_FragColor=vec4(texture2D(A,q).xy+f*dt,0,1);}",spread:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).y,t=texture2D(A,q+vec2(0,px.y)).y;vec2 c=texture2D(A,q).xy;if(q.x-px.x<0.)l=-c.x;if(q.x+px.x>1.)r=-c.x;if(q.y-px.y<0.)b=-c.y;if(q.y+px.y>1.)t=-c.y;gl_FragColor=vec4((r-l+t-b)*.5,0,0,1);}",press:"void main(){float l=texture2D(A,q-vec2(px.x,0)).x,r=texture2D(A,q+vec2(px.x,0)).x,b=texture2D(A,q-vec2(0,px.y)).x,t=texture2D(A,q+vec2(0,px.y)).x;gl_FragColor=vec4((l+r+b+t-texture2D(B,q).x)*.25,0,0,1);}",settle:"void main(){float l=texture2D(B,q-vec2(px.x,0)).x,r=texture2D(B,q+vec2(px.x,0)).x,b=texture2D(B,q-vec2(0,px.y)).x,t=texture2D(B,q+vec2(0,px.y)).x;gl_FragColor=vec4(texture2D(A,q).xy-vec2(r-l,t-b)*.5,0,1);}",fade:"void main(){gl_FragColor=texture2D(A,q)*k;}",look:`float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float thick(vec2 u){vec2 c=texture2D(A,u).xy;return 1.-exp(-(c.x+c.y)*1.3);}
   void main(){vec2 c=max(texture2D(A,q).xy,0.);float e=1.6;vec2 g=vec2(thick(q+vec2(px.x*e,0))-thick(q-vec2(px.x*e,0)),thick(q+vec2(0,px.y*e))-thick(q-vec2(0,px.y*e)));float sh=0.;for(int i=1;i<=6;i++)sh+=thick(q+vec2(-.010,.017)*float(i)*.6/vec2(asp.x,1.))*(1.-float(i)/7.);
   vec3 paper=vec3(.900,.900,.885)*(1.03-.10*length(q-vec2(.32,.72)));paper*=1.-.055*sh;vec3 col=paper*exp(-c.x*vec3(3.5,3.25,2.95)-c.y*vec3(.02,2.55,5.0));float lit=dot(g,normalize(vec2(-.55,.80)));col*=1.+clamp(-lit*1.5,-.35,.5);col+=vec3(1.,.99,.97)*.10*smoothstep(.02,.30,-lit)*smoothstep(.2,1.4,c.x+c.y);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(gl_FragCoord.xy)-.5)/255.,1.);}`};function Or(n){let e=1,t=1,i=1,s=null,r=null,a=null,o=null,c=[],l=[],f=[],d=null,u=null,p=0,M=0,I=0,y=0,h=0,b=0,C=null,w=[],A=0,R=0,L=.016,_=(g,P)=>new Rt(g,P,{type:Et,format:ln,depthBuffer:!1,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),x=()=>{for(let g of[...c,...l,...f,d,u])g?.dispose();c=[],l=[],f=[],d=u=null};function T(g){if(s===g&&c.length)return;x(),s=g;let P=n.preview?96:n.touch?128:176,D=n.preview?360:n.touch?640:1100,U=Math.min(e,t);if(p=Math.round(P*e/U),M=Math.round(P*t/U),I=Math.min(1800,Math.round(D*e/U)),y=Math.min(1800,Math.round(D*t/U)),c=[_(p,M),_(p,M)],f=[_(p,M),_(p,M)],d=_(p,M),u=_(p,M),l=[_(I,y),_(I,y)],!o){o={};for(let F in fp)o[F]=new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:{A:{value:null},B:{value:null},px:{value:new je},asp:{value:new je(1,1)},dt:{value:.016},k:{value:0},at:{value:new bt},what:{value:new ee}},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:by+fp[F]});a=new mt(new Xt(2,2),o.push),a.frustumCulled=!1,r=new qt,r.add(a)}for(let F of[...c,...l,...f])g.r.setRenderTarget(F),g.r.clear();if(n.preview)for(let F=0;F<260;F++)m(1/60),E(g,1/60)}function S(g,P,D,U,F,O,k=0){let W=o[P],G=W.uniforms;return a.material=W,G.A.value=D.texture,G.B.value=U?U.texture:null,G.px.value.set(1/(P==="look"?I:p),1/(P==="look"?y:M)),G.asp.value.set(e/t,1),G.dt.value=O,G.k.value=k,F&&(g.r.setRenderTarget(F),g.r.render(r,g.cam)),G}function v(g,P,D,U,F,O,k,W){let G=(H,q,Q)=>{let z=o.push.uniforms;z.at.value.set(P/e,1-D/t,Q,0),z.what.value.set(...q),S(g,"push",H[0],null,H[1],0),H.reverse()};G(c,[U/t,-F/t,0],O*O*1.9),k&&G(l,W?[0,k,0]:[k,0,0],O*O)}function E(g,P){for(let D of w)v(g,...D);w=[],A>0&&(A-=P,S(g,"fade",l[0],null,l[1],P,.93),l.reverse()),S(g,"curl",c[0],null,d,P),S(g,"swirl",c[0],d,c[1],P,n.preview?9:13),c.reverse(),S(g,"spread",c[0],null,u,P),S(g,"fade",f[0],null,f[1],P,.8),f.reverse();for(let D=0;D<(n.touch||n.preview?14:22);D++)S(g,"press",f[0],u,f[1],P),f.reverse();S(g,"settle",c[0],f[0],c[1],P),c.reverse(),S(g,"carry",c[0],c[0],c[1],P,.16),c.reverse(),S(g,"carry",l[0],c[0],l[1],P,n.preview?.17:.05),l.reverse()}function m(g){if(h+=g,!(n.preview||R<1))return;let P=Math.min(e,t);for(let[D,U]of[[0,0],[1,0]]){let F=h*(.62+D*.17)+D*3.1,O=e/2+Math.cos(F)*e*.3,k=t/2+Math.sin(F*1.31+D)*t*.3,W=-Math.sin(F)*P*.9+Math.cos(h*2.1+D)*P*.35,G=Math.cos(F*1.31+D)*P*.9+Math.sin(h*1.7+D)*P*.35;w.push([O,k,W*.22,G*.22,.026,U?.15:.135,U])}}return{size(g,P,D){Math.abs(g-e)+Math.abs(P-t)>1&&x(),e=g,t=P,i=D},step(g){L=g,m(g)},draw(g){let P=Math.round(e*i),D=Math.round(t*i),U=Ii(P,D);if(!U){g.fillStyle="#ebebe8",g.fillRect(0,0,e,t),n.preview||Zt(g,"This one needs 3D graphics, which are off in this browser.",e/2,t/2,16,Wi,"center");return}T(U),E(U,ue(L,.004,.033)),S(U,"look",l[0],null,null,0),Pi(U,r,g,P,D,0,0,e,t)},down(g,P){R=1,C=[g,P];let D=Math.min(e,t);w.push([g,P,0,0,.04,.95,b])},move(g,P){let D=C;if(!D){if(!n.touch){R=Math.max(R,.5);let k=Or.last;k&&w.push([g,P,(g-k[0])*5,(P-k[1])*5,.03,0,0]),Or.last=[g,P]}return}let U=g-D[0],F=P-D[1],O=Math.min(12,Math.ceil(Math.hypot(U,F)/14));for(let k=1;k<=O;k++)w.push([D[0]+U*k/O,D[1]+F*k/O,U*13/O,F*13/O,.02,b?.55:.42,b]);C=[g,P]},up(){C=null},out(){Or.last=null},read:()=>null,restart(){A=.9,R=1},redo:"Clean water",dispose(){if(x(),o)for(let g in o)o[g].dispose();a?.geometry.dispose(),o=null,Or.last=null},peek:()=>({gw:p,gh:M,dw:I,color:b,any:R,live:c.length})}}var wy=Uint16Array.from({length:4097},(n,e)=>Jn.toHalfFloat(e/1024));function dp(n){let e=n.preview?92:n.touch?130:170,t=e*2+1,i=1,s=1,r=1,a=new Float32Array(t*t),o=new Float32Array(t*t),c=new Uint8Array(t*t),l=new Uint8Array(t*t),f=null,d=null,u=null,p=1,M=0,I=.42,y=.001,h=null,b=0,C=0,w=[],A=.42,R=null,L=0,_=new Uint8Array(t*t),x=[];for(let g=1;g<t-1;g++)for(let P=1;P<t-1;P++){let D=P-e,U=g-e;Math.max(Math.abs(D),Math.abs(U),Math.abs(D+U))<e-1&&(_[g*t+P]=1,x.push(g*t+P))}let T=Int32Array.from(x),S=[1,-1,t,-t,t-1,1-t];function v(){A=.36+Math.random()*.16,w=Array.from({length:5},()=>[ue(A+(Math.random()-.5)*.3,.28,.72),Math.pow(10,-3.6+Math.random()*1.5)]),h=null,a.fill(0);for(let P of T)a[P]=w[0][0];let g=e*t+e;a[g]=1.2,p=1,M=0,L++,C=Math.random()*1.05}function E(){let g=w[Math.min(4,Math.floor(p/e*5.4))];I+=((h===null?g[0]:.3+h*.42)-I)*.02,y+=(g[1]-y)*.02;for(let D of T)l[D]=a[D]>=1?1:0;for(let D of T){let U=l[D]||l[D+1]||l[D-1]||l[D+t]||l[D-t]||l[D+t-1]||l[D-t+1]?1:0;c[D]=U,o[D]=U?0:a[D]}for(let D of T){let U=o[D],F=(_[D+1]?o[D+1]:I)+(_[D-1]?o[D-1]:I)+(_[D+t]?o[D+t]:I)+(_[D-t]?o[D-t]:I)+(_[D+t-1]?o[D+t-1]:I)+(_[D-t+1]?o[D-t+1]:I);a[D]=(c[D]?a[D]+y:0)+U+.5*(F/6-U)}let P=e*t+e;for(;p<e-2&&a[P+p+1]>=1;)p++}function m(g){if(u===g)return;u=g,f?.dispose(),f=new Kn(new Uint16Array(t*t),t,t,fa,Et),f.minFilter=f.magFilter=Mt;let P={T:{value:f},res:{value:new je},c:{value:new ee},spin:{value:0},n:{value:t},sway:{value:0}},D=new mt(new Xt(2,2),new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:P,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;uniform sampler2D T;uniform vec2 res;uniform vec3 c;uniform float spin,n,sway;
      float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float ice(vec2 p){float j=p.y*1.1547005,i=p.x-j*.5;return texture2D(T,(vec2(i,j)+n*.5)/n).r;}
      float high(vec2 p){float s=ice(p);return smoothstep(.72,1.12,s)*.75+.55*(1.-exp(-max(s-1.,0.)*1.15));}
      vec3 night(vec2 q){float d=length(q-vec2(-.35,.45));return mix(vec3(.056,.060,.067),vec3(.0068,.0075,.0090),smoothstep(0.,1.5,d));}
      void main(){vec2 s=gl_FragCoord.xy,q=(s-res*.5)/min(res.x,res.y)*2.;vec2 p=(s-c.xy)/c.z;float a=cos(spin),b=sin(spin);p=vec2(p.x*a-p.y*b,p.x*b+p.y*a);float e=max(.55,.8/c.z);
       float h=high(p),m=smoothstep(.25,.62,ice(p)>.0?smoothstep(.86,1.04,ice(p)):0.);vec2 g=vec2(high(p+vec2(e,0))-high(p-vec2(e,0)),high(p+vec2(0,e))-high(p-vec2(0,e)))/(2.*e);g=vec2(g.x*a+g.y*b,-g.x*b+g.y*a);
       vec3 nn=normalize(vec3(-g*2.6,1.)),bg=night(q),col=bg;float halo=0.;for(int i=1;i<=8;i++){float f=float(i)/8.;halo+=smoothstep(.8,1.05,ice(p*(1.-f*.05)-vec2(0.,0.)))*(1.-f);}
       if(m>0.){vec3 L=normalize(vec3(-.55,.70,.62)),V=vec3(0,0,1),H=normalize(L+V);float lit=dot(nn,L),edge=length(g);vec3 through=night(q+nn.xy*1.3)*2.3;vec3 col2=through+vec3(.38,.41,.45)*(.10+.45*h)*smoothstep(-.4,1.,lit)+vec3(.72,.78,.85)*smoothstep(.06,.62,edge)*.55*(.45+.55*smoothstep(-.5,.7,lit));
        col2+=vec3(1.,.985,.95)*(1.3*pow(max(dot(nn,H),0.),46.)*smoothstep(.02,.2,edge)+2.6*pow(max(dot(nn,normalize(vec3(-.62,.50,.60))),0.),180.))+vec3(1.)*.40*pow(max(dot(nn,normalize(vec3(.80,-.42,.42))),0.),26.);col=mix(bg,col2,m);}
       col=col*1.55;col=col*(2.51*col+.03)/(col*(2.43*col+.59)+.14);gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1./2.2))+(hash(s)-.5)/255.,1.);}`}));D.frustumCulled=!1,d=new qt,d.add(D),d.u=P,d.q=D}if(v(),n.preview)for(let g=0;g<700&&p<e*.6;g++)E();return{dark:!0,size(g,P,D){i=g,s=P,r=D},step(g){if(b+=g,p<e-3){let P=n.preview?2:n.touch?3:4;for(let D=0;D<P;D++)E()}else M+=g,n.preview&&M>4.5&&v()},draw(g){let P=Math.round(i*r),D=Math.round(s*r),U=Ii(P,D);if(!U){g.fillStyle="#141517",g.fillRect(0,0,i,s),n.preview||Zt(g,"This one needs 3D graphics, which are off in this browser.",i/2,s/2,16,"#c9ccce","center");return}m(U);let F=f.image.data;for(let G=0;G<a.length;G++)F[G]=wy[Math.min(4096,a[G]*1024)|0];f.needsUpdate=!0;let O=d.u,k=!n.preview&&s<500,W=(n.preview?.445:k?.42:i<s?.46:.43)*Math.min(i,s);O.res.value.set(P,D),O.c.value.set(P/2,D/2+(n.preview||k?0:6*r),W*r/e),O.spin.value=C+b*.035,Pi(U,d,g,P,D,0,0,i,s)},down(g,P){R=P,h=ue(1-P/s)},move(g,P){R!==null&&(h=ue(1-P/s))},up(){R=null},key(g,P){P&&(g==="ArrowUp"&&(h=ue((h??.5)+.1)),g==="ArrowDown"&&(h=ue((h??.5)-.1)))},read:()=>[(p/e*4).toFixed(1)+" mm",h===null?"across, falling through its own weather":`across, in ${h>.66?"damp":h>.33?"ordinary":"dry"} air`],restart:v,redo:"New flake",dispose(){f?.dispose(),d?.q.material.dispose(),d?.q.geometry.dispose()},peek:()=>({reach:p,R:e,count:L,wet:h,bad:a.some(g=>!(g>=0&&g<1e3))})}}var Sy=[0,3,5,7,10],Ey=n=>98*Math.pow(2,(Sy[n%5]+12*Math.floor(n/5))/12);function pp(n){let e=1,t=1,i=[],s=null,r=0,a=0,o=0,c=!0,l=null,f=null,d={x:.2,y:.3,vx:.33,vy:.21},u=0,p=n.preview?9:0;function M(){let b=p||ue(Math.round(e/58),7,21),C=n.preview?e*.13:Math.max(26,e*.055);r=n.preview?t*.1:t>e?132:t<500?78:104,a=n.preview?t*.9:t-(t<500?46:74),i=Array.from({length:b},(w,A)=>({i:A,x:it(C,e-C,b>1?A/(b-1):.5),a:new Float32Array(6),p:new Float32Array(6),s:it(n.preview?3.2:4.4,1.5,A/(b-1||1)),heat:0,buf:null}))}function I(b,C,w){if(!(n.preview||!c))try{if(l||(l=new(window.AudioContext||window.webkitAudioContext),f=l.createDynamicsCompressor(),f.connect(l.destination)),l.state==="suspended"&&l.resume(),!b.buf){let _=l.sampleRate,x=Ey(b.i),T=Math.round(_*3.2),S=Math.max(2,Math.round(_/x-.5)),v=l.createBuffer(1,T,_),E=v.getChannelData(0),m=new Float32Array(S),g=0;for(let D=0;D<S;D++)g+=(Math.random()*2-1-g)*.55,m[D]=g;let P=Math.pow(.001,1/(x*4.2));for(let D=0,U=0;D<T;D++){let F=(U+1)%S,O=m[U];E[D]=O*Math.min(1,(T-D)/(_*.3)),m[U]=(m[U]+m[F])*.5*P,U=F}b.buf=v}let A=l.createBufferSource(),R=l.createGain(),L=l.createBiquadFilter();if(A.buffer=b.buf,L.type="lowpass",L.frequency.value=900+5200*C+1800*Math.abs(w-.5),R.gain.value=.12+.42*C,A.connect(L),L.connect(R),l.createStereoPanner){let _=l.createStereoPanner();_.pan.value=ue(b.x/e*2-1,-1,1)*.6,R.connect(_),_.connect(f)}else R.connect(f);A.start(),A.onended=()=>{A.disconnect(),R.disconnect()}}catch{c=!1}}function y(b,C,w){let A=ue((C-r)/(a-r),.04,.96),R=ue(w,.12,1),L=y.dir||1;for(let _=0;_<6;_++){let x=_+1;b.a[_]=b.a[_]*.4+L*R*2*Math.sin(x*Math.PI*A)/(x*x*Math.PI*Math.PI*A*(1-A)),b.p[_]=0}b.heat=1,u++,I(b,R,A)}function h(b,C,w){for(let A of i)if((b[0]-A.x)*(C[0]-A.x)<=0&&b[0]!==C[0]){let R=(A.x-b[0])/(C[0]-b[0]),L=b[1]+(C[1]-b[1])*R;L>r&&L<a&&(y.dir=Math.sign(C[0]-b[0]),y(A,L,w))}}return{size(b,C){e=b,t=C,M()},step(b){o+=b;for(let C of i){for(let w=0;w<6;w++)C.p[w]+=b*6.2832*(3.4+C.i*.42*9/Math.max(9,i.length))*(w+1),C.a[w]*=Math.exp(-b*(.75+w*.55));C.heat*=Math.exp(-b*1.3)}if(n.preview){let C=[d.x*e,d.y*t];d.x+=d.vx*b,d.y+=d.vy*b,(d.x<.06||d.x>.94)&&(d.vx*=-1,d.x=ue(d.x,.06,.94)),(d.y<.2||d.y>.8)&&(d.vy*=-1,d.y=ue(d.y,.2,.8)),h(C,[d.x*e,d.y*t],.75)}},draw(b){let C=Math.min(n.preview?e*.05:34,(i[1]?.x-i[0]?.x||60)*.62),w=34,A=(_,x,T)=>{let S=0;for(let v=0;v<6;v++)S+=_.a[v]*Math.sin((v+1)*Math.PI*x)*Math.cos(_.p[v]-T*(v+1));return S*C},R=(_,x,T,S)=>{b.beginPath();for(let v=0;v<=w;v++){let E=v/w,m=_.x+A(_,E,x)+T*(.4+Math.sin(Math.PI*E)),g=r+(a-r)*E+S;v?b.lineTo(m,g):b.moveTo(m,g)}};b.lineCap="butt",b.lineJoin="round";for(let _ of i){let x=n.preview?5:9;for(let[T,S]of[[5,.045],[3,.06],[1.4,.08]])R(_,0,x*.7,x),b.strokeStyle=`rgba(12,13,18,${S})`,b.lineWidth=_.s*T,b.stroke()}for(let _ of i){let x=ue(_.heat),T=Math.abs(_.a[0])+Math.abs(_.a[1])>.02,S=[126,130,134].map(v=>Math.round(it(v,9,x))).join();if(T)for(let v=1;v<=7;v++)R(_,v*.42,0,0),b.strokeStyle=`rgba(${S},${(.17*(1-v/8)).toFixed(3)})`,b.lineWidth=_.s,b.stroke();R(_,0,0,0),b.strokeStyle=`rgb(${S})`,b.lineWidth=_.s,b.stroke(),b.save(),b.translate(-_.s*.17,0),b.strokeStyle="rgba(255,255,255,.82)",b.lineWidth=_.s*.3,R(_,0,0,0),b.stroke(),b.restore()}let L=n.preview?t*.028:11;for(let _ of[r,a]){let x=i[0].x-L*1.6,T=i[i.length-1].x+L*1.6;b.save(),b.shadowColor="rgba(12,13,18,.30)",b.shadowBlur=L*1.5*b.getTransform().a,b.shadowOffsetY=L*.8*b.getTransform().a;let S=b.createLinearGradient(0,_-L/2,0,_+L/2);S.addColorStop(0,"#4a4d51"),S.addColorStop(.22,"#1d1f21"),S.addColorStop(1,"#08090a"),b.fillStyle=S,b.beginPath(),b.roundRect?b.roundRect(x,_-L/2,T-x,L,L/2):b.rect(x,_-L/2,T-x,L),b.fill(),b.restore();for(let v of i)Lt(b,"steel",v.x,_,L*.62,-.25)}n.preview&&Lt(b,"steel",d.x*e,d.y*t,e*.034,.5)},down(b,C){s=[b,C,performance.now()];let w=null,A=16;for(let R of i)Math.abs(R.x-b)<A&&(A=Math.abs(R.x-b),w=R);w&&C>r&&C<a&&(y.dir=1,y(w,C,.55))},move(b,C){let w=performance.now();if(s){let A=Math.abs(b-s[0])/Math.max(6,w-s[2]);h(s,[b,C],.16+A*.3)}s=[b,C,w]},up(){n.touch&&(s=null)},out(){s=null},key(b,C){if(!C)return;let w={ArrowLeft:-1,ArrowRight:1}[b];w&&(this.at=ue((this.at??(w>0?-1:i.length))+w,0,i.length-1),y(i[this.at],it(r,a,.3),.6))},type(b){let C="asdfghjkl;qwertyuiop".indexOf(b.toLowerCase());return C<0||!i[C]?!1:(y(i[C],it(r,a,.3),.6),!0)},read:()=>null,restart(){for(let b of i)b.a.fill(0)},redo:"Quiet",more:()=>[[c?"Sound off":"Sound on",()=>{c=!c}]],dispose(){l?.close?.(),l=null},peek:()=>({n:i.length,played:u,loud:c,state:l?.state,move:Math.max(...i.map(b=>Math.abs(b.a[0])))})}}function mp(n){let e=1,t=1,i=n.preview?7:0,s=15,r=1,a=-1,o=null,c=1,l=[],f=10,d=0,u=1,p=n.preview?40:60,M=n.preview?14:22;function I(){s=n.preview||e<700?13:19;let h=n.preview?e*.1:Math.max(24,e*.07),b=(e-h*2)/(s-1);f=Math.min(b*.4,t*(n.preview?.045:.04)),l=Array.from({length:s},(A,R)=>h+R*b);let C=n.preview?t*.12:t>e?150:t<500?80:118,w=n.preview?t*.88:t-(t<500?52:84);d=(C+w)/2,u=(w-C)/2-f}let y=h=>{let b=(M+h)/p*6.28318,C=o?o[h]:c;return Math.cos(b*i)*C};return{size(h,b){e=h,t=b,I()},step(h){a<0&&(i+=h*r)},draw(h){let b=Math.max(1,f*.07);for(let C=0;C<s;C++)h.strokeStyle="rgba(12,13,18,.13)",h.lineWidth=b,h.beginPath(),h.moveTo(l[C],d-u),h.lineTo(l[C],d+u),h.stroke();for(let C=0;C<s;C++){let w=y(C);Lt(h,C===s>>1?"steel":"black",l[C],d+w*u,f,.35+.55*w*w)}},down(h,b){let C=0;for(let w=0;w<s;w++)Math.abs(l[w]-h)<Math.abs(l[C]-h)&&(C=w);a=C,o||(o=l.map(()=>c)),this.move(h,b)},move(h,b){if(a<0)return;let C=0;for(let L=0;L<s;L++)Math.abs(l[L]-h)<Math.abs(l[C]-h)&&(C=L);let w=ue((b-d)/u,-1,1),A=Math.min(a,C),R=Math.max(a,C);i=0;for(let L=A;L<=R;L++)o[L]=w;a=C},up(){a=-1},read:()=>[Math.max(0,Math.ceil(p-i%p))+" s","until they line up again"],restart(){i=0,o=null,c=1},redo:"Line them up",more:()=>[[r===1?"Slow motion":"Normal speed",()=>{r=r===1?.3:1}]],peek:()=>({n:s,t:i,own:!!o})}}var Hs={magnet:{make:Td,name:"Magnet",line:"Pull a drop of liquid through a maze.",hint:["Move the magnet to lead the liquid","Drag to lead the liquid"]},sling:{make:Ad,name:"Slingshot",line:"One push, then gravity takes over.",hint:["Drag back and let go","Drag back and let go"]},four:{make:Cd,name:"Four in a row",line:"Against a computer that shows its thinking.",hint:["Yours are steel. Pick a wire","Yours are steel. Tap a wire"]},balance:{make:Ld,name:"Balance",line:"You balance one rod. It balances two.",hint:["Click, then move the mouse to keep the rod up","Drag left and right to keep the rod up"]},go:{make:$d,name:"Go",line:"First to capture a stone wins.",hint:["You are black. Surround a white stone","You are black. Surround a white stone"]},hockey:{make:Yd,name:"Air hockey",line:"It works out where the puck will be.",hint:["Move the steel mallet","Drag to move the steel mallet"]},route:{make:Jd,name:"Shortest route",line:"One loop through every pin.",hint:["Click the pins one after another","Drag through the pins, one after another"]},mirrors:{make:jd,name:"Light",line:"Turn the mirrors until it gets there.",hint:["Drag around a mirror to turn it. Light the white ball","Drag around a mirror to turn it. Light the white ball"]},drive:{make:Fd,name:"Learning to drive",line:"They start with no idea what a road is.",hint:["Draw a loop to give them a new road","Draw a loop to give them a new road"]},walk:{make:zd,name:"Learning to walk",line:"One body, before and after practice.",hint:["Click a walker to push it","Tap a walker to push it"]},slime:{make:Wd,name:"Slime mold",line:"No brain, and it still joins the food up.",hint:["Click to put down food, or to take it away","Tap to put down food, or to take it away"]},learn:{make:Xd,name:"Learning to draw",line:"Draw something and a network copies it.",hint:["Draw anything in the first square","Draw anything in the first square"]},write:{make:ep,name:"Learning to write",line:"A tiny language model reads my essays.",hint:["Type a few letters and it carries on","Tap a letter to choose what comes next"]},bridge:{make:tp,name:"Bridge",line:"It cuts away whatever isn\u2019t helping.",hint:["Drag the road, the steel supports or the white weights","Drag the road, the steel supports or the white weights"]},wind:{make:np,name:"Wind tunnel",line:"Tilt the wing, or draw your own.",hint:["Drag the wing to tilt it, or draw a shape","Drag the wing to tilt it, or draw a shape"]},market:{make:ip,name:"Market",line:"Nobody sets the price.",hint:["Darker means more orders waiting at that price","Darker means more orders waiting at that price"]},water:{make:rp,name:"Water",line:"Every bright line is sunlight, bent by the surface.",hint:["Move over the water, or drag a ball","Drag across the water, or drag a ball"]},coral:{make:ap,name:"Coral",line:"Two chemicals and one rule.",hint:["Draw to start it growing somewhere new","Draw to start it growing somewhere new"]},flock:{make:lp,name:"Flock",line:"Each bird watches the seven nearest.",hint:["You are the hawk. Move through them","You are the hawk. Drag through them"]},prism:{make:hp,name:"Prism",line:"Glass bends every color differently.",hint:["Drag the edge of the glass to turn it, or the middle to move it","Drag the edge of the glass to turn it, or the middle to move it"]},ink:{make:Or,name:"Ink",line:"Water, worked out sixty times a second.",hint:["Drag to pour ink, or stir without pressing","Drag to pour ink"]},snow:{make:dp,name:"Snowflake",line:"Grown while you watch. Never the same twice.",hint:["Drag up for damper air, down for drier","Drag up for damper air, down for drier"]},strings:{make:pp,name:"Strings",line:"Steel wire you can play.",hint:["Sweep across the wires. This one has sound","Swipe across the wires. This one has sound"]},pendulums:{make:mp,name:"Pendulums",line:"They drift apart, then find each other again.",hint:["Drag across them to start them somewhere else","Drag across them to start them somewhere else"]},galaxies:{make:up,name:"Galaxies",line:"Two meet, and hardly a star collides.",hint:["Drag to look around them","Drag to look around them"]}},ru=()=>Math.min(devicePixelRatio||1,2);function tc(n,e,t=ru()){let i=n.clientWidth,s=n.clientHeight;return!i||!s?!1:((n.width!==Math.round(i*t)||n.height!==Math.round(s*t))&&(n.width=Math.round(i*t),n.height=Math.round(s*t),e.size(i,s,t)),!0)}function su(n,e,t=ru()){let i=n.getContext("2d");i.setTransform(t,0,0,t,0,0),i.clearRect(0,0,n.clientWidth,n.clientHeight),e.draw(i)}function gp({touch:n,reduced:e,onleave:t}){let i=R=>document.getElementById(R),s=[...document.querySelectorAll("[data-toy]")].map(R=>({id:R.dataset.toy,c:R.querySelector("canvas"),toy:null,on:!1,still:!1})),r=!1,a=null,o=0,c=0,l=new IntersectionObserver(R=>{for(let L of R){let _=s.find(x=>x.c===L.target);_.on=L.isIntersecting}},{rootMargin:"45% 0px"});for(let R of s)l.observe(R.c);let f=i("room"),d=i("floor"),u=f.querySelector(".gauge b"),p=f.querySelector(".gauge span"),M=f.querySelector(".say"),I=[i("extra"),i("extra2")],y="",h=0,b=(R,L)=>{clearTimeout(b.t),R&&(M.textContent=R),M.style.opacity=R?1:0,R&&L<5e4&&(b.t=setTimeout(()=>{M.style.opacity=0},L))},C=()=>{let R=a.toy.more?.()||[];I.forEach((L,_)=>{L.hidden=!R[_],R[_]&&L.textContent!==R[_][0]&&(L.textContent=R[_][0])})};function w(R){requestAnimationFrame(w);let L=Math.min(.05,(R-c)/1e3||.016);if(c=R,document.hidden)return;if(a){if(!tc(d,a.toy))return;a.toy.step(L),su(d,a.toy);let S=a.toy.read(),v=S?S.join("|"):"";v!==y&&(y=v,u.textContent=S?S[0]:"",p.textContent=S?S[1]:""),C();return}if(r)return;o++;let _=!1,x=h>13?4:h>8?3:2,T=performance.now();s.forEach((S,v)=>{if(S.on){if(!S.toy){if(_)return;if(_=!0,S.toy=Hs[S.id].make({preview:!0,touch:n}),tc(S.c,S.toy),e)for(let E=0;E<420;E++)S.toy.step(1/60);S.c.classList.add("ready")}if(e){let E=S.c.width;(!S.still||!S.c.clientWidth||Math.round(S.c.clientWidth*ru())!==E)&&(tc(S.c,S.toy),su(S.c,S.toy),S.still=!0);return}(o+v)%x||tc(S.c,S.toy)&&(S.toy.step(Math.min(.05,L*x)),su(S.c,S.toy))}}),h+=(performance.now()-T-h)*.03}requestAnimationFrame(w);let A=R=>{let L=d.getBoundingClientRect();return[R.clientX-L.left,R.clientY-L.top]};return d.addEventListener("pointerdown",R=>{!a||R.pointerType==="mouse"&&R.button||(d.setPointerCapture(R.pointerId),M.style.opacity!=="0"&&b.t&&b("",0),a.toy.down?.(...A(R)))}),d.addEventListener("pointermove",R=>{R.isPrimary&&a?.toy.move?.(...A(R))}),d.addEventListener("pointerup",R=>a?.toy.up?.(...A(R))),d.addEventListener("pointercancel",R=>a?.toy.up?.(...A(R))),d.addEventListener("pointerleave",()=>a?.toy.out?.()),addEventListener("keydown",R=>{if(a){if(R.key==="Escape")return t();if(!(R.target.closest("button")&&(R.key==="Enter"||R.key===" "))){if(R.key.length===1&&!R.ctrlKey&&!R.metaKey&&!R.altKey&&a.toy.type?.(R.key))return R.preventDefault();/^Arrow|^ $|^Enter$/.test(R.key)&&(R.preventDefault(),a.toy.key?.(R.key,!0))}}}),addEventListener("keyup",R=>a?.toy.key?.(R.key,!1)),i("redo").addEventListener("click",()=>a?.toy.restart()),i("exit").addEventListener("click",()=>t()),I.forEach((R,L)=>R.addEventListener("click",()=>a?.toy.more?.()[L]?.[1]())),{enter(R){let L=Hs[R];this.exit(),f.hidden=!1,f.dataset.id=R,d.width=d.height=0;let _=L.make({preview:!1,touch:n,tell:b,get edge(){return u.parentElement.offsetLeft}});a={id:R,toy:_},f.setAttribute("aria-label",L.name),d.setAttribute("aria-label",`${L.name}. ${L.line} ${L.hint[n?1:0]}`),f.classList.toggle("dark",!!_.dark),i("redo").textContent=_.redo||"Restart",C(),y="",u.textContent=p.textContent="",b(L.hint[n?1:0],6e3),d.focus({preventScroll:!0})},exit(){a&&(a.toy.dispose?.(),a=null,f.hidden=!0,clearTimeout(b.t))},quiet(R){r=R},get id(){return a?.id},get toy(){return a?.toy},get tiles(){return s}}}var Ty=new Hi(-1,1,1,-1,0,1),au=class extends vn{constructor(){super(),this.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tn([0,2,0,0,2,0],2))}},Ay=new au,nc=class{constructor(e){this._mesh=new mt(Ay,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ty)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var uu={};Gp(uu,{N:()=>Dt,PROVEN:()=>Vs,R:()=>ka,SIZE:()=>Ua,descend:()=>hu,makeLand:()=>ou,newBall:()=>lu,step:()=>cu});var Vs=[1,2,3,4,7,8,11,12,13,18,20,22,23,25],Ua=160,Dt=512,ka=.55,ic=(n,e,t)=>Math.min(t,Math.max(e,n)),xp=(n,e,t)=>{let i=ic((t-n)/(e-n),0,1);return i*i*(3-2*i)},Na=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)|0;return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296},Ry=(n,e)=>{let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*s*(s*(s*6-15)+10),o=r*r*r*(r*(r*6-15)+10),c=Na(t,i),l=Na(t+1,i),f=Na(t,i+1),d=Na(t+1,i+1);return c+(l-c)*a+(f-c)*o+(c-l-f+d)*a*o},Fa=(n,e,t=3)=>{let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*Ry(n,e),r+=s,s*=.5,n=n*2.02+13.7,e=e*2.02+7.1;return i/r},Cy=n=>{let e=i=>Na(n*31+i,n*17+5)-.5,t=n%2?1:-1;return{o:n===1?0:n*37.7,basins:[[t*(16+e(1)*14),-30+e(2)*10,-7.6,13],[-t*(30+e(3)*8),-16+e(4)*14,-4.6,11],[t*(34+e(5)*6),10+e(6)*12,-4.4,10],[e(7)*24-6*t,6+e(8)*8,-3.6,9]]}};function Iy(n,e,{o:t,basins:i}){let s=(Fa(n*.021+3+t,e*.021+8)-.5)*46,r=(Fa(n*.034+40+t,e*.034+2)-.5)*9,a=(e+.32*n+s+r)/23,o=a-Math.floor(a),l=(o<.68?Math.pow(o/.68,1.55):Math.pow(1-(o-.68)/.32,1.35))*(1.6+3.6*xp(.3,.72,Fa(n*.03+21+t,e*.03+5,2)))+3.2*(Fa(n*.02+70+t,e*.02+30,2)-.5);for(let[d,u,p,M]of i)l+=p*Math.exp(-((n-d)**2+(e-u)**2)/(2*M*M));let f=Math.hypot(n,e);return l+15*xp(50,82,f+(Fa(n*.03,e*.03,2)-.5)*16)}function Py(n){let e=Math.tan(.4712041884816754)*Ua/(Dt-1),t=.24;for(let i=0;i<70;i++){let s=0,r=i&1;for(let a=0;a<(Dt-1)*(Dt-1);a++){let o=r?(Dt-1)*(Dt-1)-1-a:a,c=o%(Dt-1),l=(o/(Dt-1)|0)*Dt+c,f=n[l]-n[l+1];if(f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+1]+=d,s++}if(f=n[l]-n[l+Dt],f>e||f<-e){let d=(f-Math.sign(f)*e)*t*2;n[l]-=d,n[l+Dt]+=d,s++}}if(s<40)break}}function ou(n=1){let e=Cy(n),t=new Float32Array(Dt*Dt),i=d=>(d/(Dt-1)-.5)*Ua;for(let d=0;d<Dt;d++)for(let u=0;u<Dt;u++)t[d*Dt+u]=Iy(i(u),i(d),e);Py(t);let s=(d,u)=>{let p=ic((d/Ua+.5)*(Dt-1),0,Dt-1.001),M=ic((u/Ua+.5)*(Dt-1),0,Dt-1.001),I=p|0,y=M|0,h=p-I,b=M-y,C=y*Dt+I;return(t[C]*(1-h)+t[C+1]*h)*(1-b)+(t[C+Dt]*(1-h)+t[C+Dt+1]*h)*b},r=(d,u,p=.5)=>[(s(d+p,u)-s(d-p,u))/(2*p),(s(d,u+p)-s(d,u-p))/(2*p)],a=[0,0,1e9],o=[];for(let d=6;d<Dt-6;d+=1)for(let u=6;u<Dt-6;u+=1){let p=t[d*Dt+u];p<a[2]&&(a=[i(u),i(d),p]),p<=t[d*Dt+u-1]&&p<=t[d*Dt+u+1]&&p<=t[(d-1)*Dt+u]&&p<=t[(d+1)*Dt+u]&&o.push([i(u),i(d),p])}let c=Math.min(...o.filter(d=>Math.hypot(d[0]-a[0],d[1]-a[1])>16).map(d=>d[2])),l=Math.min(a[2]+1.15,c-.35),f=[0,0,-1e9];for(let d=-30;d<=-8;d+=.3)for(let u=28;u<=44;u+=.3){let p=s(d,u);p>f[2]&&Math.hypot(d,u)<47&&(f=[d,u,p])}return{H:t,h:s,grad:r,low:a,lows:o,dry:c,water:l,start:f}}var lu=n=>({x:n.start[0],z:n.start[1],y:n.start[2]+ka,vx:0,vz:0,vy:0,air:!1,head:0,wet:0,time:0});function cu(n,e,t,i,s){e.time+=s,e.head+=t*2.1*s;let r=Math.sin(e.head),a=-Math.cos(e.head),o=14,[c,l]=n.grad(e.x,e.z),f=1+c*c+l*l,d=i>0?i*5.6:i*4.2;if(!e.air){e.vx+=(-o*c/f+r*d)*s,e.vz+=(-o*l/f+a*d)*s;let I=e.vx*-a+e.vz*r,y=1-Math.exp(-1.5*s);e.vx-=-a*I*y,e.vz-=r*I*y}let u=Math.exp(-(e.wet?2.4:e.air?.02:.3)*s);e.vx*=u,e.vz*=u,e.x+=e.vx*s,e.z+=e.vz*s;let p=Math.hypot(e.x,e.z);p>72&&(e.x*=72/p,e.z*=72/p,e.vx*=.9,e.vz*=.9);let M=n.h(e.x,e.z)+ka*.93;if(e.air)e.vy-=o*s,e.y+=e.vy*s,e.y<=M&&(e.land=Math.min(1,-e.vy/9),e.y=M,e.air=!1);else{let I=e.y-M,y=(M-e.y)/s;I>.05&&Math.hypot(e.vx,e.vz)>6?(e.air=!0,e.vy=ic(e.up||0,-2,3.2),e.y+=e.vy*s):(e.up=y,e.y=M)}if(!e.wet&&n.h(e.x,e.z)<n.water-.12&&e.y<n.water+ka&&(e.wet=e.time),e.wet){let I=n.water+ka*.1;e.y<I&&(e.y=I)}}function hu(n){let[e,t]=n.start;e+=.4,t+=.6;let i=[[e,t]],s=0,r=0;for(let a=0;a<6e3;a++){let[o,c]=n.grad(e,t,.4);if(s=s*.9-o*.012,r=r*.9-c*.012,e+=s,t+=r,a%6===0&&i.push([e,t]),a>300&&Math.hypot(s,r)<2e-4)break}return{path:i,end:[e,t],above:n.h(e,t)-n.water}}var{SIZE:$i,N:Rn,R:Gs}=uu,fu=new ee(.42,.2,-1).normalize(),Br=`
precision highp float;
uniform vec3 uSun,uSunC,uHor,uZen; uniform float uTime,uFog,uLow;
float h21(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec3 h33(vec2 p){ vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yxz+33.33); return fract((q.xxy+q.yzz)*q.zyx); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return vn(p)*.5+vn(p*2.03+7.)*.25+vn(p*4.1+3.)*.125+vn(p*8.3+9.)*.0625; }
vec3 air(vec3 d,float s){ float y=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(y,.6)); float veil=fb(d.xz/(y+.22)*.9+uTime*.006); return c*(.86+.3*veil)+uSunC*(.055*pow(s,5.)+.16*pow(s,40.)*(.6+.8*veil)); }
vec3 sky(vec3 d){ float s=max(dot(d,uSun),0.); return air(d,s)+uSunC*(.55*pow(s,500.)+3.*smoothstep(.99965,.9999,s)); }
vec3 mist(vec3 c,vec3 v,float d,float y){ vec3 f=normalize(vec3(v.x,max(v.y,0.)*.5+.015,v.z)); float low=exp(-max(y+4.,0.)*.16)*uLow; float a=1.-exp(-pow(d*uFog*(1.+.7*low),1.45)); return mix(c,air(f,max(dot(v,uSun),0.))*.97,a); }
vec2 huv(vec2 p){ return p/${$i.toFixed(1)}*${((Rn-1)/Rn).toFixed(8)}+.5; }`,vp="varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,1.,1.); }";function yp(n,{reduced:e=!1,onEvent:t=()=>{}}={}){let i=new hs({canvas:n,antialias:!1,powerPreference:"high-performance"});i.toneMapping=Gn,i.autoClear=!1;let s=new qt,r=new gn(34,1,.12,400),a=new nc,o={uSun:{value:fu},uSunC:{value:new gt(3.4,2.75,2.1)},uHor:{value:new gt(.66,.67,.68)},uZen:{value:new gt(.27,.3,.345)},uTime:{value:0},uFog:{value:.017},uLow:{value:1}},c=(Ce,ke,et={},rt={})=>new St({vertexShader:Ce,fragmentShader:ke,uniforms:{...o,...et},...rt}),l=matchMedia("(pointer: coarse)").matches,f=null,d=new Kn(new Uint16Array(Rn*Rn*4),Rn,Rn,ln,Et);d.minFilter=d.magFilter=Mt;let u=1024,p=new Rt(u,u,{type:Et,depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),M=2048,I=new Rt(M,M,{depthBuffer:!1,generateMipmaps:!0,minFilter:pn,anisotropy:8}),y=c(vp,Br+`varying vec2 vUv; uniform sampler2D uH;
    float H(vec2 p){ return texture2D(uH,huv(p)).r; }
    void main(){ vec2 p=(vUv-.5)*${$i.toFixed(1)}; float y=H(p); vec3 s=normalize(uSun); float vis=1.,t=.25; for(int i=0;i<90;i++){ vec3 q=vec3(p.x,y+.04,p.y)+s*t; if(abs(q.x)>79.||abs(q.z)>79.) break; vis=min(vis,.5+.5*(q.y-H(q.xz))/(t*.035+.03)); t+=.16+t*.045; }
      float ao=0.; for(int a=0;a<16;a++){ float an=(float(a)+.5)*.3927; vec2 d=vec2(cos(an),sin(an)); float hz=0.; for(int k=1;k<11;k++){ float r=float(k*k)*.16+.2; hz=max(hz,(H(p+d*r)-y)/r); } ao+=1.-hz/sqrt(1.+hz*hz); }
      gl_FragColor=vec4(smoothstep(0.,1.,vis),pow(ao/16.,1.25),0.,1.); }`,{uH:{value:d}},{depthTest:!1,depthWrite:!1}),h=(Ce,ke)=>{a.material=Ce,i.setRenderTarget(ke),a.render(i)},b=new mt(new yr(300,48,24),c("varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); }",Br+"varying vec3 d; void main(){ gl_FragColor=vec4(sky(normalize(d)),1.); }",{},{side:dn,depthWrite:!1,depthTest:!1}));b.renderOrder=-10,b.layers.enable(1),b.frustumCulled=!1,s.add(b);let C={uH:{value:d},uL:{value:p.texture},uT:{value:I.texture},uC:{value:new je},uBall:{value:new ee},uWater:{value:0},uClip:{value:-1e3},uMap:{value:0},uAcc:{value:new gt("#0b0c0d")}},w=c(Br+"uniform sampler2D uH; uniform vec2 uC; varying vec3 vW; void main(){ vec2 p=position.xz+uC; vW=vec3(p.x,texture2D(uH,huv(clamp(p,-79.8,79.8))).r,p.y); gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.); }",Br+`
    uniform sampler2D uH,uL,uT; uniform vec3 uBall,uAcc; uniform float uWater,uClip,uMap; varying vec3 vW;
    const vec2 WD=vec2(.305,.952);
    float rq(vec2 p){ return dot(p,WD)*2.55+1.9*vn(p*.23)+.75*vn(p*.8+4.)+.12*vn(p*3.1); }
    float rip(vec2 p){ float q=rq(p)*6.2832; return sin(q+.75*sin(q+.4)); }
    void main(){ if(vW.y<uClip) discard; vec2 p=vW.xz; vec4 h=texture2D(uH,huv(p)); vec2 g=h.yz; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec4 li=texture2D(uL,p/${$i.toFixed(1)}+.5); float slope=length(g);
      // wind ripples, fading with distance and on the steep slip faces
      float fw=fwidth(rq(p)); float amp=(.35+.65*smoothstep(.3,.65,vn(p*.11+20.)))*(1.-smoothstep(.36,.52,slope))*(1.-smoothstep(.12,.42,fw)); float wet=1.-smoothstep(.06,.75,vW.y-uWater); amp*=1.-wet;
      float e=.022; float r0=rip(p); vec2 rg=vec2(rip(p+vec2(e,0))-r0,rip(p+vec2(0,e))-r0)/e*.0135*amp;
      // lumps and streaks between ripple and dune scale
      float e2=.05; float m0=fb(p*1.3); vec2 mg=vec2(fb((p+vec2(e2,0.))*1.3)-m0,fb((p+vec2(0.,e2))*1.3)-m0)/e2*.09*(1.-smoothstep(12.,60.,d));
      // the ball's track: a groove with raised sides
      vec2 tu=p/${$i.toFixed(1)}+.5; float te=.7/2048.; vec4 tk=texture2D(uT,tu); vec2 tg=vec2(texture2D(uT,tu+vec2(te,0.)).r-texture2D(uT,tu-vec2(te,0.)).r,texture2D(uT,tu+vec2(0.,te)).r-texture2D(uT,tu-vec2(0.,te)).r); float berm=tk.r<.45?1.:-1.;
      rg*=1.-smoothstep(.1,.5,tk.r)*.92; vec2 G=g+rg+mg*(1.-wet)+tg*berm*.55;
      vec3 n=normalize(vec3(-G.x,1.,-G.y));
      // grains, only where a pixel is smaller than a grain
      float px=fwidth(p.x)+fwidth(p.y); float near=1.-smoothstep(.006,.022,px); vec2 cell=floor(p*150.); vec3 r=h33(cell)-.5; vec3 ng=normalize(n+r*.55*near*(1.-wet*.6));
      vec3 S=uSun; float vis=li.r; vec3 bc=uBall-vW; float al=dot(bc,S); float off=length(bc-S*al); if(al>0.) vis*=smoothstep(${(Gs*.86).toFixed(3)},${(Gs*1.12).toFixed(3)}+al*.03,off+.001);
      float bl=max(length(bc),${(Gs*1.001).toFixed(4)}); float occ=1.-clamp(dot(n,bc/bl),0.,1.)*${(Gs*Gs).toFixed(4)}/(bl*bl)*.96; float ao=li.g*occ*(1.-.35*smoothstep(.3,.9,tk.r));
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
      gl_FragColor=vec4(mist(col,-V,d,vW.y),1.); }`,C,{side:dn});function A(Ce,ke,et){let rt=[0,0,0],at=[],dt=Math.log(et/.2+1)/Ce;for(let ct=1;ct<=Ce;ct++){let jt=.2*(Math.exp(dt*ct)-1);for(let Kt=0;Kt<ke;Kt++){let on=Kt/ke*Math.PI*2;rt.push(Math.cos(on)*jt,0,Math.sin(on)*jt)}}for(let ct=0;ct<ke;ct++)at.push(0,1+(ct+1)%ke,1+ct);for(let ct=0;ct<Ce-1;ct++)for(let jt=0;jt<ke;jt++){let Kt=1+ct*ke+jt,on=1+ct*ke+(jt+1)%ke;at.push(Kt,on,Kt+ke,on,on+ke,Kt+ke)}let xt=new vn;return xt.setAttribute("position",new tn(rt,3)),xt.setIndex(at),xt}let R=new mt(l?A(170,260,150):A(380,640,150),w),L=new mt(A(64,96,150),w);R.frustumCulled=L.frustumCulled=!1,L.layers.set(1),s.add(R,L);let _=new Rt(2,2,{type:Et,samples:4}),x=new gn,T=new Yt;x.matrixAutoUpdate=x.matrixWorldAutoUpdate=!1,x.layers.enable(2),x.layers.disable(0),x.layers.enable(1);let S={uH:{value:d},uM:{value:_.texture},uRes:{value:new je},uHit:{value:new ee(0,0,-100)},uHasM:{value:0}},v=new mt(new Xt(60,60,1,1).rotateX(-Math.PI/2),c("varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Br+`
    uniform sampler2D uH,uM; uniform vec2 uRes; uniform vec3 uHit; uniform float uHasM; varying vec3 vW;
    void main(){ vec2 p=vW.xz; float dep=vW.y-texture2D(uH,huv(p)).r; if(dep<=0.) discard; vec3 V=cameraPosition-vW; float d=length(V); V/=d;
      vec2 g=(vec2(vn(p*1.6+uTime*.35),vn(p*1.6+40.-uTime*.3))-.5)*.008+(vec2(vn(p*6.+uTime*.7),vn(p*6.+9.+uTime*.6))-.5)*.006; g*=smoothstep(60.,8.,d)*smoothstep(0.,.3,dep);
      vec2 q=p-uHit.xy; float l=length(q),t=uTime-uHit.z; g+=q/max(l,.01)*sin(l*7.-t*9.)*.07*exp(-l*.22-t*.55)*smoothstep(t*2.6+.6,t*2.6-.4,l);
      vec3 n=normalize(vec3(-g.x,1.,-g.y)); vec3 rf=reflect(-V,n); rf.y=abs(rf.y); float f=.03+.97*pow(1.-max(dot(n,V),0.),4.2);
      vec2 uv=gl_FragCoord.xy/uRes+g*vec2(.9,1.6); vec3 tm=vec3(0.); float tw=0.; for(int i=-4;i<=4;i++){ float k=float(i),wt=exp(-k*k*.14); tm+=min(texture2D(uM,uv+vec2(0.,k*.0032)).rgb,vec3(9.))*wt; tw+=wt; } vec3 m=mix(sky(rf),tm/tw,uHasM);
      vec3 col=mix(vec3(.010,.014,.017),m,clamp(f,.10,1.)); gl_FragColor=vec4(mist(col,-V,d,vW.y),smoothstep(0.,.10,dep)); }`,S,{transparent:!0}));v.layers.set(2),s.add(v);let E=new Cr(l?128:384,{type:Et,generateMipmaps:!0,minFilter:pn}),m=new _r(.2,400,E);m.layers.disable(0),m.layers.enable(1);let g=c("varying vec3 vN,vP,vO; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vO=position; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Br+`
    uniform samplerCube uCube; uniform float uVis; varying vec3 vN,vP,vO;
    void main(){ vec3 N=normalize(vN),O=normalize(vO); vec3 V=normalize(cameraPosition-vP),Rf=reflect(-V,N); float fr=pow(1.-max(dot(N,V),0.),5.);
      float dust=smoothstep(.2,.8,vn(O.xy*9.+O.z*7.))*.05; vec3 c=textureLod(uCube,Rf,.4+dust*20.).rgb*.95+textureLod(uCube,Rf,4.).rgb*.05; c*=mix(vec3(.93,.935,.945),vec3(1.),fr); c=mix(c,vec3(.10),dust);
      c+=uSunC*uVis*(9.*pow(max(dot(Rf,uSun),0.),2600.)+.12*pow(max(dot(Rf,uSun),0.),60.)); gl_FragColor=vec4(mist(c,-V,length(cameraPosition-vP),vP.y),1.); }`,{uCube:{value:E.texture},uVis:{value:1}},{side:dn}),P=new mt(new yr(Gs,128,96),g);P.layers.set(2),s.add(P,m),r.layers.enable(2);let D=new qt,U=new Hi(-$i/2,$i/2,$i/2,-$i/2,-1,1),F={a:{value:new je},b:{value:new je},w:{value:.6},ch:{value:new ee(1,0,0)}},O=new mt(new Xt(1,1),new St({uniforms:F,depthTest:!1,blending:os,blendEquation:$o,blendSrc:di,blendDst:di,vertexShader:"varying vec2 p; void main(){ vec4 q=modelMatrix*vec4(position,1.); p=q.xy; gl_Position=projectionMatrix*viewMatrix*q; }",fragmentShader:"uniform vec2 a,b; uniform float w; uniform vec3 ch; varying vec2 p; void main(){ vec2 d=b-a; float t=clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.); float l=length(p-a-d*t); gl_FragColor=vec4(ch*(1.-smoothstep(w*.12,w,l)),1.); }"}));O.frustumCulled=!1,D.add(O);function k(Ce,ke,et,rt,at,dt){F.a.value.set(Ce,ke),F.b.value.set(et,rt),F.w.value=at,F.ch.value.set(dt?0:1,dt?1:0,0),O.position.set((Ce+et)/2,(ke+rt)/2,0),O.scale.set(Math.abs(et-Ce)+at*2.2,Math.abs(rt-ke)+at*2.2,1),i.setRenderTarget(I),i.render(D,U)}let W=(Ce,ke)=>new St({vertexShader:vp,fragmentShader:Ce,uniforms:ke,depthTest:!1,depthWrite:!1,blending:zt}),G=()=>({value:null}),H=()=>({value:new je}),q=W(`varying vec2 vUv; uniform sampler2D c,dep; uniform vec2 px; uniform float focus,ap,mx,st; float lz(vec2 u){ float d=texture2D(dep,u).r; return 48./(400.-d*399.88); } float coc(float z){ return clamp(abs(1.-focus/z)*ap,0.,1.)*mx; }
    void main(){ float cz=lz(vUv),cs=coc(cz); vec3 col=texture2D(c,vUv).rgb; float tot=1.,r=st,a=0.; for(int i=0;i<140;i++){ if(r>=mx) break; vec2 u=vUv+vec2(cos(a),sin(a))*px*r; vec3 s=min(texture2D(c,u).rgb,vec3(7.)); float z=lz(u),k=coc(z); if(z>cz) k=min(k,cs*2.); float m=smoothstep(r-.5,r+.5,k); col+=mix(col/tot,s,m); tot+=1.; a+=2.39996323; r+=st/r; } gl_FragColor=vec4(col/tot,1.); }`,{c:G(),dep:G(),px:H(),focus:{value:8},ap:{value:1},mx:{value:9},st:{value:.8}}),Q=W("varying vec2 vUv; uniform sampler2D c; void main(){ vec3 v=min(texture2D(c,vUv).rgb,vec3(8.)); float l=max(v.r,max(v.g,v.b)); gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.); }",{c:G()}),z=W("varying vec2 vUv; uniform sampler2D c; uniform vec2 d; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-12;i<=12;i++){ float g=exp(-float(i*i)/52.); s+=texture2D(c,vUv+d*float(i)).rgb*g; w+=g; } gl_FragColor=vec4(s/w,1.); }",{c:G(),d:H()}),X=W(`varying vec2 vUv; uniform sampler2D c,bl; uniform float t,asp,expo; float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
    void main(){ vec2 d=vUv-.5; vec2 o=d*dot(d,d)*.002; vec3 k=vec3(texture2D(c,vUv+o).r,texture2D(c,vUv).g,texture2D(c,vUv-o).b)+texture2D(bl,vUv).rgb*.16; k=film(k*expo); float lu=dot(k,vec3(.3,.6,.1)); k=mix(vec3(lu),k,1.12); k=mix(k,k*k*(3.-2.*k),.42); k*=1.-.26*smoothstep(.25,.95,length(d*vec2(min(asp,1.7)/1.7,1.)*1.25)); k=mix(k*12.92,1.055*pow(max(k,vec3(1e-5)),vec3(1./2.4))-.055,step(vec3(.0031308),k)); k+=(h(gl_FragCoord.xy+fract(t)*97.)-.5)*.014; gl_FragColor=vec4(k,1.); }`,{c:G(),bl:G(),t:{value:0},asp:{value:1},expo:{value:.9}}),K=[[2,.8,9],[1.5,.9,8],[1.2,1.1,7],[1,1.5,6],[.72,2.2,4]],oe=l?2:devicePixelRatio>1.4?1:0,se=oe,pe=1,be=1,ve,Y,de,ge,Me=Uh(K.length-oe,Ce=>{se=oe+Ce,Ie()});function Ie(){if(pe=n.clientWidth,be=n.clientHeight,!pe||!be)return;let[Ce,ke,et]=K[se],rt=Math.min(devicePixelRatio||1,Ce),at=Math.round(pe*rt),dt=Math.round(be*rt);i.setPixelRatio(1),i.setSize(at,dt,!1),[ve,Y,de,ge].forEach(ct=>ct?.dispose()),ve=new Rt(at,dt,{type:Et,samples:4,depthTexture:new Ei(at,dt,qn)});let xt={type:Et,depthBuffer:!1};Y=new Rt(at,dt,xt),de=new Rt(at>>2,dt>>2,xt),ge=de.clone(),_.setSize(at>>1,dt>>1),q.uniforms.px.value.set(1/at,1/dt),q.uniforms.mx.value=et*rt,q.uniforms.st.value=ke*Math.max(1,rt*.8),X.uniforms.asp.value=pe/be,r.aspect=pe/be,Se=!0}let re,Qe=[],Oe=null,$=0,Ye="watch",Pe=0,V=0,N=0,j=0,te=[0,0],ce=new Hn,_e=new Hn,Te=new ee,he=[0,0],fe=[0,0],Ee=[0,0],He=[0,0];function Ae(Ce){if(Ce!==$){$=Ce,f=ou(Ce);let ke=d.image.data,et=Jn.toHalfFloat,rt=2*$i/(Rn-1),at=et(1);for(let dt=0;dt<Rn;dt++)for(let xt=0;xt<Rn;xt++){let ct=dt*Rn+xt,jt=Math.max(0,xt-1),Kt=Math.min(Rn-1,xt+1),on=Math.max(0,dt-1),Zs=Math.min(Rn-1,dt+1);ke[ct*4]=et(f.H[ct]),ke[ct*4+1]=et((f.H[dt*Rn+Kt]-f.H[dt*Rn+jt])/rt),ke[ct*4+2]=et((f.H[Zs*Rn+xt]-f.H[on*Rn+xt])/rt),ke[ct*4+3]=at}d.needsUpdate=!0,h(y,p),Oe=null,v.position.set(f.low[0],f.water,f.low[1]),C.uWater.value=f.water}i.setRenderTarget(I),i.setClearColor(0,1),i.clear(),re=lu(f),te=[re.x,re.z],Qe=[te],S.uHit.value.z=-100,C.uMap.value=0,j=0,N=0,ce.identity().setFromEuler(new Si(.5,.35,.2))}let we=new ee,Be=new ee,De=new ee,Je=new ee,Z=new ee,Se=!0,le=34,ye=0,Re=[0,0],xe=[0,0],$e={x:.36,y:-.34,d:8.4},qe={watch(){let Ce=-.2+He[0]*.045+(Pe-.5)*.22,ke=pe<be*.9;De.set(re.x+Math.sin(Ce)*$e.d,re.y+.22-He[1]*.1,re.z+Math.cos(Ce)*$e.d),Je.set(re.x,re.y+.35,re.z),le=ke?40:30,xe=pe<be*1.4?[0,pe>420?.26:ke?-.24:-.16]:[$e.x,$e.y],q.uniforms.ap.value=1.5},play(Ce){let ke=Math.hypot(re.vx,re.vz),et=re.head-ye;et=Math.atan2(Math.sin(et),Math.cos(et)),ye+=et*(1-Math.exp(-3.6*Ce));let rt=5.4+ke*.12;De.set(re.x-Math.sin(ye)*rt,re.y+1.75+ke*.03,re.z+Math.cos(ye)*rt),Je.set(re.x+Math.sin(ye)*3.4,re.y+.55,re.z-Math.cos(ye)*3.4),le=(pe<be?58:46)+ke*.75,xe=[0,0],q.uniforms.ap.value=.85},win(){let Ce=.4+(V-N)*.1;De.set(re.x+Math.sin(Ce)*8.5,f.water+1.5,re.z+Math.cos(Ce)*8.5),Je.set(re.x,f.water+.5,re.z),le=pe<be?56:42,xe=[0,.08],q.uniforms.ap.value=.8},map(){let Ce=(f.start[0]+f.low[0])/2,ke=(f.start[1]+f.low[1])/2,et=pe<be,rt=f.low[0]-f.start[0],at=f.low[1]-f.start[1],dt=Math.hypot(rt,at);rt/=dt,at/=dt,et||([rt,at]=[-at,rt]),rt*fu.x+at*fu.z<0&&(rt=-rt,at=-at);let xt=Qe.reduce((jt,Kt)=>Math.max(jt,Math.hypot(Kt[0]-Ce,Kt[1]-ke)),dt/2)+7,ct=xt*2.35;De.set(Ce-rt*ct*.62,ct*.78,ke-at*ct*.62),Je.set(Ce,-3,ke),le=46,xe=et?[0,.3]:[pe<1100?.3:.16,.1],q.uniforms.ap.value=0}};function Ct(Ce){let ke=Ye;qe[ke](Ce);let et=Se?1:1-Math.exp(-(ke==="play"?7:ke==="map"?1.5:2.2)*Ce);we.lerp(De,et),Be.lerp(Je,et),r.fov+=(le-r.fov)*(Se?1:1-Math.exp(-3*Ce)),Re[0]+=(xe[0]-Re[0])*et,Re[1]+=(xe[1]-Re[1])*et;let rt=Math.max(f.h(we.x,we.z),f.water)+.42;we.y<rt&&(we.y=rt),r.position.copy(we),r.lookAt(Be),r.setViewOffset(pe,be,-Re[0]*pe/2,Re[1]*be/2,pe,be),r.updateMatrixWorld();let at=Ye==="map"?1:0,dt=Se?1:1-Math.exp(-1.6*Ce);o.uFog.value+=((at?.0032:ke==="watch"?.0115:.0195)-o.uFog.value)*dt,o.uLow.value+=((at?0:1)-o.uLow.value)*dt,C.uMap.value+=(at-C.uMap.value)*dt;let xt=Math.max(1,Z.copy(P.position).applyMatrix4(r.matrixWorldInverse).z*-1);q.uniforms.focus.value+=(xt-q.uniforms.focus.value)*(Se?1:1-Math.exp(-6*Ce)),Se=!1}function me(Ce){if(V+=Ce,He[0]+=(Ee[0]-He[0])*Math.min(1,Ce*2.5),He[1]+=(Ee[1]-He[1])*Math.min(1,Ce*2.5),Ye==="play"||Ye==="win"||Ye==="map"){let ke=Math.max(1,Math.round(Ce*240)),et=Ce/ke,rt=Ye!=="play",at=1-Math.exp(-9*Ce);fe[0]+=((rt?0:he[0])-fe[0])*at,fe[1]+=((rt?0:he[1])-fe[1])*at;let dt=re.x,xt=re.z;for(let on=0;on<ke;on++)cu(f,re,fe[0],fe[1],et);rt&&(re.time=re.wet);let ct=re.x-dt,jt=re.z-xt,Kt=Math.hypot(ct,jt);if(Kt>1e-5&&(Te.set(jt,0,-ct).normalize(),_e.setFromAxisAngle(Te,Kt/Gs),ce.premultiply(_e)),re.land&&(t("land",re.land),re.land=0),!re.air&&!re.wet?Math.hypot(re.x-te[0],re.z-te[1])>.12&&(k(te[0],te[1],re.x,re.z,.5),te=[re.x,re.z],Qe.push(te)):te=[re.x,re.z],re.wet&&Ye==="play"&&(Ye="win",N=V,S.uHit.value.set(re.x,re.z,o.uTime.value),Oe=Oe||hu(f),t("win",{time:re.wet,above:Oe.above})),Ye==="map"&&Oe&&j<Oe.path.length-1)for(let on=0;on<Math.ceil(Oe.path.length/90)&&j<Oe.path.length-1;on++,j++)k(...Oe.path[j],...Oe.path[j+1],.55,!0)}P.position.set(re.x,re.y,re.z),P.quaternion.copy(ce),C.uBall.value.copy(P.position)}function Ve(Ce){if(b.position.set(0,0,0),C.uC.value.set(P.position.x,P.position.z),(se<3||Ce%3===0)&&(P.visible=!1,v.visible=!0,S.uHasM.value=0,m.position.copy(P.position),m.update(i,s),P.visible=!0),Math.hypot(r.position.x-f.low[0],r.position.z-f.low[1])<55&&Ye!=="map"){let et=f.water;T.set(1,0,0,0,0,-1,0,2*et,0,0,1,0,0,0,0,1),x.matrixWorldInverse.multiplyMatrices(r.matrixWorldInverse,T),x.matrixWorld.multiplyMatrices(T,r.matrixWorld),x.projectionMatrix.copy(r.projectionMatrix),x.projectionMatrixInverse.copy(r.projectionMatrixInverse),S.uRes.value.set(ve.width,ve.height),v.visible=!1,C.uClip.value=et-.03,x.layers.enable(0),x.layers.disable(1),i.setRenderTarget(_),i.clear(),i.render(s,x),v.visible=!0,C.uClip.value=-1e3,S.uHasM.value=1}C.uC.value.set(r.position.x,r.position.z),i.setRenderTarget(ve),i.clear(),i.render(s,r),q.uniforms.c.value=ve.texture,q.uniforms.dep.value=ve.depthTexture,h(q,Y),Q.uniforms.c.value=Y.texture,h(Q,de),z.uniforms.c.value=de.texture,z.uniforms.d.value.set(1.5/de.width,0),h(z,ge),z.uniforms.c.value=ge.texture,z.uniforms.d.value.set(0,1.5/de.height),h(z,de),X.uniforms.c.value=Y.texture,X.uniforms.bl.value=de.texture,h(X,null)}let Ze=!1,ut=0,_n=0,an=!0,Jt=3,kn=!1;function mn(Ce){if(kn)return;requestAnimationFrame(mn);let ke=(Ce-ut)/1e3;if(ut=Ce,!Ze||!an||document.hidden||!ve||e&&Ye==="watch"&&Jt<=0)return;Jt--;let et=Math.min(.04,ke||.016);o.uTime.value+=et,X.uniforms.t.value=o.uTime.value,me(et),Ct(et),Ve(_n++),_n>40&&Me(ke)}let Mn=new ResizeObserver(()=>{Ie(),Jt=3});return Mn.observe(n),{start(){Ae(1),Ie(),P.position.set(re.x,re.y,re.z),Ze=!0,requestAnimationFrame(mn)},dispose(){kn=!0,Mn.disconnect(),i.dispose(),i.forceContextLoss()},view(Ce){Ce!==Pe&&(Jt=Math.max(Jt,2)),Pe=Ce},visible(Ce){an=Ce},play(Ce=1){Ae(Ce),Ye="play",ye=0,re.head=0,he[0]=he[1]=fe[0]=fe[1]=0},leave(){($!==1||re.time)&&Ae(1),Ye="watch",Se=!0,Jt=3},map(){Ye="map"},steer(Ce,ke){he[0]=Math.max(-1,Math.min(1,Ce)),he[1]=Math.max(-1,Math.min(1,ke))},mouse(Ce,ke){Ee[0]=Ce,Ee[1]=ke},marks(){if(!Oe)return[];let Ce=Oe.path[Oe.path.length-1];return[f.start,f.low,Ce].map(([ke,et])=>(Z.set(ke,Math.max(f.h(ke,et),f.water),et).project(r),[(Z.x+1)/2*pe,(1-Z.y)/2*be]))},get ball(){return re},get land(){return f},get state(){return{mode:Ye,tier:se,seed:$,size:[n.width,n.height]}},get above(){return Math.max(0,f.h(re.x,re.z)-f.water)},get speed(){return Math.hypot(re.vx,re.vz)}}}function _p({touch:n,reduced:e,onleave:t}){let i=v=>document.getElementById(v),s=null,r=!1,a=0,o=null,c=!1,l,f;function d(){o=new AudioContext;let v=o.createBuffer(1,o.sampleRate*4,o.sampleRate),E=v.getChannelData(0);for(let g=0;g<E.length;g++)E[g]=Math.random()*2-1;let m=(g,P,D)=>{let U=o.createBufferSource();U.buffer=v,U.loop=!0;let F=o.createBiquadFilter();F.type=g,F.frequency.value=P,F.Q.value=D;let O=o.createGain();return O.gain.value=0,U.connect(F).connect(O).connect(o.destination),U.start(0,Math.random()*3),{f:F,g:O}};l=m("bandpass",380,.8),f=m("lowpass",240,.4)}function u(v,E,m,g){if(!c)return;let P=o.createOscillator(),D=o.createGain(),U=o.currentTime;P.frequency.setValueAtTime(v,U),g&&P.frequency.exponentialRampToValueAtTime(g,U+E),D.gain.setValueAtTime(m,U),D.gain.exponentialRampToValueAtTime(1e-4,U+E),P.connect(D).connect(o.destination),P.start(U),P.stop(U+E)}function p(v,E){v==="land"&&u(90,.16,.3*E,45),v==="win"&&(u(620,.5,.14,180),setTimeout(()=>u(930,.9,.06,420),160),n&&(i("stick").hidden=!0),i("hint").style.opacity=0,setTimeout(()=>{r&&(i("endh").textContent=`Found it in ${E.time.toFixed(0)} seconds.`,i("endp").textContent=`Gradient descent, started from the same ridge, stopped in a dry valley ${E.above.toFixed(1)} meters up.`,i("map").hidden=!1,i("end").hidden=!1,i("map").focus({preventScroll:!0}))},1600))}let M=40,I=(v,E)=>{clearTimeout(I.t),i("hint").textContent=v,i("hint").style.opacity=1,I.t=setTimeout(()=>{i("hint").style.opacity=0},E)};function y(){let v=s.ball,[E,m]=s.land.low,g=E-v.x,P=m-v.z,D=Math.atan2(g,-P)-v.head;D=Math.atan2(Math.sin(D),Math.cos(D));let U=D<0?"left":"right",F=Math.abs(D);I(`The water is ${Math.round(Math.hypot(g,P)/5)*5} meters away, ${F<.45?"straight ahead":F<1.2?"ahead and to the "+U:F<2.2?"to your "+U:"behind you"}.`,5e3)}function h(v){M=40,i("arena").focus({preventScroll:!0}),i("end").hidden=i("marks").hidden=!0,i("stick").hidden=!0,s.play(v),I(n?"Drag to steer. Pull up to push forward.":"Arrow keys or WASD to push and steer. Or hold the mouse button and point.",6500)}function b(){if(s||b.off)return s;try{s=yp(i("world"),{reduced:e,onEvent:p}),s.start()}catch(v){console.error(v),s=null,b.off=!0,i("play").closest(".tile").hidden=!0}return window.__world=s,s}function C(v){return v&&b(),s?(r=v,A.clear(),x=null,document.body.classList.toggle("desert",v),i("hud").hidden=!v,v?(a=0,s.visible(!0),h(Vs[0])):s.leave(),!0):!1}function w(){if(i("marks").hidden||!r)return;let v=s.marks();v.forEach(([E,m],g)=>{let P=i("marks").children[g],D=E<v[0][0],U=D?E-P.offsetWidth>20:E+P.offsetWidth<innerWidth-20;P.style.transform=`translate(${E}px,${m}px) translate(${g<2?"-50%,calc(-100% - 22px)":U?D?"calc(-100% - 12px),-50%":"12px,-50%":"-50%,18px"})`}),requestAnimationFrame(w)}let A=new Set,R={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1],a:[-1,0],d:[1,0],w:[0,1],s:[0,-1]},L=v=>v.key.length===1?v.key.toLowerCase():v.key,_=()=>{let v=0,E=0;A.forEach(m=>{v+=R[m][0],E+=R[m][1]}),s.steer(v*.8,E)};addEventListener("keydown",v=>{if(!r)return;if(v.key==="Escape")return t();let E=L(v);R[E]&&(v.preventDefault(),A.add(E),_())}),addEventListener("keyup",v=>{A.delete(L(v))&&r&&_()}),addEventListener("blur",()=>{A.clear(),r&&s.steer(0,0)});let x=null,T=i("arena");T.addEventListener("pointerdown",v=>{if(!(!r||v.target.closest("button,#end")))if(x=[v.clientX,v.clientY],T.setPointerCapture(v.pointerId),v.pointerType!=="mouse"){let E=i("stick");E.style.left=v.clientX+"px",E.style.top=v.clientY+"px",E.hidden=!1,E.firstElementChild.style.transform=""}else S(v)});function S(v){if(v.pointerType==="mouse")return s.steer((v.clientX/innerWidth-.5)*3,(.72-v.clientY/innerHeight)*3);let E=(v.clientX-x[0])/52,m=(v.clientY-x[1])/52,g=Math.max(1,Math.hypot(E,m));E/=g,m/=g,i("stick").firstElementChild.style.transform=`translate(${E*40}px,${m*40}px)`,s.steer(E*.85,-m)}T.addEventListener("pointermove",v=>{r&&x&&S(v)});for(let v of["pointerup","pointercancel"])T.addEventListener(v,()=>{x&&(x=null,i("stick").hidden=!0,r&&s.steer(0,0))});return i("leave").addEventListener("click",()=>t()),i("again").addEventListener("click",()=>h(Vs[a%Vs.length])),i("next").addEventListener("click",()=>h(Vs[++a%Vs.length])),i("map").addEventListener("click",()=>{s.map(),i("map").hidden=!0,setTimeout(()=>{r&&s.state.mode==="map"&&(i("marks").hidden=!1,w())},2600),i("endp").textContent="Your track is pale. Gradient descent\u2019s is black, and it only ever walks downhill."}),i("sound").addEventListener("click",()=>{o||d(),c=!c,i("sound").textContent=c?"Sound on":"Sound off",i("sound").setAttribute("aria-pressed",c)}),setInterval(()=>{if(!s||!r){o&&(l.g.gain.setTargetAtTime(0,o.currentTime,.2),f.g.gain.setTargetAtTime(0,o.currentTime,.1));return}if(i("above").textContent=s.above.toFixed(1),s.state.mode==="play"&&s.ball.time>M&&(M+=20,y()),o){let v=c?s.speed:0;l.g.gain.setTargetAtTime(c?.035+v*.006:0,o.currentTime,.3),l.f.frequency.setTargetAtTime(330+v*45,o.currentTime,.4),f.g.gain.setTargetAtTime(s.ball.air?0:Math.min(.3,v*.035),o.currentTime,.06)}},70),{build:b,open:C,see(){if(!s)return;let v=i("arena").getBoundingClientRect(),E=v.height>0&&v.top<innerHeight&&v.bottom>0;s.visible(E),E&&s.view(Math.max(0,Math.min(1,(innerHeight-v.top)/(innerHeight+v.height))))},hide(){s?.visible(!1)},mouse(v,E){s?.mouse(v,E)},mend(){if(!s)return;r&&t(),s.dispose(),s=null;let v=i("world");v.replaceWith(v.cloneNode()),b()},get playing(){return r},get world(){return s}}}function Mp(n,{reduced:e=!1}={}){let t=[...n.querySelectorAll("a")],i=document.createElement("div");i.className="ink",i.setAttribute("aria-hidden","true"),i.innerHTML=t.map(C=>`<span>${C.innerHTML}</span>`).join(""),n.append(i);let s=-1,r=-1,a=[0,0],o=[0,0],c=[0,0],l=40,f=0,d=0,u=[],p=[0,0],M=0,I=()=>{let C=n.getBoundingClientRect();l=C.height,C.width&&document.documentElement.style.setProperty("--menu",C.width+"px"),u=t.map(w=>{let A=w.getBoundingClientRect();return[A.left-C.left,A.right-C.left]}),b()};function y(C){let w=Math.min(.03,(C-d)/1e3||.016);d=C;let A=r>=0?r:s,R=u[A],L=!0,_=4,x=w/_;for(let T=0;T<_;T++){let S=R?(R[0]+R[1])/2>(a[0]+o[0])/2:0,v=(E,m,g)=>{let P=(m-E[0])*g-E[1]*2*.8*Math.sqrt(g);E[1]+=P*x,E[0]+=E[1]*x,(Math.abs(m-E[0])>.15||Math.abs(E[1])>2)&&(L=!1)};R&&(v(a,R[0],S?190:620),v(o,R[1],S?620:190)),v(c,R?1:0,260),v(p,M,500)}h(),f=L?0:requestAnimationFrame(y)}function h(){let C=Math.max(0,c[0]),w=Math.min(1,C*1.15),A=(a[0]+Math.max(o[0],a[0]+4))/2,R=A-(A-a[0])*w,L=A+(Math.max(o[0],a[0]+4)-A)*w,_=u[r>=0?r:s],x=_?_[1]-_[0]:L-R,T=Math.max(0,(L-R)/Math.max(1,x)-1),S=l/2*C*(1-p[0]*.1)*(1-Math.min(.3,T*.16)),v=l/2,E=Math.min(S,(L-R)/2),m=Math.min(.62,T*.42),g=(R+L)/2,P=S*(1-m),D=.5523*E,U=.5523*S;i.style.clipPath=C<.02?"inset(50%)":`path("M${R+E} ${v-S}C${R+E+(g-R-E)*.5} ${v-S} ${g-(g-R-E)*.45} ${v-P} ${g} ${v-P}C${g+(L-E-g)*.45} ${v-P} ${L-E-(L-E-g)*.5} ${v-S} ${L-E} ${v-S}C${L-E+D} ${v-S} ${L} ${v-U} ${L} ${v}C${L} ${v+U} ${L-E+D} ${v+S} ${L-E} ${v+S}C${L-E-(L-E-g)*.5} ${v+S} ${g+(L-E-g)*.45} ${v+P} ${g} ${v+P}C${g-(g-R-E)*.45} ${v+P} ${R+E+(g-R-E)*.5} ${v+S} ${R+E} ${v+S}C${R+E-D} ${v+S} ${R} ${v+U} ${R} ${v}C${R} ${v-U} ${R+E-D} ${v-S} ${R+E} ${v-S}Z")`,i.style.setProperty("--x",`${g}px`)}let b=()=>{if(u.length){if(e){let C=u[r>=0?r:s];return C&&(a=[C[0],0],o=[C[1],0]),c=[C?1:0,0],h()}f||(d=performance.now(),f=requestAnimationFrame(y))}};return t.forEach((C,w)=>{C.addEventListener("pointerenter",A=>{A.pointerType==="mouse"&&(s<0&&r<0&&c[0]<.1&&(a=[u[w][0]+18,0],o=[u[w][1]-18,0]),r=w,b())}),C.addEventListener("focus",()=>{C.matches(":focus-visible")&&(r=w,b())}),C.addEventListener("blur",()=>{r=-1,b()}),C.addEventListener("pointerdown",()=>{M=1,b()})}),n.addEventListener("pointerleave",()=>{r=-1,M=0,b()}),addEventListener("pointerup",()=>{M&&(M=0,b())}),new ResizeObserver(I).observe(n),document.fonts?.ready.then(I),I(),{set(C){C!==s&&(s<0&&u[C]&&(a=[u[C][0]+18,0],o=[u[C][1]-18,0]),s=C,t.forEach((w,A)=>A===C?w.setAttribute("aria-current","true"):w.removeAttribute("aria-current")),b())},measure:I,get busy(){return!!f},peek:()=>({at:s,hot:r,L:a[0],R:o[0],size:c[0]})}}var Oa=40,Ly=`precision highp float; precision highp int; varying vec2 q; uniform vec2 size; uniform vec4 A[${Oa}], B[${Oa}]; uniform int n; uniform float join,night,metal,far,t;
  // A drop is a rounded bar: how far a point is from its edge
  float bristle(vec2 p, vec4 a, vec4 b){ vec2 o=p-a.xy; float c=clamp(o.x,-a.z,a.z); vec2 v=vec2(o.x-c,o.y); float l=length(v), d=l-a.w, s=c+asin(clamp(v.x/max(l,1e-3),-1.,1.))*a.w, S=2.*a.z+3.14159*a.w, m=floor(S/(a.w*.72)+.5), z=6.28318*s/S*m; return d-b.x*a.w*(pow(.5+.5*cos(z),1.9)*(1.+.22*sin(t*1.9+s/a.w*2.3+b.z))-.16)*smoothstep(-a.w*.8,a.w*.05,d); }
  float R=1., calm=0., shine=0.;
  // All the drops at once. Where two come close, their edges flow together. Returns the distance and which way the surface slopes
  vec3 field(vec2 p){ float d=1e5; vec2 g=vec2(0.,1.); for(int i=0;i<${Oa};i++){ if(i>=n) break; vec4 a=A[i], b=B[i]; float e; vec2 f; if(b.x>.002){ e=bristle(p,a,b); f=vec2(bristle(p+vec2(1.,0.),a,b),bristle(p+vec2(0.,1.),a,b))-e; } else { vec2 o=p-a.xy; o.x-=clamp(o.x,-a.z,a.z); float l=length(o); e=l-a.w; f=o/max(l,1e-3); } float h=clamp(.5+.5*(d-e)/join,0.,1.); d=mix(d,e,h)-join*h*(1.-h); g=mix(g,f,h); R=mix(R,a.w,h); calm=mix(calm,b.y,h); shine=mix(shine,b.w,h); } return vec3(d,g); }
  float pane(vec3 r, vec3 c, vec2 h, float s){ vec3 u=normalize(vec3(c.z,0.,-c.x)), v=cross(c,u); float w=dot(r,c); vec2 e=abs(vec2(dot(r,u),dot(r,v)))/max(w,.05)-h; return w<.05?0.:1.-smoothstep(-s,s,max(e.x,e.y)); }
  void main(){ vec2 p=q*size; vec3 f=field(p); float deep=R, soft=calm, chromed=max(metal,shine), a=clamp(.5-f.x/max(length(f.yz),.4),0.,1.); vec3 c=vec3(0.);
    if(a>0.){ float x=clamp(1.+f.x/deep,0.,1.), k=.985*pow(x,2.1); vec2 g=normalize(f.yz+1e-5)*k; vec3 m=vec3(g.x,-g.y,sqrt(1.-k*k)), r=vec3(2.*m.z*m.xy,2.*m.z*m.z-1.); float F=pow(1.-m.z,5.);
      float key=pane(r,normalize(vec3(-.30,.72,.60)),vec2(.80,.085),.045), low=pane(r,normalize(vec3(.42,-.80,.30)),vec2(.70,.10),.12), top=smoothstep(.1,1.,r.y*.8+r.z*.35);
      vec3 black=vec3(.0035,.0037,.0042)+(key*vec3(6.)+low*vec3(1.5)+top*.35)*(.045+.955*F)*mix(1.,1.5,night)+vec3(.62)*night*pow(k,14.)*(.35+.65*smoothstep(-.6,.9,m.y));
      vec3 chrome=vec3(.80,.81,.825)*(mix(.13,.86,smoothstep(-.35,.80,r.z))+.55*smoothstep(.2,.95,r.y)*(1.-smoothstep(.5,.95,r.z))+key*1.2+low*.5);
      vec3 still=mix(vec3(.80,.805,.80),vec3(.0125,.0135,.0155),night)*(1.+.16*m.y*k)+mix(vec3(.10),vec3(.05),night)*key; c=mix(mix(black,chrome,chromed),still,soft); c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,mix(vec3(.908,.913,.906),vec3(.098,.106,.116),night)*(1.+.045*m.y*k),soft*.85); }
    float s=0.; if(a<1.){ s=(1.-smoothstep(-far*.35,far,field(p-vec2(far*.10,far*.62)).x)); s=s*s*.30*(1.-calm*.8)*(1.-night); } gl_FragColor=vec4(c*a+vec3(.045,.047,.06)*s*(1.-a),a+s*(1.-a)); }`,sc=null,du=null;function Dy(){let n=()=>Array.from({length:Oa},()=>new bt);sc=new St({depthTest:!1,depthWrite:!1,blending:zt,uniforms:{size:{value:new je},A:{value:n()},B:{value:n()},n:{value:0},join:{value:10},night:{value:0},metal:{value:0},far:{value:20},t:{value:0}},vertexShader:"varying vec2 q; void main(){ q=vec2(uv.x,1.-uv.y); gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Ly}),du=new qt;let e=new mt(new Xt(2,2),sc);e.frustumCulled=!1,du.add(e)}function Ba(n,e,t,i,s,{join:r=10,far:a=20,look:o="liquid",t:c=0}={}){let l=s.filter(M=>M.r>.4).slice(0,Oa),f=Math.round(e*i),d=Math.round(t*i);if(!l.length||!f||!d)return!0;let u=Ii(f,d);if(!u){for(let M of l)n.fillStyle=M.calm>.5?o==="night"?"#1d2023":"#e4e5e3":o==="night"?"#e8e9e7":"#0b0c0d",n.beginPath(),n.roundRect(M.x-M.half-M.r,M.y-M.r,(M.half+M.r)*2,M.r*2,M.r),n.fill();return!1}sc||Dy();let p=sc.uniforms;return l.forEach((M,I)=>{p.A.value[I].set(M.x*i,M.y*i,Math.max(0,M.half)*i,M.r*i),p.B.value[I].set(M.spike||0,M.calm||0,I*1.7,M.shine||0)}),p.n.value=l.length,p.size.value.set(f,d),p.join.value=r*i,p.far.value=a*i,p.night.value=+(o==="night"),p.metal.value=+(o==="mercury"),p.t.value=c,Pi(u,du,n,f,d,0,0,e,t),!0}var za=()=>document.body.classList.contains("dark"),Ss=()=>document.body.dataset.look||"liquid",zr=n=>(n=ue(n),n*n*(3-2*n)),pu=n=>1-(1-ue(n))**3,Va=n=>{let e=document.createElement("template");return e.innerHTML=n.trim(),e.content.firstChild},oc=n=>{let e=Math.min(devicePixelRatio||1,2),t=n.clientWidth,i=n.clientHeight;if(!t||!i)return null;(n.width!==Math.round(t*e)||n.height!==Math.round(i*e))&&(n.width=Math.round(t*e),n.height=Math.round(i*e));let s=n.getContext("2d");return s.setTransform(e,0,0,e,0,0),s.clearRect(0,0,t,i),[s,t,i]},Fy=["0041","0042","0043","0044","0045","0046"],Ny=["0041","0042","0042","0044","0045","0099"],Uy=[[0,0],[1,1],[3,3],[4,4]],ky={L:[0,1,2,3,4,5],R:[0,1,1.45,3,4,6]};function wp(){let n=Va('<div class="film" style="--long:2.4"><div class="still orders"><canvas aria-hidden="true"></canvas><div class="heads"><div><b>6</b><span>paid orders</span></div><div class="mid"><b>=</b><span>The totals match</span></div><div><b>6</b><span>jobs in the queue</span></div></div><div class="board" aria-hidden="true"></div><p class="says" role="status"></p></div></div>'),e=n.querySelector("canvas"),t=n.querySelector(".board"),i=n.querySelector(".says"),[s,r,a]=n.querySelectorAll(".heads>div"),o=[...Fy.map((d,u)=>({n:d,i:u,side:"L"})),...Ny.map((d,u)=>({n:d,i:u,side:"R"}))].map(d=>({...d,e:t.appendChild(Va(`<i class="card">${d.n}</i>`)),at:ky[d.side][d.i],pair:Uy.some(u=>u[d.side==="L"?0:1]===d.i),turn:d.i*2+(d.side==="R"?1:0)})),c="",l=!1;function f(d,u,p=1,M=0){let I=oc(e);if(!I)return;let[y,h,b]=I,C=t.clientWidth,w=t.clientHeight,A=t.offsetLeft,R=t.offsetTop,L=C/3,_=Math.min(w/6,78),x=_*.76,T=ue(L*.52,Math.min(78,L*.8),x*2.7),S=(d-.04)/.88*7,v=C/2,E=_*3,m=Ss()==="night",g=[],P=o.map(G=>ue((p-.42-G.turn*.026)/.3)),D=P.reduce((G,H)=>G+1-zr(H),0),U=Math.min(w*.42,L*.8,Math.sqrt(D*T*x*.9/Math.PI)),F=0;l=!1,o.forEach((G,H)=>{let q=zr(P[H]),Q=S-G.at,z=G.side==="L"?L/2:C-L/2,X=(G.i+.5)*_,K=G.pair?zr(Q/.85):0,oe=Math.sin(K*Math.PI),se=Math.sin(q*Math.PI),pe=G.pair?sn(.8,1.25,Q):0,be=G.pair?0:pu((Q-.1)/.9),ve=it(v,it(z,v,K),q),Y=it(E,X,q),de=x/2,ge=it(Math.max(U,de*.6),de,ue(q*2.6))*(1-.14*oe),Me=Math.max(0,T/2-de)*ue(q*1.6-.6)*(1+.55*oe+.55*sn(.7,1,K))+de*.5*se;g.push({x:A+ve,y:R+Y,half:Me,r:ge*(1-.15*be)*(G.side==="R"?1-pe:1),spike:be*.4,calm:pe,shine:m?be:0}),be>.01&&(l=!0),pe>.5&&G.side==="L"&&F++,G.e.style.transform=`translate3d(${ve.toFixed(2)}px,${Y.toFixed(2)}px,0) translate(-50%,-50%)`,G.e.style.opacity=sn(.86,1,q)*(G.pair&&G.side==="R"?1-sn(.62,.9,K):1),G.e.classList.toggle("done",pe>.5),G.e.classList.toggle("odd",be>.3)}),n.classList.toggle("plain",!Ba(y,h,b,e.width/h,g,{join:Math.min(x*.42,(_-x)*1.6),far:x*.42,look:Ss(),t:M/1e3}));let O=S<0?0:S<6.4?1:2,k=O+":"+F;if(k===c)return;c=k,n.dataset.phase=O;let W=(G,H,q)=>{G.firstElementChild.textContent=H,G.lastElementChild.textContent=q};O?(W(r,String(F),"matched one to one"),O===2?(W(s,"2","paid for, never queued"),W(a,"2","jobs that shouldn\u2019t be there")):(W(s,"6","paid orders"),W(a,"6","jobs in the queue"))):(W(s,"6","paid orders"),W(r,"=","The totals match"),W(a,"6","jobs in the queue")),i.textContent=O===2?"0043 and 0046 have no job. 0042 is in the queue twice, and nobody paid for 0099.":O?"Now compare them one order at a time.":"Counting tells you nothing is wrong."}return{root:n,draw:f,scrub:!0,alive:()=>l}}var Ws=[[6,42,[0,0,3,0,0,0],"Supply agreement","Revise the indemnity clause"],[48,66,[1,1,1],"Supply agreement","Emails on the new clause"],[90,120,[2,2,2,2,2],"Lease dispute","Call with landlord\u2019s counsel"],[126,198,[3,3,0,3,3,3,0,3,3,0,0,0],"Lease dispute","Research notice periods"],[252,264,[1,1],"Lease dispute","Book a room for the inspection","Not billable to this client"],[270,378,[0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0],"Supply agreement","Draft the closing checklist"],[396,420,[2,2,2,2],"Supply agreement","Call on the closing date"],[432,480,[1,0,0,0,3,0,0,0],"Lease dispute","Reply to the inspection report"]],Oy=["Documents","Email","Calls","Web"],rc=540;function Sp(){let n=Va(`<div class="film" style="--long:2.7"><div class="still day"><div class="sum"><b>0.0</b><span>hours written up</span><time>9:00</time></div><canvas aria-hidden="true"></canvas><ol class="entries">${Ws.map(([c,l,,f,d,u])=>`<li><b>${((l-c)/60).toFixed(1)}</b><div><span>${d}</span><small>${u||f}</small></div></li>`).join("")}</ol></div></div>`),e=n.querySelector("canvas"),t=n.querySelector(".sum b"),i=n.querySelector("time"),s=[...n.querySelectorAll("li")],r=Ws.flatMap(([c,,l],f)=>l.reduce((d,u,p)=>{let M=d[d.length-1];return M?.lane===u?M.n++:d.push({e:f,i:p,n:1,lane:u,at:c+p*6}),d},[])),a="";function o(c){let l=oc(e);if(!l)return;let[f,d,u]=l,p=e.getBoundingClientRect(),M=ue((c-.03)/.9)*rc,I=d<600,y=I?0:104,h=(d-y)/90,b=F=>y+F/6*h,C=I?u<600?7:12:14,w=I?u<600?28:32:Math.min(48,u*.068),A=I?9:Math.min(20,w*.42),R=I?.7:1.5,L=F=>{f.font=`400 ${F}px "Inter Tight",system-ui,sans-serif`};f.textBaseline="middle";for(let F=0;F<4;F++){let O=C+w*(F+.5);f.strokeStyle=za()?"rgba(255,255,255,.16)":"rgba(11,12,13,.12)",f.lineWidth=1,f.beginPath(),f.moveTo(y,O+.5),f.lineTo(d,O+.5),f.stroke(),f.fillStyle=za()?"#9a9fa4":"#666a6e",L(I?13:w<24?14:16),f.fillText(Oy[F],0,I?O-14:O)}let _=b(M),x=[],T=s.map(F=>{let O=F.getBoundingClientRect();return[O.left-p.left,O.top-p.top+O.height/2,O.width,O.height]}),S=I?12:ue(T[0][3]*.46,12,28),v=F=>{let O=Ws[F][2].length,[k,W,G]=T[F];return I?[k+G-O*h,W]:[k+80,W]},E=F=>zr((M-Ws[F.e][1]-F.i*1.1)/34),m=(F,O,k,W,G)=>{if(k>.8){let H=Math.min(k,W)/2;x.push({x:F+k/2,y:O,half:k/2-H,r:H,calm:G?1:0,shine:za()&&!G?1:0})}};Ws.forEach(([,F,O,,,k],W)=>{let G=ue((M-F-10)/26),H=zr((M-F-O.length*1.1-22)/14),[q,Q]=v(W);H>0&&m(q+O.length*h*(1-H)/2,Q,O.length*h*H,S,k),s[W].style.setProperty("--k",G),s[W].style.setProperty("--in",`${(1-pu(G))*14}px`),s[W].full=H>=1});for(let F of r){let O=!!Ws[F.e][5],k=E(F),W=b(F.at),G=C+w*(F.lane+.5),[H,q]=v(F.e),Q=F.n*h-R;f.fillStyle=za()?`rgba(255,255,255,${.2-.11*k})`:`rgba(11,12,13,${.13-.07*k})`,f.beginPath(),f.roundRect(W,G-A/2,Q,A,Math.min(Q,A)/2),f.fill(),k?s[F.e].full||m(it(W,H+F.i*h,k),it(G,q,k)-Math.sin(k*Math.PI)*10,it(Q,F.n*h,k),it(A,S,sn(.5,1,k)),O):m(W,G,Math.min(Q,_-W),A,O)}Ba(f,d,u,e.width/d,x,{join:I?5:11,far:I?6:12,look:Ss()});let g=sn(rc-1,rc,M);f.globalAlpha=1-g,f.fillStyle=za()?"#f3f3ef":"#0b0c0d",f.fillRect(_-.5,0,1,C+w*4+4),f.globalAlpha=1;let P=Ws.reduce((F,[O,k,,,,W])=>F+(M>k+14&&!W?(k-O)/60:0),0).toFixed(1),D=Math.min(M,rc)+540,U=`${((D/60|0)+11)%12+1}:${String(Math.floor(D%60/6)*6).padStart(2,"0")}`;a!==P+U&&(a=P+U,t.textContent=P,i.textContent=U)}return{root:n,draw:o,scrub:!0}}function Ep(n,e){let t=0,i=!0,s=n.map(a=>({d:a,p:-1,q:0}));for(let a of s)a.d.poke=()=>{a.live=!1};function r(a){requestAnimationFrame(r);let o=Math.min(.05,(a-t)/1e3||.016);if(t=a,!(document.hidden||!i))for(let c of s){let l=c.d.root.getBoundingClientRect(),f=innerHeight;if(!l.height||l.top>f||l.bottom<0){l.height&&(c.p=c.q=l.top>0?0:1),c.live=!1;continue}let d=e?1:ue(-l.top/(l.height-f)),u=e?1:ue(1-l.top/f),p=c.p+c.q,M=1-Math.exp(-o*9);c.p=c.p<0||e?d:c.p+(d-c.p)*M,c.q=e?1:c.q+(u-c.q)*M,Math.abs(c.p-d)<1e-4&&(c.p=d),Math.abs(c.q-u)<1e-4&&(c.q=u);let I=innerWidth+"x"+f;(c.d.scrub?c.p+c.q!==p||!e&&c.d.alive?.()||!c.live||c.size!==I:!c.d.still||!c.live||c.size!==I)&&c.d.draw(c.p,o,c.q,e?0:a),c.live=!0,c.size=I}}return requestAnimationFrame(r),{pause(a){i=!a},redraw(){for(let a of s)a.live=!1}}}var bp=[["Model A",[11,26]],["Model B",[]]],Ha=40;function Tp({reduced:n}={}){let e=Va(`<div class="tally" data-days="false"><div class="pick" role="group" aria-label="How the work arrived"><button aria-pressed="true">All at once</button><button aria-pressed="false">Day by day</button></div>${bp.map(([M])=>`<div class="model"><p><b>40</b><span>of 40 right<br>${M}</span></p><canvas aria-hidden="true"></canvas></div>`).join("")}<p class="says" role="status"></p></div>`),t=[...e.querySelectorAll(".pick button")],i=e.querySelector(".says"),s=[...e.querySelectorAll(".model")].map((M,I)=>({c:M.querySelector("canvas"),b:M.querySelector("b"),bad:bp[I][1],x:-999,y:-999,near:0,over:!1})),r=!1,a=0,o=n?1:0,c=0,l=!1,f=!0,d=M=>{r=M,e.dataset.days=M,t.forEach((I,y)=>I.setAttribute("aria-pressed",!!y===M)),i.textContent=M?"Then the requests came in one day at a time. Model\xA0A got two customers wrong. In both, a second request could have been a reminder or another order.":"With the whole month in front of them, both models got every invoice right to the cent.",f=!0,p.poke?.()};t.forEach((M,I)=>M.addEventListener("click",()=>{l=!0,d(!!I)}));for(let M of s){M.c.addEventListener("pointermove",I=>{let y=M.c.getBoundingClientRect();M.x=I.clientX-y.left,M.y=I.clientY-y.top,M.over=!0,f=!0,p.poke?.()});for(let I of["pointerleave","pointercancel"])M.c.addEventListener(I,()=>{M.over=!1,f=!0,p.poke?.()})}function u(M,I,y,h){y>.12&&(o=Math.min(1,o+I/1.5)),y>.42&&(c+=I),!l&&!r&&(n?y>.2:c>2.6)&&d(!0);let b=+r;a=n?b:b>a?Math.min(1,a+I/2.4):Math.max(0,a-I/.7);let C=a!==b||o<1;for(let w of s){let A=oc(w.c);if(!A)continue;let[R,L,_]=A,x=L>640?20:10,T=Ha/x,S=L/x,v=_/T,E=Math.min(S,v)*.31,m=[],g=w.over?1:0;w.near+=(g-w.near)*(1-Math.exp(-I*10)),Math.abs(g-w.near)>.01?C=!0:w.near=g;for(let D=0;D<Ha;D++){let U=D/Ha,F=pu((o*1.7-U*.7)/.9),O=w.bad.includes(D),k=ue((a*1.25-U)/.16),W=Math.sin(k*Math.PI),G=O?zr((a*1.25-U-.04)/.2):0,H=(D%x+.5)*S,q=(Math.floor(D/x)+.5)*v,Q=w.x-H,z=w.y-q,X=w.near*Math.exp(-(Q*Q+z*z)/(S*S*2.6));H+=Q*X*.22,q+=z*X*.22,m.push({x:H,y:q-W*E*.5,half:0,r:F*E*(1+.18*X-.1*W+.16*G),spike:G*.52,shine:Ss()==="night"?G:0})}Ba(R,L,_,w.c.width/L,m,{join:E*.7,far:E*.62,look:Ss(),t:h/1e3});let P=Ha-w.bad.filter(D=>a*1.25-D/Ha>.12).length;w.b.textContent!==String(P)&&(w.b.textContent=P)}f=C||a>.2||s.some(w=>w.over)||!l&&!r}let p={root:e,draw:u,scrub:!0,alive:()=>f};return d(!1),p}var ac=[["1.6","Draft the answer to the amended complaint"],["0.4","Call with the client about case strategy"],["1.2","Prepare responses to the first interrogatories"]],By="3.2";function Ap({reduced:n}={}){let e=Va(`<div class="split" data-cut="false"><div class="stage"><canvas aria-hidden="true"></canvas><b class="whole">${By}</b>${ac.map(([A])=>`<b class="bit">${A}</b>`).join("")}<p class="block">${ac.map(([,A],R)=>R?A[0].toLowerCase()+A.slice(1):A).join("; ")}.</p>${ac.map(([,A])=>`<p class="task">${A}</p>`).join("")}</div><div class="rule"><p class="says" role="status"></p><button></button></div></div>`),t=e.querySelector("canvas"),i=e.querySelector(".stage"),s=e.querySelector(".whole"),r=[...e.querySelectorAll(".bit")],a=[...e.querySelectorAll(".task")],o=e.querySelector(".block"),c=e.querySelector(".says"),l=e.querySelector("button"),f=ac.map(([A])=>+A),d=f.reduce((A,R)=>A+R),u=!1,p=0,M=0,I=0,y=!1,h=!0,b=A=>{u=A,e.dataset.cut=A,c.textContent=A?"One entry per task. A lawyer looks it over and accepts.":"Client rule: no block billing. PointOne catches the entry before it reaches a bill.",l.textContent=A?"Put it back":"Split the entry",h=!0,w.poke?.()};l.addEventListener("click",()=>{y=!0,b(!u)});function C(A,R,L){L>.55&&(I+=R),!y&&!u&&(n?L>.2:I>2.6)&&b(!0);let _=+u;if(n)p=_;else{let oe=R/4;for(let se=0;se<4;se++)M+=((_-p)*60-M*11)*oe,p+=M*oe;Math.abs(_-p)<5e-4&&Math.abs(M)<.005&&(p=_,M=0)}let x=oc(t);if(!x)return;let[T,S,v]=x,E=t.offsetLeft,m=S+E*2,g=m<700,P=g?27:Math.min(46,m*.034),D=g?m*.94:m*.66,U=(D-P*0)/d,F=g?0:m*.035,O=[],k=0,W=(m+F)/3,G=g?P+8:P+14,H=Math.max(0,p),q=k,Q=ue((H-.02)/.5),z=f.map((K,oe)=>{let se=K*U,pe=q;q+=se;let be=oe?pe-P:pe,ve=pe+se+(oe<2?P:0),Y=g?0:oe*W,de=Math.max(se*(g?.98:Math.min(1,(W-F)/(f[0]*U))),P*2),ge=it(be,Y,H),Me=it(ve,Y+de,H),Ie=it(G,g?G+oe*118:G,H);return[ge,Me,Ie]});if(Q<=0)O.push({x:(z[0][0]+z[2][1])/2-E,y:G,half:(z[2][1]-z[0][0])/2-P,r:P,shine:+(Ss()==="night")});else for(let[K,oe,se]of z)O.push({x:(K+oe)/2-E,y:se,half:Math.max(0,(oe-K)/2-P),r:P*(1-.1*Math.sin(ue(H)*Math.PI)),shine:+(Ss()==="night")});Ba(T,S,v,t.width/S,O,{join:.5+P*.85*Math.sin(ue(H*1.1)*Math.PI),far:P*.5,look:Ss()});let X=(K,oe,se,pe)=>{K.style.transform=`translate3d(${oe.toFixed(1)}px,${se.toFixed(1)}px,0)`,K.style.opacity=ue(pe).toFixed(3)};X(s,P*.72,G,1-H*3),z.forEach(([K,,oe],se)=>{X(r[se],K+P*.62,oe,(H-.55)*3),X(a[se],g?0:se*W,oe+P+(g?8:26),(H-.6)*3),a[se].style.width=`${g?m:W-F}px`}),X(o,0,G+P+(g?12:26),1-H*2.6),h=p!==_||!y&&!u}let w={root:e,draw:C,scrub:!0,alive:()=>h};return b(!1),w}var kt=n=>document.getElementById(n),Yi=document.body,Fp=n=>[...document.querySelectorAll(n)],Mu=n=>n.getBoundingClientRect(),si=()=>innerHeight,vi=matchMedia("(prefers-reduced-motion: reduce)").matches,$a=matchMedia("(pointer: coarse)").matches,Np=(n,e)=>{try{if(e===void 0)return localStorage.getItem(n);localStorage.setItem(n,e)}catch{return null}},zy=matchMedia("(max-width:700px) and (orientation:portrait),(max-width:700px) and (min-height:501px)"),Hy=matchMedia("(max-height:500px) and (orientation:landscape)"),gu=Object.fromEntries(us.map(n=>[n.id,n.name])),Rp=n=>pi.indexOf(n),Vy=(()=>{try{let n=document.createElement("canvas").getContext("webgl2",{failIfMajorPerformanceCaveat:!0});if(!n)return!0;let e=n.getExtension("WEBGL_debug_renderer_info"),t=String(n.getParameter(e?e.UNMASKED_RENDERER_WEBGL:n.RENDERER));return n.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})();if(Vy){let n=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(e,...t){return/webgl/.test(e)?null:n.call(this,e,...t)},lh((e,t,...i)=>{/WebGL context/.test(t)||console[e](t,...i)})}for(let n of pi)n==="lab"?kt(n).querySelector(".intro")||kt(n).insertAdjacentHTML("afterbegin",Wh[n]()):kt(n).innerHTML=Wh[n]();var Gy={orders:wp,billing:Tp,day:Sp,split:Ap},Wy=Fp("[data-film]").map(n=>{let e=Gy[n.dataset.film]({reduced:vi});return n.replaceWith(e.root),e}),Hr=Ep(Wy,vi),hc={games:["desert","magnet","sling","four","balance","go","hockey","route","mirrors"],minds:["drive","walk","learn","write","slime"],sims:["water","ink","snow","bridge","wind","strings","flock","coral","prism","pendulums","galaxies","market"]},qy=n=>n==="desert"?"":`<article class="tile${{water:" big far",drive:" big",market:" wide"}[n]||""}"><div class="pic" data-toy="${n}"><canvas aria-hidden="true"></canvas></div><h3><a href="${nn("lab-"+n)}">${Hs[n].name}</a></h3><p>${Hs[n].line}</p></article>`;for(let n in hc)kt(n).insertAdjacentHTML("beforeend",hc[n].map(qy).join(""));var qa=Fp("#tabs button"),xu="";function Xa(n){if(n!==xu){xu=n;for(let e of qa){let t=e.dataset.wall===n;e.setAttribute("aria-selected",t),e.tabIndex=t?0:-1,kt(e.dataset.wall).hidden=!t}Di.see()}}qa.forEach((n,e)=>{n.addEventListener("click",()=>Xa(n.dataset.wall)),n.addEventListener("keydown",t=>{let i={ArrowRight:1,ArrowLeft:-1}[t.key];if(!i)return;t.preventDefault();let s=qa[(e+i+qa.length)%qa.length];Xa(s.dataset.wall),s.focus()})});var Xy=new URLSearchParams(location.search),$y=["liquid","mercury","night"],$s=Xy.get("look")||Np("look")||"liquid";$y.includes($s)||($s="liquid");var Nn=null,Cn="",Un="",bu=!1,wu=!1,$n="",Cp=0,Up=null,vu=innerWidth,kp=Mp(kt("menu"),{reduced:vi}),Op=()=>{let n=$s==="night";Yi.dataset.look=$s,Yi.classList.toggle("dark",n),document.querySelector("meta[name=theme-color]").content=n?"#08090b":"#f6f6f4",Hr.redraw()};function Ys(){let n=!!(Cn||$n||Un);Nn&&(Nn.on=!n,Nn.drain(Cn?Math.min(1,.35+Math.max(0,scrollY/si())):0),Nn.see(!$n&&!Un&&(!Cn||scrollY<si()*.85))),Yi.dataset.view=$n?"essay":Cn,kt("bar").classList.toggle("solid",$n?scrollY>24:!!Cn&&scrollY>kt("home").offsetTop-76),Yi.classList.toggle("named",!n&&Nn?.at===0),kp.set($n?3:Cn?Rp(Cn):Nn?Rp(us[Nn.at].id):-1)}var Bp=()=>{let n=$n?mi.find(e=>e.id===$n).title:Un?Un==="desert"?"Desert":Hs[Un].name:Cn?gu[Cn]:"";document.title=n?`${n}, Krish Sharma`:"Krish Sharma"};function Yy(){if(innerWidth!==vu)return;let n=si();for(let e of[kt("post"),...pi.map(kt)]){let t=Mu(e);if(t.height&&t.top<=n/2&&t.bottom>n/2){Up={e,f:(n/2-t.top)/t.height};return}}}var Ip=0,Ga=0;function Zy(){let n=scrollY,e=n-Ip;if(Ip=n,!e)return;Ga=e>0==Ga>0?Ga+e:e,!(Cn||$n)||n<si()*.4||n+si()>document.documentElement.scrollHeight-140||Ga<-14?Yi.classList.remove("reading"):Ga>30&&Yi.classList.add("reading")}addEventListener("scroll",()=>{wu||(Yy(),Ys(),Zy(),Di.see())},{passive:!0});addEventListener("resize",()=>{let n=Up,e=$a&&innerWidth!==vu&&!wu;vu=innerWidth,Hr.redraw(),e&&n&&requestAnimationFrame(()=>{let t=Mu(n.e);t.height&&scrollTo({top:t.top+scrollY+n.f*t.height-si()/2,behavior:"instant"})})});document.fonts?.ready.then(()=>Hr.redraw());var Jy="cubic-bezier(.6,.02,.1,1)",Ky=(n,e)=>`inset(${n.top}px ${innerWidth-n.right}px ${e===void 0?si()-n.bottom+"px":`calc(${e}px - ${n.bottom}px)`} ${n.left}px round ${typeof n.round=="string"?n.round:Math.max(0,n.round||0)+"px"})`;function lc(n,e,t,i,s,r){if(n.getAnimations().forEach(o=>o.cancel()),vi||!e||!n.animate)return i?.();let a=n.animate([{clipPath:Ky(e,s),opacity:r?0:1},...r?[{opacity:1,offset:.3}]:[],{opacity:1,clipPath:`inset(0px 0px ${s===void 0?"0px":s-si()+"px"} 0px round 0px)`}],{duration:720,easing:Jy,direction:t?"reverse":"normal",fill:"both"});a.onfinish=()=>{i?.(),a.cancel()}}var Di=_p({touch:$a,reduced:vi,onleave:()=>Su()}),qs=gp({touch:$a,reduced:vi,onleave:()=>Su()}),jy=n=>document.querySelector(`a[href="${nn("lab-"+n)}"]`).closest(".tile").querySelector(".pic"),cc=n=>{let e=Mu(n);return e.height&&e.bottom>40&&e.top<si()-40?e:null};function mu(n){if(n===Un)return;let e=Un;Xa(Object.keys(hc).find(s=>hc[s].includes(n||e)));let t=jy(n||e);if(e==="desert"&&Di.open(!1),Un=n,wu=!!n,Bp(),n){e&&e!=="desert"&&qs.exit();let s=cc(t);if(document.documentElement.style.overflow="hidden",Hr.pause(!0),n==="desert"){if(Yi.classList.add("playing"),!Di.open(!0))return Su();lc(kt("arena"),s)}else{Di.hide(),qs.enter(n);let r=()=>{Un===n&&Yi.classList.add("playing")};s?lc(kt("room"),s,!1,r):r()}return Ys()}Yi.classList.remove("playing"),document.documentElement.style.overflow="",Hr.pause(!1),bu=!1;let i=t.closest(".tile").querySelector("a");if(cc(t)||t.closest(".tile").scrollIntoView({block:"center",behavior:"instant"}),e!=="desert"){let s=cc(t);s&&!vi?lc(kt("room"),s,!0,()=>{Un||qs.exit()}):qs.exit()}i.focus({preventScroll:!0}),Ys(),Di.see()}function Su(){let n=Un,e=()=>{history.replaceState(null,"",nn("lab")),dc()};if(!bu)return e();history.back(),setTimeout(()=>{Un===n&&e()},400)}kt("lab").addEventListener("click",n=>{n.target.closest(".tile a")&&!(n.metaKey||n.ctrlKey||n.shiftKey)&&(bu=!0)});var Qy="cubic-bezier(.16,.9,.2,1)",Pp=n=>us.findIndex(e=>e.id===n),Wa=null;function e_(n){if(n===Cn)return;let e=Cn,t=kt("home"),i=()=>{Wa=null,t.hidden=!0;for(let r of pi)kt(r).classList.remove("now")};if(Cn=n,Wa?.cancel(),Wa=null,!n){Nn.to(uc?0:Pp(e),!0);let r=Math.min(scrollY,si());if(scrollTo({top:0,behavior:"instant"}),Ys(),vi||!t.animate)return i();Wa=t.animate([{transform:`translateY(${-r}px)`},{transform:`translateY(${si()*.4}px)`}],{duration:520,easing:"cubic-bezier(.5,0,.3,1)"}),Wa.onfinish=i;return}t.hidden=!1;for(let r of pi)kt(r).classList.toggle("now",r===n);let s=pi[(pi.indexOf(n)+1)%pi.length];kt("onward").href=nn(s),kt("onward").innerHTML=`<b>${gu[s]}</b><span>${us.find(r=>r.id===s).text}</span>`,kt("onward").setAttribute("aria-label","Next: "+gu[s]),Xs||scrollTo({top:0,behavior:"instant"}),Nn.to(Pp(n),Xs),Ys(),Hr.redraw(),Di.see(),!(Xs||vi||!t.animate)&&t.animate([{transform:`translateY(${si()*.4}px)`},{transform:"none"}],{duration:1100,delay:e?220:0,easing:Qy,fill:"backwards"})}var Xs=!0,uc=!1,yu=n=>n===""||pi.includes(n)||n==="lab-desert"||n?.startsWith("lab-")&&!!Hs[n.slice(4)]||mi.some(e=>e.id===n),t_={work:"constant",contact:"about"};function fc(){let n=decodeURIComponent(location.hash.slice(1)),e=t_[n]||n;if(n&&yu(e))return history.replaceState(history.state,"",nn(e)+location.search),requestAnimationFrame(()=>{fc()===e&&scrollTo({top:0,behavior:"instant"})}),e;let t=Hh(location.pathname);return yu(t)?t:""}var zp=()=>history.replaceState({...history.state,y:Math.round(scrollY)},""),Lp=n=>{zp(),history.pushState({},"",nn(n)),dc()};function dc(n=0){let e=fc(),t=e.startsWith("lab-")?e.slice(4):"",i=mi.find(r=>r.id===e),s=!!$n;if(i){Un&&mu(""),$n||(Cp=scrollY);let r=document.querySelector(`#list a[href="${nn(e)}"]`),a=r&&cc(r);$n=e,kt("post").innerHTML=yd(i),kt("post").hidden=!1,kt("home").hidden=!0,qs.quiet(!0),Xs||(scrollTo({top:n,behavior:"instant"}),lc(kt("post"),a,!1,null,kt("post").offsetHeight))}else{let r=t?"lab":e,a=r!==Cn;$n&&($n="",kt("post").hidden=!0,kt("home").hidden=!Cn,qs.quiet(!1)),Un&&!t&&mu(""),a?e_(r):s&&!Xs&&scrollTo({top:Cp,behavior:"instant"}),n&&r&&a&&scrollTo({top:n,behavior:"instant"}),t&&mu(t)}uc&&Nn.to(0,!0),Xs&&n&&scrollTo({top:n,behavior:"instant"}),Xs=uc=!1,Bp(),Ys()}history.scrollRestoration="manual";addEventListener("pagehide",zp);addEventListener("popstate",n=>dc(n.state?.y));document.addEventListener("click",n=>{let e=n.target.closest?.("a[href]");if(!e||n.defaultPrevented||n.button||n.metaKey||n.ctrlKey||n.shiftKey||n.altKey||e.target||e.origin!==location.origin||e.hash)return;let t=Hh(e.pathname);if(!yu(t))return;n.preventDefault();let i=fc();t?t!==i?Lp(t):e.closest(".tile")||scrollTo({top:0,behavior:vi?"instant":"smooth"}):i?(uc=!0,Lp("")):Nn.to(0)});Xa("games");Op();Nn=_d(kt("lander"),{reduced:vi,touch:$a,cards:us,look:$s,upright:()=>zy.matches,low:()=>Hy.matches,tools:kt("bar"),onstep:()=>{Nn&&Ys()},onlook:n=>{$s=n,Np("look",n),Op()}});dc(history.state?.y);window.__room=qs;window.__nav=kp;window.__home=Nn;window.__page={get view(){return Cn},get look(){return $s},get group(){return xu},get here(){return fc()},showGroup:Xa};new IntersectionObserver((n,e)=>{n.some(t=>t.isIntersecting)&&(e.disconnect(),setTimeout(()=>{Di.build(),Di.see()},$a?800:1300))},{rootMargin:"130% 0px"}).observe(kt("arena"));var _u=new Set,Dp=0;function Hp(){document.hidden||!_u.size||Dp>5||(Dp++,_u.delete("world")&&Di.mend())}document.addEventListener("webglcontextlost",n=>{_u.add(n.target.id),setTimeout(Hp,250)},!0);document.addEventListener("visibilitychange",()=>setTimeout(Hp,250));
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
