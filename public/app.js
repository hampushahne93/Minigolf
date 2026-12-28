var b0=0,rf=1,E0=2;var ao=1,T0=2,xa=3,Ss=0,fn=1,yt=2,lo=0,_a=1,co=2,of=3,af=4,w0=5;var uo=100,A0=101,R0=102,C0=103,I0=104,P0=200,L0=201,N0=202,D0=203,lf=204,cf=205,U0=206,F0=207,O0=208,B0=209,z0=210,k0=211,H0=212,V0=213,G0=214,ru=0,ou=1,au=2,Jo=3,lu=4,cu=5,uu=6,hu=7,uf=0,W0=1,X0=2,Ms=0,hf=1,df=2,ff=3,kl=4,pf=5,mf=6,gf=7,Gd="attached",q0="detached",xf=300,nr=301,Mr=302,Hl=303,Vl=304,wn=1e3,Di=1001,jo=1002,jt=1003,va=1004;var Gl=1005;var An=1006,Nu=1007;var bs=1008;var pi=1009,_f=1010,vf=1011,ya=1012,Du=1013,ts=1014,Kn=1015,Ei=1016,Uu=1017,Fu=1018,ho=1020,yf=35902,Sf=35899,Mf=1021,bf=1022,ki=1023,ms=1026,Es=1027,Ou=1028,Bu=1029,br=1030,zu=1031;var ku=1033,Wl=33776,Xl=33777,ql=33778,Yl=33779,Hu=35840,Vu=35841,Gu=35842,Wu=35843,Xu=36196,qu=37492,Yu=37496,Zu=37488,$u=37489,Zl=37490,Ku=37491,Ju=37808,ju=37809,Qu=37810,eh=37811,th=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,uh=37821,hh=36492,dh=36494,fh=36495,ph=36283,mh=36284,$l=36285,gh=36286;var Yr=2300,Zr=2301,iu=2302,Wd=2303,Xd=2400,qd=2401,Yd=2402,Y0=2500;var Ef=0,Kl=1,Sa=2,Z0=3200;var xh=0,$0=1,ir="",dn="srgb",oi="srgb-linear",hl="linear",Ot="srgb";var su=7680;var K0=519,J0=512,j0=513,Q0=514,Tf=515,eg=516,tg=517,wf=518,Af=519,Rf=35044;var Cf="300 es",Ui=2e3,Qo=2001;function y1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var S1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(S1.Float16Array=Float16Array);function M1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ng(){let i=ea("canvas");return i.style.display="block",i}var Tm={},ta=null;function dl(...i){let e="THREE."+i.shift();ta?ta("log",e,...i):console.log(e,...i)}function ig(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=ig(i);let e="THREE."+i.shift();if(ta)ta("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=ig(i);let e="THREE."+i.shift();if(ta)ta("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fi(...i){let e=i.join(" ");e in Tm||(Tm[e]=!0,Qe(...i))}function sg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rg={[ru]:ru,[au]:uu,[lu]:lu,[Jo]:cu,[ou]:ou,[uu]:au,[hu]:hu,[cu]:Jo},gs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wm=1234567,al=Math.PI/180,$r=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function If(i,e){return(i%e+e)%e}function b1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function E1(i,e,t){return i!==e?(t-i)/(e-i):0}function ll(i,e,t){return(1-t)*i+t*e}function T1(i,e,t,n){return ll(i,e,1-Math.exp(-t*n))}function w1(i,e=1){return e-Math.abs(If(i,e*2)-e)}function A1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function R1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function C1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function I1(i,e){return i+Math.random()*(e-i)}function P1(i){return i*(.5-Math.random())}function L1(i){i!==void 0&&(wm=i);let e=wm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function N1(i){return i*al}function D1(i){return i*$r}function U1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function F1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Jl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function O1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*u,a*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Lf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vh={DEG2RAD:al,RAD2DEG:$r,generateUUID:ns,clamp:_t,euclideanModulo:If,mapLinear:b1,inverseLerp:E1,lerp:ll,damp:T1,pingpong:w1,smoothstep:A1,smootherstep:R1,randInt:C1,randFloat:I1,randFloatSpread:P1,seededRandom:L1,degToRad:N1,radToDeg:D1,isPowerOfTwo:U1,ceilPowerOfTwo:F1,floorPowerOfTwo:Jl,setQuaternionFromProperEuler:O1,normalize:Lf,denormalize:Pf},xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(h!==_||c!==d||l!==f||u!==m){let g=c*d+l*f+u*m+h*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);p=Math.sin(p*x)/S,a=Math.sin(a*x)/S,c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+_*a}else{c=c*p+d*a,l=l*p+f*a,u=u*p+m*a,h=h*p+_*a;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fd.copy(this).projectOnVector(e),this.sub(fd)}reflect(e){return this.sub(fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fd=new D,Am=new Ct,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],S=s[4],y=s[7],E=s[2],M=s[5],v=s[8];return r[0]=o*_+a*x+c*E,r[3]=o*g+a*S+c*M,r[6]=o*p+a*y+c*v,r[1]=l*_+u*x+h*E,r[4]=l*g+u*S+h*M,r[7]=l*p+u*y+h*v,r[2]=d*_+f*x+m*E,r[5]=d*g+f*S+m*M,r[8]=d*p+f*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(e,t)),this}rotate(e){return Fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return Fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pd=new pt,Rm=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cm=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B1(){let i={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Ko(s.r),s.g=Ko(s.g),s.b=Ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ir?hl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[oi]:{primaries:e,whitePoint:n,transfer:hl,toXYZ:Rm,fromXYZ:Cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Rm,fromXYZ:Cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}var St=B1();function Ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ko(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lo,du=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lo===void 0&&(Lo=ea("canvas")),Lo.width=e.width,Lo.height=e.height;let s=Lo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ys(t[n]/255)*255):t[n]=Ys(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z1=0,na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(md(s[o].image)):r.push(md(s[o]))}else r=md(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?du.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var k1=0,gd=new D,Rn=class i extends gs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Di,s=Di,r=An,o=bs,a=ki,c=pi,l=i.DEFAULT_ANISOTROPY,u=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=ns(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gd).x}get height(){return this.source.getSize(gd).y}get depth(){return this.source.getSize(gd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=xf;Rn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(f+1)/2,E=(p+1)/2,M=(u+d)/4,v=(h+_)/4,b=(m+g)/4;return S>y&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=v/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fu=class extends gs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends fu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fl=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pu=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/No.setFromMatrixColumn(e,0).length(),r=1/No.setFromMatrixColumn(e,1).length(),o=1/No.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,_=l*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*h,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,V1)}lookAt(e,t,n){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),fr.crossVectors(n,_i),fr.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),fr.crossVectors(n,_i)),fr.normalize(),Sc.crossVectors(_i,fr),s[0]=fr.x,s[4]=Sc.x,s[8]=_i.x,s[1]=fr.y,s[5]=Sc.y,s[9]=_i.y,s[2]=fr.z,s[6]=Sc.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],S=n[7],y=n[11],E=n[15],M=s[0],v=s[4],b=s[8],C=s[12],w=s[1],N=s[5],z=s[9],U=s[13],k=s[2],G=s[6],Z=s[10],q=s[14],ne=s[3],J=s[7],he=s[11],ie=s[15];return r[0]=o*M+a*w+c*k+l*ne,r[4]=o*v+a*N+c*G+l*J,r[8]=o*b+a*z+c*Z+l*he,r[12]=o*C+a*U+c*q+l*ie,r[1]=u*M+h*w+d*k+f*ne,r[5]=u*v+h*N+d*G+f*J,r[9]=u*b+h*z+d*Z+f*he,r[13]=u*C+h*U+d*q+f*ie,r[2]=m*M+_*w+g*k+p*ne,r[6]=m*v+_*N+g*G+p*J,r[10]=m*b+_*z+g*Z+p*he,r[14]=m*C+_*U+g*q+p*ie,r[3]=x*M+S*w+y*k+E*ne,r[7]=x*v+S*N+y*G+E*J,r[11]=x*b+S*z+y*Z+E*he,r[15]=x*C+S*U+y*q+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15],x=c*f-l*d,S=a*f-l*h,y=a*d-c*h,E=o*f-l*u,M=o*d-c*u,v=o*h-a*u;return t*(_*x-g*S+p*y)-n*(m*x-g*E+p*M)+s*(m*S-_*E+p*v)-r*(m*y-_*M+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=t*a-n*o,S=t*c-s*o,y=t*l-r*o,E=n*c-s*a,M=n*l-r*a,v=s*l-r*c,b=u*_-h*m,C=u*g-d*m,w=u*p-f*m,N=h*g-d*_,z=h*p-f*_,U=d*p-f*g,k=x*U-S*z+y*N+E*w-M*C+v*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(a*U-c*z+l*N)*G,e[1]=(s*z-n*U-r*N)*G,e[2]=(_*v-g*M+p*E)*G,e[3]=(d*M-h*v-f*E)*G,e[4]=(c*w-o*U-l*C)*G,e[5]=(t*U-s*w+r*C)*G,e[6]=(g*y-m*v-p*S)*G,e[7]=(u*v-d*y+f*S)*G,e[8]=(o*z-a*w+l*b)*G,e[9]=(n*w-t*z-r*b)*G,e[10]=(m*M-_*y+p*x)*G,e[11]=(h*y-u*M-f*x)*G,e[12]=(a*C-o*N-c*b)*G,e[13]=(t*N-n*C+s*b)*G,e[14]=(_*S-m*E-g*x)*G,e[15]=(u*E-h*S+d*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,_=o*u,g=o*h,p=a*h,x=c*l,S=c*u,y=c*h,E=n.x,M=n.y,v=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+y)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(f-y)*M,s[5]=(1-(d+p))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(m+S)*v,s[9]=(g-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=No.set(s[0],s[1],s[2]).length(),a=No.set(s[4],s[5],s[6]).length(),c=No.set(s[8],s[9],s[10]).length();r<0&&(o=-o),$i.copy(this);let l=1/o,u=1/a,h=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=h,$i.elements[9]*=h,$i.elements[10]*=h,t.setFromRotationMatrix($i),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Ui,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===Ui)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ui,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===Ui)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Qo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},No=new D,$i=new mt,H1=new D(0,0,0),V1=new D(1,1,1),fr=new D,Sc=new D,_i=new D,Im=new mt,Pm=new Ct,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Im,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var pl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G1=0,Lm=new D,Do=new Ct,Hs=new mt,Mc=new D,Ya=new D,W1=new D,X1=new Ct,Nm=new D(1,0,0),Dm=new D(0,1,0),Um=new D(0,0,1),Fm={type:"added"},q1={type:"removed"},Uo={type:"childadded",child:null},xd={type:"childremoved",child:null},_d=!0,vd=!0,Nt=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Un,n=new Ct,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new pt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=_d,this.matrixWorldAutoUpdate=vd,this.matrixWorldNeedsUpdate=!1,this.layers=new pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.multiply(Do),this}rotateOnWorldAxis(e,t){return Do.setFromAxisAngle(e,t),this.quaternion.premultiply(Do),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Dm,e)}rotateZ(e){return this.rotateOnAxis(Um,e)}translateOnAxis(e,t){return Lm.copy(e).applyQuaternion(this.quaternion),this.position.add(Lm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Dm,e)}translateZ(e){return this.translateOnAxis(Um,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mc.copy(e):Mc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(Ya,Mc,this.up):Hs.lookAt(Mc,Ya,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(Hs),this.quaternion.premultiply(Do.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fm),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q1),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fm),Uo.child=e,this.dispatchEvent(Uo),Uo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,W1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,X1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_d=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vd=e}};Nt.DEFAULT_UP=new D(0,1,0);var it=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y1={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},og={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function yd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=If(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yd(o,r,e+1/3),this.g=yd(o,r,e),this.b=yd(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let n=og[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}copyLinearToSRGB(e){return this.r=Ko(e.r),this.g=Ko(e.g),this.b=Ko(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return St.workingToColorSpace(Xn.copy(this),e),Math.round(_t(Xn.r*255,0,255))*65536+Math.round(_t(Xn.g*255,0,255))*256+Math.round(_t(Xn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=dn){St.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ki),this.setHSL(Ki.h+e,Ki.s+t,Ki.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ki),e.getHSL(Vr),Ki.s===0&&(Ki.h=Vr.h),Vr.s===0&&(Vr.h=Ki.h);let n=ll(Ki.h,Vr.h,t),s=ll(Ki.s,Vr.s,t),r=ll(Ki.l,Vr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Be;Be.NAMES=og;var Kr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xs=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ji=new D,Vs=new D,Sd=new D,Gs=new D,Fo=new D,Oo=new D,Om=new D,Md=new D,bd=new D,Ed=new D,Td=new At,wd=new At,Ad=new At,sa=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ji.subVectors(e,t),s.cross(Ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ji.subVectors(s,t),Vs.subVectors(n,t),Sd.subVectors(e,t);let o=Ji.dot(Ji),a=Ji.dot(Vs),c=Ji.dot(Sd),l=Vs.dot(Vs),u=Vs.dot(Sd),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gs)===null?!1:Gs.x>=0&&Gs.y>=0&&Gs.x+Gs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Gs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gs.x),c.addScaledVector(o,Gs.y),c.addScaledVector(a,Gs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Td.setScalar(0),wd.setScalar(0),Ad.setScalar(0),Td.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,n),Ad.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Td,r.x),o.addScaledVector(wd,r.y),o.addScaledVector(Ad,r.z),o}static isFrontFacing(e,t,n,s){return Ji.subVectors(n,t),Vs.subVectors(e,t),Ji.cross(Vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ji.subVectors(this.c,this.b),Vs.subVectors(this.a,this.b),Ji.cross(Vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Fo.subVectors(s,n),Oo.subVectors(r,n),Md.subVectors(e,n);let c=Fo.dot(Md),l=Oo.dot(Md);if(c<=0&&l<=0)return t.copy(n);bd.subVectors(e,s);let u=Fo.dot(bd),h=Oo.dot(bd);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Fo,o);Ed.subVectors(e,r);let f=Fo.dot(Ed),m=Oo.dot(Ed);if(m>=0&&f<=m)return t.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Oo,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Om.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(Om,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Fo,o).addScaledVector(Oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Za),Ec.subVectors(this.max,Za),Bo.subVectors(e.a,Za),zo.subVectors(e.b,Za),ko.subVectors(e.c,Za),!Rd(Z1,Bo,zo,ko,Ec)))return!1;pr.subVectors(zo,Bo),mr.subVectors(ko,zo),Gr.subVectors(Bo,ko);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Gr.z,Gr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Gr.z,0,-Gr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Gr.y,Gr.x,0];return Rd(t,Bo,zo,ko,Ec)?(Tc.crossVectors(pr,mr),t=[Tc.x,Tc.y,Tc.z],Rd(t,Bo,zo,ko,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ws=[new D,new D,new D,new D,new D,new D,new D,new D],ji=new D,bc=new Si,Bo=new D,zo=new D,ko=new D,pr=new D,mr=new D,Gr=new D,Za=new D,Ec=new D,Tc=new D,Wr=new D,Z1=[1,0,0,0,1,0,0,0,1];function Rd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wr.fromArray(i,r);let a=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),c=e.dot(Wr),l=t.dot(Wr),u=n.dot(Wr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var xn=new D,wc=new xe,$1=0,wt=class extends gs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.array)}};var ra=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},K1=new Si,$a=new D,Cd=new D,di=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(Cd)),this.expandByPoint($a.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},J1=0,Ni=new mt,Id=new Nt,Ho=new D,vi=new Si,Ka=new Si,ds=new D,Ac=new D,Rc=new D,ut=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y1(e)?oa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ni.makeRotationFromQuaternion(e),this.applyMatrix4(Ni),this}rotateX(e){return Ni.makeRotationX(e),this.applyMatrix4(Ni),this}rotateY(e){return Ni.makeRotationY(e),this.applyMatrix4(Ni),this}rotateZ(e){return Ni.makeRotationZ(e),this.applyMatrix4(Ni),this}translate(e,t,n){return Ni.makeTranslation(e,t,n),this.applyMatrix4(Ni),this}scale(e,t,n){return Ni.makeScale(e,t,n),this.applyMatrix4(Ni),this}lookAt(e){return Id.lookAt(e),Id.updateMatrix(),this.applyMatrix4(Id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ac.addVectors(this.boundingBox.min,vi.min),Rc.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ac),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ka.setFromBufferAttribute(a),this.morphTargetsRelative?(Ac.addVectors(vi.min,Ka.min),Rc.addVectors(vi.max,Ka.max),vi.expandByPoint(Ac),vi.expandByPoint(Rc)):(vi.expandByPoint(Ka.min),vi.expandByPoint(Ka.max))}vi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ds.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ds));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)ds.fromBufferAttribute(a,l),c&&(Ho.fromBufferAttribute(e,l),ds.add(Ho)),s=Math.max(s,n.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;let u=new D,h=new D,d=new D,f=new xe,m=new xe,_=new xe,g=new D,p=new D;function x(C,w,N){l[C]=l[w]=l[N]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,N),h.sub(u),d.sub(u),m.sub(f),_.sub(f);let z=1/(m.x*_.y-_.x*m.y);isFinite(z)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(z),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(z),a[C].add(g),a[w].add(g),a[N].add(g),c[C].add(p),c[w].add(p),c[N].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,w=S.length;C<w;++C){let N=S[C],z=N.start,U=N.count;for(let k=z,G=Math.min(e.count,z+U);k<G;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new D,E=new D,M=new D,v=new D;function b(C){M.fromBufferAttribute(s,C),v.copy(M);let w=a[C];y.copy(w),y.sub(M.multiplyScalar(M.dot(w))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),E.crossVectors(v,w);let z=E.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,z)}for(let C=0,w=n.count;C<w;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ds.fromBufferAttribute(e,t),ds.normalize(),e.setXYZ(t,ds.x,ds.y,ds.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new wt(d,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rf,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ri=new D,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lf(e,this.data.array)}},Pd=new D,j1=new D,Q1=new pt,Qi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pd.subVectors(n,t).cross(j1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Q1.getNormalMatrix(e),s=this.coplanarPoint(Pd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},e_=0,ai=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=_a,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lf,this.blendDst=cf,this.blendEquation=uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=su,this.stencilZFail=su,this.stencilZPass=su,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},aa=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vo,Ja=new D,Go=new D,Wo=new D,Xo=new xe,ja=new xe,ag=new mt,Cc=new D,Qa=new D,Ic=new D,zm=new xe,Ld=new xe,km=new xe,ml=class extends Nt{constructor(e=new aa){if(super(),this.isSprite=!0,this.type="Sprite",Vo===void 0){Vo=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jr(t,5);Vo.setIndex([0,1,2,0,2,3]),Vo.setAttribute("position",new _r(n,3,0,!1)),Vo.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=Vo,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Go.setFromMatrixScale(this.matrixWorld),ag.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Go.multiplyScalar(-Wo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Pc(Cc.set(-.5,-.5,0),Wo,o,Go,s,r),Pc(Qa.set(.5,-.5,0),Wo,o,Go,s,r),Pc(Ic.set(.5,.5,0),Wo,o,Go,s,r),zm.set(0,0),Ld.set(1,0),km.set(1,1);let a=e.ray.intersectTriangle(Cc,Qa,Ic,!1,Ja);if(a===null&&(Pc(Qa.set(-.5,.5,0),Wo,o,Go,s,r),Ld.set(0,1),a=e.ray.intersectTriangle(Cc,Ic,Qa,!1,Ja),a===null))return;let c=e.ray.origin.distanceTo(Ja);c<e.near||c>e.far||t.push({distance:c,point:Ja.clone(),uv:sa.getInterpolation(Ja,Cc,Qa,Ic,zm,Ld,km,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Pc(i,e,t,n,s,r){Xo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ja.x=r*Xo.x-s*Xo.y,ja.y=s*Xo.x+r*Xo.y):ja.copy(Xo),i.copy(e),i.x+=ja.x,i.y+=ja.y,i.applyMatrix4(ag)}var Lc=new D,Hm=new D,gl=class extends Nt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Lc.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Lc);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Lc.setFromMatrixPosition(e.matrixWorld),Hm.setFromMatrixPosition(this.matrixWorld);let n=Lc.distanceTo(Hm)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let o=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(o-=o*t[s].hysteresis),n>=o)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let o=t[s].distance,a=o*(1-Math.min(t[s].hysteresis,1));n>a&&(t[s].object.visible=!0,this._transitionProgress=(n-a)/(o-a),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Xs=new D,Nd=new D,Nc=new D,Dc=new D,jr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xs.copy(this.origin).addScaledVector(this.direction,t),Xs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nd.copy(e).add(t).multiplyScalar(.5),Nc.copy(t).sub(e).normalize(),Dc.copy(this.origin).sub(Nd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Nc),a=Dc.dot(this.direction),c=-Dc.dot(Nc),l=Dc.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nd).addScaledVector(Nc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Xs.subVectors(e.center,this.origin);let n=Xs.dot(this.direction),s=Xs.dot(Xs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,p=n.x-o.x,x=n.y-o.y,S=n.z-o.z,y=Math.abs(c),E=Math.abs(l),M=Math.abs(u),v,b,C,w,N,z,U,k,G,Z,q,ne;if(y>=E&&y>=M?(C=c,z=h,G=m,ne=p,c>=0?(v=l,b=u,w=d,N=f,U=_,k=g,Z=x,q=S):(v=u,b=l,w=f,N=d,U=g,k=_,Z=S,q=x)):E>=M?(C=l,z=d,G=_,ne=x,l>=0?(v=u,b=c,w=f,N=h,U=g,k=m,Z=S,q=p):(v=c,b=u,w=h,N=f,U=m,k=g,Z=p,q=S)):(C=u,z=f,G=g,ne=S,u>=0?(v=c,b=l,w=h,N=d,U=m,k=_,Z=p,q=x):(v=l,b=c,w=d,N=h,U=_,k=m,Z=x,q=p)),C===0)return null;let J=v/C,he=b/C,ie=1/C,_e=w-J*z,et=N-he*z,ee=U-J*G,Re=k-he*G,De=Z-J*ne,Ge=q-he*ne,Ae=De*Re-Ge*ee,Xe=_e*Ge-et*De,st=ee*et-Re*_e;if(s){if(Ae<0||Xe<0||st<0)return null}else if((Ae<0||Xe<0||st<0)&&(Ae>0||Xe>0||st>0))return null;let ze=Ae+Xe+st;if(ze===0)return null;let tt=ie*(Ae*z+Xe*G+st*ne);return(ze>0?tt<0:tt>0)?null:this.at(tt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=uf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vm=new mt,Xr=new jr,Uc=new di,Gm=new D,Fc=new D,Oc=new D,Bc=new D,Wm=new D,Xm=new D,qm=new D,zc=new xe,kc=new xe,Hc=new xe,Dd=new At,Vc=new At,Ym=new D,Gc=new D,zt=class extends Nt{constructor(e=new ut,t=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){Vc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(Dd.fromBufferAttribute(o[l],t),a?Vc.addScaledVector(Dd,h):Vc.addScaledVector(Dd.sub(n),h))}n.add(Vc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(Uc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Uc,Gm)===null||Xr.origin.distanceToSquared(Gm)>(e.far-e.near)**2))&&(Vm.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(Vm),!(n.boundingBox!==null&&Xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=S;y<E;y+=3){let M=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);s=Wc(this,p,e,n,l,u,h,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Wc(this,o,e,n,l,u,h,x,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=x,E=S;y<E;y+=3){let M=y,v=y+1,b=y+2;s=Wc(this,p,e,n,l,u,h,M,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let x=g,S=g+1,y=g+2;s=Wc(this,o,e,n,l,u,h,x,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function t_(i,e,t,n,s,r,o,a){let c;if(e.side===fn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Ss,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gc);return l<t.near||l>t.far?null:{distance:l,point:Gc.clone(),object:i}}function Wc(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,Fc),i.getVertexAttribute("position",c,Oc),i.getVertexAttribute("position",l,Bc);let u=t_(i,e,t,n,Fc,Oc,Bc,Ym);if(u){let h=new D;sa.getBarycoord(Ym,Fc,Oc,Bc,h),s&&(i.getVertexAttribute("uv",a,zc),i.getVertexAttribute("uv",c,kc),i.getVertexAttribute("uv",l,Hc),u.uv=new xe().addScaledVector(zc,h.x).addScaledVector(kc,h.y).addScaledVector(Hc,h.z)),r&&(i.getVertexAttribute("uv1",a,zc),i.getVertexAttribute("uv1",c,kc),i.getVertexAttribute("uv1",l,Hc),u.uv1=new xe().addScaledVector(zc,h.x).addScaledVector(kc,h.y).addScaledVector(Hc,h.z)),o&&(i.getVertexAttribute("normal",a,Wm),i.getVertexAttribute("normal",c,Xm),i.getVertexAttribute("normal",l,qm),u.normal=new D().addScaledVector(Wm,h.x).addScaledVector(Xm,h.y).addScaledVector(qm,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new D,materialIndex:0};sa.getNormal(Fc,Oc,Bc,d.normal),u.face=d,u.barycoord=h}return u}var el=new At,Zm=new At,$m=new At,Km=new At,tl=new At,Xc=new D,Ud=new di,Jm=new mt,Fd=new jr,xl=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gd,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingBox.expandByPoint(Xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xc),this.boundingSphere.expandByPoint(Xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ud.copy(this.boundingSphere),Ud.applyMatrix4(s),e.ray.intersectsSphere(Ud)!==!1&&(Jm.copy(s).invert(),Fd.copy(e.ray).applyMatrix4(Jm),!(this.boundingBox!==null&&Fd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(tl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,tl),n.x=tl.x,n.y=tl.y,n.z=tl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Zm.fromBufferAttribute(s.attributes.skinIndex,e),$m.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(el.copy(t),t.set(0,0,0,0)):(el.set(t.x,t.y,t.z,1),t.set(0,0,0)),el.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=$m.getComponent(r);if(o!==0){let a=Zm.getComponent(r);Km.copy(el).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Km,o)}}return t.isVector4&&(t.w=el.w),t.applyMatrix4(this.bindMatrixInverse)}},la=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ca=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=jt,u=jt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},jm=new mt,n_=new mt,_l=class i{constructor(e=[],t=[]){this.uuid=ns(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:n_;jm.multiplyMatrices(a,t[r]),jm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ca(t,e,e,ki,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Qe("Skeleton: No bone found with UUID:",r),o=new la),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Zs=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qo=new mt,Qm=new mt,qc=[],e0=new Si,i_=new mt,nl=new zt,il=new di,Mi=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qo),e0.copy(e.boundingBox).applyMatrix4(qo),this.boundingBox.union(e0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qo),il.copy(e.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),Qm.multiplyMatrices(n,qo),nl.matrixWorld=Qm,nl.raycast(e,qc);for(let o=0,a=qc.length;o<a;o++){let c=qc[o];c.instanceId=r,c.object=this,t.push(c)}qc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,Ou,Kn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qr=new di,s_=new xe(.5,.5),Yc=new D,vr=class{constructor(e=new Qi,t=new Qi,n=new Qi,s=new Qi,r=new Qi,o=new Qi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,f-u,p-m,E-x).normalize(),s[1].setComponents(l+o,f+u,p+m,E+x).normalize(),s[2].setComponents(l+a,f+h,p+_,E+S).normalize(),s[3].setComponents(l-a,f-h,p-_,E-S).normalize(),n)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,p-g,E-y).normalize();else if(s[4].setComponents(l-c,f-d,p-g,E-y).normalize(),t===Ui)s[5].setComponents(l+c,f+d,p+g,E+y).normalize();else if(t===Qo)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=s_.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yc.x=s.normal.x>0?e.max.x:e.min.x,Yc.y=s.normal.y>0?e.max.y:e.min.y,Yc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},t0=new mt,mu=class i{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];t0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vr),n[s].setFromProjectionMatrix(t0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ua=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gu=new D,xu=new D,n0=new mt,sl=new jr,Zc=new di,Od=new D,i0=new D,Qr=class extends Nt{constructor(e=new ut,t=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)gu.fromBufferAttribute(t,s-1),xu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=gu.distanceTo(xu);e.setAttribute("lineDistance",new Ye(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zc.copy(n.boundingSphere),Zc.applyMatrix4(s),Zc.radius+=r,e.ray.intersectsSphere(Zc)===!1)return;n0.copy(s).invert(),sl.copy(e.ray).applyMatrix4(n0);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=u.getX(_),x=u.getX(_+1),S=$c(this,e,sl,c,p,x,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),p=$c(this,e,sl,c,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let p=$c(this,e,sl,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=$c(this,e,sl,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $c(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(gu.fromBufferAttribute(a,s),xu.fromBufferAttribute(a,r),t.distanceSqToSegment(gu,xu,Od,i0)>n)return;Od.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Od);if(!(l<e.near||l>e.far))return{distance:l,point:i0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var s0=new D,r0=new D,vl=class extends Qr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)s0.fromBufferAttribute(t,s),r0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+s0.distanceTo(r0);e.setAttribute("lineDistance",new Ye(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},yl=class extends Qr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bi=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},o0=new mt,Zd=new jr,Kc=new di,Jc=new D,es=class extends Nt{constructor(e=new ut,t=new Bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(s),Kc.radius+=r,e.ray.intersectsSphere(Kc)===!1)return;o0.copy(s).invert(),Zd.copy(e.ray).applyMatrix4(o0);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=l.getX(m);Jc.fromBufferAttribute(h,g),a0(Jc,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Jc.fromBufferAttribute(h,m),a0(Jc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function a0(i,e,t,n,s,r,o){let a=Zd.distanceSqToPoint(i);if(a<t){let c=new D;Zd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sl=class extends Rn{constructor(e=[],t=nr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$s=class extends Rn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends Rn{constructor(e,t,n=ts,s,r,o,a=jt,c=jt,l,u=ms,h=1){if(u!==ms&&u!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ml=class extends Ks{constructor(e,t=ts,n=nr,s,r,o=jt,a=jt,c,l=ms){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bl=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ot=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function m(_,g,p,x,S,y,E,M,v,b,C){let w=y/v,N=E/b,z=y/2,U=E/2,k=M/2,G=v+1,Z=b+1,q=0,ne=0,J=new D;for(let he=0;he<Z;he++){let ie=he*N-U;for(let _e=0;_e<G;_e++){let et=_e*w-z;J[_]=et*x,J[g]=ie*S,J[p]=k,l.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[p]=M>0?1:-1,u.push(J.x,J.y,J.z),h.push(_e/v),h.push(1-he/b),q+=1}}for(let he=0;he<b;he++)for(let ie=0;ie<v;ie++){let _e=d+ie+G*he,et=d+ie+G*(he+1),ee=d+(ie+1)+G*(he+1),Re=d+(ie+1)+G*he;c.push(_e,et,Re),c.push(et,ee,Re),ne+=6}a.addGroup(f,ne,C),f+=ne,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var li=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new D,u=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wt=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,_=[],g=n/2,p=0;x(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function x(){let y=new D,E=new D,M=0,v=(t-e)/n;for(let b=0;b<=r;b++){let C=[],w=b/r,N=w*(t-e)+e;for(let z=0;z<=s;z++){let U=z/s,k=U*c+a,G=Math.sin(k),Z=Math.cos(k);E.x=N*G,E.y=-w*n+g,E.z=N*Z,h.push(E.x,E.y,E.z),y.set(G,v,Z).normalize(),d.push(y.x,y.y,y.z),f.push(U,1-w),C.push(m++)}_.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let w=_[C][b],N=_[C+1][b],z=_[C+1][b+1],U=_[C][b+1];(e>0||C!==0)&&(u.push(w,N,U),M+=3),(t>0||C!==r-1)&&(u.push(N,z,U),M+=3)}l.addGroup(p,M,0),p+=M}function S(y){let E=m,M=new xe,v=new D,b=0,C=y===!0?e:t,w=y===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),m++;let N=m;for(let z=0;z<=s;z++){let k=z/s*c+a,G=Math.cos(k),Z=Math.sin(k);v.x=C*Z,v.y=g*w,v.z=C*G,h.push(v.x,v.y,v.z),d.push(0,w,0),M.x=G*.5+.5,M.y=Z*.5*w+.5,f.push(M.x,M.y),m++}for(let z=0;z<s;z++){let U=E+z,k=N+z;y===!0?u.push(k,k+1,U):u.push(k+1,k,U),b+=3}l.addGroup(p,b,y===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_s=class i extends Wt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new mt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(_t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ha=class extends bi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_u=class extends ha{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var l0=new D,c0=new D,Bd=new Nf,zd=new Nf,kd=new Nf,qn=class extends bi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(c0.subVectors(s[0],s[1]).add(s[0]),l=c0);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(l0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=l0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Bd.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,_,g),zd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,_,g),kd.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(Bd.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),zd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),kd.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Bd.calc(c),zd.calc(c),kd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function r_(i,e){let t=1-i;return t*t*e}function o_(i,e){return 2*(1-i)*i*e}function a_(i,e){return i*i*e}function cl(i,e,t,n){return r_(i,e)+o_(i,t)+a_(i,n)}function l_(i,e){let t=1-i;return t*t*t*e}function c_(i,e){let t=1-i;return 3*t*t*i*e}function u_(i,e){return 3*(1-i)*i*i*e}function h_(i,e){return i*i*i*e}function ul(i,e,t,n,s){return l_(i,e)+c_(i,t)+u_(i,n)+h_(i,s)}var El=class extends bi{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ul(e,s.x,r.x,o.x,a.x),ul(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends bi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ul(e,s.x,r.x,o.x,a.x),ul(e,s.y,r.y,o.y,a.y),ul(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends bi{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yu=class extends bi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends bi{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cl(e,s.x,r.x,o.x),cl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends bi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(cl(e,s.x,r.x,o.x),cl(e,s.y,r.y,o.y),cl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(u0(a,c.x,l.x,u.x,h.x),u0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:_u,CatmullRomCurve3:qn,CubicBezierCurve:El,CubicBezierCurve3:vu,EllipseCurve:ha,LineCurve:Tl,LineCurve3:yu,QuadraticBezierCurve:wl,QuadraticBezierCurve3:Al,SplineCurve:Rl}),Mu=class extends bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},eo=class extends Mu{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tl(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wl(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new El(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Rl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ha(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_n=class extends eo{constructor(e){super(e),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new eo().fromJSON(s))}return this}};function d_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=x_(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Cl(r,o,t,a,c,l,0),o}function lg(i,e,t,n,s){let r;if(s===R_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=h0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=h0(o/n|0,i[o],i[o+1],r);return r&&da(r,r.next)&&(Pl(r),r=r.next),r}function to(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(da(t,t.next)||an(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&M_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?p_(i,n,s,r):f_(i)){e.push(c.i,i.i,l.i),Pl(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=m_(to(i),e),Cl(i,e,t,n,s,r,2)):o===2&&g_(i,e,t,n,s,r):Cl(to(i),e,t,n,s,r,1);break}}}function f_(i){let e=i.prev,t=i,n=i.next;if(an(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&rl(s,a,r,c,o,l,m.x,m.y)&&an(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function p_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(an(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),_=Math.max(a,c,l),g=Math.max(u,h,d),p=$d(f,m,e,t,n),x=$d(_,g,e,t,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&rl(a,u,c,h,l,d,S.x,S.y)&&an(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&rl(a,u,c,h,l,d,y.x,y.y)&&an(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&rl(a,u,c,h,l,d,S.x,S.y)&&an(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&rl(a,u,c,h,l,d,y.x,y.y)&&an(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function m_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!da(n,s)&&ug(n,t,t.next,s)&&Il(n,s)&&Il(s,n)&&(e.push(n.i,t.i,s.i),Pl(t),Pl(t.next),t=i=s),t=t.next}while(t!==i);return to(t)}function g_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T_(o,a)){let c=hg(o,a);o=to(o,o.next),c=to(c,c.next),Cl(o,e,t,n,s,r,0),Cl(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function x_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=lg(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(E_(l))}s.sort(__);for(let r=0;r<s.length;r++)t=v_(s[r],t);return t}function __(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function v_(i,e){let t=y_(i,e);if(!t)return e;let n=hg(t,i);return to(n,n.next),to(t,t.next)}function y_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(da(i,t))return t;do{if(da(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Il(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&S_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function S_(i,e){return an(i.prev,i,e.prev)<0&&an(e.next,i,i.next)<0}function M_(i,e,t,n){let s=i;do s.z===0&&(s.z=$d(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b_(s)}function b_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function $d(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function E_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function rl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cg(i,e,t,n,s,r,o,a)}function T_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!w_(i,e)&&(Il(i,e)&&Il(e,i)&&A_(i,e)&&(an(i.prev,i,e.prev)||an(i,e.prev,e))||da(i,e)&&an(i.prev,i,i.next)>0&&an(e.prev,e,e.next)>0)}function an(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function da(i,e){return i.x===e.x&&i.y===e.y}function ug(i,e,t,n){let s=Qc(an(i,e,t)),r=Qc(an(i,e,n)),o=Qc(an(t,n,i)),a=Qc(an(t,n,e));return!!(s!==r&&o!==a||s===0&&jc(i,t,e)||r===0&&jc(i,n,e)||o===0&&jc(t,i,n)||a===0&&jc(t,e,n))}function jc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qc(i){return i>0?1:i<0?-1:0}function w_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ug(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Il(i,e){return an(i.prev,i,i.next)<0?an(i,e,i.next)>=0&&an(i,i.prev,e)>=0:an(i,e,i.prev)<0||an(i,i.next,e)<0}function A_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hg(i,e){let t=Kd(i.i,i.x,i.y),n=Kd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function h0(i,e,t,n){let s=Kd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function R_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jd=class{static triangulate(e,t,n=2){return d_(e,t,n)}},Oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];d0(e),f0(n,e);let o=e.length;t.forEach(d0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,f0(n,t[c]);let a=Jd.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function d0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function f0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Yn=class i extends ut{constructor(e=new _n([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:C_,S,y=!1,E,M,v,b;if(p){S=p.getSpacedPoints(u),y=!0,d=!1;let ve=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(u,ve),M=new D,v=new D,b=new D}d||(g=0,f=0,m=0,_=0);let C=a.extractPoints(l),w=C.shape,N=C.holes;!Oi.isClockWise(w)&&(w=w.reverse());for(let ve=0,R=N.length;ve<R;ve++){let B=N[ve];Oi.isClockWise(B)&&(N[ve]=B.reverse())}function U(ve){let B=10000000000000001e-36,V=ve[0];for(let H=1;H<=ve.length;H++){let Y=H%ve.length,te=ve[Y],le=te.x-V.x,fe=te.y-V.y,pe=le*le+fe*fe,L=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(V.x),Math.abs(V.y)),ce=B*L*L;if(pe<=ce){ve.splice(Y,1),H--;continue}V=te}}U(w),N.forEach(U);let k=N.length,G=w;for(let ve=0;ve<k;ve++){let R=N[ve];w=w.concat(R)}function Z(ve,R,B){return R||at("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(R,B)}let q=w.length;function ne(ve,R,B){let V,H,Y,te=ve.x-R.x,le=ve.y-R.y,fe=B.x-ve.x,pe=B.y-ve.y,L=te*te+le*le,ce=te*pe-le*fe;if(Math.abs(ce)>Number.EPSILON){let ue=Math.sqrt(L),ge=Math.sqrt(fe*fe+pe*pe),$=R.x-le/ue,ye=R.y+te/ue,ae=B.x-pe/ge,be=B.y+fe/ge,I=((ae-$)*pe-(be-ye)*fe)/(te*pe-le*fe);V=$+te*I-ve.x,H=ye+le*I-ve.y;let T=V*V+H*H;if(T<=2)return new xe(V,H);Y=Math.sqrt(T/2)}else{let ue=!1;te>Number.EPSILON?fe>Number.EPSILON&&(ue=!0):te<-Number.EPSILON?fe<-Number.EPSILON&&(ue=!0):Math.sign(le)===Math.sign(pe)&&(ue=!0),ue?(V=-le,H=te,Y=Math.sqrt(L)):(V=te,H=le,Y=Math.sqrt(L/2))}return new xe(V/Y,H/Y)}let J=[];for(let ve=0,R=G.length,B=R-1,V=ve+1;ve<R;ve++,B++,V++)B===R&&(B=0),V===R&&(V=0),J[ve]=ne(G[ve],G[B],G[V]);let he=[],ie,_e=J.concat();for(let ve=0,R=k;ve<R;ve++){let B=N[ve];ie=[];for(let V=0,H=B.length,Y=H-1,te=V+1;V<H;V++,Y++,te++)Y===H&&(Y=0),te===H&&(te=0),ie[V]=ne(B[V],B[Y],B[te]);he.push(ie),_e=_e.concat(ie)}let et;if(g===0)et=Oi.triangulateShape(G,N);else{let ve=[],R=[];for(let B=0;B<g;B++){let V=B/g,H=f*Math.cos(V*Math.PI/2),Y=m*Math.sin(V*Math.PI/2)+_;for(let te=0,le=G.length;te<le;te++){let fe=Z(G[te],J[te],Y);Xe(fe.x,fe.y,-H),V===0&&ve.push(fe)}for(let te=0,le=k;te<le;te++){let fe=N[te];ie=he[te];let pe=[];for(let L=0,ce=fe.length;L<ce;L++){let ue=Z(fe[L],ie[L],Y);Xe(ue.x,ue.y,-H),V===0&&pe.push(ue)}V===0&&R.push(pe)}}et=Oi.triangulateShape(ve,R)}let ee=et.length,Re=m+_;for(let ve=0;ve<q;ve++){let R=d?Z(w[ve],_e[ve],Re):w[ve];y?(v.copy(E.normals[0]).multiplyScalar(R.x),M.copy(E.binormals[0]).multiplyScalar(R.y),b.copy(S[0]).add(v).add(M),Xe(b.x,b.y,b.z)):Xe(R.x,R.y,0)}for(let ve=1;ve<=u;ve++)for(let R=0;R<q;R++){let B=d?Z(w[R],_e[R],Re):w[R];y?(v.copy(E.normals[ve]).multiplyScalar(B.x),M.copy(E.binormals[ve]).multiplyScalar(B.y),b.copy(S[ve]).add(v).add(M),Xe(b.x,b.y,b.z)):Xe(B.x,B.y,h/u*ve)}for(let ve=g-1;ve>=0;ve--){let R=ve/g,B=f*Math.cos(R*Math.PI/2),V=m*Math.sin(R*Math.PI/2)+_;for(let H=0,Y=G.length;H<Y;H++){let te=Z(G[H],J[H],V);Xe(te.x,te.y,h+B)}for(let H=0,Y=N.length;H<Y;H++){let te=N[H];ie=he[H];for(let le=0,fe=te.length;le<fe;le++){let pe=Z(te[le],ie[le],V);y?Xe(pe.x,pe.y+S[u-1].y,S[u-1].x+B):Xe(pe.x,pe.y,h+B)}}}De(),Ge();function De(){let ve=s.length/3;if(d){let R=0,B=q*R;for(let V=0;V<ee;V++){let H=et[V];st(H[2]+B,H[1]+B,H[0]+B)}R=u+g*2,B=q*R;for(let V=0;V<ee;V++){let H=et[V];st(H[0]+B,H[1]+B,H[2]+B)}}else{for(let R=0;R<ee;R++){let B=et[R];st(B[2],B[1],B[0])}for(let R=0;R<ee;R++){let B=et[R];st(B[0]+q*u,B[1]+q*u,B[2]+q*u)}}n.addGroup(ve,s.length/3-ve,0)}function Ge(){let ve=s.length/3,R=0;Ae(G,R),R+=G.length;for(let B=0,V=N.length;B<V;B++){let H=N[B];Ae(H,R),R+=H.length}n.addGroup(ve,s.length/3-ve,1)}function Ae(ve,R){let B=ve.length;for(;--B>=0;){let V=B,H=B-1;H<0&&(H=ve.length-1);for(let Y=0,te=u+g*2;Y<te;Y++){let le=q*Y,fe=q*(Y+1),pe=R+V+le,L=R+H+le,ce=R+H+fe,ue=R+V+fe;ze(pe,L,ce,ue)}}}function Xe(ve,R,B){c.push(ve),c.push(R),c.push(B)}function st(ve,R,B){tt(ve),tt(R),tt(B);let V=s.length/3,H=x.generateTopUV(n,s,V-3,V-2,V-1);lt(H[0]),lt(H[1]),lt(H[2])}function ze(ve,R,B,V){tt(ve),tt(R),tt(V),tt(R),tt(B),tt(V);let H=s.length/3,Y=x.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);lt(Y[0]),lt(Y[1]),lt(Y[3]),lt(Y[1]),lt(Y[2]),lt(Y[3])}function tt(ve){s.push(c[ve*3+0]),s.push(c[ve*3+1]),s.push(c[ve*3+2])}function lt(ve){r.push(ve.x),r.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Su[s.type]().fromJSON(s)),new i(n,e.options)}},C_={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new xe(r,o),new xe(a,c),new xe(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xe(o,1-c),new xe(l,1-h),new xe(d,1-m),new xe(_,1-p)]:[new xe(a,1-c),new xe(u,1-h),new xe(f,1-m),new xe(g,1-p)]}};function I_(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ll=class i extends ut{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=_t(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,d=new xe,f=new D,m=new D,_=new D,g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let x=0;x<=t;x++){let S=n+x*u*s,y=Math.sin(S),E=Math.cos(S);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),d.x=x/t,d.y=M/(e.length-1),a.push(d.x,d.y);let v=c[3*M+0]*y,b=c[3*M+1],C=c[3*M+0]*E;l.push(v,b,C)}}for(let x=0;x<t;x++)for(let S=0;S<e.length-1;S++){let y=S+x*e.length,E=y,M=y+e.length,v=y+e.length+1,b=y+1;r.push(E,M,b),r.push(v,b,M)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Xt=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let x=p*d-o;for(let S=0;S<l;S++){let y=S*h-r;m.push(y,-x,0),_.push(0,0,1),g.push(S/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let S=x+l*p,y=x+l*(p+1),E=x+1+l*(p+1),M=x+1+l*p;f.push(S,y,M),f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fa=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new D,m=new xe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let x=p+g,S=x,y=x+n+1,E=x+n+2,M=x+1;a.push(S,y,M),a.push(y,E,M)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class i extends ut{constructor(e=new _n([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Oi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Oi.isClockWise(x)===!0&&(m[g]=x.reverse())}let _=Oi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];f=f.concat(x)}for(let g=0,p=f.length;g<p;g++){let x=f[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){let x=_[g],S=x[0]+h,y=x[1]+h,E=x[2]+h;n.push(S,y,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return P_(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function P_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new D,d=new D,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],S=p/n,y=o+S*a,E=e*Math.cos(y),M=Math.sqrt(e*e-E*E),v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let C=b/t,w=s+C*r;h.x=-M*Math.cos(w),h.y=E,h.z=M*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(C+v,1-S),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let S=u[p][x+1],y=u[p][x],E=u[p+1][x],M=u[p+1][x+1];(p!==0||o>0)&&f.push(S,y,M),(p!==n-1||c<Math.PI)&&f.push(y,E,M)}this.setIndex(f),this.setAttribute("position",new Ye(m,3)),this.setAttribute("normal",new Ye(_,3)),this.setAttribute("uv",new Ye(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qt=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new D,f=new D,m=new D;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),u.push(m.x,m.y,m.z),h.push(p/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,y=(s+1)*_+g;c.push(p,x,y),c.push(x,S,y)}this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var zi=class i extends ut{constructor(e=new Al(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new xe,u=new D,h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function _(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),x(),p()}function g(S){u=e.getPointAt(S/t,u);let y=o.normals[S],E=o.binormals[S];for(let M=0;M<=s;M++){let v=M/s*Math.PI*2,b=Math.sin(v),C=-Math.cos(v);c.x=C*y.x+b*E.x,c.y=C*y.y+b*E.y,c.z=C*y.z+b*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let y=1;y<=s;y++){let E=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),v=(s+1)*S+y,b=(s+1)*(S-1)+y;m.push(E,M,b),m.push(M,v,b)}}function x(){for(let S=0;S<=t;S++)for(let y=0;y<=s;y++)l.x=S/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Su[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(p0(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(p0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jn(i){let e={};for(let t=0;t<i.length;t++){let n=fo(i[t]);for(let s in n)e[s]=n[s]}return e}function p0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Df(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var dg={clone:fo,merge:Jn},N_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N_,this.fragmentShader=D_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fo(e.uniforms),this.uniformsGroups=L_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bu=class extends Zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qt=class extends $n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Eu=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tu=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ol(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function U_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function m0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function F_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var vs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wu=class extends vs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xd,endingEnd:Xd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qd:r=e,a=2*t-n;break;case Yd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qd:o=e,c=2*n-t;break;case Yd:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+x*o[l+E]+S*o[c+E]+y*o[h+E];return r}},Au=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Ru=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cu=class extends vs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),_=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*_+o[c+g]*m;return r}let d=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[l+m],g=o[c+m],p=f*d+m*2,x=h[p],S=h[p+1],y=e*d+m*2,E=u[y],M=u[y+1],v=B_(n,t,x,E,s);r[m]=fg(v,_,S,M,g)}return r}};function fg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function O_(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function B_(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=fg(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=O_(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ol(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Yr:t=this.InterpolantFactoryMethodDiscrete;break;case Zr:t=this.InterpolantFactoryMethodLinear;break;case iu:t=this.InterpolantFactoryMethodSmooth;break;case Wd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return iu;case this.InterpolantFactoryMethodBezier:return Wd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ol(this.settings)&&(g0(this.settings.inTangents,e),g0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ol(this.settings)&&(x0(this.settings.inTangents,e),x0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){at("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){at("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&M1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){at("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===iu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function g0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function x0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Zr;var Js=class extends fi{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Yr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Dl.prototype.ValueTypeName="color";var js=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};js.prototype.ValueTypeName="number";var Iu=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qs=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var er=class extends fi{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="string";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=Yr;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};yr.prototype.ValueTypeName="vector";var Ul=class{constructor(e="",t=-1,n=[],s=Y0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ns(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(k_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(fi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=U_(c);c=m0(c,1,u),l=m0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new js(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function z_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return js;case"vector":case"vector2":case"vector3":case"vector4":return yr;case"color":return Dl;case"quaternion":return Qs;case"bool":case"boolean":return Js;case"string":return er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function k_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=z_(i.type);if(i.times===void 0){let n=[],s=[];F_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ol(i.settings)&&(t.settings={inTangents:xr(i.settings.inTangents,Float32Array),outTangents:xr(i.settings.outTangents,Float32Array)}),t}var ps={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pg=new pa,ys=class{constructor(e){this.manager=e!==void 0?e:pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs={},jd=class extends Error{constructor(e,t){super(e),this.response=t}},ma=class extends ys{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ps.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qs[e]!==void 0){qs[e].push({onLoad:t,onProgress:n,onError:s});return}qs[e]=[],qs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=qs[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){x();function x(){h.read().then(({done:S,value:y})=>{if(S)p.close();else{_+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let M=0,v=u.length;M<v;M++){let b=u[M];b.onProgress&&b.onProgress(E)}p.enqueue(y),x()}},S=>{p.error(S)})}}});return new Response(g)}else throw new jd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{ps.add(`file:${e}`,l);let u=qs[e];delete qs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=qs[e];if(u===void 0)throw this.manager.itemError(e),l;delete qs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Yo=new WeakMap,Pu=class extends ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Yo.get(o);h===void 0&&(h=[],Yo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ea("img");function c(){u(),t&&t(this);let h=Yo.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Yo.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ps.remove(`image:${e}`);let d=Yo.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Yo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ps.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var no=class extends ys{constructor(e){super(e)}load(e,t,n,s){let r=new Rn,o=new Pu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},io=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fl=class extends io{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hd=new mt,v0=new D,y0=new D,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;v0.setFromMatrixPosition(e.matrixWorld),t.position.copy(v0),y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},eu=new D,tu=new Ct,fs=new D,Ol=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,tu,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,fs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(eu,tu,fs),fs.x===1&&fs.y===1&&fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,tu,fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gr=new D,S0=new xe,M0=new xe,Tn=class extends Ol{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(al*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gr.x,gr.y).multiplyScalar(-e/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gr.x,gr.y).multiplyScalar(-e/gr.z)}getViewSize(e,t){return this.getViewBounds(e,S0,M0),t.subVectors(M0,S0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(al*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qd=class extends ga{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Bl=class extends io{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ef=class extends ga{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},so=class extends io{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ro=class extends Ol{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=class extends ga{constructor(){super(new ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var tr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vd=new WeakMap,zl=class extends ys{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ps.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Vd.has(o)===!0?(s&&s(Vd.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ps.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Vd.set(c,l),ps.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ps.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zo=-90,$o=1,Sr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Zo,$o,e,t);s.layers=this.layers,this.add(s);let r=new Tn(Zo,$o,e,t);r.layers=this.layers,this.add(r);let o=new Tn(Zo,$o,e,t);o.layers=this.layers,this.add(o);let a=new Tn(Zo,$o,e,t);a.layers=this.layers,this.add(a);let c=new Tn(Zo,$o,e,t);c.layers=this.layers,this.add(c);let l=new Tn(Zo,$o,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lu=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Uf="\\[\\]\\.:\\/",H_=new RegExp("["+Uf+"]","g"),Ff="[^"+Uf+"]",V_="[^"+Uf.replace("\\.","")+"]",G_=/((?:WC+[\/:])*)/.source.replace("WC",Ff),W_=/(WCOD+)?/.source.replace("WCOD",V_),X_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),Y_=new RegExp("^"+G_+W_+X_+q_+"$"),Z_=["material","materials","bones","map"],nu=["__proto__","constructor","prototype"],nf=class{constructor(e,t,n){let s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(e){let t=Y_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(nu.includes(n)||nu.includes(t.objectIndex)||nu.includes(s)||nu.includes(r)){at("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;at("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){at("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=nf;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CE=new Float32Array(1);var sf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Of(i,e,t,n){let s=$_(n);switch(t){case Mf:return i*e;case Ou:return i*e/s.components*s.byteLength;case Bu:return i*e/s.components*s.byteLength;case br:return i*e*2/s.components*s.byteLength;case zu:return i*e*2/s.components*s.byteLength;case bf:return i*e*3/s.components*s.byteLength;case ki:return i*e*4/s.components*s.byteLength;case ku:return i*e*4/s.components*s.byteLength;case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vu:case Wu:return Math.max(i,16)*Math.max(e,8)/4;case Hu:case Gu:return Math.max(i,8)*Math.max(e,8)/2;case Xu:case qu:case Zu:case $u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yu:case Zl:case Ku:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ju:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ju:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hh:case dh:case fh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $l:case gh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $_(i){switch(i){case pi:case _f:return{byteLength:1,components:1};case ya:case vf:case Ei:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case ts:case Du:case Kn:return{byteLength:4,components:1};case yf:case Sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fg(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function J_(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let _=d[f],g=d[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){let g=d[m];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q_=`#ifdef USE_ALPHAHASH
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
#endif`,ev=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ov=`#ifdef USE_BATCHING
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
#endif`,av=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sv=`#define PI 3.141592653589793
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
} // validated`,Mv=`vec3 transformedNormal = objectNormal;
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
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,$v=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Kv=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Hy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iS=`#include <common>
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
}`,sS=`#if DEPTH_PACKING == 3200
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
}`,rS=`#define DISTANCE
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
}`,oS=`#define DISTANCE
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
}`,aS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cS=`uniform float scale;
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
}`,uS=`uniform vec3 diffuse;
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
}`,hS=`#include <common>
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
}`,dS=`uniform vec3 diffuse;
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
}`,fS=`#define LAMBERT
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
}`,pS=`#define LAMBERT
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
}`,mS=`#define MATCAP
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
}`,gS=`#define MATCAP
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
}`,xS=`#define NORMAL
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
}`,_S=`#define NORMAL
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
}`,vS=`#define PHONG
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
}`,yS=`#define PHONG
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
}`,SS=`#define STANDARD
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
}`,MS=`#define STANDARD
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
}`,bS=`#define TOON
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
}`,ES=`#define TOON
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
}`,TS=`uniform float size;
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
}`,wS=`uniform vec3 diffuse;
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
}`,AS=`#include <common>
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
}`,RS=`uniform vec3 color;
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
}`,CS=`uniform float rotation;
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
}`,IS=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:j_,alphahash_pars_fragment:Q_,alphamap_fragment:ev,alphamap_pars_fragment:tv,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:ov,batching_vertex:av,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:uv,iridescence_fragment:hv,bumpmap_pars_fragment:dv,clipping_planes_fragment:fv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:xv,color_pars_fragment:_v,color_pars_vertex:vv,color_vertex:yv,common:Sv,defaultnormal_vertex:Mv,displacementmap_pars_vertex:bv,displacementmap_vertex:Ev,emissivemap_fragment:Tv,emissivemap_pars_fragment:wv,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Iv,envmap_pars_fragment:Pv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Gv,envmap_vertex:Nv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Fv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:zv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:Zv,lights_physical_pars_fragment:$v,lights_fragment_begin:Kv,lights_fragment_maps:Jv,lights_fragment_end:jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:sy,map_pars_fragment:ry,map_particle_fragment:oy,map_particle_pars_fragment:ay,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:uy,morphcolor_vertex:hy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:_y,normal_vertex:vy,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:by,iridescence_pars_fragment:Ey,opaque_fragment:Ty,packing:wy,premultiplied_alpha_fragment:Ay,project_vertex:Ry,dithering_fragment:Cy,dithering_pars_fragment:Iy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:Dy,shadowmap_vertex:Uy,shadowmask_pars_fragment:Fy,skinbase_vertex:Oy,skinning_pars_vertex:By,skinning_vertex:zy,skinnormal_vertex:ky,specularmap_fragment:Hy,specularmap_pars_fragment:Vy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Wy,transmission_fragment:Xy,transmission_pars_fragment:qy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:$y,worldpos_vertex:Ky,background_vert:Jy,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:eS,cube_vert:tS,cube_frag:nS,depth_vert:iS,depth_frag:sS,distance_vert:rS,distance_frag:oS,equirect_vert:aS,equirect_frag:lS,linedashed_vert:cS,linedashed_frag:uS,meshbasic_vert:hS,meshbasic_frag:dS,meshlambert_vert:fS,meshlambert_frag:pS,meshmatcap_vert:mS,meshmatcap_frag:gS,meshnormal_vert:xS,meshnormal_frag:_S,meshphong_vert:vS,meshphong_frag:yS,meshphysical_vert:SS,meshphysical_frag:MS,meshtoon_vert:bS,meshtoon_frag:ES,points_vert:TS,points_frag:wS,shadow_vert:AS,shadow_frag:RS,sprite_vert:CS,sprite_frag:IS},po=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:fo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:lo});r.uniforms.tEquirect.value=t;let o=new zt(s,r),a=t.minFilter;return t.minFilter===bs&&(t.minFilter=An),new Sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Mh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new zt(new ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===nr||e.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(i,e,t){return new po(i,{minFilter:bs,generateMipmaps:e,type:Ei,colorSpace:oi,depthBuffer:t})}function ba(i,e,t){return new Zn({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:fn,blending:lo,depthTest:!1,depthWrite:!1})}function mg(i){return ba(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gg(i){return ba(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var PS=256,xg=256,LS=512,kf=class{constructor(e){this._cubeMapGenerator=new Mh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Jl(6/r),16),PS),a=Math.min(2*o,xg),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=bh(o,!1,!1),n.texture.minFilter=An);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=NS());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===nr||e.mapping===Mr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jl(s),xg),LS);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function NS(){return ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ve={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ws={basic:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jn([Ve.points,Ve.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jn([Ve.common,Ve.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jn([Ve.sprite,Ve.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Jn([Ve.common,Ve.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Jn([Ve.lights,Ve.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};ws.physical={uniforms:Jn([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var yh={r:0,b:0,g:0},DS=new mt,Og=new pt;Og.set(-1,0,0,0,1,0,0,0,1);function US(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,c,l,u=null,h=0,d=null,f=new WeakMap,m=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===nr||v===Mr||v===Hl||v===Vl)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=e.get(M)}return M}function g(E){let M=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let b=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new kf(i)),v.renderTarget=m.fromTexture(M,b,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=b}return v.renderTarget.texture}function p(E){let M=!1,v=_(E);v===null?S(o,a):v&&v.isColor&&(S(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,M){let v=_(M);v&&v.isCubeTexture?(l===void 0&&(l=new zt(new ot(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:fo(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(DS.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Og),l.material.toneMapped=St.getTransfer(v.colorSpace)!==Ot,(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new zt(new Xt(2,2),new Zn({name:"BackgroundMaterial",uniforms:fo(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=St.getTransfer(v.colorSpace)!==Ot,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,M){E.getRGB(yh,Df(i)),t.buffers.color.setClear(yh.r,yh.g,yh.b,M,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:p,addToRenderList:x,dispose:y}}function FS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,z,U,k,G){let Z=!1,q=h(N,k,U,z);r!==q&&(r=q,l(r.object)),Z=f(N,k,U,G),Z&&m(N,k,U,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(N,z,U,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,z,U,k){let G=k.wireframe===!0,Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);let q=N.isInstancedMesh===!0?N.id:0,ne=Z[q];ne===void 0&&(ne={},Z[q]=ne);let J=ne[U.id];J===void 0&&(J={},ne[U.id]=J);let he=J[G];return he===void 0&&(he=d(c()),J[G]=he),he}function d(N){let z=[],U=[],k=[];for(let G=0;G<t;G++)z[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:U,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,z,U,k){let G=r.attributes,Z=z.attributes,q=0,ne=U.getAttributes();for(let J in ne)if(ne[J].location>=0){let ie=G[J],_e=Z[J];if(_e===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor)),ie===void 0||ie.attribute!==_e||_e&&ie.data!==_e.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(N,z,U,k){let G={},Z=z.attributes,q=0,ne=U.getAttributes();for(let J in ne)if(ne[J].location>=0){let ie=Z[J];ie===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let _e={};_e.attribute=ie,ie&&ie.data&&(_e.data=ie.data),G[J]=_e,q++}r.attributes=G,r.attributesNum=q,r.index=k}function _(){let N=r.newAttributes;for(let z=0,U=N.length;z<U;z++)N[z]=0}function g(N){p(N,0)}function p(N,z){let U=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;U[N]=1,k[N]===0&&(i.enableVertexAttribArray(N),k[N]=1),G[N]!==z&&(i.vertexAttribDivisor(N,z),G[N]=z)}function x(){let N=r.newAttributes,z=r.enabledAttributes;for(let U=0,k=z.length;U<k;U++)z[U]!==N[U]&&(i.disableVertexAttribArray(U),z[U]=0)}function S(N,z,U,k,G,Z,q){q===!0?i.vertexAttribIPointer(N,z,U,G,Z):i.vertexAttribPointer(N,z,U,k,G,Z)}function y(N,z,U,k){_();let G=k.attributes,Z=U.getAttributes(),q=z.defaultAttributeValues;for(let ne in Z){let J=Z[ne];if(J.location>=0){let he=G[ne];if(he===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(he=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(he=N.instanceColor)),he!==void 0){let ie=he.normalized,_e=he.itemSize,et=e.get(he);if(et===void 0)continue;let ee=et.buffer,Re=et.type,De=et.bytesPerElement,Ge=Re===i.INT||Re===i.UNSIGNED_INT||he.gpuType===Du;if(he.isInterleavedBufferAttribute){let Ae=he.data,Xe=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,st=he.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let ze=0;ze<J.locationSize;ze++)p(J.location+ze,Ae.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let ze=0;ze<J.locationSize;ze++)g(J.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ze=0;ze<J.locationSize;ze++)S(J.location+ze,_e/J.locationSize,Re,ie,Xe*De,(st+_e/J.locationSize*ze)*De,Ge)}else{if(he.isInstancedBufferAttribute){for(let Ae=0;Ae<J.locationSize;Ae++)p(J.location+Ae,he.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ae=0;Ae<J.locationSize;Ae++)g(J.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ae=0;Ae<J.locationSize;Ae++)S(J.location+Ae,_e/J.locationSize,Re,ie,_e*De,_e/J.locationSize*Ae*De,Ge)}}else if(q!==void 0){let ie=q[ne];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(J.location,ie);break;case 3:i.vertexAttrib3fv(J.location,ie);break;case 4:i.vertexAttrib4fv(J.location,ie);break;default:i.vertexAttrib1fv(J.location,ie)}}}}x()}function E(){C();for(let N in n){let z=n[N];for(let U in z){let k=z[U];for(let G in k){let Z=k[G];for(let q in Z)u(Z[q].object),delete Z[q];delete k[G]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let z=n[N.id];for(let U in z){let k=z[U];for(let G in k){let Z=k[G];for(let q in Z)u(Z[q].object),delete Z[q];delete k[G]}}delete n[N.id]}function v(N){for(let z in n){let U=n[z];for(let k in U){let G=U[k];if(G[N.id]===void 0)continue;let Z=G[N.id];for(let q in Z)u(Z[q].object),delete Z[q];delete G[N.id]}}}function b(N){for(let z in n){let U=n[z],k=N.isInstancedMesh===!0?N.id:0,G=U[k];if(G!==void 0){for(let Z in G){let q=G[Z];for(let ne in q)u(q[ne].object),delete q[ne];delete G[Z]}delete U[k],Object.keys(U).length===0&&delete n[z]}}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function OS(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function BS(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ki&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pi&&v!==Kn&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function zS(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Qi,a=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let x=r?0:n,S=x*4,y=p.clippingState||null;c.value=y,y=u(m,d,S,f);for(let E=0;E!==S;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=f;S!==_;++S,y+=4)o.copy(h[S]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var _g=256,kS=3,HS=20,Bg=256,zg=16,VS=3,GS=new D,WS=new Be,Er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=GS}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(WS));let g=new Sr(n,s,u);return g.position.copy(a),g.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_g,Jl(e))}_fromTexture(e,t){e.mapping===nr||e.mapping===Mr?this._setSize(e.image.length===0?_g:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bh(e,!1,!1),n=Math.log2(e)-kS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=XS(),this._integrationMaterial=qS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zg);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-VS)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Bg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=YS());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function XS(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bg}u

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
	`)}function qS(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zg}},`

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
	`)}function YS(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${HS}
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
	`)}function ZS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Hl||f===Vl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new po(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",l),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Hl||f===Vl,_=f===nr||f===Mr;if(m||_){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Er(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Er(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===Hl?d.mapping=nr:f===Vl&&(d.mapping=Mr),d}function c(d){let f=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function $S(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fi("WebGLRenderer: "+n+" extension not supported."),s}}}function KS(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function h(m){let _=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,S=g.count>=65535?oa:ra,y=new S(Math.ceil(x/3)*6,1),E=y.array;if(_!==null){let v=_.array;p=_.version;for(let b=0,C=0;b<x;b+=3){let w=v[b+0],N=v[b+1],z=v[b+2];E[C++]=w,E[C++]=N,E[C++]=N,E[C++]=z,E[C++]=z,E[C++]=w}}else{p=g.version;for(let v=0,b=0;v<x;v+=3){let C=v+0,w=v+1,N=v+2;E[b++]=C,E[b++]=w,E[b++]=w,E[b++]=N,E[b++]=N,E[b++]=C}}y.version=p;let M=r.get(m);M&&e.remove(M),r.set(m,y)}function d(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function JS(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function jS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function QS(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*E*4*h),v=new fl(M,y,E,h);v.type=Kn,v.needsUpdate=!0;let b=S*4;for(let w=0;w<h;w++){let N=g[w],z=p[w],U=x[w],k=y*E*4*w;for(let G=0;G<N.count;G++){let Z=G*b;f===!0&&(s.fromBufferAttribute(N,G),M[k+Z+0]=s.x,M[k+Z+1]=s.y,M[k+Z+2]=s.z,M[k+Z+3]=0),m===!0&&(s.fromBufferAttribute(z,G),M[k+Z+4]=s.x,M[k+Z+5]=s.y,M[k+Z+6]=s.z,M[k+Z+7]=0),_===!0&&(s.fromBufferAttribute(U,G),M[k+Z+8]=s.x,M[k+Z+9]=s.y,M[k+Z+10]=s.z,M[k+Z+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new xe(y,E)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function eM(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var tM={[hf]:"LINEAR_TONE_MAPPING",[df]:"REINHARD_TONE_MAPPING",[ff]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[mf]:"AGX_TONE_MAPPING",[gf]:"NEUTRAL_TONE_MAPPING",[pf]:"CUSTOM_TONE_MAPPING"};function nM(i,e,t,n,s,r){let o=new yi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ut;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new bu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(u,h),f=new ro(-1,1,1,-1,0,1),m=null,_=null,g=!1,p,x=null,S=[],y=!1,E=performance.now();this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),c!==null&&c.setSize(M,v);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let v=o.width,b=o.height;S.length>0&&a===null&&(a=new yi(v,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}),c=new yi(v,b,{type:Ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(w=>w.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new Ks(v,b),r===!0&&(l.format=Es,l.type=ho)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let w=0;w<S.length;w++){let N=S[w];N.setSize&&N.setSize(v,b),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(M,v){if(g||M.toneMapping===Ms&&S.length===0)return!1;if(x=v,v!==null){let b=v.width,C=v.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return y===!1&&M.setRenderTarget(o),p=M.toneMapping,M.toneMapping=Ms,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,g=!0;let v=performance.now(),b=(v-E)/1e3;E=v;let C=o,w=a;for(let N=0;N<S.length;N++){let z=S[N];z.enabled!==!1&&(z.render(M,w,C,b),z.needsSwap!==!1&&(C=w,w=w===a?c:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,h.defines={},St.getTransfer(m)===Ot&&(h.defines.SRGB_TRANSFER="");let N=tM[_];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var kg=new Rn,Hg=new Ks(1,1),Vg=new Ml(1),Gg=new fl,Wg=new pu,Xg=new Sl,vg=[],yg=[],Sg=new Float32Array(16),Mg=new Float32Array(9),bg=new Float32Array(4);function Ea(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vg[s];if(r===void 0&&(r=new Float32Array(s),vg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Th(i,e){let t=yg[e];t===void 0&&(t=new Int32Array(e),yg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function rM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function oM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function aM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;bg.set(n),i.uniformMatrix2fv(this.addr,!1,bg),In(t,n)}}function lM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Mg.set(n),i.uniformMatrix3fv(this.addr,!1,Mg),In(t,n)}}function cM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;Sg.set(n),i.uniformMatrix4fv(this.addr,!1,Sg),In(t,n)}}function uM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function pM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function wh(i){return i.version===0&&(i.compareFunction=Af,i.needsUpdate=!0),i}function _M(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wh(Hg):r=kg,t.setTexture2D(e||r,s)}function vM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wg,s)}function yM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wh(Vg):r=Xg,t.setTextureCube(e||r,s)}function SM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gg,s)}function MM(i){switch(i){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return oM;case 35674:return aM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return uM;case 35667:case 35671:return hM;case 35668:case 35672:return dM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return mM;case 36295:return gM;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return vM;case 35680:case 36300:case 36308:case 36293:return yM;case 36289:case 36303:case 36311:case 36292:return SM}}function bM(i,e){i.uniform1fv(this.addr,e)}function EM(i,e){let t=Ea(e,this.size,2);i.uniform2fv(this.addr,t)}function TM(i,e){let t=Ea(e,this.size,3);i.uniform3fv(this.addr,t)}function wM(i,e){let t=Ea(e,this.size,4);i.uniform4fv(this.addr,t)}function AM(i,e){let t=Ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function RM(i,e){let t=Ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function CM(i,e){let t=Ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function IM(i,e){i.uniform1iv(this.addr,e)}function PM(i,e){i.uniform2iv(this.addr,e)}function LM(i,e){i.uniform3iv(this.addr,e)}function NM(i,e){i.uniform4iv(this.addr,e)}function DM(i,e){i.uniform1uiv(this.addr,e)}function UM(i,e){i.uniform2uiv(this.addr,e)}function FM(i,e){i.uniform3uiv(this.addr,e)}function OM(i,e){i.uniform4uiv(this.addr,e)}function BM(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wh(Hg):o=kg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function zM(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wg,r[o])}function kM(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wh(Vg):o=Xg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function HM(i,e,t){let n=this.cache,s=e.length,r=Th(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gg,r[o])}function VM(i){switch(i){case 5126:return bM;case 35664:return EM;case 35665:return TM;case 35666:return wM;case 35674:return AM;case 35675:return RM;case 35676:return CM;case 5124:case 35670:return IM;case 35667:case 35671:return PM;case 35668:case 35672:return LM;case 35669:case 35673:return NM;case 5125:return DM;case 36294:return UM;case 36295:return FM;case 36296:return OM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return zM;case 35680:case 36300:case 36308:case 36293:return kM;case 36289:case 36303:case 36311:case 36292:return HM}}var Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=MM(t.type)}},Vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VM(t.type)}},Gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function Eg(i,e){i.seq.push(e),i.map[e.id]=e}function GM(i,e,t){let n=i.name,s=n.length;for(Bf.lastIndex=0;;){let r=Bf.exec(n),o=Bf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Eg(t,l===void 0?new Hf(a,i,e):new Vf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Gf(a),Eg(t,h)),t=h}}}var Ma=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);GM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Tg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var WM=37297,XM=0;function qM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wg=new pt;function YM(i){St._getMatrix(wg,St.workingColorSpace,i);let e=`mat3( ${wg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case hl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ag(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qM(i.getShaderSource(e),a)}else return r}function ZM(i,e){let t=YM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $M={[hf]:"Linear",[df]:"Reinhard",[ff]:"Cineon",[kl]:"ACESFilmic",[mf]:"AgX",[gf]:"Neutral",[pf]:"Custom"};function KM(i,e){let t=$M[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new D;function JM(){St.getLuminanceCoefficients(Sh);let i=Sh.x.toFixed(4),e=Sh.y.toFixed(4),t=Sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function QM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ql(i){return i!==""}function Rg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(tb,nb)}function nb(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wf(t)}var ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(i){return i.replace(ib,sb)}function sb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var rb={[ao]:"SHADOWMAP_TYPE_PCF",[xa]:"SHADOWMAP_TYPE_VSM"};function ob(i){return rb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ab={[Mr]:"ENVMAP_MODE_REFRACTION"};function lb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cb={[uf]:"ENVMAP_BLENDING_MULTIPLY",[W0]:"ENVMAP_BLENDING_MIX",[X0]:"ENVMAP_BLENDING_ADD"};function ub(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cb[i.combine]||"ENVMAP_BLENDING_NONE"}function hb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ob(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lb(t),h=ub(t),d=jM(t),f=QM(r),m=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ql).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ql).join(`
`),g.length>0&&(g+=`
`)):(_=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),g=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ms?"#define TONE_MAPPING":"",t.toneMapping!==Ms?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ms?KM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ZM("linearToOutputTexel",t.outputColorSpace),JM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),o=Wf(o),o=Rg(o,t),o=Cg(o,t),a=Wf(a),a=Rg(a,t),a=Cg(a,t),o=Ig(o),a=Ig(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+o,S=p+g+a,y=Tg(s,s.VERTEX_SHADER,x),E=Tg(s,s.FRAGMENT_SHADER,S);s.attachShader(m,y),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(w){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(E)||"",k=N.trim(),G=z.trim(),Z=U.trim(),q=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,E);else{let J=Ag(s,y,"vertex"),he=Ag(s,E,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+J+`
`+he)}else k!==""?Qe("WebGLProgram: Program Info Log:",k):(G===""||Z==="")&&(ne=!1);ne&&(w.diagnostics={runnable:q,programLog:k,vertexShader:{log:G,prefix:_},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(y),s.deleteShader(E),v=new Ma(s,m),b=eb(s,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,WM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var db=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new qf(e),t.set(e,n)),n}},qf=class{constructor(e){this.id=db++,this.code=e,this.usedTimes=0}};function fb(i){return i===br||i===Zl||i===$l}function pb(i,e,t,n,s,r){let o=new pl,a=new Xf,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,C,w,N,z){let U=w.fog,k=N.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=e.get(v.envMap||G,Z),ne=d[v.type],J=n.precision;v.precision!==null&&(J=n.getMaxPrecision(v.precision),J!==v.precision&&Qe("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let he=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ie=he!==void 0?he.length:0,_e=0;k.morphAttributes.position!==void 0&&(_e=1),k.morphAttributes.normal!==void 0&&(_e=2),k.morphAttributes.color!==void 0&&(_e=3);let et,ee,Re,De;if(ne){let ke=ws[ne];et=ke.vertexShader,ee=ke.fragmentShader}else{et=v.vertexShader,ee=v.fragmentShader;let ke=a.getVertexShaderStage(v),vt=a.getFragmentShaderStage(v);a.update(v,ke,vt),Re=ke.id,De=vt.id}let Ge=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Xe=N.isInstancedMesh===!0,st=N.isBatchedMesh===!0,ze=!!v.map,tt=!!v.matcap,lt=!!q,ve=lt&&q.isPMREMTexture===!0,R=!!v.aoMap,B=!!v.lightMap,V=!!v.bumpMap&&v.wireframe===!1,H=!!v.normalMap,Y=!!v.displacementMap,te=!!v.emissiveMap,le=!!v.metalnessMap,fe=!!v.roughnessMap,pe=v.anisotropy>0,L=v.clearcoat>0,ce=v.diffuseRoughness>0,ue=v.dispersion>0,ge=v.retroreflectivity>0,$=v.iridescence>0,ye=v.sheen>0,ae=v.transmission>0,be=pe&&!!v.anisotropyMap,I=L&&!!v.clearcoatMap,T=L&&!!v.clearcoatNormalMap,X=L&&!!v.clearcoatRoughnessMap,de=ce&&!!v.diffuseRoughnessMap,me=$&&!!v.iridescenceMap,we=$&&!!v.iridescenceThicknessMap,Ie=ye&&!!v.sheenColorMap,Q=ye&&!!v.sheenRoughnessMap,se=!!v.specularMap,Ee=!!v.specularColorMap,We=!!v.specularIntensityMap,F=ae&&!!v.transmissionMap,re=ae&&!!v.thicknessMap,Se=!!v.gradientMap,Ce=!!v.alphaMap,Le=v.alphaTest>0,Oe=!!v.alphaHash,rt=!!v.extensions,Me=Ms;v.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Me=i.toneMapping);let xt=ve?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,je={shaderID:ne,shaderType:v.type,shaderName:v.name,vertexShader:et,fragmentShader:ee,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:De,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:st,batchingColor:st&&N._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&N.instanceColor!==null,instancingMorph:Xe&&N.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ze,matcap:tt,envMap:lt,envMapMode:lt&&q.mapping,envMapPMREM:ve,envMapMaxLod:ve?xt.length-1:null,envMapSize:ve?xt[0].width:null,aoMap:R,lightMap:B,bumpMap:V,normalMap:H,displacementMap:Y,emissiveMap:te,normalMapObjectSpace:H&&v.normalMapType===$0,normalMapTangentSpace:H&&v.normalMapType===xh,packedNormalMap:H&&v.normalMapType===xh&&fb(v.normalMap.format),metalnessMap:le,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ce,diffuseRoughnessMap:de,dispersion:ue,retroreflection:ge,iridescence:$,iridescenceMap:me,iridescenceThicknessMap:we,sheen:ye,sheenColorMap:Ie,sheenRoughnessMap:Q,specularMap:se,specularColorMap:Ee,specularIntensityMap:We,transmission:ae,transmissionMap:F,thicknessMap:re,gradientMap:Se,opaque:v.transparent===!1&&v.blending===_a&&v.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:Oe,combine:v.combine,mapUv:ze&&f(v.map.channel),aoMapUv:R&&f(v.aoMap.channel),lightMapUv:B&&f(v.lightMap.channel),bumpMapUv:V&&f(v.bumpMap.channel),normalMapUv:H&&f(v.normalMap.channel),displacementMapUv:Y&&f(v.displacementMap.channel),emissiveMapUv:te&&f(v.emissiveMap.channel),metalnessMapUv:le&&f(v.metalnessMap.channel),roughnessMapUv:fe&&f(v.roughnessMap.channel),anisotropyMapUv:be&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:se&&f(v.specularMap.channel),specularColorMapUv:Ee&&f(v.specularColorMap.channel),specularIntensityMapUv:We&&f(v.specularIntensityMap.channel),transmissionMapUv:F&&f(v.transmissionMap.channel),thicknessMapUv:re&&f(v.thicknessMap.channel),alphaMapUv:Ce&&f(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(H||pe),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(ze||Ce),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&H===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Ae,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:_e,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:ze&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Ot,decodeVideoTextureEmissive:te&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Ot,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yt,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:rt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&v.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(b,v),p(b,v)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let b=d[v.type],C;if(b){let w=ws[b];C=dg.clone(w.uniforms)}else C=v.uniforms;return C}function S(v,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new hb(i,b,v,s),l.push(C),u.set(b,C)),C}function y(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:M}}function mb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ng(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=p),e++,x}function c(d,f,m,_,g,p,x){x.reversedDepth===!0&&(g=-g);let S=a(d,f,m,_,g,p);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(d,f,m,_,g,p){let x=a(d,f,m,_,g,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||gb),n.length>1&&n.sort(f||Lg),s.length>1&&s.sort(f||Lg)}function h(){for(let d=e,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function xb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ng,i.set(n,[o])):s>=r.length?(o=new Ng,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _b(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function vb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yb=0;function Sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Mb(i){let e=new _b,t=vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new mt,o=new mt;function a(l){let u=0,h=0,d=0,f=0,m=0,_=0,g=0,p=0,x=0,S=0,y=0,E=0,M=0,v=0,b=0,C=0;l.sort(Sb);for(let N=0,z=l.length;N<z;N++){let U=l[N],k=U.color,G=U.intensity,Z=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===br?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=k.r*G,h+=k.g*G,d+=k.b*G;else if(U.isSunLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,he=t.get(U);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=he,n.sunShadowMap[m]=q;let ie=J.getViewportCount();for(let _e=0;_e<ie;_e++)n.sunShadowMatrix[_+_e]=J.getMatrix(_e),n.sunShadowCascade[_+_e]=J._cascadeData[_e];_+=ie,m++}n.sun[f]=ne,f++}else if(U.isDirectionalLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,he=t.get(U);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,n.directionalShadow[g]=he,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=U.shadow.matrix,E++}n.directional[g]=ne,g++}else if(U.isSpotLight){let ne=e.get(U);ne.position.setFromMatrixPosition(U.matrixWorld),ne.color.copy(k).multiplyScalar(G),ne.distance=Z,ne.coneCos=Math.cos(U.angle),ne.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ne.decay=U.decay,n.spot[x]=ne;let J=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,J.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[x]=J.matrix,U.castShadow){let he=t.get(U);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,n.spotShadow[x]=he,n.spotShadowMap[x]=q,v++}x++}else if(U.isRectAreaLight){let ne=e.get(U);ne.color.copy(k).multiplyScalar(G),ne.halfWidth.set(U.width*.5,0,0),ne.halfHeight.set(0,U.height*.5,0),n.rectArea[S]=ne,S++}else if(U.isPointLight){let ne=e.get(U);if(ne.color.copy(U.color).multiplyScalar(U.intensity),ne.distance=U.distance,ne.decay=U.decay,U.castShadow){let J=U.shadow,he=t.get(U);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,he.shadowCameraNear=J.camera.near,he.shadowCameraFar=J.camera.far,n.pointShadow[p]=he,n.pointShadowMap[p]=q,n.pointShadowMatrix[p]=U.shadow.matrix,M++}n.point[p]=ne,p++}else if(U.isHemisphereLight){let ne=e.get(U);ne.skyColor.copy(U.color).multiplyScalar(G),ne.groundColor.copy(U.groundColor).multiplyScalar(G),n.hemi[y]=ne,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==p||w.spotLength!==x||w.rectAreaLength!==S||w.hemiLength!==y||w.numSunShadows!==m||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==v||w.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=g,w.pointLength=p,w.spotLength=x,w.rectAreaLength=S,w.hemiLength=y,w.numSunShadows=m,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=v,w.numSpotMaps=b,n.version=yb++)}function c(l,u){let h=0,d=0,f=0,m=0,_=0,g=0,p=u.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let y=l[x];if(y.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),h++}else if(y.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(y.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function Dg(i){let e=new Mb(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function bb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Dg(i),e.set(s,[a])):r>=o.length?(a=new Dg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Eb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wb=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ab=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ug=new mt,jl=new D,zf=new D;function Rb(i,e,t){let n=new vr,s=new xe,r=new xe,o=new At,a=new Eu,c=new Tu,l={},u=t.maxTextureSize,h={[Ss]:fn,[fn]:Ss,[yt]:yt},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:Eb,fragmentShader:Tb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new zt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let p=this.type;this.render=function(M,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===T0&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(lo),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let Z=M[k],q=Z.shadow;if(q===void 0){Qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ne=q.getFrameExtents();s.multiply(ne),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,q.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=J,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===xa){if(Z.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new yi(s.x,s.y,{format:br,type:Ei,minFilter:An,magFilter:An,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Ks(s.x,s.y,Kn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=ms,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt}else Z.isPointLight?(q.map=new po(s.x),q.map.depthTexture=new Ml(s.x,ts)):(q.map=new yi(s.x,s.y),q.map.depthTexture=new Ks(s.x,s.y,ts)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=ms,this.type===ao?(q.map.depthTexture.compareFunction=J?wf:Tf,q.map.depthTexture.minFilter=An,q.map.depthTexture.magFilter=An):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=jt,q.map.depthTexture.magFilter=jt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let he=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,b);let ie=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let _e=0;_e<he;_e++){let et=q.getCamera(_e);if(Z.isPointLight){let ee=q.camera,Re=q.matrix,De=Z.distance||ee.far;De!==ee.far&&(ee.far=De,ee.updateProjectionMatrix()),jl.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(jl),zf.copy(ee.position),zf.add(wb[_e]),ee.up.copy(Ab[_e]),ee.lookAt(zf),ee.updateMatrixWorld(),Re.makeTranslation(-jl.x,-jl.y,-jl.z),Ug.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Ug,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(q.map),i.clear());let ee=q.getViewport(_e);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(o)}n=q.getFrustum(_e),y(v,b,et,Z,ie,this.type)}q.isPointLightShadow!==!0&&this.type===xa&&x(q,b),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(C,w,N)};function x(M,v){let b=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new yi(s.x,s.y,{format:br,type:Ei}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,b,f,_,null)}function S(M,v,b,C){let w=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)w=N;else if(w=b.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=w.uuid,U=v.uuid,k=l[z];k===void 0&&(k={},l[z]=k);let G=k[U];G===void 0&&(G=w.clone(),k[U]=G,v.addEventListener("dispose",E)),w=G}if(w.visible=v.visible,w.wireframe=v.wireframe,C===xa?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:h[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=i.properties.get(w);z.light=b}return w}function y(M,v,b,C,w,N){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===xa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let k=e.update(M),G=M.material;if(Array.isArray(G)){let Z=k.groups;for(let q=0,ne=Z.length;q<ne;q++){let J=Z[q],he=G[J.materialIndex];if(he&&he.visible){let ie=S(M,he,C,N);M.onBeforeShadow(i,M,v,b,k,ie,J),i.renderBufferDirect(b,null,k,ie,M,J),M.onAfterShadow(i,M,v,b,k,ie,J)}}}else if(G.visible){let Z=S(M,G,C,N);M.onBeforeShadow(i,M,v,b,k,Z,null),i.renderBufferDirect(b,null,k,Z,M,null),M.onAfterShadow(i,M,v,b,k,Z,null)}}let U=M.children;for(let k=0,G=U.length;k<G;k++)y(U[k],v,b,C,w,N)}function E(M){M.target.removeEventListener("dispose",E);for(let b in l){let C=l[b],w=M.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function Cb(i,e){function t(){let F=!1,re=new At,Se=null,Ce=new At(0,0,0,0);return{setMask:function(Le){Se!==Le&&!F&&(i.colorMask(Le,Le,Le,Le),Se=Le)},setLocked:function(Le){F=Le},setClear:function(Le,Oe,rt,Me,xt){xt===!0&&(Le*=Me,Oe*=Me,rt*=Me),re.set(Le,Oe,rt,Me),Ce.equals(re)===!1&&(i.clearColor(Le,Oe,rt,Me),Ce.copy(re))},reset:function(){F=!1,Se=null,Ce.set(-1,0,0,0)}}}function n(){let F=!1,re=!1,Se=null,Ce=null,Le=null;return{setReversed:function(Oe){if(re!==Oe){let rt=e.get("EXT_clip_control");Oe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),re=Oe;let Me=Le;Le=null,this.setClear(Me)}},getReversed:function(){return re},setTest:function(Oe){Oe?Ae(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(Oe){Se!==Oe&&!F&&(i.depthMask(Oe),Se=Oe)},setFunc:function(Oe){if(re&&(Oe=rg[Oe]),Ce!==Oe){switch(Oe){case ru:i.depthFunc(i.NEVER);break;case ou:i.depthFunc(i.ALWAYS);break;case au:i.depthFunc(i.LESS);break;case Jo:i.depthFunc(i.LEQUAL);break;case lu:i.depthFunc(i.EQUAL);break;case cu:i.depthFunc(i.GEQUAL);break;case uu:i.depthFunc(i.GREATER);break;case hu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Oe}},setLocked:function(Oe){F=Oe},setClear:function(Oe){Le!==Oe&&(Le=Oe,re&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){F=!1,Se=null,Ce=null,Le=null,re=!1}}}function s(){let F=!1,re=null,Se=null,Ce=null,Le=null,Oe=null,rt=null,Me=null,xt=null;return{setTest:function(je){F||(je?Ae(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(je){re!==je&&!F&&(i.stencilMask(je),re=je)},setFunc:function(je,ke,vt){(Se!==je||Ce!==ke||Le!==vt)&&(i.stencilFunc(je,ke,vt),Se=je,Ce=ke,Le=vt)},setOp:function(je,ke,vt){(Oe!==je||rt!==ke||Me!==vt)&&(i.stencilOp(je,ke,vt),Oe=je,rt=ke,Me=vt)},setLocked:function(je){F=je},setClear:function(je){xt!==je&&(i.clearStencil(je),xt=je)},reset:function(){F=!1,re=null,Se=null,Ce=null,Le=null,Oe=null,rt=null,Me=null,xt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,S=null,y=null,E=null,M=null,v=null,b=new Be(0,0,0),C=0,w=!1,N=null,z=null,U=null,k=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ne=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(J)[1]),q=ne>=1):J.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),q=ne>=2);let he=null,ie={},_e=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),ee=new At().fromArray(_e),Re=new At().fromArray(et);function De(F,re,Se,Ce){let Le=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(F,Oe),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<Se;rt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(re+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Oe}let Ge={};Ge[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ae(i.DEPTH_TEST),o.setFunc(Jo),H(!1),Y(rf),Ae(i.CULL_FACE),B(lo);function Ae(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Xe(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function st(F,re){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===re&&d[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),d[i.DRAW_FRAMEBUFFER]=re,d[i.READ_FRAMEBUFFER]=re,!0):d[F]===re?!1:(i.bindFramebuffer(F,re),d[F]=re,!0)}function ze(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function tt(F,re){let Se=m,Ce=!1;if(F){Se=f.get(re),Se===void 0&&(Se=[],f.set(re,Se));let Le=F.textures;if(Se.length!==Le.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,rt=Le.length;Oe<rt;Oe++)Se[Oe]=i.COLOR_ATTACHMENT0+Oe;Se.length=Le.length,Ce=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Se)}function lt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ve={[uo]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[R0]:i.FUNC_REVERSE_SUBTRACT};ve[C0]=i.MIN,ve[I0]=i.MAX;let R={[P0]:i.ZERO,[L0]:i.ONE,[N0]:i.SRC_COLOR,[lf]:i.SRC_ALPHA,[z0]:i.SRC_ALPHA_SATURATE,[O0]:i.DST_COLOR,[U0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[cf]:i.ONE_MINUS_SRC_ALPHA,[B0]:i.ONE_MINUS_DST_COLOR,[F0]:i.ONE_MINUS_DST_ALPHA,[k0]:i.CONSTANT_COLOR,[H0]:i.ONE_MINUS_CONSTANT_COLOR,[V0]:i.CONSTANT_ALPHA,[G0]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,re,Se,Ce,Le,Oe,rt,Me,xt,je){if(F===lo){g===!0&&(Xe(i.BLEND),g=!1);return}if(g===!1&&(Ae(i.BLEND),g=!0),F!==w0){if(F!==p||je!==w){if((x!==uo||E!==uo)&&(i.blendEquation(i.FUNC_ADD),x=uo,E=uo),je)switch(F){case _a:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case of:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",F);break}else switch(F){case _a:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case of:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",F);break}S=null,y=null,M=null,v=null,b.set(0,0,0),C=0,p=F,w=je}return}Le=Le||re,Oe=Oe||Se,rt=rt||Ce,(re!==x||Le!==E)&&(i.blendEquationSeparate(ve[re],ve[Le]),x=re,E=Le),(Se!==S||Ce!==y||Oe!==M||rt!==v)&&(i.blendFuncSeparate(R[Se],R[Ce],R[Oe],R[rt]),S=Se,y=Ce,M=Oe,v=rt),(Me.equals(b)===!1||xt!==C)&&(i.blendColor(Me.r,Me.g,Me.b,xt),b.copy(Me),C=xt),p=F,w=!1}function V(F,re){F.side===yt?Xe(i.CULL_FACE):Ae(i.CULL_FACE);let Se=F.side===fn;re&&(Se=!Se),H(Se),F.blending===_a&&F.transparent===!1?B(lo):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ce=F.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),le(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(F){N!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),N=F)}function Y(F){F!==b0?(Ae(i.CULL_FACE),F!==z&&(F===rf?i.cullFace(i.BACK):F===E0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),z=F}function te(F){F!==U&&(q&&i.lineWidth(F),U=F)}function le(F,re,Se){F?(Ae(i.POLYGON_OFFSET_FILL),(k!==re||G!==Se)&&(k=re,G=Se,o.getReversed()&&(re=-re,Se=-Se),i.polygonOffset(re,Se))):Xe(i.POLYGON_OFFSET_FILL)}function fe(F){F?Ae(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function pe(F){F===void 0&&(F=i.TEXTURE0+Z-1),he!==F&&(i.activeTexture(F),he=F)}function L(F,re,Se){Se===void 0&&(he===null?Se=i.TEXTURE0+Z-1:Se=he);let Ce=ie[Se];Ce===void 0&&(Ce={type:void 0,texture:void 0},ie[Se]=Ce),(Ce.type!==F||Ce.texture!==re)&&(he!==Se&&(i.activeTexture(Se),he=Se),i.bindTexture(F,re||Ge[F]),Ce.type=F,Ce.texture=re)}function ce(){let F=ie[he];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function $(){try{i.texSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function ye(){try{i.texSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function be(){try{i.compressedTexSubImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){at("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){at("WebGLState:",F)}}function X(){try{i.texImage2D(...arguments)}catch(F){at("WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){at("WebGLState:",F)}}function me(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function we(F,re){h[F]!==re&&(i.pixelStorei(F,re),h[F]=re)}function Ie(F){ee.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function Q(F){Re.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Re.copy(F))}function se(F,re){let Se=l.get(re);Se===void 0&&(Se=new WeakMap,l.set(re,Se));let Ce=Se.get(F);Ce===void 0&&(Ce=i.getUniformBlockIndex(re,F.name),i.uniformBlockBinding(re,Ce,Ce),Se.set(F,Ce))}function Ee(F,re,Se){let Le=l.get(re).get(F);c[Le]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,Se),c[Le]=Se)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},he=null,ie={},d={},c={},f=new WeakMap,m=[],_=null,g=!1,p=null,x=null,S=null,y=null,E=null,M=null,v=null,b=new Be(0,0,0),C=0,w=!1,N=null,z=null,U=null,k=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ae,disable:Xe,bindFramebuffer:st,getBoundFramebuffer:ze,drawBuffers:tt,useProgram:lt,setBlending:B,setMaterial:V,setFlipSided:H,setCullFace:Y,setLineWidth:te,setPolygonOffset:le,setScissorTest:fe,activeTexture:pe,bindTexture:L,unbindTexture:ce,compressedTexImage2D:ue,compressedTexImage3D:ge,texImage2D:X,texImage3D:de,pixelStorei:we,getParameter:me,updateUBOMapping:se,uniformBlockBinding:Ee,texStorage2D:I,texStorage3D:T,texSubImage2D:$,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:be,scissor:Ie,viewport:Q,reset:We}}function Ib(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,u=new WeakMap,h=new Set,d,f=new WeakMap,m=new Set,_=new FinalizationRegistry(I=>m.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return g?new OffscreenCanvas(I,T):ea("canvas")}function x(I,T,X){let de=1,me=be(I);if((me.width>X||me.height>X)&&(de=X/Math.max(me.width,me.height)),de<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(de*me.width),Ie=Math.floor(de*me.height);d===void 0&&(d=p(we,Ie));let Q=T?p(we,Ie):d;return Q.width=we,Q.height=Ie,Q.getContext("2d").drawImage(I,0,0,we,Ie),Qe("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+we+"x"+Ie+")."),Q}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),I;return I}function S(I){return I.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,X,de,me,we=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;de&&(Ie=e.get("EXT_texture_norm16"),Ie||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.R16_EXT),X===i.SHORT&&Ie&&(Q=Ie.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RG16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RGB16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let se=we?hl:St.getTransfer(me);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=se===Ot?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RGBA16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(I,T){let X;return I?T===null||T===ts||T===ho?X=i.DEPTH24_STENCIL8:T===Kn?X=i.DEPTH32F_STENCIL8:T===ya&&(X=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ts||T===ho?X=i.DEPTH_COMPONENT24:T===Kn?X=i.DEPTH_COMPONENT32F:T===ya&&(X=i.DEPTH_COMPONENT16),X}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==An?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),_.register(I,T,T)}function w(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),_.unregister(T))}function N(I){U(I.target)}function z(I){k(I.target)}function U(I){I.removeEventListener("dispose",N),w(I),Z(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function k(I){I.removeEventListener("dispose",z),w(I),ne(I)}function G(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):U(T))}m.clear(),h.clear()}function Z(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,de=f.get(X);if(de){let me=de[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&q(I),Object.keys(de).length===0&&f.delete(X)}n.remove(I)}function q(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let X=I.source,de=f.get(X);delete de[T.__cacheKey],o.memory.textures--}function ne(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&U(X),I.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(T.__webglFramebuffer[me]))for(let we=0;we<T.__webglFramebuffer[me].length;we++)i.deleteFramebuffer(T.__webglFramebuffer[me][we]);else i.deleteFramebuffer(T.__webglFramebuffer[me]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[me])}else{if(Array.isArray(T.__webglFramebuffer))for(let me=0;me<T.__webglFramebuffer.length;me++)i.deleteFramebuffer(T.__webglFramebuffer[me]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let me=0;me<T.__webglColorRenderbuffer.length;me++)T.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[me]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let de=I.textures;for(let me=0,we=de.length;me<we;me++){let Ie=n.get(de[me]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(de[me])}n.remove(I)}let J=0;function he(){J=0}function ie(){return J}function _e(I){J=I}function et(){let I=J;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,I}function ee(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Re(I,T){let X=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let de=I.image;if(de===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function De(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){B(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Ge(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){B(X,I,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function Ae(I,T){let X=n.get(I);if(I.version>0&&X.__version!==I.version){V(X,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Xe={[wn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},st={[jt]:i.NEAREST,[va]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Nu]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},ze={[J0]:i.NEVER,[Af]:i.ALWAYS,[j0]:i.LESS,[Tf]:i.LEQUAL,[Q0]:i.EQUAL,[wf]:i.GEQUAL,[eg]:i.GREATER,[tg]:i.NOTEQUAL};function tt(I,T){let X=T.magFilter,de=T.minFilter;if(T.type===Kn&&T.format!==ms&&T.format!==Es&&e.has("OES_texture_float_linear")===!1&&((X!==jt||de!==jt&&de!==va)&&Fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=jt,de=de!==jt&&de!==An&&T.mipmaps.length>0?va:jt),i.texParameteri(I,i.TEXTURE_WRAP_S,Xe[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Xe[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Xe[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,st[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,st[de]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Gl&&T.minFilter!==bs||T.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function lt(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",N),C(T));let de=T.source,me=f.get(de);me===void 0&&(me={},f.set(de,me));let we=ee(T);if(we!==I.__cacheKey){me[we]===void 0&&(me[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),me[we].usedTimes++;let Ie=me[I.__cacheKey];Ie!==void 0&&(me[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&q(T)),I.__cacheKey=we,I.__webglTexture=me[we].texture}return X}function ve(I,T,X){return Math.floor(Math.floor(I/X)/T)}function R(I,T,X,de){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,de,T.data);else{we.sort((We,F)=>We.start-F.start);let Ie=0;for(let We=1;We<we.length;We++){let F=we[Ie],re=we[We],Se=F.start+F.count,Ce=ve(re.start,T.width,4),Le=ve(F.start,T.width,4);re.start<=Se+1&&Ce===Le&&ve(re.start+re.count-1,T.width,4)===Ce?F.count=Math.max(F.count,re.start+re.count-F.start):(++Ie,we[Ie]=re)}we.length=Ie+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let We=0,F=we.length;We<F;We++){let re=we[We],Se=Math.floor(re.start/4),Ce=Math.ceil(re.count/4),Le=Se%T.width,Oe=Math.floor(Se/T.width),rt=Ce,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Le,Oe,rt,Me,X,de,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function B(I,T,X){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let me=lt(I,T),we=T.source;t.bindTexture(de,I.__webglTexture,i.TEXTURE0+X);let Ie=n.get(we);if(we.version!==Ie.__version||me===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Me=St.getPrimaries(St.workingColorSpace),xt=T.colorSpace===ir?null:St.getPrimaries(T.colorSpace),je=T.colorSpace===ir||Me===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=x(T.image,!1,s.maxTextureSize);se=ae(T,se);let Ee=r.convert(T.format,T.colorSpace),We=r.convert(T.type),F=M(T.internalFormat,Ee,We,T.normalized,T.colorSpace,T.isVideoTexture);tt(de,T);let re,Se=T.mipmaps,Ce=T.isVideoTexture!==!0,Le=Ie.__version===void 0||me===!0,Oe=we.dataReady,rt=b(T,se);if(T.isDepthTexture)F=v(T.format===Es,T.type),Le&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,F,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,F,se.width,se.height,0,Ee,We,null));else if(T.isDataTexture)if(Se.length>0){Ce&&Le&&t.texStorage2D(i.TEXTURE_2D,rt,F,Se[0].width,Se[0].height);for(let Me=0,xt=Se.length;Me<xt;Me++)re=Se[Me],Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ee,We,re.data):t.texImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,Ee,We,re.data);T.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(i.TEXTURE_2D,rt,F,se.width,se.height),Oe&&R(T,se,Ee,We)):t.texImage2D(i.TEXTURE_2D,0,F,se.width,se.height,0,Ee,We,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,F,Se[0].width,Se[0].height,se.depth);for(let Me=0,xt=Se.length;Me<xt;Me++)if(re=Se[Me],T.format!==ki)if(Ee!==null)if(Ce){if(Oe)if(T.layerUpdates.size>0){let je=Of(re.width,re.height,T.format,T.type);for(let ke of T.layerUpdates){let vt=re.data.subarray(ke*je/re.data.BYTES_PER_ELEMENT,(ke+1)*je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ke,re.width,re.height,1,Ee,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,se.depth,Ee,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,F,re.width,re.height,se.depth,0,re.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,se.depth,Ee,We,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,F,re.width,re.height,se.depth,0,Ee,We,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(i.TEXTURE_2D,rt,F,Se[0].width,Se[0].height);for(let Me=0,xt=Se.length;Me<xt;Me++)re=Se[Me],T.format!==ki?Ee!==null?Ce?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ee,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,re.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ee,We,re.data):t.texImage2D(i.TEXTURE_2D,Me,F,re.width,re.height,0,Ee,We,re.data)}else if(T.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,F,se.width,se.height,se.depth),Oe)if(T.layerUpdates.size>0){let Me=Of(se.width,se.height,T.format,T.type);for(let xt of T.layerUpdates){let je=se.data.subarray(xt*Me/se.data.BYTES_PER_ELEMENT,(xt+1)*Me/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,se.width,se.height,1,Ee,We,je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Ee,We,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,se.width,se.height,se.depth,0,Ee,We,se.data);else if(T.isData3DTexture)Ce?(Le&&t.texStorage3D(i.TEXTURE_3D,rt,F,se.width,se.height,se.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Ee,We,se.data)):t.texImage3D(i.TEXTURE_3D,0,F,se.width,se.height,se.depth,0,Ee,We,se.data);else if(T.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(i.TEXTURE_2D,rt,F,se.width,se.height);else{let Me=se.width,xt=se.height;for(let je=0;je<rt;je++)t.texImage2D(i.TEXTURE_2D,je,F,Me,xt,0,Ee,We,null),Me>>=1,xt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Me=i.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==Me){Me.appendChild(se),h.add(T),Me.onpaint=vt=>{let gn=vt.changedElements;for(let Yi of h)gn.includes(Yi.image)&&(Yi.needsUpdate=!0)},Me.requestPaint();return}let xt;try{xt=Me.getElementImageDefaultSize(se)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;Me.requestPaint();return}let je=Math.ceil(xt.width),ke=Math.ceil(xt.height);if(je===0||ke===0)return;(Le||I.__width!==je||I.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=je,I.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:je,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ce&&Le){let Me=be(Se[0]);t.texStorage2D(i.TEXTURE_2D,rt,F,Me.width,Me.height)}for(let Me=0,xt=Se.length;Me<xt;Me++)re=Se[Me],Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ee,We,re):t.texImage2D(i.TEXTURE_2D,Me,F,Ee,We,re);T.generateMipmaps=!1}else if(Ce){if(Le){let Me=be(se);t.texStorage2D(i.TEXTURE_2D,rt,F,Me.width,Me.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,We,se)}else t.texImage2D(i.TEXTURE_2D,0,F,Ee,We,se);S(T)&&T.mipmapsAutoUpdate===!0&&y(de),Ie.__version=we.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function V(I,T,X){if(T.image.length!==6)return;let de=lt(I,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let we=n.get(me);if(me.version!==we.__version||de===!0){t.activeTexture(i.TEXTURE0+X);let Ie=St.getPrimaries(St.workingColorSpace),Q=T.colorSpace===ir?null:St.getPrimaries(T.colorSpace),se=T.colorSpace===ir||Ie===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ee=T.isCompressedTexture||T.image[0].isCompressedTexture,We=T.image[0]&&T.image[0].isDataTexture,F=[];for(let ke=0;ke<6;ke++)!Ee&&!We?F[ke]=x(T.image[ke],!0,s.maxCubemapSize):F[ke]=We?T.image[ke].image:T.image[ke],F[ke]=ae(T,F[ke]);let re=F[0],Se=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),Le=M(T.internalFormat,Se,Ce,T.normalized,T.colorSpace),Oe=T.isVideoTexture!==!0,rt=we.__version===void 0||de===!0,Me=me.dataReady,xt=b(T,re);tt(i.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(Le=v(T.format===Es,T.type),rt)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Le,re.width,re.height,0,Se,Ce,null)}else if(Ee){Oe&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Le,re.width,re.height);for(let ke=0;ke<6;ke++){je=F[ke].mipmaps;for(let vt=0;vt<je.length;vt++){let gn=je[vt];T.format!==ki?Se!==null?Oe?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,gn.width,gn.height,Se,gn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,Le,gn.width,gn.height,0,gn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,gn.width,gn.height,Se,Ce,gn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,Le,gn.width,gn.height,0,Se,Ce,gn.data)}}}else{if(je=T.mipmaps,Oe&&rt){je.length>0&&xt++;let ke=be(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Le,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(We){Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,F[ke].width,F[ke].height,Se,Ce,F[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Le,F[ke].width,F[ke].height,0,Se,Ce,F[ke].data);for(let vt=0;vt<je.length;vt++){let Yi=je[vt].image[ke].image;Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,Yi.width,Yi.height,Se,Ce,Yi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,Le,Yi.width,Yi.height,0,Se,Ce,Yi.data)}}else{Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Se,Ce,F[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Le,Se,Ce,F[ke]);for(let vt=0;vt<je.length;vt++){let gn=je[vt];Oe?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,Se,Ce,gn.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,Le,Se,Ce,gn.image[ke])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=me.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function H(I,T,X,de,me,we){let Ie=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),se=M(X.internalFormat,Ie,Q,X.normalized,X.colorSpace),Ee=n.get(T),We=n.get(X);if(We.__renderTarget=T,!Ee.__hasExternalTextures){let F=Math.max(1,T.width>>we),re=Math.max(1,T.height>>we);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,we,se,F,re,T.depth,0,Ie,Q,null):t.texImage2D(me,we,se,F,re,0,Ie,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,me,We.__webglTexture,0,ge(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,me,We.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let de=T.depthTexture,me=de&&de.isDepthTexture?de.type:null,we=v(T.stencilBuffer,me),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(T),we,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(T),we,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,we,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let de=T.textures;for(let me=0;me<de.length;me++){let we=de[me],Ie=r.convert(we.format,we.colorSpace),Q=r.convert(we.type),se=M(we.internalFormat,Ie,Q,we.normalized,we.colorSpace);$(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(T),se,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(I,T,X){let de=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(T.depthTexture);me.__renderTarget=T;let we=de?T.depthTexture.image[0]:T.depthTexture.image;(!me.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),de?Ae(T.depthTexture,0):Re(T.depthTexture,0);let Ie=me.__webglTexture,Q=ge(T),se=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Ee=T.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ms)$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,Ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,Ie,0);else if(T.depthTexture.format===Es)$(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,se,Ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,se,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let de=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",me)};de.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=de}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let de=0;de<6;de++)te(T.__webglFramebuffer[de],I,de);else I.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],I,0):te(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=i.createRenderbuffer(),Y(T.__webglDepthbuffer[de],I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Y(T.__webglDepthbuffer,I,!1);else{let me=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(I,T,X){let de=n.get(I);T!==void 0&&H(de.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&le(I)}function pe(I){let T=I.texture,X=n.get(I),de=n.get(T);I.addEventListener("dispose",z),C(I);let me=I.textures,we=I.isWebGLCubeRenderTarget===!0,Ie=me.length>1;if(Ie||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,o.memory.textures++),we){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let se=0;se<T.mipmaps.length;se++)X.__webglFramebuffer[Q][se]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let Q=0,se=me.length;Q<se;Q++){let Ee=n.get(me[Q]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&$(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<me.length;Q++){let se=me[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let Ee=r.convert(se.format,se.colorSpace),We=r.convert(se.type),F=M(se.internalFormat,Ee,We,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),re=ge(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),tt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)H(X.__webglFramebuffer[Q][se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else H(X.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let Q=0,se=me.length;Q<se;Q++){let Ee=me[Q],We=n.get(Ee),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,We.__webglTexture),tt(F,Ee),H(X.__webglFramebuffer,I,Ee,i.COLOR_ATTACHMENT0+Q,F,0),S(Ee)&&y(F)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,de.__webglTexture),tt(Q,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)H(X.__webglFramebuffer[se],I,T,i.COLOR_ATTACHMENT0,Q,se);else H(X.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Q,0);S(T)?y(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&le(I)}function L(I){let T=I.textures;for(let X=0,de=T.length;X<de;X++){let me=T[X];if(S(me)&&me.mipmapsAutoUpdate===!0){let we=E(I),Ie=n.get(me).__webglTexture;t.bindTexture(we,Ie),y(we),t.unbindTexture()}}}let ce=[];function ue(I){if(I.samples>0){if($(I)===!1){let T=I.textures,X=I.width,de=I.height,me=i.COLOR_BUFFER_BIT,we=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),Q=T.length>1;if(Q)for(let Ee=0;Ee<T.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<T.length;Ee++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let We=n.get(T[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,X,de,0,0,X,de,me,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Ee),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ce.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Ee=0;Ee<T.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let We=n.get(T[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function ge(I){return Math.min(s.maxSamples,I.samples)}function $(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function ae(I,T){let X=I.colorSpace,de=I.format,me=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==oi&&X!==ir&&(St.getTransfer(X)===Ot?(de!==ki||me!==pi)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),T}function be(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=he,this.getTextureUnits=ie,this.setTextureUnits=_e,this.setTexture2D=Re,this.setTexture2DArray=De,this.setTexture3D=Ge,this.setTextureCube=Ae,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=H,this.useMultisampledRTT=$,this.dispose=G}function Pb(i,e){function t(n,s=ir){let r,o=St.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Uu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_f)return i.BYTE;if(n===vf)return i.SHORT;if(n===ya)return i.UNSIGNED_SHORT;if(n===Du)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Ei)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===bf)return i.RGB;if(n===ki)return i.RGBA;if(n===ms)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===Ou)return i.RED;if(n===Bu)return i.RED_INTEGER;if(n===br)return i.RG;if(n===zu)return i.RG_INTEGER;if(n===ku)return i.RGBA_INTEGER;if(n===Wl||n===Xl||n===ql||n===Yl)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ql)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hu||n===Vu||n===Gu||n===Wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xu||n===qu||n===Yu||n===Zu||n===$u||n===Zl||n===Ku)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xu||n===qu)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zu)return r.COMPRESSED_R11_EAC;if(n===$u)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zl)return r.COMPRESSED_RG11_EAC;if(n===Ku)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ju||n===ju||n===Qu||n===eh||n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===uh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ju)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ju)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qu)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===dh||n===fh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hh)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===$l||n===gh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zn({vertexShader:Lb,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zf=class extends gs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new Yf,p={},x=t.getContextAttributes(),S=null,y=null,E=[],M=[],v=new xe,b=null,C=null,w=new Tn;w.viewport=new At;let N=new Tn;N.viewport=new At;let z=[w,N],U=new Lu,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ia,E[ee]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ia,E[ee]=Re),Re.getGripSpace()},this.getHand=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ia,E[ee]=Re),Re.getHandSpace()};function Z(ee){let Re=M.indexOf(ee.inputSource);if(Re===-1)return;let De=E[Re];De!==void 0&&(De.update(ee.inputSource,ee.frame,l||o),De.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ne);for(let ee=0;ee<E.length;ee++){let Re=M[ee];Re!==null&&(M[ee]=null,E[ee].disconnect(Re))}k=null,G=null,g.reset();for(let ee in p)delete p[ee];if(e.setRenderTarget(S),f=null,d=null,h=null,s=null,y=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),C!==null){let ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,Ge=null,Ae=null;x.depth&&(Ae=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=x.stencil?Es:ms,Ge=x.stencil?ho:ts);let Xe={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yi(d.textureWidth,d.textureHeight,{format:ki,type:pi,depthTexture:new Ks(d.textureWidth,d.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne(ee){for(let Re=0;Re<ee.removed.length;Re++){let De=ee.removed[Re],Ge=M.indexOf(De);Ge>=0&&(M[Ge]=null,E[Ge].disconnect(De))}for(let Re=0;Re<ee.added.length;Re++){let De=ee.added[Re],Ge=M.indexOf(De);if(Ge===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=M.length){M.push(De),Ge=Xe;break}else if(M[Xe]===null){M[Xe]=De,Ge=Xe;break}if(Ge===-1)break}let Ae=E[Ge];Ae&&Ae.connect(De)}}function J(ee,Re){Re===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Re.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Re=ee.near,De=ee.far;g.texture!==null&&(g.depthNear>0&&(Re=g.depthNear),g.depthFar>0&&(De=g.depthFar)),U.near=N.near=w.near=Re,U.far=N.far=w.far=De,(k!==U.near||G!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,G=U.far),U.layers.mask=ee.layers.mask|6,w.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ge=ee.parent,Ae=U.cameras;J(U,Ge);for(let Xe=0;Xe<Ae.length;Xe++)J(Ae[Xe],Ge);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),he(ee,U,Ge)};function he(ee,Re,De){De===null?ee.matrix.copy(Re.matrixWorld):(ee.matrix.copy(De.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Re.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Re.projectionMatrix),ee.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=$r*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(ee){return p[ee]};let ie=null;function _e(ee,Re){if(u=Re.getViewerPose(l||o),m=Re,u!==null){let De=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ge=!1;De.length!==U.cameras.length&&(U.cameras.length=0,Ge=!0);for(let ze=0;ze<De.length;ze++){let tt=De[ze],lt=null;if(f!==null)lt=f.getViewport(tt);else{let R=h.getViewSubImage(d,tt);lt=R.viewport,ze===0&&(e.setRenderTargetTextures(y,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(y))}let ve=z[ze];ve===void 0&&(ve=new Tn,ve.layers.enable(ze),ve.viewport=new At,z[ze]=ve),ve.matrix.fromArray(tt.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(tt.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(lt.x,lt.y,lt.width,lt.height),ze===0&&(U.matrix.copy(ve.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ge===!0&&U.cameras.push(ve)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let ze=h.getDepthInformation(De[0]);ze&&ze.isValid&&ze.texture&&g.init(ze,s.renderState)}if(Ae&&Ae.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<De.length;ze++){let tt=De[ze].camera;if(tt){let lt=p[tt];lt||(lt=new bl,p[tt]=lt);let ve=h.getCameraImage(tt);lt.sourceTexture=ve}}}}for(let De=0;De<E.length;De++){let Ge=M[De],Ae=E[De];Ge!==null&&Ae!==void 0&&Ae.update(Ge,Re,l||o)}ie&&ie(ee,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),m=null}let et=new Fg;et.setAnimationLoop(_e),this.setAnimationLoop=function(ee){ie=ee},this.dispose=function(){}}},Db=new mt,qg=new pt;qg.set(-1,0,0,0,1,0,0,0,1);function Ub(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Df(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,S,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fb(i,e,t,n){let s={},r={};function o(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,S){let y=s[x.id];y===void 0&&(m(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",g));let E=S.program;n.updateUBOMapping(x,E);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let S=i.createBuffer(),y=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],y=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,v=y.length;M<v;M++){let b=y[M];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)u(b[C],M,C,E);else u(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,E){if(d(x,S,y,E)===!0){let M=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let C=0;C<v.length;C++){let w=v[C],N=_(w,!0);h(w,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function h(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function d(x,S,y,E){let M=x.value,v=S+"_"+y;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let b=E[v],C=!1;for(let w=0;w<M.length;w++)f(M[w],b,w)===!0&&(C=!0);return C}return f(M,E,v)}function f(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let E=S[y];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let S=x.uniforms,y=0,E=16;for(let v=0,b=S.length;v<b;v++){let C=Array.isArray(S[v])?S[v]:[S[v]];for(let w=0,N=C.length;w<N;w++){let z=C[w],U=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(S[v])||Array.isArray(z.value),G=y;for(let q=0,ne=U.length;q<ne;q++){let J=U[q],he=_(J,k),ie=y%E,_e=ie%he.boundary,et=ie+_e;y+=_e,et!==0&&E-et<he.storage&&(y+=E-et),q===0&&(G=y),y+=he.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((y-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let M=y%E;return M>0&&(y+=E-M),x.__size=y,x.__cache={},this}function _(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var Ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function Bb(){return Ts===null&&(Ts=new ca(Ob,16,16,br,Ei),Ts.name="DFG_LUT",Ts.minFilter=An,Ts.magFilter=An,Ts.wrapS=Di,Ts.wrapT=Di,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Eh=class{constructor(e={}){let{canvas:t=ng(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=f,g=new Set([ku,zu,Bu]),p=new Set([pi,ts,ya,ho,Uu,Fu]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ms,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,N=!1,z=null,U=null,k=null,G=null;this._outputColorSpace=dn;let Z=0,q=0,ne=null,J=-1,he=null,ie=new At,_e=new At,et=null,ee=new Be(0),Re=0,De=t.width,Ge=t.height,Ae=1,Xe=null,st=null,ze=new At(0,0,De,Ge),tt=new At(0,0,De,Ge),lt=!1,ve=new vr,R=new mu,B=!1,V=!1,H=new mt,Y=new D,te=new At,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function pe(){return ne===null?Ae:1}let L=n;function ce(A,W){return t.getContext(A,W)}let ue,ge,$,ye,ae,be,I,T,X,de,me,we,Ie,Q,se,Ee,We,F,re,Se,Ce,Le,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ke,!1),L===null){let W="webgl2";if(L=ce(W,A),L===null)throw ce(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(A){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),at("WebGLRenderer: "+A.message),A}function rt(){ue=new $S(L),ue.init(),Ce=new Pb(L,ue),ge=new BS(L,ue,e,Ce),$=new Cb(L,ue),ge.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),U=L.createFramebuffer(),k=L.createFramebuffer(),G=L.createFramebuffer(),ye=new jS(L),ae=new mb,be=new Ib(L,ue,$,ae,ge,Ce,ye),I=new ZS(w),T=new J_(L),Le=new FS(L,T),X=new KS(L,T,ye,Le),de=new eM(L,X,T,Le,ye),F=new QS(L,ge,be),se=new zS(ae),me=new pb(w,I,ue,ge,Le,se),we=new Ub(w,ae),Ie=new xb,Q=new bb(ue),We=new US(w,I,$,de,m,c),Ee=new Rb(w,de,ge),Oe=new Fb(L,ye,ge,$),re=new OS(L,ue,ye),Se=new JS(L,ue,ye),ye.programs=me.programs,w.capabilities=ge,w.extensions=ue,w.properties=ae,w.renderLists=Ie,w.shadowMap=Ee,w.state=$,w.info=ye}_!==pi&&(C=new nM(_,t.width,t.height,a,s,r));let Me=new Zf(w,L);this.xr=Me,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A===void 0||A===Ae||(Ae=A,this.setSize(De,Ge,!1))},this.getSize=function(A){return A.set(De,Ge)},this.setSize=function(A,W,oe=!0){if(Me.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}De=A,Ge=W,t.width=Math.floor(A*Ae),t.height=Math.floor(W*Ae),oe===!0&&(t.style.width=A+"px",t.style.height=W+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(De*Ae,Ge*Ae).floor()},this.setDrawingBufferSize=function(A,W,oe){De=A,Ge=W,Ae=oe,t.width=Math.floor(A*oe),t.height=Math.floor(W*oe),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(_===pi){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ie)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,W,oe,K){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,W,oe,K),$.viewport(ie.copy(ze).multiplyScalar(pe()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,W,oe,K){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,W,oe,K),$.scissor(_e.copy(tt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){$.setScissorTest(lt=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,oe=!0){let K=0;if(A){let j=!1;if(ne!==null){let Ue=ne.texture.format;j=g.has(Ue)}if(j){let Ue=ne.texture.type,Ze=p.has(Ue),Fe=We.getClearColor(),qe=We.getClearAlpha(),nt=Fe.r,ct=Fe.g,Et=Fe.b;Ze?(x[0]=nt,x[1]=ct,x[2]=Et,x[3]=qe,L.clearBufferuiv(L.COLOR,0,x)):(S[0]=nt,S[1]=ct,S[2]=Et,S[3]=qe,L.clearBufferiv(L.COLOR,0,S))}else K|=L.COLOR_BUFFER_BIT}W&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),C!==null&&C.dispose(),We.dispose(),Ie.dispose(),Q.dispose(),be.dispose(),ae.dispose(),I.dispose(),de.dispose(),X.dispose(),Le.dispose(),Oe.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",mm),Me.removeEventListener("sessionend",gm),zr.stop()};function xt(A){A.preventDefault(),dl("WebGLRenderer: Context Lost."),N=!0}function je(){dl("WebGLRenderer: Context Restored."),N=!1;let A=ye.autoReset,W=Ee.enabled,oe=Ee.autoUpdate,K=Ee.needsUpdate,j=Ee.type;rt(),ye.autoReset=A,Ee.enabled=W,Ee.autoUpdate=oe,Ee.needsUpdate=K,Ee.type=j}function ke(A){at("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vt(A){let W=A.target;W.removeEventListener("dispose",vt),gn(W)}function gn(A){Yi(A),ae.remove(A)}function Yi(A){let W=ae.get(A).programs;W!==void 0&&(W.forEach(function(oe){me.releaseProgram(oe)}),(A.isShaderMaterial||A.isNodeMaterial)&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,oe,K,j,Ue){W===null&&(W=le);let Ze=j.isMesh&&j.matrixWorld.determinantAffine()<0,Fe=x1(A,W,oe,K,j);$.setMaterial(K,Ze);let qe=oe.index,nt=1;if(K.wireframe===!0){if(qe=X.getWireframeAttribute(oe),qe===void 0)return;nt=2}let ct=oe.drawRange,Et=oe.attributes.position,Ke=ct.start*nt,bt=(ct.start+ct.count)*nt;Ue!==null&&(Ke=Math.max(Ke,Ue.start*nt),bt=Math.min(bt,(Ue.start+Ue.count)*nt)),qe!==null?(Ke=Math.max(Ke,0),bt=Math.min(bt,qe.count)):Et!=null&&(Ke=Math.max(Ke,0),bt=Math.min(bt,Et.count));let hn=bt-Ke;if(hn<0||hn===1/0)return;Le.setup(j,K,Fe,oe,qe);let Jt,Vt=re;if(qe!==null&&(Jt=T.get(qe),Vt=Se,Vt.setIndex(Jt)),j.isMesh)K.wireframe===!0?($.setLineWidth(K.wireframeLinewidth*pe()),Vt.setMode(L.LINES)):Vt.setMode(L.TRIANGLES);else if(j.isLine){let Vn=K.linewidth;Vn===void 0&&(Vn=1),$.setLineWidth(Vn*pe()),j.isLineSegments?Vt.setMode(L.LINES):j.isLineLoop?Vt.setMode(L.LINE_LOOP):Vt.setMode(L.LINE_STRIP)}else j.isPoints?Vt.setMode(L.POINTS):j.isSprite&&Vt.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Vt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Vn=j._multiDrawStarts,$e=j._multiDrawCounts,si=j._multiDrawCount,Lt=qe?T.get(qe).bytesPerElement:1,kr=ae.get(K).currentProgram.getUniforms();for(let Gn=0;Gn<si;Gn++)kr.setValue(L,"_gl_DrawID",Gn),Vt.render(Vn[Gn]/Lt,$e[Gn])}else if(j.isInstancedMesh)Vt.renderInstances(Ke,hn,j.count);else if(oe.isInstancedBufferGeometry){let Vn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,$e=Math.min(oe.instanceCount,Vn);Vt.renderInstances(Ke,hn,$e)}else Vt.render(Ke,hn)};function pm(A,W,oe,K){z!==null&&A.isNodeMaterial&&z.setObject(K,A),B===!0&&se.setState(A,oe,!1),A.transparent===!0&&A.side===yt&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,qa(A,W,K),A.side=Ss,A.needsUpdate=!0,qa(A,W,K),A.side=yt):qa(A,W,K)}this.compile=function(A,W,oe=null){oe===null&&(oe=A),z!==null&&z.renderStart(A,W,oe),M=Q.get(oe),M.init(W),b.push(M),oe.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),A!==oe&&A.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),V=this.localClippingEnabled,B=se.init(this.clippingPlanes,V),B===!0&&se.setGlobalState(this.clippingPlanes,W),z!==null&&Ee.render(M.state.shadowsArray,oe,W);let K=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ue=j.material;if(Ue)if(Array.isArray(Ue))for(let Ze=0;Ze<Ue.length;Ze++){let Fe=Ue[Ze];pm(Fe,oe,W,j),K.add(Fe)}else pm(Ue,oe,W,j),K.add(Ue)}),M=b.pop(),z!==null&&z.renderEnd(),K},this.compileAsync=function(A,W,oe=null){let K=this.compile(A,W,oe);return new Promise(j=>{function Ue(){if(K.forEach(function(Ze){let qe=ae.get(Ze).currentProgram;(qe===void 0||qe.isReady())&&K.delete(Ze)}),K.size===0){j(A);return}setTimeout(Ue,10)}ue.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let hd=null;function m1(A){hd&&hd(A)}function mm(){zr.stop()}function gm(){zr.start()}let zr=new Fg;zr.setAnimationLoop(m1),typeof self<"u"&&zr.setContext(self),this.setAnimationLoop=function(A){hd=A,Me.setAnimationLoop(A),A===null?zr.stop():zr.start()},Me.addEventListener("sessionstart",mm),Me.addEventListener("sessionend",gm),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(A,W);let oe=Me.enabled===!0&&Me.isPresenting===!0,K=C!==null&&(ne===null||oe)&&C.begin(w,ne);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(W),W=Me.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,W,ne),M=Q.get(A,b.length),M.init(W),M.state.textureUnits=be.getTextureUnits(),b.push(M),H.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?R.setFromArrayCamera(W):ve.setFromProjectionMatrix(H,Ui,W.reversedDepth),V=this.localClippingEnabled,B=se.init(this.clippingPlanes,V),E=Ie.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Ze=w.xr.getDepthSensingMesh();Ze!==null&&dd(Ze,W,-1/0,w.sortObjects)}dd(A,W,0,w.sortObjects),E.finish(),z!==null&&z.updateLights(M.state.lightsArray),w.sortObjects===!0&&E.sort(Xe,st),fe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,fe&&We.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),B===!0&&se.beginShadows();let j=M.state.shadowsArray;if(Ee.render(j,A,W),B===!0&&se.endShadows(),(K&&C.hasRenderPass())===!1){let Ze=E.opaque,Fe=E.transmissive;if(M.setupLights(),W.isArrayCamera){let qe=W.cameras;if(Fe.length>0)for(let nt=0,ct=qe.length;nt<ct;nt++){let Et=qe[nt];_m(Ze,Fe,A,Et)}fe&&We.render(A);for(let nt=0,ct=qe.length;nt<ct;nt++){let Et=qe[nt];xm(E,A,Et,Et.viewport)}}else Fe.length>0&&_m(Ze,Fe,A,W),fe&&We.render(A),xm(E,A,W)}ne!==null&&q===0&&(be.updateMultisampleRenderTarget(ne),be.updateRenderTargetMipmap(ne)),K&&C.end(w),A.isScene===!0&&A.onAfterRender(w,A,W),Le.resetDefaultState(),J=-1,he=null,b.pop(),b.length>0?(M=b[b.length-1],be.setTextureUnits(M.state.textureUnits),B===!0&&se.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,z!==null&&z.renderEnd()};function dd(A,W,oe,K){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Ze=W.isArrayCamera?R:ve;if(!A.frustumCulled||A.intersectsFrustum(Ze)){K&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);let Fe=de.update(A),qe=A.material;qe.visible&&E.push(A,Fe,qe,oe,te.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Ze=W.isArrayCamera?R:ve;if(!A.frustumCulled||A.intersectsFrustum(Ze)){let Fe=de.update(A),qe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),te.copy(Fe.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(qe)){let nt=Fe.groups;for(let ct=0,Et=nt.length;ct<Et;ct++){let Ke=nt[ct],bt=qe[Ke.materialIndex];bt&&bt.visible&&E.push(A,Fe,bt,oe,te.z,Ke,W)}}else qe.visible&&E.push(A,Fe,qe,oe,te.z,null,W)}}}let Ue=A.children;for(let Ze=0,Fe=Ue.length;Ze<Fe;Ze++)dd(Ue[Ze],W,oe,K)}function xm(A,W,oe,K){let{opaque:j,transmissive:Ue,transparent:Ze}=A;M.setupLightsView(oe),B===!0&&se.setGlobalState(w.clippingPlanes,oe),K&&$.viewport(ie.copy(K)),j.length>0&&vc(j,W,oe),Ue.length>0&&vc(Ue,W,oe),Ze.length>0&&vc(Ze,W,oe),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function _m(A,W,oe,K){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[K.id]===void 0){let Ke=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[K.id]=new yi(1,1,{generateMipmaps:!0,type:Ke?Ei:pi,minFilter:bs,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[K.id],Ze=K.viewport||ie;Ue.setSize(Ze.z*w.transmissionResolutionScale,Ze.w*w.transmissionResolutionScale);let Fe=w.getRenderTarget(),qe=w.getActiveCubeFace(),nt=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(ee),Re=w.getClearAlpha(),Re<1&&w.setClearColor(16777215,.5),w.clear(),fe&&We.render(oe);let ct=w.toneMapping;w.toneMapping=Ms;let Et=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),M.setupLightsView(K),B===!0&&se.setGlobalState(w.clippingPlanes,K),vc(A,oe,K),be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let bt=0,hn=W.length;bt<hn;bt++){let Jt=W[bt],{object:Vt,geometry:Vn,material:$e,group:si}=Jt;if($e.side===yt&&Vt.layers.test(K.layers)){let Lt=$e.side;$e.side=fn,$e.needsUpdate=!0,vm(Vt,oe,K,Vn,$e,si),$e.side=Lt,$e.needsUpdate=!0,Ke=!0}}Ke===!0&&(be.updateMultisampleRenderTarget(Ue),be.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Fe,qe,nt),w.setClearColor(ee,Re),Et!==void 0&&(K.viewport=Et),w.toneMapping=ct}function vc(A,W,oe){let K=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ue=A.length;j<Ue;j++){let Ze=A[j],{object:Fe,geometry:qe,group:nt}=Ze,ct=Ze.material;ct.allowOverride===!0&&K!==null&&(ct=K),Fe.layers.test(oe.layers)&&vm(Fe,W,oe,qe,ct,nt)}}function vm(A,W,oe,K,j,Ue){z!==null&&j.isNodeMaterial&&z.setObject(A,j),A.onBeforeRender(w,W,oe,K,j,Ue),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(w,W,oe,K,A,Ue),j.transparent===!0&&j.side===yt&&j.forceSinglePass===!1?(j.side=fn,j.needsUpdate=!0,w.renderBufferDirect(oe,W,K,j,A,Ue),j.side=Ss,j.needsUpdate=!0,w.renderBufferDirect(oe,W,K,j,A,Ue),j.side=yt):w.renderBufferDirect(oe,W,K,j,A,Ue),A.onAfterRender(w,W,oe,K,j,Ue)}function ym(A){let W=0;for(let oe of A)oe.texture!==null&&W++;return W}function qa(A,W,oe){W.isScene!==!0&&(W=le);let K=ae.get(A),j=M.state.lights,Ue=M.state.shadowsArray,Ze=j.state.version,Fe=me.getParameters(A,j.state,Ue,W,oe,M.state.lightProbeGridArray),qe=me.getProgramCacheKey(Fe),nt=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=I.get(A.envMap||K.environment,ct),K.envMapRotation=K.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",vt),nt=new Map,K.programs=nt,K.programVariants=new Map);let Et=nt.get(qe);if(Et!==void 0){if(K.currentProgram===Et&&K.lightsStateVersion===Ze)return Mm(A,Fe),Et}else Fe.uniforms=me.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,oe,Fe),A.onBeforeCompile(Fe,w),Et=me.acquireProgram(Fe,qe),nt.set(qe,Et),K.uniforms=Fe.uniforms;let Ke=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=se.uniform),Mm(A,Fe),K.needsLights=v1(A),K.lightsStateVersion=Ze,K.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=ym(M.state.lightProbeGridArray),K.currentProgram=Et,K.uniformsList=null,Et}function g1(A,W,oe,K,j){let Ue=ae.get(A),Ze=Ue.currentProgram.id+","+K+","+j,Fe=Ue.programVariants.get(Ze);return Fe===void 0?(Fe=qa(A,W,oe),Ue.programVariants.set(Ze,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=K,Ue.toneMapping=j),Fe}function Sm(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Ma.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Mm(A,W){let oe=ae.get(A);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function x1(A,W,oe,K,j){W.isScene!==!0&&(W=le),be.resetTextureUnits();let Ue=W.fog,Ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Fe=ne===null?w.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:St.workingColorSpace,qe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,nt=I.get(K.envMap||Ze,qe),ct=K.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Et=!!oe.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ke=!!oe.morphAttributes.position,bt=!!oe.morphAttributes.normal,hn=!!oe.morphAttributes.color,Jt=Ms;K.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Jt=w.toneMapping);let Vt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Vn=Vt!==void 0?Vt.length:0,$e=ae.get(K),si=M.state.lights;if(B===!0&&(V===!0||A!==he)){let sn=A===he&&K.id===J;se.setState(K,A,sn)}let Lt=!1,kr=!1;K.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==si.state.version||j.isBatchedMesh&&$e.batching===!1||!j.isBatchedMesh&&$e.batching===!0||j.isBatchedMesh&&$e.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&$e.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&$e.instancing===!1||!j.isInstancedMesh&&$e.instancing===!0||j.isSkinnedMesh&&$e.skinning===!1||!j.isSkinnedMesh&&$e.skinning===!0||j.isInstancedMesh&&$e.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$e.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$e.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$e.instancingMorph===!1&&j.morphTexture!==null||$e.envMap!==nt||K.fog===!0&&$e.fog!==Ue||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==se.numPlanes||$e.numIntersection!==se.numIntersection)||$e.vertexAlphas!==ct||$e.vertexTangents!==Et||$e.morphTargets!==Ke||$e.morphNormals!==bt||$e.morphColors!==hn||$e.morphTargetsCount!==Vn||$e.numLightProbeGrids!==ym(M.state.lightProbeGridArray)?Lt=!0:($e.outputColorSpace!==Fe||$e.toneMapping!==Jt)&&(kr=!0):(Lt=!0,$e.__version=K.version);let Gn=$e.currentProgram;(Lt===!0||kr===!0)&&(Gn=kr===!0?g1(K,W,j,Fe,Jt):qa(K,W,j),z&&K.isNodeMaterial&&z.onUpdateProgram(K,Gn,$e));let yc=!1,dr=!1,Hr=!1,Tt=Gn.getUniforms(),Dn=$e.uniforms;if($.useProgram(Gn.program)&&(yc=!0,dr=!0,Hr=!0),K.id!==J&&(J=K.id,dr=!0),yc||he!==A){$.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(L,"projectionMatrix",A.projectionMatrix),Tt.setValue(L,"viewMatrix",A.matrixWorldInverse);let En=Tt.map.cameraPosition;En!==void 0&&En.setValue(L,Y.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&Tt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Tt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),he!==A&&(he=A,dr=!0,Hr=!0)}if($e.needsLights&&(si.state.sunShadowMap.length>0&&Tt.setValue(L,"sunShadowMap",si.state.sunShadowMap,be),si.state.directionalShadowMap.length>0&&Tt.setValue(L,"directionalShadowMap",si.state.directionalShadowMap,be),si.state.spotShadowMap.length>0&&Tt.setValue(L,"spotShadowMap",si.state.spotShadowMap,be),si.state.pointShadowMap.length>0&&Tt.setValue(L,"pointShadowMap",si.state.pointShadowMap,be)),j.isSkinnedMesh){Tt.setOptional(L,j,"bindMatrix"),Tt.setOptional(L,j,"bindMatrixInverse");let sn=j.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Tt.setValue(L,"boneTexture",sn.boneTexture,be))}j.isBatchedMesh&&(Tt.setOptional(L,j,"batchingTexture"),Tt.setValue(L,"batchingTexture",j._matricesTexture,be),Tt.setOptional(L,j,"batchingIdTexture"),Tt.setValue(L,"batchingIdTexture",j._indirectTexture,be),Tt.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Tt.setValue(L,"batchingColorTexture",j._colorsTexture,be));let Zi=oe.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&F.update(j,oe,Gn),(dr||$e.receiveShadow!==j.receiveShadow)&&($e.receiveShadow=j.receiveShadow,Tt.setValue(L,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(Dn.envMapIntensity.value=W.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=Bb()),dr){if(Tt.setValue(L,"toneMappingExposure",w.toneMappingExposure),$e.needsLights&&_1(Dn,Hr),Ue&&K.fog===!0&&we.refreshFogUniforms(Dn,Ue),we.refreshMaterialUniforms(Dn,K,Ae,Ge,M.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){let sn=y,En=0;for(let hs of M.state.lightProbeGridArray)hs.texture!==null&&(sn.textures[En]=hs.texture,sn.min[En]=hs.boundingBox.min,sn.max[En]=hs.boundingBox.max,sn.resolution[En]=hs.resolution,sn.intensity[En]=hs.intensity,En++);for(let hs in sn)sn[hs].length=En;Dn.probesSH.value=sn.textures,Dn.probesMin.value=sn.min,Dn.probesMax.value=sn.max,Dn.probesResolution.value=sn.resolution,Dn.probesIntensity.value=sn.intensity}Ma.upload(L,Sm($e),Dn,be)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ma.upload(L,Sm($e),Dn,be),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Tt.setValue(L,"center",j.center),Tt.setValue(L,"modelViewMatrix",j.modelViewMatrix),Tt.setValue(L,"normalMatrix",j.normalMatrix),Tt.setValue(L,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let sn=K.uniformsGroups;for(let En=0,hs=sn.length;En<hs;En++){let Em=sn[En];Oe.update(Em,Gn),Oe.bind(Em,Gn)}}return Gn}function _1(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function v1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(A,W,oe){let K=ae.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=W,ae.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:oe,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let oe=ae.get(A);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,oe=0){ne=A,Z=W,q=oe;let K=null,j=!1,Ue=!1;if(A){let Fe=ae.get(A);if(Fe.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(L.FRAMEBUFFER,Fe.__webglFramebuffer),ie.copy(A.viewport),_e.copy(A.scissor),et=A.scissorTest,$.viewport(ie),$.scissor(_e),$.setScissorTest(et),J=-1;return}else if(Fe.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(Fe.__hasExternalTextures)be.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&ae.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let qe=A.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ue=!0);let nt=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?K=nt[W][oe]:K=nt[W],j=!0):A.samples>0&&be.useMultisampledRTT(A)===!1?K=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[oe]:K=nt,ie.copy(A.viewport),_e.copy(A.scissor),et=A.scissorTest}else ie.copy(ze).multiplyScalar(Ae).round(),_e.copy(tt).multiplyScalar(Ae).round(),et=lt;if(oe!==0&&(K=U),$.bindFramebuffer(L.FRAMEBUFFER,K)&&$.drawBuffers(A,K),$.viewport(ie),$.scissor(_e),$.setScissorTest(et),j){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,oe)}else if(Ue){let Fe=W;for(let qe=0;qe<A.textures.length;qe++){let nt=ae.get(A.textures[qe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qe,nt.__webglTexture,oe,Fe)}}else if(A!==null&&oe!==0){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,oe)}J=-1};function bm(A){let W=ae.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=ge.textureFormatReadable(A.format),W.__typeReadable=ge.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,oe,K,j,Ue,Ze,Fe=0){if(!(A&&A.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(qe=qe[Ze]),Array.isArray(qe)&&(qe=qe[0]),qe){let nt=$.getBoundFramebuffer(L.READ_FRAMEBUFFER);$.bindFramebuffer(L.READ_FRAMEBUFFER,qe);try{let ct=A.textures[Fe],Et=ct.format,Ke=ct.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let bt=bm(ct);if(bt.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-K&&oe>=0&&oe<=A.height-j&&L.readPixels(W,oe,K,j,Ce.convert(Et),Ce.convert(Ke),Ue)}finally{$.bindFramebuffer(L.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(A,W,oe,K,j,Ue,Ze,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ze!==void 0&&(qe=qe[Ze]),Array.isArray(qe)&&(qe=qe[0]),qe)if(W>=0&&W<=A.width-K&&oe>=0&&oe<=A.height-j){let nt=$.getBoundFramebuffer(L.READ_FRAMEBUFFER);$.bindFramebuffer(L.READ_FRAMEBUFFER,qe);let ct=A.textures[Fe],Et=ct.format,Ke=ct.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let bt=bm(ct);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,hn),L.bufferData(L.PIXEL_PACK_BUFFER,Ue.byteLength,L.STREAM_READ),L.readPixels(W,oe,K,j,Ce.convert(Et),Ce.convert(Ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(L.READ_FRAMEBUFFER,nt);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sg(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,hn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ue),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(hn),L.deleteSync(Jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,oe=0){let K=Math.pow(2,-oe),j=Math.floor(A.image.width*K),Ue=Math.floor(A.image.height*K),Ze=W!==null?W.x:0,Fe=W!==null?W.y:0;be.setTexture2D(A,0),$.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,Ze,Fe,j,Ue),$.unbindTexture()},this.copyTextureToTexture=function(A,W,oe=null,K=null,j=0,Ue=0){let Ze,Fe,qe,nt,ct,Et,Ke,bt,hn,Jt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(oe!==null)Ze=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,qe=oe.isBox3?oe.max.z-oe.min.z:1,nt=oe.min.x,ct=oe.min.y,Et=oe.isBox3?oe.min.z:0;else{let Tt=Math.pow(2,-j);Ze=Math.floor(A.width*Tt),Fe=Math.floor(A.height*Tt),A.isDataArrayTexture?qe=Jt.depth:A.isData3DTexture?qe=Math.floor(Jt.depth*Tt):qe=1,nt=0,ct=0,Et=0}K!==null?(Ke=K.x,bt=K.y,hn=K.z):(Ke=0,bt=0,hn=0);let Vt=Ce.convert(W.format),Vn=Ce.convert(W.type),$e;W.isData3DTexture?(be.setTexture3D(W,0),$e=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(be.setTexture2DArray(W,0),$e=L.TEXTURE_2D_ARRAY):(be.setTexture2D(W,0),$e=L.TEXTURE_2D),$.activeTexture(L.TEXTURE0),$.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),$.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),$.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let si=$.getParameter(L.UNPACK_ROW_LENGTH),Lt=$.getParameter(L.UNPACK_IMAGE_HEIGHT),kr=$.getParameter(L.UNPACK_SKIP_PIXELS),Gn=$.getParameter(L.UNPACK_SKIP_ROWS),yc=$.getParameter(L.UNPACK_SKIP_IMAGES);$.pixelStorei(L.UNPACK_ROW_LENGTH,Jt.width),$.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt.height),$.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),$.pixelStorei(L.UNPACK_SKIP_ROWS,ct),$.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);let dr=A.isDataArrayTexture||A.isData3DTexture,Hr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Tt=ae.get(A),Dn=ae.get(W),Zi=ae.get(Tt.__renderTarget),sn=ae.get(Dn.__renderTarget);$.bindFramebuffer(L.READ_FRAMEBUFFER,Zi.__webglFramebuffer),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let En=0;En<qe;En++)dr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,j,Et+En),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(W).__webglTexture,Ue,hn+En)),L.blitFramebuffer(nt,ct,nt+Ze,ct+Fe,Ke,bt,Ke+Ze,bt+Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ae.has(A)){let Tt=ae.get(A),Dn=ae.get(W);$.bindFramebuffer(L.READ_FRAMEBUFFER,k),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let Zi=0;Zi<qe;Zi++)dr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,j,Et+Zi):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,j),Hr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dn.__webglTexture,Ue,hn+Zi):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dn.__webglTexture,Ue),j!==0?L.blitFramebuffer(nt,ct,nt+Ze,ct+Fe,Ke,bt,Ke+Ze,bt+Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Hr?L.copyTexSubImage3D($e,Ue,Ke,bt,hn+Zi,nt,ct,Ze,Fe):L.copyTexSubImage2D($e,Ue,Ke,bt,nt,ct,Ze,Fe);$.bindFramebuffer(L.READ_FRAMEBUFFER,null),$.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Hr?A.isDataTexture||A.isData3DTexture?L.texSubImage3D($e,Ue,Ke,bt,hn,Ze,Fe,qe,Vt,Vn,Jt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D($e,Ue,Ke,bt,hn,Jt.width,Jt.height,qe,Vt,Jt.data):L.texSubImage3D($e,Ue,Ke,bt,hn,Ze,Fe,qe,Vt,Vn,Jt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,Ze,Fe,Vt,Vn,Jt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,Jt.width,Jt.height,Vt,Jt.data):L.texSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,Ze,Fe,Vt,Vn,Jt);$.pixelStorei(L.UNPACK_ROW_LENGTH,si),$.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt),$.pixelStorei(L.UNPACK_SKIP_PIXELS,kr),$.pixelStorei(L.UNPACK_SKIP_ROWS,Gn),$.pixelStorei(L.UNPACK_SKIP_IMAGES,yc),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap($e),$.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){Z=0,q=0,ne=null,$.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function Zg(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ut;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Yg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let m=Yg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function Yg(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?Kn:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var zb=new Float64Array(1),c3=new Int32Array(zb.buffer);function $f(i,e){if(e===Ef)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Sa||e===Kl){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Sa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ec=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(e-t)*n+t}};var Ta=class{constructor(e=new D,t=new Un,n=0,s=0,r=0,o=0,a=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=o,this.segmentCount=a}};var tc={Single:"single",Double:"double"},wa={Deciduous:"deciduous",Evergreen:"evergreen"};var mo=class{constructor(){this.seed=0,this.type=wa.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:tc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let n in e)if(e.hasOwnProperty(n)&&t.hasOwnProperty(n)){let s=e[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,t[n]):t[n]=s}}};var $g={seed:26867,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":48,"2":75,"3":60},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":23.87,"1":18,"2":5.59,"3":4.6},radius:{"0":.81,"1":.56,"2":.76,"3":.7},sections:{"0":12,"1":10,"2":10,"3":10},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:30,start:0,size:2.05,sizeVariance:.717,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var Kg={seed:36330,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":48,"2":75,"3":60},children:{"0":7,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.03,"1":.25,"2":.2,"3":.09},length:{"0":43.47,"1":27.14,"2":9.51,"3":4.6},radius:{"0":2,"1":.63,"2":.76,"3":.7},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":12,"1":6,"2":4,"3":3},start:{"1":.23,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:16,start:0,size:2.67,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var Jg={seed:29919,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":39,"2":39,"3":51},children:{"0":10,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":-.05,"1":.2,"2":.16,"3":.049999999999999996},length:{"0":45,"1":29.42,"2":15.3,"3":4.6},radius:{"0":3.03,"1":.53,"2":.79,"3":1.11},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.32,"2":.34,"3":0},taper:{"0":.7,"1":.6199999999999999,"2":.7599999999999999,"3":0},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:30,count:10,start:.01,size:4.62,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var jg={seed:36330,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":70,"2":35,"3":7},children:{"0":4,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.010869565217391311},gnarliness:{"0":.04,"1":-.010000000000000007,"2":.12,"3":.02},length:{"0":23.99,"1":3.36,"2":7.699999999999999,"3":1},radius:{"0":.36999999999999994,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.44999999999999996,"2":.32999999999999996,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:13,start:.2,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var Ah={seed:18020,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":75,"2":32,"3":7},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.0148},gnarliness:{"0":.05,"1":.12,"2":.12,"3":.02},length:{"0":50,"1":6.07,"2":11.19,"3":1},radius:{"0":.72,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.59,"2":.35,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:11,start:.124,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var Qg={seed:30631,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":47,"2":63,"3":7},children:{"0":10,"1":6,"2":0},force:{direction:{x:0,y:1,z:0},strength:.021739130434782622},gnarliness:{"0":.05,"1":-.030000000000000006,"2":.12,"3":.02},length:{"0":69.60000000000001,"1":18.56,"2":11.19,"3":1},radius:{"0":1.11,"1":.5800000000000001,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.62,"2":.049999999999999975,"3":0},taper:{"0":.7000000000000001,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:36,count:20,start:.15217391304347827,size:3.4782608695652173,sizeVariance:.7,tint:16580390,alphaTest:.5},trellis:{enabled:!1}};var Rh={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":21.521739130434785,"2":62.608695652173914,"3":60},children:{"0":7,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":.1,"1":15.302173913043479,"2":5.59,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":6,"1":6,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:12,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var ex={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":19.565217391304348,"2":27.39130434782609,"3":60},children:{"0":10,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.021739130434782594,"1":.10869565217391308,"2":.05,"3":.09},length:{"0":.1,"1":19.645652173913046,"2":7.701086956521739,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":3,"1":4,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.6413043478260869,"2":.7065217391304348,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3586956521739131,"1":-.043478260869565244,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:55,count:7,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var tx={seed:31343,type:"evergreen",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":66.52173913043478,"2":52.82608695652174,"3":0},children:{"0":13,"1":4,"2":4},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05434782608695654,"1":.06521739130434778,"2":.05,"3":.09},length:{"0":10.958695652173914,"1":21.81739130434783,"2":13.130434782608695,"3":5.529347826086957},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.6858695652173914,"3":.7391304347826086},sections:{"0":4,"1":3,"2":3,"3":10},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.14130434782608695,"2":.29347826086956524,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.03260869565217389,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:54,count:3,start:.15217391304347827,size:3.0434782608695654,sizeVariance:.45652173913043476,tint:10339327,alphaTest:.5},trellis:{enabled:!1}};var nx={seed:30895,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":4,"1":2,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.07,"1":-.08,"2":.11,"3":.09},length:{"0":28.08,"1":4.55,"2":9.78,"3":7.16},radius:{"0":1,"1":1.02,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:14,start:.16,size:1.38,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var Ch={seed:35729,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":6,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":0,"1":-.1,"2":-.15,"3":.09},length:{"0":37.24,"1":11.08,"2":12.39,"3":7.16},radius:{"0":1.41,"1":.9,"2":.69,"3":1.19},sections:{"0":8,"1":6,"2":3,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:18,start:.16,size:2.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var ix={seed:23399,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":43,"3":32},children:{"0":9,"1":5,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":-.04,"1":.16,"2":-.06,"3":.09},length:{"0":47.7,"1":29.39,"2":17.62,"3":7.16},radius:{"0":3,"1":.69,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":3},segments:{"0":12,"1":5,"2":3,"3":3},start:{"1":.35,"2":.1,"3":0},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:36,count:10,start:.16,size:4.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var sx={seed:11744,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":117,"2":60,"3":60},children:{"0":91,"1":7,"2":5},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":39.55,"1":12.12,"2":10,"3":1},radius:{"0":.55,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.16,"2":.3,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:10,count:21,start:0,size:.965,sizeVariance:.7,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var Ih={seed:13977,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":110,"2":16,"3":60},children:{"0":82,"1":3,"2":5},force:{direction:{x:0,y:1,z:0},strength:-.003},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":50,"1":23.87,"2":14.08,"3":1},radius:{"0":1.05,"1":.36,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.27,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:39,count:30,start:.09,size:1.435,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var rx={seed:44166,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":129.1304347826087,"2":16,"3":60},children:{"0":100,"1":3,"2":0},force:{direction:{x:0,y:1,z:0},strength:.009000000000000001},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":65.25217391304348,"1":34.84782608695652,"2":27.246739130434783,"3":1},radius:{"0":1.271739130434783,"1":.366304347826087,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.29347826086956524,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:17,count:18,start:.07608695652173914,size:2.608695652173913,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var ox={seed:41563,type:"deciduous",bark:{type:"Bark001",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:8}},branch:{levels:3,angle:{"1":26,"2":79,"3":0},children:{"0":7,"1":5,"2":1},force:{direction:{x:0,y:1,z:0},strength:.026},gnarliness:{"0":0,"1":.02,"2":-.41,"3":.09},length:{"0":4.8,"1":16.9,"2":11.3,"3":11.1},radius:{"0":.27,"1":.71,"2":.84,"3":.48},sections:{"0":6,"1":12,"2":10,"3":4},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.19,"2":.1,"3":.06},taper:{"0":.6,"1":.5,"2":.5,"3":.5},twist:{"0":-.02,"1":-.01,"2":.09,"3":0}},leaves:{type:"ash",billboard:"single",angle:30,count:13,start:0,size:1.7,sizeVariance:.5,tint:15204310,alphaTest:.5},trellis:{enabled:!0,position:{x:0,y:0,z:1.3},width:20,height:32,spacing:4,force:{strength:.014,maxDistance:18.2,falloff:1.3},cylinderRadius:.08,visible:!0,color:5519173}};var n2={"Ash Small":$g,"Ash Medium":Kg,"Ash Large":Jg,"Aspen Small":jg,"Aspen Medium":Ah,"Aspen Large":Qg,"Bush 1":Rh,"Bush 2":ex,"Bush 3":tx,"Oak Small":nx,"Oak Medium":Ch,"Oak Large":ix,"Pine Small":sx,"Pine Medium":Ih,"Pine Large":rx,Trellis:ox};function ax(i){let e=n2[i];return e?structuredClone(e):new mo}var Ph=class extends it{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new $n({color:e.color,roughness:.8}),this.hCylinderGeo=new Wt(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Wt(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let s=0;s<t;s++){let r=s*e.spacing,o=new zt(this.hCylinderGeo,this.material);o.position.set(e.position.x,e.position.y+r,e.position.z),this.add(o)}let n=Math.floor(e.width/e.spacing)+1;for(let s=0;s<n;s++){let r=-e.width/2+s*e.spacing,o=new zt(this.vCylinderGeo,this.material);o.position.set(e.position.x+r,e.position.y+e.height/2,e.position.z),this.add(o)}}getNearestPoint(e){let t=this.options,n=t.position.x,s=t.position.y,r=t.position.z,o=n-t.width/2,a=n+t.width/2,c=s,l=s+t.height,u=Math.max(o,Math.min(a,e.x)),h=Math.max(c,Math.min(l,e.y)),d=Math.round((h-c)/t.spacing)*t.spacing+c,f=Math.max(c,Math.min(l,d)),m=Math.round((u-o)/t.spacing)*t.spacing+o,_=Math.max(o,Math.min(a,m)),g=new D(u,f,r),p=new D(_,h,r),x=e.distanceTo(g),S=e.distanceTo(p);return x<S?g:p}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Lh=class i extends it{rng;options;branchQueue=[];constructor(e=new mo){super(),this.name="Tree",this.branchesMesh=new zt,this.leavesMesh=new zt,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){let t=ax(e);this.loadFromJson(t)}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:tc.Single}}];generate(){this.#i(),this.#t();let e=this.#n();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=i.defaultLODLevels){this.#i(),this.#t();let t=this.#r(),n=this.#o();this.lod=new gl,this.lod.name="TreeLOD",[...e].sort((r,o)=>(r.distance??0)-(o.distance??0)).forEach((r,o)=>{let a=this.#n(r.detail??{}),c,l;o===0?(this.branches=a.branches,this.leaves=a.leaves,c=this.branchesMesh,l=this.leavesMesh,c.geometry.dispose(),c.material.dispose(),l.geometry.dispose(),l.material.dispose()):(c=new zt,l=new zt),c.geometry=this.#e(a.branches),c.material=t,l.geometry=this.#e(a.leaves),l.material=n;for(let h of[c,l])h.castShadow=!0,h.receiveShadow=!0;let u=new it;u.add(c,l),this.lod.addLevel(u,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#n(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new ec(this.options.seed),this.branchQueue.push(new Ta(new D,new Un,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#a(e)}}#n(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),n=e.segmentFactor??1,s=Math.max(1,Math.floor(e.leafStride??1)),r=e.leafScale??1,o=e.billboard??this.options.leaves.billboard,a={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},c={verts:[],normals:[],indices:[],uvs:[]};for(let l of this.skeleton.branches)this.#c(a,l,t,n);for(let l=0;l<this.skeleton.leaves.length;l+=s)this.#l(c,this.skeleton.leaves[l],r,o);return{branches:a,leaves:c}}#a(e){let t=e.orientation.clone(),n=e.origin.clone(),s=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let o=0;o<=e.sectionCount;o++){let a=e.radius;o===e.sectionCount&&e.level===this.options.branch.levels?a=.001:this.options.type===wa.Deciduous?a*=1-this.options.branch.taper[e.level]*(o/e.sectionCount):this.options.type===wa.Evergreen&&(a*=1-o/e.sectionCount),r.push({origin:n.clone(),orientation:t.clone(),radius:a}),n.add(new D(0,s,0).applyEuler(t));let c=Math.max(1,1/Math.sqrt(a))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(c,-c),t.z+=this.rng.random(c,-c);let l=new Ct().setFromEuler(t),u=new Ct().setFromAxisAngle(new D(0,1,0),this.options.branch.twist[e.level]);l.multiply(u);let h=new D(0,1,0).applyQuaternion(l),d=new D().copy(this.options.branch.force.direction).normalize(),f=new D().crossVectors(h,d),m=f.length();if(m>1e-6){f.divideScalar(m);let _=Math.atan2(m,h.dot(d)),g=this.options.branch.force.strength/a,p=Math.max(-_,Math.min(_,g));l.premultiply(new Ct().setFromAxisAngle(f,p))}if(this.options.trellis.enabled){let _=this.calculateTrellisForce(n,a);if(_){let g=new Ct().setFromUnitVectors(new D(0,1,0),_.direction);l.rotateTowards(g,_.strength)}}t.setFromQuaternion(l)}if(this.skeleton.branches.push({sections:r,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let o=r[r.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new Ta(o.origin,o.orientation,this.options.branch.length[e.level+1],o.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#s(o.origin,o.orientation)}e.level===this.options.branch.levels?this.generateLeaves(r):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,r)}generateChildBranches(e,t,n){let s=this.rng.random(),r=this.options.branch.start[t],o=(1-r)/e,a=this.shuffledIndices(e);for(let c=0;c<e;c++){let l=r+(c+this.rng.random())*o,u=Math.floor(l*(n.length-1)),h,d;h=n[u],u===n.length-1?d=h:d=n[u+1];let f=(l-u/(n.length-1))/(1/(n.length-1)),m=new D().lerpVectors(h.origin,d.origin,f),_=this.options.branch.radius[t]*((1-f)*h.radius+f*d.radius),g=new Ct().setFromEuler(h.orientation),p=new Ct().setFromEuler(d.orientation),x=new Un().setFromQuaternion(p.slerp(g,f)),S=this.rng.random(.5,-.5),y=2*Math.PI*(s+(a[c]+S)/e),E=new Ct().setFromAxisAngle(new D(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),M=new Ct().setFromAxisAngle(new D(0,1,0),y),v=new Ct().setFromEuler(x),b=new Un().setFromQuaternion(v.multiply(M.multiply(E))),C=this.options.branch.length[t]*(this.options.type===wa.Evergreen?1-l:1);this.branchQueue.push(new Ta(m,b,C,_,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,o=this.shuffledIndices(n);for(let a=0;a<n;a++){let c=s+(a+this.rng.random())*r,l=Math.floor(c*(e.length-1)),u,h;u=e[l],l===e.length-1?h=u:h=e[l+1];let d=(c-l/(e.length-1))/(1/(e.length-1)),f=new D().lerpVectors(u.origin,h.origin,d),m=new Ct().setFromEuler(u.orientation),_=new Ct().setFromEuler(h.orientation),g=new Un().setFromQuaternion(_.slerp(m,d)),p=this.rng.random(.5,-.5),x=2*Math.PI*(t+(o[a]+p)/n),S=new Ct().setFromAxisAngle(new D(1,0,0),this.options.leaves.angle/(180/Math.PI)),y=new Ct().setFromAxisAngle(new D(0,1,0),x),E=new Ct().setFromEuler(g),M=new Un().setFromQuaternion(E.multiply(y.multiply(S)));this.#s(f,M)}}#s(e,t){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:n})}#l(e,t,n,s){let r=e.verts.length/3,{origin:o,orientation:a}=t,c=t.size*n,l=c,u=c,h=d=>{let f=[new D(-l/2,u,0),new D(-l/2,0,0),new D(l/2,0,0),new D(l/2,u,0)].map(y=>y.applyEuler(new Un(0,d,0)).applyEuler(a).add(o));e.verts.push(f[0].x,f[0].y,f[0].z,f[1].x,f[1].y,f[1].z,f[2].x,f[2].y,f[2].z,f[3].x,f[3].y,f[3].z);let m=new D(0,0,1).applyEuler(a),_=this.options.leaves.roundedNormals,g=_?new D().copy(m).add(f[0]).sub(o).normalize():m,p=_?new D().copy(m).add(f[1]).sub(o).normalize():m,x=_?new D().copy(m).add(f[2]).sub(o).normalize():m,S=_?new D().copy(m).add(f[3]).sub(o).normalize():m;e.normals.push(g.x,g.y,g.z,p.x,p.y,p.z,x.x,x.y,x.z,S.x,S.y,S.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};h(0),s===tc.Double&&h(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(n,s)=>s);for(let n=e-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}#c(e,t,n,s){let{sections:r,segmentCount:o,baseRadius:a}=t,c=Math.max(3,Math.round(o*s)),l=Math.max(1,Math.round(a*this.options.bark.textureScale.x)),u=[];for(let p=0;p<r.length;p+=n)u.push(r[p]);(r.length-1)%n!==0&&u.push(r[r.length-1]);let h=e.verts.length/3;for(let p=0;p<u.length;p++){let x=u[p],S;for(let y=0;y<c;y++){let E=2*Math.PI*y/c,M=new D(Math.cos(E),0,Math.sin(E)).multiplyScalar(x.radius).applyEuler(x.orientation).add(x.origin),v=new D(Math.cos(E),0,Math.sin(E)).applyEuler(x.orientation).normalize(),b=new xe(y/c*l,p%2===0?0:1);e.verts.push(...Object.values(M)),e.normals.push(...Object.values(v)),e.uvs.push(...Object.values(b)),y===0&&(S={vertex:M,normal:v,uv:b})}e.verts.push(...Object.values(S.vertex)),e.normals.push(...Object.values(S.normal)),e.uvs.push(l,S.uv.y)}let d,f,m,_,g=c+1;for(let p=0;p<u.length-1;p++)for(let x=0;x<c;x++)d=h+p*g+x,f=h+p*g+(x+1),m=d+g,_=f+g,e.indices.push(d,m,f,f,m,_)}#e(e){let t=new ut;return t.setAttribute("position",new wt(new Float32Array(e.verts),3)),t.setAttribute("normal",new wt(new Float32Array(e.normals),3)),t.setAttribute("uv",new wt(new Float32Array(e.uvs),2)),t.setIndex(new wt(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#r(){let e=new $n({name:"branches",flatShading:this.options.bark.flatShading,color:new Be(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=wn,r.wrapT=wn,r.repeat.x=1,r.repeat.y=1/t.y,r):null;n.color&&(e.map=s(n.color)),n.ao&&(e.aoMap=s(n.ao)),n.normal&&(e.normalMap=s(n.normal)),n.roughness&&(e.roughnessMap=s(n.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let e=new $n({name:"leaves",map:this.options.leaves.map??null,color:new Be(this.options.leaves.tint),side:yt,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new D(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
        uniform float uTime;
        uniform vec3 uWindStrength;
        uniform float uWindFrequency;
        uniform float uWindScale;
        `+t.vertexShader,t.vertexShader=t.vertexShader.replace("void main() {",`
        // GLSL Simplex Noise 3D
        // Source: https://github.com/ashima/webgl-noise

        vec3 mod289(vec3 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 mod289(vec4 x) {
            return x - floor(x * (1.0 / 289.0)) * 289.0;
        }

        vec4 permute(vec4 x) {
            return mod289(((x*34.0)+1.0)*x);
        }

        vec4 taylorInvSqrt(vec4 r) {
            return 1.79284291400159 - 0.85373472095314 * r;
        }

        vec3 fade(vec3 t) {
            return t*t*t*(t*(t*6.0-15.0)+10.0);
        }

        // Classic Simplex Noise 3D
        float simplex3(vec3 v) {
            const vec2  C = vec2(1.0/6.0, 1.0/3.0);
            const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

            // First corner
            vec3 i  = floor(v + dot(v, C.yyy) );
            vec3 x0 = v - i + dot(i, C.xxx);

            // Other corners
            vec3 g = step(x0.yzx, x0.xyz);
            vec3 l = 1.0 - g;
            vec3 i1 = min( g.xyz, l.zxy );
            vec3 i2 = max( g.xyz, l.zxy );

            //  x0 = x0 - 0. + 0.0 * C 
            vec3 x1 = x0 - i1 + C.xxx;
            vec3 x2 = x0 - i2 + C.yyy; // 2.0 * C.x = 1/3 = C.y
            vec3 x3 = x0 - D.yyy;      // -1.0 + 3.0 * C.x = -0.5

            // Permutations
            i = mod289(i);
            vec4 p = permute( permute( permute( 
                        i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
                      + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
                      + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

            // Gradients: 7x7 points over a square, mapped onto an octahedron.
            // The ring size 17*17 = 289 is close to the mapping's singularity.
            float n_ = 0.142857142857; // 1.0/7.0
            vec3  ns = n_ * D.wyz - D.xzx;

            vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

            vec4 x_ = floor(j * ns.z);
            vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

            vec4 x = x_ *ns.x + ns.yyyy;
            vec4 y = y_ *ns.x + ns.yyyy;
            vec4 h = 1.0 - abs(x) - abs(y);

            vec4 b0 = vec4( x.xy, y.xy );
            vec4 b1 = vec4( x.zw, y.zw );

            vec4 s0 = floor(b0)*2.0 + 1.0;
            vec4 s1 = floor(b1)*2.0 + 1.0;
            vec4 sh = -step(h, vec4(0.0));

            vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
            vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

            vec3 g0 = vec3(a0.xy,h.x);
            vec3 g1 = vec3(a0.zw,h.y);
            vec3 g2 = vec3(a1.xy,h.z);
            vec3 g3 = vec3(a1.zw,h.w);

            // Normalise gradients
            vec4 norm = taylorInvSqrt(vec4(dot(g0,g0), dot(g1,g1), dot(g2,g2), dot(g3,g3)));
            g0 *= norm.x;
            g1 *= norm.y;
            g2 *= norm.z;
            g3 *= norm.w;

            // Mix contributions from the four corners
            vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
            m = m * m;
            return 42.0 * dot( m*m, vec4( dot(g0,x0), dot(g1,x1), 
                                          dot(g2,x2), dot(g3,x3) ) );
        }
          
        void main() {`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`
        vec4 mvPosition = vec4(transformed, 1.0);

        float windOffset = 2.0 * 3.14 * simplex3(mvPosition.xyz / uWindScale);
        vec3 windSway = uv.y * uWindStrength * (
          0.5 * sin(uTime * uWindFrequency + windOffset) +
          0.3 * sin(2.0 * uTime * uWindFrequency + 1.3 * windOffset) +
          0.2 * sin(5.0 * uTime * uWindFrequency + 1.5 * windOffset)
        );
        mvPosition.xyz += windSway;

        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `),t.fragmentShader=`uniform bool uCustomNormals;
`+t.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Ph(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,n=t.position.x,s=t.position.y,r=t.position.z,o=n-t.width/2,a=n+t.width/2,c=s,l=s+t.height,u=Math.max(o,Math.min(a,e.x)),h=Math.max(c,Math.min(l,e.y)),d=Math.round((h-c)/t.spacing)*t.spacing+c,f=Math.max(c,Math.min(l,d)),m=Math.round((u-o)/t.spacing)*t.spacing+o,_=Math.max(o,Math.min(a,m)),g=new D(u,f,r),p=new D(_,h,r),x=e.distanceTo(g),S=e.distanceTo(p);return x<S?g:p}calculateTrellisForce(e,t){let n=this.options.trellis,s=this.getNearestTrellisPoint(e),r=e.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let o=new D().subVectors(s,e).normalize(),a=1-Math.pow(r/n.force.maxDistance,n.force.falloff),c=n.force.strength*a/t;return{direction:o,strength:c}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};function lx(i){let e=new Map,t=new Map,n=i.clone();return cx(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function cx(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)cx(i.children[n],e.children[n],t)}var Nh=class extends ys{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new fp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new mp(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new hp(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Dh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=tr.extractUrlBase(e);o=tr.resolveURL(l,this.path)}else o=tr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ma(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===px){try{o[Mt.KHR_BINARY_GLTF]=new xp(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ep(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Mt.KHR_MATERIALS_UNLIT:o[h]=new ep;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[h]=new _p(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[h]=new vp;break;case Mt.KHR_MESH_QUANTIZATION:o[h]=new yp;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function i2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function ln(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qf=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],oi);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new oo(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new so(u),l.distance=h;break;case"spot":l=new Bl(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),As(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ep=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Fn}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],oi),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,dn))}return Promise.all(s)}},tp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},np=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new xe(r,r)}return Promise.all(s)}},ip=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},sp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},rp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},op=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],oi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,dn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ap=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],oi),Promise.all(s)}},cp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},up=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],oi),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,dn)),Promise.all(s)}},hp=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},dp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ln(this.parser,e,this.name)!==null?qt:null}extendMaterialParams(e,t){let n=ln(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},fp=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},pp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},mp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Dh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},gp=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Hi.TRIANGLES&&l.mode!==Hi.TRIANGLE_STRIP&&l.mode!==Hi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let _=new mt,g=new D,p=new Ct,x=new D(1,1,1),S=new Mi(m.geometry,m.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&x.fromBufferAttribute(c.SCALE,E),S.setMatrixAt(E,_.compose(g,p,x));let y=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];S.instanceColor=new Zs(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(y===null){let v=S.geometry;y=new ut,y.name=v.name;for(let b in v.attributes)y.setAttribute(b,v.attributes[b]);for(let b in v.morphAttributes)y.morphAttributes[b]=v.morphAttributes[b];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let b of v.groups)y.addGroup(b.start,b.count,b.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),S.geometry=y}let M=c[E];y.setAttribute(E,new Zs(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},px="glTF",nc=12,ux={JSON:1313821514,BIN:5130562},xp=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==px)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-nc,r=new DataView(e,nc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===ux.JSON){let l=new Uint8Array(e,nc+o,a);this.content=n.decode(l)}else if(c===ux.BIN){let l=nc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_p=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Mp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Mp[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Aa[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}h(f)},a,l,oi,d)})})}},vp=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},yp=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Uh=class extends vs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,_=m-l,g=-2*f+3*d,p=f-d,x=1-g,S=p-d+h;for(let y=0;y!==a;y++){let E=o[_+y+a],M=o[_+y+c]*u,v=o[m+y+a],b=o[m+y]*u;r[y]=x*E+S*M+g*v+p*b}return r}},s2=new Ct,Sp=class extends Uh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return s2.fromArray(r).normalize().toArray(r),r}},Hi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Aa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hx={9728:jt,9729:An,9984:va,9985:Nu,9986:Gl,9987:bs},dx={33071:Di,33648:jo,10497:wn},Kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},r2={CUBICSPLINE:void 0,LINEAR:Zr,STEP:Yr},Jf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function o2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new $n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ss})),i.DefaultMaterial}function go(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function a2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function l2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function c2(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jf(t.attributes):e=i.indices+":"+jf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+jf(i.targets[n]);return e}function jf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function u2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var h2=new mt,Ep=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new i2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new no(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new zl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ma(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return go(r,a,s),As(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(tr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Kf[s.type],a=Aa[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Kf[s.type],l=Aa[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==h){let p=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(x);S||(_=new l(a,p*f,s.count*f/u),S=new Jr(_,f/u),t.cache.add(x,S)),g=new _r(S,c,d%f/u,m)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),g=new wt(_,c,m);if(s.sparse!==void 0){let p=Kf.SCALAR,x=Aa[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new x(o[1],S,s.sparse.count*p),M=new l(o[2],y,s.sparse.count*c);a!==null&&(g=new wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let v=0,b=E.length;v<b;v++){let C=E[v];if(g.setX(C,M[v*c]),c>=2&&g.setY(C,M[v*c+1]),c>=3&&g.setZ(C,M[v*c+2]),c>=4&&g.setW(C,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=hx[d.magFilter]||An,u.minFilter=hx[d.minFilter]||bs,u.wrapS=dx[d.wrapS]||wn,u.wrapT=dx[d.wrapT]||wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==An,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){t.parse(d,f,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let p=new Rn(g);p.needsUpdate=!0,f(p)}),t.load(tr.resolveURL(d,r.path),_,void 0,m)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),As(d,o),d.userData.mimeType=o.mimeType||u2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Bi,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ua,ai.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return $n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let h=s[Mt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],oi),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,dn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let u=r.alphaMode||Jf.OPAQUE;if(u===Jf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Jf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new xe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Fn){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],oi)}return r.emissiveTexture!==void 0&&o!==Fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dn)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),As(h,r),t.associations.set(h,{materials:e}),r.extensions&&go(s,h,r),h})}createUniqueName(e){let t=Gt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return fx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=c2(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=fx(new ut,l,t),l.mode===Hi.TRIANGLE_STRIP?d=d.then(f=>$f(f,Kl)):l.mode===Hi.TRIANGLE_FAN&&(d=d.then(f=>$f(f,Sa))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?o2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],p,x=l[f];if(g.mode===Hi.TRIANGLES||g.mode===Hi.TRIANGLE_STRIP||g.mode===Hi.TRIANGLE_FAN||g.mode===void 0){let S=r.isSkinnedMesh===!0,y=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&y?new xl(_,x):new zt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===Hi.LINES)p=new vl(_,x);else if(g.mode===Hi.LINE_STRIP)p=new Qr(_,x);else if(g.mode===Hi.LINE_LOOP)p=new yl(_,x);else if(g.mode===Hi.POINTS)p=new es(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&l2(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),As(p,r),g.extensions&&go(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&go(s,h[0],r),h[0];let d=new it;r.extensions&&go(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Tn(vh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ro(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new mt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _l(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let S=0,y=d.length;S<y;S++){let E=d[S],M=f[S],v=m[S],b=_[S],C=g[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let w=n._createAnimationTracks(E,M,v,b,C);if(w)for(let N=0;N<w.length;N++)p.push(w[N])}let x=new Ul(r,void 0,p);return As(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,h2)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,m=h[0];u.pivot=new D().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new la:l.length>1?u=new it:l.length===1?u=l[0]:u=new Nt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),As(u,r),r.extensions&&go(n,u,r),r.matrix!==void 0){let h=new mt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),As(r,n),n.extensions&&go(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(lx(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ai||d instanceof Rn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Tr[r.path]===Tr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Tr[r.path]){case Tr.weights:u=js;break;case Tr.rotation:u=Qs;break;case Tr.translation:case Tr.scale:u=yr;break;default:switch(n.itemSize){case 1:u=js;break;case 2:case 3:default:u=yr;break}break}let h=s.interpolation!==void 0?r2[s.interpolation]:Zr,d=this._getArrayFromAccessor(n);for(let f=0,m=c.length;f<m;f++){let _=new u(c[f]+"."+Tr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qs?Sp:Uh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function d2(i,e,t){let n=e.attributes,s=new Si;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let u=bp(Aa[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=bp(Aa[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new di;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function fx(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Mp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==oi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),As(i,e),d2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?a2(i,e.targets,t):i})}var Pt=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<560,Ra=new pa,f2=new no(Ra),p2={},He=(i,e=!0,t=1,n=t)=>p2[i+e+t+"_"+n]||=(()=>{let s=f2.load("assets/"+i+".webp");return s.wrapS=s.wrapT=wn,s.repeat.set(t,n),s.anisotropy=8,e&&(s.colorSpace=dn),s})(),Fh=i=>new Promise((e,t)=>new Nh(Ra).load("assets/"+i+".glb",n=>{n.scene.updateMatrixWorld(!0),e(n.scene)},void 0,t)),Pe=i=>new $n({roughness:.8,...i}),vn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},P=(i,e,t=0,n=0,s=0,r=!0)=>{let o=new zt(i,e);return o.position.set(t,n,s),o.castShadow=r,o.receiveShadow=!0,o};function kt(i,e=1){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*2);for(let r=0;r<t.count;r+=3){let o=Math.abs(n.getX(r)+n.getX(r+1)+n.getX(r+2)),a=Math.abs(n.getY(r)+n.getY(r+1)+n.getY(r+2)),c=Math.abs(n.getZ(r)+n.getZ(r+1)+n.getZ(r+2));for(let l=r;l<r+3;l++){let u=t.getX(l),h=t.getY(l),d=t.getZ(l),[f,m]=a>o&&a>c?[u,d]:o>c?[d,h]:[u,h];s[l*2]=f/e,s[l*2+1]=m/e}}return i.setAttribute("uv",new wt(s,2)),i}function en(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new $s(s);return r.anisotropy=8,n&&(r.colorSpace=dn),r}var O={};function mx(){let i=(e,t,n=1,s=t)=>({normalMap:He(e+"_n",!1,t,s),normalScale:new xe(n,n)});O.wood=Pe({map:He("tra"),...i("tra",1,1.4),color:new Be(1.75,2.45,2.9),roughness:.62}),O.woodDark=Pe({map:He("tra"),...i("tra",1,1.4),color:new Be(.95,1.15,1.2),roughness:.7}),O.stone=Pe({map:He("sten"),...i("sten",1,1.3),roughness:.92,color:new Be(1.15,1.12,1.05)}),O.red=Pe({map:He("panel"),...i("panel",1,1),color:11022879,roughness:.9}),O.white=Pe({map:He("panel"),...i("panel",1,.5),color:16052454,roughness:.7}),O.paint=Pe({color:15986660,roughness:.55}),O.roof=Pe({map:He("tak"),...i("tak",1,1.2),roughness:.8}),O.steel=Pe({color:13620440,metalness:1,roughness:.24}),O.dark=Pe({color:723465,roughness:1}),O.sail=Pe({color:15919830,roughness:.95,side:yt}),O.gravel=Pe({map:He("grus"),...i("grus",1,1.2),roughness:.95,color:new Be(1.6,1.5,1.35)});for(let e of["kaktus","blomma"])delete O[e];O.granit=Pe({map:He("granit"),...i("granit",1,1),roughness:.9}),O.sten1=O.granit,O.gummi=Pe({color:1513498,roughness:.7}),O.guld=Pe({color:14723386,metalness:1,roughness:.28}),O.sand=Pe({map:He("sten"),...i("sten",1,1.2),color:new Be(1.75,1.35,.82),roughness:.95}),O.saloon=Pe({map:He("panel"),...i("panel",1),color:11036732,roughness:.9}),O.dorr=Pe({map:He("panel"),...i("panel",1),color:2976384,roughness:.6}),O.lera=Pe({color:11558970,roughness:.85}),O.plat=Pe({map:He("plat"),...i("plat",1,.8),metalness:.55,roughness:.48}),O.losSand=Pe({map:He("sand"),...i("sand",1,1.2),roughness:1,color:new Be(1.15,1.05,.9)}),O.sten3=Pe({map:He("klippa"),...i("klippa",1),roughness:.95}),O.sten4=Pe({map:He("mane"),...i("mane",1),roughness:1}),O.is=new qt({map:He("is"),normalMap:He("is_n",!1),roughness:.12,clearcoat:1,clearcoatRoughness:.05,color:new Be(1.1,1.1,1.12)}),O.plank=Pe({map:He("plank"),...i("plank",1,1),roughness:.85}),O.enamelRed=new qt({color:11739162,roughness:.32,clearcoat:.8,clearcoatRoughness:.15})}var{PI:Yt,sin:Tp,cos:Bh,hypot:ic,max:xo,min:zh,abs:_x,exp:m2,atan2:hA}=Math,Rs=(i,e,t)=>{let n=xo(0,zh(1,(t-i)/(e-i)));return n*n*(3-2*n)},_o=(i,e,t,n,s,r=28)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*Bh(c),e+t*Tp(c)]}),Bt=(i,e,t,n,s=.14)=>[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]],wr=(i,e,t,n)=>[[i,e],[t,e],[t,n],[i,n]],wp=(i,e,t,n,s=44)=>{let r=Math.asin(n/t);return[[-n,-.6],[n,-.6],..._o(i,e,t,-Yt/2+r,1.5*Yt-r,s)]},vx=(i,e)=>{let t=i.map((n,s)=>{let r=[i[s-1],i[s+1]].map((h,d)=>{if(!h)return null;let f=(h[0]-n[0])*(d?1:-1),m=(h[1]-n[1])*(d?1:-1),_=ic(f,m);return[m/_,-f/_]}),o=r[0]||r[1],a=r[1]||r[0],c=o[0]+a[0],l=o[1]+a[1],u=2/xo(.4,c*c+l*l);return[c*u,l*u]});return[...i.map((n,s)=>[n[0]+t[s][0]*e,n[1]+t[s][1]*e]),...i.map((n,s)=>[n[0]-t[s][0]*e,n[1]-t[s][1]*e]).reverse()]},Ca=(i,e=10,t=!1)=>{let n=[],s=i.length,r=o=>t?i[(o+s)%s]:i[xo(0,zh(s-1,o))];for(let o=0;o<(t?s:s-1);o++)for(let a=0;a<e;a++){let c=a/e,[l,u,h,d]=[r(o-1),r(o),r(o+1),r(o+2)];n.push(u.map((f,m)=>.5*(2*u[m]+(h[m]-l[m])*c+(2*l[m]-5*u[m]+4*h[m]-d[m])*c*c+(3*u[m]-l[m]-3*h[m]+d[m])*c*c*c)))}return t||n.push(i[s-1]),n},Oh=(i,e,t,n,s,r)=>s*m2(-((i-t)**2+(e-n)**2)/(r*r)),gx=i=>(i=_x(i%2),i>1?2-i:i),xx=Array.from({length:49},(i,e)=>{let t=e/48*1.42*2*Yt,n=1.9-.74*t/(2*Yt);return[-1.9+n*Bh(t),1+n*Tp(t)]}),g2=[{name:"Bryggan",par:2,cup:[.6,6],polys:[[[-.6,-.6],[.6,-.6],[.6,1.2],[.3,1.5],[.88,4.8],[1.3,5.1],[1.3,6.8],[-.1,6.8],[-.1,5.1],[.32,4.8],[-.26,1.5],[-.6,1.2]]],openAt:(i,e)=>e>1.5&&e<4.8,pools:[[-1.9,.95,2.4,5.35]]},{name:"Fyren",par:3,cup:[0,5],polys:[wp(0,3.4,2.1,.6)],h:(i,e)=>.3*xo(0,(ic(i,e-3.4)-.95)/1.15)**2*(1-Rs(3.9,4.6,e))*Rs(1.2,2,e),blocks:[{p:_o(0,3.4,.95,0,2*Yt,36).slice(0,-1),top:3}]},{name:"V\xE5gorna",par:3,cup:[.2,7.7],polys:[Bt(-.7,-.6,.7,8.4)],h:(i,e)=>{let t=e+i*.55;return .14*(.5-.5*Bh(2*Yt*(t-1.2)/1.35))*(t>1.2&&t<1.2+1.35*4?1:0)}},{name:"B\xE5thuset",par:3,cup:[-.55,6.3],polys:[[[-.7,-.6],[.7,-.6],[1.15,.6],[1.15,7],[-1.15,7],[-1.15,.6]]],blocks:[[-1.15,-.92],[-.5,-.21],[.21,.5],[.92,1.15]].map(([i,e])=>({p:wr(i,3.2,e,4.3),top:2})),movers:[-.71,0,.71].map((i,e)=>({door:1,x:i,z:3.3,hx:.2,hz:.04,per:5.4,ph:e*2*Yt/3,thr:.1}))},{name:"Bojarna",par:3,cup:[0,5.9],polys:[[[-.7,-.6],[.7,-.6],[1.6,1.4],[1.6,5.6],[.9,6.6],[-.9,6.6],[-1.6,5.6],[-1.6,1.4]]],posts:[[0,2.1,.15,1.1],[-.85,2.9,.15,1.1],[.85,2.9,.15,1.1],[.05,3.7,.15,1.1],[-1,4.4,.15,1.1],[1,4.4,.15,1.1],[0,5,.15,1.1]]},{name:"H\xE4llarna",par:3,cup:[.55,5.6],polys:[Ca([[-.55,-.6],[.55,-.6],[.8,.7],[1.7,1.8],[1.5,3.1],[2.15,4.4],[1.6,6],[.3,6.5],[-1.2,5.9],[-1.55,4.4],[-1.1,3],[-1.65,1.9],[-.8,.8]],6,!0)],h:(i,e)=>Oh(i,e,-.05,2.3,.3,.55)+Oh(i,e,.95,3.9,.34,.6)+Oh(i,e,-.6,4.3,.26,.5)+Oh(i,e,1.2,2,.16,.4)},{name:"Sn\xE4ckan",par:4,cup:xx.at(-3),polys:[vx([[0,-.6],...xx],.27)],h:()=>0,zones:[{t:"yta",mu:.42}]},{name:"Kanonen",par:3,cup:[0,6.3],polys:[Bt(-.7,-.6,.7,2.3),_o(0,6.1,1.35,0,2*Yt,40).slice(0,-1)],h:(i,e)=>e>4?.2*zh(1,ic(i,e-6.1)/1.35)**2:0,blocks:[{p:[[-.7,1.2],[-.15,1.75],[-.15,2.3],[-.7,2.3]],top:.1},{p:[[.7,1.2],[.7,2.3],[.15,2.3],[.15,1.75]],top:.1}],tall:[[-.16,2.3,.16,2.3,.3]],rails:[{pts:[[0,0,1.85],[0,.02,2],[0,.1,2.18],[0,.5,2.68]],hw:.14,z:1.85,x:0,cannon:[2.4,.72],kind:"kanon"}],pools:[[-2.1,2.45,2.1,7.9]]},{name:"Skutan",par:3,cup:[0,6.7],polys:[Ca([[-.8,-.6],[.8,-.6],[1.15,.8],[1.3,2.6],[1.2,4.6],[.75,6.6],[0,7.9],[-.75,6.6],[-1.2,4.6],[-1.3,2.6],[-1.15,.8]],5,!0)],posts:[[0,1.9,.1],[0,5.2,.085]],blocks:[{p:wr(-.42,3.1,.42,3.85),top:.32},{p:wr(.62,1.1,.95,1.45),top:.3},{p:wr(-.95,4.5,-.62,4.85),top:.3}],up:.3,tilt:{a:.085,w:.9},pools:[[-2.4,-1.4,2.4,9]]}],x2=[{name:"Curlingbanan",par:2,cup:[0,7.6],polys:[Bt(-.95,-.6,.95,9.2,.3)],zones:[{t:"yta",mu:.22,ice:1}],posts:[[.28,3.1,.15],[-.42,4.6,.15],[.55,5.9,.15],[-.3,6.75,.15],[.12,8.3,.15]]},{name:"Halfpipen",par:3,cup:[.35,6.2],polys:[Bt(-1.2,-.6,1.2,7)],h:(i,e)=>e<3?1.05-1.05*Rs(.9,3,e):.85*Rs(3,5.1,e)},{name:"Slalombacken",par:3,cup:[.35,9.1],polys:[Bt(-.95,-.6,.95,9.8)],h:(i,e)=>1.3*(1-Rs(-1.5,9.4,e*.96+.3)),segs:[[-.95,2,.05,2.25,.14],[.95,3.8,-.05,4.05,.14],[-.95,5.6,.05,5.85,.14]],net:1},{name:"Igloon",par:3,cup:[0,3.4],polys:[wp(0,3.4,2.1,.6)],h:(i,e)=>.32*Rs(4.55,5.5,e)*(1-.3*zh(1,_x(i))),blocks:[{p:[..._o(0,3.4,1,Yt/2+.24,Yt/2-.24+2*Yt,34),..._o(0,3.4,.78,Yt/2-.3+2*Yt,Yt/2+.3,30)],top:1}]},{name:"Skidliften",par:3,cup:[-.35,7.3],polys:[Bt(-.75,-.6,.75,8)],h:(i,e)=>1.15*Rs(1.5,5.6,e),zones:[{t:"band",r:[-.24,1.4,.24,5.7],v:[0,1.25]}]},{name:"Sn\xF6bollarna",par:3,cup:[0,6.9],polys:[Bt(-1.35,-.6,1.35,7.6,.4)],movers:[0,1].map(i=>({orb:[0,2.5,.78],sp:.85,ph:i*Yt,r:.27})).concat([0,1,2].map(i=>({orb:[0,5,.8],sp:-.7,ph:i*2*Yt/3,r:.2})))},{name:"Glaci\xE4rsprickan",par:3,up:1.3,cup:[.1,5.9],polys:[Bt(-1.5,-.6,1.5,2.3,.01),Bt(-1.5,3.5,1.5,6.7,.01),wr(-1.12,2.3,-.8,3.5),[[.42,2.3],[.64,2.3],[.98,3.5],[.76,3.5]]],openAt:(i,e)=>e>2.28&&e<3.52,gaps:0},{name:"Isgrottan",par:4,cup:[-1,6.1],polys:[Bt(-1.45,-.6,1.45,6.7,.05)],zones:[{t:"yta",mu:.5,ice:1}],segs:[[-1.45,1.1,.75,1.1,.5],[.1,2,.1,2.9,.5],[.1,2,1.45,2,.5],[-1.45,2.9,-.6,2.9,.5],[.1,2.9,.8,2.9,.5],[-.6,3.8,1.45,3.8,.5],[-.6,3.8,-.6,4.7,.5],[.2,4.7,.2,5.6,.5],[.2,5.6,-1.45,5.35,.5],[.95,4.6,.95,6,.5]],thick:1},{name:"Linbanan",par:3,up:0,cup:[.45,8.5],polys:[Bt(-.8,-.6,.8,2.4),Bt(-1.2,6,1.2,9.2)],h:(i,e)=>e>4?1.4:0,blocks:[{p:[[-.8,1.3],[-.2,1.9],[-.2,2.4],[-.8,2.4]],top:.1},{p:[[.8,1.3],[.8,2.4],[.2,2.4],[.2,1.9]],top:.1}],tall:[[-.2,2.4,.2,2.4,1]],rails:[{pts:Ca([[0,0,2.05],[0,.12,2.5],[0,1.6,5],[0,1.72,5.7],[0,1.4,6.2]],8),hw:.19,z:2.05,x:0,cv:1.5,keep:.72,kind:"linbana"}]}],_2=[{name:"Kaktusf\xE4ltet",par:3,cup:[0,6.6],polys:[Bt(-1.25,-.6,1.25,7.3,.3)],posts:[[-.35,1.5],[.4,1.7],[-.95,2.1],[.95,2.4],[0,2.5],[-.5,3.2],[.5,3.3],[-1,3.9],[.05,4],[1,4.1],[-.5,4.8],[.55,4.9],[0,5.6],[-.95,5.6],[.95,5.8]].map(i=>[...i,.075])},{name:"Pyramidtrappan",par:3,cup:[-.35,7.2],polys:[Bt(-.95,-.6,.95,7.9)],h:(i,e)=>e<3.4?1*Rs(.9,2.9,e):xo(0,1-.2*Math.floor((e-3.4)/.42+1))},{name:"Gruvbanan",par:3,cup:[.1,9.1],polys:[Bt(-.7,-.6,.7,2.3),Bt(-1.05,7.1,1.05,9.9)],blocks:[{p:[[-.7,1.2],[-.14,1.75],[-.14,2.3],[-.7,2.3]],top:.1},{p:[[.7,1.2],[.7,2.3],[.14,2.3],[.14,1.75]],top:.1}],rails:[{pts:Ca([[0,0,1.9],[0,.05,2.2],[0,.6,3],[.35,.3,3.6],[1.1,.06,4.1],[1.35,.1,4.9],[.8,.48,5.4],[-.3,.5,5.6],[-.75,.2,6.1],[-.35,.03,6.7],[0,0,7.05],[0,0,7.35]],10),hw:.13,z:1.9,x:0,loss:.3,min:.9,kind:"gruva"}]},{name:"Skallerormen",par:4,cup:[1.35,7],polys:[vx([[0,-.6],[0,1.2],[1.35,2.55],[-.1,4],[1.35,5.45],[1.35,7.5]],.44)]},{name:"Oasen",par:3,cup:[-.4,6.2],polys:[Ca([[-.6,-.6],[.6,-.6],[1.3,1],[1.8,2.8],[1.75,4.8],[1.1,6.5],[-.2,7],[-1.4,6.5],[-1.85,4.8],[-1.75,2.8],[-1.2,1]],6,!0)],zones:[{t:"vatten",c:[.35,3.6,.62]},...[[-.35,1.9,.42],[-1.35,3.5,.36],[1.4,3.2,.34],[-.45,4.75,.4],[.75,5.3,.42],[1.1,1.75,.3]].map(i=>({t:"sand",c:i,mu:5}))]},{name:"Yxorna",par:3,cup:[0,6.9],polys:[Bt(-.55,-.6,.55,7.6)],movers:[[1.9,0],[3.5,2.1],[5.1,4.2]].map(([i,e])=>({pen:1,z:i,len:1.25,amp:.95,sp:2,ph:e,hx:.2,hz:.025}))},{name:"Saloonen",par:3,cup:[.65,6.3],polys:[Bt(-1.15,-.6,1.15,7)],blocks:[{p:wr(-1.15,3.1,-.53,4.1),top:2},{p:wr(.53,3.1,1.15,4.1),top:2}],movers:[0,Yt/2].map(i=>({spin:.8,x:0,z:3.6,ph:i,hx:.5,hz:.025,tall:1}))},{name:"Tornadon",par:3,cup:[0,6.4],polys:[[[-.7,-.6],[.7,-.6],[1.7,1.2],[1.7,5.9],[1,7.1],[-1,7.1],[-1.7,5.9],[-1.7,1.2]]],zones:[{t:"virvel",m:[1,.55,3.6,1.5,.37],r:1,k:3.6,pull:1.6}]},{name:"Skarab\xE9n",par:3,cup:[-3.7,3.2],polys:[(()=>{let i=[0,3.2],e=1.6,t=Math.asin(.55/e),n=Math.asin(.5/e);return[[-.55,-.6],[.55,-.6],..._o(...i,e,-Yt/2+t,Yt-n,34),[-4.4,3.7],[-4.4,2.7],..._o(...i,e,Yt+n,1.5*Yt-t,12)]})()],zones:[{t:"skiva",c:[0,3.2,1.25],w:1.35}],posts:[[0,3.2,.3]]}],v2=2.3,y2=()=>{let i=[[0,2.2,1.3],[0,2.2,1.7],[.12,2.16,2.1]],e=[0,3.4],t=1.02,n=60,s=-Yt/2+.35,r=s+2*Yt*2.5-.35+Yt-0;for(let a=0;a<=n;a++){let c=a/n,l=s+(2*Yt*2+Yt/2-.35)*c;i.push([e[0]+t*Bh(l),2.1*(1-c)+.02,e[1]+t*Tp(l)])}let o=i.at(-1);return i.push([o[0],0,o[2]+.4],[o[0],0,o[2]+.8],[o[0],0,o[2]+1.05]),Ca(i,4)},yx=[{name:"Startbanan",par:2,cup:[.3,9.6],polys:[Bt(-.65,-.6,.65,10.4)],h:(i,e)=>.75*Rs(4.6,7.4,e),zones:[{t:"fart",r:[-.3,1.9,.3,2.7],a:[0,5]},{t:"fart",r:[-.3,3.9,.3,4.5],a:[0,4]},{t:"fart",r:[-.62,8.2,-.05,8.7],a:[5,0]}]},{name:"Kratrarna",par:3,up:.3,cup:[.55,6.2],polys:[Bt(-1.55,-.6,1.55,7.2,.4)],h:(i,e)=>{let t=0;for(let[n,s,r,o]of[[-.1,1.9,.5,.2],[1,3,.45,.18],[-.95,3.3,.5,.2],[.15,4.3,.5,.2],[-.8,5.6,.45,.17],[.55,6.2,.42,.1]]){let a=ic(i-n,e-s)/r;a<1.7&&(t+=a<1?-o*(1-a*a)+o*.28*a**6:o*.28*(1-Rs(1,1.7,a)))}return t}},{name:"Maskh\xE5let",par:3,cup:[.6,7.6],polys:[Bt(-1.1,-.6,1.1,3.2),Bt(-1.3,4.6,1.3,8.4)],zones:[{t:"port",c:[-.6,2.4,.17],to:[-.7,5],da:.35},{t:"port",c:[.6,2.4,.17],to:[.9,5],da:0}],segs:[[0,1.2,0,3.2,.09],[.1,6.4,1.3,6.4,.09]]},{name:"Gravitationsbrunnen",par:2,cup:[0,3.9],polys:[wp(0,3.9,2.4,.6,56)],h:(i,e)=>{let t=ic(i,e-3.9);return e<1.4&&t>2.4?1.1:1.1-1.05*xo(0,1-xo(t,.13)/2.4)**1.7},zones:[{t:"yta",mu:.3,glas:1}],posts:[[0,1.75,.2]],movers:[0,1,2].map(i=>({orb:[0,3.9,1.05],sp:.8,ph:i*2*Yt/3,r:.17,sten:1}))},{name:"Hoppstenarna",par:3,up:1.5,cup:[0,7.6],polys:[Bt(-.7,-.6,.7,1.9),Bt(-.9,2.7,.9,4.8),Bt(-1.1,5.6,1.1,8.3)],openAt:(i,e)=>e>1.85&&e<2.95||e>4.65&&e<5.8,zones:[{t:"hopp",c:[0,1.45,.34],vy:1.3},{t:"hopp",c:[0,4.3,.4],vy:1.3}],gaps:1},{name:"Omloppsbanan",par:3,cup:[0,6.3],polys:[Bt(-1.7,-.6,1.7,7,.5)],blocks:[{p:wr(-.62,3.5,.62,3.75),top:.1}],posts:[[-1.02,2.3,.23],[1.02,4.9,.27]],zones:[{t:"brunn",c:[-1.02,2.3,1.25],k:1.7},{t:"brunn",c:[1.02,4.9,1.25],k:1.7}]},{name:"Pressarna",par:3,cup:[0,7.3],polys:[Bt(-.6,-.6,.6,8)],movers:[1.9,3.4,4.9].map((i,e)=>({door:1,press:1,x:0,z:i,hx:.59,hz:.22,per:3.6,ph:-e*1.5,thr:-.1}))},{name:"Solpanelerna",par:3,cup:[.4,6.8],polys:[Bt(-1.2,-.6,1.2,7.5,.05)],h:(i,e)=>.13*gx(i/.6)*gx((e-1.2)/.6)*(e>1.2&&e<6?1:0)},{name:"Raketen",par:3,cup:[.1,7.3],polys:[Bt(-.6,-.6,.6,1.75),Bt(-1.4,4.1,1.7,8,.3)],h:(i,e)=>e<2?2.2:0,blocks:[{p:[[-.6,.8],[-.15,1.2],[-.15,1.75],[-.6,1.75]],top:.1},{p:[[.6,.8],[.6,1.75],[.15,1.75],[.15,1.2]],top:.1}],rails:[{pts:y2(),hw:.14,z:1.3,x:0,loss:.45,kind:"spiral"}],tall:[]}];yx.forEach(i=>i.g=v2);var Sx=[...g2,...x2,..._2,...yx].map(i=>({h:()=>0,...i}));var{PI:sc,sin:Cp,cos:Ip,hypot:Rp,max:Mx,min:bx}=Math,S2=i=>Math.abs(i)<1?.5+.5*Ip(sc*i):0,Ar=(i,e,t)=>{let n=Mx(0,bx(1,(t-i)/(e-i)));return n*n*(3-2*n)},M2=(i,e,t,n,s,r=24)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*Ip(c),e+t*Cp(c)]}),kh=(i,e,t,n,s=.14)=>[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]],Rr=i=>1.25*Cp(2*sc*i/7.4)*Ar(-.2,1.2,i),Ex=i=>(Rr(i+.01)-Rr(i-.01))/.02,b2=()=>{let i=[],e=[];for(let n=-.6;n<=8.3;n+=.15){let s=Ex(n),r=Rp(1,s),o=1/r,a=-s/r;i.push([Rr(n)-o*.56,n-a*.56]),e.push([Rr(n)+o*.56,n+a*.56])}return[...e.reverse(),...i]},Ti={r:.4,z:3.2,x0:-.2,x1:.2},E2=()=>{let i=[[-.2,0,2.9]];for(let e=0;e<=64;e++){let t=e/64*2*sc;i.push([-.2+.4*Ar(0,1,e/64),Ti.r*(1-Ip(t)),Ti.z+Ti.r*Cp(t)])}return i.push([.2,0,3.6]),i},Ap=(i,e,t,n,s)=>{let r=[i,.6,5.5],o=[i,.6,6.1],a=[e-n*.9,.02,t-s*.9],c=[e,0,t],l=[];for(let u=0;u<=30;u++){let h=u/30,d=1-h;l.push([0,1,2].map(f=>d*d*d*r[f]+3*d*d*h*o[f]+3*d*h*h*a[f]+h*h*h*c[f]))}return l},Ht=[{name:"Uppv\xE4rmningen",par:2,cup:[0,5.7],polys:[kh(-.7,-.6,.7,6.5)],h:(i,e)=>.15*S2((e-3)/1)},{name:"Kr\xF6ken",par:2,cup:[3.5,4.86],polys:[[[-.7,-.6],[.7,-.6],[.7,4],[4.2,4],[4.2,5.6],[.68,5.6],[-.7,4.2]]],h:()=>0,posts:[[1.9,5.25,.13]],way:[[0,4.7]]},{name:"V\xE4derkvarnen",par:3,cup:[.3,6.7],polys:[[[-.7,-.6],[.7,-.6],[.7,4.2],[1.15,4.9],[1.15,7.1],[.85,7.4],[-.85,7.4],[-1.15,7.1],[-1.15,4.9],[-.7,4.2]]],h:()=>0,blocks:[{p:[[-.7,3.2],[-.17,3.2],[-.17,4.2],[-.7,4.2]],top:3},{p:[[.17,3.2],[.7,3.2],[.7,4.2],[.17,4.2]],top:3}],mill:{z:3.02,y:1.2,len:1.13,w:.1,n:4,sp:.85},way:[[0,3],[0,4.4]]},{name:"Vulkanen",par:3,cup:[0,5],polys:[[[-.7,-.6],[.7,-.6],...M2(0,5,1.75,-sc/2+.41,1.5*sc-.41,44)]],h:(i,e)=>{let t=Rp(i,e-5);return .4*(1-Ar(.24,1.3,t))-.05*(1-Ar(.06,.26,t))}},{name:"Loopen",par:3,cup:[.25,7],polys:[kh(-.7,-.6,.7,8)],h:()=>0,blocks:[{p:[[-.7,2.1],[-.32,2.85],[-.32,3.32],[-.7,3.32]],top:.1},{p:[[.7,1.7],[.7,3.32],[-.08,3.32],[-.08,2.85]],top:.1}],segs:[[-.32,3.32,-.08,3.32,.1]],rails:[{pts:E2(),hw:.12,z:2.9,x:-.2,loss:.35,loop:!0}],way:[[-.2,2.8],[.2,3.7]]},{name:"Hoppet",par:3,cup:[.3,6.5],polys:[[[-.7,-.6],[.7,-.6],[.7,1.2],[1.85,1.2],[1.85,7.6],[-1,7.6],[-1,4.5],[1.35,4.5],[1.35,3],[.7,3],[-.7,3]]],open:[6,7,9],h:(i,e)=>i<.7&&e<3.01?.24*Mx(0,(e-1.9)/1.1)**1.6:0,segs:[[.7,1.9,.7,3,.3]],water:[-1.7,3,1.35,4.5],way:[[0,3],[0,4.7]]},{name:"Stockarna",par:3,cup:[0,7.2],polys:[kh(-.8,-.6,.8,8)],h:(i,e)=>.1*Ar(5.2,6.4,e),movers:[{z:2.3,a:.4,sp:1.3,ph:0,hx:.4,hz:.09},{z:4.3,a:.4,sp:1.6,ph:2,hx:.4,hz:.09}]},{name:"Ormen",par:3,cup:[Rr(7.7),7.7],polys:[b2()],h:(i,e)=>{let t=Ex(e),n=(i-Rr(e))/Rp(1,t);return .16*bx(1.3,(n/.56)**2)*Ar(.2,1.2,e)*(1-Ar(6.6,7.4,e))},sand:[[Rr(6.6)+.2,6.62,.22]],way:[1.2,2,3,4,5,5.8,6.8].map(i=>[Rr(i),i])},{name:"Slottet",par:3,cup:[.05,9.4],polys:[[[-.7,-.6],[.7,-.6],[.7,5.6],[-.7,5.6]],kh(-1.9,6.9,1.9,10.2,.4)],h:(i,e)=>e<6?.6*Ar(2,4,e):0,tall:[[-.75,5.6,.75,5.6,3],[-1.9,6.9,1.9,6.9,3]],rails:[{pts:Ap(0,0,7.05,0,1),hw:.11,z:5.52,x:0,loss:.3},{pts:Ap(-.45,-1.35,7.05,-.2,1),hw:.11,z:5.52,x:-.45,loss:.3},{pts:Ap(.45,1.35,7.05,.2,1),hw:.11,z:5.52,x:.45,loss:.3}],movers:[{z:8.2,x:.44,spin:1.5,hx:.5,hz:.05}],way:[[0,5.5],[0,7.1]]}];Ht.push(...Sx);var Ia=["Parken","Sk\xE4rg\xE5rden","Fj\xE4llet","\xD6knen","M\xE5nbasen"];Ht.forEach((i,e)=>{i.i=e,i.start=[0,0]});var ft=.03,is=.078,T2=9.81,cn=1/480,Ax=7,Np=.09,$t=-.2,Pa=.13,{hypot:Zt,sqrt:w2,abs:rr,sin:wi,cos:Vi,tan:A2,floor:Tx}=Math,Pp=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Hh=(i,e,t)=>{let n=i[2]-i[0],s=i[3]-i[1],r=Math.max(0,Math.min(1,((e-i[0])*n+(t-i[1])*s)/(n*n+s*s)));return[i[0]+r*n,i[1]+r*s]},Cr=.2,Lp=class{constructor(e){this.H=e,this.g=e.g||T2,this.floor=$t-(e.up||0),this.mu=.85;for(let a of e.zones||[])a.t==="yta"&&(this.mu=a.mu);this.Z=(e.zones||[]).filter(a=>a.t!=="yta");let t=this.walls=[];e.polys.forEach((a,c)=>a.forEach((l,u)=>{let h=a[(u+1)%a.length];!(c===0&&e.open?.includes(u))&&!e.openAt?.((l[0]+h[0])/2,(l[1]+h[1])/2)&&t.push([l[0],l[1],h[0],h[1],Np,1])}));for(let a of e.blocks||[])a.p.forEach((c,l)=>{let u=a.p[(l+1)%a.p.length];t.push([c[0],c[1],u[0],u[1],a.top])});for(let a of[...e.segs||[],...e.tall||[]])t.push(a);let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a of e.polys)for(let[c,l]of a)n=Math.min(n,c),s=Math.max(s,c),r=Math.min(r,l),o=Math.max(o,l);this.box=[n,r,s,o],n-=.4,r-=.4,this.x0=n,this.z0=r,this.nx=Math.ceil((s+.4-n)/Cr),this.nz=Math.ceil((o+.4-r)/Cr),this.cells=[];for(let a=0;a<this.nz;a++)for(let c=0;c<this.nx;c++){let l=n+(c+.5)*Cr,u=r+(a+.5)*Cr,h=t.filter(f=>{let m=Hh(f,l,u);return Zt(m[0]-l,m[1]-u)<Cr*.71+ft+.02}),d=e.polys.some(f=>f.some((m,_)=>{let g=f[(_+1)%f.length],p=Hh([m[0],m[1],g[0],g[1]],l,u);return Zt(p[0]-l,p[1]-u)<Cr*.71}));this.cells.push({w:h,e:d,i:e.polys.some(f=>Pp(f,l,u))})}for(let a of e.rails||[]){a.len=[0];for(let c=1;c<a.pts.length;c++){let l=a.pts[c-1],u=a.pts[c];a.len.push(a.len[c-1]+Zt(u[0]-l[0],u[1]-l[1],u[2]-l[2]))}a.L=a.len.at(-1)}}cell(e,t){let n=Tx((e-this.x0)/Cr),s=Tx((t-this.z0)/Cr);return n<0||s<0||n>=this.nx||s>=this.nz?null:this.cells[s*this.nx+n]}on(e,t){let n=this.cell(e,t);return!!n&&(n.e?this.H.polys.some(s=>Pp(s,e,t)):n.i)}h(e,t){return this.H.h(e,t)}},Dp=(i,e)=>{let t=i.m;return[t[0]*wi(t[1]*e),t[2]+t[3]*wi(t[4]*e+1)]},Vh=(i,e)=>i.tilt.a*wi(i.tilt.w*e),R2=[],jn=i=>R2[i]||=new Lp(Ht[i]),wx=(i,e)=>{let t=1;for(;t<i.len.length-1&&i.len[t]<e;)t++;let n=i.pts[t-1],s=i.pts[t],r=i.len[t]-i.len[t-1]||1e-6,o=(e-i.len[t-1])/r;return{p:n.map((a,c)=>a+(s[c]-a)*o),d:n.map((a,c)=>(s[c]-a)/r)}},vo=(i,e,t)=>({x:i,y:t.h(i,e)+ft,z:e,vx:0,vy:0,vz:0,g:!0,rest:!0,rail:null,done:null}),Up=(i,e,t)=>{i.vx=wi(e)*t,i.vz=Vi(e)*t,i.vy=0,i.rest=!1,i.done=null,i.t=0,i.mt=0,i.still=0},or=(i,e)=>i.spin?{x:i.x,z:i.z,a:i.spin*e+(i.ph||0),vx:0,w:i.spin}:i.orb?{x:i.orb[0]+i.orb[2]*Vi(i.sp*e+i.ph),z:i.orb[1]+i.orb[2]*wi(i.sp*e+i.ph),a:0,vx:-i.orb[2]*i.sp*wi(i.sp*e+i.ph),vz:i.orb[2]*i.sp*Vi(i.sp*e+i.ph),w:0}:i.door?{x:i.x,z:i.z,a:0,vx:0,w:0,y:.42*Math.max(0,Math.min(1,(wi(2*Math.PI*e/i.per+i.ph)-i.thr)*4+.5))}:i.pen?(()=>{let t=i.amp*wi(i.sp*e+i.ph);return{x:i.len*wi(t),z:i.z,a:0,vx:i.len*Vi(t)*i.amp*i.sp*Vi(i.sp*e+i.ph),w:0,y:i.len*(1-Vi(t))+.012,th:t}})():{x:i.a*wi(i.sp*e+i.ph),z:i.z,a:0,vx:i.a*i.sp*Vi(i.sp*e+i.ph),w:0};function Gh(i,e,t,n){if(e.rest||e.done)return;let s=i.H;if(e.t+=cn,e.rail){let p=e.rail,x=p.r,S=wx(x,p.s);x.cv?p.v=x.cv:p.v-=i.g*(5/7)*S.d[1]*cn+Math.sign(p.v)*.25*cn,x.min&&p.v<x.min&&(p.v=x.min),!x.cv&&!x.min&&rr(p.v)<.06&&rr(S.d[1])<.12&&(p.v=-.35),p.s+=p.v*cn;let y=wx(x,Math.max(0,Math.min(x.L,p.s)));if([e.x,e.y,e.z]=y.p,e.y+=ft,e.vx=y.d[0]*p.v,e.vy=y.d[1]*p.v,e.vz=y.d[2]*p.v,p.s>=x.L&&x.cannon){let E=x.cannon[0]+x.cannon[1]*p.v0;e.vx=y.d[0]*E,e.vy=y.d[1]*E,e.vz=y.d[2]*E,e.rail=null,e.g=!1,n?.("kanon",1)}else if(p.s>=x.L){let E=x.keep?p.v0*x.keep:p.v*(1-x.loss),M=Zt(y.d[0],y.d[2])||1;e.vx=y.d[0]/M*E,e.vz=y.d[2]/M*E,e.vy=0,e.rail=null,e.g=!0,e.z+=.02}else p.s<=0&&(e.vy=0,e.rail=null,e.g=!0,e.z-=.03,e.vz=-rr(p.v)*.8,e.vx=0);return}let[r,o]=s.cup,a=e.x,c=e.z,l=Zt(e.x-r,e.z-o),u=i.on(e.x,e.z);e.vy-=0;let h=i.g,d=u?i.h(e.x,e.z):i.floor,f=!1;if(l<is&&e.y<d+ft*3){e.vy-=h*cn,e.g=!1;let p=l>1e-6?1/l:0,x=(e.x-r)*p,S=(e.z-o)*p;if(e.y<d){let y=is-ft;if(l>y){e.x=r+x*y,e.z=o+S*y;let E=e.vx*x+e.vz*S;E>0&&(e.vx-=1.35*E*x,e.vz-=1.35*E*S,e.clk||n?.("kopp",E),e.clk=1)}if(e.y<d-Pa+ft){e.y=d-Pa+ft,e.done="hole",e.rest=!0,e.vx=e.vy=e.vz=0,n?.("hal",1);return}}else{let y=-x*(is-l),E=-S*(is-l),M=e.y-d,v=Zt(y,M,E);if(v<ft&&v>1e-6){let b=y/v,C=M/v,w=E/v,N=e.vx*b+e.vy*C+e.vz*w;e.x+=b*(ft-v),e.y+=C*(ft-v),e.z+=w*(ft-v),N<0&&(e.vx-=1.25*N*b,e.vy-=1.25*N*C,e.vz-=1.25*N*w)}}}else{let p=e.y-ft-d;if(p<=0||e.g&&p<.006){if(u)if(p<-.022&&s.i>8){let S=-(i.h(e.x+.03,e.z)-i.h(e.x-.03,e.z)),y=-(i.h(e.x,e.z+.03)-i.h(e.x,e.z-.03));i.on(e.x-Math.sign(e.vx)*.03,e.z-Math.sign(e.vz)*.03)||(S=-e.vx,y=-e.vz);let E=Zt(S,y)||1;S/=E,y/=E;let M=e.vx*S+e.vz*y;M<0&&(e.vx-=1.5*M*S,e.vz-=1.5*M*y),e.x=e.px+S*.002,e.z=e.pz+y*.002,e.vy-=h*cn,e.y+=e.vy*cn,i.on(e.x,e.z)&&e.y-ft<i.h(e.x,e.z)&&(e.y=i.h(e.x,e.z)+ft,e.vy=Math.max(0,e.vy)),e.nw=(e.nw||0)+1,e.nw>2e3&&(e.rest=!0,e.nw=0);return}else{let S=-(i.h(e.x+.004,e.z)-i.h(e.x-.004,e.z))/.008,y=-(i.h(e.x,e.z+.004)-i.h(e.x,e.z-.004))/(2*.004);Zt(S,y)>3&&(S=y=0);let E=1/w2(S*S+y*y+1),M=E;S*=E,y*=E;let v=e.vx*S+e.vy*M+e.vz*y,b=!e.g;e.y=d+ft;let C=b&&v<-.35?1.38:1;if(C>1&&n?.("duns",-v),e.vx-=C*v*S,e.vy-=C*v*M,e.vz-=C*v*y,e.g=C===1,f=e.g,f){let w=h*5/7,N=w*M*S,z=w*M*y,U=-w*(1-M*M),k=Zt(e.vx,e.vy,e.vz),G=i.mu,Z=N,q=z,ne=0,J=0;for(let ie of i.Z){if(ie.t==="virvel"){let[Ge,Ae]=Dp(ie,t),Xe=e.x-Ge,st=e.z-Ae,ze=Zt(Xe,st);if(ze<ie.r){let tt=Math.min(1,(1-ze/ie.r)*2.2),lt=1/Math.max(ze,.08);Z+=tt*(-st*lt*ie.k-Xe*lt*ie.pull),q+=tt*(Xe*lt*ie.k-st*lt*ie.pull)}continue}let _e=ie.c,et=ie.r,ee=_e?e.x-_e[0]:0,Re=_e?e.z-_e[1]:0,De=_e?Zt(ee,Re):0;if(!(_e?De>_e[2]:e.x<et[0]||e.x>et[2]||e.z<et[1]||e.z>et[3])){if(ie.t==="sand")G=ie.mu;else if(ie.t==="fart")Z+=ie.a[0],q+=ie.a[1],e.fz||n?.("fart",1),e.fz=30;else if(ie.t==="band")ne=ie.v[0],J=ie.v[1],G=3.2;else if(ie.t==="skiva"){let Ge=Math.max(0,Math.min(1,(9-e.t)/2));ne=-Re*ie.w*Ge,J=ee*ie.w*Ge,G=1.5}else if(ie.t==="brunn"){let Ge=ie.k*(1-De/_e[2])**.5/Math.max(De,.05);Z-=ee*Ge,q-=Re*Ge}else if(ie.t==="vatten"){e.done="water",e.rest=!0,n?.("water",1);return}else if(ie.t==="hopp"){if(De<_e[2]-.02){e.vy=ie.vy,e.y+=.008,e.g=!1,n?.("hopp",1),e.x+=e.vx*cn,e.z+=e.vz*cn;return}}else if(ie.t==="port"){let Ge=ie.da,Ae=Vi(Ge),Xe=wi(Ge),st=e.vx,ze=e.vz,tt=Zt(st,ze)||1,lt=Math.max(tt,1)/tt;e.vx=(st*Ae+ze*Xe)*lt,e.vz=(-st*Xe+ze*Ae)*lt,e.x=ie.to[0],e.z=ie.to[1],e.y=i.h(e.x,e.z)+ft,n?.("port",1);return}}}e.fz&&e.fz--,s.tilt&&(Z+=w*wi(Vh(s,t)));for(let ie of s.sand||[])Zt(e.x-ie[0],e.z-ie[1])<ie[2]&&(G=5);let he=s.tilt?0:Zt(Z,q);if(k<.035&&he<G*1.05&&!ne&&!J){if(e.vx=e.vy=e.vz=0,(e.still+=cn)>.15){e.rest=!0;return}}else{e.still=0,e.vx+=Z*cn,e.vy+=U*cn,e.vz+=q*cn,k=Zt(e.vx-ne,e.vy,e.vz-J);let ie=Math.max(0,1-(G+.06*k)*cn/Math.max(k,1e-6));e.vx=ne+(e.vx-ne)*ie,e.vy*=ie,e.vz=J+(e.vz-J)*ie}if(e.t>(e.mt||0)+1||e.t<e.mt){if(e.mt&&Zt(e.x-e.mx,e.z-e.mz)<.012&&e.t>e.mt){e.vx=e.vy=e.vz=0,e.rest=!0;return}e.mt=e.t,e.mx=e.x,e.mz=e.z}if(e.t>25){e.vx=e.vy=e.vz=0,e.rest=!0;return}}}else if(p<=0||e.y<0){e.done=(s.pools||(s.water?[s.water]:[])).some(x=>e.x>x[0]-.05&&e.x<x[2]+.05&&e.z>x[1]-.05&&e.z<x[3]+.05)?"water":"out",e.rest=!0,n?.(e.done,1);return}}else e.g=!1;f||(e.vy-=h*cn)}e.px=e.x,e.pz=e.z,e.x+=e.vx*cn,e.y+=e.vy*cn,e.z+=e.vz*cn;for(let p of s.rails||[])if(rr(e.x-p.x)<p.hw&&e.z>=p.z&&c<p.z&&e.vz>0){e.rail={r:p,s:.001,v:e.vz,v0:e.vz},n?.("rals",e.vz);return}let m=(p,x,S,y,E=0,M=0)=>{e.x+=p*S,e.z+=x*S;let v=(e.vx-E)*p+(e.vz-M)*x;v<0&&(e.vx-=(1+y)*v*p,e.vz-=(1+y)*v*x,e.still=0,v<-.08&&n?.("vagg",-v))},_=i.cell(e.x,e.z);if(_)for(let p of _.w){let x=Hh(p,e.x,e.z),S=e.x-x[0],y=e.z-x[1],E=Zt(S,y);E<ft&&e.y-ft<(i.on(x[0],x[1])||p[5]||p[4]<1?s.h(x[0],x[1]):0)+p[4]&&(E<1e-7?(e.x=a,e.z=c,e.vx*=-.5,e.vz*=-.5):m(S/E,y/E,ft-E,.74))}for(let p of s.posts||[]){let x=e.x-p[0],S=e.z-p[1],y=Zt(x,S);y<ft+p[2]&&(m(x/y,S/y,ft+p[2]-y,.7),p[3]&&(e.vx+=x/y*p[3],e.vz+=S/y*p[3],n?.("studs",1)))}for(let p of s.movers||[]){let x=or(p,t);if(x.y>ft*2)continue;if(p.orb){let q=e.x-x.x,ne=e.z-x.z,J=Zt(q,ne);J<ft+p.r&&e.y<p.r*2&&m(q/J,ne/J,ft+p.r-J,.6,x.vx,x.vz);continue}let S=Vi(x.a),y=wi(x.a),E=e.x-x.x,M=e.z-x.z,v=E*S-M*y,b=E*y+M*S,C=Math.max(-p.hx,Math.min(p.hx,v)),w=Math.max(-p.hz,Math.min(p.hz,b)),N=v-C,z=b-w,U=Zt(N,z),k;if(U>=ft||e.y-d>.5)continue;U<1e-6?(N=0,z=b>=0?1:-1,k=ft+p.hz-rr(b),U=1):k=ft-U,N/=U,z/=U;let G=N*S+z*y,Z=-N*y+z*S;m(G,Z,k,.55,x.vx+x.w*M,-x.w*E)}let g=s.mill;if(g&&rr(e.z-g.z)<ft+.025)for(let p=0;p<g.n;p++){let x=g.sp*t+p*2*Math.PI/g.n;if(Vi(x)<=0)continue;let S=g.y-e.y;if(S/Vi(x)>g.len+ft)continue;let y=A2(x)*S,E=e.x-y;if(rr(E)<g.w/Vi(x)+ft){let M=e.z<g.z?-1:1;m(0,M,ft+.025-rr(e.z-g.z),.5),e.vx+=Math.max(-1,Math.min(1,g.sp*S))*.3;break}}}function Rx(i,e,t=.95){let n=e.x-i.x,s=e.y-i.y,r=e.z-i.z;rr(s)<ft&&(s=0);let o=Zt(n,s,r)||1;n/=o,s/=o,r/=o;let a=(i.vx-e.vx)*n+(i.vy-e.vy)*s+(i.vz-e.vz)*r;if(a<=.02)return null;let c=(1+t)/2*a;return i.vx-=c*n,i.vy-=c*s,i.vz-=c*r,i.x=e.x-n*ft*2.002,i.z=e.z-r*ft*2.002,s&&(i.y=e.y-s*ft*2.002),i.still=0,{x:c*n,y:c*s,z:c*r,v:a}}function Fp(i,e,t,n,s){let r={...e,rail:null};Up(r,t,n);let o=s,a=0;for(;!r.rest&&a++<480*26;)Gh(i,r,o),o+=cn;return r.sec=a*cn,r}var ci=.07;function Cx(i){if(i.F)return i.F;let[e,t,n,s]=i.box,r=i.H,o=Math.ceil((n-e)/ci)+1,a=Math.ceil((s-t)/ci)+1,c=o*a,l=new Float64Array(c).fill(1e9),u=new Uint8Array(c),h=new Float32Array(c),d=(x,S)=>Math.max(0,Math.min(a-1,Math.round((S-t)/ci)))*o+Math.max(0,Math.min(o-1,Math.round((x-e)/ci)));for(let x=0;x<a;x++)for(let S=0;S<o;S++){let y=e+S*ci,E=t+x*ci,M=x*o+S,v=i.cell(y,E);h[M]=i.on(y,E)?r.h(y,E):-9;let b=h[M]>-9;if(!b&&(r.water?y<1.35&&E>2.9&&E<4.6:r.gaps)&&y>e&&y<n&&(b=!0,u[M]=2),b)for(let C of v?.w||[]){let w=Hh(C,y,E);if(Zt(w[0]-y,w[1]-E)<ci*.72){b=!1;break}}if(b)for(let C of r.posts||[])Zt(C[0]-y,C[1]-E)<C[2]+.02&&(b=!1);if(b)for(let C of r.zones||[])C.t==="vatten"&&Zt(C.c[0]-y,C.c[1]-E)<C.c[2]+.04&&(b=!1);for(let C of r.blocks||[])b&&Pp(C.p,y,E)&&(b=!1);b?u[M]||(u[M]=1):u[M]=0}let f={},m=(x,S,y)=>(f[S]||=[]).push([x,y]);for(let x of r.rails||[]){let S=x.pts.at(-1),y=S[0],E=S[2];x.cannon&&([y,E]=[0,6]);for(let M of[-.07,0,.07])for(let v of[0,.07,.14,.21])for(let b of[0,.1,.2])m(d(x.x+M,x.z-v),d(y,E+b),1.5)}for(let x of r.zones||[])x.t==="port"&&m(d(x.c[0],x.c[1]),d(...x.to),.3);let _=[[0,d(...r.cup)]];l[_[0][1]]=0;let g=(x,S)=>{let y=_.push([x,S])-1;for(;y;){let E=y-1>>1;if(_[E][0]<=x)break;[_[E],_[y]]=[_[y],_[E]],y=E}},p=()=>{let x=_[0],S=_.pop();if(_.length){_[0]=S;let y=0;for(;;){let E=2*y+1;if(E>=_.length||(E+1<_.length&&_[E+1][0]<_[E][0]&&E++,_[E][0]>=_[y][0]))break;[_[E],_[y]]=[_[y],_[E]],y=E}}return x};for(;_.length;){let[x,S]=p();if(x>l[S])continue;let y=S%o,E=S/o|0;for(let M=-1;M<2;M++)for(let v=-1;v<2;v++){let b=y+M,C=E+v;if(!M&&!v||b<0||C<0||b>=o||C>=a)continue;let w=C*o+b;if(!u[w]||M&&v&&(!u[E*o+b]||!u[C*o+y])||r.i>8&&u[w]===1&&u[S]===1&&h[S]-h[w]>.1)continue;let N=x+ci*Zt(M,v)*(u[w]===2?1.4:1);N<l[w]-1e-6&&(l[w]=N,g(N,w))}for(let[M,v]of f[S]||[])x+v<l[M]&&(l[M]=x+v,g(x+v,M))}return i.F={D:l,at(x,S){let y=Math.round((x-e)/ci),E=Math.round((S-t)/ci),M=1e9;for(let v=0;v<4&&M>1e8;v++)for(let b=-v;b<=v;b++)for(let C=-v;C<=v;C++){let w=y+b,N=E+C;w>=0&&N>=0&&w<o&&N<a&&(M=Math.min(M,l[N*o+w]+v*ci))}return M},next(x,S){let y=Math.round((x-e)/ci),E=Math.round((S-t)/ci),M=0,v=x,b=S;for(let C=0;C<60;C++){let w=null,N=l[E*o+y]??1e9;for(let ne=-2;ne<3;ne++)for(let J=-2;J<3;J++){let he=y+ne,ie=E+J;he>=0&&ie>=0&&he<o&&ie<a&&l[ie*o+he]<N&&(N=l[ie*o+he],w=[he,ie])}if(!w)break;let z=e+w[0]*ci,U=t+w[1]*ci;if(Zt(w[0]-y,w[1]-E)>3)break;let k=z-x,G=U-S,Z=Zt(k,G),q=!0;for(let ne=.1;ne<Z;ne+=.1)if(!u[d(x+k*ne/Z,S+G*ne/Z)]&&ne>.15){q=!1;break}if(!q)break;[y,E]=w,v=z,b=U,M=Z}return[v,b,M]}}}var Ix=(i,e,t)=>Cx(i).at(e,t);function Op(i,e,t){let[n,s,r]=Cx(i).next(e,t),o=i.H.cup;return r>.12?Math.atan2(n-e,s-t):Math.atan2(o[0]-e,o[1]-t)}var{PI:ht,sin:tn,cos:pn,hypot:Wh,min:Lx,max:So,abs:rc,floor:Nx,ceil:Bp}=Math,yn=i=>new qt({roughness:.3,...i}),ei=(i,e=1)=>new Fn({color:new Be(i).multiplyScalar(e)});function qh(i,e,t=1){let n=He("vatten",!1,i),s=yn({color:e,roughness:.07,normalMap:n,normalScale:new xe(.34,.34),envMapIntensity:1.25,transparent:t<1,opacity:t});return s.customProgramCacheKey=()=>"vatten",s.onBeforeCompile=r=>{r.uniforms.uT=Na,r.fragmentShader=`uniform float uT;
`+r.fragmentShader.replace("#include <normal_fragment_maps>","vec3 wa=texture2D(normalMap,vNormalMapUv+uT*vec2(.021,.009)).xyz,wb=texture2D(normalMap,vNormalMapUv*.37-uT*vec2(.009,.013)).xyz; vec3 mapN=normalize(vec3((wa.xy+wb.xy-1.)*normalScale,1.)); normal=normalize(tbn*mapN);")},s}var Qn=(i,e=40)=>new Ll(i.map(t=>new xe(...t)),e),rn=(i,e,t,n=24)=>new Wt(i,e,t,n),gt=(i,e,t)=>new ot(i,e,t),Dx=(i,e,t)=>{let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);return i},yo=(i,e,t=60,n=12)=>new zi(new qn(i),t,e,n);function oc(i,e,t=.004,n=0){let s=[],r=[],o=[];if(e.length===3)for(let u=0;u<=12;u++)for(let h=0;h<=48;h++){let d=h/48*2*ht,f=e[2]*u/12,m=e[0]+f*pn(d),_=e[1]+f*tn(d);if(s.push(m,i.h(m,_)+t,_),n?r.push(m/n,_/n):r.push(.5+.5*pn(d)*u/12,.5+.5*tn(d)*u/12),u&&h){let g=u*49+h;o.push(g-1,g,g-48-1,g-1,g-48-1,g-48-2)}}else{let c=So(2,Bp((e[2]-e[0])/.1)),l=So(2,Bp((e[3]-e[1])/.08));for(let u=0;u<=l;u++)for(let h=0;h<=c;h++){let d=e[0]+(e[2]-e[0])*h/c,f=e[1]+(e[3]-e[1])*u/l;if(s.push(d,i.h(d,f)+t,f),n?r.push(d/n,f/n):r.push(h/c,u/l),h&&u){let m=u*(c+1)+h;o.push(m-1,m,m-c-1,m-1,m-c-1,m-c-2)}}}let a=new ut;if(a.setAttribute("position",new Ye(s,3)),a.setAttribute("uv",new Ye(r,2)),a.setIndex(o),a.computeVertexNormals(),a.attributes.normal.getY(0)<0||a.attributes.normal.getY(5)<0){for(let c=0;c<o.length;c+=3)[o[c],o[c+1]]=[o[c+1],o[c]];a.setIndex(o),a.computeVertexNormals()}return a}var La=(i,e={})=>new Zn({transparent:!0,depthWrite:!1,side:yt,uniforms:{uT:Na},vertexShader:"varying vec2 vU; varying vec3 vP; void main(){vU=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; varying vec3 vP; uniform float uT; ${ar} void main(){ vec4 c=vec4(0.); ${i} gl_FragColor=c; }`,...e}),Xh=(i,e,t,n,s,r,o,a)=>{let c=i[o()<.5?0:1].clone();return a&&(c.material=a),c.position.set(t,n,s),c.scale.set(r*(.8+o()*.5),r*(.7+o()*.4),r*(.8+o()*.5)),c.rotation.set(o()*6,o()*6,o()*6),e.add(c),c};function C2(i,e){let t={jup:["#c99a6b","#e9d3b0","#a8683f","#f0e2c8"],mars:["#a8482a","#c96b3f","#7d2f1c","#d98a5a"],is:["#6fb4d8","#a9d9ee","#3f7fae","#d8f0f8"]}[i],n=vn(e*1e3|0);return P(new It(e,48,32),Pe({roughness:.75,map:en(512,256,(s,r,o)=>{for(let a=0;a<o;a++){let c=tn(a*.11)*.5+tn(a*.043+2)*.5+(n()-.5)*.25;s.fillStyle=t[Nx((c+1.2)/2.4*4)&3],s.fillRect(0,a,r,1)}s.globalAlpha=.28;for(let a=0;a<260;a++)s.fillStyle=t[n()*4|0],s.beginPath(),s.ellipse(n()*r,n()*o,6+n()*42,1+n()*5,0,0,7),s.fill()})}))}function zp(i,e,t=2){let n=new it,s=vn(e),r=O.kaktus||=Pe({vertexColors:!0,roughness:.75}),o=(c,l)=>{let u=new qn(c),h=34,d=72,f=[],m=[],_=[],g=u.computeFrenetFrames(h,!1);for(let S=0;S<=h;S++){let y=S/h,E=u.getPointAt(y),M=y>.86?Math.sqrt(So(0,1-((y-.86)/.14)**2)):1,v=l*(.86+.14*tn(y*ht))*M;for(let b=0;b<=d;b++){let C=b/d*2*ht,w=pn(C*12),N=v*(1+.1*w),z=g.normals[S],U=g.binormals[S];f.push(E.x+(z.x*pn(C)+U.x*tn(C))*N,E.y+(z.y*pn(C)+U.y*tn(C))*N,E.z+(z.z*pn(C)+U.z*tn(C))*N);let k=w>.93&&S%2?1:0,G=.42+.4*(w*.5+.5);if(m.push(k?.85:.19*G*1.5,k?.8:.36*G*1.5,k?.6:.17*G*1.5),S&&b){let Z=S*(d+1)+b;_.push(Z-1,Z-d-1,Z,Z-d-1-1+0,Z-d-1,Z-1)}}}let p=new ut;p.setAttribute("position",new Ye(f,3)),p.setAttribute("color",new Ye(m,3)),p.setIndex(_),p.computeVertexNormals();let x=r;x.side=yt,n.add(P(p,x))},a=i*.085;o([Je(0,-.05,0),Je(0,i*.4,.01),Je(.01,i*.8,0),Je(0,i,0)],a);for(let c=0;c<t;c++){let l=c*2.6+s()*1.2,u=i*(.32+s()*.22),h=i*(.2+s()*.06),d=pn(l),f=tn(l);o([Je(d*a*.5,u,f*a*.5),Je(d*h*.8,u+.02*i,f*h*.8),Je(d*h*1.1,u+i*.1,f*h*1.1),Je(d*h*1.12,u+i*(.28+s()*.15),f*h*1.12)],a*.68)}if(s()<.6)for(let c=0;c<5;c++){let l=c*1.3;n.add(P(new It(a*.22,10,8),O.blomma||=Pe({color:14830202}),pn(l)*a*.5,i*.995,tn(l)*a*.5))}return n}var I2=(i,e,t=10)=>en(512,64,(n,s,r)=>{for(let o=-1;o<=t;o++){n.fillStyle=o%2?i:e,n.beginPath();let a=s/t;n.moveTo(o*a,0),n.lineTo((o+1)*a,0),n.lineTo((o+1)*a+a/2,r),n.lineTo(o*a+a/2,r),n.fill()}}),P2=()=>en(160,100,(i,e,t)=>{i.fillStyle="#1c5fa8",i.fillRect(0,0,e,t),i.fillStyle="#f7c81e",i.fillRect(50,0,20,t),i.fillRect(0,40,e,20)});function Px(i,e,t,n,s,r,o,a,c,l,u,h,d,f=.7){let m=new _n,_=e-.06,g=t+.06;m.moveTo(_,r);for(let S of l)m.lineTo(S-u,r),m.lineTo(S-u,h),m.lineTo(S+u,h),m.lineTo(S+u,r);m.lineTo(g,r),m.lineTo(g,o),m.lineTo((e+t)/2,o+f),m.lineTo(_,o),i.add(P(kt(new Yn(m,{depth:s-n,bevelEnabled:!1}),.9),a,0,0,n));let p=(g-_)/2,x=Wh(p,f)+.16;for(let S of[-1,1]){let y=P(Dx(gt(x,.05,s-n+.3),x*.9,1.3),c,(e+t)/2+S*p/2*1.03,o+f/2+.02,(n+s)/2);y.rotation.z=-S*Math.atan2(f,p),i.add(y)}for(let S of[_,g])for(let y of[n,s])i.add(P(gt(.07,o-r,.07),d,S,(o+r)/2,y));for(let S of l)for(let y of[n-.012,s+.012]){i.add(P(gt(u*2+.1,.05,.03),d,S,h+.02,y));for(let E of[-1,1])i.add(P(gt(.045,h-r,.03),d,S+E*(u+.02),(h+r)/2,y))}}var L2={Fyren(i,e,t,n){let s=Pe({color:16118506,roughness:.55}),r=Pe({color:12069406,roughness:.5}),o=h=>.82-.34*(h/3.1)**.85,a=(h,d,f)=>t.add(P(Qn(Array.from({length:7},(m,_)=>{let g=h+(d-h)*_/6;return[o(g),g]}),56),f,0,0,3.4));t.add(P(rn(.95,.97,.4,56),O.granit,0,0,3.4)),a(.19,.8,s),a(.8,1.4,r),a(1.4,2,s),a(2,2.6,r),a(2.6,3.1,s),t.add(P(rn(.66,.5,.1,48),Pe({color:2237994,metalness:.6,roughness:.5}),0,3.14,3.4));for(let h=0;h<20;h++){let d=h/20*2*ht;t.add(P(rn(.008,.008,.26,6),O.steel,tn(d)*.62,3.32,3.4+pn(d)*.62))}for(let h of[3.3,3.45])t.add(P(new Qt(.62,.009,8,56).rotateX(ht/2),O.steel,0,h,3.4));t.add(P(rn(.33,.33,.5,16),yn({color:16777215,transmission:0,transparent:!0,opacity:.28,roughness:.03}),0,3.44,3.4));let c=P(new It(.13,24,16),ei(16769696,3),0,3.44,3.4,!1);t.add(c),t.add(P(Qn([[.4,0],[.36,.08],[.2,.25],[.05,.33],[.03,.42],[0,.43]],40),r,0,3.69,3.4));let l=P(new _s(.5,5,24,1,!0).translate(0,-2.5,0).rotateX(-ht/2),new Fn({color:16771504,transparent:!0,opacity:.012,side:yt,depthWrite:!1,blending:co}),0,3.44,3.4,!1);l.receiveShadow=!1,t.add(l),n.push(h=>l.rotation.y=h*.9);let u=P(gt(.3,.55,.06),O.woodDark,0,.47,3.4-.8);t.add(u);for(let[h,d]of[[.9,1.1],[-1.4,1.75],[2.8,2.3]]){let f=P(gt(.14,.22,.06),yn({color:1450283,roughness:.1}),tn(h)*(o(d)-.01),d,3.4-pn(h)*(o(d)-.01));f.rotation.y=-h,t.add(f)}},B\u00E5thuset(i,e,t){Px(t,-1.15,1.15,3.2,4.3,e.floor,1.05,O.red,O.roof,[-.71,0,.71],.21,.45,O.paint,.6);let n=new Qt(.13,.04,14,32);t.add(P(n,Pe({map:en(256,32,(s,r,o)=>{for(let a=0;a<8;a++)s.fillStyle=a%2?"#f4f1e8":"#d0361f",s.fillRect(a*32,0,32,o)}),roughness:.5}),0,1.18,3.17))},Bojarna(i,e,t){i.posts.forEach((n,s)=>{let r=yn({color:[14168863,15909144,3115594][s%3],roughness:.35,clearcoat:.6});t.add(P(Qn([[0,0],[n[2]*.92,0],[n[2],.03],[n[2],.11],[n[2]*.86,.15],[n[2]*.45,.3],[n[2]*.3,.38],[0,.39]],40),r,n[0],i.h(n[0],n[1]),n[1])),t.add(P(new Qt(n[2]+.002,.017,12,40).rotateX(ht/2),O.gummi,n[0],.045,n[1])),t.add(P(rn(.007,.007,.16,8),O.steel,n[0],.45,n[1]),P(new It(.024,16,12),ei([16732208,16765498,5308304][s%3],1.6),n[0],.54,n[1]))})},Kanonen(i,e,t){let n=Pe({color:2435115,metalness:.85,roughness:.42}),s=new it;s.add(P(Qn([[.075,0],[.12,0],[.125,.03],[.105,.05],[.1,.4],[.115,.42],[.115,.46],[.13,.48],[.135,.8],[.15,.82],[.15,.88],[.1,.96],[.035,1],[.035,1.05],[0,1.06]].map(([o,a])=>[o,-a]),44),n)),s.rotation.x=.86,s.position.set(0,.56,2.76),t.add(s);for(let o of[-.17,.17]){t.add(P(ac([[o-.025,1.95],[o+.025,1.95],[o+.025,2.75],[o-.025,2.75]],.3),O.woodDark,0,0,0));for(let a of[2.1,2.6])t.add(P(rn(.09,.09,.045,28).rotateZ(ht/2),O.wood,o*1.25,.09,a))}let r=vn(4);for(let o=0;o<6;o++)t.add(P(new It(.065,24,16),n,-.5+o%3*.13+(o>2?.065:0),o>2?.27:.165,1.95+(o>2?.04:0)))},Skutan(i,e,t,n,s,r){let o=O.wood;for(let[c,l,u]of[[i.posts[0],3.4,1.15],[i.posts[1],2.7,.9]]){t.add(P(rn(c[2]*.55,c[2],l,20),o,c[0],l/2,c[1]));for(let m of[.34*l,.82*l]){let _=P(rn(.028,.028,u*2.1,12).rotateZ(ht/2),O.woodDark,0,m+.28,c[1]-.06);t.add(_)}let h=new Xt(u*1.9,.48*l-.06,18,14),d=h.attributes.position;for(let m=0;m<d.count;m++){let _=d.getX(m)/(u*.95),g=d.getY(m)/(.24*l);d.setZ(m,.3*(1-_*_)*(1-g*g*.8)),d.setX(m,d.getX(m)*(1-.1*(g+1)/2))}h.computeVertexNormals(),t.add(P(h,O.sail,0,.58*l+.28,c[1]-.04));for(let m of[-1,1])for(let _ of[-.5,0,.5])t.add(Cs(Je(m*1.22,.1,c[1]+_),Je(0,l*.9,c[1]),.008,O.gummi));let f=P(new Xt(.34,.2,8,2).translate(.17,0,0),Pe({map:P2(),side:yt}),0,l+.02,c[1]);t.add(f)}t.add(Cs(Je(0,.12,7.8),Je(0,.75,9.1),.06,O.wood));for(let c of i.blocks){let[l,,u]=c.p,h=u[0]-l[0],d=u[1]-l[1],f=(l[0]+u[0])/2,m=(l[1]+u[1])/2;if(h>.6){t.add(P(kt(gt(h,.3,d),.6),O.wood,f,.15,m));for(let _=-3;_<4;_++)t.add(P(gt(.018,.02,d),O.woodDark,f+_*.11,.31,m))}else{t.add(P(kt(gt(h,.28,d),.5),O.wood,f,.14,m));for(let _ of[-1,1])t.add(P(gt(h+.02,.04,.02),O.woodDark,f,.06,m+_*d/2),P(gt(h+.02,.04,.02),O.woodDark,f,.24,m+_*d/2))}}let a=P(new Qt(.16,.014,10,40),O.woodDark,.62,.42,-.72);t.add(a);for(let c=0;c<4;c++){let l=P(rn(.008,.008,.46,8),O.woodDark,.62,.42,-.72);l.rotation.z=c*ht/4,t.add(l)}t.add(P(gt(.05,.45,.05),O.woodDark,.62,.2,-.76))},Igloon(i,e,t){let n=Pe({color:15398143,roughness:.72,normalMap:He("sno_n",!1,2)}),s=.24,r=[[0,.17,.78,1],[.175,.34,.77,.985],[.345,.5,.72,.94],[.505,.64,.62,.85]],o=vn(6);r.forEach(([a,c,l,u],h)=>{let d=13-h;for(let f=0;f<d;f++){let m=ht/2+s+(2*ht-2*s)*f/d,_=ht/2+s+(2*ht-2*s)*(f+1)/d,g=.012,p=[...Array.from({length:5},(S,y)=>{let E=m+g+(_-m-2*g)*y/4;return[u*pn(E),3.4+u*tn(E)]}),...Array.from({length:5},(S,y)=>{let E=_-g-(_-m-2*g)*y/4;return[l*pn(E),3.4+l*tn(E)]})];if(h===3&&o()<.45)continue;let x=P(ac(p,c-a,.02),n,0,a,0);t.add(x)}})},Skidliften(i,e,t,n){for(let r of[-.98,.98])for(let o of[1.2,3.5,5.9]){let a=i.h(0,o);t.add(P(rn(.035,.045,1.5+a,14),O.steel,r,(a+1.1)/2,o))}let s=ei(16760944,3);for(let r of[-.98,.98]){let o=yo([Je(r,1.3,1.2),Je(r,i.h(0,2.35)+1.2,2.35),Je(r,i.h(0,3.5)+1.3,3.5),Je(r,i.h(0,4.7)+1.2,4.7),Je(r,i.h(0,5.9)+1.3,5.9)],.006,40,6);t.add(P(o,O.gummi));for(let a=0;a<9;a++){let c=1.3+a*.56;t.add(P(new It(.028,12,10),s,r,1.2+.06*pn((c-1.2)/2.35*2*ht)+i.h(0,c),c,!1))}}},Linbanan(i,e,t,n){let s=i.rails[0].pts,r=1.5;for(let[h,d]of[[2.62,0],[5.82,1.4]]){for(let f of[-1,1])t.add(Cs(Je(f*.55,e.floor,h),Je(f*.16,d+r,h),.07,O.woodDark));t.add(P(gt(.62,.08,.1),O.woodDark,0,d+r,h)),t.add(P(rn(.13,.13,.04,32).rotateX(ht/2),O.steel,0,d+r+.04,h))}t.add(P(yo([Je(0,r+.16,2.62),Je(0,2.55,4.3),Je(0,1.4+r+.16,5.82)],.013,60,8),O.gummi));let o=new it,a=yn({color:12593692,clearcoat:.8,roughness:.3}),c=yn({color:10470616,transparent:!0,opacity:.3,roughness:.05});o.add(P(gt(.44,.03,.42),a,0,-.012,0),P(gt(.44,.1,.02),a,0,.3,-.2),P(gt(.44,.1,.02),a,0,.3,.2),P(gt(.48,.05,.46),a,0,.37,0));for(let h of[-1,1])o.add(P(gt(.02,.12,.42),a,h*.21,.05,0),P(gt(.012,.18,.4),c,h*.21,.2,0),P(gt(.025,.36,.025),a,h*.21,.17,.2),P(gt(.025,.36,.025),a,h*.21,.17,-.2));let l=P(rn(.012,.012,1,10),O.steel,0,.9,0);o.add(l),t.add(o);let u=[0,.005,2.62];o.position.set(...u),i.car=o,o.userData.p=u,n.push(()=>{let h=o.userData.b;h?o.position.set(h[0],h[1]-ft,h[2]+.1):o.position.lerp(Je(...u),.04);let d=o.position.y,f=o.position.z,m=So(0,Lx(1,(f-2.62)/3.2)),_=r+.16+1.4*m-.12*tn(m*ht),g=So(.3,_-d-.37);l.scale.y=g,l.position.y=.37+g/2})},Gruvbanan(i,e,t,n,s,r){let o=i.rails[0].pts,a=o.length,c=Je(0,1,0),l=[[],[]],u=new qn(o.map(g=>Je(g[0],g[1],g[2]))),h=110,d=[];for(let g=0;g<=h;g++){let p=u.getPointAt(g/h),x=u.getTangentAt(g/h),S=Je(0,0,0).crossVectors(x,c).normalize();if(l[0].push(p.clone().addScaledVector(S,.055).add(Je(0,.004,0))),l[1].push(p.clone().addScaledVector(S,-.055).add(Je(0,.004,0))),g%2===0){let y=P(gt(.2,.018,.04),O.wood);y.position.copy(p).add(Je(0,-.018,0)),y.lookAt(p.clone().add(x).add(Je(0,-.018,0))),t.add(y)}if(g%6===3&&p.y>e.floor+.1)for(let y of[-1,1]){let E=p.clone().addScaledVector(S,y*.085),M=E.clone().addScaledVector(S,y*(p.y-e.floor)*.16);M.y=e.floor,t.add(Cs(M,E.add(Je(0,-.03,0)),.024,O.woodDark))}}for(let g of l)t.add(P(new zi(new qn(g),260,.011,8),Pe({color:9075306,metalness:.9,roughness:.4})));let f=[[-.42,2.36],[.42,2.36]];for(let[g,p]of f)t.add(P(gt(.1,1.15,.1),O.woodDark,g,.37,p));t.add(P(gt(1.05,.12,.12),O.woodDark,0,.98,2.36)),t.add(P(new Xt(.7,.17).rotateY(ht),Pe({map:en(512,128,(g,p,x)=>{g.fillStyle="#7a5532",g.fillRect(0,0,p,x),g.fillStyle="#f0dfb8",g.font="700 84px Familjen, sans-serif",g.textAlign="center",g.fillText("GRUVAN",p/2,94)})}),0,1,2.29));let m=new it;m.add(P(new Wt(.24,.17,.26,4,1).rotateY(ht/4).scale(1.1,1,.8),Pe({color:5916214,metalness:.7,roughness:.6}),0,.22,0));for(let g of[-.12,.12])for(let p of[-.11,.11])m.add(P(rn(.05,.05,.03,20).rotateX(ht/2),O.gummi,g,.05,p));m.position.set(1.3,i.floorY||-.2,7.9),t.add(m);let _=vn(3);for(let g=0;g<7;g++)Xh(r,m,(_()-.5)*.25,.38+_()*.04,(_()-.5)*.18,.055,_,Pe({color:14263850,metalness:.9,roughness:.3}))},Pyramidtrappan(i,e,t){for(let n of[-1,1])for(let s=0;s<7;s++){let r=e.floor+s*.28,o=1.75-s*.25,a=.6+s*.32,c=6.1-s*.36;t.add(P(kt(gt(o,.285,c-a),1.1),O.sand,n*(1.06+o/2),r+.14,(a+c)/2))}},Yxorna(i,e,t,n){for(let s of i.movers){for(let u of[-1,1])t.add(P(kt(gt(.16,1.75,.2),.8),O.sand,u*.78,.67,s.z)),t.add(P(gt(.22,.07,.26),O.sand,u*.78,1.57,s.z));t.add(P(kt(gt(1.85,.15,.24),.8),O.sand,0,1.68,s.z));let r=new it,o=s.len;r.add(P(rn(.014,.014,o-.16,12),O.woodDark,0,-(o-.16)/2,0));let a=new _n;a.moveTo(-.05,.2),a.quadraticCurveTo(-.1,.12,-.22,.15),a.quadraticCurveTo(-.2,0,0,-.02),a.quadraticCurveTo(.2,0,.22,.15),a.quadraticCurveTo(.1,.12,.05,.2);let c=new Yn(a,{depth:.016,bevelSize:.008,bevelThickness:.012,bevelSegments:2,curveSegments:20});r.add(P(c,Pe({color:13153418,metalness:1,roughness:.28}),0,-o+.01,-.008)),r.add(P(new It(.035,16,12),O.guld,0,0,0)),r.position.set(0,s.len+.012+.02,s.z),t.add(r);let l=r.position.y;i.h(0,s.z),n.push(u=>r.rotation.z=or(s,u).th)}},Saloonen(i,e,t,n){Px(t,-1.15,1.15,3.1,4.1,e.floor,1.15,O.saloon,O.woodDark,[0],.53,.62,O.wood,.28),t.add(P(kt(gt(2.6,.75,.07),1),O.saloon,0,1.5,2.9)),t.add(P(gt(2.7,.07,.13),O.wood,0,1.9,2.9)),t.add(P(new Xt(1.7,.4).rotateY(ht),Pe({map:en(1024,240,(o,a,c)=>{o.fillStyle="#5a1d12",o.fillRect(0,0,a,c),o.strokeStyle="#e8c98a",o.lineWidth=12,o.strokeRect(14,14,a-28,c-28),o.fillStyle="#f0d9a4",o.font="700 150px Familjen, sans-serif",o.textAlign="center",o.fillText("SALOON",a/2,172)})}),0,1.52,2.855)),t.add(P(Dx(gt(2.7,.045,.62),3,1),O.woodDark,0,.98,2.86));for(let o of[-1.25,1.25])t.add(P(rn(.03,.035,1.15,12),O.wood,o,.4,2.62));let s=new it,r=yn({color:13148272,transparent:!0,opacity:.4,roughness:.1});s.add(P(rn(.028,.028,.56,16),O.guld,0,.28,0));for(let o=0;o<4;o++){let a=new it;a.add(P(gt(.46,.2,.04),O.wood,.25,.11,0),P(gt(.44,.28,.016),r,.25,.36,0),P(gt(.46,.035,.04),O.wood,.25,.51,0),P(gt(.03,.5,.042),O.wood,.475,.26,0)),a.rotation.y=o*ht/2,s.add(a)}s.position.set(0,.004,3.6),t.add(s),n.push(o=>s.rotation.y=i.movers[0].spin*o)},Skarab\u00E9n(i,e,t,n){let s=new it,r=O.guld;s.add(P(kt(rn(.29,.3,.3,40),.6),O.sand,0,.15,0)),s.add(P(new It(.19,32,20).scale(1,.55,1.25),r,0,.37,0),P(new It(.12,24,16).scale(1.1,.6,.7),r,0,.36,.24)),s.add(P(new Qt(.19,.006,6,40).scale(1,1.25,1).rotateY(ht/2).rotateX(ht/2),O.gummi,0,.4,0));for(let o of[-1,1])for(let a=0;a<3;a++)s.add(P(yo([Je(o*.1,.36,-.12+a*.13),Je(o*.24,.42,-.16+a*.17),Je(o*.3,.31,-.2+a*.2)],.013,14,8),r));s.position.set(0,0,3.2),t.add(s),n.push(o=>s.rotation.y=-i.zones[0].w*o*1);for(let[o,a]of[[1.95,1.7],[1.95,4.7]])t.add(P(kt(new Wt(.17,.26,2.3,4).rotateY(ht/4),.8),O.sand,o,2.3/2-.2,a),P(new _s(.17,.22,4).rotateY(ht/4),r,o,2.3-.09,a))},Gravitationsbrunnen(i,e,t){for(let n=0;n<3;n++){let s=P(new Qt(2.62+n*.12,.012,8,120).rotateX(ht/2),ei(6979071,1.6-n*.4),0,1-n*.22,3.9,!1);t.add(s)}},Pressarna(i,e,t,n){let s=I2("#e9b51c","#1c1c1c",12);for(let r of i.movers){for(let c of[-1,1])t.add(P(gt(.14,1.5,.5),O.plat,c*.79,.53,r.z),P(gt(.16,.1,.52),Pe({map:s}),c*.79,.02,r.z));t.add(P(gt(1.75,.24,.54),O.plat,0,1.36,r.z));let o=new it;o.add(P(gt(1.16,.26,.43),O.plat,0,.13,0),P(gt(1.17,.06,.44),Pe({map:s,roughness:.5}),0,.035,0));for(let c of[-.36,.36])o.add(P(rn(.05,.05,1,24),O.steel,c,.75,0));t.add(o),n.push(c=>{o.position.set(0,.008+or(r,c).y*1.05,r.z)});let a=P(gt(.05,.05,.02),ei(16724e3,2),0,1.36,r.z-.28,!1);t.add(a),n.push(c=>a.material.color.set(or(r,c).y>.1?3211120:16724e3))}},Raketen(i,e,t,n){let s=yn({color:15659250,roughness:.32,clearcoat:.5}),r=yn({color:12986908,roughness:.3,clearcoat:.6}),o=3.4;t.add(P(Qn([[.34,.15],[.4,.3],[.52,.75],[.56,1.5],[.55,2.3],[.47,3],[.32,3.6]],56),s,0,0,o),P(Qn([[.322,3.59],[.2,3.95],[.08,4.2],[.02,4.32],[.015,4.6],[0,4.62]],48),r,0,0,o)),t.add(P(Qn([[.2,.25],[.24,.1],[.34,-.12],[.31,-.12],[.18,.12]],40),Pe({color:3356218,metalness:.9,roughness:.4}),0,0,o));for(let a=0;a<4;a++){let c=new _n;c.moveTo(.4,.95),c.quadraticCurveTo(.8,.7,.84,-.2),c.lineTo(.76,-.2),c.quadraticCurveTo(.66,.2,.4,.28);let l=P(new Yn(c,{depth:.04,bevelSize:.01,bevelThickness:.01}).translate(0,0,-.02),r,0,0,o);l.rotation.y=a*ht/2+ht/4,t.add(l)}for(let[a,c]of[[2.55,ht],[2.55,0]])t.add(P(new Qt(.13,.022,14,36),O.steel,tn(c)*.54,a,o+pn(c)*.52),P(new It(.125,24,16).scale(1,1,.3),yn({color:1784408,roughness:.04,clearcoat:1}),tn(c)*.54,a,o+pn(c)*.52));for(let a of[1.15,1.95])t.add(P(new Qt(.555,.012,10,64).rotateX(ht/2),r,0,a,o));for(let[a,c]of[[-.55,-.5],[.55,-.5],[-.55,1.6],[.55,1.6]])t.add(P(rn(.045,.045,2.3,16),O.steel,a,.95,c));for(let a of[.4,1.3])t.add(Cs(Je(-.55,a,-.5),Je(-.55,a+.8,1.6),.03,O.steel),Cs(Je(.55,a,-.5),Je(.55,a+.8,1.6),.03,O.steel))}},N2=(i,e,t,n,s,r=0)=>{let o=new qn(e.pts.map(_=>Je(..._))),a=260,c=Je(0,1,0),l=[],u=[],h=[],d=[[],[]],f=9;for(let _=0;_<=a;_++){let g=o.getPointAt(_/a),p=o.getTangentAt(_/a),x=Je(0,0,0).crossVectors(p,c).normalize(),S=Je(0,0,0).crossVectors(x,p).normalize();for(let y=0;y<f;y++){let E=-ht*.92+ht*.84*y/(f-1),M=g.clone().addScaledVector(x,pn(E)*t).addScaledVector(S,tn(E)*t*.8+t*.78+r);if(u.push(M.x,M.y,M.z),_&&y){let v=_*f+y;h.push(v-1,v-f,v,v-1,v-f-1,v-f)}y===0&&d[0].push(M),y===f-1&&d[1].push(M)}}let m=new ut;m.setAttribute("position",new Ye(u,3)),m.setIndex(h),m.computeVertexNormals(),i.add(P(m,n));for(let _ of d)i.add(P(new zi(new qn(_.filter((g,p)=>p%3===0)),260,.009,8),s))};function Ux(i,e,t,n,s,r){let o=Nx(i.i/9),a=vn(i.i*13),c=e.floor;if(L2[i.name]?.(i,e,t,n,s,r),!["Fyren","B\xE5thuset","Skutan","Igloon","Saloonen"].includes(i.name))for(let l of i.blocks||[]){let u=i.h(l.p[0][0],l.p[0][1]);t.add(P(kt(ac(l.p,l.top),.8),s.block,0,u,0))}for(let l of i.segs||[]){let u=Wh(l[2]-l[0],l[3]-l[1]),h=Bp(u/.3),d=-Math.atan2(l[3]-l[1],l[2]-l[0]);if(i.net){for(let y=0;y<=5;y++){let E=l[0]+(l[2]-l[0])*y/5,M=l[1]+(l[3]-l[1])*y/5;t.add(P(rn(.011,.011,.3,10),Pe({color:y%5?15263976:14035484}),E,i.h(E,M)+.15,M))}let f=new Xt(u,.13,10,1),m=f.attributes.position,_=en(512,64,(y,E,M)=>{y.clearRect(0,0,E,M),y.strokeStyle="#ff6a1a",y.lineWidth=3;for(let v=-64;v<E;v+=16)y.beginPath(),y.moveTo(v,0),y.lineTo(v+64,M),y.moveTo(v+64,0),y.lineTo(v,M),y.stroke();y.lineWidth=9,y.strokeRect(0,0,E,M)});for(let y=0;y<m.count;y++){let E=m.getX(y)/u+.5,M=l[0]+(l[2]-l[0])*E,v=l[1]+(l[3]-l[1])*E;m.setXYZ(y,M,i.h(M,v)+.075+m.getY(y),v)}f.computeVertexNormals(),t.add(P(f,Pe({map:_,alphaTest:.4,side:yt})));let[g,p]=rc(l[2])<rc(l[0])?[l[2],l[3]]:[l[0],l[1]],x=i.h(g,p),S=l[0]<0?14035484:1856968;t.add(P(rn(.013,.013,.75,10),Pe({color:S}),g,x+.37,p)),t.add(P(new Xt(.26,.2).translate(l[0]<0?-.13:.13,0,0),Pe({color:S,side:yt}),g,x+.62,p));continue}for(let f=0;f<h;f++){let m=(f+.5)/h,_=l[0]+(l[2]-l[0])*m,g=l[1]+(l[3]-l[1])*m,p=i.thick?.34+a()*.2:l[4]+.005,x=P(kt(i.thick?new ot(u/h*1.04,p,.085,2,4,1):gt(u/h*1.02,p,.05),.7),i.thick?O.is:s.block,_,i.h(_,g)+p/2-.01,g);if(i.thick){let S=x.geometry.attributes.position;for(let y=0;y<S.count;y++){let E=tn(S.getX(y)*31+f)*pn(S.getY(y)*23+f*2);S.setZ(y,S.getZ(y)+E*.012),S.getY(y)>p*.4&&S.setY(y,S.getY(y)+tn(S.getX(y)*19+f*3)*.03)}x.geometry.computeVertexNormals()}x.rotation.y=d,t.add(x)}}["Bojarna","Skutan","Skarab\xE9n","Omloppsbanan"].includes(i.name)||(i.posts||[]).forEach((l,u)=>{let h=i.h(l[0],l[1]);if(i.name==="Curlingbanan"){let d=[13117468,15252762][u%2];t.add(P(Qn([[0,0],[.07,0],[l[2]*.94,.025],[l[2],.05],[l[2],.075],[l[2]*.92,.1],[.08,.125],[0,.125]],44),Pe({map:He("granit"),roughness:.25}),l[0],h,l[1]),P(rn(l[2]*.72,l[2]*.72,.012,36),yn({color:d,clearcoat:1}),l[0],h+.122,l[1]));let f=P(yo([Je(-.055,.125,0),Je(-.05,.17,0),Je(.02,.178,0),Je(.075,.172,0)],.012,20,10),yn({color:d,clearcoat:1}),l[0],h,l[1]);f.rotation.y=u*1.9,t.add(f)}else if(o===3){let d=zp(.42+a()*.5,u*7+3,1+(a()*2.4|0)),f=l[2]/(.085*.42);d.position.set(l[0],h,l[1]),d.rotation.y=a()*6,t.add(d),t.add(P(rn(l[2],l[2]*1.06,.075,28),O.lera,l[0],h+.036,l[1]))}else t.add(P(Qn([[l[2],0],[l[2],.1],[l[2]*.8,.14],[l[2]*.5,.5],[l[2]*.4,.52],[0,.52]],36),O.plat,l[0],h,l[1]),P(new It(l[2]*.42,24,16),ei(6279423,2.2),l[0],h+.56,l[1],!1))}),i.name==="Omloppsbanan"&&i.posts.forEach((l,u)=>{let h=C2(u?"jup":"mars",l[2]*1.1);if(h.position.set(l[0],l[2]*.95,l[1]),t.add(h),n.push(d=>h.rotation.y=d*.5),u){let d=new fa(l[2]*1.45,l[2]*2.1,72).rotateX(-ht/2+.3),f=P(d,Pe({color:14270874,transparent:!0,opacity:.55,side:yt}),l[0],l[2]*.95+.02,l[1]);t.add(f)}});for(let l of i.movers||[]){if(l.door&&!l.press){let u=P(kt(gt(l.hx*2-.01,.45,.05),.5),O.dorr,l.x,.22,l.z);t.add(u),n.push(h=>u.position.y=.225+or(l,h).y*1.02)}if(l.orb){let u;if(o===2){u=P(new It(l.r,40,28),Pe({color:15923455,roughness:.8,normalMap:He("sno_n",!1,2),normalScale:new xe(1.6,1.6)}));let m=u.geometry.attributes.position;for(let _=0;_<m.count;_++){let g=1+.025*tn(m.getX(_)*31)*pn(m.getZ(_)*27+m.getY(_)*19);m.setXYZ(_,m.getX(_)*g,m.getY(_)*g,m.getZ(_)*g)}u.geometry.computeVertexNormals()}else u=r[a()<.5?0:1].clone(),u.material=O.sten4,u.scale.setScalar(l.r*.95);t.add(u);let h=new Ct,d=Je(0,0,0),f=0;n.push(m=>{let _=or(l,m),g=So(0,Lx(.1,m-f));f=m,u.position.set(_.x,i.h(_.x,_.z)+l.r*.97,_.z);let p=Wh(_.vx,_.vz);d.set(_.vz/p,0,-_.vx/p),u.quaternion.premultiply(h.setFromAxisAngle(d,p*g/l.r))})}}for(let l of i.zones||[]){if(l.t==="band"){let[u,h,d,f]=l.r,m=f-h,_=en(128,128,(g,p,x)=>{g.fillStyle="#26282b",g.fillRect(0,0,p,x),g.strokeStyle="#e8b820",g.lineWidth=15,g.beginPath(),g.moveTo(18,40),g.lineTo(64,84),g.lineTo(110,40),g.stroke();for(let S=0;S<128;S+=16)g.fillStyle="rgba(255,255,255,.07)",g.fillRect(0,S,p,3)});_.wrapS=_.wrapT=wn,_.repeat.set(1,m/(d-u)),t.add(P(oc(i,l.r,.006),Pe({map:_,roughness:.7}),0,0,0,!1)),n.push(g=>_.offset.y=-(g*l.v[1]/(d-u))%1);for(let g of[u-.012,d+.012]){let p=[];for(let x=0;x<=20;x++){let S=h+m*x/20;p.push(Je(g,i.h(g,S)+.004,S))}t.add(P(yo(p,.009,50,8),O.steel))}}if(l.t==="fart"){let[u,h,d,f]=l.r,m=rc(l.a[0])>rc(l.a[1]);t.add(P(oc(i,l.r,.005),La(`vec2 u=${m?"vec2(vU.y,vU.x)":"vU"}; float s=fract(u.y*3.-abs(u.x-.5)*1.4-uT*1.8); float a=smoothstep(.45,.5,s)*smoothstep(.95,.8,s); float e=step(.03,vU.x)*step(vU.x,.97)*step(.03,vU.y)*step(vU.y,.97); c=vec4(mix(vec3(.02,.05,.08),vec3(.15,1.5,1.9),max(a,1.-e)),.95);`),0,0,0,!1))}if(l.t==="skiva"){let u=en(1024,1024,(d,f)=>{let m=f/2;d.fillStyle="#c9964e",d.fillRect(0,0,f,f),d.translate(m,m);for(let _=0;_<1500;_++)d.fillStyle=`rgba(${90+a()*90},${50+a()*60},20,.12)`,d.fillRect((a()-.5)*f,(a()-.5)*f,a()*26,2);d.strokeStyle="#6b431c",d.lineWidth=9;for(let _ of[500,455,330,200])d.beginPath(),d.arc(0,0,_,0,7),d.stroke();for(let _=0;_<24;_++){d.save(),d.rotate(_*ht/12),d.lineWidth=7,d.beginPath(),d.moveTo(0,335),d.lineTo(0,450),d.stroke(),d.fillStyle="#6b431c";let g=_%4;if(d.translate(43,390),d.rotate(ht/24),g===0)d.beginPath(),d.arc(0,0,21,0,7),d.stroke();else if(g===1)d.beginPath(),d.moveTo(-20,20),d.lineTo(0,-24),d.lineTo(20,20),d.closePath(),d.stroke();else if(g===2)for(let p=-1;p<2;p++)d.beginPath(),d.moveTo(-22,p*16),d.quadraticCurveTo(-8,p*16-12,0,p*16),d.quadraticCurveTo(10,p*16+12,22,p*16),d.stroke();else d.beginPath(),d.ellipse(0,0,24,12,0,0,7),d.stroke(),d.beginPath(),d.arc(0,0,6,0,7),d.fill();d.restore()}for(let _=0;_<12;_++)d.save(),d.rotate(_*ht/6),d.fillStyle=_%2?"#a86c2c":"#e0b870",d.beginPath(),d.moveTo(0,205),d.lineTo(40,325),d.lineTo(-40,325),d.fill(),d.restore()}),h=P(new li(l.c[2],72).rotateX(-ht/2),Pe({map:u,roughness:.75}),l.c[0],.005,l.c[1],!1);t.add(h),t.add(P(new Qt(l.c[2],.012,10,96).rotateX(ht/2),O.guld,l.c[0],.002,l.c[1])),n.push(d=>h.rotation.y=-l.w*d)}if(l.t==="sand"){let u=oc(i,l.c,.006,.8),h=u.attributes.position;for(let d=0;d<h.count;d++){let f=Wh(h.getX(d)-l.c[0],h.getZ(d)-l.c[1])/l.c[2];h.setY(d,h.getY(d)+.012*(1-f*f)+.003*tn(h.getX(d)*40))}u.computeVertexNormals(),t.add(P(u,O.losSand,0,0,0,!1))}if(l.t==="vatten"){t.add(P(oc(i,l.c,.004,1),qh(1.2,1010290),0,0,0,!1));for(let u=0;u<6.28;u+=.24)Xh(r,t,l.c[0]+pn(u)*(l.c[2]+.02),.012,l.c[1]+tn(u)*(l.c[2]+.02),.04+a()*.022,a,O.sten3);s.palm&&[[.42,.1],[-.32,.35],[.05,-.42]].forEach(([u,h],d)=>{let f=s.palm(1.7+d*.35,d);f.position.set(l.c[0]+u*.9,0,l.c[1]+h*.9),t.add(f)})}if(l.t==="brunn"&&t.add(P(oc(i,l.c,.005),La("float d=length(vU-.5)*2.; float s=fract(d*4.+uT*.55); float a=smoothstep(.75,1.,s)*(1.-d)*step(d,1.)+.10*(1.-d); c=vec4(vec3(.45,.6,1.9)*1.3,a);"),0,0,0,!1)),l.t==="hopp"&&(t.add(P(rn(l.c[2],l.c[2],.012,48),O.plat,l.c[0],i.h(l.c[0],l.c[1])+.004,l.c[1],!1),P(new Qt(l.c[2]-.02,.012,10,64).rotateX(ht/2),ei(16752688,2.4),l.c[0],i.h(l.c[0],l.c[1])+.012,l.c[1],!1)),t.add(P(new li(l.c[2]-.05,48).rotateX(-ht/2),La("float d=length(vU-.5)*2.; float s=fract(d*2.5-uT*1.3); c=vec4(2.2,1.0,.2,smoothstep(.5,1.,s)*(1.-d*.4)*.85);"),l.c[0],i.h(l.c[0],l.c[1])+.013,l.c[1],!1))),l.t==="port"){let u=l.to[0]<0?"vec3(1.6,.35,2.2)":"vec3(.25,1.7,1.5)",h=l.to[0]<0?12603647:4259800;for(let[d,f,m]of[[l.c[0],l.c[1],1],[l.to[0],l.to[1]-.1,-1]])t.add(P(new li(.2,48).rotateX(-ht/2),La(`vec2 p=(vU-.5)*2.; float d=length(p),a=atan(p.y,p.x)+${m}.*(uT*2.2+3.5/(d+.18)); float n=fb(vec2(a*1.2,d*3.)+3.); c=vec4(${u}*(.25+1.6*pow(n,1.6))*(1.-.6*smoothstep(.5,.0,d)),smoothstep(1.,.9,d));`),d,i.h(d,f)+.008,f,!1)),t.add(P(new Qt(.205,.016,12,56).rotateX(ht/2),ei(h,2),d,i.h(d,f)+.012,f,!1))}if(l.t==="virvel"){let u=Qn(Array.from({length:24},(E,M)=>{let v=M/23;return[.07+.62*v**1.7,v*2.6]}),40),h=La("float n=fb(vec2(vU.x*9.+uT*2.6-vP.y*1.6,vP.y*2.2-uT*1.5)); float a=smoothstep(.34,.72,n)*(1.-smoothstep(.55,1.,vU.y))*smoothstep(0.,.06,vU.y); c=vec4(mix(vec3(.62,.42,.25),vec3(1.,.8,.56),n),min(1.,a*1.25));"),d=P(u,h,0,0,0,!1),f=P(u.clone().scale(.62,.92,.62),h,0,0,0,!1);d.receiveShadow=f.receiveShadow=!1;let m=160,_=new ut,g=new Float32Array(m*3),p=Array.from({length:m},()=>[a()*6.28,a(),.7+a()]);_.setAttribute("position",new wt(g,3));let x=new es(_,new Bi({color:12618325,size:.022,transparent:!0,opacity:.8}));x.frustumCulled=!1;let S=P(new li(.75,48).rotateX(-ht/2),La("vec2 p=(vU-.5)*2.; float d=length(p),a=atan(p.y,p.x); float n=ns(vec2(a*2.+d*6.-uT*4.,d*5.)); c=vec4(.85,.62,.4,n*(1.-d)*step(d,1.)*.9);"),0,.012,0,!1),y=new it;y.add(d,f,x,S),t.add(y),n.push(E=>{let[M,v]=Dp(l,E);y.position.set(M,0,v);for(let b=0;b<m;b++){let C=p[b],w=(C[1]+E*.16*C[2])%1,N=C[0]-E*5*C[2],z=.1+.7*w**1.4+.06*tn(E*3+b);g[b*3]=pn(N)*z,g[b*3+1]=w*2.1,g[b*3+2]=tn(N)*z}_.attributes.position.needsUpdate=!0})}}for(let l of i.rails||[])l.kind==="spiral"&&N2(t,l,.075,yn({color:10475775,transparent:!0,opacity:.42,side:yt,roughness:.05,clearcoat:1}),ei(5818623,1.7));if(i.name==="Curlingbanan"){let[l,u]=i.cup;[[.62,2777800],[.42,16054527],[.24,13117468]].forEach(([h,d],f)=>t.add(P(new fa(f===2?.085:[.42,.24][f],h,72).rotateX(-ht/2),yn({color:d,roughness:.25,transparent:!0,opacity:.75}),l,.003,u,!1)));for(let h of[1.6,6.6])t.add(P(gt(1.88,.002,.035),Pe({color:13117468}),0,.003,h,!1))}if((i.pools||[]).forEach(l=>{let u=i.tilt?t.userData.S=new it:t,h=c+.09;u.add(P(new Xt(l[2]-l[0],l[3]-l[1]).rotateX(-ht/2),qh(So(1,(l[2]-l[0])/2.2),805468),(l[0]+l[2])/2,h,(l[1]+l[3])/2,!1));let d=(f,m)=>Xh(r,u,f+(a()-.5)*.09,c+.05,m+(a()-.5)*.09,.1+a()*.1,a,O.sten1);for(let f=l[0];f<=l[2];f+=.21)for(let m of[l[1],l[3]])!e.on(f,m)&&!(rc(f)<.75&&m<1)&&d(f,m);for(let f=l[1];f<=l[3];f+=.21)d(l[0],f),d(l[2],f)}),i.name==="Kanonen")for(let l=0;l<6.28;l+=.13)Xh(r,t,pn(l)*1.52,c+.1,6.1+tn(l)*1.52,.12+a()*.07,a,O.sten1);if(i.name==="Bryggan")for(let l=0;l<5;l++){let u=1.7+l*.75,h=.02+(u-1.5)/3.3*.59;for(let d of[-1,1])t.add(P(rn(.045,.05,.5,16),O.woodDark,h+d*.37,-.02-.1,u)),t.add(P(new Qt(.049,.012,8,20).rotateX(ht/2),Pe({color:14270602}),h+d*.37,.06,u))}if(i.name==="Hoppstenarna")for(let[l,u,h]of[[0,.6,.4],[0,3.75,.5],[0,6.95,.6]])t.add(P(Qn([[.75,0],[.5,.1],[.16,.32],[.13,1.3],[.3,1.52]].reverse().map(([d,f])=>[d,c+1.55-f]),40),O.plat,l,0,u),P(new Qt(.4,.018,10,56).rotateX(ht/2),ei(5292287,2.4),l,-.25,u,!1))}var{PI:un,sin:bo,cos:lc,hypot:Ua,min:Mo,max:Pr,floor:Fx,ceil:D2,abs:Yh}=Math,kp=.1,Ir=.07,Da=(i,e,t,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[e]-t)*n,l=(a[e]-t)*n;if(c>=0&&s.push(o),c>0&&l<0||c<0&&l>0){let u=c/(c-l);s.push([o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u])}}return s},Hp=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+t[0]*s[1]-s[0]*t[1]},0)/2;function U2(i,e){let t=[],n=[],s=[],r=[],o=new Be,a=e.walls,c=(u,h,d,f)=>{let m=u+(d-u)*.002,_=h+(f-h)*.002,g=.006,p=i.h(m,_),x=(i.h(m+g,_)-i.h(m-g,_))/(2*g),S=(i.h(m,_+g)-i.h(m,_-g))/(2*g),y=Yh(x)>4||Yh(S)>4?0:1,E=1/Ua(x*y,1,S*y);t.push(u,p,h),n.push(-x*y*E,E,-S*y*E),r.push(u,h);let M=9;for(let b of(e.cell(u,h)||{w:a}).w){let C=b[2]-b[0],w=b[3]-b[1],N=Pr(0,Mo(1,((u-b[0])*C+(h-b[1])*w)/(C*C+w*w)));M=Mo(M,Ua(b[0]+N*C-u,b[1]+N*w-h))}let v=.5+.5*Mo(1,M/.11)**.7;if(o.setRGB(1,1,1),i.i===3){let b=Ua(u,h-5),C=.5+.5*bo(Math.atan2(u,h-5)*7+bo(b*9)*1.4),w=1-Mo(1,Pr(0,(b-(.5+C*.5))/.12));o.lerp(new Be(4.6,.52,1.15),w),b<.3&&o.lerp(new Be(15,1.5,.5),(1-b/.3)*.9)}for(let b of i.sand||[])Ua(u-b[0],h-b[1])<b[2]&&o.setRGB(4.2,2.35,3.4);s.push(o.r*v,o.g*v,o.b*v)};for(let u of i.polys){let h=1e9,d=-1e9,f=1e9,m=-1e9;for(let[_,g]of u)h=Mo(h,_),d=Pr(d,_),f=Mo(f,g),m=Pr(m,g);h=Fx(h/Ir)*Ir,f=Fx(f/Ir)*Ir;for(let _=f;_<m;_+=Ir){let g=Da(Da(u,1,_,1),1,_+Ir,-1);if(g.length<3)continue;let p=(x,S,y,E)=>{let M=Da(Da(E?Da(Da(g,1,S,1),1,S+y,-1):g,0,x,1),0,x+y,-1);if(M.length<3||Yh(Hp(M))<1e-7)return;let v=x+y/2,b=S+y/2;if(M.length>6&&E<3){for(let U of[0,y/2])for(let k of[0,y/2])p(x+U,S+k,y/2,E+1);return}let C=M.map(U=>new xe(...U)),w=Hp(M)>0,N=Oi.triangulateShape(w?C:C.reverse(),[]),z=w?M:[...M].reverse();for(let U of N)for(let k of[U[0],U[2],U[1]])c(z[k][0],z[k][1],v,b)};for(let x=h;x<d;x+=Ir)p(x,_,Ir,0)}}let l=new ut;return l.setAttribute("position",new Ye(t,3)),l.setAttribute("normal",new Ye(n,3)),l.setAttribute("color",new Ye(s,3)),l.setAttribute("uv",new Ye(r,2)),l}function F2(i,e){let t=e?e.felt(i):Pe({map:He("filt",!0,1.6),normalMap:He("filt_n",!1,3.2),normalScale:new xe(1.1,1.1),vertexColors:!0,roughness:.96,color:new Be(3.1,2.05,1.15)}),n=new xe(...i.cup),s=t.onBeforeCompile;return t.customProgramCacheKey=()=>"matta"+(t.userData.key||""),t.onBeforeCompile=(r,o)=>{s.call(t,r,o),r.uniforms.cup={value:n},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position.xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vL; uniform vec2 cup;`).replace("#include <map_fragment>",`float cd=distance(vL,cup); if(cd<${is}) discard;
#include <map_fragment>
 float st=smoothstep(.45,.55,fract(vL.y*.72)); diffuseColor.rgb*=mix(.93,1.05,st);${t.userData.frag||""}`)},t}var O2=i=>[[0,null],[0,i-.014],[.014,i],[kp-.014,i],[kp,i-.014],[kp,null]];function B2(i,e,t,n){let s=[],r=[],o=[],a=t.length,c=Hp(t)>0?1:-1,l=(g,p)=>{let x=p[0]-g[0],S=p[1]-g[1],y=Ua(x,S)||1;return[S/y*c,-x/y*c]},u=t.map((g,p)=>l(g,t[(p+1)%a])),h=t.map((g,p)=>{let x=u[(p-1+a)%a],S=u[p],y=x[0]+S[0],E=x[1]+S[1],M=2/Pr(.35,y*y+E*E);return[y*M/1,E*M/1].map(v=>v)}),d=0,f=0,m=(g,p,x,S,y,E,M,v,b)=>{s.push(...g,...p,...x),r.push(...S,...y,...E),o.push(...M,...v,...b)};for(let g=0;g<a;g++){let p=t[g],x=t[(g+1)%a],S=Ua(x[0]-p[0],x[1]-p[1]),y=n===0&&i.open?.includes(g)||!!i.openAt?.((p[0]+x[0])/2,(p[1]+x[1])/2),E=O2(y?-.004:Np),M=Pr(1,D2(S/.12)),v=u[g],b=(p[0]+x[0])/2-v[0]*.01,C=(p[1]+x[1])/2-v[1]*.01;g&&u[g][0]*u[g-1][0]+u[g][1]*u[g-1][1]<.95&&(f+=.37);let w=(N,z)=>{let U=E[z][0],k=p[0]+(x[0]-p[0])*N,G=p[1]+(x[1]-p[1])*N,Z=h[g][0]+(h[(g+1)%a][0]-h[g][0])*N,q=h[g][1]+(h[(g+1)%a][1]-h[g][1])*N;return[k+Z*U,E[z][1]===null?i.under?i.h(k+(b-k)*.01,G+(C-G)*.01)-i.under:e.floor-.1:i.h(k+(b-k)*.01,G+(C-G)*.01)+E[z][1],G+q*U]};for(let N=0;N<M;N++)for(let z=0;z<E.length-1;z++){let U=N/M,k=(N+1)/M,G=w(U,z),Z=w(k,z),q=w(k,z+1),ne=w(U,z+1),J=new D(Z[0]-G[0],Z[1]-G[1],Z[2]-G[2]),he=new D(ne[0]-G[0],ne[1]-G[1],ne[2]-G[2]),ie=J.cross(he).normalize(),_e=z===0?[-v[0],0,-v[1]]:z===1?[-v[0],1,-v[1]]:z===2?[0,1,0]:z===3?[v[0],1,v[1]]:[v[0],0,v[1]],et=ie.x*_e[0]+ie.y*_e[1]+ie.z*_e[2]<0;et&&ie.negate();let ee=[ie.x,ie.y,ie.z],Re=z/9+f,De=Re+(z===0||z===4?.22:z===2?.1:.02),Ge=d+U*S,Ae=d+k*S,Xe=[Re,Ge],st=[Re,Ae],ze=[De,Ae],tt=[De,Ge];et?(m(G,q,Z,ee,ee,ee,Xe,ze,st),m(G,ne,q,ee,ee,ee,Xe,tt,ze)):(m(G,Z,q,ee,ee,ee,Xe,st,ze),m(G,q,ne,ee,ee,ee,Xe,ze,tt))}for(let N of[0,1]){let z=N?1:-1,U=[(x[0]-p[0])/S*z,0,(x[1]-p[1])/S*z],k=E.map((G,Z)=>w(N,Z));for(let G=1;G<k.length-1;G++)m(k[0],k[G],k[G+1],U,U,U,[0,0],[0,.1],[.1,.1]),m(k[0],k[G+1],k[G],U,U,U,[0,0],[.1,.1],[0,.1])}d+=S*.8}if(i.i===8)for(let g=0;g<o.length;g+=2)[o[g],o[g+1]]=[o[g+1]*1.35,o[g]*1.6];let _=new ut;return _.setAttribute("position",new Ye(s,3)),_.setAttribute("normal",new Ye(r,3)),_.setAttribute("uv",new Ye(o,2)),_}var ac=(i,e,t=.012)=>{let n=new Yn(new _n(i.map(s=>new xe(s[0],s[1]))),{depth:e-t,bevelSize:t*.8,bevelOffset:-t*.8,bevelThickness:t,bevelSegments:2});return n.rotateX(un/2),n.translate(0,e-t,0),n},Cs=(i,e,t,n)=>{let s=new D().subVectors(e,i),r=P(new ot(t,s.length(),t),n);return r.position.copy(i).addScaledVector(s,.5),r.quaternion.setFromUnitVectors(new D(0,1,0),s.normalize()),r},Je=(i,e,t)=>new D(i,e,t);function z2(i,e){let o=i.mill,a=new _n;a.moveTo(-.72,$t),a.lineTo(-.17,$t),a.lineTo(-.17,.2),a.absarc(0,.2,.17,un,0,!0),a.lineTo(.17,$t),a.lineTo(.72,$t),a.lineTo(.72,.95),a.lineTo(-.72,.95);let c=new Yn(a,{depth:4.2-3.2,bevelEnabled:!1,curveSegments:16});e.add(P(kt(c,.9),O.red,0,0,3.2));let l=new _n;l.absarc(0,.2,.215,0,un),l.lineTo(-.215,0),l.lineTo(-.17,0),l.lineTo(-.17,.2),l.absarc(0,.2,.17,un,0,!0),l.lineTo(.17,0),l.lineTo(.215,0);for(let x of[3.2-.018,4.2-.004])e.add(P(new Yn(l,{depth:.022,bevelEnabled:!1,curveSegments:16}),O.paint,0,0,x));for(let x of[-.72,.72])for(let S of[3.2,4.2])e.add(P(new ot(.09,.95-$t,.09),O.paint,x,(.95+$t)/2,S));e.add(P(new ot(.72*2+.16,.05,4.2-3.2+.16),O.paint,0,.95+.02,(3.2+4.2)/2));let u=new Wt(.34,.6,1.05,8,1).rotateY(un/8),h=u.attributes.uv;for(let x=0;x<h.count;x++)h.setXY(x,h.getX(x)*4,h.getY(x));let d=(3.2+4.2)/2;e.add(P(u,O.red,0,.95+.55,d));for(let x=0;x<8;x++){let S=un/8+x*un/4;e.add(Cs(Je(bo(S)*.605,.95+.03,d+lc(S)*.605),Je(bo(S)*.345,.95+1.08,d+lc(S)*.345),.035,O.paint))}e.add(P(new Wt(.4,.4,.05,24),O.paint,0,.95+1.09,d));let f=new It(.37,28,14,0,un*2,0,un/2),m=f.attributes.uv;for(let x=0;x<m.count;x++)m.setXY(x,m.getX(x)*3,m.getY(x));let _=P(f,O.roof,0,.95+1.1,d);_.scale.y=1.05,e.add(_),e.add(P(new It(.04,16,12),O.steel,0,.95+1.5,d));let g=(x,S,y,E)=>{let M=new it;M.add(P(new ot(.2,.24,.03),O.paint)),M.add(P(new ot(.155,.195,.034),new qt({color:1779504,roughness:.08,clearcoat:1}))),M.add(P(new ot(.014,.195,.04),O.paint),P(new ot(.155,.014,.04),O.paint)),M.position.set(x,S,y),M.rotation.y=E,e.add(M)};g(-.45,.58,3.2-.002,0),g(.45,.58,3.2-.002,0);for(let x of[-1,1])g(x*.72,.5,d-.2,un/2),g(x*.72,.5,d+.2,un/2);e.add(P(new Wt(.045,.045,.75,20).rotateX(un/2),O.woodDark,0,o.y,o.z+.34));let p=new it;for(let x=0;x<o.n;x++){let S=new it;S.add(P(new ot(.035,o.len,.025),O.wood,0,-o.len/2,0));let y=o.w*1.7,E=.22,M=o.len-.02;for(let C=E;C<=M;C+=.1)S.add(P(new ot(y,.013,.012),O.wood,0,-C,.004));for(let C of[-y/2,y/2])S.add(P(new ot(.013,M-E,.012),O.wood,C,-(E+M)/2,.004));let v=new Xt(y*.94,M-E,4,12),b=v.attributes.position;for(let C=0;C<b.count;C++)b.setZ(C,.014*lc(b.getX(C)/y*un));v.computeVertexNormals(),S.add(P(v,O.sail,0,-(E+M)/2,-.018)),S.rotation.z=x*2*un/o.n,p.add(S)}return p.add(P(new It(.07,20,14),O.enamelRed,0,0,-.02)),p.position.set(0,o.y,o.z),e.add(p),x=>p.rotation.z=o.sp*x}function k2(i,e){let o=(c,l,u,h)=>{let d=new _n;d.moveTo(-.82,$t),d.lineTo(.82,$t),d.lineTo(.82,1.5),d.lineTo(-.82,1.5);for(let f of u){let m=new eo;m.moveTo(f-.1,l-.02),m.lineTo(f+.1,l-.02),m.lineTo(f+.1,l+.12),m.absarc(f,l+.12,.1,0,un),d.holes.push(m)}e.add(P(kt(new Yn(d,{depth:h,bevelEnabled:!1,curveSegments:14}),.9),O.stone,0,0,c))};o(5.63,.6,[-.45,0,.45],.14),e.add(P(kt(new ot(.82*2,1.5-$t,6.86-5.63-.34),.9),O.stone,0,(1.5+$t)/2,(5.63+6.86)/2)),e.add(P(new Xt(1.5,.5).rotateY(un),O.dark,0,.75,5.63+.165,!1)),o(6.86-.14,0,[0],.14),e.add(P(new Xt(1.5,.5),O.dark,0,.15,6.86-.165,!1));let a=(c,l,u=.13,h=.13,d=1.5)=>e.add(P(kt(new ot(u,.15,h),.9),O.stone,c,d+.07,l));for(let c=0;c<6;c++){let l=-.62+c*.25;a(l,5.63+.065),a(l,6.86-.065)}for(let c of[-.95,.95])for(let l of[5.63+.16,6.86-.16]){let h=new Wt(.27,.29,1.95-$t,28),d=h.attributes.uv;for(let x=0;x<d.count;x++)d.setXY(x,d.getX(x)*2,d.getY(x)*2.3);e.add(P(h,O.stone,c,(1.95+$t)/2,l));let f=new Wt(.33,.28,.2,28);e.add(P(f,O.stone,c,1.95+.06,l));for(let x=0;x<9;x++){let S=x/9*2*un,y=P(new ot(.1,.12,.07),O.stone,c+bo(S)*.295,1.95+.21,l+lc(S)*.295);y.rotation.y=S,e.add(y)}let m=new _s(.29,.62,32,6),_=m.attributes.uv;for(let x=0;x<_.count;x++)_.setXY(x,_.getX(x)*3,_.getY(x)*1.2);e.add(P(m,O.roof,c,1.95+.46,l)),e.add(P(new Wt(.008,.008,.42,8),O.steel,c,1.95+.95,l));let g=new Xt(.26,.15,10,2);g.translate(.13,0,0);let p=P(g,Pe({map:V2(),side:yt}),c,1.95+1.07,l);cc.push(p),e.add(p)}for(let c of[-1.35,1.35]){let l=new Qt(.096,.011,12,36),u=P(l,O.steel,c,.078,6.97);e.add(u)}for(let c of[-1,1]){let l=new qn(i.rails[c<0?1:2].pts.filter(h=>Yh(h[0])>.62&&h[2]<6.985).map(h=>Je(h[0],h[1]+.075,h[2]))),u=O.steel.clone();u.side=yt,u.roughness=.3,e.add(P(new zi(l,48,.092,28),u))}}var H2,V2=()=>H2||=en(160,100,(i,e,t)=>{i.fillStyle="#1c5fa8",i.fillRect(0,0,e,t),i.fillStyle="#f7c81e",i.fillRect(50,0,20,t),i.fillRect(0,40,e,20)}),cc=[];function G2(i){let e=W2.rails[0],t=e.pts,n=[],s=[],r=[],o=.085,a=h=>{let d=t[Pr(0,h-1)],f=t[Mo(t.length-1,h+1)],m=Je(f[0]-d[0],f[1]-d[1],f[2]-d[2]).normalize(),_=Je(1,0,0).addScaledVector(m,-m.x).normalize();return{d:m,s:_,n:new D().crossVectors(m,_).negate()}},c=[[],[]];t.forEach((h,d)=>{let{s:f,n:m}=a(d),_=m.dot(Je(0,Ti.r-h[1],Ti.z-h[2]))<0&&h[1]>.01?m.negate():m;h[1]<=.01&&_.y<0&&_.negate();for(let g of[-1,1])n.push(h[0]+f.x*o*g+_.x*.002,h[1]+f.y*o*g+_.y*.002+.002,h[2]+f.z*o*g+_.z*.002),r.push(g<0?0:1,d/8),c[g<0?0:1].push(Je(n.at(-3),n.at(-2),n.at(-1)).addScaledVector(_,.018));if(d){let g=d*2;s.push(g-2,g-1,g,g,g-1,g+1)}});let l=new ut;l.setAttribute("position",new Ye(n,3)),l.setAttribute("uv",new Ye(r,2)),l.setIndex(s),l.computeVertexNormals();let u=O.enamelRed.clone();u.side=yt,i.add(P(l,u));for(let h of c)i.add(P(new zi(new qn(h),220,.0085,10),O.steel));for(let h of[-1,1])i.add(Cs(Je(h*.36,0,Ti.z+.02),Je(h*.13,Ti.r*2+.02,Ti.z),.022,O.steel));i.add(Cs(Je(-.13,Ti.r*2+.02,Ti.z),Je(.13,Ti.r*2+.02,Ti.z),.022,O.steel))}var W2=Ht[4];function X2(i,e=0){let t=new it,n=en(512,384,(s,r,o)=>{s.fillStyle="#f3efe2",s.fillRect(0,0,r,o),s.strokeStyle="#1d4a33",s.lineWidth=14,s.strokeRect(18,18,r-36,o-36),s.fillStyle="#1d4a33",s.textAlign="center",s.font="700 190px Familjen, sans-serif",s.fillText(i.i%9+1,r/2,215),s.font=`600 ${i.name.length>15?42:52}px Familjen, sans-serif`,s.fillText(i.name,r/2,290),s.font="500 40px Familjen, sans-serif",s.fillText("Par "+i.par,r/2,342)});t.add(P(new ot(.5,.38,.03),O.wood,0,.72,.018)),t.add(P(new Xt(.46,.345),Pe({map:n,roughness:.6}),0,.72,.034,!1));for(let s of[-.2,.2])t.add(P(new ot(.05,.95+e,.05),O.wood,s,.45-e/2,-.02));return t}function Zh(i,e,t){let n=Ht[i],s=jn(i),r=new it,o=[],a=P(U2(n,s),F2(n,t),0,0,0,!!n.under);r.add(a),r.add(P(Zg(n.polys.map((p,x)=>B2(n,s,p,x))),t?t.border(n):i===8?O.stone:i%3===1?O.woodDark:O.wood));let[c,l]=n.cup,u=n.h(c+is,l),h=P(new Wt(is,is,Pa,40,1,!0),Pe({color:15328988,side:fn,roughness:.5}),c,u-Pa/2-.004,l,!1);r.add(h),r.add(P(new li(is,32).rotateX(-un/2),Pe({color:5591884}),c,u-Pa,l,!1)),r.add(P(new Qt(is+.001,.004,8,48).rotateX(un/2),O.paint,c,u-.001,l,!1));let d=new it;d.add(P(new Wt(.007,.007,1.05,10),O.paint,0,.42,0));let f=new Xt(.3,.19,12,3);f.translate(.155,0,0);let m=P(f,Pe({side:yt,roughness:.9,map:en(192,128,(p,x,S)=>{p.fillStyle="#d8352a",p.fillRect(0,0,x,S),p.fillStyle="#fff",p.font="700 96px Familjen, sans-serif",p.textAlign="center",p.fillText(i%9+1,x/2,98)})}),0,.84,0);m.material.onBeforeCompile=p=>p.fragmentShader=p.fragmentShader.replace("#include <map_fragment>",dt.map_fragment.replace("vMapUv","vec2(gl_FrontFacing?vMapUv.x:1.-vMapUv.x,vMapUv.y)")),cc.push(m),d.add(m),d.position.set(c,u,l),r.add(d),r.add(P(new ot(.42,.012,.3),Pe({color:2302751,roughness:.95}),0,n.h(0,0)+.002,0,!1));let _=.6;for(;s.on(_,-.35);)_+=.1;let g=X2(n,(n.up||0)+(i>8?n.h(0,0):0));if(g.position.set(i===5?-1.25:Pr(1.15,_+.4),$t+(i>8?n.h(0,0):0),i===5?-.2:-.35),g.rotation.y=un+(i===5?-.5:.5)*1,r.add(g),n.mill&&o.push(z2(n,r)),i===8&&k2(n,r),i===4){G2(r);for(let p of n.blocks)r.add(P(kt(ac(p.p,p.top),.5),O.woodDark));r.add(P(new ot(.24,.1,.03),O.woodDark,-.2,.05,3.335))}if(i===5){let p=P(new ot(.03,.5,1.1),O.wood,.7,.06,2.45);r.add(p);let[x,S,y,E]=n.water,M=He("vatten",!1,1.6,.9);M.wrapS=M.wrapT=wn;let v=new qt({color:867132,roughness:.06,metalness:0,normalMap:M,normalScale:new xe(.32,.32),envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.03});r.add(P(new Xt(y-x+.5,E-S).rotateX(-un/2),v,(x+y)/2+.25,-.11,(S+E)/2,!1)),o.push(w=>M.offset.set(w*.025,bo(w*.3)*.05));let b=vn(5),C=(w,N,z)=>{let U=e[b()<.5?0:1].clone();U.position.set(w,$t+.02,N),U.scale.setScalar(z),U.rotation.set(b()*3,b()*6,b()*3),r.add(U)};for(let w=S-.15;w<E+.3;w+=.2)C(x-.02+b()*.08,w,.05+b()*.035);for(let w=x;w<-1.05;w+=.17)C(w,E+.1,.05+b()*.03);for(let w=x;w<-.85;w+=.17)C(w,S-.06,.05+b()*.03);for(let w=S+.1;w<E;w+=.2)C(1.98+b()*.05,w,.045+b()*.03)}if(t)Ux(n,s,r,o,t,e);else for(let p of n.posts||[]){let x=e[0].clone();x.scale.setScalar(p[2]*.92),x.position.set(p[0],.03,p[1]),r.add(x)}if(!t)for(let p of n.movers||[]){let x=new it;if(p.spin)x.add(P(new ot(p.hx*2,.075,p.hz*2),Pe({roughness:.4,map:en(512,64,(S,y,E)=>{for(let M=0;M<10;M++)S.fillStyle=M%2?"#f4efe4":"#c2281f",S.beginPath(),S.moveTo(M*56-30,0),S.lineTo(M*56+26,0),S.lineTo(M*56+56,E),S.lineTo(M*56,E),S.fill()})}),0,.045,0)),x.add(P(new Wt(.045,.05,.12,24),O.steel,0,.055,0));else{let S=new Wt(p.hz,p.hz,p.hx*2,28,1,!0).rotateZ(un/2),y=S.attributes.uv;for(let M=0;M<y.count;M++)y.setXY(M,y.getX(M)*1.5,y.getY(M)*1.6);x.add(P(S,Pe({map:He("bjork"),normalMap:He("bjork_n",!1),roughness:.85}),0,p.hz,0));let E=Pe({map:en(128,128,(M,v)=>{M.fillStyle="#c99c66",M.fillRect(0,0,v,v);for(let b=60;b>2;b-=4)M.strokeStyle=b%8?"#a87a48":"#8f6236",M.lineWidth=1.6,M.beginPath(),M.ellipse(64,63,b,b*.96,0,0,7),M.stroke()})});for(let M of[-1,1])x.add(P(new li(p.hz,28).rotateY(M*un/2),E,M*p.hx,p.hz,0))}r.add(x),o.push(S=>{let y=or(p,S);x.position.set(y.x,0,y.z),x.rotation.y=y.a}),p.spin||r.add(P(new ot(1.6,.004,.05),O.dark,0,.002,p.z,!1))}if(i===3){let p=vn(9);for(let x=0;x<9;x++){let S=p()*6.28,y=e[x%2].clone();y.scale.setScalar(.07+p()*.06),y.position.set(bo(S)*1.98,$t+.03,5+lc(S)*1.98),!(y.position.z<3.5)&&(y.rotation.y=p()*6,r.add(y))}}return{G:r,H:n,T:s,flag:d,tick:p=>{for(let x of o)x(p)}}}var{PI:Rt,sin:Dt,cos:ui,hypot:Ri,min:Vp,max:lr,abs:Lr,floor:Gp,sqrt:zA,pow:ss,atan2:Ox}=Math,Eo=(i,e,t)=>new D(i,e,t),Kt=(i,e,t)=>new Be(i,e,t),$h=84,zx=(i,e=0,t=1)=>Vp(t,lr(e,i)),ti=(i,e,t)=>{let n=zx((t-i)/(e-i));return n*n*(3-2*n)},Kh=(i,e)=>{let t=Dt(i*127.1+e*311.7)*43758.5453;return t-Gp(t)},kx=(i,e)=>{let t=Gp(i),n=Gp(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(Kh(t,n)*(1-o)+Kh(t+1,n)*o)*(1-a)+(Kh(t,n+1)*(1-o)+Kh(t+1,n+1)*o)*a},Ai=(i,e,t=5)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*kx(i,e),i=i*2.03+17,e=e*2.03+9,n*=.5;return s},Bx=(i,e,t=6)=>{let n=.5,s=0,r=1;for(let o=0;o<t;o++){let a=1-Lr(kx(i,e)*2-1);a*=a*r,r=zx(a*1.6),s+=n*a,i=i*2.1+13,e=e*2.1+5,n*=.5}return s},ni=(i,e,t,n=20)=>new Wt(i,e,t,n),mi=(i,e,t)=>new ot(i,e,t),q2={1:"float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.58,.78,.93),vec3(.05,.22,.60),pow(y,.48)); c=mix(c,vec3(1.,.96,.88),pow(1.-y,9.)*.35); c+=vec3(1.,.93,.78)*(pow(mu,8.)*.12+pow(mu,120.)*.5); if(n.y>.01){vec2 p=n.xz/(n.y+.10)*.9; float a=fb(p*vec2(.8,1.5)+fb(p*2.)*.6),k=smoothstep(.56,.86,a)*smoothstep(.01,.16,n.y),b=fb((p+sun.xz*.1)*vec2(.8,1.5)+fb(p*2.)*.6); c=mix(c,mix(vec3(1.12,1.1,1.06),vec3(.70,.78,.88),clamp((b-.55)*2.4,0.,1.)),k*.9);} c+=vec3(1.,.95,.85)*smoothstep(.99945,.9998,mu)*30.; g=vec3(.10,.24,.30);",2:`float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.13,.24,.42),vec3(.008,.022,.075),pow(y,.45)); c+=vec3(.55,.33,.30)*pow(1.-y,10.)*.30*(.5+.5*n.z); vec3 q=n*170.; vec3 iq=floor(q); float h=hs(iq.xy+iq.z*17.3); float st=smoothstep(.35,.0,length(fract(q)-.5))*step(.9925,h); c+=st*vec3(.8,.9,1.2)*(h-.99)*130.*smoothstep(.02,.25,n.y);
      if(n.y>.03){ vec3 au=vec3(0.); for(int i=0;i<26;i++){ float H=1.+float(i)*.055; vec2 p=n.xz/n.y*H*.55+vec2(3.,1.); float w=ns(p*.55)*3.+ns(p*1.4)*.8; float l=abs(sin(p.y*1.25+w*1.7+p.x*.35)); float r=pow(1.-l,9.)*(.45+.55*ns(vec2(p.x*7.+w*3.,p.y*2.))); float t=float(i)/26.; au+=r*mix(vec3(.05,1.,.42),vec3(.42,.12,.85),smoothstep(.15,.95,t))*exp(-t*2.3); } c+=au*.17*smoothstep(.03,.22,n.y)*smoothstep(1.,.75,n.y); }
      c+=vec3(.55,.68,1.)*(pow(mu,24.)*.10+pow(mu,300.)*.35); float md=length(n-sun); if(md<.034){ float z=fb(n.xy*70.); c=vec3(1.7,1.75,1.8)*(.62+.6*z); } g=vec3(.17,.24,.36);`,3:"float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.98,.60,.36),vec3(.20,.36,.66),pow(y,.42)); c=mix(c,vec3(1.,.50,.22),pow(1.-y,7.)*(.25+.5*pow(mu,2.))); c+=vec3(1.,.68,.34)*(pow(mu,7.)*.28+pow(mu,90.)*.7); if(n.y>.02){vec2 p=n.xz/(n.y+.12)*vec2(.5,1.9); float a=fb(p+fb(p*1.7)*.7),k=smoothstep(.50,.84,a)*smoothstep(.02,.22,n.y); c=mix(c,mix(vec3(1.05,.72,.55),vec3(.62,.42,.48),clamp((a-.6)*2.5,0.,1.)),k*.62);} c+=vec3(1.,.8,.5)*smoothstep(.9992,.9997,mu)*25.; g=vec3(.36,.20,.11);",4:`float mu=max(dot(n,sun),0.); vec3 q=n*190.; vec3 iq=floor(q); float h=hs(iq.xy+iq.z*17.3); float st=smoothstep(.42,.0,length(fract(q)-.5))*step(.9905,h); c=st*mix(vec3(1.,.8,.6),vec3(.7,.85,1.3),fract(h*937.))*(h-.985)*110.; vec3 a=normalize(vec3(.3,.55,-.8)); float b=exp(-pow(dot(n,a)*3.2,2.)); float f=fb(n.xy*6.+n.z*4.); c+=b*vec3(.10,.095,.13)*pow(f,2.)*1.6; c-=b*.03*smoothstep(.45,.7,fb(n.zy*9.)); c=max(c,vec3(0.)); c+=vec3(1.,.97,.9)*(pow(mu,700.)*.6+smoothstep(.99965,.9998,mu)*40.);
      vec3 E=normalize(vec3(-.42,.36,.83)); float R=.155; vec3 dv=n-E*dot(n,E); float d=length(dv); if(dot(n,E)>0.&&d<R*1.13){ if(d<R){ vec3 up=normalize(cross(E,vec3(.25,1.,.1))),ri=cross(up,E); vec2 e=vec2(dot(dv,up),dot(dv,ri))/R; float zz=sqrt(max(0.,1.-dot(e,e))); vec3 N=normalize(up*e.x+ri*e.y-E*zz); vec3 s=vec3(e.x,e.y,zz)*1.; float L=fb(s.xy*2.6+s.z*1.3+4.); vec3 lc=mix(vec3(.10,.26,.09),vec3(.46,.36,.20),smoothstep(.5,.72,fb(s.yx*5.+2.))); vec3 ec=mix(vec3(.012,.075,.24),lc,smoothstep(.505,.53,L)); ec=mix(ec,vec3(.85),smoothstep(.80,.90,abs(e.x+.1))); float cl=smoothstep(.50,.74,fb(s.xy*vec2(3.,5.)+fb(s.yx*6.)*1.2)); ec=mix(ec,vec3(1.),cl*.9); float li=smoothstep(-.12,.35,dot(N,normalize(sun+vec3(-.3,.2,.25)))); c=ec*li*1.5+vec3(.18,.42,1.)*pow(1.-zz,2.6)*li*1.3; } else c+=vec3(.16,.42,1.1)*pow(1.-(d-R)/(R*.13),3.)*.55; } g=vec3(.12,.12,.125);`};function Y2(i,e,t,n){let s=u=>new zt(new It(100,48,32),new Zn({side:fn,depthWrite:!1,uniforms:{sun:{value:nn.clone()}},vertexShader:"varying vec3 d; void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d; uniform vec3 sun; ${ar} void main(){ vec3 n=normalize(d),c=vec3(0.),g=vec3(0.); ${q2[i]} ${u?"c=min(c,vec3(6.)); if(n.y<0.) c=mix(c,g,smoothstep(0.,-.08,n.y));":"if(n.y<0.) c=mix(c,g,smoothstep(0.,-.05,n.y));"} gl_FragColor=vec4(c,1.); }`})),r=new xs;r.add(s(0));let o=new po(Pt?1024:2048,{type:Ei});new Sr(1,200,o).update(t,r);let c=new xs;c.add(s(1));let l=new Er(t);e.environment=l.fromScene(c,0,.1,1e3).texture,e.environmentIntensity=n,e.background=o.texture,e.backgroundIntensity=1}var Fa=(i,e=.25,t=.6,n=1,s=0)=>{let r=i.onBeforeCompile,o=i.customProgramCacheKey?.();return i.customProgramCacheKey=()=>"sno"+e+t+n+s+(r?r.toString().length+o:""),i.onBeforeCompile=(a,c)=>{r?.call(i,a,c),s&&(a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${ar}`)),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normal,viewMatrix); float sn=smoothstep(${e.toFixed(2)},${t.toFixed(2)},wn.y${s?"*.42+(fb(vMapUv*7.)-.42)*1.9":""})*${n.toFixed(2)}; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),sn);`)},i},Z2=(i={})=>{let e=Pe({map:He("klippa"),normalMap:He("klippa_n",!1),roughness:.95,...i});return e.customProgramCacheKey=()=>"lager"+(i.k||""),e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 qq=vec4(position,1.); vec3 qn=normal;
#ifdef USE_INSTANCING
 qq=instanceMatrix*qq; qn=mat3(instanceMatrix)*qn;
#endif
 vQ=(modelMatrix*qq).xyz; vWN=normalize(mat3(modelMatrix)*qn);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; varying vec3 vWN; ${ar}`).replace("#include <map_fragment>","vec3 an=abs(vWN); vec2 su=vec2((an.x>an.z?vQ.z:vQ.x)*.055+fb(vQ.xz*.03)*.6,vQ.y*.085+fb(vQ.xz*.05)*.25); vec3 a=texture2D(map,su).rgb,b2=texture2D(map,su*.27+.4).rgb; vec3 g=a*(.45+1.1*b2.g*1.6); g=mix(g,vec3(.80,.47,.27)*(.75+.5*fb(vQ.xz*.7)),smoothstep(.55,.85,vWN.y)); diffuseColor.rgb*=g;").replace("#include <normal_fragment_maps>","vec3 mn=texture2D(normalMap,su).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(an.x>an.z?vec3(0.,mn.y,mn.x):vec3(mn.x,mn.y,0.),0.)).xyz*.55);")},e},$2={1:{sun:[-.5,.66,-.56],col:16773330,int:4.4,env:.85,exp:.92,fog:[12178402,.0042]},2:{sun:[-.52,.5,-.69],col:11848959,int:2.7,env:1.5,exp:1.18,fog:[2835302,.0075]},3:{sun:[-.78,.42,-.46],col:16761480,int:4.9,env:.82,exp:.92,fog:[14721658,.0048]},4:{sun:[-.66,.5,-.56],col:16775406,int:5.2,env:1.7,exp:1.02,fog:null}};function K2(i){let e=(s,r,o)=>{let a=Pe({map:He("matta",!0,1.6),normalMap:He("filt_n",!1,3.2),normalScale:new xe(1.1,1.1),vertexColors:!0,roughness:.96,...s});return a.userData={frag:r,key:o},a},t=()=>{let s=yn({map:He("is",!0,.5),normalMap:He("is_n",!1,.5),normalScale:new xe(.5,.5),vertexColors:!0,roughness:.13,clearcoat:1,clearcoatRoughness:.06,color:Kt(.95,1,1.05)});return s.userData={frag:"diffuseColor.rgb*=1.;",key:"is"},s};if(i===1)return{felt:s=>s.name==="Skutan"||s.name==="Bryggan"?(()=>{let r=Pe({map:He("plank",!0,.9),normalMap:He("plank_n",!1,.9),vertexColors:!0,roughness:.8,color:Kt(1.35,1.3,1.22)});return r.userData={key:"dack"},r})():s.name==="Sn\xE4ckan"?e({color:Kt(1.9,1.5,1.12),roughness:.7}):s.name==="H\xE4llarna"?e({color:Kt(.42,1.1,.55)}):e({color:Kt(.12,.78,1.12)}),border:s=>s.name==="H\xE4llarna"?O.granit:s.name==="Skutan"?O.woodDark:O.vit,block:O.vit};if(i===2)return{felt:s=>s.zones?.some(r=>r.ice)?t():e({color:[Kt(.95,1.35,1.9),Kt(1.75,.3,.34),Kt(.35,.85,1.75)][s.i%3]}),border:s=>s.name==="Glaci\xE4rsprickan"?O.is:O.snowood,block:O.snowood};if(i===3)return{felt:s=>e({color:s.i%2?Kt(2.1,1.02,.42):Kt(1.15,1.32,.36)}),border:s=>[O.sandk,O.woodDark,O.lerv][s.i%3],block:O.sandk,palm:J2};let n=Kt(.2,1.3,2.2);return{felt:s=>{if(s.name==="Solpanelerna"){let r=yn({map:en(512,512,(o,a)=>{o.fillStyle="#0b1d4a",o.fillRect(0,0,a,a);for(let c=0;c<8;c++)for(let l=0;l<8;l++){let u=o.createLinearGradient(c*64,l*64,c*64+64,l*64+64);u.addColorStop(0,"#16327c"),u.addColorStop(1,"#0a1840"),o.fillStyle=u,o.fillRect(c*64+2,l*64+2,60,60)}o.strokeStyle="#8fa4c8",o.lineWidth=1;for(let c=0;c<32;c++)o.beginPath(),o.moveTo(0,c*16+8),o.lineTo(a,c*16+8),o.stroke();o.lineWidth=5,o.strokeStyle="#c4cad4",o.strokeRect(0,0,a,a)}),vertexColors:!0,roughness:.22,clearcoat:1,color:Kt(1.5,1.5,1.6)});return r.map.wrapS=r.map.wrapT=wn,r.map.repeat.set(1/1.2,1/1.2),r.userData={key:"sol"},r}if(s.name==="Gravitationsbrunnen"){let r=yn({color:724770,vertexColors:!0,roughness:.25,clearcoat:1});return r.map=He("matta",!0,1.6),r.userData={key:"brunn",frag:"{ vec2 q=vL-vec2(0.,3.9); float d=length(q),a=atan(q.y,q.x); float l=smoothstep(.06,.0,abs(fract(d*4.)-.5)*.5/ max(fwidth(d*4.),.001)*.06)+smoothstep(.05,.0,abs(fract(a*24./6.2831)-.5)*d*.26); diffuseColor.rgb+=clamp(l,0.,1.)*vec3(.05,.22,1.3)*(d<2.4?1.:0.); }"},r}if(s.name==="Kratrarna"){let r=Pe({map:He("mane",!0,.7),normalMap:He("mane_n",!1,.7),vertexColors:!0,roughness:1,color:Kt(1.7,1.65,1.6)});return r.userData={key:"krater"},r}return e({color:[Kt(.24,.3,.95),Kt(.75,.3,1.05),Kt(.2,.72,.78)][s.i%3]})},border:()=>O.manblock,block:O.manblock,edge:n}}function J2(i,e){let t=new it,n=vn(e+9),s=.25+n()*.25,r=Array.from({length:7},(g,p)=>{let x=p/6;return Eo(s*x*x,i*x,0)}),o=O.palmst||=Pe({map:He("tall",!0,2,6),normalMap:He("tall_n",!1,2,6),roughness:.95,color:Kt(1.2,1.05,.8)}),a=new qn(r),c=new zi(a,40,.055,14),l=c.attributes.position;t.add(P(c,o));let u=O.palmbl||=Pe({vertexColors:!0,side:yt,roughness:.6}),h=[],d=[],f=15;for(let g=0;g<f;g++){let p=g/f*6.283*2.4+n(),x=.55-g/f*1,S=.75+n()*.25,y=ui(p),E=Dt(p),M=-E,v=y;for(let b=0;b<20;b++){let C=(b+1)/21,w=S*C*(1-.15*C),N=x*C*S-.75*C*C*S,z=.24*Dt(Rt*ss(C,.7))+.02,U=C+.035,k=x*U*S-.75*U*U*S;for(let G of[-1,1]){let Z=y*w,q=E*w,ne=S*U*(1-.15*U),J=y*(w+z*.7)+M*z*G,he=E*(w+z*.7)+v*z*G;h.push(Z,N,q,y*ne,k,E*ne,J,N-z*.45,he);let ie=.55+n()*.35;for(let _e of[.6,.6,1])d.push(.22*ie*_e*1.3,.42*ie*_e,.1*ie*_e)}}}let m=new ut;m.setAttribute("position",new Ye(h,3)),m.setAttribute("color",new Ye(d,3)),m.computeVertexNormals();let _=P(m,u);_.position.copy(r[6]),t.add(_);for(let g=0;g<5;g++)t.add(P(new It(.035,12,10),O.woodDark,r[6].x+ui(g*1.3)*.06,i-.05,Dt(g*1.3)*.06));return t.rotation.y=n()*6,t}async function Hx(i,e,t,n){let s=$2[i],r=i*9,o=vn(i*101),a=new Nt;nn.set(...s.sun).normalize(),delete O.palmst,delete O.palmbl,O.vit=Pe({map:He("panel"),normalMap:He("panel_n",!1),color:15328988,roughness:.75}),O.snowood=Fa(Pe({map:He("tra"),normalMap:He("tra_n",!1),color:Kt(1.25,1.55,1.75),roughness:.75}),.5,.85,.9),O.sandk=O.sand.clone(),O.lerv=Pe({map:He("klippa",!0,.7),normalMap:He("klippa_n",!1,.7),roughness:.9,color:Kt(1.15,1.1,1.05)}),O.manblock=Pe({map:He("plat",!0,1.4),normalMap:He("plat_n",!1,1.4),metalness:.35,roughness:.5,color:Kt(1.5,1.52,1.56)}),Y2(i,t,n,s.env),t.fog=s.fog?new Kr(...s.fog):null;let c=qp(e,s.col,s.int),{pool:l,fill:u}=Xp(e);i===4&&e.add(new Fl(7311312,3815477,.55));let[h,d]=await Promise.all(["rock1","rock2"].map(Fh)),f=[uc(h),uc(d)],m=i===1?O.granit:i===2?Fa(O.granit.clone(),.3,.65):i===3?O.sten3:O.sten4;for(let R of f)R.material=m;i===2&&(O.sten1=m);let _=K2(i),g=Ht.slice(r,r+9).map(R=>{let B=Zh(R.i,f,_),[V,H,Y]=Ci[R.i],te=-$t+(R.up||0);if(B.G.position.set(V,te,H),B.G.rotation.y=Y,e.add(B.G),B.G.userData.S){let le=B.G.userData.S;le.position.copy(B.G.position),le.rotation.y=Y,e.add(le)}if(_.edge){let le=j2(R,jn(R.i));B.G.add(P(le,new Fn({side:yt}),0,0,0,!1)),B.G.children.at(-1).material.color=_.edge}return B}),p=[],x=(R,B,V)=>{let H=Sn(r+R,B,0,V);return[H.x,H.z]};for(let R=0;R<8;R++){let B=jn(r+R).box,V=Ht[r+R].cup,H=V[0]>=(B[0]+B[2])/2?B[2]+.8:B[0]-.8;p.push([x(R,H,Vp(V[1],B[3])),x(R,H*.8,B[3]+1.4),x(R+1,0,-2.4),x(R+1,0,-1.1)])}let S=[-20.5,-21];p.push([[S[0]+2.4,S[1]],[S[0]+5,S[1]+1],x(0,0,-2.2),x(0,0,-1.1)]);let y=(R,B)=>{let V=1-B;return[0,1].map(H=>V*V*V*R[0][H]+3*V*V*B*R[1][H]+3*V*B*B*R[2][H]+B*B*B*R[3][H])},E=(R,B,V)=>{for(let H of p)for(let Y=0;Y<=1;Y+=.05){let te=y(H,Y);if(Ri(te[0]-R,te[1]-B)<V)return!0}return!1},M=(R,B,V)=>!Ps(R,B,V,i)&&!E(R,B,1.15)&&Ri(R-S[0],B-S[1])>4.4,v=Pt?1024:2048,b=document.createElement("canvas");b.width=b.height=v;let C=b.getContext("2d");C.fillStyle="#000",C.fillRect(0,0,v,v);let w=R=>(R/$h+.5)*v;C.globalCompositeOperation="lighter",C.lineCap=C.lineJoin="round",C.filter=`blur(${v/400}px)`,C.strokeStyle="#f00",C.lineWidth=1.15/$h*v;for(let R of p)C.beginPath(),C.moveTo(w(R[0][0]),w(R[0][1])),C.bezierCurveTo(w(R[1][0]),w(R[1][1]),w(R[2][0]),w(R[2][1]),w(R[3][0]),w(R[3][1])),C.stroke();for(let R=0;R<9;R++){let B=Ht[r+R];for(let V of B.polys)C.strokeStyle="#00b000",C.lineWidth=.36/$h*v,C.beginPath(),V.forEach((H,Y)=>{let te=x(R,...H);Y?C.lineTo(w(te[0]),w(te[1])):C.moveTo(w(te[0]),w(te[1]))}),C.closePath(),C.stroke()}C.filter="none";let N=new $s(b);N.flipY=!1,N.anisotropy=8;let z=(R,B)=>{let V=Ox(B,R),H=27.5+3.2*Dt(V*3+1)+2.2*Dt(V*5)+1.2*Dt(V*9+2);return ss(ss(Lr(R)/1,4)+ss(Lr(B)/1.12,4),.25)-H},U=[];if(i===4)for(let R=0;R<90;R++){let B=o()*6.28,V=27+o()**.8*75,H=.8+o()**3*9;U.push([ui(B)*(V+H),Dt(B)*(V+H),H])}let k={1:(R,B)=>{let V=z(R,B);return V<0?.25*Ai(R*.2,B*.2,3)*ti(0,-5,V)*ti(26,30,Ri(R,B)):-.02-1.7*ti(0,9,V)},2:(R,B)=>{let V=Ri(R,B);return ti(25,42,V)*(1.8*Ai(R*.06,B*.06,4)+lr(0,V-40)*.06)},3:(R,B)=>{let V=Ri(R,B);return ti(25,45,V)*(1.9*Lr(Dt(R*.05+Ai(R*.04,B*.04,3)*5))*.9+lr(0,V-50)*.02)},4:(R,B)=>{let V=Ri(R,B),H=ti(25,45,V)*(3*Ai(R*.045,B*.045,5)-1);for(let[Y,te,le]of U){let fe=Ri(R-Y,B-te)/le;fe<1.9&&(H+=le*(fe<1?.22*(fe*fe-1)+.07:.07*(1-ti(1,1.9,fe))))}return H*ti(23,28,V)}}[i],G=Pt?150:230,Z=new Xt(210,210,G,G).rotateX(-Rt/2),q=Z.attributes.position;for(let R=0;R<q.count;R++)q.setY(R,k(q.getX(R),q.getZ(R)));Z.computeVertexNormals();let ne={1:["sand","sand_n",.42,"float sh=pow(pow(abs(vW.x),4.)+pow(abs(vW.y)/1.12,4.),.25); float gr=smoothstep(.40,.56,n1*.8+n2*.25)*smoothstep(27.,21.,sh); vec3 g=T(map,.42)*vec3(1.1,1.12,1.15)*(.85+.3*n2); vec3 gs=T(t2,.62)*mix(vec3(2.1,2.5,1.2),vec3(3.1,2.8,1.6),n2); g=mix(g,gs,gr); g=mix(g,T(t3,.3)*1.05,smoothstep(.62,.68,n3+gr*.0)*.95); g*=mix(1.,.55,smoothstep(27.,30.,sh)); g=mix(g,T(map,.7)*.95*(.9+.2*n2),pth*.8);","gras","granit"],2:["sno","sno_n",.3,"vec3 g=mix(T(map,.3),T(map,.09),.4)*(.92+.14*n2); g=mix(g,vec3(.62,.72,.86)*(.75+.5*fb(vW*7.)),pth*.55);","gras","granit"],3:["sand","sand_n",.3,"vec3 g=T(map,.3)*vec3(1.12,.84,.62)*(.8+.4*n2); vec3 rk=T(t3,.22)*(.8+.5*n2); g=mix(g,rk,smoothstep(.52,.66,n1*.75+n3*.3)*.75); g=mix(g,vec3(.50,.33,.22)*(.6+.8*fb(vW*9.)),pth*.55);","jord","klippa"],4:["mane","mane_n",.3,"vec3 g=mix(T(map,.3),T(map,.07),.45)*(.85+.35*n2)*1.05; g=mix(g,g*.62+vec3(.03),pth*(.55+.45*step(.5,fract(vW.x*3.+vW.y*3.)))*.8);","gras","granit"]}[i],J=Pe({map:He(ne[0]),normalMap:He(ne[1],!1),normalScale:new xe(...i===2?[.8,.8]:i===4?[1.3,1.3]:[1,1]),roughness:i===2?.8:1});J.customProgramCacheKey=()=>"mark"+i,J.onBeforeCompile=R=>{R.uniforms.mk={value:N},R.uniforms.t2={value:He(ne[4])},R.uniforms.t3={value:He(ne[5])},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vW=position.xz; vMapUv=position.xz*${ne[2]}; vNormalMapUv=position.xz*${ne[2]};`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform sampler2D mk,t2,t3; ${ar}
#define T(t,s) texture2D(t,vW*(s)).rgb`).replace("#include <map_fragment>",`vec2 mu=vW/${$h}.+.5; vec4 mm=(mu.x<0.||mu.y<0.||mu.x>1.||mu.y>1.)?vec4(0.):texture2D(mk,mu); float n1=fb(vW*.13+5.),n2=fb(vW*1.7),n3=fb(vW*.33+21.),pth=smoothstep(.35,.65,mm.r+(n2-.5)*.5); ${ne[3]} g*=1.-.5*mm.g; diffuseColor.rgb*=g;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>${i===2?`
 float gl=step(.985,hs(floor(vW*230.)))*step(.5,fract(dot(normalize(vViewPosition),vec3(37.,17.,29.))*3.)); diffuseColor.rgb+=gl*.9;`:""}`)},e.add(P(Z,J,0,0,0,!1));let he=(R,B,V,H,Y=Pt?200:320,te=Pt?30:46)=>{let le=[],fe=[];for(let ce=0;ce<=te;ce++)for(let ue=0;ue<=Y;ue++){let ge=ue/Y*2*Rt,$=R+(B-R)*(ce/te),ye=ui(ge)*$,ae=Dt(ge)*$;if(le.push(ye,V(ye,ae,$,ge,ce/te),ae),ue&&ce){let be=ce*(Y+1)+ue;fe.push(be-1,be-Y-2,be,be,be-Y-2,be-Y-1)}}let pe=new ut;if(pe.setAttribute("position",new Ye(le,3)),pe.setAttribute("uv",new Ye(le.filter((ce,ue)=>ue%3!==1).map(ce=>ce*.05),2)),pe.setIndex(fe),pe.computeVertexNormals(),pe.attributes.normal.getY(Y*3)<0){for(let ce=0;ce<fe.length;ce+=3)[fe[ce],fe[ce+1]]=[fe[ce+1],fe[ce]];pe.setIndex(fe),pe.computeVertexNormals()}let L=P(pe,H,0,0,0,!1);return e.add(L),L},ie=(R,B,V,H,Y)=>{let te=[];for(let le=0;le<R*60&&te.length<R;le++){let fe=(o()-.5)*2*B,pe=(o()-.5)*2*B;!M(fe,pe,V)||i===1&&z(fe,pe)>-1||te.some(L=>Ri(L.x-fe,L.z-pe)<H)||Y&&!Y(fe,pe)||te.push({x:fe,z:pe,y:k(fe,pe),a:o()*6.28,s:.8+o()*.45})}return te},_e=(R,B,V=-.05)=>R.map(H=>(a.position.set(H.x,(H.y||0)+V,H.z),a.rotation.set(H.rx||0,H.a,H.rz||0),a.scale.setScalar(B*H.s),a.updateMatrix(),{...H,m:a.matrix.clone()})),et=R=>R.map(B=>{let V=.85+B.a%1*.28;return{...B,c:Kt(V*1.02,V,V*.92)}}),ee=(R,B,V,H)=>{let Y=Pt?13:19,te=_e(B,H),le=et(te);if(te.length&&(l(R.near.branches,R.bm,te,0,Y,!0),l(R.near.leaves,R.lm,le,0,Y,!0),l(R.far.branches,R.bm,te,Y,999,!1),l(R.far.leaves,R.lm,le,Y,999,!1)),V.length){let fe=_e(V,H);l(R.far.branches,R.bm,fe,0,999,!1),l(R.far.leaves,R.lm,et(fe),0,999,!1)}},Re=(R,B,V,H,Y,te)=>{let le=ie(R,B,V,.6).map(fe=>({...fe,s:H+o()**2*(Y-H),rx:o()*.6,rz:o()*.6}));for(let fe=0;fe<2;fe++){let pe=_e(le.filter((L,ce)=>ce%2===fe),1,.03);pe.length&&l(f[fe].geometry,m,pe,0,999,!0,1)}},De=(R,B,V,H,Y)=>{let te=[];for(let le=0;le<R*30&&te.length<R;le++){let fe=o()*6.28,pe=B+o()**1.3*(V-B),L=ui(fe)*pe,ce=Dt(fe)*pe;if(te.some(ge=>Ri(ge.x-L,ge.z-ce)<H))continue;let ue=Y(L,ce);ue!=null&&te.push({x:L,z:ce,y:ue,a:o()*6.28,s:.85+o()*.7})}return te},Ge=()=>{},Ae=null,Xe=[];if(i===1){let R=P(new li(900,96).rotateX(-Rt/2),qh(420,738136),0,-.32,0,!1);e.add(R);let B=(ue,ge,$)=>{let ye=-3;for(let[ae,be,I,T]of V){let X=Ri(ue-ui(ae)*be,ge-Dt(ae)*be)/I;X<1.4&&(ye=lr(ye,T*(1-X**1.7)+(Ai(ue*.09,ge*.09,4)-.45)*T*.9-.2))}return ye},V=Array.from({length:15},(ue,ge)=>{let $=ge/15*6.283+o()*.3,ye=85+o()*95;return[$,ye,13+o()*24,2.4+o()*5]}),H=Pe({map:He("granit",!0,4),normalMap:He("granit_n",!1,4),roughness:.95,color:Kt(1.05,.98,.95)});H.onBeforeCompile=ue=>{ue.fragmentShader=ue.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.06),smoothstep(.93,.985,wn.y)*.85);`)},H.customProgramCacheKey=()=>"oar",he(62,215,B,H,Pt?260:460,Pt?40:70);let Y=Is("pine",13977,"tall","blad_gran",13031080,{leaves:{count:22,size:2.1}}),te=Is("aspen",18020,"bjork","blad_asp",14871232,{leaves:{count:14,size:3},children:{0:14,1:4},start:{1:.34}});ee(Y,ie(13,26,2.2,5),De(Pt?90:170,66,205,3.4,(ue,ge)=>{let $=B(ue,ge);return $>.9?$:null}),.15),ee(te,ie(9,25,2.2,5),[],.125);let le=Is("bush",45590,"ek","blad_ask",10465916),fe=ie(26,26,1.6,2.2).map(ue=>({...ue,s:.8+o()*.6}));ee({near:le.far,far:le.far,bm:le.bm,lm:le.lm},fe,[],.055),Re(46,27,.8,.12,.75);{let ue=[];for(let ge=0;ge<90;ge++){let $=o()*6.28,ye=18;for(;z(ui($)*ye,Dt($)*ye)<.6+o()*2.2;)ye+=.4;let ae=ui($)*ye,be=Dt($)*ye;ue.push({x:ae,z:be,y:k(ae,be),a:o()*6,s:.5+o()**2*1.7,rx:o(),rz:o()})}for(let ge=0;ge<2;ge++)l(f[ge].geometry,m,_e(ue.filter(($,ye)=>ye%2===ge),1,.1),0,999,!1,1)}let pe=Oa(e,"Klubbor och krabbor");pe.position.set(S[0],0,S[1]),pe.rotation.y=Rt/2-.3,[[30,6,-Rt/2+.1],[30.5,11.5,-Rt/2-.1],[-30,15,Rt/2]].forEach(([ue,ge,$],ye)=>{let ae=new it;Oa(ae,["Sj\xF6bod 1","Sj\xF6bod 2","R\xF6keriet"][ye],[O.red,O.vit,O.red][ye]).scale.setScalar(.82),ae.position.set(ue,.35,ge),ae.rotation.y=$,e.add(ae),ae.add(P(kt(mi(5.4,.12,6),1.2),O.plank,0,.02,-.9));for(let I of[-2.4,2.4])for(let T of[-3.6,-1,1.7])ae.add(P(ni(.1,.1,1.8,12),O.woodDark,I,-.8,T))});let L=(ue,ge,$,ye)=>{let ae=new it,be=new ut,I=[],T=[],X=22,de=9;for(let Q=0;Q<=X;Q++)for(let se=0;se<=de;se++){let Ee=Q/X*2-1,We=1.05*ss(lr(0,1-ss(Lr(Ee),2.6)),.75)*(Ee<0?1:.92),F=se/de*Rt,re=-.55*ss(Dt(F),.7)*(1-.4*Ee*Ee)+.25*Ee*Ee;if(I.push(ui(F)*We,re+.45,Ee*3.3),Q&&se){let Se=Q*(de+1)+se;T.push(Se-1,Se-de-2,Se,Se,Se-de-2,Se-de-1)}}be.setAttribute("position",new Ye(I,3)),be.setIndex(T),be.computeVertexNormals();let me=yn({color:[15921902,1916774,9054748][ye%3],roughness:.25,clearcoat:1,side:yt});ae.add(P(be,me));let we=new _n;for(let Q=0;Q<=30;Q++){let se=Q/30*2-1,Ee=1*ss(lr(0,1-ss(Lr(se),2.6)),.75);Q?we.lineTo(Ee,se*3.2):we.moveTo(Ee,se*3.2)}for(let Q=30;Q>=0;Q--){let se=Q/30*2-1;we.lineTo(-ss(lr(0,1-ss(Lr(se),2.6)),.75),se*3.2)}ae.add(P(new Nl(we).rotateX(Rt/2),Pe({map:He("plank"),side:yt}),0,.47,0),P(mi(1,.4,1.7),O.paint,0,.66,.3),P(ni(.045,.06,8,12),O.steel,0,4.4,.7));let Ie=(Q,se)=>{let Ee=new ut,We=[],F=[],re=12;for(let Se=0;Se<=re;Se++)for(let Ce=0;Ce<=re;Ce++){let Le=Se/re,Oe=Ce/re*(1-Le),rt=[0,1,2].map(Me=>Q[0][Me]*(1-Le-Oe)+Q[1][Me]*Oe+Q[2][Me]*Le);if(We.push(rt[0]+se*Dt(Rt*Oe)*(1-Le)*Dt(Rt*Vp(1,Le+.3)),rt[1],rt[2]),Se&&Ce){let Me=Se*(re+1)+Ce;F.push(Me-1,Me-re-2,Me,Me,Me-re-2,Me-re-1)}}return Ee.setAttribute("position",new Ye(We,3)),Ee.setIndex(F),Ee.computeVertexNormals(),P(Ee,O.sail)};return ae.add(Ie([[0,1.2,.62],[0,1.2,-2.7],[0,8.1,.66]],.5),Ie([[0,.8,3.2],[0,1,.85],[0,7,.8]],.4)),ae.position.set(ue,-.42,ge),ae.rotation.y=$,e.add(ae),ae},ce=[[48,-14,.6],[44,26,2.2],[-46,-4,-.4],[-40,34,1.4],[6,52,1.9],[-12,-50,.2],[62,8,2.8]].map(([ue,ge,$],ye)=>L(ue,ge,$,ye));Ge=ue=>ce.forEach((ge,$)=>{ge.rotation.z=.05*Dt(ue*.8+$),ge.rotation.x=.025*Dt(ue*.6+$*2),ge.position.y=-.42+.05*Dt(ue*.9+$*1.7)}),Ae={n:Pt?5e3:15e3,h:1.7,col:Kt(.62,.6,.3),rule:(ue,ge)=>Ai(ue*.13+5,ge*.13+5)*.8+Ai(ue*1.7,ge*1.7)*.25>.47}}if(i===2){let R=Pe({map:He("granit",!0,3),normalMap:He("granit_n",!1,3),roughness:.95,color:Kt(.42,.47,.58)});R.onBeforeCompile=ye=>{ye.fragmentShader=ye.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),smoothstep(.42,.66,wn.y));`)},R.customProgramCacheKey=()=>"fjall",he(66,270,(ye,ae,be)=>ti(75,150,be)*(Bx(ye*.0135+3,ae*.0135)*92+Bx(ye*.045,ae*.045,4)*9)*(1-.55*ti(215,270,be))+(be-60)*.05+1,R,Pt?260:460,Pt?46:84);let V=Is("pine",13977,"tall","blad_gran",10466980,{leaves:{count:24,size:2.2}});Fa(V.lm,-.02,.42,.88,1),Fa(V.bm,.5,.8),ee(V,ie(Pt?24:32,27.5,3,3.4),De(Pt?150:300,31,92,2.6,(ye,ae)=>k(ye,ae)+(Ri(ye,ae)>66?.8:0)),.165),Re(26,28,.8,.12,.8);let H=Fa(O.roof.clone(),.2,.4),Y=Pe({map:He("tra"),normalMap:He("tra_n",!1),color:Kt(1,1.1,1.05),roughness:.8}),te=ei(16757850,2.2);[[S[0],S[1],Rt/2-.3,"V\xE4rmestugan"],[25,24,Rt+.6,"Skidf\xF6rr\xE5det"]].forEach(([ye,ae,be,I])=>{let T=Oa(e,I,Y,H);T.position.set(ye,k(ye,ae)-.1,ae),T.rotation.y=be;for(let X of[-1.45,1.45])T.add(P(mi(.74,.84,.01),te,X,1.6,1.786,!1)),T.add(P(mi(.05,.84,.02),O.paint,X,1.6,1.8),P(mi(.74,.05,.02),O.paint,X,1.72,1.8))});let le=ei(16755021,3.2),fe=en(128,128,(ye,ae)=>{let be=ye.createRadialGradient(64,64,0,64,64,64);be.addColorStop(0,"rgba(255,190,100,.75)"),be.addColorStop(.25,"rgba(255,150,60,.25)"),be.addColorStop(1,"rgba(255,120,30,0)"),ye.fillStyle=be,ye.fillRect(0,0,ae,ae)}),pe=new aa({map:fe,blending:co,depthWrite:!1,transparent:!0});for(let ye=0;ye<9;ye++){let ae=jn(r+ye).box;for(let[be,I]of[[ae[0]-.45,-.2],[ae[2]+.45,(ae[1]+ae[3])/2+.4],[ae[0]-.45,ae[3]-.4]]){let T=Sn(r+ye,be,$t,I);T.y=0;let X=new it;X.add(P(ni(.028,.035,.85,12),O.gummi,0,.42,0),P(mi(.15,.02,.15),O.gummi,0,.86,0),P(mi(.1,.17,.1),le,0,.955,0,!1),P(new _s(.125,.1,4).rotateY(Rt/4),Fa(O.gummi.clone(),.2,.5),0,1.09,0));for(let[me,we]of[[-1,-1],[1,-1],[-1,1],[1,1]])X.add(P(mi(.012,.18,.012),O.gummi,me*.056,.955,we*.056));let de=new ml(pe);de.scale.setScalar(1.5),de.position.y=.96,X.add(de),X.position.copy(T),e.add(X),Xe.push([ye,T.x,1,T.z])}}let L=Pt?700:1800,ce=new Float32Array(L*3),ue=Array.from({length:L},()=>[o()*24-12,o()*9,o()*24-12,.5+o()]),ge=new ut;ge.setAttribute("position",new wt(ce,3));let $=new es(ge,new Bi({color:14674687,size:.035,transparent:!0,opacity:.85,map:en(32,32,ye=>{let ae=ye.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"#fff"),ae.addColorStop(1,"rgba(255,255,255,0)"),ye.fillStyle=ae,ye.fillRect(0,0,32,32)}),depthWrite:!1}));$.frustumCulled=!1,e.add($),Ge=(ye,ae)=>{let be=ae.position.x,I=ae.position.z,T=(X,de)=>(X%de+de)%de;for(let X=0;X<L;X++){let de=ue[X];ce[X*3]=be-12+T(de[0]+Dt(ye*.5+X)*.4+ye*.25-be,24),ce[X*3+1]=T(de[1]-ye*.55*de[3],9),ce[X*3+2]=I-12+T(de[2]+ui(ye*.4+X)*.4-I,24)}ge.attributes.position.needsUpdate=!0}}if(i===3){let R=Z2();he(58,260,(le,fe,pe)=>{let L=Ai(le*.013+7,fe*.013,5);return 24*(ti(.535,.565,L)*.5+ti(.585,.61,L)*.3+ti(.635,.655,L)*.3)*ti(84,112,pe)*(1+.25*Ai(le*.02,fe*.02,3))+Ai(le*.1,fe*.1,4)*2.2+1},R,Pt?300:560,Pt?60:110);let V=(le,fe)=>{let pe=vn(fe),L=[],ce=26;for(let $=0;$<=ce;$++){let ye=$/ce,ae=.62+.16*Dt(ye*17+fe)+.1*Dt(ye*41+fe*2)-.28*ye+(ye>.78?.38*ti(.78,.86,ye):0);L.push([lr(.02,ae*le*.3*(ye>.97?.72:1)),ye*le])}L.push([0,le*1.005]);let ue=Qn(L,40),ge=ue.attributes.position;for(let $=0;$<ge.count;$++){let ye=Ox(ge.getZ($),ge.getX($)),ae=ge.getY($),be=1+.16*Dt(ye*3+ae*1.1+fe)+.09*Dt(ye*7+fe-ae*2.3);ge.setX($,ge.getX($)*be+.12*ae*Dt(fe)),ge.setZ($,ge.getZ($)*be)}return ue.computeVertexNormals(),P(ue,R)};[...ie(5,27,2.6,7),...De(16,32,56,8,(le,fe)=>k(le,fe))].forEach((le,fe)=>{let pe=V(fe<5?2.6+o()*1.6:5+o()*8,fe*3+1);pe.position.set(le.x,le.y-.15,le.z),pe.rotation.y=le.a,e.add(pe)}),[...ie(24,27,1.5,2.6),...De(26,30,50,4,(le,fe)=>k(le,fe))].forEach((le,fe)=>{let pe=zp(1.3+o()*1.9,fe*5+1,1+(o()*3|0));pe.position.set(le.x,le.y-.04,le.z),pe.rotation.y=le.a,pe.traverse(L=>{L.isMesh&&fe>23&&(L.castShadow=!1)}),e.add(pe)});let H=Is("bush",45590,"ek","blad_ask",11573852),Y=ie(30,28,1.2,2).map(le=>({...le,s:.5+o()*.5}));ee({near:H.far,far:H.far,bm:H.bm,lm:H.lm},Y,[],.045),Re(60,28,.7,.08,.7);let te=Oa(e,"Guldgr\xE4varens klubbor",O.saloon,O.woodDark);te.position.set(S[0],0,S[1]),te.rotation.y=Rt/2-.3;for(let le=0;le<6;le++){let fe=new it;fe.add(P(Qn([[.2,0],[.24,.15],[.255,.3],[.24,.45],[.2,.6],[0,.6]],28),O.wood));for(let L of[.12,.48])fe.add(P(new Qt(.238,.011,8,36).rotateX(Rt/2),O.gummi,0,L,0));let pe=[S[0]+2.6+le%3*.55,S[1]+3.1+(le>2?.55:0)];fe.position.set(pe[0],0,pe[1]),e.add(fe)}for(let[le,fe,pe]of[[-19,6,.4],[20,-7,1.9]]){let L=new it;L.add(P(new Qt(.55,.045,10,48),O.woodDark));for(let ce=0;ce<6;ce++){let ue=P(ni(.02,.02,1.05,8),O.wood);ue.rotation.z=ce*Rt/6,L.add(ue)}L.add(P(ni(.09,.09,.16,20).rotateX(Rt/2),O.woodDark)),L.position.set(le,.5,fe),L.rotation.set(-.25,pe,0),M(le,fe,.8)&&e.add(L)}Ae={n:Pt?1600:4200,h:1.5,col:Kt(.95,.72,.36),rule:(le,fe)=>Ai(le*.8,fe*.8)>.5&&o()<.6}}if(i===4){let R=Pe({map:He("mane",!0,2),normalMap:He("mane_n",!1,2),roughness:1,color:Kt(1,1,1)});he(98,330,(pe,L,ce)=>ti(98,170,ce)*(Ai(pe*.011+2,L*.011,6)*62-13)-1.5+Ai(pe*.05,L*.05,4)*3,R),Re(150,34,.5,.05,.6);let B=yn({color:15790579,roughness:.4,clearcoat:.3,map:He("plat",!0,3,2),normalMap:He("plat_n",!1,3,2)}),V=ei(16767392,1.8),H=ei(5883135,2.4),Y=(pe,L,ce,ue)=>{let ge=new it;ge.add(P(ni(ce*1.02,ce*1.06,.7,56),O.plat,0,.35,0),P(new It(ce,56,24,0,2*Rt,0,Rt/2),B,0,.7,0),P(new Qt(ce*1.01,.06,12,80).rotateX(Rt/2),H,0,.72,0,!1));for(let $=0;$<10;$++){let ye=$/10*6.283,ae=P(mi(.5,.3,.08),V,Dt(ye)*ce*.968,1.32,ui(ye)*ce*.968,!1);ae.rotation.set(-.27,ye,0,"YXZ"),ge.add(ae)}return ge.add(P(ni(.72,.72,1.6,32).rotateX(Rt/2),O.plat,0,.75,ce+.35),P(ni(.52,.52,.06,32).rotateX(Rt/2),O.gummi,0,.75,ce+1.16),P(new Qt(.56,.035,10,40),H,0,.75,ce+1.17,!1)),ge.add(P(ni(.03,.05,2,10),O.steel,0,ce+1.5,0),P(new It(.07,14,10),ei(16724e3,3),0,ce+2.5,0,!1)),ge.position.set(pe,k(pe,L)-.1,L),ge.rotation.y=ue,e.add(ge),ge};Y(S[0]-2.5,S[1]-2,3.1,Rt/2-.4),Y(-31,-10,4.4,Rt/2),Y(-33,4,3.2,Rt/2+.3),Y(30,27,3.8,Rt+.7);let te=yo([Eo(-31,1,-6),Eo(-32,1,-2),Eo(-33,1,1)],.75,30,24);e.add(P(te,B));let le=en(1024,160,(pe,L,ce)=>{pe.fillStyle="#10233f",pe.fillRect(0,0,L,ce),pe.fillStyle="#9fe0ff",pe.font="700 88px Familjen, sans-serif",pe.textAlign="center",pe.fillText("M\xE5nbasen, bana 1\u20139",L/2,112)});{let[pe,L]=x(0,-2.4,-2.2),ce=P(new Xt(2.6,.42),new Fn({map:le}),pe,1.5,L,!1);ce.rotation.y=Ci[r][2]+Rt,e.add(ce);let ue=P(mi(2.7,.5,.06),O.plat,pe,1.5,L);ue.position.x+=Dt(ce.rotation.y)*-.04,ue.position.z+=ui(ce.rotation.y)*-.04,ue.rotation.y=ce.rotation.y,e.add(ue);for(let ge of[-1,1])e.add(P(ni(.035,.035,1.5,12),O.steel,pe+ui(ce.rotation.y)*ge*1.1,.75,L-Dt(ce.rotation.y)*ge*1.1))}let fe=(pe,L,ce,ue)=>{let ge=new it;ge.add(P(ni(.12,.35,ce*1.2,20),O.plat,0,ce*.6,0));let $=new it,ye=B.clone();ye.side=yt,$.add(P(Qn(Array.from({length:14},(ae,be)=>{let I=be/13;return[ce*I,ce*.36*I*I]}),56),ye));for(let ae=0;ae<3;ae++){let be=ae*2.094,I=Eo(ui(be)*ce*.8,ce*.24,Dt(be)*ce*.8),T=Eo(0,ce*.85,0),X=T.clone().sub(I),de=P(ni(.025,.025,X.length(),8),O.steel);de.position.copy(I).addScaledVector(X,.5),de.quaternion.setFromUnitVectors(Eo(0,1,0),X.normalize()),$.add(de)}return $.add(P(ni(.12,.18,.3,18),O.plat,0,ce*.87,0)),$.position.y=ce*1.25,$.rotation.x=.75,ge.add($),ge.position.set(pe,k(pe,L),L),ge.rotation.y=ue,e.add(ge),$};fe(27.5,-27,2.6,-2.4),fe(33,-20,1.8,-2),fe(-24,27,2.1,2.3);{let pe=new it;pe.add(P(mi(1.1,.14,2),O.plat,0,.52,0),P(mi(.9,.35,.7),B,0,.75,-.55));for(let ce of[-.72,.72])for(let ue of[-.75,0,.75])pe.add(P(new Qt(.24,.085,14,36).rotateY(Rt/2),O.gummi,ce,.33,ue),P(ni(.2,.2,.12,24).rotateZ(Rt/2),O.steel,ce,.33,ue));for(let ce of[-.25,.25])pe.add(P(mi(.36,.08,.4),O.sail,ce,.63,.3),P(mi(.36,.45,.07),O.sail,ce,.85,.5));pe.add(P(ni(.02,.02,1.1,8),O.steel,.4,1.1,-.8),P(Qn([[0,0],[.2,.03],[.3,.09]],30),O.sail,.4,1.65,-.8));for(let ce of[-.35,.35])pe.add(P(new It(.07,14,10),V,ce,.58,-1.02,!1));let L=[6,0];for(let ce=0;ce<500;ce++){let ue=(o()-.5)*44,ge=(o()-.5)*44;if(M(ue,ge,1.6)){L=[ue,ge];break}}pe.position.set(L[0],0,L[1]),pe.rotation.y=o()*6,e.add(pe)}for(let pe=0;pe<9;pe++){let L=p[pe];for(let ce=.1;ce<1;ce+=.2)for(let ue of[-1,1]){let ge=y(L,ce),$=y(L,ce+.02),ye=Ri($[0]-ge[0],$[1]-ge[1])||1,ae=ge[0]+($[1]-ge[1])/ye*.75*ue,be=ge[1]-($[0]-ge[0])/ye*.75*ue;Ps(ae,be,.3,i)||e.add(P(ni(.05,.07,.07,18),O.plat,ae,.035,be),P(new It(.038,14,8,0,6.3,0,Rt/2),H,ae,.07,be,!1))}}}if(i!==4)for(let R of[0,3,5,7]){let B=jn(r+R).box,V=B[2]+1.3,H=(B[1]+B[3])/2+1,Y=Sn(r+R,V,$t,H);if(Ps(Y.x,Y.z,.6,i))continue;Y.y=0;let te=Wp();te.position.copy(Y),te.rotation.y=Ci[r+R][2]-Rt/2,e.add(te)}let st;if(Ae){let R=[],B=[],V=[],H=vn(3);for(let te=0;te<7;te++){let le=H()*6.28,fe=(H()-.5)*.08,pe=(H()-.5)*.08,L=(.5+H()*.6)*.1,ce=.4+H()*.5,ue=.0042,ge=Dt(le),$=ui(le),ye=[[0,0],[.5,.25],[1,1]];for(let ae=0;ae<2;ae++){let be=ue*(1-ae*.3),I=ae?0:ue*.7,T=(Ie,Q,se,Ee)=>[fe+ge*ce*Q*.1+$*se*Ee,Ie*L,pe+$*ce*Q*.1-ge*se*Ee],X=T(...ye[ae],be,-1),de=T(...ye[ae],be,1),me=T(...ye[ae+1],I,1),we=T(...ye[ae+1],I,-1);for(let Ie of ae?[X,de,me]:[X,de,me,X,me,we]){R.push(...Ie);let Q=Ie[1]/.1;B.push(.35+.75*Q,.35+.75*Q,.3+.6*Q),V.push(ge*.25,1,$*.25)}}}let Y=new ut;Y.setAttribute("position",new Ye(R,3)),Y.setAttribute("color",new Ye(B,3)),Y.setAttribute("normal",new Ye(V,3)),st=new Mi(Y,hc(Pe({vertexColors:!0,side:yt,roughness:.85,color:Ae.col}),".22"),Ae.n),st.receiveShadow=!0,st.frustumCulled=!1,e.add(st)}let ze=Xe.length?[0,1,2].map(()=>{let R=new so(16752714,5.5,7,1.8);return e.add(R),R}):[],tt=-1,lt=1;function ve(R){if(R===tt)return;tt=R;let B=jn(R),V=B.box,H=Ht[R],Y=vn(R+50),te=Sn(R,(V[0]+V[2])/2,0,(V[1]+V[3])/2);if(c.target.position.copy(te),c.position.copy(te).addScaledVector(nn,30),u(te.x,te.z),Xe.filter(le=>le[0]===R-r).forEach((le,fe)=>ze[fe]?.position.set(le[1],le[2],le[3])),st){let le=0,fe=3,pe=H.pools?.[0];for(let L=0;L<Ae.n*4&&le<Ae.n;L++){let ce=V[0]-fe+Y()*(V[2]-V[0]+2*fe),ue=V[1]-fe+Y()*(V[3]-V[1]+2*fe);if(B.on(ce,ue)||B.on(ce+.14,ue)||B.on(ce-.14,ue)||B.on(ce,ue+.14)||B.on(ce,ue-.14)||pe&&ce>pe[0]-.2&&ce<pe[2]+.2&&ue>pe[1]-.2&&ue<pe[3]+.2)continue;let ge=Sn(R,ce,$t,ue),$=Ps(ge.x,ge.z,.15,i);if(ge.y=0,$&&$-1!==R||!Ae.rule(ge.x,ge.z)||le%3&&E(ge.x,ge.z,.6)||H.name==="Pyramidtrappan"&&Lr(ce)<3&&ue>0&&ue<6.3)continue;a.position.copy(ge),a.rotation.set(0,Y()*6.28,0);let ye=(.6+Y()*.8)*Ae.h;a.scale.set(ye,ye*(.7+Y()*.6),ye),a.updateMatrix(),st.setMatrixAt(le++,a.matrix)}st.userData.n=le,st.count=le*lt|0,st.instanceMatrix.needsUpdate=!0}}return{holes:g,sun:c,setHole:ve,exposure:s.exp,density(R){lt=R,st&&(st.count=(st.userData.n||0)*R|0)},update:Ge}}function j2(i,e){let t=[],n=[];for(let r of i.polys)r.forEach((o,a)=>{let c=r[(a+1)%r.length];if(i.openAt?.((o[0]+c[0])/2,(o[1]+c[1])/2))return;let l=Ri(c[0]-o[0],c[1]-o[1]),u=lr(1,Math.ceil(l/.12)),h=e.on((o[0]+c[0])/2+(c[1]-o[1])/l*.02,(o[1]+c[1])/2-(c[0]-o[0])/l*.02)?1:-1;for(let d=0;d<=u;d++){let f=d/u,m=o[0]+(c[0]-o[0])*f,_=o[1]+(c[1]-o[1])*f,g=(c[1]-o[1])/l*.003,p=-(c[0]-o[0])/l*.003,x=i.h(m+((o[0]+c[0])/2-m)*.01,_+((o[1]+c[1])/2-_)*.01),S=t.length/3;t.push(m+g*h,x+.05,_+p*h,m+g*h,x+.068,_+p*h),d&&n.push(S-2,S-1,S,S,S-1,S+1)}});let s=new ut;return s.setAttribute("position",new Ye(t,3)),s.setIndex(n),s.computeVertexNormals(),s}var{PI:Gi,sin:Ns,cos:cr,hypot:Ls,min:Zp,max:Q2,abs:Yp}=Math,nn=new D(-.62,.56,-.48).normalize(),Wx=0,Ci=[[-13,-17,.06],[-14.6,4.2,-.1],[-3.4,12.4,Gi+.08],[-2.6,-3.6,Gi-.12],[6.2,-18.5,.1],[6.6,-4.6,-.08],[13.6,17.6,Gi+.55],[17.8,3.2,Gi+.1],[15.6,-19.6,-.06]];for(let i=1;i<5;i++)for(let e=0;e<9;e++){let t=i*9+e,n=jn(t).box,s=Ht[t].pools?.[0]||n,r=Math.floor(e/3),o=r===1?2-e%3:e%3,a=(r===1?Math.PI:0)+Math.sin(t*7.3)*.1,c=(Math.min(n[0],s[0])+Math.max(n[2],s[2]))/2,l=(Math.min(n[1],s[1])+Math.max(n[3],s[3]))/2,u=Math.cos(a),h=Math.sin(a);Ci.push([(r-1)*11.5+Math.sin(t*3.1)*.7-(c*u+l*h),(o-1)*14+Math.sin(t*5.7)*.6-(-c*h+l*u),a])}var Na={value:0},Ba=84,Sn=(i,e,t,n,s=new D)=>{let[r,o,a]=Ci[i],c=cr(a),l=Ns(a),u=Ht[i];if(u.tilt){let h=Vh(u,Wx),d=e*cr(h)+t*Ns(h);t=-e*Ns(h)+t*cr(h),e=d}return s.set(r+e*c+n*l,t-$t+(u.up||0),o-e*l+n*c)},eE=(i,e,t)=>{let[n,s,r]=Ci[i],o=cr(r),a=Ns(r),c=e-n,l=t-s;return[c*o-l*a,c*a+l*o]},Ps=(i,e,t,n=0)=>{for(let s=n*9;s<n*9+9;s++){let[r,o]=eE(s,i,e),a=jn(s).box;if(r>a[0]-t&&r<a[2]+t&&o>a[1]-t&&o<a[3]+t)return s+1;let c=Ht[s].pools?.[0];if(c&&r>c[0]-t&&r<c[2]+t&&o>c[1]-t&&o<c[3]+t)return s+1}return 0},ar="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*ns(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}",Vx=(i,e)=>{let t=Ls(i,e);return Q2(0,t-34)**1.35*.055*(.7+.5*Ns(i*.06)*cr(e*.05+1))};function Gx(){let i=new Zn({side:fn,depthWrite:!1,fog:!1,uniforms:{sun:{value:nn},t:Na,env:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sun; uniform float t,env; ${ar}
    void main(){ vec3 n=normalize(d); float y=max(n.y,0.),mu=max(dot(n,sun),0.); vec3 c=mix(vec3(.50,.66,.82),vec3(.085,.23,.56),pow(y,.52)); c=mix(c,vec3(1.,.83,.62),pow(1.-y,7.)*(.28+.45*pow(mu,3.))); c+=vec3(1.,.82,.55)*(pow(mu,9.)*.18+pow(mu,90.)*.35);
      if(n.y>.015){ vec2 p=n.xz/(n.y+.14)*1.25+t*.004; float a=fb(p*1.1+fb(p*2.3)*.55); float k=smoothstep(.50,.78,a)*smoothstep(.015,.2,n.y); float b=fb((p+sun.xz*.09)*1.1+fb((p+sun.xz*.09)*2.3)*.55); vec3 cl=mix(vec3(1.02,.98,.93),vec3(.58,.64,.73),clamp((b-.45)*2.1,0.,1.))+pow(mu,6.)*vec3(.35,.26,.14); c=mix(c,cl,k*.92); }
      c+=vec3(1.,.9,.7)*smoothstep(.99955,.9998,mu)*(1.-env)*30.; if(env>.5){ c+=vec3(1.,.85,.62)*smoothstep(.985,1.,mu)*4.; if(n.y<0.) c=mix(c,vec3(.10,.15,.055),smoothstep(0.,-.08,n.y)); } gl_FragColor=vec4(c,1.); 
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),e=new zt(new It(300,32,20),i);return e.frustumCulled=!1,e.renderOrder=-1,e}var hc=(i,e,t="position.y")=>{let n=i.onBeforeCompile;return i.customProgramCacheKey=()=>"vind"+e+t+nn.x.toFixed(3),i.onBeforeCompile=(s,r)=>{n?.call(i,s,r),s.uniforms.uT=Na,s.vertexShader=`uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 wo=instanceMatrix[3].xyz;
  #else
  vec3 wo=modelMatrix[3].xyz;
  #endif
  float ww=sin(uT*1.7+wo.x*.8+wo.z*.6+position.x*1.3)+.5*sin(uT*3.9+wo.z*2.+position.z*2.1); transformed.xz+=vec2(.8,.6)*ww*${e}*(${t});`)},i};function Is(i,e,t,n,s,r={}){let o=new Lh;o.options.seed=e;let a=JSON.parse(JSON.stringify(tE[i]));a.seed=e,Object.assign(a.leaves,r.leaves||{}),r.children&&Object.assign(a.branch.children,r.children),r.start&&Object.assign(a.branch.start,r.start),o.loadFromJson(a);let c=o.createGeometry({sectionStride:1,segmentFactor:Pt?.7:1,leafStride:Pt?2:1,leafScale:Pt?1.32:1.08}),l=o.createGeometry({sectionStride:3,segmentFactor:.5,leafStride:3,leafScale:1.6});for(let m of[c,l]){let _=m.leaves.attributes.position,g=m.leaves.attributes.normal;m.leaves.computeBoundingBox();let p=m.leaves.boundingBox.getCenter(new D),x=new D,S=new Float32Array(_.count*3),y=m.leaves.boundingBox.max.y,E=m.leaves.boundingSphere?.radius||20;m.leaves.computeBoundingSphere();for(let M=0;M<_.count;M++){x.fromBufferAttribute(_,M).sub(p);let v=Zp(1,x.length()/(m.leaves.boundingSphere.radius*.85));x.y+=E*.25,x.normalize(),g.setXYZ(M,g.getX(M)*.35+x.x*.75,g.getY(M)*.35+x.y*.75,g.getZ(M)*.35+x.z*.75);let b=.38+.62*v**1.4;S[M*3]=S[M*3+1]=S[M*3+2]=b}m.leaves.setAttribute("color",new wt(S,3))}let u=hc(new $n({map:He(n),alphaTest:.42,side:yt,roughness:.72,color:s,vertexColors:!0,envMapIntensity:.8}),".045","uv.y"),h=u.onBeforeCompile;u.onBeforeCompile=(m,_)=>{h(m,_),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","").replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;")).replace("#include <opaque_fragment>",`float back=pow(max(dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(${nn.x},${nn.y},${nn.z},0.)).xyz)),0.),2.); outgoingLight+=diffuseColor.rgb*vec3(1.1,1.25,.35)*(back*.9+.10)*vColor.r;
#include <opaque_fragment>`)};let d=He(t+"_n",!1,1,.5),f=Pe({map:He(t,!0,1,.5),normalMap:d,roughness:.95});return{near:c,far:l,lm:u,bm:f}}var tE={oak:Ch,aspen:Ah,pine:Ih,bush:Rh};function Oa(i,e="Wolt's minigolf",t=O.red,n=O.roof){let s=new it,r=4.6,o=3.4,a=2.35;s.add(P(kt(new ot(r,a,o),1.1),t,0,a/2+.25,0)),s.add(P(kt(new ot(r+.12,.35,o+.12),.9),O.stone,0,.12,0));let c=new _n([[-o/2,0],[o/2,0],[0,1.5]].map(f=>new xe(...f))),l=kt(new Yn(c,{depth:r,bevelEnabled:!1}).rotateY(Gi/2).translate(-r/2,0,0),1.1);s.add(P(l,t,0,a+.25,0));for(let f of[-1,1]){let m=new ot(r+.7,.08,2.65),_=m.attributes.uv;for(let p=0;p<_.count;p++)_.setXY(p,_.getX(p)*3.4,_.getY(p)*1.9);let g=P(m,n,0,a+.92,f*1.02);g.rotation.x=f*Math.atan2(1.5,o/2),s.add(g);for(let p of[-1,1]){let x=P(new ot(.05,.16,2.6),O.paint,p*(r/2+.33),a+.86,f*1.02);x.rotation.x=g.rotation.x,s.add(x),s.add(P(new ot(.16,a,.16),O.paint,p*r/2,a/2+.27,f*o/2))}}s.add(P(kt(new ot(.55,1.2,.55),.7),O.stone,1.1,a+1.75,-.35));let u=new qt({color:1581610,roughness:.05,clearcoat:1}),h=f=>{s.add(P(new ot(.96,1.06,.07),O.paint,f,1.6,o/2+.02),P(new ot(.78,.88,.08),u,f,1.6,o/2+.025)),s.add(P(new ot(.05,.88,.1),O.paint,f,1.6,o/2+.03),P(new ot(.78,.05,.1),O.paint,f,1.72,o/2+.03))};h(-1.45),h(1.45),s.add(P(new ot(1.08,2.1,.07),O.paint,0,1.3,o/2+.02),P(kt(new ot(.9,1.98,.09),1.1),Pe({map:He("panel"),color:3103302}),0,1.26,o/2+.03),P(new It(.035,14,10),O.steel,.34,1.2,o/2+.1)),s.add(P(kt(new ot(1.5,.22,.8),.9),O.stone,0,.1,o/2+.4));let d=en(1024,160,(f,m,_)=>{f.fillStyle="#f3efe2",f.fillRect(0,0,m,_),f.fillStyle="#7d2016",f.font="700 92px Familjen, sans-serif",f.textAlign="center",f.fillText(e,m/2,112)});return s.add(P(new ot(2.7,.46,.05),O.paint,0,2.72,o/2+.03),P(new Xt(2.6,.4),Pe({map:d}),0,2.72,o/2+.062,!1)),i.add(s),s}function Wp(){let i=new it;for(let t=0;t<3;t++)i.add(P(new ot(1.5,.035,.115),O.wood,0,.45,-.13+t*.13));for(let t=0;t<2;t++){let n=P(new ot(1.5,.12,.03),O.wood,0,.65+t*.16,-.235-t*.03);n.rotation.x=-.16,i.add(n)}let e=Pe({color:1842974,metalness:.8,roughness:.45});for(let t of[-.6,.6]){for(let s of[-.18,.18])i.add(P(new ot(.045,.44,.045),e,t,.22,s));i.add(P(new ot(.045,.04,.42),e,t,.42,0));let n=P(new ot(.04,.5,.035),e,t,.66,-.27);n.rotation.x=-.16,i.add(n)}return i}function Xp(i){let e=new Nt,t=[];return{pool:(r,o,a,c,l,u,h=3.6)=>{let d=new Mi(r,o,a.length),f={im:d,items:a,r0:c,r1:l,crown:h,n:0,sn:0};a[0].c&&d.setColorAt(0,a[0].c),d.receiveShadow=!0,d.castShadow=u,d.frustumCulled=!1,u&&(d.onBeforeShadow=()=>{d.count=f.sn},d.onAfterShadow=()=>{d.count=f.n}),i.add(d),t.push(f)},fill:(r,o)=>{for(let a of t){let c=[];for(let l of a.items){let u=l.x-r,h=l.z-o,d=Ls(u,h);if(d<a.r0||d>=a.r1)continue;let f=u*nn.x+h*nn.z,m=u-nn.x*f,_=h-nn.z*f,g=Ls(m,_,nn.y*f),p=u*nn.x+h*nn.z+4*nn.y;g=Zp(g,Ls(u-nn.x*p,4-nn.y*p,h-nn.z*p)),c.push([g,l])}c.sort((l,u)=>l[0]-u[0]),c.forEach(([l,u],h)=>{a.im.setMatrixAt(h,u.m),u.c&&a.im.setColorAt(h,u.c)}),a.n=c.length,a.sn=c.filter(l=>l[0]<11.6+a.crown).length,a.im.count=a.n,a.im.visible=a.n>0,a.im.instanceMatrix.needsUpdate=!0,a.im.instanceColor&&(a.im.instanceColor.needsUpdate=!0)}}}}var uc=i=>{let e,t;i.traverse(o=>{o.isMesh&&(e=o.geometry.clone().applyMatrix4(o.matrixWorld),t=o.material)}),e.computeBoundingBox();let n=e.boundingBox,s=n.getCenter(new D),r=2/(n.max.x-n.min.x);return e.translate(-s.x,-s.y,-s.z).scale(r,r,r),P(e,t)};function qp(i,e,t){let n=new oo(e,t);n.castShadow=!0,n.shadow.mapSize.setScalar(Pt?2048:4096);let s=n.shadow.camera;return s.left=s.bottom=-8.5,s.right=s.top=8.5,s.near=1,s.far=60,n.shadow.normalBias=.012,n.shadow.bias=-3e-4,n.shadow.radius=3,i.add(n,n.target),n}var nE=(i,e,t)=>{for(let n of cc){let s=n.geometry.attributes.position;if(!(Ls(n.getWorldPosition(t).x-e.position.x,t.z-e.position.z)>16)){for(let r=0;r<s.count;r++){let o=s.getX(r);s.setZ(r,Ns(o*22-i*6)*.022*Zp(1,o*9))}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}};function Xx(i,e){let t=null,n=null,s=1,r=new D,o={env:-1,async load(a){if(a!==o.env){if(n){i.remove(n);let c=new Set;n.traverse(l=>{l.geometry?.dispose();for(let u of[].concat(l.material||[]))c.has(u)||(c.add(u),u.dispose());l.dispose?.(),l.shadow&&l.shadow.map?.dispose()}),i.environment?.dispose(),i.background?.isTexture&&i.background.dispose(),i.background=null}cc.length=0,mx(),n=new it,nn.set(-.62,.56,-.48).normalize(),t=a?await Hx(a,n,i,e):await iE(n,i,e),i.add(n),o.env=a,o.sun=t.sun,e.userData?.lowShadow&&o.sun.shadow.mapSize.setScalar(1024),t.density(s)}},hole:a=>t.holes[a%9],setHole(a){t.setHole(a)},density(a){s=a,t?.density(a)},get exposure(){return t?.exposure||.96},update(a,c){if(t){Wx=a,Na.value=a%1e3;for(let l of t.holes)l.tick(a),l.H.tilt&&l.G.rotation.set(0,Ci[l.H.i][2],-Vh(l.H,a),"YXZ");t.update(a,c),nE(a,c,r)}}};return o}async function iE(i,e,t){let n=Gx(),s=new xs,r=Gx();r.material.uniforms.env.value=1,s.add(r);let o=new Er(t);e.environment=o.fromScene(s,0,.1,1e3).texture,e.environmentIntensity=.88,i.add(n),e.fog=new Kr(11847375,.0052);let a=qp(i,16769716,4.3),{pool:c,fill:l}=Xp(i),[u,h,d,f,m]=await Promise.all(["rock1","rock2","flower_yellow","flower_white","flower_blue"].map(Fh)),_=[uc(u),uc(h)],g=Ht.slice(0,9).map((R,B)=>{let V=Zh(B,_),[H,Y,te]=Ci[B];return V.G.position.set(H,-$t,Y),V.G.rotation.y=te,i.add(V.G),V}),p=[],x=(R,B,V)=>{let H=Sn(R,B,0,V);return[H.x,H.z]};for(let R=0;R<8;R++){let B=jn(R),V=Ht[R].cup,H=1.35,Y=x(R,R===1?4.9:B.box[2]+.75,V[1]),te=x(R,R===1?4.9:B.box[2]*.4,B.box[3]+1),le=x(R+1,0,-2.2),fe=x(R+1,0,-1.1);p.push([Y,te,le,fe])}let S=[-21.5,-12.5];p.push([[S[0]+2.2,S[1]],[-17,-15],x(0,0,-2),x(0,0,-1.1)]);let y=vn(77),E=[],M=(R,B,V)=>{if(Ps(R,B,V))return!1;for(let H of p)for(let Y=0;Y<H.length-1;Y++)for(let te=0;te<=1;te+=.1)if(Ls(H[Y][0]+(H[Y+1][0]-H[Y][0])*te-R,H[Y][1]+(H[Y+1][1]-H[Y][1])*te-B)<1.3)return!1;return Ls(R-S[0],B-S[1])>4.2};for(let R=0;R<4e3&&E.length<34;R++){let B=(y()-.5)*58,V=(y()-.5)*58,H=0;for(let Y of[4,6.5,9])Ps(B-nn.x/nn.y*Y*.75,V-nn.z/nn.y*Y*.75,.3)&&H++;H&&y()<.4+H*.2||!M(B,V,2.1)||E.some(Y=>Ls(Y.x-B,Y.z-V)<4.6)||E.push({x:B,z:V,k:y()<.42?0:y()<.72?1:2,s:.8+y()*.45,a:y()*6.28})}let v=[];for(let R=0;R<9e3&&v.length<(Pt?130:230);R++){let B=y()*6.28,V=32+y()**1.4*44,H=Ns(B)*V,Y=cr(B)*V;v.some(te=>Ls(te.x-H,te.z-Y)<3.2)||v.push({x:H,z:Y,y:Vx(H,Y),k:y()<.36?0:y()<.4?1:2,s:.85+y()*.7,a:y()*6.28})}let b=2048,C=document.createElement("canvas");C.width=C.height=b;let w=C.getContext("2d");w.fillStyle="#000",w.fillRect(0,0,b,b);let N=R=>(R/Ba+.5)*b;w.globalCompositeOperation="lighter",w.lineCap=w.lineJoin="round",w.filter="blur(5px)",w.strokeStyle="#f00",w.lineWidth=1.15/Ba*b;for(let R of p)w.beginPath(),w.moveTo(N(R[0][0]),N(R[0][1])),w.bezierCurveTo(N(R[1][0]),N(R[1][1]),N(R[2][0]),N(R[2][1]),N(R[3][0]),N(R[3][1])),w.stroke();for(let R=0;R<9;R++){let B=x(R,0,-1.1);w.fillStyle="#f00",w.beginPath(),w.arc(N(B[0]),N(B[1]),1.05/Ba*b,0,7),w.fill()}for(let R of E){let B=w.createRadialGradient(N(R.x),N(R.z),0,N(R.x),N(R.z),1.5/Ba*b);B.addColorStop(0,"rgba(0,150,0,1)"),B.addColorStop(1,"rgba(0,0,0,1)"),w.fillStyle=B,w.fillRect(N(R.x)-60,N(R.z)-60,120,120)}w.filter="blur(7px)";for(let R=0;R<9;R++)for(let B of Ht[R].polys)w.strokeStyle="#00b000",w.lineWidth=.34/Ba*b,w.beginPath(),B.forEach((V,H)=>{let Y=x(R,...V);H?w.lineTo(N(Y[0]),N(Y[1])):w.moveTo(N(Y[0]),N(Y[1]))}),w.closePath(),w.stroke();w.filter="none";let z=new $s(C);z.flipY=!1,z.anisotropy=8;let U=w.getImageData(0,0,b,b).data,k=(R,B)=>{let V=Math.floor(N(R)),H=Math.floor(N(B));return V<0||H<0||V>=b||H>=b?0:U[(H*b+V)*4]/255},G=new Xt(260,260,130,130).rotateX(-Gi/2),Z=G.attributes.position;for(let R=0;R<Z.count;R++)Z.setY(R,Vx(Z.getX(R),Z.getZ(R)));G.computeVertexNormals();let q=Pe({map:He("gras",!0,1),normalMap:He("jord_n",!1,1),normalScale:new xe(.7,.7),roughness:1}),ne={value:He("grus")};q.onBeforeCompile=R=>{R.uniforms.mk={value:z},R.uniforms.gr=ne,R.uniforms.jo={value:He("jord")},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vW=position.xz; vMapUv=position.xz*.62; vNormalMapUv=position.xz*.62;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform sampler2D mk,gr,jo; ${ar}`).replace("#include <map_fragment>",`
    vec2 mu=vW/${Ba}.+.5; vec4 mm=(mu.x<0.||mu.y<0.||mu.x>1.||mu.y>1.)?vec4(0.):texture2D(mk,mu); float n1=fb(vW*.16),n2=fb(vW*1.9); vec3 a=texture2D(map,vMapUv).rgb,b=texture2D(map,vMapUv*.23+.3).rgb; vec3 g=mix(a,b,.35)*mix(vec3(1.75,2.5,.95),vec3(2.7,2.75,1.15),smoothstep(.35,.65,n1))*(.75+.5*n2); vec3 di=texture2D(jo,vMapUv*.8).rgb*1.5; g=mix(g,di,smoothstep(.62,.75,n2*.6+n1*.45+mm.g*.32)*.75);
    vec3 gv=texture2D(gr,vW*.75).rgb*vec3(2.5,2.3,2.0)*(.8+.4*n2); float gk=smoothstep(.38,.62,mm.r+(n2-.5)*.5); g=mix(g,gv,gk); g*=1.-.55*mm.g*(1.-.4*gk); diffuseColor.rgb*=g;`)};let J=P(G,q,0,0,0,!1);i.add(J);let he=[Is("oak",35729,"ek","blad_ek",14015664),Is("aspen",18020,"bjork","blad_asp",14871232,{leaves:{count:14,size:3},children:{0:14,1:4},start:{1:.34}}),Is("pine",13977,"tall","blad_gran",12175792,{leaves:{count:22,size:2.1}})],ie=[.165,.15,.19],_e=new Nt;((R,B,V)=>he.forEach((H,Y)=>{let te=R.filter(le=>le.k===Y);if(te.length)for(let[le,fe]of[[H[B].branches,H.bm],[H[B].leaves,H.lm]]){let pe=new Mi(le,fe,te.length);te.forEach((L,ce)=>{if(_e.position.set(L.x,(L.y||0)-.05,L.z),_e.rotation.set(0,L.a,0),_e.scale.setScalar(ie[Y]*L.s),_e.updateMatrix(),pe.setMatrixAt(ce,_e.matrix),fe===H.lm){let ue=.82+L.a%1*.3;pe.setColorAt(ce,new Be(ue*(1+L.s%.1*1.5),ue,ue*.9))}}),pe.castShadow=V,pe.receiveShadow=V,pe.computeBoundingSphere(),i.add(pe)}}))(v,"far",!1),he.forEach((R,B)=>{let V=E.filter(te=>te.k===B);if(!V.length)return;for(let te of V)_e.position.set(te.x,-.05,te.z),_e.rotation.set(0,te.a,0),_e.scale.setScalar(ie[B]*te.s),_e.updateMatrix(),te.m=_e.matrix.clone();let H=V.map(te=>{let le=.85+te.a%1*.28;return{...te,c:new Be(le*(1+te.s%.1*1.5),le,le*.9)}}),Y=Pt?13:19;c(R.near.branches,R.bm,V,0,Y,!0),c(R.near.leaves,R.lm,H,0,Y,!0),c(R.far.branches,R.bm,V,Y,999,!1),c(R.far.leaves,R.lm,H,Y,999,!1)});let ee=Is("bush",45590,"ek","blad_ask",12570766),Re=[];for(let R=0;R<3e3&&Re.length<46;R++){let B=(y()-.5)*62,V=(y()-.5)*62;!M(B,V,1.7)||Re.some(H=>Ls(H.x-B,H.z-V)<2)||Re.push([B,V])}let De=Re.map(R=>(_e.position.set(R[0],-.02,R[1]),_e.rotation.set(0,R[0]*9,0),_e.scale.setScalar(.05+Yp(R[1]*7)%1*.035),_e.updateMatrix(),{x:R[0],z:R[1],m:_e.matrix.clone()}));c(ee.far.branches,ee.bm,De,0,999,!0,1),c(ee.far.leaves,ee.lm,De.map(R=>({...R,c:new Be().setScalar(.85+Yp(R.x)%1*.25)})),0,999,!0,1),[d,f,m].forEach((R,B)=>{let V=[];for(let Y=0;Y<900&&V.length<110;Y++){let te=y()*6.28,le=6+y()*24,fe=Ns(te)*le,pe=cr(te)*le;if(M(fe,pe,.5))for(let L=0;L<11;L++){let ce=fe+(y()+y()-1)*.8,ue=pe+(y()+y()-1)*.8;!Ps(ce,ue,.2)&&k(ce,ue)<.2&&V.push([ce,ue,y()])}}let H=V.map(Y=>(_e.position.set(Y[0],0,Y[1]),_e.rotation.set(0,Y[2]*40,0),_e.scale.setScalar(.11+Y[2]*.06),_e.updateMatrix(),{x:Y[0],z:Y[1],m:_e.matrix.clone()}));H.length&&R.traverse(Y=>{Y.isMesh&&c(Y.geometry.clone().applyMatrix4(Y.matrixWorld),hc(Y.material,".03"),H,0,Pt?14:24,!Pt,.3)})});for(let R=0,B=0;R<16&&B<900;B++){let V=(y()-.5)*50,H=(y()-.5)*50;if(!M(V,H,.7))continue;let Y=_[R%2].clone();Y.scale.setScalar(.12+y()*.3),Y.position.set(V,.04,H),Y.rotation.y=y()*6,i.add(Y),R++}let Ge=Oa(i);Ge.position.set(S[0],0,S[1]),Ge.rotation.y=Gi/2-.25;for(let[R,B,V,H]of[[0,2,2.6,-Gi/2],[2,-2.3,5.6,Gi/2],[4,1.95,4.6,-Gi/2],[6,2.1,3,-Gi/2],[8,3,9,-Gi/2]]){let Y=Wp(),te=Sn(R,B,$t,V);Y.position.copy(te),Y.rotation.y=Ci[R][2]+H,i.add(Y)}let Ae=(()=>{let R=[],B=[],V=[],H=vn(3);for(let te=0;te<6;te++){let le=H()*6.28,fe=(H()-.5)*.07,pe=(H()-.5)*.07,L=.55+H()*.55,ce=.25+H()*.4,ue=.0042,ge=Ns(le),$=cr(le),ye=[[0,0],[.5,.22],[1,1]];for(let ae=0;ae<2;ae++){let[be,I]=ye[ae],[T,X]=ye[ae+1],de=ue*(1-be*.5),me=ae?0:ue*.75,we=(We,F,re,Se)=>[fe+ge*ce*F*.075+$*re*Se,We*L*.075,pe+$*ce*F*.075-ge*re*Se],Ie=we(be,I,de,-1),Q=we(be,I,de,1),se=we(T,X,me,1),Ee=we(T,X,me,-1);for(let We of ae?[Ie,Q,se]:[Ie,Q,se,Ie,se,Ee]){R.push(...We);let F=We[1]/.075;B.push(.22+.85*F,.25+.8*F,.16+.5*F),V.push(ge*.25,1,$*.25)}}}let Y=new ut;return Y.setAttribute("position",new Ye(R,3)),Y.setAttribute("color",new Ye(B,3)),Y.setAttribute("normal",new Ye(V,3)),Y})(),Xe=Pt?9e3:3e4,st=hc(Pe({vertexColors:!0,side:yt,roughness:.85,color:8362554}),".13","position.y");{let R=st.onBeforeCompile;st.onBeforeCompile=(B,V)=>{R(B,V),B.fragmentShader=B.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","").replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;"))}}let ze=new Mi(Ae,st,Xe);ze.receiveShadow=!0,ze.frustumCulled=!1,i.add(ze);let tt=-1,lt=1;function ve(R){if(R===tt)return;tt=R;let B=jn(R),V=B.box,H=vn(R+50),Y=Sn(R,(V[0]+V[2])/2,0,(V[1]+V[3])/2);a.target.position.copy(Y),a.position.copy(Y).addScaledVector(nn,30),l(Y.x,Y.z);let te=0,le=2.6,fe=(ue,ge)=>{for(let $=0;$<6.3;$+=.785)if(B.on(ue+Ns($)*.135,ge+cr($)*.135))return!0;return!1},pe=new Be,ce=(ue=>ue.water)(Ht[R]);for(let ue=0;ue<Xe*2.4&&te<Xe;ue++){let ge=(H()+H()+H())/3,$=V[0]-le+ge*(V[2]-V[0]+2*le),ye=V[1]-le+H()*(V[3]-V[1]+2*le);if(B.on($,ye)||fe($,ye)||ce&&$>ce[0]-.1&&$<ce[2]+.7&&ye>ce[1]-.1&&ye<ce[3]+.15||R===8&&Yp($)<1.3&&ye>5.4&&ye<7)continue;let ae=Sn(R,$,$t,ye);if(k(ae.x,ae.z)>.22+H()*.3||Ps(ae.x,ae.z,.12)-1!==R&&Ps(ae.x,ae.z,.12))continue;_e.position.copy(ae),_e.rotation.set(0,H()*6.28,0);let be=.6+H()*.75;_e.scale.set(be*1.1,be*(.7+H()*.5),be*1.1),_e.updateMatrix(),ze.setMatrixAt(te,_e.matrix);let I=H();ze.setColorAt(te,pe.setRGB(.85+I*.5,.9+I*.25,.8)),te++}ze.userData.n=te,ze.count=te*lt|0,ze.instanceMatrix.needsUpdate=!0,ze.instanceColor.needsUpdate=!0}return{holes:g,sun:a,setHole:ve,trees:E,density(R){lt=R,ze.count=(ze.userData.n||0)*R|0},update(R,B){n.position.copy(B.position)}}}var Nr=["#f4f1e8","#ff6a2b","#ffd23a","#e8407f","#3d8bff","#8a5cf0","#27c2b0","#e2352b"],qx=8,rs=10,sE=["Birger","Gunilla","Kjell","Siv","Roffe","Berit","Lasse"],za=Ht.map(i=>i.par),$p=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10),Jh=class{constructor(e,t){this.code=e,this.empty=t,this.pl=[],this.phase="lobby",this.hole=0,this.env=0,this.host=null,this.deadline=0,this.round=0,this.timers={}}send(e,t){let n=JSON.stringify(e);for(let s of this.pl)s.ws&&s!==t&&s.ws.send(n)}pub(){return{t:"state",code:this.code,phase:this.phase,env:this.env,hole:this.hole,round:this.round,host:this.host,now:Date.now(),deadline:this.deadline,pl:this.pl.map(e=>({id:e.id,name:e.name,color:e.color,bot:e.bot||0,on:!!(e.ws||e.bot),sc:e.sc,s:e.s,done:e.done,holed:e.holed}))}}sync(){this.send(this.pub())}after(e,t,n){clearTimeout(this.timers[e]),n&&(this.timers[e]=setTimeout(n,t),this.timers[e].unref?.())}free(e){return Nr.includes(e)&&!this.pl.some(t=>t.color===e)?e:Nr.find(t=>!this.pl.some(n=>n.color===t))||Nr[0]}make(e){return{id:$p().slice(0,6),token:$p()+$p(),sc:Array(9).fill(null),s:0,done:!1,holed:!1,...e}}join(e,t){let n=t.token&&this.pl.find(s=>s.token===t.token&&!s.bot);if(this.after("empty"),n){if(n.ws&&n.ws!==e){let s=n.ws;n.ws=null,s.room=null,s.close?.()}n.name=t.name}else{if(this.pl.length>=qx){let s=this.pl.findIndex(r=>!r.ws);if(s<0)return null;this.pl.splice(s,1)}n=this.make({name:t.name}),n.color=this.free(t.color),this.pl.push(n),this.phase==="play"&&(n.late=this.hole)}if(n.ws=e,e.room=this,e.player=n,this.pl.some(s=>s.id===this.host&&s.ws)||(this.host=n.id),e.send(JSON.stringify({t:"joined",id:n.id,token:n.token,code:this.code})),n.pos&&e.send(JSON.stringify({t:"back",pos:n.pos})),this.sync(),this.phase==="play")for(let s of this.pl)s!==n&&s.pos&&e.send(JSON.stringify({t:"p",id:s.id,h:s.pos.h,x:s.pos.x,y:s.pos.y||0,z:s.pos.z,r:1}));return n}leave(e,t){e.ws=null,(t||this.phase==="lobby")&&(this.pl=this.pl.filter(s=>s!==e));let n=this.pl.filter(s=>s.ws);if(!n.length){this.after("empty",t?10:18e4,()=>{for(let s in this.timers)clearTimeout(this.timers[s]);this.empty?.(this)});return}this.host===e.id&&(this.host=n[0].id),this.check(),this.sync()}begin(e){if(e===0)for(let t of this.pl)t.sc=Array(9).fill(null);this.phase="play",this.hole=e,this.round++,this.deadline=0,this.after("dl"),this.after("nx");for(let t of this.pl)t.s=0,t.done=t.holed=!1,t.pos=null;this.sync()}finish(e,t){e.done||(e.done=!0,e.holed=t,e.sc[this.hole]=e.s=Math.min(rs,Math.max(1,e.s)))}check(){if(this.phase!=="play")return;let e=this.pl.filter(t=>t.ws||t.bot);if(e.length){if(e.every(t=>t.done))return this.result();!this.deadline&&e.length>1&&e.filter(t=>!t.bot).some(t=>t.done)&&e.some(t=>!t.done)&&(this.deadline=Date.now()+9e4,this.after("dl",9e4,()=>{for(let t of this.pl)!t.done&&(t.ws||t.bot)&&(t.s=rs,this.finish(t,!1));this.result()}))}}result(){for(let e of this.pl)e.done||(e.s=rs,this.finish(e,!1));this.after("dl"),this.phase=this.hole===8?"end":"result",this.deadline=this.phase==="result"?Date.now()+9e3:0,this.phase==="result"&&this.after("nx",9e3,()=>this.begin(this.hole+1)),this.sync()}handle(e,t){let n=e.id===this.host,s=t.as&&n&&this.pl.find(o=>o.id===t.as&&o.bot)||e,r=o=>typeof o=="number"&&isFinite(o)&&Math.abs(o)<60;switch(t.t){case"leave":return this.leave(e,!0);case"start":n&&(this.phase==="lobby"||this.phase==="end")&&this.begin(0);return;case"env":n&&(this.phase==="lobby"||this.phase==="end")&&Number.isInteger(t.e)&&t.e>=0&&t.e<Ia.length&&(this.env=t.e,this.phase==="end"&&(this.phase="lobby"),this.sync());return;case"lobby":n&&this.phase==="end"&&(this.phase="lobby",this.pl=this.pl.filter(o=>o.ws||o.bot),this.sync());return;case"next":n&&this.phase==="result"&&this.begin(this.hole+1);return;case"bot":if(n&&this.phase==="lobby"&&this.pl.length<qx){let o=this.pl.map(c=>c.name),a=this.make({name:sE.find(c=>!o.includes(c))||"Bot",bot:[1,2,3].includes(t.lv)?t.lv:2});a.color=this.free(Nr[1+Math.floor(Math.random()*7)]),this.pl.push(a),this.sync()}return;case"unbot":n&&this.phase==="lobby"&&(this.pl=this.pl.filter(o=>!(o.bot&&o.id===t.id)),this.sync());return;case"color":this.phase==="lobby"&&Nr.includes(t.c)&&!this.pl.some(o=>o!==e&&o.color===t.c)&&(e.color=t.c,this.sync());return;case"p":return this.phase!=="play"||t.h!==this.hole||![t.x,t.y,t.z].every(r)?void 0:(t.r&&(s.pos={h:t.h,x:t.x,y:t.y,z:t.z}),this.send({t:"p",id:s.id,h:t.h,x:t.x,y:t.y,z:t.z,r:t.r?1:0},e));case"bump":{let o=this.pl.find(l=>l.id===t.to),a=[t.vx,t.vy,t.vz];if(this.phase!=="play"||t.h!==this.hole||!o||o===s||!o.s||o.done||s.done||![t.x,t.z,...a].every(r)||Math.hypot(...a)>14)return;(o.bot?this.pl.find(l=>l.id===this.host)?.ws:o.ws)?.send(JSON.stringify({t:"bump",id:o.id,by:s.id,h:t.h,x:t.x,z:t.z,vx:t.vx,vy:t.vy,vz:t.vz}));return}case"hit":if(this.phase!=="play"||t.h!==this.hole||s.done)return;s.s=Math.min(rs,s.s+1),this.send({t:"s",id:s.id,s:s.s});return;case"pen":if(this.phase!=="play"||t.h!==this.hole||s.done)return;s.s=Math.min(rs,s.s+1),this.send({t:"s",id:s.id,s:s.s,w:t.w==="water"?"water":"out"}),s.s>=rs&&(this.finish(s,!1),this.check(),this.sync());return;case"rest":this.phase==="play"&&t.h===this.hole&&!s.done&&s.s>=rs&&(this.finish(s,!1),this.check(),this.sync());return;case"hole":if(this.phase!=="play"||t.h!==this.hole||s.done)return;this.finish(s,!0),this.check(),this.sync();return;case"chat":{let o=String(t.s||"").replace(/\s+/g," ").trim().slice(0,160);o&&this.send({t:"chat",id:e.id,name:e.name,color:e.color,s:o});return}}}},gi=(i,e=0)=>i.sc.reduce((t,n,s)=>n==null?t:[t[0]+n,t[1]+n-za[e*9+s],t[2]+1],[0,0,0]);var Ln,To,jh=!0,Kp,Yx=i=>{jh=i,To&&(To.gain.value=i?.7:0)};function dc(){if(Ln){Ln.state==="suspended"&&Ln.resume();return}try{Ln=new(window.AudioContext||window.webkitAudioContext)}catch{return}To=Ln.createGain(),To.gain.value=jh?.7:0,To.connect(Ln.destination),Kp=Ln.createBuffer(1,Ln.sampleRate,Ln.sampleRate);let i=Kp.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;Zx()}var Pn=(i,e,t,n,s="sine",r=0)=>{let o=Ln.currentTime+r,a=Ln.createOscillator(),c=Ln.createGain();a.type=s,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.002),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(To),a.start(o),a.stop(o+t+.02)},Ds=(i,e,t,n,s=0,r=i)=>{let o=Ln.currentTime+s,a=Ln.createBufferSource(),c=Ln.createBiquadFilter(),l=Ln.createGain();a.buffer=Kp,c.type="bandpass",c.Q.value=e,c.frequency.setValueAtTime(i,o),c.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(l).connect(To),a.start(o,Math.random()*.4,t+.02)},ka=0;function os(i,e=1){if(!Ln||!jh)return;let t=Ln.currentTime;if(e=Math.min(1,e),i==="vagg"){if(t-ka<.04)return;ka=t;let n=.06+e*.25;Pn(420,260,.07,n,"triangle"),Ds(1400,1.2,.035,n*.8)}else if(i==="slag"){let n=.15+e*.35;Pn(1150,700,.05,n,"triangle"),Ds(2600,1,.025,n)}else if(i==="krock"){let n=.12+e*.4;Pn(2100,1500,.045,n,"triangle"),Pn(3300,2600,.03,n*.6,"sine"),Ds(3800,1.4,.02,n*.7)}else if(i==="kopp")Pn(900,620,.06,.15,"triangle");else if(i==="hal")Pn(520,300,.1,.3,"triangle"),Pn(610,330,.09,.24,"triangle",.09),Pn(560,300,.08,.16,"triangle",.17);else if(i==="duns")Ds(300,.8,.08,.3*e);else if(i==="water"){Ds(700,.7,.5,.5,0,2400),Ds(1500,.8,.5,.2,.1,500);for(let n=0;n<5;n++)Pn(500+Math.random()*500,1100+Math.random()*500,.07,.08,"sine",.2+n*.08)}else if(i==="out")Ds(500,.6,.2,.25);else if(i==="kanon")Ds(140,.6,.55,.9,0,60),Pn(120,38,.4,.5,"sine"),Ds(900,.5,.18,.3);else if(i==="hopp")Pn(180,620,.22,.22,"sine"),Pn(90,310,.2,.15,"triangle");else if(i==="port")Pn(1200,200,.3,.13,"sine"),Pn(300,1500,.32,.1,"sine",.05);else if(i==="studs"){if(t-ka<.05)return;ka=t,Pn(330,520,.11,.22,"square")}else if(i==="fart"){if(t-ka<.2)return;ka=t,Pn(260,780,.25,.09,"sawtooth")}else i==="rals"?Ds(900,2,.5,.12,0,1800):i==="jubel"?[523,659,784,1047].forEach((n,s)=>{Pn(n,n,.35,.12,"triangle",s*.09)}):i==="klick"&&Pn(700,500,.03,.06,"triangle")}function Zx(){if(jh&&Ln.state==="running"&&!document.hidden){let i=2600+Math.random()*1800,e=2+Math.floor(Math.random()*5);for(let t=0;t<e;t++)Pn(i*(1+Math.random()*.2),i*(.8+Math.random()*.5),.08+Math.random()*.06,.012,"sine",t*.13)}setTimeout(Zx,1800+Math.random()*5200)}var Te=i=>document.querySelector(i),{sin:hi,cos:ls,PI:Us,min:Li,max:Ur,hypot:us,atan2:i1,abs:id,random:Pi}=Math,xi=(i,e,t)=>Li(t,Ur(e,i)),Po=i=>String(i).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Fs=new URLSearchParams(location.search),On={get(i){try{return localStorage.getItem("mg_"+i)}catch{return null}},set(i,e){try{localStorage.setItem("mg_"+i,e)}catch{}}},qi=new Eh({canvas:Te("#duk"),antialias:!0,powerPreference:"high-performance"});qi.shadowMap.enabled=!0;qi.shadowMap.type=ao;qi.toneMapping=kl;qi.toneMappingExposure=.96;var zs=new xs,kn=new Tn(50,1,.04,950),Ha=Fs.has("q")?+Fs.get("q"):Pt?1:0,Hn,cm=[[2,1],[1.5,.7],[1.1,.4],[.8,.15]],um=()=>{let i=innerWidth,e=innerHeight;qi.setPixelRatio(Li(devicePixelRatio||1,cm[Ha][0])),qi.setSize(i,e,!1),kn.aspect=i/e,kn.fov=i<e?64:50,kn.updateProjectionMatrix()};addEventListener("resize",um);var Ne=null,Ft=null,ii=null,_c="menu",Co=-1,on=new Map,Wi=0,as=.42,Bs=2.4,cs=null,aR=new D,Xi=0,Ut=null,Va=!1,Ao=0,$x=0,ad=Date.now()-performance.now(),Io=null,jp=0,Qp=!1,hr=0,Fr={},Br=()=>(ad+performance.now())/1e3%86400,Or=()=>Ne?.pl.find(i=>i.id===Ft),em=()=>ii?.local,mn=()=>Ne.env*9+Ne.hole,ks=()=>jn(mn()),bn=i=>ii?.send(i),rE=en(1024,512,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t);for(let n=1;n<16;n++){let s=Math.round(30*hi(n/16*Us));for(let r=0;r<s;r++){let o=(r+n%2/2)/s*e,a=n/16*t,c=11/hi(n/16*Us),l=i.createRadialGradient(0,0,0,0,0,11);l.addColorStop(0,"#444"),l.addColorStop(.8,"#bbb"),l.addColorStop(1,"#fff"),i.save(),i.translate(o,a),i.scale(c/11,1),i.fillStyle=l,i.beginPath(),i.arc(0,0,11,0,7),i.fill(),i.restore()}}},!1),oE=new It(ft,40,28);function aE(i){let e=new qt({map:en(256,128,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.fillStyle="rgba(30,30,30,.75)",t.fillRect(0,s/2-3,n,6)}),roughness:.32,clearcoat:.7,clearcoatRoughness:.2,bumpMap:rE,bumpScale:.35});return P(oE,e)}function lE(i){let e=on.get(i.id);return e&&e.color!==i.color&&(zs.remove(e.m),e.el.remove(),on.delete(i.id),e=null),e||(e={id:i.id,color:i.color,m:aE(i.color),el:document.createElement("div"),net:[],prev:new D,hits:0,pd:new Map,at:{x:0,y:0,z:0,vx:0,vy:0,vz:0}},e.el.className="namn",Te("#namn").append(e.el),zs.add(e.m),on.set(i.id,e)),e.el.textContent=i.name,e}var pc=(i,e,t,n)=>{i.at.x=e,i.at.y=t,i.at.z=n,Sn(mn(),e,t,n,Os);let s=Os.distanceTo(i.prev);if(s>1e-5&&s<.5){Qh.set(Os.z-i.prev.z,0,i.prev.x-Os.x);let r=Qh.length();r>1e-6&&(Qh.divideScalar(r),i.m.quaternion.premultiply(cE.setFromAxisAngle(Qh,s/ft)))}i.prev.copy(Os),i.m.position.copy(Os)},Os=new D,Qh=new D,cE=new Ct,zn=new D,Bn=new it,Nn,Kx;function uE(){let i=new _n;i.moveTo(-.055,0),i.lineTo(.055,0),i.quadraticCurveTo(.065,0,.065,.012),i.lineTo(.06,.032),i.lineTo(-.06,.032),i.lineTo(-.065,.012),i.quadraticCurveTo(-.065,0,-.055,0);let e=new Yn(i,{depth:.022,bevelSize:.003,bevelThickness:.003,bevelSegments:3});Bn.add(P(e,O.steel,0,.004,-.028));let t=new it;t.add(P(new Wt(.0055,.0048,.7,14),O.steel,0,.37,0),P(new Wt(.013,.0105,.25,18),Pe({color:1513498,roughness:.9}),0,.8,0)),t.position.set(-.035,.02,-.015),t.rotation.z=.3,t.rotation.x=-.06,Bn.add(t),Bn.visible=!1,zs.add(Bn),Kx=new Fn({transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}),Nn=new Mi(new li(.013,20).rotateX(-Us/2),Kx,16),Nn.frustumCulled=!1,Nn.visible=!1,Nn.renderOrder=3,zs.add(Nn)}var ed=new Nt,hE=new Be,hm=i=>.35+(Ax-.35)*i**1.45;function dE(i,e,t){Nn.visible=t>.02;let n=ks(),s=.25+1.7*t;for(let r=0;r<16;r++){let o=.07+s*r/16,a=i.x+hi(e)*o,c=i.z+ls(e)*o;Sn(mn(),a,(n.on(a,c)?n.h(a,c):i.y-ft)+.009,c,ed.position),ed.scale.setScalar(1.15-r*.045),ed.updateMatrix(),Nn.setMatrixAt(r,ed.matrix),Nn.setColorAt(r,hE.setHSL(.3-.3*t,.95,.62))}Nn.instanceMatrix.needsUpdate=Nn.instanceColor.needsUpdate=!0}function tm(i,e,t){Sn(mn(),i.x-hi(e)*(ft+.012+t),ks().h(i.x,i.z)+.002+Ur(0,t)**2*.35,i.z-ls(e)*(ft+.012+t),Bn.position),Bn.rotation.y=e+Ci[mn()][2],Bn.visible=!0}var sd=()=>{let i=Or(),e=on.get(Ft);return _c==="spel"&&Ne?.phase==="play"&&i&&!i.done&&e?.b?.rest&&!e.b.done&&!Ao&&Xi<=0&&i.s<rs};function s1(i,e,t,n){let s=hm(t);if(i.b.done=null,Up(i.b,e,s),i.pd.clear(),i.knock=null,i.simT=Br(),i.hits++,i.last=i.last||[0,0],bn({t:"hit",h:Ne.hole,...n?{as:i.id}:{}}),n)i.m.position.distanceTo(kn.position)<9&&os("slag",t*.4);else{os("slag",t);let r=Or();r.s++,ud()}}function Jx(){let i=on.get(Ft),e=Ut.a,t=Ut.p;if(Ut=null,Nn.visible=!1,t<.03){Bn.visible=!1,u1();return}Ao=performance.now();let n=Ne.hole,s=Co,r=.06+t*.2,o=()=>{let a=(performance.now()-Ao)/110;if(Ne?.hole!==n||s!==Co||Ne.phase!=="play"){Ao=0,Bn.visible=!1;return}if(!i.b.rest||i.b.done){Ao=0,Bn.visible=!1;return}if(a<1)tm(i.b,e,r*(1-a*a)),requestAnimationFrame(o);else{let c={...i.b};s1(i,e,t),Te("#tips").hidden=!0,On.set("kan",1);let l=performance.now(),u=()=>{let h=(performance.now()-l)/420;h<1&&Co===s?(tm(c,e,-.13*hi(h*Us*.6)),requestAnimationFrame(u)):(Bn.visible=!1,Ao=0)};u()}};o()}var fE=i=>(e,t)=>{let n=i.m.position.distanceTo(kn.position),s=i.id===Ft?1:xi(1.4-n/5,0,.6);s>.05&&os(e,t*s*(e==="vagg"?.35:1))},r1=i=>i.id===Ft||i.bot&&Ne.host===Ft;function o1(i,e,t){let n=i.b;n.rest&&(n.rest=!1,n.t=n.mt=n.still=0,i.knock=e,i.simT=t),n.g=n.vy<.3,i.pd.clear(),i.th=null,i.wait=0,i.id===Ft&&Ut&&(Ut=null,hr=0,Nn.visible=Bn.visible=!1)}function pE(i){let e=i.b;if(!(e.rail||e.rest))for(let t of Ne.pl){let n=on.get(t.id);if(!n||n===i||t.done||!(t.on||t.bot)||!(t.s>0||n.hits)){n&&i.pd.delete(t.id);continue}let s=r1(t),r=s||n.pred?n.b:n.at;if(!r||r.done||r.rail||n.back){i.pd.delete(t.id);continue}let o=us(r.x-e.x,r.y-e.y,r.z-e.z),a=i.pd.get(t.id);if(i.pd.set(t.id,o),!(a>=ft*2&&o<ft*2)||!s&&!n.pred&&us(r.vx,r.vz)>.15&&i.id>t.id)continue;let c=Rx(e,r);if(!c)continue;i.pd.set(t.id,ft*2.002),s||(bn({t:"bump",h:Ne.hole,to:t.id,x:r.x,z:r.z,vx:c.x,vy:c.y,vz:c.z,...i.id===Ft?{}:{as:i.id}}),n.pred||(n.b={...vo(r.x,r.z,ks()),y:r.y,vx:r.vx,vy:r.vy,vz:r.vz},n.pred={x:r.x,y:r.y,z:r.z,t:0},n.net=[]),n.pred.t=0),n.b.vx+=c.x,n.b.vy+=c.y,n.b.vz+=c.z,n.id===Ft&&n.b.rest&&Xa("Krock!",`${Ne.pl.find(u=>u.id===i.id).name} sk\xF6t p\xE5 din boll`),o1(n,i.id,i.simT);let l=i.m.position.distanceTo(kn.position);l<9&&os("krock",Li(1,c.v/3)*(l<4?1:.5))}}function mE(i,e,t){let n=i.b,s=Br(),r=ks();for((s-i.simT>.3||s<i.simT-1)&&(i.simT=s-.3);i.simT<s&&!n.rest;)Gh(r,n,i.simT),i.simT+=cn;n.rest&&!i.pred.t&&(i.pred.t=t);let o=i.net.at(-1);if(o?.r||e.done||i.pred.t&&t-i.pred.t>1500){let a=o||i.pred;return i.net=[{t:t-130,x:n.x,y:n.y,z:n.z},{t:t+110,x:a.x,y:a.y,z:a.z}],i.pred=null,!1}return pc(i,n.x,n.y,n.z),!0}function nm(i,e){let t=i.b;if(t.rest)return;let n=Br();(n-i.simT>.3||n<i.simT-1)&&(i.simT=n-.3);let s=fE(i),r=ks();for(;i.simT<n&&!t.rest;)Gh(r,t,i.simT,s),i.simT+=cn,pE(i);let o=e?{as:i.id}:{},a=Ne.hole;if(t.rest)if(t.done==="hole")bn({t:"p",h:a,x:t.x,y:t.y,z:t.z,...o}),bn({t:"hole",h:a,...o}),e||xE(i.knock),i.knock=null;else if(t.done&&i.knock){let c=t.done;c==="water"&&im(i.m.position),e||Xa(c==="water"?"Knuffad i vattnet!":"Bortknuffad!","Inget extra slag. Du f\xE5r tillbaka din plats."),i.knock=null,i.back=performance.now()+900}else if(t.done){let c=t.done;c==="water"&&im(i.m.position),bn({t:"pen",h:a,w:c,...o}),e||(Xa(c==="water"?"Plask!":"Utanf\xF6r banan","Ett extra slag. Du sl\xE5r om fr\xE5n samma plats."),Or().s=Li(rs,Or().s+1),ud()),i.back=performance.now()+(c==="water"?900:700)}else t.done=null,i.knock=null,i.last=[t.x,t.z],bn({t:"p",h:a,x:t.x,y:t.y,z:t.z,r:1,...o}),bn({t:"rest",h:a,...o}),e||a1();else(n-(i.sent||0)>.066||n<i.sent)&&(i.sent=n,bn({t:"p",h:a,x:+t.x.toFixed(3),y:+t.y.toFixed(3),z:+t.z.toFixed(3),...o}))}function gE(i,e){i.back&&performance.now()>i.back&&(i.back=0,i.b=vo(...i.last||[0,0],ks()),i.b.s0=1,bn({t:"p",h:Ne.hole,x:i.b.x,y:i.b.y,z:i.b.z,r:1,...e?{as:i.id}:{}}),e||a1())}var dm=i=>Op(ks(),i.x,i.z),a1=()=>{cs=dm(on.get(Ft).b)},rd=[];function im(i){let e=new ut,t=60,n=new Float32Array(t*3),s=[];for(let o=0;o<t;o++){n.set([i.x,i.y,i.z],o*3);let a=Pi()*6.28,c=Pi()*.7;s.push([hi(a)*c,1+Pi()*1.4,ls(a)*c])}e.setAttribute("position",new wt(n,3));let r=new es(e,new Bi({color:14282482,size:.022,transparent:!0,opacity:.9}));r.frustumCulled=!1,zs.add(r),rd.push({m:r,v:s,t:0})}function xE(i){let e=i&&Ne.pl.find(s=>s.id===i)?.name;if(e){Xa("Inknuffad i h\xE5l!",`Tacka ${e} f\xF6r hj\xE4lpen`),setTimeout(()=>os("jubel"),260);return}let t=Or().s,n=t-za[mn()];Xa(t===1?"H\xE5l-i-ett!":n<=-2?"Eagle!":n===-1?"Birdie!":n===0?"Par":n===1?"Bogey":`${t} slag`,t===1?"Rakt i koppen p\xE5 f\xF6rsta slaget":`${t} slag p\xE5 par ${za[mn()]}`),(n<0||t===1)&&setTimeout(()=>os("jubel"),260)}var _E={1:[14,.085,.16],2:[70,.022,.05],3:[150,.008,.022]};function vE(i,e){if(i.done||e.back||!e.b.rest||e.b.done||i.s>=rs)return;let t=performance.now();e.wait||=t+900+Pi()*2600+(e.hits?0:Xi*1e3);let[n,s,r]=_E[i.bot],o=ks(),a=Ht[mn()];if(e.th||(e.th={k:0,best:null}),e.th.k<n){let l=performance.now();for(;e.th.k<n&&performance.now()-l<3;){let u=Pi()<.55?dm(e.b):i1(a.cup[0]-e.b.x,a.cup[1]-e.b.z),h=u+(Pi()+Pi()-1)*(e.th.k<n*.6?.5:2.2),d=Pi()**1.1,f=Fp(o,e.b,h,hm(d),Br()+1),m=f.done==="hole"?-3:f.done?40:Ix(o,f.x,f.z);(!e.th.best||m<e.th.best.v)&&(e.th.best={v:m,a:h,pw:d}),e.th.k++}return}if(t<e.wait)return;let c=e.th.best;e.th=null,e.wait=0,s1(e,c.a+(Pi()+Pi()-1)*s*2,xi(c.pw*(1+(Pi()+Pi()-1)*r*2),.05,1),!0)}var xc=!1,ld=[];async function yE(i){xc=!0;let e=Te("#laddar");e.querySelector("b").textContent=Ia[i],e.querySelector("img").src=`assets/miljo${i}.webp`,e.hidden=!1,await new Promise(t=>setTimeout(t,90));try{await Hn.load(i),qi.toneMappingExposure=Hn.exposure,await l1(5e3)}catch(t){console.error(t)}for(gc=!0,od=mc=0,xc=!1,e.hidden=!0;ld.length&&!xc;)fm(ld.shift())}var sm=0,l1=i=>new Promise(e=>{let t=performance.now(),n=()=>!sm||performance.now()-t>i?e():setTimeout(n,60);n()});function fm(i){if(xc){ld.push(i);return}if(i.t==="state"&&i.phase!=="lobby"&&i.env!==Hn.env){ld.unshift(i),yE(i.env);return}if(i.t==="joined"){if(Ft=i.id,Io=i.code,jp=0,om&&(om=!1,bn({t:"env",e:ur})),!em()){On.set("tok_"+Io,i.token);try{history.replaceState(null,"","?rum="+Io)}catch{}}}else if(i.t==="state"){if(!em()){let t=i.now-performance.now();(id(t-ad)>250||!jx)&&(ad=t),jx=!0}let e=Ne;Ne=i;for(let[t,n]of on)i.pl.some(s=>s.id===t)||(zs.remove(n.m),n.el.remove(),on.delete(t));i.pl.forEach(lE),i.phase==="lobby"?(Co=-1,Wa("lobby")):(i.round!==Co&&SE(e),Wa("spel"),Te("#kort").hidden=!(i.phase==="result"||i.phase==="end")&&!Ro,i.phase==="result"&&e?.phase==="play"&&(setTimeout(()=>{Ne?.phase==="result"&&(Te("#kort").hidden=!1)},1100),Te("#kort").hidden=!0),i.phase==="play"&&e?.phase!=="play"&&(Ro=!1,Te("#kort").hidden=!0)),ME()}else if(i.t==="back")Dr=i.pos;else if(i.t==="bump"){let e=Ne?.pl.find(s=>s.id===i.id),t=on.get(i.id),n=t?.b;if(e&&n&&r1(e)&&Ne.phase==="play"&&i.h===Ne.hole&&!e.done&&!n.done&&!n.rail&&!t.back&&us(n.x-i.x,n.z-i.z)<.7){let s=n.rest;n.vx+=i.vx,n.vy+=i.vy,n.vz+=i.vz,o1(t,i.by,Br()),os("krock",Li(1,us(i.vx,i.vz)/3)),i.id===Ft&&s&&Xa("Krock!",`${Ne.pl.find(r=>r.id===i.by)?.name||"N\xE5gon"} sk\xF6t p\xE5 din boll`)}}else if(i.t==="p"){let e=on.get(i.id);if(e&&i.h===Ne?.hole){if(e.b&&Ne.pl.find(t=>t.id===i.id)?.bot&&Ne.host===Ft)return;e.net.push({t:performance.now(),x:i.x,y:i.y,z:i.z,r:i.r}),e.net.length>30&&e.net.shift(),i.r&&(e.rest=i),e.seen=!0}}else if(i.t==="s"){let e=Ne?.pl.find(t=>t.id===i.id);if(e){if(i.id===Ft&&e.s===i.s)return;if(e.s=i.s,ud(),i.w==="water"&&i.id!==Ft){let t=on.get(i.id);t&&im(t.m.position)}}}else if(i.t==="chat")bE(i);else if(i.t==="error"){if(i.code==="noroom"){try{history.replaceState(null,"",location.pathname)}catch{}ii=null,document.body.classList.remove("bjuden"),Te("#inbjuden").hidden=!0}Wa("menu"),Te("#fel").textContent=i.msg,Te("#fel").hidden=!1}}var jx=!1,Dr=null,Ro=!1;function SE(){Co=Ne.round,Hn.setHole(mn());let i=ks();for(let t of on.values())t.net=[],t.rest=null,t.seen=!1,t.hits=0,t.pred=null,t.knock=null,t.pd.clear(),t.last=[0,0],t.back=0,t.th=null,t.wait=0,t.simT=Br(),t.b=vo(0,0,i),t.m.scale.setScalar(1);let e=Or();if(Dr&&Dr.h===Ne.hole&&e.s){let t=on.get(Ft);t.last=[Dr.x,Dr.z],t.b=vo(Dr.x,Dr.z,i)}Dr=null,Wi=dm(on.get(Ft).b),cs=null,as=.42,Bs=innerWidth<innerHeight?2.9:2.3,Xi=e.done?0:2.9,Va=!1,Ut=null,Ao=0,Bn.visible=Nn.visible=!1,Te("#banner b").textContent=`${Ia[Ne.env]}, bana ${Ne.hole+1}`,Te("#banner span").textContent=Ht[mn()].name,Te("#banner").classList.remove("visa"),Te("#banner").offsetWidth,Te("#banner").classList.add("visa"),u1()}function rm(i){Qp=!1;let e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+location.pathname.replace(/[^/]*$/,"")+"ws");ii={send:s=>e.readyState===1&&e.send(JSON.stringify(s)),close:()=>e.close()};let t=ii;Te("#vantar").hidden=!1,e.onopen=()=>{Te("#vantar").hidden=!0,ii.send(i)},e.onmessage=s=>ii===t&&fm(JSON.parse(s.data));let n=setInterval(()=>t.send({t:"ping"}),2e4);e.onclose=()=>{clearInterval(n),Te("#vantar").hidden=!0,!(Qp||ii!==t)&&(Io&&jp++<12?(Te("#vantar").hidden=!1,Te("#vantar").textContent="Kopplar upp igen\u2026",setTimeout(()=>ii===t&&rm({t:"join",code:Io,name:Ga().name,color:Ga().color,token:On.get("tok_"+Io)}),Li(5e3,600*jp))):(Wa("menu"),Te("#fel").textContent="Det gick inte att n\xE5 servern. V\xE4nta en halv minut och f\xF6rs\xF6k igen, den kan beh\xF6va vakna.",Te("#fel").hidden=!1))}}function Qx(i,e){let t=new Jh("SOLO",null);t.env=ur,ii={local:!0,send:r=>t.handle(s.player,JSON.parse(JSON.stringify(r))),close:()=>{for(let r in t.timers)clearTimeout(t.timers[r]);s.room=null,t.pl=[]}};let n=ii,s={send:r=>setTimeout(()=>ii===n&&fm(JSON.parse(r)),0)};t.join(s,Ga());for(let r=0;r<i;r++)ii.send({t:"bot",lv:e});ii.send({t:"start"})}var Ga=()=>({name:(Te("#mittnamn").value.trim()||"Spelare").slice(0,14),color:c1||On.get("farg")||Nr[1]}),c1;function td(){Qp=!0,bn({t:"leave"}),ii?.close(),ii=null,Ne=null,Ft=null,Io=null,Co=-1;for(let i of on.values())zs.remove(i.m),i.el.remove();on.clear(),Bn.visible=!1,Nn&&(Nn.visible=!1);try{history.replaceState(null,"",location.pathname)}catch{}document.body.classList.remove("bjuden"),Te("#inbjuden").hidden=!0,Wa("menu")}var Wa=i=>{_c=i,document.body.dataset.v=i;for(let e of document.querySelectorAll("[data-in]"))e.hidden=e.dataset.in!==i;i!=="spel"&&(Te("#kort").hidden=!0,Ro=!1)},om=!1,e1,Xa=(i,e)=>{let t=Te("#sag");t.querySelector("b").textContent=i,t.querySelector("span").textContent=e||"",t.classList.remove("visa"),t.offsetWidth,t.classList.add("visa"),clearTimeout(e1),e1=setTimeout(()=>t.classList.remove("visa"),2300)},u1=()=>{Te("#tips").hidden=!!On.get("kan")},h1=i=>i>0?"+"+i:i===0?"\xB10":"\u2212"+-i,cd=i=>`<i class="boll" style="--c:${i}"></i>`;function ud(){if(!Ne||_c!=="spel")return;let i=Or();Te("#bana").innerHTML=`<b>${Ne.hole+1}</b><span>${Po(Ht[mn()].name)}<small>Par ${za[mn()]}</small></span>`,Te("#slag").innerHTML=i?`<b>${i.s}</b><small>slag</small>`:"",Te("#spelare").innerHTML=Ne.pl.length<2?"":[...Ne.pl].sort((e,t)=>gi(e,Ne.env)[1]-gi(t,Ne.env)[1]).map(e=>`<li class="${e.on?"":"borta"}">${cd(e.color)}<span>${Po(e.name)}</span><em>${e.done?(e.holed?"i h\xE5l, ":"")+e.s:e.s||"\u2013"}</em><strong>${gi(e,Ne.env)[2]?h1(gi(e,Ne.env)[1]):""}</strong></li>`).join("")}function ME(){ud();let i=Ne.host===Ft;Ne.phase==="lobby"&&(Te("#kod").textContent=Ne.code,Te("#lista").innerHTML=Ne.pl.map(e=>`<li>${cd(e.color)}<span>${Po(e.name)}${e.id===Ne.host?" <small>startar rundan</small>":e.bot?` <small>dator, ${["","l\xE4tt","normal","sv\xE5r"][e.bot]}</small>`:""}</span>${i&&e.bot?`<button data-un="${e.id}" aria-label="Ta bort ${Po(e.name)}">Ta bort</button>`:""}</li>`).join(""),Te("#vardrad").hidden=Te("#kor").hidden=!i,Te("#vantastart").hidden=i,Te("#plusbot").disabled=Ne.pl.length>=8,am("#miljo2",Ne.env,!i)),(Ne.phase==="play"||Ne.phase==="result"||Ne.phase==="end")&&d1()}var fc=()=>za.slice(Ne.env*9,Ne.env*9+9);function d1(){let i=[...Ne.pl].filter(s=>s.on||gi(s,Ne.env)[2]).sort((s,r)=>gi(s,Ne.env)[1]-gi(r,Ne.env)[1]||gi(s,Ne.env)[0]-gi(r,Ne.env)[0]),e=Ne.host===Ft,t=Ne.phase==="end",n=i.filter(s=>gi(s,Ne.env)[1]===gi(i[0],Ne.env)[1]);Te("#korttitel").textContent=t?i.length<2?`Rundan klar p\xE5 ${gi(i[0],Ne.env)[0]} slag`:n.length>1?`Delad seger: ${n.map(s=>s.name).join(" och ")}`:n[0].id===Ft?"Du vann!":`${n[0].name} vann!`:Ne.phase==="result"?`Bana ${Ne.hole+1} klar`:"Po\xE4ngkort",Te("#tabell").innerHTML=`<thead><tr><th>Bana</th>${fc().map((s,r)=>`<th class="${r===Ne.hole?"nu":""}">${r+1}</th>`).join("")}<th>Slag</th><th>+/\u2212</th></tr><tr class="par"><th>Par</th>${fc().map(s=>`<td>${s}</td>`).join("")}<td>${fc().reduce((s,r)=>s+r)}</td><td></td></tr></thead><tbody>${i.map(s=>{let r=gi(s,Ne.env);return`<tr class="${s.id===Ft?"jag":""}"><th>${cd(s.color)}${Po(s.name)}</th>${s.sc.map((o,a)=>`<td class="${o==null?"":o===1?"ett":o<fc()[a]?"under":o>fc()[a]?"over":""}"><span>${o??""}</span></td>`).join("")}<td><b>${r[0]||""}</b></td><td><b>${r[2]?h1(r[1]):""}</b></td></tr>`}).join("")}</tbody>`,Te("#nasta").hidden=!(Ne.phase==="result"&&e),Te("#igen").hidden=Te("#byt").hidden=!(t&&e),Te("#lamna").hidden=!t,Te("#stang").hidden=Ne.phase!=="play",Te("#korttext").textContent=t&&!e?"Den som startade rundan kan k\xF6ra en ny.":""}function bE(i){let e=document.createElement("p");for(e.innerHTML=`${cd(i.color)}<b>${Po(i.name)}</b> ${Po(i.s)}`,Te("#prat").append(e);Te("#prat").children.length>5;)Te("#prat").firstChild.remove();setTimeout(()=>e.classList.add("gammal"),9e3)}var ur=xi(+(On.get("env")||0)||0,0,4),am=(i,e,t)=>{let n=Te(i);n.children.length||(n.innerHTML=Ia.map((s,r)=>`<button type="button" data-e="${r}"><img src="assets/miljo${r}.webp" alt="" width="240" height="160"><span>${s}</span></button>`).join(""));for(let s of n.children){let r=+s.dataset.e===e;r&&s.getAttribute("aria-pressed")!=="true"&&n.scrollTo({left:s.offsetLeft-n.offsetLeft-60,behavior:"smooth"}),s.setAttribute("aria-pressed",r),s.disabled=!!t}},Mn=(i,e)=>Te(i).addEventListener("click",t=>{dc(),os("klick"),e(t)});function EE(){Te("#mittnamn").value=On.get("namn")||"",Te("#mittnamn").addEventListener("change",()=>On.set("namn",Te("#mittnamn").value.trim()));let i=()=>{let m=Ga().color;Te("#farger").innerHTML=Nr.map((_,g)=>`<button style="--c:${_}" data-c="${_}" class="${_===m?"vald":""}" aria-label="Boll ${["vit","orange","gul","rosa","bl\xE5","lila","turkos","r\xF6d"][g]}" aria-pressed="${_===m}"></button>`).join("")};i(),Te("#farger").addEventListener("click",m=>{let _=m.target.dataset?.c;_&&(On.set("farg",_),c1=_,i())});let e=+(On.get("lv")||2),t=+(On.get("nb")||2);am("#miljo",ur),Te("#miljo").addEventListener("click",m=>{let _=m.target.closest("button");_&&(ur=+_.dataset.e,On.set("env",ur),am("#miljo",ur),dc(),os("klick"))}),Te("#miljo2").addEventListener("click",m=>{let _=m.target.closest("button");_&&(ur=+_.dataset.e,On.set("env",ur),bn({t:"env",e:ur}),os("klick"))});let n=(m,_,g)=>{let p=()=>{for(let x of Te(m).querySelectorAll("button"))x.setAttribute("aria-pressed",+x.dataset.v===_())};Te(m).addEventListener("click",x=>{let S=x.target.dataset?.v;S&&(g(+S),p())}),p()};n("#niva",()=>e,m=>{e=m,On.set("lv",m)}),n("#antal",()=>t,m=>{t=m,On.set("nb",m)}),Mn("#sjalv",()=>Qx(0)),Mn("#dator",()=>{Te("#botval").hidden=!Te("#botval").hidden}),Mn("#korbot",()=>Qx(t,e)),Mn("#skapa",()=>{Te("#fel").hidden=!0,om=!0,rm({t:"create",...Ga()})}),Te("#gamed").addEventListener("submit",m=>{m.preventDefault(),dc();let _=Te("#kodfalt").value.trim();_&&rm({t:"join",code:_,...Ga(),token:On.get("tok_"+_.toUpperCase())})}),Mn("#kopiera",async()=>{let m=location.origin+location.pathname+"?rum="+Ne.code;try{Pt&&navigator.share?await navigator.share({title:"Minigolf",text:"H\xE4ng med p\xE5 minigolf!",url:m}):(await navigator.clipboard.writeText(m),Te("#kopiera").textContent="L\xE4nken \xE4r kopierad",setTimeout(()=>Te("#kopiera").textContent="Kopiera l\xE4nk",2200))}catch(_){_.name!=="AbortError"&&(Te("#lank").hidden=!1,Te("#lank").value=m,Te("#lank").select())}}),Mn("#plusbot",()=>bn({t:"bot",lv:+Te("#botniva").value})),Te("#lista").addEventListener("click",m=>{let _=m.target.dataset?.un;_&&bn({t:"unbot",id:_})}),Mn("#kor",()=>bn({t:"start"})),Mn("#utlobby",td),Mn("#nasta",()=>bn({t:"next"})),Mn("#igen",()=>bn({t:"start"})),Mn("#byt",()=>em()?td():bn({t:"lobby"})),Mn("#lamna",td),Mn("#stang",()=>{Ro=!1,Te("#kort").hidden=!0}),Mn("#bkort",()=>{Ro=!Ro,Ne.phase==="play"&&(d1(),Te("#kort").hidden=!Ro)}),Mn("#bover",()=>{Va=!Va,Xi=0});let s=On.get("ljud")!=="0",r=()=>{Yx(s),Te("#bljud").setAttribute("aria-pressed",s),Te("#bljud").title=s?"St\xE4ng av ljudet":"Sl\xE5 p\xE5 ljudet"};r(),Mn("#bljud",()=>{s=!s,On.set("ljud",s?1:0),r()}),Mn("#bmeny",()=>{Te("#slut").hidden=!1}),Mn("#nej",()=>Te("#slut").hidden=!0),Mn("#ja",()=>{Te("#slut").hidden=!0,td()}),Mn("#bchat",()=>{let m=Te("#skriv");m.hidden=!m.hidden,m.hidden||Te("#rad").focus()}),Te("#skriv").addEventListener("submit",m=>{m.preventDefault();let _=Te("#rad").value.trim();_&&bn({t:"chat",s:_}),Te("#rad").value="",Te("#skriv").hidden=!0,Te("#rad").blur()}),window.PROV&&(Te("#online").hidden=!0,Te("#provtext").hidden=!1);let o=Te("#duk"),a=new Map,c=null,l,u,h=0,d=(m,_)=>{let g=on.get(Ft);if(!g)return!1;zn.copy(g.m.position).project(kn);let p=(zn.x+1)/2*innerWidth,x=(1-zn.y)/2*innerHeight;return zn.z<1&&us(m-p,_-x)<Ur(64,Li(innerWidth,innerHeight)*.11)};o.addEventListener("pointerdown",m=>{dc();try{o.setPointerCapture(m.pointerId)}catch{}if(a.set(m.pointerId,[m.clientX,m.clientY]),document.activeElement?.blur?.(),Xi>0){Xi=0;return}if(a.size===2){c==="sikta"&&(Ut=null,Nn.visible=Bn.visible=!1),c="zoom";let[_,g]=[...a.values()];h=us(_[0]-g[0],_[1]-g[1]);return}l=m.clientX,u=m.clientY,sd()&&!Va&&m.button===0&&d(l,u)?(c="sikta",cs=null,Ut={a:Wi,p:0}):c="snurra"}),o.addEventListener("pointermove",m=>{let _=a.get(m.pointerId);if(!_){o.style.cursor=sd()&&d(m.clientX,m.clientY)?"grab":"";return}let g=m.clientX-_[0],p=m.clientY-_[1];if(a.set(m.pointerId,[m.clientX,m.clientY]),c==="zoom"&&a.size>1){let[x,S]=[...a.values()],y=us(x[0]-S[0],x[1]-S[1]);Bs=xi(Bs*h/y,.7,7),h=y}else if(c==="snurra")cs=null,Wi-=g*.0055,as=xi(as+p*.004,.1,1.35);else if(c==="sikta"&&Ut){let x=m.clientX-l,S=m.clientY-u,y=us(x,S),E=xi(Li(innerWidth,innerHeight)*.42,130,300);if(Ut.p=xi((y-10)/E,0,1),y>10){let M=Wi;Ut.a=i1(hi(M)*S+ls(M)*x,ls(M)*S-hi(M)*x)}}});let f=m=>{a.delete(m.pointerId)&&(c==="sikta"&&Ut&&(m.type==="pointerup"?Jx():(Ut=null,Nn.visible=Bn.visible=!1)),a.size?c==="zoom"&&(c="vila"):c=null)};o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),o.addEventListener("wheel",m=>{m.preventDefault(),Bs=xi(Bs*(1+xi(m.deltaY,-100,100)*.0012),.7,7)},{passive:!1}),o.addEventListener("contextmenu",m=>m.preventDefault()),addEventListener("keydown",m=>{if(!/INPUT|SELECT/.test(m.target.tagName)){if(m.key==="Escape"&&Ut&&(Ut=null,hr=0,c=null,Nn.visible=Bn.visible=!1),m.key===" "&&_c==="spel"){if(m.preventDefault(),m.repeat)return;m.target.tagName==="BUTTON"&&m.target.blur(),Xi>0?Xi=0:sd()&&(cs=null,hr=performance.now(),Ut={a:Wi,p:0})}/^Arrow/.test(m.key)&&(Fr[m.key]=1,m.preventDefault())}}),addEventListener("keyup",m=>{delete Fr[m.key],m.key===" "&&hr&&(hr=0,Ut&&Jx())}),addEventListener("blur",()=>{for(let m in Fr)delete Fr[m]})}var Jp=performance.now(),t1=Pi()*100,od=0,mc=0,wo=new D,nd=new D,Ii=new D,n1=new D,gc=!0,TE=[[2,[2.4,1.3,.2],[-.2,.5,3.6]],[8,[2.6,1.9,2.2],[0,.5,6]],[5,[-2.6,1.1,1.2],[.5,0,4]],[4,[1.9,.8,.9],[0,.35,3.5]],[3,[2.4,1.2,2.2],[0,.2,5]]],wE=Fs.has("test"),lm=1,AE=[TE,[[10,[2.6,1.5,-1.5],[-.6,1.3,4]],[17,[-3.6,1.6,-2.5],[0,1.3,4]],[12,[2.7,1.5,.4],[-.2,.6,3.6]]],[[26,[3.2,1.5,.5],[-.5,1.6,5]],[19,[2.8,1.7,-1.5],[-1,1.6,4]],[22,[2.8,1.3,.2],[0,.8,3.8]]],[[34,[3,1.3,-1.5],[-1,1.5,5]],[28,[3.2,1.9,-1.8],[0,.8,3.6]],[33,[2.7,1.2,-.4],[0,.9,3.5]]],[[44,[3.4,2.2,8.6],[-.5,1.9,2]],[39,[3.4,2.4,-.4],[0,.9,4]],[41,[2.6,1.1,-1.5],[-1.5,1.6,5]]]];function f1(i){if(requestAnimationFrame(f1),xc){Jp=i;return}let e=Li(.1,(i-Jp)/1e3);Jp=i,p1(e,i),Hn.update(Br(),kn),(!wE||lm>0)&&(lm--,qi.render(zs,kn)),!Fs.has("q")&&document.visibilityState==="visible"&&(od++,mc+=e,mc>3&&(od/mc<36&&Ha<3&&(Ha++,um(),Hn.density(cm[Ha][1]),Ha===2&&(qi.userData={lowShadow:!0},Hn.sun.shadow.mapSize.setScalar(1024),Hn.sun.shadow.map?.dispose(),Hn.sun.shadow.map=null)),od=mc=0))}function p1(i,e){for(let g=rd.length-1;g>=0;g--){let p=rd[g],x=p.m.geometry.attributes.position;p.t+=i,p.v.forEach((S,y)=>{S[1]-=6*i,x.setXYZ(y,x.getX(y)+S[0]*i,x.getY(y)+S[1]*i,x.getZ(y)+S[2]*i)}),x.needsUpdate=!0,p.m.material.opacity=.9*(1-p.t),p.t>1&&(zs.remove(p.m),p.m.geometry.dispose(),rd.splice(g,1))}if(_c!=="spel"||!Ne){t1+=i;let g=AE[Hn.env],p=t1/11,x=Math.floor(p)%g.length,S=p%1,[y,E,M]=g[x];Hn.setHole(y);let v=(S-.5)*.5,b=ls(v),C=hi(v),w=E[0]-M[0],N=E[2]-M[2];Sn(y,M[0]+w*b+N*C,E[1]+hi(S*3)*.12,M[2]-w*C+N*b,kn.position);let z=innerWidth>innerHeight&&innerWidth>800;Sn(y,...M,nd),kn.lookAt(nd),z&&kn.rotateY(.2),document.body.style.setProperty("--dip",xi(1-Li(S,1-S)*16,0,1)),gc=!0;return}document.body.style.setProperty("--dip",0);let t=Ht[mn()],n=ks(),s=Or(),r=on.get(Ft);if(!s||!r)return;let o=Ne.host===Ft;for(let g of Ne.pl){let p=on.get(g.id),x=g.id===Ft||g.bot&&o;if(p.b||(p.b=vo(0,0,n)),x){if(g.bot&&p.net.length){let M=p.net.at(-1);p.net=[],p.last=[M.x,M.z],p.b=vo(M.x,M.z,n)}Ne.phase==="play"?(nm(p,!!g.bot),gE(p,!!g.bot),g.bot&&vE(g,p)):p.b.rest||nm(p,!!g.bot),pc(p,p.b.x,p.b.y,p.b.z)}else if(!(p.pred&&mE(p,g,e))){let M=p.net,v=e-130,b=p.at.x,C=p.at.y,w=p.at.z;for(;M.length>2&&M[1].t<v;)M.shift();if(M.length>1){let k=xi((v-M[0].t)/Ur(1,M[1].t-M[0].t),0,1),G=us(M[1].x-M[0].x,M[1].z-M[0].z)>1.2?1:k;pc(p,M[0].x+(M[1].x-M[0].x)*G,M[0].y+(M[1].y-M[0].y)*G,M[0].z+(M[1].z-M[0].z)*G)}else M[0]?pc(p,M[0].x,M[0].y,M[0].z):pc(p,0,ft+n.h(0,0),0);let N=p.at,z=1/Ur(i,.004),U=us(N.x-b,N.z-w)>.4;N.vx=U?0:N.vx*.5+(N.x-b)*z*.5,N.vy=0,N.vz=U?0:N.vz*.5+(N.z-w)*z*.5}let S=g.id===Ft||g.on&&(g.s>0||p.seen)&&!(g.done&&!g.holed&&(!x||p.b.rest));p.m.visible=S;let y=p.b.done==="hole"&&x,E=S&&g.id!==Ft&&!g.done;E&&(zn.copy(p.m.position),zn.y+=.09,zn.project(kn),E=zn.z<1&&id(zn.x)<1&&id(zn.y)<1&&p.m.position.distanceTo(kn.position)<9,E&&(p.el.style.transform=`translate(-50%,-100%) translate(${(zn.x+1)/2*innerWidth}px,${(1-zn.y)/2*innerHeight}px)`)),p.el.hidden=!E}if(t.car){let g=null;for(let p of Ne.pl){let x=on.get(p.id);x?.b?.rail&&(g=[x.b.x,x.b.y,x.b.z])}t.car.userData.b=g}let a=Hn.hole(mn()).flag,c=9;for(let g of Ne.pl){let p=on.get(g.id);p?.m.visible&&!(g.done&&(!p.b||p.b.rest))&&(Sn(mn(),t.cup[0],0,t.cup[1],zn),c=Li(c,us(p.m.position.x-zn.x,p.m.position.z-zn.z)))}if(a.userData.y??=a.position.y,a.position.y+=((c<.9?.75:0)+a.userData.y-a.position.y)*Li(1,i*5),hr&&Ut){let g=(e-hr)/1500%2;Ut.p=g>1?2-g:g}if(Fr.ArrowLeft&&(Wi+=i*1.3,cs=null),Fr.ArrowRight&&(Wi-=i*1.3,cs=null),Fr.ArrowUp&&(as=xi(as+i,.1,1.35)),Fr.ArrowDown&&(as=xi(as-i,.1,1.35)),hr&&Ut&&(Ut.a=Wi),Ut&&(sd()?(dE(r.b,Ut.a,Ut.p),tm(r.b,Ut.a,.015+Ut.p*.2)):(Ut=null,Nn.visible=Bn.visible=!1)),Te("#kraft").style.setProperty("--k",Ut?Ut.p:0),Te("#kraft").hidden=!Ut,cs!=null&&RE()){let g=(cs-Wi)%(2*Us);g>Us&&(g-=2*Us),g<-Us&&(g+=2*Us),Wi+=g*Li(1,i*4),id(g)<.005&&(cs=null)}let l=r;if(s.done&&Ne.phase==="play"&&r.b.rest){let g=Ne.pl.filter(p=>!p.done&&p.on&&p.id!==Ft).map(p=>on.get(p.id));g.length&&(l=g.find(p=>!p.b?.rest)||g.find(p=>p.id===$x)||g[0]),$x=l.id}let u=Ci[mn()][2],h=n.box,d=Wi+u,f=innerWidth<innerHeight;if(Ii.copy(l.m.position),Ii.y+=.06,Va){Sn(mn(),(h[0]+h[2])/2,0,(h[1]+h[3])/2,Ii);let g=Ur(h[3]-h[1],(h[2]-h[0])*(f?2:1.2));wo.set(Ii.x-hi(d)*g*.45,Ii.y+g*(f?1.15:.95),Ii.z-ls(d)*g*.45)}else wo.set(Ii.x-hi(d)*ls(as)*Bs,Ii.y+hi(as)*Bs,Ii.z-ls(d)*ls(as)*Bs),nd.set(hi(d),0,ls(d)),Ii.addScaledVector(nd,Bs*.22),wo.y=Ur(wo.y,.32);if(Xi>0){Xi-=i;let g=xi(1-Xi/2.6,0,1),p=g*g*(3-2*g);Sn(mn(),t.cup[0]+1.1*(1-p),1.35+t.h(...t.cup),t.cup[1]+1.5,Os),Sn(mn(),t.cup[0],t.h(...t.cup),t.cup[1]-.6,zn),Os.lerp(wo,p),Os.y+=hi(p*Us)*([2,8,10,12,17,28,33,44].includes(mn())?2.2:.9),wo.copy(Os),Ii.lerpVectors(zn,Ii,p),gc=!0}let m=gc?1:1-Math.exp(-i*(Va?5:11));kn.position.lerp(wo,m),n1.lerp(Ii,m),gc=!1,kn.lookAt(n1);let _=Ne.deadline&&Ne.phase!=="end"?Ur(0,Math.ceil((Ne.deadline-(ad+e))/1e3)):0;Te("#tid").hidden=!(_&&Ne.phase==="play"),_&&(Te("#tid").textContent=`${_} s kvar`,Ne.phase==="result"&&(Te("#nasta").textContent=`N\xE4sta bana (${_})`,Te("#korttext").textContent=Ne.host===Ft?"":`N\xE4sta bana om ${_}`))}var RE=()=>!Ut&&!hr;(async()=>{um(),Ra.onStart=()=>sm=1,Ra.onProgress=(i,e,t)=>Te("#stapel")?.style.setProperty("--k",e/Math.max(t,34)),await document.fonts.load("700 20px Familjen").catch(()=>{}),await new Promise(i=>setTimeout(i,30)),Ra.onLoad=()=>sm=0;try{Hn=Xx(zs,qi),await Hn.load(Fs.has("env")?+Fs.get("env"):0),qi.toneMappingExposure=Hn.exposure}catch(i){console.error(i),Te("#ladd p").textContent="Spelet gick inte att ladda. Ladda om sidan och prova igen.";return}uE(),Hn.density(cm[Ha][1]),await l1(9e3),EE(),Wa("menu"),Fs.get("rum")&&!window.PROV&&(Te("#kodfalt").value=Fs.get("rum"),document.body.classList.add("bjuden"),Te("#inbjuden").hidden=!1,Te("#inbjuden").textContent=`Du \xE4r bjuden till runda ${Fs.get("rum").slice(0,5).toUpperCase()}. Skriv ditt namn och tryck p\xE5 G\xE5 med.`),requestAnimationFrame(f1),Te("#ladd").classList.add("klar"),setTimeout(()=>Te("#ladd").remove(),700),Fs.has("test")&&(window.G={draw:()=>lm=1,balls:on,get st(){return Ne},get me(){return Ft},tick:p1,simulate:Fp,track:jn,clock:Br,power:hm,get cam(){return kn},set:(i,e,t)=>{Wi=i,as=e,Bs=t,cs=null},skip:()=>Xi=0,W:Hn,rend:qi,goal:Op,HOLES:Ht,gh:mn,send:bn,run:nm})})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
