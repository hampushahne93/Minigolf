var X0=0,_f=1,q0=2;var go=1,Y0=2,Ra=3,Rs=0,mn=1,yt=2,xo=0,Ca=1,_o=2,vf=3,yf=4,$0=5;var vo=100,Z0=101,K0=102,J0=103,j0=104,Q0=200,eg=201,tg=202,ng=203,Sf=204,Mf=205,ig=206,sg=207,rg=208,og=209,ag=210,lg=211,cg=212,ug=213,hg=214,mu=0,gu=1,xu=2,la=3,_u=4,vu=5,yu=6,Su=7,bf=0,dg=1,fg=2,Cs=0,Ef=1,Tf=2,wf=3,Jl=4,Af=5,Rf=6,Cf=7,tf="attached",pg="detached",If=300,ur=301,Ir=302,jl=303,Ql=304,Cn=1e3,Vi=1001,ca=1002,Qt=1003,Ia=1004;var ec=1005;var In=1006,Gu=1007;var Is=1008;var Si=1009,Pf=1010,Lf=1011,Pa=1012,Wu=1013,us=1014,ti=1015,Ni=1016,Xu=1017,qu=1018,yo=1020,Nf=35902,Df=35899,Uf=1021,Ff=1022,$i=1023,Ms=1026,Ps=1027,Yu=1028,$u=1029,Pr=1030,Zu=1031;var Ku=1033,tc=33776,nc=33777,ic=33778,sc=33779,Ju=35840,ju=35841,Qu=35842,eh=35843,th=36196,nh=37492,ih=37496,sh=37488,rh=37489,rc=37490,oh=37491,ah=37808,lh=37809,ch=37810,uh=37811,hh=37812,dh=37813,fh=37814,ph=37815,mh=37816,gh=37817,xh=37818,_h=37819,vh=37820,yh=37821,Sh=36492,Mh=36494,bh=36495,Eh=36283,Th=36284,oc=36285,wh=36286;var to=2300,no=2301,fu=2302,nf=2303,sf=2400,rf=2401,of=2402,mg=2500;var Of=0,ac=1,La=2,gg=3200;var Ah=0,xg=1,hr="",fn="srgb",hi="srgb-linear",bl="linear",Ot="srgb";var pu=7680;var _g=519,vg=512,yg=513,Sg=514,Bf=515,Mg=516,bg=517,zf=518,kf=519,Hf=35044;var Vf="300 es",Gi=2e3,ua=2001;function X1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var q1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q1.Float16Array=Float16Array);function Y1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eg(){let i=ha("canvas");return i.style.display="block",i}var Xm={},da=null;function El(...i){let e="THREE."+i.shift();da?da("log",e,...i):console.log(e,...i)}function Tg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Tg(i);let e="THREE."+i.shift();if(da)da("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Tg(i);let e="THREE."+i.shift();if(da)da("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Wi(...i){let e=i.join(" ");e in Xm||(Xm[e]=!0,Qe(...i))}function wg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ag={[mu]:mu,[xu]:yu,[_u]:_u,[la]:vu,[gu]:gu,[yu]:xu,[Su]:Su,[vu]:la},bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qm=1234567,vl=Math.PI/180,io=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Gf(i,e){return(i%e+e)%e}function $1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Z1(i,e,t){return i!==e?(t-i)/(e-i):0}function yl(i,e,t){return(1-t)*i+t*e}function K1(i,e,t,n){return yl(i,e,1-Math.exp(-t*n))}function J1(i,e=1){return e-Math.abs(Gf(i,e*2)-e)}function j1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Q1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function e_(i,e){return i+Math.floor(Math.random()*(e-i+1))}function t_(i,e){return i+Math.random()*(e-i)}function n_(i){return i*(.5-Math.random())}function i_(i){i!==void 0&&(qm=i);let e=qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function s_(i){return i*vl}function r_(i){return i*io}function o_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function a_(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function lc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function l_(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*p,a*u,a*l);break;default:Qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ch={DEG2RAD:vl,RAD2DEG:io,generateUUID:hs,clamp:xt,euclideanModulo:Gf,mapLinear:$1,inverseLerp:Z1,lerp:yl,damp:K1,pingpong:J1,smoothstep:j1,smootherstep:Q1,randInt:e_,randFloat:t_,randFloatSpread:n_,seededRandom:i_,degToRad:s_,radToDeg:r_,isPowerOfTwo:o_,ceilPowerOfTwo:a_,floorPowerOfTwo:lc,setQuaternionFromProperEuler:l_,normalize:Xf,denormalize:Wf},ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(h!==x||c!==d||l!==p||u!==m){let f=c*d+l*p+u*m+h*x;f<0&&(d=-d,p=-p,m=-m,x=-x,f=-f);let g=1-a;if(f<.9995){let _=Math.acos(f),S=Math.sin(_);g=Math.sin(g*_)/S,a=Math.sin(a*_)/S,c=c*g+d*a,l=l*g+p*a,u=u*g+m*a,h=h*g+x*a}else{c=c*g+d*a,l=l*g+p*a,u=u*g+m*a,h=h*g+x*a;let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*p-l*d,e[t+1]=c*m+u*d+l*h-a*p,e[t+2]=l*m+u*p+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h+d*p*m;break;case"YZX":this._x=d*u*h+l*p*m,this._y=l*p*h+d*u*m,this._z=l*u*m-d*p*h,this._w=l*u*h-d*p*m;break;case"XZY":this._x=d*u*h-l*p*m,this._y=l*p*h-d*u*m,this._z=l*u*m+d*p*h,this._w=l*u*h+d*p*m;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ym.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Td=new N,Ym=new Ct,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],x=s[0],f=s[3],g=s[6],_=s[1],S=s[4],v=s[7],E=s[2],M=s[5],y=s[8];return r[0]=o*x+a*_+c*E,r[3]=o*f+a*S+c*M,r[6]=o*g+a*v+c*y,r[1]=l*x+u*_+h*E,r[4]=l*f+u*S+h*M,r[7]=l*g+u*v+h*y,r[2]=d*x+p*_+m*E,r[5]=d*f+p*S+m*M,r[8]=d*g+p*v+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,m=t*h+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wd.makeScale(e,t)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wd=new ft,$m=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c_(){let i={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hr?bl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hi]:{primaries:e,whitePoint:n,transfer:bl,toXYZ:$m,fromXYZ:Zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:$m,fromXYZ:Zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}var St=c_();function tr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Go,Mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Go===void 0&&(Go=ha("canvas")),Go.width=e.width,Go.height=e.height;let s=Go.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Go}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=tr(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(tr(t[n]/255)*255):t[n]=tr(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u_=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ad(s[o].image)):r.push(Ad(s[o]))}else r=Ad(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ad(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var h_=0,Rd=new N,Pn=class i extends bs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=In,o=Is,a=$i,c=Si,l=i.DEFAULT_ANISOTROPY,u=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=hs(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rd).x}get height(){return this.source.getSize(Rd).y}get depth(){return this.source.getSize(Rd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==If)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cn:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cn:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=If;Pn.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],m=c[9],x=c[2],f=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+f)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(p+1)/2,E=(g+1)/2,M=(u+d)/4,y=(h+x)/4,b=(m+f)/4;return S>v&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=y/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((f-m)*(f-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(f-m)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bu=class extends bs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tl=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eu=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,d,p,m,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,p,m,x,f)}set(e,t,n,s,r,o,a,c,l,u,h,d,p,m,x,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=m,g[11]=x,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wo.setFromMatrixColumn(e,0).length(),r=1/Wo.setFromMatrixColumn(e,1).length(),o=1/Wo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-p,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=p*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,p=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(d_,e,f_)}lookAt(e,t,n){let s=this.elements;return Ai.subVectors(e,t),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),vr.crossVectors(n,Ai),vr.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),vr.crossVectors(n,Ai)),vr.normalize(),Pc.crossVectors(Ai,vr),s[0]=vr.x,s[4]=Pc.x,s[8]=Ai.x,s[1]=vr.y,s[5]=Pc.y,s[9]=Ai.y,s[2]=vr.z,s[6]=Pc.z,s[10]=Ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],x=n[6],f=n[10],g=n[14],_=n[3],S=n[7],v=n[11],E=n[15],M=s[0],y=s[4],b=s[8],C=s[12],w=s[1],D=s[5],z=s[9],F=s[13],k=s[2],G=s[6],K=s[10],q=s[14],ie=s[3],ne=s[7],$=s[11],xe=s[15];return r[0]=o*M+a*w+c*k+l*ie,r[4]=o*y+a*D+c*G+l*ne,r[8]=o*b+a*z+c*K+l*$,r[12]=o*C+a*F+c*q+l*xe,r[1]=u*M+h*w+d*k+p*ie,r[5]=u*y+h*D+d*G+p*ne,r[9]=u*b+h*z+d*K+p*$,r[13]=u*C+h*F+d*q+p*xe,r[2]=m*M+x*w+f*k+g*ie,r[6]=m*y+x*D+f*G+g*ne,r[10]=m*b+x*z+f*K+g*$,r[14]=m*C+x*F+f*q+g*xe,r[3]=_*M+S*w+v*k+E*ie,r[7]=_*y+S*D+v*G+E*ne,r[11]=_*b+S*z+v*K+E*$,r[15]=_*C+S*F+v*q+E*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],m=e[3],x=e[7],f=e[11],g=e[15],_=c*p-l*d,S=a*p-l*h,v=a*d-c*h,E=o*p-l*u,M=o*d-c*u,y=o*h-a*u;return t*(x*_-f*S+g*v)-n*(m*_-f*E+g*M)+s*(m*S-x*E+g*y)-r*(m*v-x*M+f*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],x=e[13],f=e[14],g=e[15],_=t*a-n*o,S=t*c-s*o,v=t*l-r*o,E=n*c-s*a,M=n*l-r*a,y=s*l-r*c,b=u*x-h*m,C=u*f-d*m,w=u*g-p*m,D=h*f-d*x,z=h*g-p*x,F=d*g-p*f,k=_*F-S*z+v*D+E*w-M*C+y*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(a*F-c*z+l*D)*G,e[1]=(s*z-n*F-r*D)*G,e[2]=(x*y-f*M+g*E)*G,e[3]=(d*M-h*y-p*E)*G,e[4]=(c*w-o*F-l*C)*G,e[5]=(t*F-s*w+r*C)*G,e[6]=(f*v-m*y-g*S)*G,e[7]=(u*y-d*v+p*S)*G,e[8]=(o*z-a*w+l*b)*G,e[9]=(n*w-t*z-r*b)*G,e[10]=(m*M-x*v+g*_)*G,e[11]=(h*v-u*M-p*_)*G,e[12]=(a*C-o*D-c*b)*G,e[13]=(t*D-n*C+s*b)*G,e[14]=(x*S-m*E-f*_)*G,e[15]=(u*E-h*S+d*_)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,m=r*h,x=o*u,f=o*h,g=a*h,_=c*l,S=c*u,v=c*h,E=n.x,M=n.y,y=n.z;return s[0]=(1-(x+g))*E,s[1]=(p+v)*E,s[2]=(m-S)*E,s[3]=0,s[4]=(p-v)*M,s[5]=(1-(d+g))*M,s[6]=(f+_)*M,s[7]=0,s[8]=(m+S)*y,s[9]=(f-_)*y,s[10]=(1-(d+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wo.set(s[0],s[1],s[2]).length(),a=Wo.set(s[4],s[5],s[6]).length(),c=Wo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ss.copy(this);let l=1/o,u=1/a,h=1/c;return ss.elements[0]*=l,ss.elements[1]*=l,ss.elements[2]*=l,ss.elements[4]*=u,ss.elements[5]*=u,ss.elements[6]*=u,ss.elements[8]*=h,ss.elements[9]*=h,ss.elements[10]*=h,t.setFromRotationMatrix(ss),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Gi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ua)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Gi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===ua)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wo=new N,ss=new pt,d_=new N(0,0,0),f_=new N(1,1,1),vr=new N,Pc=new N,Ai=new N,Km=new pt,Jm=new Ct,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jm.setFromEuler(this),this.setFromQuaternion(Jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p_=0,jm=new N,Xo=new Ct,Zs=new pt,Lc=new N,rl=new N,m_=new N,g_=new Ct,Qm=new N(1,0,0),e0=new N(0,1,0),t0=new N(0,0,1),n0={type:"added"},x_={type:"removed"},qo={type:"childadded",child:null},Cd={type:"childremoved",child:null},Id=!0,Pd=!0,Nt=class i extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new zn,n=new Ct,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new ft}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Id,this.matrixWorldAutoUpdate=Pd,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(e,t){return Xo.setFromAxisAngle(e,t),this.quaternion.premultiply(Xo),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(e0,e)}rotateZ(e){return this.rotateOnAxis(t0,e)}translateOnAxis(e,t){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(e0,e)}translateZ(e){return this.translateOnAxis(t0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lc.copy(e):Lc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zs.lookAt(rl,Lc,this.up):Zs.lookAt(Lc,rl,this.up),this.quaternion.setFromRotationMatrix(Zs),s&&(Zs.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(Zs),this.quaternion.premultiply(Xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n0),qo.child=e,this.dispatchEvent(qo),qo.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x_),Cd.child=e,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n0),qo.child=e,this.dispatchEvent(qo),qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,e,m_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,g_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Id}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Id=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pd=e}};Nt.DEFAULT_UP=new N(0,1,0);var it=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let f=t.getJointPose(x,n),g=this._getHandJoint(l,x);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(__)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Ld(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Gf(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ld(o,r,e+1/3),this.g=Ld(o,r,e),this.b=Ld(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=Rg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return St.workingToColorSpace(Kn.copy(this),e),Math.round(xt(Kn.r*255,0,255))*65536+Math.round(xt(Kn.g*255,0,255))*256+Math.round(xt(Kn.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Kn.copy(this),t);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=fn){St.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,n=Kn.g,s=Kn.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Kr),rs.s===0&&(rs.h=Kr.h),Kr.s===0&&(Kr.h=rs.h);let n=yl(rs.h,Kr.h,t),s=yl(rs.s,Kr.s,t),r=yl(rs.l,Kr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Be;Be.NAMES=Rg;var so=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new N,Ks=new N,Nd=new N,Js=new N,Yo=new N,$o=new N,i0=new N,Dd=new N,Ud=new N,Fd=new N,Od=new At,Bd=new At,zd=new At,ga=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),os.subVectors(e,t),s.cross(os);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){os.subVectors(s,t),Ks.subVectors(n,t),Nd.subVectors(e,t);let o=os.dot(os),a=os.dot(Ks),c=os.dot(Nd),l=Ks.dot(Ks),u=Ks.dot(Nd),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Js)===null?!1:Js.x>=0&&Js.y>=0&&Js.x+Js.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Js)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Js.x),c.addScaledVector(o,Js.y),c.addScaledVector(a,Js.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Od.setScalar(0),Bd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,t),Bd.fromBufferAttribute(e,n),zd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Od,r.x),o.addScaledVector(Bd,r.y),o.addScaledVector(zd,r.z),o}static isFrontFacing(e,t,n,s){return os.subVectors(n,t),Ks.subVectors(e,t),os.cross(Ks).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),Ks.subVectors(this.a,this.b),os.cross(Ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Yo.subVectors(s,n),$o.subVectors(r,n),Dd.subVectors(e,n);let c=Yo.dot(Dd),l=$o.dot(Dd);if(c<=0&&l<=0)return t.copy(n);Ud.subVectors(e,s);let u=Yo.dot(Ud),h=$o.dot(Ud);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Yo,o);Fd.subVectors(e,r);let p=Yo.dot(Fd),m=$o.dot(Fd);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector($o,a);let f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return i0.subVectors(r,s),a=(h-u)/(h-u+(p-m)),t.copy(s).addScaledVector(i0,a);let g=1/(f+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Yo,o).addScaledVector($o,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,as):as.fromBufferAttribute(r,o),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nc.copy(n.boundingBox)),Nc.applyMatrix4(e.matrixWorld),this.union(Nc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ol),Dc.subVectors(this.max,ol),Zo.subVectors(e.a,ol),Ko.subVectors(e.b,ol),Jo.subVectors(e.c,ol),!kd(v_,Zo,Ko,Jo,Dc)))return!1;yr.subVectors(Ko,Zo),Sr.subVectors(Jo,Ko),Jr.subVectors(Zo,Jo);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-Jr.z,Jr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,Jr.z,0,-Jr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-Jr.y,Jr.x,0];return kd(t,Zo,Ko,Jo,Dc)?(Uc.crossVectors(yr,Sr),t=[Uc.x,Uc.y,Uc.z],kd(t,Zo,Ko,Jo,Dc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(js),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},js=[new N,new N,new N,new N,new N,new N,new N,new N],as=new N,Nc=new Ii,Zo=new N,Ko=new N,Jo=new N,yr=new N,Sr=new N,Jr=new N,ol=new N,Dc=new N,Uc=new N,jr=new N,v_=[1,0,0,0,1,0,0,0,1];function kd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){jr.fromArray(i,r);let a=s.x*Math.abs(jr.x)+s.y*Math.abs(jr.y)+s.z*Math.abs(jr.z),c=e.dot(jr),l=t.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var vn=new N,Fc=new ge,y_=0,wt=class extends bs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hf,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fc.fromBufferAttribute(this,t),Fc.applyMatrix3(e),this.setXY(t,Fc.x,Fc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.array)}};var xa=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var qe=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},S_=new Ii,al=new N,Hd=new N,vi=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):S_.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(al,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(Hd)),this.expandByPoint(al.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},M_=0,Hi=new pt,Vd=new Nt,jo=new N,Ri=new Ii,ll=new Ii,vs=new N,Oc=new N,Bc=new N,ut=class i extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(X1(e)?_a:xa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,n){return Hi.makeTranslation(e,t,n),this.applyMatrix4(Hi),this}scale(e,t,n){return Hi.makeScale(e,t,n),this.applyMatrix4(Hi),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jo).negate(),this.translate(jo.x,jo.y,jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Oc.addVectors(this.boundingBox.min,Ri.min),Bc.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Oc),this.boundingBox.expandByPoint(Bc)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ll.setFromBufferAttribute(a),this.morphTargetsRelative?(Oc.addVectors(Ri.min,ll.min),Bc.addVectors(Ri.max,ll.max),Ri.expandByPoint(Oc),Ri.expandByPoint(Bc)):(Ri.expandByPoint(ll.min),Ri.expandByPoint(ll.max))}Ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vs.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vs));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vs.fromBufferAttribute(a,l),c&&(jo.fromBufferAttribute(e,l),vs.add(jo)),s=Math.max(s,n.distanceToSquared(vs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new N,c[C]=new N;let u=new N,h=new N,d=new N,p=new ge,m=new ge,x=new ge,f=new N,g=new N;function _(C,w,D){l[C]=l[w]=l[D]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),x.fromBufferAttribute(r,D),h.sub(u),d.sub(u),m.sub(p),x.sub(p);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(f.copy(h).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(z),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(z),a[C].add(f),a[w].add(f),a[D].add(f),c[C].add(g),c[w].add(g),c[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,w=S.length;C<w;++C){let D=S[C],z=D.start,F=D.count;for(let k=z,G=Math.min(e.count,z+F);k<G;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new N,E=new N,M=new N,y=new N;function b(C){M.fromBufferAttribute(s,C),y.copy(M);let w=a[C];v.copy(w),v.sub(M.multiplyScalar(M.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(y.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(y,v).normalize()),E.crossVectors(y,w);let z=E.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,z)}for(let C=0,w=n.count;C<w;++C)l[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,u=new N,h=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),x=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,f),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vs.fromBufferAttribute(e,t),vs.normalize(),e.setXYZ(t,vs.x,vs.y,vs.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,m=0;for(let x=0,f=c.length;x<f;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*u;for(let g=0;g<u;g++)d[m++]=l[p++]}return new wt(d,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hf,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=s0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function s0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ui=new N,Er=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Rh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyMatrix4(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.applyNormalMatrix(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ui.fromBufferAttribute(this,t),ui.transformDirection(e),this.setXYZ(t,ui.x,ui.y,ui.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){El("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){El("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xf(e,this.data.array)}},Gd=new N,b_=new N,E_=new ft,ls=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Gd.subVectors(n,t).cross(b_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||E_.getNormalMatrix(e),s=this.coplanarPoint(Gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},T_=0,di=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=Ca,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sf,this.blendDst=Mf,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_g,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pu,this.stencilZFail=pu,this.stencilZPass=pu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ls().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Tr=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qo,cl=new N,ea=new N,ta=new N,na=new ge,ul=new ge,Cg=new pt,zc=new N,hl=new N,kc=new N,r0=new ge,Wd=new ge,o0=new ge,oo=class extends Nt{constructor(e=new Tr){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ro(t,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new Er(n,3,0,!1)),Qo.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=Qo,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-ta.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Hc(zc.set(-.5,-.5,0),ta,o,ea,s,r),Hc(hl.set(.5,-.5,0),ta,o,ea,s,r),Hc(kc.set(.5,.5,0),ta,o,ea,s,r),r0.set(0,0),Wd.set(1,0),o0.set(1,1);let a=e.ray.intersectTriangle(zc,hl,kc,!1,cl);if(a===null&&(Hc(hl.set(-.5,.5,0),ta,o,ea,s,r),Wd.set(0,1),a=e.ray.intersectTriangle(zc,kc,hl,!1,cl),a===null))return;let c=e.ray.origin.distanceTo(cl);c<e.near||c>e.far||t.push({distance:c,point:cl.clone(),uv:ga.getInterpolation(cl,zc,hl,kc,r0,Wd,o0,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Hc(i,e,t,n,s,r){na.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ul.x=r*na.x-s*na.y,ul.y=s*na.x+r*na.y):ul.copy(na),i.copy(e),i.x+=ul.x,i.y+=ul.y,i.applyMatrix4(Cg)}var Vc=new N,a0=new N,wl=class extends Nt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Vc.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(Vc);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Vc.setFromMatrixPosition(e.matrixWorld),a0.setFromMatrixPosition(this.matrixWorld);let n=Vc.distanceTo(a0)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let o=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(o-=o*t[s].hysteresis),n>=o)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let o=t[s].distance,a=o*(1-Math.min(t[s].hysteresis,1));n>a&&(t[s].object.visible=!0,this._transitionProgress=(n-a)/(o-a),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Qs=new N,Xd=new N,Gc=new N,Wc=new N,wr=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qs.copy(this.origin).addScaledVector(this.direction,t),Qs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xd.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Wc.copy(this.origin).sub(Xd);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Gc),a=Wc.dot(this.direction),c=-Wc.dot(Gc),l=Wc.lengthSq(),u=Math.abs(1-o*o),h,d,p,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Xd).addScaledVector(Gc,d),p}intersectSphere(e,t){if(e.radius<0)return null;Qs.subVectors(e.center,this.origin);let n=Qs.dot(this.direction),s=Qs.dot(Qs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,m=t.x-o.x,x=t.y-o.y,f=t.z-o.z,g=n.x-o.x,_=n.y-o.y,S=n.z-o.z,v=Math.abs(c),E=Math.abs(l),M=Math.abs(u),y,b,C,w,D,z,F,k,G,K,q,ie;if(v>=E&&v>=M?(C=c,z=h,G=m,ie=g,c>=0?(y=l,b=u,w=d,D=p,F=x,k=f,K=_,q=S):(y=u,b=l,w=p,D=d,F=f,k=x,K=S,q=_)):E>=M?(C=l,z=d,G=x,ie=_,l>=0?(y=u,b=c,w=p,D=h,F=f,k=m,K=S,q=g):(y=c,b=u,w=h,D=p,F=m,k=f,K=g,q=S)):(C=u,z=p,G=f,ie=S,u>=0?(y=c,b=l,w=h,D=d,F=m,k=x,K=g,q=_):(y=l,b=c,w=d,D=h,F=x,k=m,K=_,q=g)),C===0)return null;let ne=y/C,$=b/C,xe=1/C,Me=w-ne*z,et=D-$*z,ee=F-ne*G,Re=k-$*G,Ne=K-ne*ie,Ye=q-$*ie,we=Ne*Re-Ye*ee,Ge=Me*Ye-et*Ne,st=ee*et-Re*Me;if(s){if(we<0||Ge<0||st<0)return null}else if((we<0||Ge<0||st<0)&&(we>0||Ge>0||st>0))return null;let ze=we+Ge+st;if(ze===0)return null;let tt=xe*(we*z+Ge*G+st*ie);return(ze>0?tt<0:tt>0)?null:this.at(tt/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l0=new pt,Qr=new wr,Xc=new vi,c0=new N,qc=new N,Yc=new N,$c=new N,u0=new N,h0=new N,d0=new N,Zc=new ge,Kc=new ge,Jc=new ge,qd=new At,jc=new At,f0=new N,Qc=new N,zt=class extends Nt{constructor(e=new ut,t=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(o&&c){jc.setScalar(0);for(let l=0,u=o.length;l<u;l++){let h=c[l];h!==0&&(qd.fromBufferAttribute(o[l],t),a?jc.addScaledVector(qd,h):jc.addScaledVector(qd.sub(n),h))}n.add(jc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(r),Qr.copy(e.ray).recast(e.near),!(Xc.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Xc,c0)===null||Qr.origin.distanceToSquared(c0)>(e.far-e.near)**2))&&(l0.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(l0),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=o[f.materialIndex],_=Math.max(f.start,p.start),S=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,E=S;v<E;v+=3){let M=a.getX(v),y=a.getX(v+1),b=a.getX(v+2);s=eu(this,g,e,n,l,u,h,M,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let _=a.getX(f),S=a.getX(f+1),v=a.getX(f+2);s=eu(this,o,e,n,l,u,h,_,S,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let f=d[m],g=o[f.materialIndex],_=Math.max(f.start,p.start),S=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let v=_,E=S;v<E;v+=3){let M=v,y=v+1,b=v+2;s=eu(this,g,e,n,l,u,h,M,y,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=m,g=x;f<g;f+=3){let _=f,S=f+1,v=f+2;s=eu(this,o,e,n,l,u,h,_,S,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function w_(i,e,t,n,s,r,o,a){let c;if(e.side===mn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Rs,a),c===null)return null;Qc.copy(a),Qc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Qc);return l<t.near||l>t.far?null:{distance:l,point:Qc.clone(),object:i}}function eu(i,e,t,n,s,r,o,a,c,l){i.getVertexAttribute("position",a,qc),i.getVertexAttribute("position",c,Yc),i.getVertexAttribute("position",l,$c);let u=w_(i,e,t,n,qc,Yc,$c,f0);if(u){let h=new N;ga.getBarycoord(f0,qc,Yc,$c,h),s&&(i.getVertexAttribute("uv",a,Zc),i.getVertexAttribute("uv",c,Kc),i.getVertexAttribute("uv",l,Jc),u.uv=new ge().addScaledVector(Zc,h.x).addScaledVector(Kc,h.y).addScaledVector(Jc,h.z)),r&&(i.getVertexAttribute("uv1",a,Zc),i.getVertexAttribute("uv1",c,Kc),i.getVertexAttribute("uv1",l,Jc),u.uv1=new ge().addScaledVector(Zc,h.x).addScaledVector(Kc,h.y).addScaledVector(Jc,h.z)),o&&(i.getVertexAttribute("normal",a,u0),i.getVertexAttribute("normal",c,h0),i.getVertexAttribute("normal",l,d0),u.normal=new N().addScaledVector(u0,h.x).addScaledVector(h0,h.y).addScaledVector(d0,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};ga.getNormal(qc,Yc,$c,d.normal),u.face=d,u.barycoord=h}return u}var dl=new At,p0=new At,m0=new At,g0=new At,fl=new At,tu=new N,Yd=new vi,x0=new pt,$d=new wr,Al=class extends zt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tf,this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ii),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tu),this.boundingBox.expandByPoint(tu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new vi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tu),this.boundingSphere.expandByPoint(tu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yd.copy(this.boundingSphere),Yd.applyMatrix4(s),e.ray.intersectsSphere(Yd)!==!1&&(x0.copy(s).invert(),$d.copy(e.ray).applyMatrix4(x0),!(this.boundingBox!==null&&$d.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,$d)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(fl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fl),n.x=fl.x,n.y=fl.y,n.z=fl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;p0.fromBufferAttribute(s.attributes.skinIndex,e),m0.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(dl.copy(t),t.set(0,0,0,0)):(dl.set(t.x,t.y,t.z,1),t.set(0,0,0)),dl.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=m0.getComponent(r);if(o!==0){let a=p0.getComponent(r);g0.copy(dl).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(g0,o)}}return t.isVector4&&(t.w=dl.w),t.applyMatrix4(this.bindMatrixInverse)}},va=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends Pn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Qt,u=Qt,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_0=new pt,A_=new pt,Rl=class i{constructor(e=[],t=[]){this.uuid=hs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:A_;_0.multiplyMatrices(a,t[r]),_0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ya(t,e,e,$i,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Qe("Skeleton: No bone found with UUID:",r),o=new va),this.bones.push(o),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},nr=class extends wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ia=new pt,v0=new pt,nu=[],y0=new Ii,R_=new pt,pl=new zt,ml=new vi,Pi=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,R_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),y0.copy(e.boundingBox).applyMatrix4(ia),this.boundingBox.union(y0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ia),ml.copy(e.boundingSphere).applyMatrix4(ia),this.boundingSphere.union(ml)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(n),e.ray.intersectsSphere(ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ia),v0.multiplyMatrices(n,ia),pl.matrixWorld=v0,pl.raycast(e,nu);for(let o=0,a=nu.length;o<a;o++){let c=nu[o];c.instanceId=r,c.object=this,t.push(c)}nu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Yu,ti));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eo=new vi,C_=new ge(.5,.5),iu=new N,Ar=class{constructor(e=new ls,t=new ls,n=new ls,s=new ls,r=new ls,o=new ls){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],m=r[8],x=r[9],f=r[10],g=r[11],_=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,p-u,g-m,E-_).normalize(),s[1].setComponents(l+o,p+u,g+m,E+_).normalize(),s[2].setComponents(l+a,p+h,g+x,E+S).normalize(),s[3].setComponents(l-a,p-h,g-x,E-S).normalize(),n)s[4].setComponents(c,d,f,v).normalize(),s[5].setComponents(l-c,p-d,g-f,E-v).normalize();else if(s[4].setComponents(l-c,p-d,g-f,E-v).normalize(),t===Gi)s[5].setComponents(l+c,p+d,g+f,E+v).normalize();else if(t===ua)s[5].setComponents(c,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(e){eo.center.set(0,0,0);let t=C_.distanceTo(e.center);return eo.radius=.7071067811865476+t,eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(iu.x=s.normal.x>0?e.max.x:e.min.x,iu.y=s.normal.y>0?e.max.y:e.min.y,iu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(iu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},S0=new pt,Tu=class i{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];S0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ar),n[s].setFromProjectionMatrix(S0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ar),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Sa=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wu=new N,Au=new N,M0=new pt,gl=new wr,su=new vi,Zd=new N,b0=new N,ao=class extends Nt{constructor(e=new ut,t=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wu.fromBufferAttribute(t,s-1),Au.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wu.distanceTo(Au);e.setAttribute("lineDistance",new qe(n,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(s),su.radius+=r,e.ray.intersectsSphere(su)===!1)return;M0.copy(s).invert(),gl.copy(e.ray).applyMatrix4(M0);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,f=m-1;x<f;x+=l){let g=u.getX(x),_=u.getX(x+1),S=ru(this,e,gl,c,g,_,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(m-1),f=u.getX(p),g=ru(this,e,gl,c,x,f,m-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=p,f=m-1;x<f;x+=l){let g=ru(this,e,gl,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ru(this,e,gl,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(wu.fromBufferAttribute(a,s),Au.fromBufferAttribute(a,r),t.distanceSqToSegment(wu,Au,Zd,b0)>n)return;Zd.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zd);if(!(l<e.near||l>e.far))return{distance:l,point:b0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var E0=new N,T0=new N,Cl=class extends ao{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)E0.fromBufferAttribute(t,s),T0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+E0.distanceTo(T0);e.setAttribute("lineDistance",new qe(n,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Il=class extends ao{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qi=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},w0=new pt,af=new wr,ou=new vi,au=new N,cs=class extends Nt{constructor(e=new ut,t=new qi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ou.copy(n.boundingSphere),ou.applyMatrix4(s),ou.radius+=r,e.ray.intersectsSphere(ou)===!1)return;w0.copy(s).invert(),af.copy(e.ray).applyMatrix4(w0);let a=r/s.getMaxScaleOnAxis(),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let m=d,x=p;m<x;m++){let f=l.getX(m);au.fromBufferAttribute(h,f),A0(au,f,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,x=p;m<x;m++)au.fromBufferAttribute(h,m),A0(au,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function A0(i,e,t,n,s,r,o){let a=af.distanceSqToPoint(i);if(a<t){let c=new N;af.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pl=class extends Pn{constructor(e=[],t=ur,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ir=class extends Pn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends Pn{constructor(e,t,n=us,s,r,o,a=Qt,c=Qt,l,u=Ms,h=1){if(u!==Ms&&u!==Ps)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ll=class extends sr{constructor(e,t=us,n=ur,s,r,o=Qt,a=Qt,c,l=Ms){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Nl=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},at=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function m(x,f,g,_,S,v,E,M,y,b,C){let w=v/y,D=E/b,z=v/2,F=E/2,k=M/2,G=y+1,K=b+1,q=0,ie=0,ne=new N;for(let $=0;$<K;$++){let xe=$*D-F;for(let Me=0;Me<G;Me++){let et=Me*w-z;ne[x]=et*_,ne[f]=xe*S,ne[g]=k,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[f]=0,ne[g]=M>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Me/y),h.push(1-$/b),q+=1}}for(let $=0;$<b;$++)for(let xe=0;xe<y;xe++){let Me=d+xe+G*$,et=d+xe+G*($+1),ee=d+(xe+1)+G*($+1),Re=d+(xe+1)+G*$;c.push(Me,et,Re),c.push(et,ee,Re),ie+=6}a.addGroup(p,ie,C),p+=ie,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var fi=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new N,u=new ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=n+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("normal",new qe(a,3)),this.setAttribute("uv",new qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],m=0,x=[],f=n/2,g=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function _(){let v=new N,E=new N,M=0,y=(t-e)/n;for(let b=0;b<=r;b++){let C=[],w=b/r,D=w*(t-e)+e;for(let z=0;z<=s;z++){let F=z/s,k=F*c+a,G=Math.sin(k),K=Math.cos(k);E.x=D*G,E.y=-w*n+f,E.z=D*K,h.push(E.x,E.y,E.z),v.set(G,y,K).normalize(),d.push(v.x,v.y,v.z),p.push(F,1-w),C.push(m++)}x.push(C)}for(let b=0;b<s;b++)for(let C=0;C<r;C++){let w=x[C][b],D=x[C+1][b],z=x[C+1][b+1],F=x[C][b+1];(e>0||C!==0)&&(u.push(w,D,F),M+=3),(t>0||C!==r-1)&&(u.push(D,z,F),M+=3)}l.addGroup(g,M,0),g+=M}function S(v){let E=m,M=new ge,y=new N,b=0,C=v===!0?e:t,w=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,f*w,0),d.push(0,w,0),p.push(.5,.5),m++;let D=m;for(let z=0;z<=s;z++){let k=z/s*c+a,G=Math.cos(k),K=Math.sin(k);y.x=C*K,y.y=f*w,y.z=C*G,h.push(y.x,y.y,y.z),d.push(0,w,0),M.x=G*.5+.5,M.y=K*.5*w+.5,p.push(M.x,M.y),m++}for(let z=0;z<s;z++){let F=E+z,k=D+z;v===!0?u.push(k,k+1,F):u.push(k+1,k,F),b+=3}l.addGroup(g,b,v===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ts=class i extends Xt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ge:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new pt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(xt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,m))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(xt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ma=class extends Li{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*u-p*h+this.aX,l=d*h+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ru=class extends Ma{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var R0=new N,C0=new N,Kd=new qf,Jd=new qf,jd=new qf,Jn=class extends Li{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(C0.subVectors(s[0],s[1]).add(s[0]),l=C0);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(R0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=R0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),m<1e-4&&(m=x),f<1e-4&&(f=x),Kd.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,f),Jd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,f),jd.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,f)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Jd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),jd.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Kd.calc(c),Jd.calc(c),jd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function I0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function I_(i,e){let t=1-i;return t*t*e}function P_(i,e){return 2*(1-i)*i*e}function L_(i,e){return i*i*e}function Sl(i,e,t,n){return I_(i,e)+P_(i,t)+L_(i,n)}function N_(i,e){let t=1-i;return t*t*t*e}function D_(i,e){let t=1-i;return 3*t*t*i*e}function U_(i,e){return 3*(1-i)*i*i*e}function F_(i,e){return i*i*i*e}function Ml(i,e,t,n,s){return N_(i,e)+D_(i,t)+U_(i,n)+F_(i,s)}var Dl=class extends Li{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ml(e,s.x,r.x,o.x,a.x),Ml(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cu=class extends Li{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ml(e,s.x,r.x,o.x,a.x),Ml(e,s.y,r.y,o.y,a.y),Ml(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends Li{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Iu=class extends Li{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Li{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sl(e,s.x,r.x,o.x),Sl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ol=class extends Li{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Sl(e,s.x,r.x,o.x),Sl(e,s.y,r.y,o.y),Sl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(I0(a,c.x,l.x,u.x,h.x),I0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:Jn,CubicBezierCurve:Dl,CubicBezierCurve3:Cu,EllipseCurve:Ma,LineCurve:Ul,LineCurve3:Iu,QuadraticBezierCurve:Fl,QuadraticBezierCurve3:Ol,SplineCurve:Bl}),Lu=class extends Li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lo=class extends Lu{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ul(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fl(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Dl(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bl(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Ma(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yn=class extends lo{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}};function O_(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ig(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=V_(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let d=t;d<s;d+=t){let p=i[d],m=i[d+1];p<a&&(a=p),m<c&&(c=m),p>u&&(u=p),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return zl(r,o,t,a,c,l,0),o}function Ig(i,e,t,n,s){let r;if(s===Q_(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=P0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=P0(o/n|0,i[o],i[o+1],r);return r&&ba(r,r.next)&&(Hl(r),r=r.next),r}function co(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ba(t,t.next)||cn(t.prev,t,t.next)===0)){if(Hl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function zl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Y_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?z_(i,n,s,r):B_(i)){e.push(c.i,i.i,l.i),Hl(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=k_(co(i),e),zl(i,e,t,n,s,r,2)):o===2&&H_(i,e,t,n,s,r):zl(co(i),e,t,n,s,r,1);break}}}function B_(i){let e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=p&&xl(s,a,r,c,o,l,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function z_(i,e,t,n){let s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),f=Math.max(u,h,d),g=lf(p,m,e,t,n),_=lf(x,f,e,t,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=g&&v&&v.z<=_;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=f&&S!==s&&S!==o&&xl(a,u,c,h,l,d,S.x,S.y)&&cn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==o&&xl(a,u,c,h,l,d,v.x,v.y)&&cn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=x&&S.y>=m&&S.y<=f&&S!==s&&S!==o&&xl(a,u,c,h,l,d,S.x,S.y)&&cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=f&&v!==s&&v!==o&&xl(a,u,c,h,l,d,v.x,v.y)&&cn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function k_(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ba(n,s)&&Lg(n,t,t.next,s)&&kl(n,s)&&kl(s,n)&&(e.push(n.i,t.i,s.i),Hl(t),Hl(t.next),t=i=s),t=t.next}while(t!==i);return co(t)}function H_(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K_(o,a)){let c=Ng(o,a);o=co(o,o.next),c=co(c,c.next),zl(o,e,t,n,s,r,0),zl(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function V_(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ig(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Z_(l))}s.sort(G_);for(let r=0;r<s.length;r++)t=W_(s[r],t);return t}function G_(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function W_(i,e){let t=X_(i,e);if(!t)return e;let n=Ng(t,i);return co(n,n.next),co(t,t.next)}function X_(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ba(i,t))return t;do{if(ba(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Pg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);kl(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&q_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function q_(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function Y_(i,e,t,n){let s=i;do s.z===0&&(s.z=lf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$_(s)}function $_(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function lf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Z_(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function xl(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pg(i,e,t,n,s,r,o,a)}function K_(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!J_(i,e)&&(kl(i,e)&&kl(e,i)&&j_(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||ba(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ba(i,e){return i.x===e.x&&i.y===e.y}function Lg(i,e,t,n){let s=cu(cn(i,e,t)),r=cu(cn(i,e,n)),o=cu(cn(t,n,i)),a=cu(cn(t,n,e));return!!(s!==r&&o!==a||s===0&&lu(i,t,e)||r===0&&lu(i,n,e)||o===0&&lu(t,i,n)||a===0&&lu(t,e,n))}function lu(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cu(i){return i>0?1:i<0?-1:0}function J_(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function kl(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function j_(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ng(i,e){let t=cf(i.i,i.x,i.y),n=cf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function P0(i,e,t,n){let s=cf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q_(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var uf=class{static triangulate(e,t,n=2){return O_(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];L0(e),N0(n,e);let o=e.length;t.forEach(L0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,N0(n,t[c]);let a=uf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function L0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function N0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var jn=class i extends ut{constructor(e=new yn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new qe(s,3)),this.setAttribute("uv",new qe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:ev,S,v=!1,E,M,y,b;if(g){S=g.getSpacedPoints(u),v=!0,d=!1;let _e=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(u,_e),M=new N,y=new N,b=new N}d||(f=0,p=0,m=0,x=0);let C=a.extractPoints(l),w=C.shape,D=C.holes;!Xi.isClockWise(w)&&(w=w.reverse());for(let _e=0,R=D.length;_e<R;_e++){let O=D[_e];Xi.isClockWise(O)&&(D[_e]=O.reverse())}function F(_e){let O=10000000000000001e-36,V=_e[0];for(let H=1;H<=_e.length;H++){let Y=H%_e.length,te=_e[Y],le=te.x-V.x,de=te.y-V.y,fe=le*le+de*de,L=Math.max(Math.abs(te.x),Math.abs(te.y),Math.abs(V.x),Math.abs(V.y)),ce=O*L*L;if(fe<=ce){_e.splice(Y,1),H--;continue}V=te}}F(w),D.forEach(F);let k=D.length,G=w;for(let _e=0;_e<k;_e++){let R=D[_e];w=w.concat(R)}function K(_e,R,O){return R||ot("ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(R,O)}let q=w.length;function ie(_e,R,O){let V,H,Y,te=_e.x-R.x,le=_e.y-R.y,de=O.x-_e.x,fe=O.y-_e.y,L=te*te+le*le,ce=te*fe-le*de;if(Math.abs(ce)>Number.EPSILON){let ue=Math.sqrt(L),me=Math.sqrt(de*de+fe*fe),Z=R.x-le/ue,ve=R.y+te/ue,ae=O.x-fe/me,Ee=O.y+de/me,I=((ae-Z)*fe-(Ee-ve)*de)/(te*fe-le*de);V=Z+te*I-_e.x,H=ve+le*I-_e.y;let T=V*V+H*H;if(T<=2)return new ge(V,H);Y=Math.sqrt(T/2)}else{let ue=!1;te>Number.EPSILON?de>Number.EPSILON&&(ue=!0):te<-Number.EPSILON?de<-Number.EPSILON&&(ue=!0):Math.sign(le)===Math.sign(fe)&&(ue=!0),ue?(V=-le,H=te,Y=Math.sqrt(L)):(V=te,H=le,Y=Math.sqrt(L/2))}return new ge(V/Y,H/Y)}let ne=[];for(let _e=0,R=G.length,O=R-1,V=_e+1;_e<R;_e++,O++,V++)O===R&&(O=0),V===R&&(V=0),ne[_e]=ie(G[_e],G[O],G[V]);let $=[],xe,Me=ne.concat();for(let _e=0,R=k;_e<R;_e++){let O=D[_e];xe=[];for(let V=0,H=O.length,Y=H-1,te=V+1;V<H;V++,Y++,te++)Y===H&&(Y=0),te===H&&(te=0),xe[V]=ie(O[V],O[Y],O[te]);$.push(xe),Me=Me.concat(xe)}let et;if(f===0)et=Xi.triangulateShape(G,D);else{let _e=[],R=[];for(let O=0;O<f;O++){let V=O/f,H=p*Math.cos(V*Math.PI/2),Y=m*Math.sin(V*Math.PI/2)+x;for(let te=0,le=G.length;te<le;te++){let de=K(G[te],ne[te],Y);Ge(de.x,de.y,-H),V===0&&_e.push(de)}for(let te=0,le=k;te<le;te++){let de=D[te];xe=$[te];let fe=[];for(let L=0,ce=de.length;L<ce;L++){let ue=K(de[L],xe[L],Y);Ge(ue.x,ue.y,-H),V===0&&fe.push(ue)}V===0&&R.push(fe)}}et=Xi.triangulateShape(_e,R)}let ee=et.length,Re=m+x;for(let _e=0;_e<q;_e++){let R=d?K(w[_e],Me[_e],Re):w[_e];v?(y.copy(E.normals[0]).multiplyScalar(R.x),M.copy(E.binormals[0]).multiplyScalar(R.y),b.copy(S[0]).add(y).add(M),Ge(b.x,b.y,b.z)):Ge(R.x,R.y,0)}for(let _e=1;_e<=u;_e++)for(let R=0;R<q;R++){let O=d?K(w[R],Me[R],Re):w[R];v?(y.copy(E.normals[_e]).multiplyScalar(O.x),M.copy(E.binormals[_e]).multiplyScalar(O.y),b.copy(S[_e]).add(y).add(M),Ge(b.x,b.y,b.z)):Ge(O.x,O.y,h/u*_e)}for(let _e=f-1;_e>=0;_e--){let R=_e/f,O=p*Math.cos(R*Math.PI/2),V=m*Math.sin(R*Math.PI/2)+x;for(let H=0,Y=G.length;H<Y;H++){let te=K(G[H],ne[H],V);Ge(te.x,te.y,h+O)}for(let H=0,Y=D.length;H<Y;H++){let te=D[H];xe=$[H];for(let le=0,de=te.length;le<de;le++){let fe=K(te[le],xe[le],V);v?Ge(fe.x,fe.y+S[u-1].y,S[u-1].x+O):Ge(fe.x,fe.y,h+O)}}}Ne(),Ye();function Ne(){let _e=s.length/3;if(d){let R=0,O=q*R;for(let V=0;V<ee;V++){let H=et[V];st(H[2]+O,H[1]+O,H[0]+O)}R=u+f*2,O=q*R;for(let V=0;V<ee;V++){let H=et[V];st(H[0]+O,H[1]+O,H[2]+O)}}else{for(let R=0;R<ee;R++){let O=et[R];st(O[2],O[1],O[0])}for(let R=0;R<ee;R++){let O=et[R];st(O[0]+q*u,O[1]+q*u,O[2]+q*u)}}n.addGroup(_e,s.length/3-_e,0)}function Ye(){let _e=s.length/3,R=0;we(G,R),R+=G.length;for(let O=0,V=D.length;O<V;O++){let H=D[O];we(H,R),R+=H.length}n.addGroup(_e,s.length/3-_e,1)}function we(_e,R){let O=_e.length;for(;--O>=0;){let V=O,H=O-1;H<0&&(H=_e.length-1);for(let Y=0,te=u+f*2;Y<te;Y++){let le=q*Y,de=q*(Y+1),fe=R+V+le,L=R+H+le,ce=R+H+de,ue=R+V+de;ze(fe,L,ce,ue)}}}function Ge(_e,R,O){c.push(_e),c.push(R),c.push(O)}function st(_e,R,O){tt(_e),tt(R),tt(O);let V=s.length/3,H=_.generateTopUV(n,s,V-3,V-2,V-1);_t(H[0]),_t(H[1]),_t(H[2])}function ze(_e,R,O,V){tt(_e),tt(R),tt(V),tt(R),tt(O),tt(V);let H=s.length/3,Y=_.generateSideWallUV(n,s,H-6,H-3,H-2,H-1);_t(Y[0]),_t(Y[1]),_t(Y[3]),_t(Y[1]),_t(Y[2]),_t(Y[3])}function tt(_e){s.push(c[_e*3+0]),s.push(c[_e*3+1]),s.push(c[_e*3+2])}function _t(_e){r.push(_e.x),r.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},ev={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ge(r,o),new ge(a,c),new ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],f=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ge(o,1-c),new ge(l,1-h),new ge(d,1-m),new ge(x,1-g)]:[new ge(a,1-c),new ge(u,1-h),new ge(p,1-m),new ge(f,1-g)]}};function tv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vl=class i extends ut{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new N,d=new ge,p=new N,m=new N,x=new N,f=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-f,p.z=g*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:f=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-f,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let _=0;_<=t;_++){let S=n+_*u*s,v=Math.sin(S),E=Math.cos(S);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*v,h.y=e[M].y,h.z=e[M].x*E,o.push(h.x,h.y,h.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let y=c[3*M+0]*v,b=c[3*M+1],C=c[3*M+0]*E;l.push(y,b,C)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let v=S+_*e.length,E=v,M=v+e.length,y=v+e.length+1,b=v+1;r.push(E,M,b),r.push(y,b,M)}this.setIndex(r),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var qt=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],m=[],x=[],f=[];for(let g=0;g<u;g++){let _=g*d-o;for(let S=0;S<l;S++){let v=S*h-r;m.push(v,-_,0),x.push(0,0,1),f.push(S/a),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let S=_+l*g,v=_+l*(g+1),E=_+1+l*(g+1),M=_+1+l*g;p.push(S,v,M),p.push(v,E,M)}this.setIndex(p),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ea=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,p=new N,m=new ge;for(let x=0;x<=s;x++){for(let f=0;f<=n;f++){let g=r+f/n*o;p.x=h*Math.cos(g),p.y=h*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let f=x*(n+1);for(let g=0;g<n;g++){let _=g+f,S=_,v=_+n+1,E=_+n+2,M=_+1;a.push(S,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gl=class i extends ut{constructor(e=new yn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(r,3)),this.setAttribute("uv",new qe(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),p=d.shape,m=d.holes;Xi.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let _=m[f];Xi.isClockWise(_)===!0&&(m[f]=_.reverse())}let x=Xi.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let _=m[f];p=p.concat(_)}for(let f=0,g=p.length;f<g;f++){let _=p[f];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let f=0,g=x.length;f<g;f++){let _=x[f],S=_[0]+h,v=_[1]+h,E=_[2]+h;n.push(S,v,E),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return nv(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function nv(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new N,d=new N,p=[],m=[],x=[],f=[];for(let g=0;g<=n;g++){let _=[],S=g/n,v=o+S*a,E=e*Math.cos(v),M=Math.sqrt(e*e-E*E),y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let C=b/t,w=s+C*r;h.x=-M*Math.cos(w),h.y=E,h.z=M*Math.sin(w),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),f.push(C+y,1-S),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let S=u[g][_+1],v=u[g][_],E=u[g+1][_],M=u[g+1][_+1];(g!==0||o>0)&&p.push(S,v,M),(g!==n-1||c<Math.PI)&&p.push(v,E,M)}this.setIndex(p),this.setAttribute("position",new qe(m,3)),this.setAttribute("normal",new qe(x,3)),this.setAttribute("uv",new qe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var en=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new N,p=new N,m=new N;for(let x=0;x<=n;x++){let f=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(f))*Math.cos(_),p.y=(e+t*Math.cos(f))*Math.sin(_),p.z=t*Math.sin(f),l.push(p.x,p.y,p.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(p,d).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let f=1;f<=s;f++){let g=(s+1)*x+f-1,_=(s+1)*(x-1)+f-1,S=(s+1)*(x-1)+f,v=(s+1)*x+f;c.push(g,_,v),c.push(_,S,v)}this.setIndex(c),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Yi=class i extends ut{constructor(e=new Ol(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,c=new N,l=new ge,u=new N,h=[],d=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(d,3)),this.setAttribute("uv",new qe(p,2));function x(){for(let S=0;S<t;S++)f(S);f(r===!1?t:0),_(),g()}function f(S){u=e.getPointAt(S/t,u);let v=o.normals[S],E=o.binormals[S];for(let M=0;M<=s;M++){let y=M/s*Math.PI*2,b=Math.sin(y),C=-Math.cos(y);c.x=C*v.x+b*E.x,c.y=C*v.y+b*E.y,c.z=C*v.z+b*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let v=1;v<=s;v++){let E=(s+1)*(S-1)+(v-1),M=(s+1)*S+(v-1),y=(s+1)*S+v,b=(s+1)*(S-1)+v;m.push(E,M,b),m.push(M,y,b)}}function _(){for(let S=0;S<=t;S++)for(let v=0;v<=s;v++)l.x=S/t,l.y=v/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function So(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(D0(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(D0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ni(i){let e={};for(let t=0;t<i.length;t++){let n=So(i[t]);for(let s in n)e[s]=n[s]}return e}function D0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function iv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Dg={clone:So,merge:ni},sv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sv,this.fragmentShader=rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=iv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Nu=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ei=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yt=class extends ei{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Du=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Uu=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _l(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ov(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function U0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function av(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var ws=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fu=class extends ws{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sf,endingEnd:sf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rf:r=e,a=2*t-n;break;case of:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rf:o=e,c=2*n-t;break;case of:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,f=x*m,g=-d*f+2*d*x-d*m,_=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*m+1,S=(-1-p)*f+(1.5+p)*x+.5*m,v=p*f-p*x;for(let E=0;E!==a;++E)r[E]=g*o[u+E]+_*o[l+E]+S*o[c+E]+v*o[h+E];return r}},Ou=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Bu=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zu=class extends ws{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(n-t)/(s-t),x=1-m;for(let f=0;f!==a;++f)r[f]=o[l+f]*x+o[c+f]*m;return r}let d=a*2,p=e-1;for(let m=0;m!==a;++m){let x=o[l+m],f=o[c+m],g=p*d+m*2,_=h[g],S=h[g+1],v=e*d+m*2,E=u[v],M=u[v+1],y=cv(n,t,_,E,s);r[m]=Ug(y,x,S,M,f)}return r}};function Ug(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cv(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ug(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=lv(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var yi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=br(t,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:br(e.times,Array),values:br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_l(e.settings)&&(n.settings={inTangents:br(e.settings.inTangents,Array),outTangents:br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case fu:t=this.InterpolantFactoryMethodSmooth;break;case nf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return fu;case this.InterpolantFactoryMethodBezier:return nf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_l(this.settings)&&(F0(this.settings.inTangents,e),F0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_l(this.settings)&&(O0(this.settings.inTangents,e),O0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ot("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Y1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[p+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_l(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function F0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function O0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=no;var rr=class extends yi{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=to;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var or=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};or.prototype.ValueTypeName="number";var ku=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ct.slerpFlat(r,0,o,l-a,o,l,c);return r}},ar=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ku(this.times,this.values,this.getValueSize(),e)}};ar.prototype.ValueTypeName="quaternion";ar.prototype.InterpolantFactoryMethodSmooth=void 0;var lr=class extends yi{constructor(e,t,n){super(e,t,n)}};lr.prototype.ValueTypeName="string";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=to;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends yi{constructor(e,t,n,s){super(e,t,n,s)}};Rr.prototype.ValueTypeName="vector";var Xl=class{constructor(e="",t=-1,n=[],s=mg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=hs(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hv(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(yi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=ov(c);c=U0(c,1,u),l=U0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new or(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function uv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return or;case"vector":case"vector2":case"vector3":case"vector4":return Rr;case"color":return Wl;case"quaternion":return ar;case"bool":case"boolean":return rr;case"string":return lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function hv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=uv(i.type);if(i.times===void 0){let n=[],s=[];av(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),_l(i.settings)&&(t.settings={inTangents:br(i.settings.inTangents,Float32Array),outTangents:br(i.settings.outTangents,Float32Array)}),t}var Ss={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(B0(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!B0(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function B0(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fg=new Ta,As=class{constructor(e){this.manager=e!==void 0?e:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};As.DEFAULT_MATERIAL_NAME="__DEFAULT";var er={},hf=class extends Error{constructor(e,t){super(e),this.response=t}},wa=class extends As{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ss.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(er[e]!==void 0){er[e].push({onLoad:t,onProgress:n,onError:s});return}er[e]=[],er[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=er[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0,x=0,f=new ReadableStream({start(g){_();function _(){h.read().then(({done:S,value:v})=>{if(S)g.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let M=0,y=u.length;M<y;M++){let b=u[M];b.onProgress&&b.onProgress(E)}g.enqueue(v),_()}},S=>{g.error(S)})}}});return new Response(f)}else throw new hf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return l.arrayBuffer().then(m=>p.decode(m))}}}).then(l=>{Ss.add(`file:${e}`,l);let u=er[e];delete er[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=er[e];if(u===void 0)throw this.manager.itemError(e),l;delete er[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var sa=new WeakMap,Hu=class extends As{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ss.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=sa.get(o);h===void 0&&(h=[],sa.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=ha("img");function c(){u(),t&&t(this);let h=sa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}sa.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ss.remove(`image:${e}`);let d=sa.get(this)||[];for(let p=0;p<d.length;p++){let m=d[p];m.onError&&m.onError(h)}sa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ss.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var uo=class extends As{constructor(e){super(e)}load(e,t,n,s){let r=new Pn,o=new Hu(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ho=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ql=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qd=new pt,z0=new N,k0=new N,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;z0.setFromMatrixPosition(e.matrixWorld),t.position.copy(z0),k0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(k0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ua||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uu=new N,hu=new Ct,ys=new N,Yl=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uu,hu,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,ys.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(uu,hu,ys),ys.x===1&&ys.y===1&&ys.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,hu,ys.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mr=new N,H0=new ge,V0=new ge,Rn=class extends Yl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=io*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return io*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,H0,V0),t.subVectors(V0,H0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},df=class extends Aa{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=io*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},$l=class extends ho{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new df}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ff=class extends Aa{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},fo=class extends ho{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ff}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},po=class extends Yl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pf=class extends Aa{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new pf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ef=new WeakMap,Zl=class extends As{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ss.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{ef.has(o)===!0?(s&&s(ef.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ss.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ef.set(c,l),Ss.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ss.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=-90,oa=1,Cr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(ra,oa,e,t);s.layers=this.layers,this.add(s);let r=new Rn(ra,oa,e,t);r.layers=this.layers,this.add(r);let o=new Rn(ra,oa,e,t);o.layers=this.layers,this.add(o);let a=new Rn(ra,oa,e,t);a.layers=this.layers,this.add(a);let c=new Rn(ra,oa,e,t);c.layers=this.layers,this.add(c);let l=new Rn(ra,oa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vu=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var $f="\\[\\]\\.:\\/",dv=new RegExp("["+$f+"]","g"),Zf="[^"+$f+"]",fv="[^"+$f.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Zf),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),_v=new RegExp("^"+pv+mv+gv+xv+"$"),vv=["material","materials","bones","map"],du=["__proto__","constructor","prototype"],mf=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(e){let t=_v.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(du.includes(n)||du.includes(t.objectIndex)||du.includes(s)||du.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=mf;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aT=new Float32Array(1);var G0=new pt,Kl=class{constructor(e,t,n=0,s=1/0){this.ray=new wr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return G0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(G0),this}intersectObject(e,t=!0,n=[]){return gf(e,this,n,t),n.sort(W0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gf(e[s],this,n,t);return n.sort(W0),n}};function W0(i,e){return i.distance-e.distance}function gf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gf(r[o],e,t,!0)}}var xf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Kf(i,e,t,n){let s=yv(n);switch(t){case Uf:return i*e;case Yu:return i*e/s.components*s.byteLength;case $u:return i*e/s.components*s.byteLength;case Pr:return i*e*2/s.components*s.byteLength;case Zu:return i*e*2/s.components*s.byteLength;case Ff:return i*e*3/s.components*s.byteLength;case $i:return i*e*4/s.components*s.byteLength;case Ku:return i*e*4/s.components*s.byteLength;case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ic:case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ju:case eh:return Math.max(i,16)*Math.max(e,8)/4;case Ju:case Qu:return Math.max(i,8)*Math.max(e,8)/2;case th:case nh:case sh:case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ih:case rc:case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sh:case Mh:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oc:case wh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yv(i){switch(i){case Si:case Pf:return{byteLength:1,components:1};case Pa:case Lf:case Ni:return{byteLength:2,components:1};case Xu:case qu:return{byteLength:2,components:4};case us:case Wu:case ti:return{byteLength:4,components:1};case Nf:case Df:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sx(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mv(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let m=1;m<d.length;m++){let x=d[p],f=d[m];f.start<=x.start+x.count+1?x.count=Math.max(x.count,f.start+f.count-x.start):(++p,d[p]=f)}d.length=p+1;for(let m=0,x=d.length;m<x;m++){let f=d[m];i.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:o,update:a}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ev=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ay=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ly=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cy=`#ifdef USE_GRADIENTMAP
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
}`,uy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,py=`#ifdef USE_ANISOTROPY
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
#endif`,my=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vy=`PhysicalMaterial material;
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
#endif`,yy=`uniform sampler2D dfgLUT;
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
}`,Sy=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ly=`#if defined( USE_POINTS_UV )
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
#endif`,Ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xy=`#ifdef USE_NORMALMAP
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
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,aS=`float getShadowMask() {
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
}`,lS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cS=`#ifdef USE_SKINNING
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
#endif`,uS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hS=`#ifdef USE_SKINNING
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
#endif`,dS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gS=`#ifdef USE_TRANSMISSION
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
#endif`,xS=`#ifdef USE_TRANSMISSION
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
#endif`,_S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,MS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bS=`uniform sampler2D t2D;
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
}`,ES=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TS=`uniform float backgroundBlurriness;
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
}`,wS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`#include <common>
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
}`,CS=`#if DEPTH_PACKING == 3200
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
}`,IS=`#define DISTANCE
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
}`,PS=`#define DISTANCE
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,NS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`uniform float scale;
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
}`,US=`uniform vec3 diffuse;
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
}`,FS=`#include <common>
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
}`,OS=`uniform vec3 diffuse;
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
}`,BS=`#define LAMBERT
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
}`,zS=`#define LAMBERT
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
}`,kS=`#define MATCAP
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
}`,HS=`#define MATCAP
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
}`,VS=`#define NORMAL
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
}`,GS=`#define NORMAL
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
}`,WS=`#define PHONG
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
}`,XS=`#define PHONG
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
}`,qS=`#define STANDARD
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
}`,YS=`#define STANDARD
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
}`,$S=`#define TOON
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
}`,ZS=`#define TOON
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
}`,KS=`uniform float size;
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
}`,JS=`uniform vec3 diffuse;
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
}`,jS=`#include <common>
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
}`,QS=`uniform vec3 color;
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
}`,eM=`uniform float rotation;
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
}`,tM=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:bv,alphahash_pars_fragment:Ev,alphamap_fragment:Tv,alphamap_pars_fragment:wv,alphatest_fragment:Av,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Iv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:Nv,beginnormal_vertex:Dv,bsdfs:Uv,iridescence_fragment:Fv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:Bv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Hv,color_fragment:Vv,color_pars_fragment:Gv,color_pars_vertex:Wv,color_vertex:Xv,common:qv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:$v,displacementmap_vertex:Zv,emissivemap_fragment:Kv,emissivemap_pars_fragment:Jv,colorspace_fragment:jv,colorspace_pars_fragment:Qv,envmap_fragment:ey,envmap_common_pars_fragment:ty,envmap_pars_fragment:ny,envmap_pars_vertex:iy,envmap_physical_pars_fragment:py,envmap_vertex:sy,fog_vertex:ry,fog_pars_vertex:oy,fog_fragment:ay,fog_pars_fragment:ly,gradientmap_pars_fragment:cy,lightmap_pars_fragment:uy,lights_lambert_fragment:hy,lights_lambert_pars_fragment:dy,lights_pars_begin:fy,lights_toon_fragment:my,lights_toon_pars_fragment:gy,lights_phong_fragment:xy,lights_phong_pars_fragment:_y,lights_physical_fragment:vy,lights_physical_pars_fragment:yy,lights_fragment_begin:Sy,lights_fragment_maps:My,lights_fragment_end:by,lightprobes_pars_fragment:Ey,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ay,logdepthbuf_vertex:Ry,map_fragment:Cy,map_pars_fragment:Iy,map_particle_fragment:Py,map_particle_pars_fragment:Ly,metalnessmap_fragment:Ny,metalnessmap_pars_fragment:Dy,morphinstance_vertex:Uy,morphcolor_vertex:Fy,morphnormal_vertex:Oy,morphtarget_pars_vertex:By,morphtarget_vertex:zy,normal_fragment_begin:ky,normal_fragment_maps:Hy,normal_pars_fragment:Vy,normal_pars_vertex:Gy,normal_vertex:Wy,normalmap_pars_fragment:Xy,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Zy,opaque_fragment:Ky,packing:Jy,premultiplied_alpha_fragment:jy,project_vertex:Qy,dithering_fragment:eS,dithering_pars_fragment:tS,roughnessmap_fragment:nS,roughnessmap_pars_fragment:iS,shadowmap_pars_fragment:sS,shadowmap_pars_vertex:rS,shadowmap_vertex:oS,shadowmask_pars_fragment:aS,skinbase_vertex:lS,skinning_pars_vertex:cS,skinning_vertex:uS,skinnormal_vertex:hS,specularmap_fragment:dS,specularmap_pars_fragment:fS,tonemapping_fragment:pS,tonemapping_pars_fragment:mS,transmission_fragment:gS,transmission_pars_fragment:xS,uv_pars_fragment:_S,uv_pars_vertex:vS,uv_vertex:yS,worldpos_vertex:SS,background_vert:MS,background_frag:bS,backgroundCube_vert:ES,backgroundCube_frag:TS,cube_vert:wS,cube_frag:AS,depth_vert:RS,depth_frag:CS,distance_vert:IS,distance_frag:PS,equirect_vert:LS,equirect_frag:NS,linedashed_vert:DS,linedashed_frag:US,meshbasic_vert:FS,meshbasic_frag:OS,meshlambert_vert:BS,meshlambert_frag:zS,meshmatcap_vert:kS,meshmatcap_frag:HS,meshnormal_vert:VS,meshnormal_frag:GS,meshphong_vert:WS,meshphong_frag:XS,meshphysical_vert:qS,meshphysical_frag:YS,meshtoon_vert:$S,meshtoon_frag:ZS,points_vert:KS,points_frag:JS,shadow_vert:jS,shadow_frag:QS,sprite_vert:eM,sprite_frag:tM},Mo=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:So(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:xo});r.uniforms.tEquirect.value=t;let o=new zt(s,r),a=t.minFilter;return t.minFilter===Is&&(t.minFilter=In),new Cr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new zt(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ur||e.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Og(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nh(i,e,t){return new Mo(i,{minFilter:Is,generateMipmaps:e,type:Ni,colorSpace:hi,depthBuffer:t})}function Da(i,e,t){return new Qn({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:mn,blending:xo,depthTest:!1,depthWrite:!1})}function Og(i){return Da(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bg(i){return Da(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nM=256,zg=256,iM=512,Qf=class{constructor(e){this._cubeMapGenerator=new Lh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lc(6/r),16),nM),a=Math.min(2*o,zg),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Nh(o,!1,!1),n.texture.minFilter=In);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sM());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ur||e.mapping===Ir?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(lc(s),zg),iM);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function sM(){return Da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ns={basic:{uniforms:ni([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:ni([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:ni([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:ni([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:ni([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Be(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:ni([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:ni([Ve.points,Ve.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:ni([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:ni([Ve.common,Ve.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:ni([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:ni([Ve.sprite,Ve.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:ni([Ve.common,Ve.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:ni([Ve.lights,Ve.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ns.physical={uniforms:ni([Ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ih={r:0,b:0,g:0},rM=new pt,rx=new ft;rx.set(-1,0,0,0,1,0,0,0,1);function oM(i,e,t,n,s,r){let o=new Be(0),a=s===!0?0:1,c,l,u=null,h=0,d=null,p=new WeakMap,m=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let y=M.mapping;(y===ur||y===Ir||y===jl||y===Ql)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=f(E):M=e.get(M)}return M}function f(E){let M=E.background,y=p.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(E,y));let b=E.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==b){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Qf(i)),y.renderTarget=m.fromTexture(M,b,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(E){let M=!1,y=x(E);y===null?S(o,a):y&&y.isColor&&(S(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,M){let y=x(M);y&&y.isCubeTexture?(l===void 0&&(l=new zt(new at(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:So(Ns.backgroundCube.uniforms),vertexShader:Ns.backgroundCube.vertexShader,fragmentShader:Ns.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rM.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rx),l.material.toneMapped=St.getTransfer(y.colorSpace)!==Ot,(u!==y||h!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new zt(new qt(2,2),new Qn({name:"BackgroundMaterial",uniforms:So(Ns.background.uniforms),vertexShader:Ns.background.vertexShader,fragmentShader:Ns.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=St.getTransfer(y.colorSpace)!==Ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function S(E,M){E.getRGB(Ih,Yf(i)),t.buffers.color.setClear(Ih.r,Ih.g,Ih.b,M,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:g,addToRenderList:_,dispose:v}}function aM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,z,F,k,G){let K=!1,q=h(D,k,F,z);r!==q&&(r=q,l(r.object)),K=p(D,k,F,G),K&&m(D,k,F,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(D,z,F,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,z,F,k){let G=k.wireframe===!0,K=n[z.id];K===void 0&&(K={},n[z.id]=K);let q=D.isInstancedMesh===!0?D.id:0,ie=K[q];ie===void 0&&(ie={},K[q]=ie);let ne=ie[F.id];ne===void 0&&(ne={},ie[F.id]=ne);let $=ne[G];return $===void 0&&($=d(c()),ne[G]=$),$}function d(D){let z=[],F=[],k=[];for(let G=0;G<t;G++)z[G]=0,F[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:k,object:D,attributes:{},index:null}}function p(D,z,F,k){let G=r.attributes,K=z.attributes,q=0,ie=F.getAttributes();for(let ne in ie)if(ie[ne].location>=0){let xe=G[ne],Me=K[ne];if(Me===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),xe===void 0||xe.attribute!==Me||Me&&xe.data!==Me.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function m(D,z,F,k){let G={},K=z.attributes,q=0,ie=F.getAttributes();for(let ne in ie)if(ie[ne].location>=0){let xe=K[ne];xe===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor));let Me={};Me.attribute=xe,xe&&xe.data&&(Me.data=xe.data),G[ne]=Me,q++}r.attributes=G,r.attributesNum=q,r.index=k}function x(){let D=r.newAttributes;for(let z=0,F=D.length;z<F;z++)D[z]=0}function f(D){g(D,0)}function g(D,z){let F=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;F[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),G[D]!==z&&(i.vertexAttribDivisor(D,z),G[D]=z)}function _(){let D=r.newAttributes,z=r.enabledAttributes;for(let F=0,k=z.length;F<k;F++)z[F]!==D[F]&&(i.disableVertexAttribArray(F),z[F]=0)}function S(D,z,F,k,G,K,q){q===!0?i.vertexAttribIPointer(D,z,F,G,K):i.vertexAttribPointer(D,z,F,k,G,K)}function v(D,z,F,k){x();let G=k.attributes,K=F.getAttributes(),q=z.defaultAttributeValues;for(let ie in K){let ne=K[ie];if(ne.location>=0){let $=G[ie];if($===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let xe=$.normalized,Me=$.itemSize,et=e.get($);if(et===void 0)continue;let ee=et.buffer,Re=et.type,Ne=et.bytesPerElement,Ye=Re===i.INT||Re===i.UNSIGNED_INT||$.gpuType===Wu;if($.isInterleavedBufferAttribute){let we=$.data,Ge=we.isInterleavedBuffer===!0?we.stride:we.itemSize,st=$.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ze=0;ze<ne.locationSize;ze++)g(ne.location+ze,we.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ze=0;ze<ne.locationSize;ze++)f(ne.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ze=0;ze<ne.locationSize;ze++)S(ne.location+ze,Me/ne.locationSize,Re,xe,Ge*Ne,(st+Me/ne.locationSize*ze)*Ne,Ye)}else{if($.isInstancedBufferAttribute){for(let we=0;we<ne.locationSize;we++)g(ne.location+we,$.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let we=0;we<ne.locationSize;we++)f(ne.location+we);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let we=0;we<ne.locationSize;we++)S(ne.location+we,Me/ne.locationSize,Re,xe,Me*Ne,Me/ne.locationSize*we*Ne,Ye)}}else if(q!==void 0){let xe=q[ie];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(ne.location,xe);break;case 3:i.vertexAttrib3fv(ne.location,xe);break;case 4:i.vertexAttrib4fv(ne.location,xe);break;default:i.vertexAttrib1fv(ne.location,xe)}}}}_()}function E(){C();for(let D in n){let z=n[D];for(let F in z){let k=z[F];for(let G in k){let K=k[G];for(let q in K)u(K[q].object),delete K[q];delete k[G]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let z=n[D.id];for(let F in z){let k=z[F];for(let G in k){let K=k[G];for(let q in K)u(K[q].object),delete K[q];delete k[G]}}delete n[D.id]}function y(D){for(let z in n){let F=n[z];for(let k in F){let G=F[k];if(G[D.id]===void 0)continue;let K=G[D.id];for(let q in K)u(K[q].object),delete K[q];delete G[D.id]}}}function b(D){for(let z in n){let F=n[z],k=D.isInstancedMesh===!0?D.id:0,G=F[k];if(G!==void 0){for(let K in G){let q=G[K];for(let ie in q)u(q[ie].object),delete q[ie];delete G[K]}delete F[k],Object.keys(F).length===0&&delete n[z]}}}function C(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:f,disableUnusedAttributes:_}}function lM(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let p=0;p<u;p++)d+=l[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cM(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==$i&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Si&&y!==ti&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:M}}function uM(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ls,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let m=h.clippingPlanes,x=h.clipIntersection,f=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!f)r?u(null):l();else{let _=r?0:n,S=_*4,v=g.clippingState||null;c.value=v,v=u(m,d,S,p);for(let E=0;E!==S;++E)v[E]=t[E];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,m){let x=h!==null?h.length:0,f=null;if(x!==0){if(f=c.value,m!==!0||f===null){let g=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<g)&&(f=new Float32Array(g));for(let S=0,v=p;S!==x;++S,v+=4)o.copy(h[S]).applyMatrix4(_,a),o.normal.toArray(f,v),f[v+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}var kg=256,hM=3,dM=20,ox=256,ax=16,fM=3,pM=new N,mM=new Be,Lr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=pM}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(mM));let f=new Cr(n,s,u);return f.position.copy(a),f.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kg,lc(e))}_fromTexture(e,t){e.mapping===ur||e.mapping===Ir?this._setSize(e.image.length===0?kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nh(e,!1,!1),n=Math.log2(e)-hM;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=gM(),this._integrationMaterial=xM());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ax);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fM)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(ox*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_M());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function gM(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ox}u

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
	`)}function xM(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ax}},`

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
	`)}function _M(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dM}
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
	`)}function vM(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===jl||p===Ql)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Mo(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,m=p===jl||p===Ql,x=p===ur||p===Ir;if(m||x){let f=t.get(d),g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Lr(i)),f=m?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new Lr(i)),f=m?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function a(d,p){return p===jl?d.mapping=ur:p===Ql&&(d.mapping=Ir),d}function c(d){let p=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&p++;return p===m}function l(d){let p=d.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function yM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Wi("WebGLRenderer: "+n+" extension not supported."),s}}}function SM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let f in m.attributes)e.remove(m.attributes[f]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let f in x)e.update(x[f],i.ARRAY_BUFFER)}function h(m){let x=m.index,f=m.attributes.position,g=0;if(f===void 0)return;let _=x!==null?x.count:f.count-1,S=f.count>=65535?_a:xa,v=new S(Math.ceil(_/3)*6,1),E=v.array;if(x!==null){let y=x.array;g=x.version;for(let b=0,C=0;b<_;b+=3){let w=y[b+0],D=y[b+1],z=y[b+2];E[C++]=w,E[C++]=D,E[C++]=D,E[C++]=z,E[C++]=z,E[C++]=w}}else{g=f.version;for(let y=0,b=0;y<_;y+=3){let C=y+0,w=y+1,D=y+2;E[b++]=C,E[b++]=w,E[b++]=w,E[b++]=D,E[b++]=D,E[b++]=C}}v.version=g;let M=r.get(m);M&&e.remove(M),r.set(m,v)}function d(m){let x=r.get(m);if(x){let f=m.index;f!==null&&x.version<f.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:d,dispose:p}}function MM(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function l(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let x=0;for(let f=0;f<p;f++)x+=d[f];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function bM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function EM(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let C=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*E*4*h),y=new Tl(M,v,E,h);y.type=ti,y.needsUpdate=!0;let b=S*4;for(let w=0;w<h;w++){let D=f[w],z=g[w],F=_[w],k=v*E*4*w;for(let G=0;G<D.count;G++){let K=G*b;p===!0&&(s.fromBufferAttribute(D,G),M[k+K+0]=s.x,M[k+K+1]=s.y,M[k+K+2]=s.z,M[k+K+3]=0),m===!0&&(s.fromBufferAttribute(z,G),M[k+K+4]=s.x,M[k+K+5]=s.y,M[k+K+6]=s.z,M[k+K+7]=0),x===!0&&(s.fromBufferAttribute(F,G),M[k+K+8]=s.x,M[k+K+9]=s.y,M[k+K+10]=s.z,M[k+K+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:y,size:new ge(v,E)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function TM(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var wM={[Ef]:"LINEAR_TONE_MAPPING",[Tf]:"REINHARD_TONE_MAPPING",[wf]:"CINEON_TONE_MAPPING",[Jl]:"ACES_FILMIC_TONE_MAPPING",[Rf]:"AGX_TONE_MAPPING",[Cf]:"NEUTRAL_TONE_MAPPING",[Af]:"CUSTOM_TONE_MAPPING"};function AM(i,e,t,n,s,r){let o=new Ci(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new ut;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let h=new Nu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new zt(u,h),p=new po(-1,1,1,-1,0,1),m=null,x=null,f=!1,g,_=null,S=[],v=!1,E=performance.now();this.setSize=function(M,y){o.setSize(M,y),a!==null&&a.setSize(M,y),c!==null&&c.setSize(M,y);for(let b=0;b<S.length;b++){let C=S[b];C.setSize&&C.setSize(M,y)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let y=o.width,b=o.height;S.length>0&&a===null&&(a=new Ci(y,b,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),c=new Ci(y,b,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&S.some(w=>w.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new sr(y,b),r===!0&&(l.format=Ps,l.type=yo)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let w=0;w<S.length;w++){let D=S[w];D.setSize&&D.setSize(y,b),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,y){if(f||M.toneMapping===Cs&&S.length===0)return!1;if(_=y,y!==null){let b=y.width,C=y.height;(o.width!==b||o.height!==C)&&this.setSize(b,C)}return v===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Cs,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=g,f=!0;let y=performance.now(),b=(y-E)/1e3;E=y;let C=o,w=a;for(let D=0;D<S.length;D++){let z=S[D];z.enabled!==!1&&(z.render(M,w,C,b),z.needsSwap!==!1&&(C=w,w=w===a?c:a))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,h.defines={},St.getTransfer(m)===Ot&&(h.defines.SRGB_TRANSFER="");let D=wM[x];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(d,p),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var lx=new Pn,cx=new sr(1,1),ux=new Ll(1),hx=new Tl,dx=new Eu,fx=new Pl,Hg=[],Vg=[],Gg=new Float32Array(16),Wg=new Float32Array(9),Xg=new Float32Array(4);function Ua(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Hg[s];if(r===void 0&&(r=new Float32Array(s),Hg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uh(i,e){let t=Vg[e];t===void 0&&(t=new Int32Array(e),Vg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function RM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function CM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2fv(this.addr,e),Nn(t,e)}}function IM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;i.uniform3fv(this.addr,e),Nn(t,e)}}function PM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4fv(this.addr,e),Nn(t,e)}}function LM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Xg.set(n),i.uniformMatrix2fv(this.addr,!1,Xg),Nn(t,n)}}function NM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Wg.set(n),i.uniformMatrix3fv(this.addr,!1,Wg),Nn(t,n)}}function DM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Ln(t,n))return;Gg.set(n),i.uniformMatrix4fv(this.addr,!1,Gg),Nn(t,n)}}function UM(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function FM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2iv(this.addr,e),Nn(t,e)}}function OM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3iv(this.addr,e),Nn(t,e)}}function BM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4iv(this.addr,e),Nn(t,e)}}function zM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;i.uniform2uiv(this.addr,e),Nn(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;i.uniform3uiv(this.addr,e),Nn(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;i.uniform4uiv(this.addr,e),Nn(t,e)}}function Fh(i){return i.version===0&&(i.compareFunction=kf,i.needsUpdate=!0),i}function GM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fh(cx):r=lx,t.setTexture2D(e||r,s)}function WM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dx,s)}function XM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fh(ux):r=fx,t.setTextureCube(e||r,s)}function qM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||hx,s)}function YM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return IM;case 35666:return PM;case 35674:return LM;case 35675:return NM;case 35676:return DM;case 5124:case 35670:return UM;case 35667:case 35671:return FM;case 35668:case 35672:return OM;case 35669:case 35673:return BM;case 5125:return zM;case 36294:return kM;case 36295:return HM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return GM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}function $M(i,e){i.uniform1fv(this.addr,e)}function ZM(i,e){let t=Ua(e,this.size,2);i.uniform2fv(this.addr,t)}function KM(i,e){let t=Ua(e,this.size,3);i.uniform3fv(this.addr,t)}function JM(i,e){let t=Ua(e,this.size,4);i.uniform4fv(this.addr,t)}function jM(i,e){let t=Ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function QM(i,e){let t=Ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function eb(i,e){let t=Ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tb(i,e){i.uniform1iv(this.addr,e)}function nb(i,e){i.uniform2iv(this.addr,e)}function ib(i,e){i.uniform3iv(this.addr,e)}function sb(i,e){i.uniform4iv(this.addr,e)}function rb(i,e){i.uniform1uiv(this.addr,e)}function ob(i,e){i.uniform2uiv(this.addr,e)}function ab(i,e){i.uniform3uiv(this.addr,e)}function lb(i,e){i.uniform4uiv(this.addr,e)}function cb(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fh(cx):o=lx;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ub(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dx,r[o])}function hb(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fh(ux):o=fx;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function db(i,e,t){let n=this.cache,s=e.length,r=Uh(t,s);Ln(n,r)||(i.uniform1iv(this.addr,r),Nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||hx,r[o])}function fb(i){switch(i){case 5126:return $M;case 35664:return ZM;case 35665:return KM;case 35666:return JM;case 35674:return jM;case 35675:return QM;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return sb;case 5125:return rb;case 36294:return ob;case 36295:return ab;case 36296:return lb;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return hb;case 36289:case 36303:case 36311:case 36292:return db}}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=YM(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fb(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jf=/(\w+)(\])?(\[|\.)?/g;function qg(i,e){i.seq.push(e),i.map[e.id]=e}function pb(i,e,t){let n=i.name,s=n.length;for(Jf.lastIndex=0;;){let r=Jf.exec(n),o=Jf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){qg(t,l===void 0?new ep(a,i,e):new tp(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new np(a),qg(t,h)),t=h}}}var Na=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);pb(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mb=37297,gb=0;function xb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $g=new ft;function _b(i){St._getMatrix($g,St.workingColorSpace,i);let e=`mat3( ${$g.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case bl:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xb(i.getShaderSource(e),a)}else return r}function vb(i,e){let t=_b(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yb={[Ef]:"Linear",[Tf]:"Reinhard",[wf]:"Cineon",[Jl]:"ACESFilmic",[Rf]:"AgX",[Cf]:"Neutral",[Af]:"Custom"};function Sb(i,e){let t=yb[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new N;function Mb(){St.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function Eb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uc(i){return i!==""}function Kg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(i){return i.replace(wb,Ab)}function Ab(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(i){return i.replace(Rb,Cb)}function Cb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ib={[go]:"SHADOWMAP_TYPE_PCF",[Ra]:"SHADOWMAP_TYPE_VSM"};function Pb(i){return Ib[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lb={[Ir]:"ENVMAP_MODE_REFRACTION"};function Nb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Db={[bf]:"ENVMAP_BLENDING_MULTIPLY",[dg]:"ENVMAP_BLENDING_MIX",[fg]:"ENVMAP_BLENDING_ADD"};function Ub(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Db[i.combine]||"ENVMAP_BLENDING_NONE"}function Fb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Pb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Nb(t),h=Ub(t),d=bb(t),p=Eb(r),m=s.createProgram(),x,f,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(uc).join(`
`),f.length>0&&(f+=`
`)):(x=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),f=[Qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?dt.tonemapping_pars_fragment:"",t.toneMapping!==Cs?Sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,vb("linearToOutputTexel",t.outputColorSpace),Mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uc).join(`
`)),o=ip(o),o=Kg(o,t),o=Jg(o,t),a=ip(a),a=Kg(a,t),a=Jg(a,t),o=jg(o),a=jg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=g+x+o,S=g+f+a,v=Yg(s,s.VERTEX_SHADER,_),E=Yg(s,s.FRAGMENT_SHADER,S);s.attachShader(m,v),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",k=D.trim(),G=z.trim(),K=F.trim(),q=!0,ie=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,E);else{let ne=Zg(s,v,"vertex"),$=Zg(s,E,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+k+`
`+ne+`
`+$)}else k!==""?Qe("WebGLProgram: Program Info Log:",k):(G===""||K==="")&&(ie=!1);ie&&(w.diagnostics={runnable:q,programLog:k,vertexShader:{log:G,prefix:x},fragmentShader:{log:K,prefix:f}})}s.deleteShader(v),s.deleteShader(E),y=new Na(s,m),b=Tb(s,m)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,mb)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=E,this}var Ob=0,sp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rp(e),t.set(e,n)),n}},rp=class{constructor(e){this.id=Ob++,this.code=e,this.usedTimes=0}};function Bb(i){return i===Pr||i===rc||i===oc}function zb(i,e,t,n,s,r){let o=new pa,a=new sp,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,C,w,D,z){let F=w.fog,k=D.geometry,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=e.get(y.envMap||G,K),ie=d[y.type],ne=n.precision;y.precision!==null&&(ne=n.getMaxPrecision(y.precision),ne!==y.precision&&Qe("WebGLProgram.getParameters:",y.precision,"not supported, using",ne,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,xe=$!==void 0?$.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let et,ee,Re,Ne;if(ie){let ke=Ns[ie];et=ke.vertexShader,ee=ke.fragmentShader}else{et=y.vertexShader,ee=y.fragmentShader;let ke=a.getVertexShaderStage(y),vt=a.getFragmentShaderStage(y);a.update(y,ke,vt),Re=ke.id,Ne=vt.id}let Ye=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,st=D.isBatchedMesh===!0,ze=!!y.map,tt=!!y.matcap,_t=!!q,_e=_t&&q.isPMREMTexture===!0,R=!!y.aoMap,O=!!y.lightMap,V=!!y.bumpMap&&y.wireframe===!1,H=!!y.normalMap,Y=!!y.displacementMap,te=!!y.emissiveMap,le=!!y.metalnessMap,de=!!y.roughnessMap,fe=y.anisotropy>0,L=y.clearcoat>0,ce=y.diffuseRoughness>0,ue=y.dispersion>0,me=y.retroreflectivity>0,Z=y.iridescence>0,ve=y.sheen>0,ae=y.transmission>0,Ee=fe&&!!y.anisotropyMap,I=L&&!!y.clearcoatMap,T=L&&!!y.clearcoatNormalMap,X=L&&!!y.clearcoatRoughnessMap,he=ce&&!!y.diffuseRoughnessMap,pe=Z&&!!y.iridescenceMap,Ae=Z&&!!y.iridescenceThicknessMap,Ie=ve&&!!y.sheenColorMap,Q=ve&&!!y.sheenRoughnessMap,se=!!y.specularMap,Te=!!y.specularColorMap,We=!!y.specularIntensityMap,U=ae&&!!y.transmissionMap,re=ae&&!!y.thicknessMap,ye=!!y.gradientMap,Ce=!!y.alphaMap,De=y.alphaTest>0,Oe=!!y.alphaHash,rt=!!y.extensions,be=Cs;y.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(be=i.toneMapping);let gt=_e?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,je={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:et,fragmentShader:ee,defines:y.defines,customVertexShaderID:Re,customFragmentShaderID:Ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ne,batching:st,batchingColor:st&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:Ye===null?i.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ze,matcap:tt,envMap:_t,envMapMode:_t&&q.mapping,envMapPMREM:_e,envMapMaxLod:_e?gt.length-1:null,envMapSize:_e?gt[0].width:null,aoMap:R,lightMap:O,bumpMap:V,normalMap:H,displacementMap:Y,emissiveMap:te,normalMapObjectSpace:H&&y.normalMapType===xg,normalMapTangentSpace:H&&y.normalMapType===Ah,packedNormalMap:H&&y.normalMapType===Ah&&Bb(y.normalMap.format),metalnessMap:le,roughnessMap:de,anisotropy:fe,anisotropyMap:Ee,clearcoat:L,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:ce,diffuseRoughnessMap:he,dispersion:ue,retroreflection:me,iridescence:Z,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:ve,sheenColorMap:Ie,sheenRoughnessMap:Q,specularMap:se,specularColorMap:Te,specularIntensityMap:We,transmission:ae,transmissionMap:U,thicknessMap:re,gradientMap:ye,opaque:y.transparent===!1&&y.blending===Ca&&y.alphaToCoverage===!1,alphaMap:Ce,alphaTest:De,alphaHash:Oe,combine:y.combine,mapUv:ze&&p(y.map.channel),aoMapUv:R&&p(y.aoMap.channel),lightMapUv:O&&p(y.lightMap.channel),bumpMapUv:V&&p(y.bumpMap.channel),normalMapUv:H&&p(y.normalMap.channel),displacementMapUv:Y&&p(y.displacementMap.channel),emissiveMapUv:te&&p(y.emissiveMap.channel),metalnessMapUv:le&&p(y.metalnessMap.channel),roughnessMapUv:de&&p(y.roughnessMap.channel),anisotropyMapUv:Ee&&p(y.anisotropyMap.channel),clearcoatMapUv:I&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(y.sheenRoughnessMap.channel),specularMapUv:se&&p(y.specularMap.channel),specularColorMapUv:Te&&p(y.specularColorMap.channel),specularIntensityMapUv:We&&p(y.specularIntensityMap.channel),transmissionMapUv:U&&p(y.transmissionMap.channel),thicknessMapUv:re&&p(y.thicknessMap.channel),alphaMapUv:Ce&&p(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(H||fe),vertexNormals:!!k.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(ze||Ce),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||k.attributes.normal===void 0&&H===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:ze&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:te&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yt,flipSided:y.side===mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function x(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)b.push(C),b.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(f(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function f(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let b=d[y.type],C;if(b){let w=Ns[b];C=Dg.clone(w.uniforms)}else C=y.uniforms;return C}function S(y,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new Fb(i,b,y,s),l.push(C),u.set(b,C)),C}function v(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:M}}function kb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Hb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tx(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,m,x,f,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:p,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:f,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=m,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=f,_.group=g),e++,_}function c(d,p,m,x,f,g,_){_.reversedDepth===!0&&(f=-f);let S=a(d,p,m,x,f,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function l(d,p,m,x,f,g){let _=a(d,p,m,x,f,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,p){t.length>1&&t.sort(d||Hb),n.length>1&&n.sort(p||ex),s.length>1&&s.sort(p||ex)}function h(){for(let d=e,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function Vb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tx,i.set(n,[o])):s>=r.length?(o=new tx,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Be};break;case"SpotLight":t={position:new N,direction:new N,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Wb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xb=0;function qb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yb(i){let e=new Gb,t=Wb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new pt,o=new pt;function a(l){let u=0,h=0,d=0,p=0,m=0,x=0,f=0,g=0,_=0,S=0,v=0,E=0,M=0,y=0,b=0,C=0;l.sort(qb);for(let D=0,z=l.length;D<z;D++){let F=l[D],k=F.color,G=F.intensity,K=F.distance,q=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Pr?q=F.shadow.map.texture:q=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=k.r*G,h+=k.g*G,d+=k.b*G;else if(F.isSunLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ne=F.shadow,$=t.get(F);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[m]=$,n.sunShadowMap[m]=q;let xe=ne.getViewportCount();for(let Me=0;Me<xe;Me++)n.sunShadowMatrix[x+Me]=ne.getMatrix(Me),n.sunShadowCascade[x+Me]=ne._cascadeData[Me];x+=xe,m++}n.sun[p]=ie,p++}else if(F.isDirectionalLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ne=F.shadow,$=t.get(F);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=F.shadow.matrix,E++}n.directional[f]=ie,f++}else if(F.isSpotLight){let ie=e.get(F);ie.position.setFromMatrixPosition(F.matrixWorld),ie.color.copy(k).multiplyScalar(G),ie.distance=K,ie.coneCos=Math.cos(F.angle),ie.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ie.decay=F.decay,n.spot[_]=ie;let ne=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,ne.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[_]=ne.matrix,F.castShadow){let $=t.get(F);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,n.spotShadow[_]=$,n.spotShadowMap[_]=q,y++}_++}else if(F.isRectAreaLight){let ie=e.get(F);ie.color.copy(k).multiplyScalar(G),ie.halfWidth.set(F.width*.5,0,0),ie.halfHeight.set(0,F.height*.5,0),n.rectArea[S]=ie,S++}else if(F.isPointLight){let ie=e.get(F);if(ie.color.copy(F.color).multiplyScalar(F.intensity),ie.distance=F.distance,ie.decay=F.decay,F.castShadow){let ne=F.shadow,$=t.get(F);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,$.shadowCameraNear=ne.camera.near,$.shadowCameraFar=ne.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=F.shadow.matrix,M++}n.point[g]=ie,g++}else if(F.isHemisphereLight){let ie=e.get(F);ie.skyColor.copy(F.color).multiplyScalar(G),ie.groundColor.copy(F.groundColor).multiplyScalar(G),n.hemi[v]=ie,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let w=n.hash;(w.sunLength!==p||w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==S||w.hemiLength!==v||w.numSunShadows!==m||w.numDirectionalShadows!==E||w.numPointShadows!==M||w.numSpotShadows!==y||w.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=f,n.spot.length=_,n.rectArea.length=S,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-C,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=C,w.sunLength=p,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=S,w.hemiLength=v,w.numSunShadows=m,w.numDirectionalShadows=E,w.numPointShadows=M,w.numSpotShadows=y,w.numSpotMaps=b,n.version=Xb++)}function c(l,u){let h=0,d=0,p=0,m=0,x=0,f=0,g=u.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let v=l[_];if(v.isSunLight){let E=n.sun[h];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(v.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let E=n.hemi[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),f++}}}return{setup:a,setupView:c,state:n}}function nx(i){let e=new Yb(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $b(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nx(i),e.set(s,[a])):r>=o.length?(a=new nx(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kb=`uniform sampler2D shadow_pass;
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
}`,Jb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],jb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ix=new pt,cc=new N,jf=new N;function Qb(i,e,t){let n=new Ar,s=new ge,r=new ge,o=new At,a=new Du,c=new Uu,l={},u=t.maxTextureSize,h={[Rs]:mn,[mn]:Rs,[yt]:yt},d=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:Zb,fragmentShader:Kb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let g=this.type;this.render=function(M,y,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;this.type===Y0&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),z=i.state;z.setBlending(xo),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=g!==this.type;F&&y.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=M.length;k<G;k++){let K=M[k],q=K.shadow;if(q===void 0){Qe("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ie=q.getFrameExtents();s.multiply(ie),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,q.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=ne,q.map===null||F===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ra){if(K.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ci(s.x,s.y,{format:Pr,type:Ni,minFilter:In,magFilter:In,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new sr(s.x,s.y,ti),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=Ms,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt}else K.isPointLight?(q.map=new Mo(s.x),q.map.depthTexture=new Ll(s.x,us)):(q.map=new Ci(s.x,s.y),q.map.depthTexture=new sr(s.x,s.y,us)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=Ms,this.type===go?(q.map.depthTexture.compareFunction=ne?zf:Bf,q.map.depthTexture.minFilter=In,q.map.depthTexture.magFilter=In):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let $=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,b);let xe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Me=0;Me<$;Me++){let et=q.getCamera(Me);if(K.isPointLight){let ee=q.camera,Re=q.matrix,Ne=K.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),cc.setFromMatrixPosition(K.matrixWorld),ee.position.copy(cc),jf.copy(ee.position),jf.add(Jb[Me]),ee.up.copy(jb[Me]),ee.lookAt(jf),ee.updateMatrixWorld(),Re.makeTranslation(-cc.x,-cc.y,-cc.z),ix.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ix,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(q.map),i.clear());let ee=q.getViewport(Me);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),z.viewport(o)}n=q.getFrustum(Me),v(y,b,et,K,xe,this.type)}q.isPointLightShadow!==!0&&this.type===Ra&&_(q,b),q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(C,w,D)};function _(M,y){let b=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ci(s.x,s.y,{format:Pr,type:Ni}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,b,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,b,p,x,null)}function S(M,y,b,C){let w=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let z=w.uuid,F=y.uuid,k=l[z];k===void 0&&(k={},l[z]=k);let G=k[F];G===void 0&&(G=w.clone(),k[F]=G,y.addEventListener("dispose",E)),w=G}if(w.visible=y.visible,w.wireframe=y.wireframe,C===Ra?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:h[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let z=i.properties.get(w);z.light=b}return w}function v(M,y,b,C,w,D){if(M.visible===!1)return;if(M.layers.test(w)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ra)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let k=e.update(M),G=M.material;if(Array.isArray(G)){let K=k.groups;for(let q=0,ie=K.length;q<ie;q++){let ne=K[q],$=G[ne.materialIndex];if($&&$.visible){let xe=S(M,$,C,D);M.onBeforeShadow(i,M,y,b,k,xe,ne),i.renderBufferDirect(b,null,k,xe,M,ne),M.onAfterShadow(i,M,y,b,k,xe,ne)}}}else if(G.visible){let K=S(M,G,C,D);M.onBeforeShadow(i,M,y,b,k,K,null),i.renderBufferDirect(b,null,k,K,M,null),M.onAfterShadow(i,M,y,b,k,K,null)}}let F=M.children;for(let k=0,G=F.length;k<G;k++)v(F[k],y,b,C,w,D)}function E(M){M.target.removeEventListener("dispose",E);for(let b in l){let C=l[b],w=M.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function e2(i,e){function t(){let U=!1,re=new At,ye=null,Ce=new At(0,0,0,0);return{setMask:function(De){ye!==De&&!U&&(i.colorMask(De,De,De,De),ye=De)},setLocked:function(De){U=De},setClear:function(De,Oe,rt,be,gt){gt===!0&&(De*=be,Oe*=be,rt*=be),re.set(De,Oe,rt,be),Ce.equals(re)===!1&&(i.clearColor(De,Oe,rt,be),Ce.copy(re))},reset:function(){U=!1,ye=null,Ce.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,ye=null,Ce=null,De=null;return{setReversed:function(Oe){if(re!==Oe){let rt=e.get("EXT_clip_control");Oe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),re=Oe;let be=De;De=null,this.setClear(be)}},getReversed:function(){return re},setTest:function(Oe){Oe?we(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Oe){ye!==Oe&&!U&&(i.depthMask(Oe),ye=Oe)},setFunc:function(Oe){if(re&&(Oe=Ag[Oe]),Ce!==Oe){switch(Oe){case mu:i.depthFunc(i.NEVER);break;case gu:i.depthFunc(i.ALWAYS);break;case xu:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case _u:i.depthFunc(i.EQUAL);break;case vu:i.depthFunc(i.GEQUAL);break;case yu:i.depthFunc(i.GREATER);break;case Su:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Oe}},setLocked:function(Oe){U=Oe},setClear:function(Oe){De!==Oe&&(De=Oe,re&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){U=!1,ye=null,Ce=null,De=null,re=!1}}}function s(){let U=!1,re=null,ye=null,Ce=null,De=null,Oe=null,rt=null,be=null,gt=null;return{setTest:function(je){U||(je?we(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(je){re!==je&&!U&&(i.stencilMask(je),re=je)},setFunc:function(je,ke,vt){(ye!==je||Ce!==ke||De!==vt)&&(i.stencilFunc(je,ke,vt),ye=je,Ce=ke,De=vt)},setOp:function(je,ke,vt){(Oe!==je||rt!==ke||be!==vt)&&(i.stencilOp(je,ke,vt),Oe=je,rt=ke,be=vt)},setLocked:function(je){U=je},setClear:function(je){gt!==je&&(i.clearStencil(je),gt=je)},reset:function(){U=!1,re=null,ye=null,Ce=null,De=null,Oe=null,rt=null,be=null,gt=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},d={},p=new WeakMap,m=[],x=null,f=!1,g=null,_=null,S=null,v=null,E=null,M=null,y=null,b=new Be(0,0,0),C=0,w=!1,D=null,z=null,F=null,k=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(ne)[1]),q=ie>=1):ne.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),q=ie>=2);let $=null,xe={},Me=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),ee=new At().fromArray(Me),Re=new At().fromArray(et);function Ne(U,re,ye,Ce){let De=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(U,Oe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<ye;rt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(re+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Oe}let Ye={};Ye[i.TEXTURE_2D]=Ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ye[i.TEXTURE_CUBE_MAP]=Ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[i.TEXTURE_2D_ARRAY]=Ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ye[i.TEXTURE_3D]=Ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(i.DEPTH_TEST),o.setFunc(la),H(!1),Y(_f),we(i.CULL_FACE),O(xo);function we(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ge(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function st(U,re){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===re&&d[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),d[i.DRAW_FRAMEBUFFER]=re,d[i.READ_FRAMEBUFFER]=re,!0):d[U]===re?!1:(i.bindFramebuffer(U,re),d[U]=re,!0)}function ze(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function tt(U,re){let ye=m,Ce=!1;if(U){ye=p.get(re),ye===void 0&&(ye=[],p.set(re,ye));let De=U.textures;if(ye.length!==De.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,rt=De.length;Oe<rt;Oe++)ye[Oe]=i.COLOR_ATTACHMENT0+Oe;ye.length=De.length,Ce=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ye)}function _t(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let _e={[vo]:i.FUNC_ADD,[Z0]:i.FUNC_SUBTRACT,[K0]:i.FUNC_REVERSE_SUBTRACT};_e[J0]=i.MIN,_e[j0]=i.MAX;let R={[Q0]:i.ZERO,[eg]:i.ONE,[tg]:i.SRC_COLOR,[Sf]:i.SRC_ALPHA,[ag]:i.SRC_ALPHA_SATURATE,[rg]:i.DST_COLOR,[ig]:i.DST_ALPHA,[ng]:i.ONE_MINUS_SRC_COLOR,[Mf]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[sg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[cg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[hg]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,re,ye,Ce,De,Oe,rt,be,gt,je){if(U===xo){f===!0&&(Ge(i.BLEND),f=!1);return}if(f===!1&&(we(i.BLEND),f=!0),U!==$0){if(U!==g||je!==w){if((_!==vo||E!==vo)&&(i.blendEquation(i.FUNC_ADD),_=vo,E=vo),je)switch(U){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",U);break}else switch(U){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vf:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yf:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",U);break}S=null,v=null,M=null,y=null,b.set(0,0,0),C=0,g=U,w=je}return}De=De||re,Oe=Oe||ye,rt=rt||Ce,(re!==_||De!==E)&&(i.blendEquationSeparate(_e[re],_e[De]),_=re,E=De),(ye!==S||Ce!==v||Oe!==M||rt!==y)&&(i.blendFuncSeparate(R[ye],R[Ce],R[Oe],R[rt]),S=ye,v=Ce,M=Oe,y=rt),(be.equals(b)===!1||gt!==C)&&(i.blendColor(be.r,be.g,be.b,gt),b.copy(be),C=gt),g=U,w=!1}function V(U,re){U.side===yt?Ge(i.CULL_FACE):we(i.CULL_FACE);let ye=U.side===mn;re&&(ye=!ye),H(ye),U.blending===Ca&&U.transparent===!1?O(xo):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Ce=U.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function H(U){D!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),D=U)}function Y(U){U!==X0?(we(i.CULL_FACE),U!==z&&(U===_f?i.cullFace(i.BACK):U===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),z=U}function te(U){U!==F&&(q&&i.lineWidth(U),F=U)}function le(U,re,ye){U?(we(i.POLYGON_OFFSET_FILL),(k!==re||G!==ye)&&(k=re,G=ye,o.getReversed()&&(re=-re,ye=-ye),i.polygonOffset(re,ye))):Ge(i.POLYGON_OFFSET_FILL)}function de(U){U?we(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function fe(U){U===void 0&&(U=i.TEXTURE0+K-1),$!==U&&(i.activeTexture(U),$=U)}function L(U,re,ye){ye===void 0&&($===null?ye=i.TEXTURE0+K-1:ye=$);let Ce=xe[ye];Ce===void 0&&(Ce={type:void 0,texture:void 0},xe[ye]=Ce),(Ce.type!==U||Ce.texture!==re)&&($!==ye&&(i.activeTexture(ye),$=ye),i.bindTexture(U,re||Ye[U]),Ce.type=U,Ce.texture=re)}function ce(){let U=xe[$];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ue(){try{i.compressedTexImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function ve(){try{i.texSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function I(){try{i.texStorage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function X(){try{i.texImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function he(){try{i.texImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function pe(U){return h[U]!==void 0?h[U]:i.getParameter(U)}function Ae(U,re){h[U]!==re&&(i.pixelStorei(U,re),h[U]=re)}function Ie(U){ee.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function Q(U){Re.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function se(U,re){let ye=l.get(re);ye===void 0&&(ye=new WeakMap,l.set(re,ye));let Ce=ye.get(U);Ce===void 0&&(Ce=i.getUniformBlockIndex(re,U.name),i.uniformBlockBinding(re,Ce,Ce),ye.set(U,Ce))}function Te(U,re,ye){let De=l.get(re).get(U);c[De]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ye),c[De]=ye)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},$=null,xe={},d={},c={},p=new WeakMap,m=[],x=null,f=!1,g=null,_=null,S=null,v=null,E=null,M=null,y=null,b=new Be(0,0,0),C=0,w=!1,D=null,z=null,F=null,k=null,G=null,ee.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:Ge,bindFramebuffer:st,getBoundFramebuffer:ze,drawBuffers:tt,useProgram:_t,setBlending:O,setMaterial:V,setFlipSided:H,setCullFace:Y,setLineWidth:te,setPolygonOffset:le,setScissorTest:de,activeTexture:fe,bindTexture:L,unbindTexture:ce,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:X,texImage3D:he,pixelStorei:Ae,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:Te,texStorage2D:I,texStorage3D:T,texSubImage2D:Z,texSubImage3D:ve,compressedTexSubImage2D:ae,compressedTexSubImage3D:Ee,scissor:Ie,viewport:Q,reset:We}}function t2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,u=new WeakMap,h=new Set,d,p=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):ha("canvas")}function _(I,T,X){let he=1,pe=Ee(I);if((pe.width>X||pe.height>X)&&(he=X/Math.max(pe.width,pe.height)),he<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ae=Math.floor(he*pe.width),Ie=Math.floor(he*pe.height);d===void 0&&(d=g(Ae,Ie));let Q=T?g(Ae,Ie):d;return Q.width=Ae,Q.height=Ie,Q.getContext("2d").drawImage(I,0,0,Ae,Ie),Qe("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ae+"x"+Ie+")."),Q}else return"data"in I&&Qe("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function S(I){return I.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,T,X,he,pe,Ae=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;he&&(Ie=e.get("EXT_texture_norm16"),Ie||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.R16_EXT),X===i.SHORT&&Ie&&(Q=Ie.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RG16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RGB16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let se=Ae?bl:St.getTransfer(pe);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=se===Ot?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Ie&&(Q=Ie.RGBA16_EXT),X===i.SHORT&&Ie&&(Q=Ie.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(I,T){let X;return I?T===null||T===us||T===yo?X=i.DEPTH24_STENCIL8:T===ti?X=i.DEPTH32F_STENCIL8:T===Pa&&(X=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===us||T===yo?X=i.DEPTH_COMPONENT24:T===ti?X=i.DEPTH_COMPONENT32F:T===Pa&&(X=i.DEPTH_COMPONENT16),X}function b(I,T){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==In?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function C(I){let T=new WeakRef(I);n.get(I).__ref=T,m.add(T),x.register(I,T,T)}function w(I){let T=n.get(I).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function D(I){F(I.target)}function z(I){k(I.target)}function F(I){I.removeEventListener("dispose",D),w(I),K(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function k(I){I.removeEventListener("dispose",z),w(I),ie(I)}function G(){for(let I of m){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):F(T))}m.clear(),h.clear()}function K(I){let T=n.get(I);if(T.__webglInit===void 0)return;let X=I.source,he=p.get(X);if(he){let pe=he[T.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&q(I),Object.keys(he).length===0&&p.delete(X)}n.remove(I)}function q(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let X=I.source,he=p.get(X);delete he[T.__cacheKey],o.memory.textures--}function ie(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&F(X),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let Ae=0;Ae<T.__webglFramebuffer[pe].length;Ae++)i.deleteFramebuffer(T.__webglFramebuffer[pe][Ae]);else i.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[pe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=I.textures;for(let pe=0,Ae=he.length;pe<Ae;pe++){let Ie=n.get(he[pe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(he[pe])}n.remove(I)}let ne=0;function $(){ne=0}function xe(){return ne}function Me(I){ne=I}function et(){let I=ne;return I>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,I}function ee(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Re(I,T){let X=n.get(I);if(I.isVideoTexture&&ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let he=I.image;if(he===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{O(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function Ne(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){O(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function Ye(I,T){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){O(X,I,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function we(I,T){let X=n.get(I);if(I.version>0&&X.__version!==I.version){V(X,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Ge={[Cn]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},st={[Qt]:i.NEAREST,[Ia]:i.NEAREST_MIPMAP_NEAREST,[ec]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Gu]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},ze={[vg]:i.NEVER,[kf]:i.ALWAYS,[yg]:i.LESS,[Bf]:i.LEQUAL,[Sg]:i.EQUAL,[zf]:i.GEQUAL,[Mg]:i.GREATER,[bg]:i.NOTEQUAL};function tt(I,T){let X=T.magFilter,he=T.minFilter;if(T.type===ti&&T.format!==Ms&&T.format!==Ps&&e.has("OES_texture_float_linear")===!1&&((X!==Qt||he!==Qt&&he!==Ia)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Qt,he=he!==Qt&&he!==In&&T.mipmaps.length>0?Ia:Qt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ge[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ge[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ge[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,st[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,st[he]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ze[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==ec&&T.minFilter!==Is||T.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function _t(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",D),C(T));let he=T.source,pe=p.get(he);pe===void 0&&(pe={},p.set(he,pe));let Ae=ee(T);if(Ae!==I.__cacheKey){pe[Ae]===void 0&&(pe[Ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),pe[Ae].usedTimes++;let Ie=pe[I.__cacheKey];Ie!==void 0&&(pe[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&q(T)),I.__cacheKey=Ae,I.__webglTexture=pe[Ae].texture}return X}function _e(I,T,X){return Math.floor(Math.floor(I/X)/T)}function R(I,T,X,he){let Ae=I.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,he,T.data);else{Ae.sort((We,U)=>We.start-U.start);let Ie=0;for(let We=1;We<Ae.length;We++){let U=Ae[Ie],re=Ae[We],ye=U.start+U.count,Ce=_e(re.start,T.width,4),De=_e(U.start,T.width,4);re.start<=ye+1&&Ce===De&&_e(re.start+re.count-1,T.width,4)===Ce?U.count=Math.max(U.count,re.start+re.count-U.start):(++Ie,Ae[Ie]=re)}Ae.length=Ie+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let We=0,U=Ae.length;We<U;We++){let re=Ae[We],ye=Math.floor(re.start/4),Ce=Math.ceil(re.count/4),De=ye%T.width,Oe=Math.floor(ye/T.width),rt=Ce,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,De,Oe,rt,be,X,he,T.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function O(I,T,X){let he=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=i.TEXTURE_3D);let pe=_t(I,T),Ae=T.source;t.bindTexture(he,I.__webglTexture,i.TEXTURE0+X);let Ie=n.get(Ae);if(Ae.version!==Ie.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let be=St.getPrimaries(St.workingColorSpace),gt=T.colorSpace===hr?null:St.getPrimaries(T.colorSpace),je=T.colorSpace===hr||be===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=_(T.image,!1,s.maxTextureSize);se=ae(T,se);let Te=r.convert(T.format,T.colorSpace),We=r.convert(T.type),U=M(T.internalFormat,Te,We,T.normalized,T.colorSpace,T.isVideoTexture);tt(he,T);let re,ye=T.mipmaps,Ce=T.isVideoTexture!==!0,De=Ie.__version===void 0||pe===!0,Oe=Ae.dataReady,rt=b(T,se);if(T.isDepthTexture)U=y(T.format===Ps,T.type),De&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,U,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,U,se.width,se.height,0,Te,We,null));else if(T.isDataTexture)if(ye.length>0){Ce&&De&&t.texStorage2D(i.TEXTURE_2D,rt,U,ye[0].width,ye[0].height);for(let be=0,gt=ye.length;be<gt;be++)re=ye[be],Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Te,We,re.data):t.texImage2D(i.TEXTURE_2D,be,U,re.width,re.height,0,Te,We,re.data);T.generateMipmaps=!1}else Ce?(De&&t.texStorage2D(i.TEXTURE_2D,rt,U,se.width,se.height),Oe&&R(T,se,Te,We)):t.texImage2D(i.TEXTURE_2D,0,U,se.width,se.height,0,Te,We,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ce&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,U,ye[0].width,ye[0].height,se.depth);for(let be=0,gt=ye.length;be<gt;be++)if(re=ye[be],T.format!==$i)if(Te!==null)if(Ce){if(Oe)if(T.layerUpdates.size>0){let je=Kf(re.width,re.height,T.format,T.type);for(let ke of T.layerUpdates){let vt=re.data.subarray(ke*je/re.data.BYTES_PER_ELEMENT,(ke+1)*je/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,ke,re.width,re.height,1,Te,vt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,se.depth,Te,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,U,re.width,re.height,se.depth,0,re.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,se.depth,Te,We,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,U,re.width,re.height,se.depth,0,Te,We,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ce&&De&&t.texStorage2D(i.TEXTURE_2D,rt,U,ye[0].width,ye[0].height);for(let be=0,gt=ye.length;be<gt;be++)re=ye[be],T.format!==$i?Te!==null?Ce?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Te,re.data):t.compressedTexImage2D(i.TEXTURE_2D,be,U,re.width,re.height,0,re.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Te,We,re.data):t.texImage2D(i.TEXTURE_2D,be,U,re.width,re.height,0,Te,We,re.data)}else if(T.isDataArrayTexture)if(Ce){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,U,se.width,se.height,se.depth),Oe)if(T.layerUpdates.size>0){let be=Kf(se.width,se.height,T.format,T.type);for(let gt of T.layerUpdates){let je=se.data.subarray(gt*be/se.data.BYTES_PER_ELEMENT,(gt+1)*be/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,se.width,se.height,1,Te,We,je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Te,We,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,se.width,se.height,se.depth,0,Te,We,se.data);else if(T.isData3DTexture)Ce?(De&&t.texStorage3D(i.TEXTURE_3D,rt,U,se.width,se.height,se.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Te,We,se.data)):t.texImage3D(i.TEXTURE_3D,0,U,se.width,se.height,se.depth,0,Te,We,se.data);else if(T.isFramebufferTexture){if(De)if(Ce)t.texStorage2D(i.TEXTURE_2D,rt,U,se.width,se.height);else{let be=se.width,gt=se.height;for(let je=0;je<rt;je++)t.texImage2D(i.TEXTURE_2D,je,U,be,gt,0,Te,We,null),be>>=1,gt>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let be=i.canvas;if(be.getAttribute("content")!=="drawable"&&be.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==be){be.appendChild(se),h.add(T),be.onpaint=vt=>{let _n=vt.changedElements;for(let ns of h)_n.includes(ns.image)&&(ns.needsUpdate=!0)},be.requestPaint();return}let gt;try{gt=be.getElementImageDefaultSize(se)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;be.requestPaint();return}let je=Math.ceil(gt.width),ke=Math.ceil(gt.height);if(je===0||ke===0)return;(De||I.__width!==je||I.__height!==ke)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,je,ke,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=je,I.__height=ke),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:je,height:ke}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Ce&&De){let be=Ee(ye[0]);t.texStorage2D(i.TEXTURE_2D,rt,U,be.width,be.height)}for(let be=0,gt=ye.length;be<gt;be++)re=ye[be],Ce?Oe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Te,We,re):t.texImage2D(i.TEXTURE_2D,be,U,Te,We,re);T.generateMipmaps=!1}else if(Ce){if(De){let be=Ee(se);t.texStorage2D(i.TEXTURE_2D,rt,U,be.width,be.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,We,se)}else t.texImage2D(i.TEXTURE_2D,0,U,Te,We,se);S(T)&&T.mipmapsAutoUpdate===!0&&v(he),Ie.__version=Ae.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function V(I,T,X){if(T.image.length!==6)return;let he=_t(I,T),pe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let Ae=n.get(pe);if(pe.version!==Ae.__version||he===!0){t.activeTexture(i.TEXTURE0+X);let Ie=St.getPrimaries(St.workingColorSpace),Q=T.colorSpace===hr?null:St.getPrimaries(T.colorSpace),se=T.colorSpace===hr||Ie===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,We=T.image[0]&&T.image[0].isDataTexture,U=[];for(let ke=0;ke<6;ke++)!Te&&!We?U[ke]=_(T.image[ke],!0,s.maxCubemapSize):U[ke]=We?T.image[ke].image:T.image[ke],U[ke]=ae(T,U[ke]);let re=U[0],ye=r.convert(T.format,T.colorSpace),Ce=r.convert(T.type),De=M(T.internalFormat,ye,Ce,T.normalized,T.colorSpace),Oe=T.isVideoTexture!==!0,rt=Ae.__version===void 0||he===!0,be=pe.dataReady,gt=b(T,re);tt(i.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(De=y(T.format===Ps,T.type),rt)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,re.width,re.height,0,ye,Ce,null)}else if(Te){Oe&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,De,re.width,re.height);for(let ke=0;ke<6;ke++){je=U[ke].mipmaps;for(let vt=0;vt<je.length;vt++){let _n=je[vt];T.format!==$i?ye!==null?Oe?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,_n.width,_n.height,ye,_n.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,De,_n.width,_n.height,0,_n.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,0,0,_n.width,_n.height,ye,Ce,_n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt,De,_n.width,_n.height,0,ye,Ce,_n.data)}}}else{if(je=T.mipmaps,Oe&&rt){je.length>0&&gt++;let ke=Ee(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,gt,De,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(We){Oe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,U[ke].width,U[ke].height,ye,Ce,U[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,U[ke].width,U[ke].height,0,ye,Ce,U[ke].data);for(let vt=0;vt<je.length;vt++){let ns=je[vt].image[ke].image;Oe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,ns.width,ns.height,ye,Ce,ns.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,De,ns.width,ns.height,0,ye,Ce,ns.data)}}else{Oe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ye,Ce,U[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,De,ye,Ce,U[ke]);for(let vt=0;vt<je.length;vt++){let _n=je[vt];Oe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,0,0,ye,Ce,_n.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,vt+1,De,ye,Ce,_n.image[ke])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Ae.__version=pe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function H(I,T,X,he,pe,Ae){let Ie=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),se=M(X.internalFormat,Ie,Q,X.normalized,X.colorSpace),Te=n.get(T),We=n.get(X);if(We.__renderTarget=T,!Te.__hasExternalTextures){let U=Math.max(1,T.width>>Ae),re=Math.max(1,T.height>>Ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ae,se,U,re,T.depth,0,Ie,Q,null):t.texImage2D(pe,Ae,se,U,re,0,Ie,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,pe,We.__webglTexture,0,me(T)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,pe,We.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(I,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let he=T.depthTexture,pe=he&&he.isDepthTexture?he.type:null,Ae=y(T.stencilBuffer,pe),Ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),Ae,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),Ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let he=T.textures;for(let pe=0;pe<he.length;pe++){let Ae=he[pe],Ie=r.convert(Ae.format,Ae.colorSpace),Q=r.convert(Ae.type),se=M(Ae.internalFormat,Ie,Q,Ae.normalized,Ae.colorSpace);Z(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(T),se,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(I,T,X){let he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(T.depthTexture);pe.__renderTarget=T;let Ae=he?T.depthTexture.image[0]:T.depthTexture.image;(!pe.__webglTexture||Ae.width!==T.width||Ae.height!==T.height)&&(Ae.width=T.width,Ae.height=T.height,T.depthTexture.needsUpdate=!0),he?we(T.depthTexture,0):Re(T.depthTexture,0);let Ie=pe.__webglTexture,Q=me(T),se=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Te=T.depthTexture.format===Ps?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ms)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,Ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,Ie,0);else if(T.depthTexture.format===Ps)Z(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,se,Ie,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,Te,se,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(I){let T=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let he=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let pe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",pe)};he.addEventListener("dispose",pe),T.__depthDisposeCallback=pe}T.__boundDepthTexture=he}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let he=0;he<6;he++)te(T.__webglFramebuffer[he],I,he);else I.texture.mipmaps.length>0?te(T.__webglFramebuffer[0],I,0):te(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=i.createRenderbuffer(),Y(T.__webglDepthbuffer[he],I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Y(T.__webglDepthbuffer,I,!1);else{let pe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,T,X){let he=n.get(I);T!==void 0&&H(he.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&le(I)}function fe(I){let T=I.texture,X=n.get(I),he=n.get(T);I.addEventListener("dispose",z),C(I);let pe=I.textures,Ae=I.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=T.version,o.memory.textures++),Ae){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let se=0;se<T.mipmaps.length;se++)X.__webglFramebuffer[Q][se]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let Q=0,se=pe.length;Q<se;Q++){let Te=n.get(pe[Q]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Z(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<pe.length;Q++){let se=pe[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let Te=r.convert(se.format,se.colorSpace),We=r.convert(se.type),U=M(se.internalFormat,Te,We,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),re=me(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,U,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(X.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),tt(i.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)H(X.__webglFramebuffer[Q][se],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,se);else H(X.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let Q=0,se=pe.length;Q<se;Q++){let Te=pe[Q],We=n.get(Te),U=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,We.__webglTexture),tt(U,Te),H(X.__webglFramebuffer,I,Te,i.COLOR_ATTACHMENT0+Q,U,0),S(Te)&&v(U)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,he.__webglTexture),tt(Q,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)H(X.__webglFramebuffer[se],I,T,i.COLOR_ATTACHMENT0,Q,se);else H(X.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Q,0);S(T)?v(Q):T.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&le(I)}function L(I){let T=I.textures;for(let X=0,he=T.length;X<he;X++){let pe=T[X];if(S(pe)&&pe.mipmapsAutoUpdate===!0){let Ae=E(I),Ie=n.get(pe).__webglTexture;t.bindTexture(Ae,Ie),v(Ae),t.unbindTexture()}}}let ce=[];function ue(I){if(I.samples>0){if(Z(I)===!1){let T=I.textures,X=I.width,he=I.height,pe=i.COLOR_BUFFER_BIT,Ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),Q=T.length>1;if(Q)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let We=n.get(T[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,X,he,0,0,X,he,pe,i.NEAREST),c===!0&&(ce.length=0,ce.push(i.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ce.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let We=n.get(T[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function me(I){return Math.min(s.maxSamples,I.samples)}function Z(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function ae(I,T){let X=I.colorSpace,he=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==hi&&X!==hr&&(St.getTransfer(X)===Ot?(he!==$i||pe!==Si)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),T}function Ee(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=et,this.resetTextureUnits=$,this.getTextureUnits=xe,this.setTextureUnits=Me,this.setTexture2D=Re,this.setTexture2DArray=Ne,this.setTexture3D=Ye,this.setTextureCube=we,this.rebindTextures=de,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=H,this.useMultisampledRTT=Z,this.dispose=G}function n2(i,e){function t(n,s=hr){let r,o=St.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===Xu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Df)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return i.BYTE;if(n===Lf)return i.SHORT;if(n===Pa)return i.UNSIGNED_SHORT;if(n===Wu)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===Uf)return i.ALPHA;if(n===Ff)return i.RGB;if(n===$i)return i.RGBA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Ps)return i.DEPTH_STENCIL;if(n===Yu)return i.RED;if(n===$u)return i.RED_INTEGER;if(n===Pr)return i.RG;if(n===Zu)return i.RG_INTEGER;if(n===Ku)return i.RGBA_INTEGER;if(n===tc||n===nc||n===ic||n===sc)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===tc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ju||n===ju||n===Qu||n===eh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ju)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===th||n===nh||n===ih||n===sh||n===rh||n===rc||n===oh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===th||n===nh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ih)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===sh)return r.COMPRESSED_R11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===rc)return r.COMPRESSED_RG11_EAC;if(n===oh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ah||n===lh||n===ch||n===uh||n===hh||n===dh||n===fh||n===ph||n===mh||n===gh||n===xh||n===_h||n===vh||n===yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ah)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ch)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_h)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sh||n===Mh||n===bh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sh)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Th||n===oc||n===wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var i2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s2=`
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

}`,op=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:i2,fragmentShader:s2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new qt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends bs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,m=null,x=typeof XRWebGLBinding<"u",f=new op,g={},_=t.getContextAttributes(),S=null,v=null,E=[],M=[],y=new ge,b=null,C=null,w=new Rn;w.viewport=new At;let D=new Rn;D.viewport=new At;let z=[w,D],F=new Vu,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ma,E[ee]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ma,E[ee]=Re),Re.getGripSpace()},this.getHand=function(ee){let Re=E[ee];return Re===void 0&&(Re=new ma,E[ee]=Re),Re.getHandSpace()};function K(ee){let Re=M.indexOf(ee.inputSource);if(Re===-1)return;let Ne=E[Re];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,l||o),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<E.length;ee++){let Re=M[ee];Re!==null&&(M[ee]=null,E[ee].disconnect(Re))}k=null,G=null,f.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(S),p=null,d=null,h=null,s=null,v=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),C!==null){let ee=C.camera;ee.fov=C.fov,ee.zoom=C.zoom,ee.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ye=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=_.stencil?Ps:Ms,Ye=_.stencil?yo:us);let Ge={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ci(d.textureWidth,d.textureHeight,{format:$i,type:Si,depthTexture:new sr(d.textureWidth,d.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ci(p.framebufferWidth,p.framebufferHeight,{format:$i,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function ie(ee){for(let Re=0;Re<ee.removed.length;Re++){let Ne=ee.removed[Re],Ye=M.indexOf(Ne);Ye>=0&&(M[Ye]=null,E[Ye].disconnect(Ne))}for(let Re=0;Re<ee.added.length;Re++){let Ne=ee.added[Re],Ye=M.indexOf(Ne);if(Ye===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=M.length){M.push(Ne),Ye=Ge;break}else if(M[Ge]===null){M[Ge]=Ne,Ye=Ge;break}if(Ye===-1)break}let we=E[Ye];we&&we.connect(Ne)}}function ne(ee,Re){Re===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Re.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Re=ee.near,Ne=ee.far;f.texture!==null&&(f.depthNear>0&&(Re=f.depthNear),f.depthFar>0&&(Ne=f.depthFar)),F.near=D.near=w.near=Re,F.far=D.far=w.far=Ne,(k!==F.near||G!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,G=F.far),F.layers.mask=ee.layers.mask|6,w.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Ye=ee.parent,we=F.cameras;ne(F,Ye);for(let Ge=0;Ge<we.length;Ge++)ne(we[Ge],Ye);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&ee.isPerspectiveCamera&&(C={camera:ee,fov:ee.fov,zoom:ee.zoom}),$(ee,F,Ye)};function $(ee,Re,Ne){Ne===null?ee.matrix.copy(Re.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Re.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Re.projectionMatrix),ee.projectionMatrixInverse.copy(Re.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=io*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(F)},this.getCameraTexture=function(ee){return g[ee]};let xe=null;function Me(ee,Re){if(u=Re.getViewerPose(l||o),m=Re,u!==null){let Ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Ye=!1;Ne.length!==F.cameras.length&&(F.cameras.length=0,Ye=!0);for(let ze=0;ze<Ne.length;ze++){let tt=Ne[ze],_t=null;if(p!==null)_t=p.getViewport(tt);else{let R=h.getViewSubImage(d,tt);_t=R.viewport,ze===0&&(e.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(v))}let _e=z[ze];_e===void 0&&(_e=new Rn,_e.layers.enable(ze),_e.viewport=new At,z[ze]=_e),_e.matrix.fromArray(tt.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(tt.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(_t.x,_t.y,_t.width,_t.height),ze===0&&(F.matrix.copy(_e.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ye===!0&&F.cameras.push(_e)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ze=h.getDepthInformation(Ne[0]);ze&&ze.isValid&&ze.texture&&f.init(ze,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ze=0;ze<Ne.length;ze++){let tt=Ne[ze].camera;if(tt){let _t=g[tt];_t||(_t=new Nl,g[tt]=_t);let _e=h.getCameraImage(tt);_t.sourceTexture=_e}}}}for(let Ne=0;Ne<E.length;Ne++){let Ye=M[Ne],we=E[Ne];Ye!==null&&we!==void 0&&we.update(Ye,Re,l||o)}xe&&xe(ee,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),m=null}let et=new sx;et.setAnimationLoop(Me),this.setAnimationLoop=function(ee){xe=ee},this.dispose=function(){}}},r2=new pt,px=new ft;px.set(-1,0,0,0,1,0,0,0,1);function o2(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Yf(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,_,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,v)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),x(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(o(f,g),g.isLineDashedMaterial&&a(f,g)):g.isPointsMaterial?c(f,g,_,S):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===mn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===mn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);let _=e.get(g),S=_.envMap,v=_.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(r2.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(px),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function o(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function a(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function c(f,g,_,S){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*_,f.scale.value=S*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,_){f.ior.value=g.ior,g.diffuseRoughness>0&&(f.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function x(f,g){let _=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a2(i,e,t,n){let s={},r={};function o(_,S){let v=S.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(m(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",f));let E=S.program;n.updateUBOMapping(_,E);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let S=i.createBuffer(),v=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,y=v.length;M<y;M++){let b=v[M];if(Array.isArray(b))for(let C=0,w=b.length;C<w;C++)u(b[C],M,C,E);else u(b,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,v,E){if(d(_,S,v,E)===!0){let M=_.__offset,y=_.value;if(Array.isArray(y)){let b=0;for(let C=0;C<y.length;C++){let w=y[C],D=x(w,!0);h(w,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function h(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function d(_,S,v,E){let M=_.value,y=S+"_"+v;if(Array.isArray(M)){E[y]===void 0&&(E[y]=[]);let b=E[y],C=!1;for(let w=0;w<M.length;w++)p(M[w],b,w)===!0&&(C=!0);return C}return p(M,E,y)}function p(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let E=S[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function m(_){let S=_.uniforms,v=0,E=16;for(let y=0,b=S.length;y<b;y++){let C=Array.isArray(S[y])?S[y]:[S[y]];for(let w=0,D=C.length;w<D;w++){let z=C[w],F=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(S[y])||Array.isArray(z.value),G=v;for(let q=0,ie=F.length;q<ie;q++){let ne=F[q],$=x(ne,k),xe=v%E,Me=xe%$.boundary,et=xe+Me;v+=Me,et!==0&&E-et<$.storage&&(v+=E-et),q===0&&(G=v),v+=$.storage}let K=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function x(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(_){let S=_.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var l2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ls=null;function c2(){return Ls===null&&(Ls=new ya(l2,16,16,Pr,Ni),Ls.name="DFG_LUT",Ls.minFilter=In,Ls.magFilter=In,Ls.wrapS=Vi,Ls.wrapT=Vi,Ls.generateMipmaps=!1,Ls.needsUpdate=!0),Ls}var Dh=class{constructor(e={}){let{canvas:t=Eg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Si}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,f=new Set([Ku,Zu,$u]),g=new Set([Si,us,Pa,yo,Xu,qu]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,y=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,z=null,F=null,k=null,G=null;this._outputColorSpace=fn;let K=0,q=0,ie=null,ne=-1,$=null,xe=new At,Me=new At,et=null,ee=new Be(0),Re=0,Ne=t.width,Ye=t.height,we=1,Ge=null,st=null,ze=new At(0,0,Ne,Ye),tt=new At(0,0,Ne,Ye),_t=!1,_e=new Ar,R=new Tu,O=!1,V=!1,H=new pt,Y=new N,te=new At,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function fe(){return ie===null?we:1}let L=n;function ce(A,W){return t.getContext(A,W)}let ue,me,Z,ve,ae,Ee,I,T,X,he,pe,Ae,Ie,Q,se,Te,We,U,re,ye,Ce,De,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ke,!1),L===null){let W="webgl2";if(L=ce(W,A),L===null)throw ce(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(A){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ot("WebGLRenderer: "+A.message),A}function rt(){ue=new yM(L),ue.init(),Ce=new n2(L,ue),me=new cM(L,ue,e,Ce),Z=new e2(L,ue),me.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),F=L.createFramebuffer(),k=L.createFramebuffer(),G=L.createFramebuffer(),ve=new bM(L),ae=new kb,Ee=new t2(L,ue,Z,ae,me,Ce,ve),I=new vM(w),T=new Mv(L),De=new aM(L,T),X=new SM(L,T,ve,De),he=new TM(L,X,T,De,ve),U=new EM(L,me,Ee),se=new uM(ae),pe=new zb(w,I,ue,me,De,se),Ae=new o2(w,ae),Ie=new Vb,Q=new $b(ue),We=new oM(w,I,Z,he,m,c),Te=new Qb(w,he,me),Oe=new a2(L,ve,me,Z),re=new lM(L,ue,ve),ye=new MM(L,ue,ve),ve.programs=pe.programs,w.capabilities=me,w.extensions=ue,w.properties=ae,w.renderLists=Ie,w.shadowMap=Te,w.state=Z,w.info=ve}x!==Si&&(C=new AM(x,t.width,t.height,a,s,r));let be=new ap(w,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ue.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ue.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A===void 0||A===we||(we=A,this.setSize(Ne,Ye,!1))},this.getSize=function(A){return A.set(Ne,Ye)},this.setSize=function(A,W,oe=!0){if(be.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=A,Ye=W,t.width=Math.floor(A*we),t.height=Math.floor(W*we),oe===!0&&(t.style.width=A+"px",t.style.height=W+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Ne*we,Ye*we).floor()},this.setDrawingBufferSize=function(A,W,oe){Ne=A,Ye=W,we=oe,t.width=Math.floor(A*oe),t.height=Math.floor(W*oe),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(x===Si){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xe)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,W,oe,J){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,W,oe,J),Z.viewport(xe.copy(ze).multiplyScalar(fe()).round())},this.getScissor=function(A){return A.copy(tt)},this.setScissor=function(A,W,oe,J){A.isVector4?tt.set(A.x,A.y,A.z,A.w):tt.set(A,W,oe,J),Z.scissor(Me.copy(tt).multiplyScalar(fe()).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){Z.setScissorTest(_t=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){st=A},this.getClearColor=function(A){return A.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,oe=!0){let J=0;if(A){let j=!1;if(ie!==null){let Ue=ie.texture.format;j=f.has(Ue)}if(j){let Ue=ie.texture.type,$e=g.has(Ue),Fe=We.getClearColor(),Xe=We.getClearAlpha(),nt=Fe.r,ct=Fe.g,Et=Fe.b;$e?(_[0]=nt,_[1]=ct,_[2]=Et,_[3]=Xe,L.clearBufferuiv(L.COLOR,0,_)):(S[0]=nt,S[1]=ct,S[2]=Et,S[3]=Xe,L.clearBufferiv(L.COLOR,0,S))}else J|=L.COLOR_BUFFER_BIT}W&&(J|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(J|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&L.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),C!==null&&C.dispose(),We.dispose(),Ie.dispose(),Q.dispose(),Ee.dispose(),ae.dispose(),I.dispose(),he.dispose(),X.dispose(),De.dispose(),Oe.dispose(),pe.dispose(),be.dispose(),be.removeEventListener("sessionstart",Um),be.removeEventListener("sessionend",Fm),Yr.stop()};function gt(A){A.preventDefault(),El("WebGLRenderer: Context Lost."),D=!0}function je(){El("WebGLRenderer: Context Restored."),D=!1;let A=ve.autoReset,W=Te.enabled,oe=Te.autoUpdate,J=Te.needsUpdate,j=Te.type;rt(),ve.autoReset=A,Te.enabled=W,Te.autoUpdate=oe,Te.needsUpdate=J,Te.type=j}function ke(A){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vt(A){let W=A.target;W.removeEventListener("dispose",vt),_n(W)}function _n(A){ns(A),ae.remove(A)}function ns(A){let W=ae.get(A).programs;W!==void 0&&(W.forEach(function(oe){pe.releaseProgram(oe)}),(A.isShaderMaterial||A.isNodeMaterial)&&pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,oe,J,j,Ue){W===null&&(W=le);let $e=j.isMesh&&j.matrixWorld.determinantAffine()<0,Fe=V1(A,W,oe,J,j);Z.setMaterial(J,$e);let Xe=oe.index,nt=1;if(J.wireframe===!0){if(Xe=X.getWireframeAttribute(oe),Xe===void 0)return;nt=2}let ct=oe.drawRange,Et=oe.attributes.position,Ke=ct.start*nt,bt=(ct.start+ct.count)*nt;Ue!==null&&(Ke=Math.max(Ke,Ue.start*nt),bt=Math.min(bt,(Ue.start+Ue.count)*nt)),Xe!==null?(Ke=Math.max(Ke,0),bt=Math.min(bt,Xe.count)):Et!=null&&(Ke=Math.max(Ke,0),bt=Math.min(bt,Et.count));let dn=bt-Ke;if(dn<0||dn===1/0)return;De.setup(j,J,Fe,oe,Xe);let jt,Gt=re;if(Xe!==null&&(jt=T.get(Xe),Gt=ye,Gt.setIndex(jt)),j.isMesh)J.wireframe===!0?(Z.setLineWidth(J.wireframeLinewidth*fe()),Gt.setMode(L.LINES)):Gt.setMode(L.TRIANGLES);else if(j.isLine){let Yn=J.linewidth;Yn===void 0&&(Yn=1),Z.setLineWidth(Yn*fe()),j.isLineSegments?Gt.setMode(L.LINES):j.isLineLoop?Gt.setMode(L.LINE_LOOP):Gt.setMode(L.LINE_STRIP)}else j.isPoints?Gt.setMode(L.POINTS):j.isSprite&&Gt.setMode(L.TRIANGLES);if(j.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Gt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Yn=j._multiDrawStarts,Ze=j._multiDrawCounts,ci=j._multiDrawCount,Lt=Xe?T.get(Xe).bytesPerElement:1,$r=ae.get(J).currentProgram.getUniforms();for(let $n=0;$n<ci;$n++)$r.setValue(L,"_gl_DrawID",$n),Gt.render(Yn[$n]/Lt,Ze[$n])}else if(j.isInstancedMesh)Gt.renderInstances(Ke,dn,j.count);else if(oe.isInstancedBufferGeometry){let Yn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ze=Math.min(oe.instanceCount,Yn);Gt.renderInstances(Ke,dn,Ze)}else Gt.render(Ke,dn)};function Dm(A,W,oe,J){z!==null&&A.isNodeMaterial&&z.setObject(J,A),O===!0&&se.setState(A,oe,!1),A.transparent===!0&&A.side===yt&&A.forceSinglePass===!1?(A.side=mn,A.needsUpdate=!0,sl(A,W,J),A.side=Rs,A.needsUpdate=!0,sl(A,W,J),A.side=yt):sl(A,W,J)}this.compile=function(A,W,oe=null){oe===null&&(oe=A),z!==null&&z.renderStart(A,W,oe),M=Q.get(oe),M.init(W),b.push(M),oe.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),A!==oe&&A.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(M.pushLight(j),j.castShadow&&M.pushShadow(j))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),V=this.localClippingEnabled,O=se.init(this.clippingPlanes,V),O===!0&&se.setGlobalState(this.clippingPlanes,W),z!==null&&Te.render(M.state.shadowsArray,oe,W);let J=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Ue=j.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let Fe=Ue[$e];Dm(Fe,oe,W,j),J.add(Fe)}else Dm(Ue,oe,W,j),J.add(Ue)}),M=b.pop(),z!==null&&z.renderEnd(),J},this.compileAsync=function(A,W,oe=null){let J=this.compile(A,W,oe);return new Promise(j=>{function Ue(){if(J.forEach(function($e){let Xe=ae.get($e).currentProgram;(Xe===void 0||Xe.isReady())&&J.delete($e)}),J.size===0){j(A);return}setTimeout(Ue,10)}ue.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let bd=null;function k1(A){bd&&bd(A)}function Um(){Yr.stop()}function Fm(){Yr.start()}let Yr=new sx;Yr.setAnimationLoop(k1),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(A){bd=A,be.setAnimationLoop(A),A===null?Yr.stop():Yr.start()},be.addEventListener("sessionstart",Um),be.addEventListener("sessionend",Fm),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(A,W);let oe=be.enabled===!0&&be.isPresenting===!0,J=C!==null&&(ie===null||oe)&&C.begin(w,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(W),W=be.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,W,ie),M=Q.get(A,b.length),M.init(W),M.state.textureUnits=Ee.getTextureUnits(),b.push(M),H.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?R.setFromArrayCamera(W):_e.setFromProjectionMatrix(H,Gi,W.reversedDepth),V=this.localClippingEnabled,O=se.init(this.clippingPlanes,V),E=Ie.get(A,y.length),E.init(),y.push(E),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let $e=w.xr.getDepthSensingMesh();$e!==null&&Ed($e,W,-1/0,w.sortObjects)}Ed(A,W,0,w.sortObjects),E.finish(),z!==null&&z.updateLights(M.state.lightsArray),w.sortObjects===!0&&E.sort(Ge,st),de=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,de&&We.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),O===!0&&se.beginShadows();let j=M.state.shadowsArray;if(Te.render(j,A,W),O===!0&&se.endShadows(),(J&&C.hasRenderPass())===!1){let $e=E.opaque,Fe=E.transmissive;if(M.setupLights(),W.isArrayCamera){let Xe=W.cameras;if(Fe.length>0)for(let nt=0,ct=Xe.length;nt<ct;nt++){let Et=Xe[nt];Bm($e,Fe,A,Et)}de&&We.render(A);for(let nt=0,ct=Xe.length;nt<ct;nt++){let Et=Xe[nt];Om(E,A,Et,Et.viewport)}}else Fe.length>0&&Bm($e,Fe,A,W),de&&We.render(A),Om(E,A,W)}ie!==null&&q===0&&(Ee.updateMultisampleRenderTarget(ie),Ee.updateRenderTargetMipmap(ie)),J&&C.end(w),A.isScene===!0&&A.onAfterRender(w,A,W),De.resetDefaultState(),ne=-1,$=null,b.pop(),b.length>0?(M=b[b.length-1],Ee.setTextureUnits(M.state.textureUnits),O===!0&&se.setGlobalState(w.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,z!==null&&z.renderEnd()};function Ed(A,W,oe,J){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let $e=W.isArrayCamera?R:_e;if(!A.frustumCulled||A.intersectsFrustum($e)){J&&te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(H);let Fe=he.update(A),Xe=A.material;Xe.visible&&E.push(A,Fe,Xe,oe,te.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let $e=W.isArrayCamera?R:_e;if(!A.frustumCulled||A.intersectsFrustum($e)){let Fe=he.update(A),Xe=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),te.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),te.copy(Fe.boundingSphere.center)),te.applyMatrix4(A.matrixWorld).applyMatrix4(H)),Array.isArray(Xe)){let nt=Fe.groups;for(let ct=0,Et=nt.length;ct<Et;ct++){let Ke=nt[ct],bt=Xe[Ke.materialIndex];bt&&bt.visible&&E.push(A,Fe,bt,oe,te.z,Ke,W)}}else Xe.visible&&E.push(A,Fe,Xe,oe,te.z,null,W)}}}let Ue=A.children;for(let $e=0,Fe=Ue.length;$e<Fe;$e++)Ed(Ue[$e],W,oe,J)}function Om(A,W,oe,J){let{opaque:j,transmissive:Ue,transparent:$e}=A;M.setupLightsView(oe),O===!0&&se.setGlobalState(w.clippingPlanes,oe),J&&Z.viewport(xe.copy(J)),j.length>0&&Cc(j,W,oe),Ue.length>0&&Cc(Ue,W,oe),$e.length>0&&Cc($e,W,oe),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Bm(A,W,oe,J){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[J.id]===void 0){let Ke=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[J.id]=new Ci(1,1,{generateMipmaps:!0,type:Ke?Ni:Si,minFilter:Is,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[J.id],$e=J.viewport||xe;Ue.setSize($e.z*w.transmissionResolutionScale,$e.w*w.transmissionResolutionScale);let Fe=w.getRenderTarget(),Xe=w.getActiveCubeFace(),nt=w.getActiveMipmapLevel();w.setRenderTarget(Ue),w.getClearColor(ee),Re=w.getClearAlpha(),Re<1&&w.setClearColor(16777215,.5),w.clear(),de&&We.render(oe);let ct=w.toneMapping;w.toneMapping=Cs;let Et=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),M.setupLightsView(J),O===!0&&se.setGlobalState(w.clippingPlanes,J),Cc(A,oe,J),Ee.updateMultisampleRenderTarget(Ue),Ee.updateRenderTargetMipmap(Ue),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let bt=0,dn=W.length;bt<dn;bt++){let jt=W[bt],{object:Gt,geometry:Yn,material:Ze,group:ci}=jt;if(Ze.side===yt&&Gt.layers.test(J.layers)){let Lt=Ze.side;Ze.side=mn,Ze.needsUpdate=!0,zm(Gt,oe,J,Yn,Ze,ci),Ze.side=Lt,Ze.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ee.updateMultisampleRenderTarget(Ue),Ee.updateRenderTargetMipmap(Ue))}w.setRenderTarget(Fe,Xe,nt),w.setClearColor(ee,Re),Et!==void 0&&(J.viewport=Et),w.toneMapping=ct}function Cc(A,W,oe){let J=W.isScene===!0?W.overrideMaterial:null;for(let j=0,Ue=A.length;j<Ue;j++){let $e=A[j],{object:Fe,geometry:Xe,group:nt}=$e,ct=$e.material;ct.allowOverride===!0&&J!==null&&(ct=J),Fe.layers.test(oe.layers)&&zm(Fe,W,oe,Xe,ct,nt)}}function zm(A,W,oe,J,j,Ue){z!==null&&j.isNodeMaterial&&z.setObject(A,j),A.onBeforeRender(w,W,oe,J,j,Ue),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(w,W,oe,J,A,Ue),j.transparent===!0&&j.side===yt&&j.forceSinglePass===!1?(j.side=mn,j.needsUpdate=!0,w.renderBufferDirect(oe,W,J,j,A,Ue),j.side=Rs,j.needsUpdate=!0,w.renderBufferDirect(oe,W,J,j,A,Ue),j.side=yt):w.renderBufferDirect(oe,W,J,j,A,Ue),A.onAfterRender(w,W,oe,J,j,Ue)}function km(A){let W=0;for(let oe of A)oe.texture!==null&&W++;return W}function sl(A,W,oe){W.isScene!==!0&&(W=le);let J=ae.get(A),j=M.state.lights,Ue=M.state.shadowsArray,$e=j.state.version,Fe=pe.getParameters(A,j.state,Ue,W,oe,M.state.lightProbeGridArray),Xe=pe.getProgramCacheKey(Fe),nt=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let ct=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=I.get(A.envMap||J.environment,ct),J.envMapRotation=J.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,nt===void 0&&(A.addEventListener("dispose",vt),nt=new Map,J.programs=nt,J.programVariants=new Map);let Et=nt.get(Xe);if(Et!==void 0){if(J.currentProgram===Et&&J.lightsStateVersion===$e)return Vm(A,Fe),Et}else Fe.uniforms=pe.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,oe,Fe),A.onBeforeCompile(Fe,w),Et=pe.acquireProgram(Fe,Xe),nt.set(Xe,Et),J.uniforms=Fe.uniforms;let Ke=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ke.clippingPlanes=se.uniform),Vm(A,Fe),J.needsLights=W1(A),J.lightsStateVersion=$e,J.needsLights&&(Ke.ambientLightColor.value=j.state.ambient,Ke.sunLights.value=j.state.sun,Ke.sunLightShadows.value=j.state.sunShadow,Ke.directionalLights.value=j.state.directional,Ke.directionalLightShadows.value=j.state.directionalShadow,Ke.spotLights.value=j.state.spot,Ke.spotLightShadows.value=j.state.spotShadow,Ke.rectAreaLights.value=j.state.rectArea,Ke.ltc_1.value=j.state.rectAreaLTC1,Ke.ltc_2.value=j.state.rectAreaLTC2,Ke.pointLights.value=j.state.point,Ke.pointLightShadows.value=j.state.pointShadow,Ke.hemisphereLights.value=j.state.hemi,Ke.sunShadowMatrix.value=j.state.sunShadowMatrix,Ke.sunShadowCascade.value=j.state.sunShadowCascade,Ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ke.spotLightMatrix.value=j.state.spotLightMatrix,Ke.spotLightMap.value=j.state.spotLightMap,Ke.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=km(M.state.lightProbeGridArray),J.currentProgram=Et,J.uniformsList=null,Et}function H1(A,W,oe,J,j){let Ue=ae.get(A),$e=Ue.currentProgram.id+","+J+","+j,Fe=Ue.programVariants.get($e);return Fe===void 0?(Fe=sl(A,W,oe),Ue.programVariants.set($e,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=J,Ue.toneMapping=j),Fe}function Hm(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Na.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Vm(A,W){let oe=ae.get(A);oe.outputColorSpace=W.outputColorSpace,oe.batching=W.batching,oe.batchingColor=W.batchingColor,oe.instancing=W.instancing,oe.instancingColor=W.instancingColor,oe.instancingMorph=W.instancingMorph,oe.skinning=W.skinning,oe.morphTargets=W.morphTargets,oe.morphNormals=W.morphNormals,oe.morphColors=W.morphColors,oe.morphTargetsCount=W.morphTargetsCount,oe.numClippingPlanes=W.numClippingPlanes,oe.numIntersection=W.numClipIntersection,oe.vertexAlphas=W.vertexAlphas,oe.vertexTangents=W.vertexTangents,oe.toneMapping=W.toneMapping}function V1(A,W,oe,J,j){W.isScene!==!0&&(W=le),Ee.resetTextureUnits();let Ue=W.fog,$e=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,Fe=ie===null?w.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:St.workingColorSpace,Xe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,nt=I.get(J.envMap||$e,Xe),ct=J.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Et=!!oe.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ke=!!oe.morphAttributes.position,bt=!!oe.morphAttributes.normal,dn=!!oe.morphAttributes.color,jt=Cs;J.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(jt=w.toneMapping);let Gt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Yn=Gt!==void 0?Gt.length:0,Ze=ae.get(J),ci=M.state.lights;if(O===!0&&(V===!0||A!==$)){let rn=A===$&&J.id===ne;se.setState(J,A,rn)}let Lt=!1,$r=!1;J.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==ci.state.version||j.isBatchedMesh&&Ze.batching===!1||!j.isBatchedMesh&&Ze.batching===!0||j.isBatchedMesh&&Ze.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ze.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ze.instancing===!1||!j.isInstancedMesh&&Ze.instancing===!0||j.isSkinnedMesh&&Ze.skinning===!1||!j.isSkinnedMesh&&Ze.skinning===!0||j.isInstancedMesh&&Ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ze.instancingMorph===!1&&j.morphTexture!==null||Ze.envMap!==nt||J.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==se.numPlanes||Ze.numIntersection!==se.numIntersection)||Ze.vertexAlphas!==ct||Ze.vertexTangents!==Et||Ze.morphTargets!==Ke||Ze.morphNormals!==bt||Ze.morphColors!==dn||Ze.morphTargetsCount!==Yn||Ze.numLightProbeGrids!==km(M.state.lightProbeGridArray)?Lt=!0:(Ze.outputColorSpace!==Fe||Ze.toneMapping!==jt)&&($r=!0):(Lt=!0,Ze.__version=J.version);let $n=Ze.currentProgram;(Lt===!0||$r===!0)&&($n=$r===!0?H1(J,W,j,Fe,jt):sl(J,W,j),z&&J.isNodeMaterial&&z.onUpdateProgram(J,$n,Ze));let Ic=!1,_r=!1,Zr=!1,Tt=$n.getUniforms(),Bn=Ze.uniforms;if(Z.useProgram($n.program)&&(Ic=!0,_r=!0,Zr=!0),J.id!==ne&&(ne=J.id,_r=!0),Ic||$!==A){Z.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Tt.setValue(L,"projectionMatrix",A.projectionMatrix),Tt.setValue(L,"viewMatrix",A.matrixWorldInverse);let An=Tt.map.cameraPosition;An!==void 0&&An.setValue(L,Y.setFromMatrixPosition(A.matrixWorld)),me.logarithmicDepthBuffer&&Tt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,_r=!0,Zr=!0)}if(Ze.needsLights&&(ci.state.sunShadowMap.length>0&&Tt.setValue(L,"sunShadowMap",ci.state.sunShadowMap,Ee),ci.state.directionalShadowMap.length>0&&Tt.setValue(L,"directionalShadowMap",ci.state.directionalShadowMap,Ee),ci.state.spotShadowMap.length>0&&Tt.setValue(L,"spotShadowMap",ci.state.spotShadowMap,Ee),ci.state.pointShadowMap.length>0&&Tt.setValue(L,"pointShadowMap",ci.state.pointShadowMap,Ee)),j.isSkinnedMesh){Tt.setOptional(L,j,"bindMatrix"),Tt.setOptional(L,j,"bindMatrixInverse");let rn=j.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Tt.setValue(L,"boneTexture",rn.boneTexture,Ee))}j.isBatchedMesh&&(Tt.setOptional(L,j,"batchingTexture"),Tt.setValue(L,"batchingTexture",j._matricesTexture,Ee),Tt.setOptional(L,j,"batchingIdTexture"),Tt.setValue(L,"batchingIdTexture",j._indirectTexture,Ee),Tt.setOptional(L,j,"batchingColorTexture"),j._colorsTexture!==null&&Tt.setValue(L,"batchingColorTexture",j._colorsTexture,Ee));let is=oe.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&U.update(j,oe,$n),(_r||Ze.receiveShadow!==j.receiveShadow)&&(Ze.receiveShadow=j.receiveShadow,Tt.setValue(L,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(Bn.envMapIntensity.value=W.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=c2()),_r){if(Tt.setValue(L,"toneMappingExposure",w.toneMappingExposure),Ze.needsLights&&G1(Bn,Zr),Ue&&J.fog===!0&&Ae.refreshFogUniforms(Bn,Ue),Ae.refreshMaterialUniforms(Bn,J,we,Ye,M.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let rn=v,An=0;for(let _s of M.state.lightProbeGridArray)_s.texture!==null&&(rn.textures[An]=_s.texture,rn.min[An]=_s.boundingBox.min,rn.max[An]=_s.boundingBox.max,rn.resolution[An]=_s.resolution,rn.intensity[An]=_s.intensity,An++);for(let _s in rn)rn[_s].length=An;Bn.probesSH.value=rn.textures,Bn.probesMin.value=rn.min,Bn.probesMax.value=rn.max,Bn.probesResolution.value=rn.resolution,Bn.probesIntensity.value=rn.intensity}Na.upload(L,Hm(Ze),Bn,Ee)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Na.upload(L,Hm(Ze),Bn,Ee),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(L,"center",j.center),Tt.setValue(L,"modelViewMatrix",j.modelViewMatrix),Tt.setValue(L,"normalMatrix",j.normalMatrix),Tt.setValue(L,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let rn=J.uniformsGroups;for(let An=0,_s=rn.length;An<_s;An++){let Wm=rn[An];Oe.update(Wm,$n),Oe.bind(Wm,$n)}}return $n}function G1(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function W1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,W,oe){let J=ae.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),ae.get(A.texture).__webglTexture=W,ae.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:oe,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let oe=ae.get(A);oe.__webglFramebuffer=W,oe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,oe=0){ie=A,K=W,q=oe;let J=null,j=!1,Ue=!1;if(A){let Fe=ae.get(A);if(Fe.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(L.FRAMEBUFFER,Fe.__webglFramebuffer),xe.copy(A.viewport),Me.copy(A.scissor),et=A.scissorTest,Z.viewport(xe),Z.scissor(Me),Z.setScissorTest(et),ne=-1;return}else if(Fe.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(Fe.__hasExternalTextures)Ee.rebindTextures(A,ae.get(A.texture).__webglTexture,ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ct=A.depthTexture;if(Fe.__boundDepthTexture!==ct){if(ct!==null&&ae.has(ct)&&(A.width!==ct.image.width||A.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}let Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ue=!0);let nt=ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?J=nt[W][oe]:J=nt[W],j=!0):A.samples>0&&Ee.useMultisampledRTT(A)===!1?J=ae.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?J=nt[oe]:J=nt,xe.copy(A.viewport),Me.copy(A.scissor),et=A.scissorTest}else xe.copy(ze).multiplyScalar(we).round(),Me.copy(tt).multiplyScalar(we).round(),et=_t;if(oe!==0&&(J=F),Z.bindFramebuffer(L.FRAMEBUFFER,J)&&Z.drawBuffers(A,J),Z.viewport(xe),Z.scissor(Me),Z.setScissorTest(et),j){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,oe)}else if(Ue){let Fe=W;for(let Xe=0;Xe<A.textures.length;Xe++){let nt=ae.get(A.textures[Xe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,oe,Fe)}}else if(A!==null&&oe!==0){let Fe=ae.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,oe)}ne=-1};function Gm(A){let W=ae.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=me.textureFormatReadable(A.format),W.__typeReadable=me.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,oe,J,j,Ue,$e,Fe=0){if(!(A&&A.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let nt=Z.getBoundFramebuffer(L.READ_FRAMEBUFFER);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Xe);try{let ct=A.textures[Fe],Et=ct.format,Ke=ct.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let bt=Gm(ct);if(bt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-J&&oe>=0&&oe<=A.height-j&&L.readPixels(W,oe,J,j,Ce.convert(Et),Ce.convert(Ke),Ue)}finally{Z.bindFramebuffer(L.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(A,W,oe,J,j,Ue,$e,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(W>=0&&W<=A.width-J&&oe>=0&&oe<=A.height-j){let nt=Z.getBoundFramebuffer(L.READ_FRAMEBUFFER);Z.bindFramebuffer(L.READ_FRAMEBUFFER,Xe);let ct=A.textures[Fe],Et=ct.format,Ke=ct.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe);let bt=Gm(ct);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,dn),L.bufferData(L.PIXEL_PACK_BUFFER,Ue.byteLength,L.STREAM_READ),L.readPixels(W,oe,J,j,Ce.convert(Et),Ce.convert(Ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(L.READ_FRAMEBUFFER,nt);let jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await wg(L,jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,dn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ue),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(dn),L.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,oe=0){let J=Math.pow(2,-oe),j=Math.floor(A.image.width*J),Ue=Math.floor(A.image.height*J),$e=W!==null?W.x:0,Fe=W!==null?W.y:0;Ee.setTexture2D(A,0),Z.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,oe,0,0,$e,Fe,j,Ue),Z.unbindTexture()},this.copyTextureToTexture=function(A,W,oe=null,J=null,j=0,Ue=0){let $e,Fe,Xe,nt,ct,Et,Ke,bt,dn,jt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(oe!==null)$e=oe.max.x-oe.min.x,Fe=oe.max.y-oe.min.y,Xe=oe.isBox3?oe.max.z-oe.min.z:1,nt=oe.min.x,ct=oe.min.y,Et=oe.isBox3?oe.min.z:0;else{let Tt=Math.pow(2,-j);$e=Math.floor(A.width*Tt),Fe=Math.floor(A.height*Tt),A.isDataArrayTexture?Xe=jt.depth:A.isData3DTexture?Xe=Math.floor(jt.depth*Tt):Xe=1,nt=0,ct=0,Et=0}J!==null?(Ke=J.x,bt=J.y,dn=J.z):(Ke=0,bt=0,dn=0);let Gt=Ce.convert(W.format),Yn=Ce.convert(W.type),Ze;W.isData3DTexture?(Ee.setTexture3D(W,0),Ze=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ee.setTexture2DArray(W,0),Ze=L.TEXTURE_2D_ARRAY):(Ee.setTexture2D(W,0),Ze=L.TEXTURE_2D),Z.activeTexture(L.TEXTURE0),Z.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),Z.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Z.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);let ci=Z.getParameter(L.UNPACK_ROW_LENGTH),Lt=Z.getParameter(L.UNPACK_IMAGE_HEIGHT),$r=Z.getParameter(L.UNPACK_SKIP_PIXELS),$n=Z.getParameter(L.UNPACK_SKIP_ROWS),Ic=Z.getParameter(L.UNPACK_SKIP_IMAGES);Z.pixelStorei(L.UNPACK_ROW_LENGTH,jt.width),Z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jt.height),Z.pixelStorei(L.UNPACK_SKIP_PIXELS,nt),Z.pixelStorei(L.UNPACK_SKIP_ROWS,ct),Z.pixelStorei(L.UNPACK_SKIP_IMAGES,Et);let _r=A.isDataArrayTexture||A.isData3DTexture,Zr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let Tt=ae.get(A),Bn=ae.get(W),is=ae.get(Tt.__renderTarget),rn=ae.get(Bn.__renderTarget);Z.bindFramebuffer(L.READ_FRAMEBUFFER,is.__webglFramebuffer),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let An=0;An<Xe;An++)_r&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(A).__webglTexture,j,Et+An),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(W).__webglTexture,Ue,dn+An)),L.blitFramebuffer(nt,ct,nt+$e,ct+Fe,Ke,bt,Ke+$e,bt+Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||ae.has(A)){let Tt=ae.get(A),Bn=ae.get(W);Z.bindFramebuffer(L.READ_FRAMEBUFFER,k),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,G);for(let is=0;is<Xe;is++)_r?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Tt.__webglTexture,j,Et+is):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Tt.__webglTexture,j),Zr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bn.__webglTexture,Ue,dn+is):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Bn.__webglTexture,Ue),j!==0?L.blitFramebuffer(nt,ct,nt+$e,ct+Fe,Ke,bt,Ke+$e,bt+Fe,L.COLOR_BUFFER_BIT,L.NEAREST):Zr?L.copyTexSubImage3D(Ze,Ue,Ke,bt,dn+is,nt,ct,$e,Fe):L.copyTexSubImage2D(Ze,Ue,Ke,bt,nt,ct,$e,Fe);Z.bindFramebuffer(L.READ_FRAMEBUFFER,null),Z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zr?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ze,Ue,Ke,bt,dn,$e,Fe,Xe,Gt,Yn,jt.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(Ze,Ue,Ke,bt,dn,jt.width,jt.height,Xe,Gt,jt.data):L.texSubImage3D(Ze,Ue,Ke,bt,dn,$e,Fe,Xe,Gt,Yn,jt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,$e,Fe,Gt,Yn,jt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,jt.width,jt.height,Gt,jt.data):L.texSubImage2D(L.TEXTURE_2D,Ue,Ke,bt,$e,Fe,Gt,Yn,jt);Z.pixelStorei(L.UNPACK_ROW_LENGTH,ci),Z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Lt),Z.pixelStorei(L.UNPACK_SKIP_PIXELS,$r),Z.pixelStorei(L.UNPACK_SKIP_ROWS,$n),Z.pixelStorei(L.UNPACK_SKIP_IMAGES,Ic),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&L.generateMipmap(Ze),Z.unbindTexture()},this.initRenderTarget=function(A){ae.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),Z.unbindTexture()},this.resetState=function(){K=0,q=0,ie=null,Z.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};function gx(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ut;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0,p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in h.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(h.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in h.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(h.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let m=0;m<p.count;++m)h.push(p.getX(m)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=mx(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][d]);let m=mx(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}}return c}function mx(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ti:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new wt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,p=u.count;d<p;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var u2=new Float64Array(1),k3=new Int32Array(u2.buffer);function lp(i,e){if(e===Of)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===La||e===ac){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===La)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var hc=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(e-t)*n+t}};var Fa=class{constructor(e=new N,t=new zn,n=0,s=0,r=0,o=0,a=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=o,this.segmentCount=a}};var dc={Single:"single",Double:"double"},Oa={Deciduous:"deciduous",Evergreen:"evergreen"};var bo=class{constructor(){this.seed=0,this.type=Oa.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:dc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let n in e)if(e.hasOwnProperty(n)&&t.hasOwnProperty(n)){let s=e[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,t[n]):t[n]=s}}};var xx={seed:26867,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":48,"2":75,"3":60},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":23.87,"1":18,"2":5.59,"3":4.6},radius:{"0":.81,"1":.56,"2":.76,"3":.7},sections:{"0":12,"1":10,"2":10,"3":10},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:30,start:0,size:2.05,sizeVariance:.717,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var _x={seed:36330,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":48,"2":75,"3":60},children:{"0":7,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.03,"1":.25,"2":.2,"3":.09},length:{"0":43.47,"1":27.14,"2":9.51,"3":4.6},radius:{"0":2,"1":.63,"2":.76,"3":.7},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":12,"1":6,"2":4,"3":3},start:{"1":.23,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:16,start:0,size:2.67,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var vx={seed:29919,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":39,"2":39,"3":51},children:{"0":10,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":-.05,"1":.2,"2":.16,"3":.049999999999999996},length:{"0":45,"1":29.42,"2":15.3,"3":4.6},radius:{"0":3.03,"1":.53,"2":.79,"3":1.11},sections:{"0":12,"1":8,"2":6,"3":4},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.32,"2":.34,"3":0},taper:{"0":.7,"1":.6199999999999999,"2":.7599999999999999,"3":0},twist:{"0":.09,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:30,count:10,start:.01,size:4.62,sizeVariance:.72,tint:16777215,alphaTest:.5},trellis:{enabled:!1}};var yx={seed:36330,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":70,"2":35,"3":7},children:{"0":4,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.010869565217391311},gnarliness:{"0":.04,"1":-.010000000000000007,"2":.12,"3":.02},length:{"0":23.99,"1":3.36,"2":7.699999999999999,"3":1},radius:{"0":.36999999999999994,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.44999999999999996,"2":.32999999999999996,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:13,start:.2,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var Oh={seed:18020,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":75,"2":32,"3":7},children:{"0":10,"1":3,"2":3},force:{direction:{x:0,y:1,z:0},strength:.0148},gnarliness:{"0":.05,"1":.12,"2":.12,"3":.02},length:{"0":50,"1":6.07,"2":11.19,"3":1},radius:{"0":.72,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.59,"2":.35,"3":0},taper:{"0":.37,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:30,count:11,start:.124,size:2.5,sizeVariance:.7,tint:16775778,alphaTest:.5},trellis:{enabled:!1}};var Sx={seed:30631,type:"deciduous",bark:{type:"Bark002",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:2,angle:{"1":47,"2":63,"3":7},children:{"0":10,"1":6,"2":0},force:{direction:{x:0,y:1,z:0},strength:.021739130434782622},gnarliness:{"0":.05,"1":-.030000000000000006,"2":.12,"3":.02},length:{"0":69.60000000000001,"1":18.56,"2":11.19,"3":1},radius:{"0":1.11,"1":.5800000000000001,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.62,"2":.049999999999999975,"3":0},taper:{"0":.7000000000000001,"1":.13,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:36,count:20,start:.15217391304347827,size:3.4782608695652173,sizeVariance:.7,tint:16580390,alphaTest:.5},trellis:{enabled:!1}};var Bh={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":21.521739130434785,"2":62.608695652173914,"3":60},children:{"0":7,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.11,"1":.09,"2":.05,"3":.09},length:{"0":.1,"1":15.302173913043479,"2":5.59,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":6,"1":6,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.53,"2":.33,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.07,"2":0,"3":0}},leaves:{type:"ash",billboard:"double",angle:55,count:12,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var Mx={seed:45590,type:"deciduous",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:2,angle:{"1":19.565217391304348,"2":27.39130434782609,"3":60},children:{"0":10,"1":3,"2":2},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.021739130434782594,"1":.10869565217391308,"2":.05,"3":.09},length:{"0":.1,"1":19.645652173913046,"2":7.701086956521739,"3":4.6},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.76,"3":.7},sections:{"0":3,"1":4,"2":10,"3":10},segments:{"0":4,"1":4,"2":4,"3":3},start:{"1":.6413043478260869,"2":.7065217391304348,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3586956521739131,"1":-.043478260869565244,"2":0,"3":0}},leaves:{type:"aspen",billboard:"double",angle:55,count:7,start:0,size:2.4456521739130435,sizeVariance:.717,tint:14745557,alphaTest:.5},trellis:{enabled:!1}};var bx={seed:31343,type:"evergreen",bark:{type:"Bark001",tint:13552830,flatShading:!1,textured:!0,textureScale:{x:.5,y:5}},branch:{levels:3,angle:{"1":66.52173913043478,"2":52.82608695652174,"3":0},children:{"0":13,"1":4,"2":4},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05434782608695654,"1":.06521739130434778,"2":.05,"3":.09},length:{"0":10.958695652173914,"1":21.81739130434783,"2":13.130434782608695,"3":5.529347826086957},radius:{"0":.5793478260869566,"1":.9521739130434783,"2":.6858695652173914,"3":.7391304347826086},sections:{"0":4,"1":3,"2":3,"3":10},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.14130434782608695,"2":.29347826086956524,"3":0},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":.3,"1":-.03260869565217389,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:54,count:3,start:.15217391304347827,size:3.0434782608695654,sizeVariance:.45652173913043476,tint:10339327,alphaTest:.5},trellis:{enabled:!1}};var Ex={seed:30895,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":4,"1":2,"2":3},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{"0":.07,"1":-.08,"2":.11,"3":.09},length:{"0":28.08,"1":4.55,"2":9.78,"3":7.16},radius:{"0":1,"1":1.02,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:14,start:.16,size:1.38,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var zh={seed:35729,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":58,"3":32},children:{"0":6,"1":4,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":0,"1":-.1,"2":-.15,"3":.09},length:{"0":37.24,"1":11.08,"2":12.39,"3":7.16},radius:{"0":1.41,"1":.9,"2":.69,"3":1.19},sections:{"0":8,"1":6,"2":3,"3":1},segments:{"0":7,"1":5,"2":3,"3":3},start:{"1":.49,"2":.06,"3":.12},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:42,count:18,start:.16,size:2.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var Tx={seed:23399,type:"deciduous",bark:{type:"Bark001",tint:16774097,flatShading:!1,textured:!0,textureScale:{x:1,y:10}},branch:{levels:3,angle:{"1":54,"2":43,"3":32},children:{"0":9,"1":5,"2":3},force:{direction:{x:0,y:1,z:0},strength:.02},gnarliness:{"0":-.04,"1":.16,"2":-.06,"3":.09},length:{"0":47.7,"1":29.39,"2":17.62,"3":7.16},radius:{"0":3,"1":.69,"2":.69,"3":1.19},sections:{"0":16,"1":9,"2":8,"3":3},segments:{"0":12,"1":5,"2":3,"3":3},start:{"1":.35,"2":.1,"3":0},taper:{"0":.73,"1":.42,"2":.69,"3":.75},twist:{"0":-.23,"1":.42,"2":0,"3":0}},leaves:{type:"oak",billboard:"double",angle:36,count:10,start:.16,size:4.5,sizeVariance:.7,tint:14013901,alphaTest:.5},trellis:{enabled:!1}};var wx={seed:11744,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":117,"2":60,"3":60},children:{"0":91,"1":7,"2":5},force:{direction:{x:0,y:1,z:0},strength:0},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":39.55,"1":12.12,"2":10,"3":1},radius:{"0":.55,"1":.41,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.16,"2":.3,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:10,count:21,start:0,size:.965,sizeVariance:.7,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var kh={seed:13977,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":110,"2":16,"3":60},children:{"0":82,"1":3,"2":5},force:{direction:{x:0,y:1,z:0},strength:-.003},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":50,"1":23.87,"2":14.08,"3":1},radius:{"0":1.05,"1":.36,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.27,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:39,count:30,start:.09,size:1.435,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var Ax={seed:44166,type:"evergreen",bark:{type:"Bark003",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},branch:{levels:1,angle:{"1":129.1304347826087,"2":16,"3":60},children:{"0":100,"1":3,"2":0},force:{direction:{x:0,y:1,z:0},strength:.009000000000000001},gnarliness:{"0":.05,"1":.08,"2":0,"3":0},length:{"0":65.25217391304348,"1":34.84782608695652,"2":27.246739130434783,"3":1},radius:{"0":1.271739130434783,"1":.366304347826087,"2":.7,"3":.7},sections:{"0":12,"1":10,"2":8,"3":6},segments:{"0":8,"1":6,"2":4,"3":3},start:{"1":.29347826086956524,"2":.14,"3":.3},taper:{"0":.7,"1":.7,"2":.7,"3":.7},twist:{"0":0,"1":0,"2":0,"3":0}},leaves:{type:"pine",billboard:"double",angle:17,count:18,start:.07608695652173914,size:2.608695652173913,sizeVariance:.201,tint:16777215,alphaTest:.3},trellis:{enabled:!1}};var Rx={seed:41563,type:"deciduous",bark:{type:"Bark001",tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:8}},branch:{levels:3,angle:{"1":26,"2":79,"3":0},children:{"0":7,"1":5,"2":1},force:{direction:{x:0,y:1,z:0},strength:.026},gnarliness:{"0":0,"1":.02,"2":-.41,"3":.09},length:{"0":4.8,"1":16.9,"2":11.3,"3":11.1},radius:{"0":.27,"1":.71,"2":.84,"3":.48},sections:{"0":6,"1":12,"2":10,"3":4},segments:{"0":3,"1":3,"2":3,"3":3},start:{"1":.19,"2":.1,"3":.06},taper:{"0":.6,"1":.5,"2":.5,"3":.5},twist:{"0":-.02,"1":-.01,"2":.09,"3":0}},leaves:{type:"ash",billboard:"single",angle:30,count:13,start:0,size:1.7,sizeVariance:.5,tint:15204310,alphaTest:.5},trellis:{enabled:!0,position:{x:0,y:0,z:1.3},width:20,height:32,spacing:4,force:{strength:.014,maxDistance:18.2,falloff:1.3},cylinderRadius:.08,visible:!0,color:5519173}};var A2={"Ash Small":xx,"Ash Medium":_x,"Ash Large":vx,"Aspen Small":yx,"Aspen Medium":Oh,"Aspen Large":Sx,"Bush 1":Bh,"Bush 2":Mx,"Bush 3":bx,"Oak Small":Ex,"Oak Medium":zh,"Oak Large":Tx,"Pine Small":wx,"Pine Medium":kh,"Pine Large":Ax,Trellis:Rx};function Cx(i){let e=A2[i];return e?structuredClone(e):new bo}var Hh=class extends it{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new ei({color:e.color,roughness:.8}),this.hCylinderGeo=new Xt(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Xt(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let s=0;s<t;s++){let r=s*e.spacing,o=new zt(this.hCylinderGeo,this.material);o.position.set(e.position.x,e.position.y+r,e.position.z),this.add(o)}let n=Math.floor(e.width/e.spacing)+1;for(let s=0;s<n;s++){let r=-e.width/2+s*e.spacing,o=new zt(this.vCylinderGeo,this.material);o.position.set(e.position.x+r,e.position.y+e.height/2,e.position.z),this.add(o)}}getNearestPoint(e){let t=this.options,n=t.position.x,s=t.position.y,r=t.position.z,o=n-t.width/2,a=n+t.width/2,c=s,l=s+t.height,u=Math.max(o,Math.min(a,e.x)),h=Math.max(c,Math.min(l,e.y)),d=Math.round((h-c)/t.spacing)*t.spacing+c,p=Math.max(c,Math.min(l,d)),m=Math.round((u-o)/t.spacing)*t.spacing+o,x=Math.max(o,Math.min(a,m)),f=new N(u,p,r),g=new N(x,h,r),_=e.distanceTo(f),S=e.distanceTo(g);return _<S?f:g}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Vh=class i extends it{rng;options;branchQueue=[];constructor(e=new bo){super(),this.name="Tree",this.branchesMesh=new zt,this.leavesMesh=new zt,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){let t=Cx(e);this.loadFromJson(t)}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:dc.Single}}];generate(){this.#i(),this.#t();let e=this.#n();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=i.defaultLODLevels){this.#i(),this.#t();let t=this.#r(),n=this.#o();this.lod=new wl,this.lod.name="TreeLOD",[...e].sort((r,o)=>(r.distance??0)-(o.distance??0)).forEach((r,o)=>{let a=this.#n(r.detail??{}),c,l;o===0?(this.branches=a.branches,this.leaves=a.leaves,c=this.branchesMesh,l=this.leavesMesh,c.geometry.dispose(),c.material.dispose(),l.geometry.dispose(),l.material.dispose()):(c=new zt,l=new zt),c.geometry=this.#e(a.branches),c.material=t,l.geometry=this.#e(a.leaves),l.material=n;for(let h of[c,l])h.castShadow=!0,h.receiveShadow=!0;let u=new it;u.add(c,l),this.lod.addLevel(u,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#n(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new hc(this.options.seed),this.branchQueue.push(new Fa(new N,new zn,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#a(e)}}#n(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),n=e.segmentFactor??1,s=Math.max(1,Math.floor(e.leafStride??1)),r=e.leafScale??1,o=e.billboard??this.options.leaves.billboard,a={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},c={verts:[],normals:[],indices:[],uvs:[]};for(let l of this.skeleton.branches)this.#c(a,l,t,n);for(let l=0;l<this.skeleton.leaves.length;l+=s)this.#l(c,this.skeleton.leaves[l],r,o);return{branches:a,leaves:c}}#a(e){let t=e.orientation.clone(),n=e.origin.clone(),s=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let o=0;o<=e.sectionCount;o++){let a=e.radius;o===e.sectionCount&&e.level===this.options.branch.levels?a=.001:this.options.type===Oa.Deciduous?a*=1-this.options.branch.taper[e.level]*(o/e.sectionCount):this.options.type===Oa.Evergreen&&(a*=1-o/e.sectionCount),r.push({origin:n.clone(),orientation:t.clone(),radius:a}),n.add(new N(0,s,0).applyEuler(t));let c=Math.max(1,1/Math.sqrt(a))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(c,-c),t.z+=this.rng.random(c,-c);let l=new Ct().setFromEuler(t),u=new Ct().setFromAxisAngle(new N(0,1,0),this.options.branch.twist[e.level]);l.multiply(u);let h=new N(0,1,0).applyQuaternion(l),d=new N().copy(this.options.branch.force.direction).normalize(),p=new N().crossVectors(h,d),m=p.length();if(m>1e-6){p.divideScalar(m);let x=Math.atan2(m,h.dot(d)),f=this.options.branch.force.strength/a,g=Math.max(-x,Math.min(x,f));l.premultiply(new Ct().setFromAxisAngle(p,g))}if(this.options.trellis.enabled){let x=this.calculateTrellisForce(n,a);if(x){let f=new Ct().setFromUnitVectors(new N(0,1,0),x.direction);l.rotateTowards(f,x.strength)}}t.setFromQuaternion(l)}if(this.skeleton.branches.push({sections:r,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let o=r[r.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new Fa(o.origin,o.orientation,this.options.branch.length[e.level+1],o.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#s(o.origin,o.orientation)}e.level===this.options.branch.levels?this.generateLeaves(r):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,r)}generateChildBranches(e,t,n){let s=this.rng.random(),r=this.options.branch.start[t],o=(1-r)/e,a=this.shuffledIndices(e);for(let c=0;c<e;c++){let l=r+(c+this.rng.random())*o,u=Math.floor(l*(n.length-1)),h,d;h=n[u],u===n.length-1?d=h:d=n[u+1];let p=(l-u/(n.length-1))/(1/(n.length-1)),m=new N().lerpVectors(h.origin,d.origin,p),x=this.options.branch.radius[t]*((1-p)*h.radius+p*d.radius),f=new Ct().setFromEuler(h.orientation),g=new Ct().setFromEuler(d.orientation),_=new zn().setFromQuaternion(g.slerp(f,p)),S=this.rng.random(.5,-.5),v=2*Math.PI*(s+(a[c]+S)/e),E=new Ct().setFromAxisAngle(new N(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),M=new Ct().setFromAxisAngle(new N(0,1,0),v),y=new Ct().setFromEuler(_),b=new zn().setFromQuaternion(y.multiply(M.multiply(E))),C=this.options.branch.length[t]*(this.options.type===Oa.Evergreen?1-l:1);this.branchQueue.push(new Fa(m,b,C,x,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,o=this.shuffledIndices(n);for(let a=0;a<n;a++){let c=s+(a+this.rng.random())*r,l=Math.floor(c*(e.length-1)),u,h;u=e[l],l===e.length-1?h=u:h=e[l+1];let d=(c-l/(e.length-1))/(1/(e.length-1)),p=new N().lerpVectors(u.origin,h.origin,d),m=new Ct().setFromEuler(u.orientation),x=new Ct().setFromEuler(h.orientation),f=new zn().setFromQuaternion(x.slerp(m,d)),g=this.rng.random(.5,-.5),_=2*Math.PI*(t+(o[a]+g)/n),S=new Ct().setFromAxisAngle(new N(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new Ct().setFromAxisAngle(new N(0,1,0),_),E=new Ct().setFromEuler(f),M=new zn().setFromQuaternion(E.multiply(v.multiply(S)));this.#s(p,M)}}#s(e,t){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:n})}#l(e,t,n,s){let r=e.verts.length/3,{origin:o,orientation:a}=t,c=t.size*n,l=c,u=c,h=d=>{let p=[new N(-l/2,u,0),new N(-l/2,0,0),new N(l/2,0,0),new N(l/2,u,0)].map(v=>v.applyEuler(new zn(0,d,0)).applyEuler(a).add(o));e.verts.push(p[0].x,p[0].y,p[0].z,p[1].x,p[1].y,p[1].z,p[2].x,p[2].y,p[2].z,p[3].x,p[3].y,p[3].z);let m=new N(0,0,1).applyEuler(a),x=this.options.leaves.roundedNormals,f=x?new N().copy(m).add(p[0]).sub(o).normalize():m,g=x?new N().copy(m).add(p[1]).sub(o).normalize():m,_=x?new N().copy(m).add(p[2]).sub(o).normalize():m,S=x?new N().copy(m).add(p[3]).sub(o).normalize():m;e.normals.push(f.x,f.y,f.z,g.x,g.y,g.z,_.x,_.y,_.z,S.x,S.y,S.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};h(0),s===dc.Double&&h(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(n,s)=>s);for(let n=e-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}#c(e,t,n,s){let{sections:r,segmentCount:o,baseRadius:a}=t,c=Math.max(3,Math.round(o*s)),l=Math.max(1,Math.round(a*this.options.bark.textureScale.x)),u=[];for(let g=0;g<r.length;g+=n)u.push(r[g]);(r.length-1)%n!==0&&u.push(r[r.length-1]);let h=e.verts.length/3;for(let g=0;g<u.length;g++){let _=u[g],S;for(let v=0;v<c;v++){let E=2*Math.PI*v/c,M=new N(Math.cos(E),0,Math.sin(E)).multiplyScalar(_.radius).applyEuler(_.orientation).add(_.origin),y=new N(Math.cos(E),0,Math.sin(E)).applyEuler(_.orientation).normalize(),b=new ge(v/c*l,g%2===0?0:1);e.verts.push(...Object.values(M)),e.normals.push(...Object.values(y)),e.uvs.push(...Object.values(b)),v===0&&(S={vertex:M,normal:y,uv:b})}e.verts.push(...Object.values(S.vertex)),e.normals.push(...Object.values(S.normal)),e.uvs.push(l,S.uv.y)}let d,p,m,x,f=c+1;for(let g=0;g<u.length-1;g++)for(let _=0;_<c;_++)d=h+g*f+_,p=h+g*f+(_+1),m=d+f,x=p+f,e.indices.push(d,m,p,p,m,x)}#e(e){let t=new ut;return t.setAttribute("position",new wt(new Float32Array(e.verts),3)),t.setAttribute("normal",new wt(new Float32Array(e.normals),3)),t.setAttribute("uv",new wt(new Float32Array(e.uvs),2)),t.setIndex(new wt(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#r(){let e=new ei({name:"branches",flatShading:this.options.bark.flatShading,color:new Be(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Cn,r.wrapT=Cn,r.repeat.x=1,r.repeat.y=1/t.y,r):null;n.color&&(e.map=s(n.color)),n.ao&&(e.aoMap=s(n.ao)),n.normal&&(e.normalMap=s(n.normal)),n.roughness&&(e.roughnessMap=s(n.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let e=new ei({name:"leaves",map:this.options.leaves.map??null,color:new Be(this.options.leaves.tint),side:yt,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new N(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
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
`+t.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Hh(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,n=t.position.x,s=t.position.y,r=t.position.z,o=n-t.width/2,a=n+t.width/2,c=s,l=s+t.height,u=Math.max(o,Math.min(a,e.x)),h=Math.max(c,Math.min(l,e.y)),d=Math.round((h-c)/t.spacing)*t.spacing+c,p=Math.max(c,Math.min(l,d)),m=Math.round((u-o)/t.spacing)*t.spacing+o,x=Math.max(o,Math.min(a,m)),f=new N(u,p,r),g=new N(x,h,r),_=e.distanceTo(f),S=e.distanceTo(g);return _<S?f:g}calculateTrellisForce(e,t){let n=this.options.trellis,s=this.getNearestTrellisPoint(e),r=e.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let o=new N().subVectors(s,e).normalize(),a=1-Math.pow(r/n.force.maxDistance,n.force.falloff),c=n.force.strength*a/t;return{direction:o,strength:c}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};function Ix(i){let e=new Map,t=new Map,n=i.clone();return Px(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Px(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Px(i.children[n],e.children[n],t)}var Gh=class extends As{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mp(t)}),this.register(function(t){return new gp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new yp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new pp(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new _p(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new dp(t)}),this.register(function(t){return new Wh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=cr.extractUrlBase(e);o=cr.resolveURL(l,this.path)}else o=cr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new wa(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Fx){try{o[Mt.KHR_BINARY_GLTF]=new Ip(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Op(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Mt.KHR_MATERIALS_UNLIT:o[h]=new fp;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Pp(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[h]=new Lp;break;case Mt.KHR_MESH_QUANTIZATION:o[h]=new Np;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function R2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function un(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},dp=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],hi);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mo(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fo(u),l.distance=h;break;case"spot":l=new $l(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Us(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},fp=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return kn}extendParams(e,t,n){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],hi),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,fn))}return Promise.all(s)}},pp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(s)}},gp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},xp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},_p=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hi)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,fn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},yp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Sp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(r[0],r[1],r[2],hi),Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},bp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(r[0],r[1],r[2],hi),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,fn)),Promise.all(s)}},Ep=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Tp=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return un(this.parser,e,this.name)!==null?Yt:null}extendMaterialParams(e,t){let n=un(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wp=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ap=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Rp=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Wh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}},Cp=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Zi.TRIANGLES&&l.mode!==Zi.TRIANGLE_STRIP&&l.mode!==Zi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,p=[];for(let m of h){let x=new pt,f=new N,g=new Ct,_=new N(1,1,1),S=new Pi(m.geometry,m.material,d);for(let E=0;E<d;E++)c.TRANSLATION&&f.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,E),c.SCALE&&_.fromBufferAttribute(c.SCALE,E),S.setMatrixAt(E,x.compose(f,g,_));let v=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];S.instanceColor=new nr(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let y=S.geometry;v=new ut,v.name=y.name;for(let b in y.attributes)v.setAttribute(b,y.attributes[b]);for(let b in y.morphAttributes)v.morphAttributes[b]=y.morphAttributes[b];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let b of y.groups)v.addGroup(b.start,b.count,b.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),S.geometry=v}let M=c[E];v.setAttribute(E,new nr(M.array,M.itemSize,M.normalized))}Nt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),p.push(S)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Fx="glTF",fc=12,Lx={JSON:1313821514,BIN:5130562},Ip=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,fc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-fc,r=new DataView(e,fc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Lx.JSON){let l=new Uint8Array(e,fc+o,a);this.content=n.decode(l)}else if(c===Lx.BIN){let l=fc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Pp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Up[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Up[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],p=Ba[d.componentType];l[h]=p.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(let m in p.attributes){let x=p.attributes[m],f=c[m];f!==void 0&&(x.normalized=f)}h(p)},a,l,hi,d)})})}},Lp=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Np=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},Xh=class extends ws{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,m=e*l,x=m-l,f=-2*p+3*d,g=p-d,_=1-f,S=g-d+h;for(let v=0;v!==a;v++){let E=o[x+v+a],M=o[x+v+c]*u,y=o[m+v+a],b=o[m+v]*u;r[v]=_*E+S*M+f*y+g*b}return r}},C2=new Ct,Dp=class extends Xh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return C2.fromArray(r).normalize().toArray(r),r}},Zi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ba={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nx={9728:Qt,9729:In,9984:Ia,9985:Gu,9986:ec,9987:Is},Dx={33071:Vi,33648:ca,10497:Cn},cp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Up={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Nr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},I2={CUBICSPLINE:void 0,LINEAR:no,STEP:to},up={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function P2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ei({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Rs})),i.DefaultMaterial}function Eo(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Us(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function L2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function N2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function D2(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hp(t.attributes):e=i.indices+":"+hp(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hp(i.targets[n]);return e}function hp(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Fp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function U2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var F2=new pt,Op=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new R2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Zl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Eo(r,a,s),Us(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(cr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=cp[s.type],a=Ba[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=cp[s.type],l=Ba[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,f;if(p&&p!==h){let g=Math.floor(d/p),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,S=t.cache.get(_);S||(x=new l(a,g*p,s.count*p/u),S=new ro(x,p/u),t.cache.add(_,S)),f=new Er(S,c,d%p/u,m)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),f=new wt(x,c,m);if(s.sparse!==void 0){let g=cp.SCALAR,_=Ba[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new _(o[1],S,s.sparse.count*g),M=new l(o[2],v,s.sparse.count*c);a!==null&&(f=new wt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let y=0,b=E.length;y<b;y++){let C=E[y];if(f.setX(C,M[y*c]),c>=2&&f.setY(C,M[y*c+1]),c>=3&&f.setZ(C,M[y*c+2]),c>=4&&f.setW(C,M[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=m}return f})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Nx[d.magFilter]||In,u.minFilter=Nx[d.minFilter]||Is,u.wrapS=Dx[d.wrapS]||Cn,u.wrapT=Dx[d.wrapT]||Cn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==In,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(p,m){t.parse(d,p,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let p=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(p),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(p,m){let x=p;t.isImageBitmapLoader===!0&&(x=function(f){let g=new Pn(f);g.needsUpdate=!0,p(g)}),t.load(cr.resolveURL(d,r.path),x,void 0,m)})})}let h=u.then(function(d){return l===!0&&a.revokeObjectURL(c),Us(d,o),d.userData.mimeType=o.mimeType||U2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qi,di.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Sa,di.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ei}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let h=s[Mt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],hi),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,fn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=yt);let u=r.alphaMode||up.OPAQUE;if(u===up.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===up.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==kn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kn){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],hi)}return r.emissiveTexture!==void 0&&o!==kn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,fn)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Us(h,r),t.associations.set(h,{materials:e}),r.extensions&&Eo(s,h,r),h})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ux(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=D2(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Ux(new ut,l,t),l.mode===Zi.TRIANGLE_STRIP?d=d.then(p=>lp(p,ac)):l.mode===Zi.TRIANGLE_FAN&&(d=d.then(p=>lp(p,La))),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?P2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,m=u.length;p<m;p++){let x=u[p],f=o[p],g,_=l[p];if(f.mode===Zi.TRIANGLES||f.mode===Zi.TRIANGLE_STRIP||f.mode===Zi.TRIANGLE_FAN||f.mode===void 0){let S=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&v?new Al(x,_):new zt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(f.mode===Zi.LINES)g=new Cl(x,_);else if(f.mode===Zi.LINE_STRIP)g=new ao(x,_);else if(f.mode===Zi.LINE_LOOP)g=new Il(x,_);else if(f.mode===Zi.POINTS)g=new cs(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(g.geometry.morphAttributes).length>0&&N2(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Us(g,r),f.extensions&&Eo(s,g,f),t.assignFinalMaterial(g),h.push(g)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Eo(s,h[0],r),h[0];let d=new it;r.extensions&&Eo(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=h.length;p<m;p++)d.add(h[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rn(Ch.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new po(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Us(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new pt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rl(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let p=s.channels[h],m=s.samplers[p.sampler],x=p.target,f=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",f)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],m=h[2],x=h[3],f=h[4],g=[];for(let S=0,v=d.length;S<v;S++){let E=d[S],M=p[S],y=m[S],b=x[S],C=f[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let w=n._createAnimationTracks(E,M,y,b,C);if(w)for(let D=0;D<w.length;D++)g.push(w[D])}let _=new Xl(r,void 0,g);return Us(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,F2)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,m=h[0];u.pivot=new N().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new va:l.length>1?u=new it:l.length===1?u=l[0]:u=new Nt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Us(u,r),r.extensions&&Eo(n,u,r),r.matrix!==void 0){let h=new pt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new it;n.name&&(r.name=s.createUniqueName(n.name)),Us(r,n),n.extensions&&Eo(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(Ix(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,p]of s.associations)(d instanceof di||d instanceof Pn)&&h.set(d,p);return u.traverse(d=>{let p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(p){p.morphTargetInfluences&&c.push(p.name?p.name:p.uuid)}Nr[r.path]===Nr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Nr[r.path]){case Nr.weights:u=or;break;case Nr.rotation:u=ar;break;case Nr.translation:case Nr.scale:u=Rr;break;default:switch(n.itemSize){case 1:u=or;break;case 2:case 3:default:u=Rr;break}break}let h=s.interpolation!==void 0?I2[s.interpolation]:no,d=this._getArrayFromAccessor(n);for(let p=0,m=c.length;p<m;p++){let x=new u(c[p]+"."+Nr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Fp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ar?Dp:Xh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function O2(i,e,t){let n=e.attributes,s=new Ii;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let u=Fp(Ba[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let x=Fp(Ba[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new vi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ux(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Up[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return St.workingColorSpace!==hi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${St.workingColorSpace}" not supported.`),Us(i,e),O2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?L2(i,e.targets,t):i})}var Pt=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<560,za=new Ta,B2=new uo(za),z2={},He=(i,e=!0,t=1,n=t)=>z2[i+e+t+"_"+n]||=(()=>{let s=B2.load("assets/"+i+".webp");return s.wrapS=s.wrapT=Cn,s.repeat.set(t,n),s.anisotropy=8,e&&(s.colorSpace=fn),s})(),qh=i=>new Promise((e,t)=>new Gh(za).load("assets/"+i+".glb",n=>{n.scene.updateMatrixWorld(!0),e(n.scene)},void 0,t)),Pe=i=>new ei({roughness:.8,...i}),Sn=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},P=(i,e,t=0,n=0,s=0,r=!0)=>{let o=new zt(i,e);return o.position.set(t,n,s),o.castShadow=r,o.receiveShadow=!0,o};function Vt(i,e=1){i=i.index?i.toNonIndexed():i;let t=i.attributes.position,n=i.attributes.normal,s=new Float32Array(t.count*2);for(let r=0;r<t.count;r+=3){let o=Math.abs(n.getX(r)+n.getX(r+1)+n.getX(r+2)),a=Math.abs(n.getY(r)+n.getY(r+1)+n.getY(r+2)),c=Math.abs(n.getZ(r)+n.getZ(r+1)+n.getZ(r+2));for(let l=r;l<r+3;l++){let u=t.getX(l),h=t.getY(l),d=t.getZ(l),[p,m]=a>o&&a>c?[u,d]:o>c?[d,h]:[u,h];s[l*2]=p/e,s[l*2+1]=m/e}}return i.setAttribute("uv",new wt(s,2)),i}function $t(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new ir(s);return r.anisotropy=8,n&&(r.colorSpace=fn),r}var B={};function Ox(){let i=(e,t,n=1,s=t)=>({normalMap:He(e+"_n",!1,t,s),normalScale:new ge(n,n)});B.wood=Pe({map:He("tra"),...i("tra",1,1.4),color:new Be(1.75,2.45,2.9),roughness:.62}),B.woodDark=Pe({map:He("tra"),...i("tra",1,1.4),color:new Be(.95,1.15,1.2),roughness:.7}),B.stone=Pe({map:He("sten"),...i("sten",1,1.3),roughness:.92,color:new Be(1.15,1.12,1.05)}),B.red=Pe({map:He("panel"),...i("panel",1,1),color:11022879,roughness:.9}),B.white=Pe({map:He("panel"),...i("panel",1,.5),color:16052454,roughness:.7}),B.paint=Pe({color:15986660,roughness:.55}),B.roof=Pe({map:He("tak"),...i("tak",1,1.2),roughness:.8}),B.steel=Pe({color:13620440,metalness:1,roughness:.24}),B.dark=Pe({color:723465,roughness:1}),B.sail=Pe({color:15919830,roughness:.95,side:yt}),B.gravel=Pe({map:He("grus"),...i("grus",1,1.2),roughness:.95,color:new Be(1.6,1.5,1.35)});for(let e of["kaktus","blomma"])delete B[e];B.granit=Pe({map:He("granit"),...i("granit",1,1),roughness:.9}),B.sten1=B.granit,B.gummi=Pe({color:1513498,roughness:.7}),B.guld=Pe({color:14723386,metalness:1,roughness:.28}),B.sand=Pe({map:He("sten"),...i("sten",1,1.2),color:new Be(1.75,1.35,.82),roughness:.95}),B.saloon=Pe({map:He("panel"),...i("panel",1),color:11036732,roughness:.9}),B.dorr=Pe({map:He("panel"),...i("panel",1),color:2976384,roughness:.6}),B.lera=Pe({color:11558970,roughness:.85}),B.plat=Pe({map:He("plat"),...i("plat",1,.8),metalness:.55,roughness:.48}),B.losSand=Pe({map:He("sand"),...i("sand",1,1.2),roughness:1,color:new Be(1.15,1.05,.9)}),B.sten3=Pe({map:He("klippa"),...i("klippa",1),roughness:.95}),B.sten4=Pe({map:He("mane"),...i("mane",1),roughness:1}),B.is=new Yt({map:He("is"),normalMap:He("is_n",!1),roughness:.12,clearcoat:1,clearcoatRoughness:.05,color:new Be(1.1,1.1,1.12)}),B.plank=Pe({map:He("plank"),...i("plank",1,1),roughness:.85}),B.enamelRed=new Yt({color:11739162,roughness:.32,clearcoat:.8,clearcoatRoughness:.15})}var{PI:Zt,sin:Bp,cos:$h,hypot:pc,max:To,min:Zh,abs:kx,exp:k2,atan2:VA}=Math,Fs=(i,e,t)=>{let n=To(0,Zh(1,(t-i)/(e-i)));return n*n*(3-2*n)},wo=(i,e,t,n,s,r=28)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*$h(c),e+t*Bp(c)]}),Bt=(i,e,t,n,s=.14)=>[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]],Dr=(i,e,t,n)=>[[i,e],[t,e],[t,n],[i,n]],zp=(i,e,t,n,s=44)=>{let r=Math.asin(n/t);return[[-n,-.6],[n,-.6],...wo(i,e,t,-Zt/2+r,1.5*Zt-r,s)]},Hx=(i,e)=>{let t=i.map((n,s)=>{let r=[i[s-1],i[s+1]].map((h,d)=>{if(!h)return null;let p=(h[0]-n[0])*(d?1:-1),m=(h[1]-n[1])*(d?1:-1),x=pc(p,m);return[m/x,-p/x]}),o=r[0]||r[1],a=r[1]||r[0],c=o[0]+a[0],l=o[1]+a[1],u=2/To(.4,c*c+l*l);return[c*u,l*u]});return[...i.map((n,s)=>[n[0]+t[s][0]*e,n[1]+t[s][1]*e]),...i.map((n,s)=>[n[0]-t[s][0]*e,n[1]-t[s][1]*e]).reverse()]},ka=(i,e=10,t=!1)=>{let n=[],s=i.length,r=o=>t?i[(o+s)%s]:i[To(0,Zh(s-1,o))];for(let o=0;o<(t?s:s-1);o++)for(let a=0;a<e;a++){let c=a/e,[l,u,h,d]=[r(o-1),r(o),r(o+1),r(o+2)];n.push(u.map((p,m)=>.5*(2*u[m]+(h[m]-l[m])*c+(2*l[m]-5*u[m]+4*h[m]-d[m])*c*c+(3*u[m]-l[m]-3*h[m]+d[m])*c*c*c)))}return t||n.push(i[s-1]),n},Yh=(i,e,t,n,s,r)=>s*k2(-((i-t)**2+(e-n)**2)/(r*r)),Bx=i=>(i=kx(i%2),i>1?2-i:i),zx=Array.from({length:49},(i,e)=>{let t=e/48*1.42*2*Zt,n=1.9-.74*t/(2*Zt);return[-1.9+n*$h(t),1+n*Bp(t)]}),H2=[{name:"Bryggan",par:2,cup:[.6,6],polys:[[[-.6,-.6],[.6,-.6],[.6,1.2],[.3,1.5],[.88,4.8],[1.3,5.1],[1.3,6.8],[-.1,6.8],[-.1,5.1],[.32,4.8],[-.26,1.5],[-.6,1.2]]],openAt:(i,e)=>e>1.5&&e<4.8,pools:[[-1.9,.95,2.4,5.35]]},{name:"Fyren",par:3,cup:[0,5],polys:[zp(0,3.4,2.1,.6)],h:(i,e)=>.3*To(0,(pc(i,e-3.4)-.95)/1.15)**2*(1-Fs(3.9,4.6,e))*Fs(1.2,2,e),blocks:[{p:wo(0,3.4,.95,0,2*Zt,36).slice(0,-1),top:3}]},{name:"V\xE5gorna",par:3,cup:[.2,7.7],polys:[Bt(-.7,-.6,.7,8.4)],h:(i,e)=>{let t=e+i*.55;return .14*(.5-.5*$h(2*Zt*(t-1.2)/1.35))*(t>1.2&&t<1.2+1.35*4?1:0)}},{name:"B\xE5thuset",par:3,cup:[-.55,6.3],polys:[[[-.7,-.6],[.7,-.6],[1.15,.6],[1.15,7],[-1.15,7],[-1.15,.6]]],blocks:[[-1.15,-.92],[-.5,-.21],[.21,.5],[.92,1.15]].map(([i,e])=>({p:Dr(i,3.2,e,4.3),top:2})),movers:[-.71,0,.71].map((i,e)=>({door:1,x:i,z:3.3,hx:.2,hz:.04,per:5.4,ph:e*2*Zt/3,thr:.1}))},{name:"Bojarna",par:3,cup:[0,5.9],polys:[[[-.7,-.6],[.7,-.6],[1.6,1.4],[1.6,5.6],[.9,6.6],[-.9,6.6],[-1.6,5.6],[-1.6,1.4]]],posts:[[0,2.1,.15,1.1],[-.85,2.9,.15,1.1],[.85,2.9,.15,1.1],[.05,3.7,.15,1.1],[-1,4.4,.15,1.1],[1,4.4,.15,1.1],[0,5,.15,1.1]]},{name:"H\xE4llarna",par:3,cup:[.55,5.6],polys:[ka([[-.55,-.6],[.55,-.6],[.8,.7],[1.7,1.8],[1.5,3.1],[2.15,4.4],[1.6,6],[.3,6.5],[-1.2,5.9],[-1.55,4.4],[-1.1,3],[-1.65,1.9],[-.8,.8]],6,!0)],h:(i,e)=>Yh(i,e,-.05,2.3,.3,.55)+Yh(i,e,.95,3.9,.34,.6)+Yh(i,e,-.6,4.3,.26,.5)+Yh(i,e,1.2,2,.16,.4)},{name:"Sn\xE4ckan",par:4,cup:zx.at(-3),polys:[Hx([[0,-.6],...zx],.27)],h:()=>0,zones:[{t:"yta",mu:.42}]},{name:"Kanonen",par:3,cup:[0,6.3],polys:[Bt(-.7,-.6,.7,2.3),wo(0,6.1,1.35,0,2*Zt,40).slice(0,-1)],h:(i,e)=>e>4?.2*Zh(1,pc(i,e-6.1)/1.35)**2:0,blocks:[{p:[[-.7,1.2],[-.15,1.75],[-.15,2.3],[-.7,2.3]],top:.1},{p:[[.7,1.2],[.7,2.3],[.15,2.3],[.15,1.75]],top:.1}],tall:[[-.16,2.3,.16,2.3,.3]],rails:[{pts:[[0,0,1.85],[0,.02,2],[0,.1,2.18],[0,.5,2.68]],hw:.14,z:1.85,x:0,cannon:[2.4,.72],kind:"kanon"}],pools:[[-2.1,2.45,2.1,7.9]]},{name:"Skutan",par:3,cup:[0,6.7],polys:[ka([[-.8,-.6],[.8,-.6],[1.15,.8],[1.3,2.6],[1.2,4.6],[.75,6.6],[0,7.9],[-.75,6.6],[-1.2,4.6],[-1.3,2.6],[-1.15,.8]],5,!0)],posts:[[0,1.9,.1],[0,5.2,.085]],blocks:[{p:Dr(-.42,3.1,.42,3.85),top:.32},{p:Dr(.62,1.1,.95,1.45),top:.3},{p:Dr(-.95,4.5,-.62,4.85),top:.3}],up:.3,tilt:{a:.085,w:.9},pools:[[-2.4,-1.4,2.4,9]]}],V2=[{name:"Curlingbanan",par:2,cup:[0,7.6],polys:[Bt(-.95,-.6,.95,9.2,.3)],zones:[{t:"yta",mu:.22,ice:1}],posts:[[.28,3.1,.15],[-.42,4.6,.15],[.55,5.9,.15],[-.3,6.75,.15],[.12,8.3,.15]]},{name:"Halfpipen",par:3,cup:[.35,6.2],polys:[Bt(-1.2,-.6,1.2,7)],h:(i,e)=>e<3?1.05-1.05*Fs(.9,3,e):.85*Fs(3,5.1,e)},{name:"Slalombacken",par:3,cup:[.35,9.1],polys:[Bt(-.95,-.6,.95,9.8)],h:(i,e)=>1.3*(1-Fs(-1.5,9.4,e*.96+.3)),segs:[[-.95,2,.05,2.25,.14],[.95,3.8,-.05,4.05,.14],[-.95,5.6,.05,5.85,.14]],net:1},{name:"Igloon",par:3,cup:[0,3.4],polys:[zp(0,3.4,2.1,.6)],h:(i,e)=>.32*Fs(4.55,5.5,e)*(1-.3*Zh(1,kx(i))),blocks:[{p:[...wo(0,3.4,1,Zt/2+.24,Zt/2-.24+2*Zt,34),...wo(0,3.4,.78,Zt/2-.3+2*Zt,Zt/2+.3,30)],top:1}]},{name:"Skidliften",par:3,cup:[-.35,7.3],polys:[Bt(-.75,-.6,.75,8)],h:(i,e)=>1.15*Fs(1.5,5.6,e),zones:[{t:"band",r:[-.24,1.4,.24,5.7],v:[0,1.25]}]},{name:"Sn\xF6bollarna",par:3,cup:[0,6.9],polys:[Bt(-1.35,-.6,1.35,7.6,.4)],movers:[0,1].map(i=>({orb:[0,2.5,.78],sp:.85,ph:i*Zt,r:.27})).concat([0,1,2].map(i=>({orb:[0,5,.8],sp:-.7,ph:i*2*Zt/3,r:.2})))},{name:"Glaci\xE4rsprickan",par:3,up:1.3,cup:[.1,5.9],polys:[Bt(-1.5,-.6,1.5,2.3,.01),Bt(-1.5,3.5,1.5,6.7,.01),Dr(-1.12,2.3,-.8,3.5),[[.42,2.3],[.64,2.3],[.98,3.5],[.76,3.5]]],openAt:(i,e)=>e>2.28&&e<3.52,gaps:0},{name:"Isgrottan",par:4,cup:[-1,6.1],polys:[Bt(-1.45,-.6,1.45,6.7,.05)],zones:[{t:"yta",mu:.5,ice:1}],segs:[[-1.45,1.1,.75,1.1,.5],[.1,2,.1,2.9,.5],[.1,2,1.45,2,.5],[-1.45,2.9,-.6,2.9,.5],[.1,2.9,.8,2.9,.5],[-.6,3.8,1.45,3.8,.5],[-.6,3.8,-.6,4.7,.5],[.2,4.7,.2,5.6,.5],[.2,5.6,-1.45,5.35,.5],[.95,4.6,.95,6,.5]],thick:1},{name:"Linbanan",par:3,up:0,cup:[.45,8.5],polys:[Bt(-.8,-.6,.8,2.4),Bt(-1.2,6,1.2,9.2)],h:(i,e)=>e>4?1.4:0,blocks:[{p:[[-.8,1.3],[-.2,1.9],[-.2,2.4],[-.8,2.4]],top:.1},{p:[[.8,1.3],[.8,2.4],[.2,2.4],[.2,1.9]],top:.1}],tall:[[-.2,2.4,.2,2.4,1]],rails:[{pts:ka([[0,0,2.05],[0,.12,2.5],[0,1.6,5],[0,1.72,5.7],[0,1.4,6.2]],8),hw:.19,z:2.05,x:0,cv:1.5,keep:.72,kind:"linbana"}]}],G2=[{name:"Kaktusf\xE4ltet",par:3,cup:[0,6.6],polys:[Bt(-1.25,-.6,1.25,7.3,.3)],posts:[[-.35,1.5],[.4,1.7],[-.95,2.1],[.95,2.4],[0,2.5],[-.5,3.2],[.5,3.3],[-1,3.9],[.05,4],[1,4.1],[-.5,4.8],[.55,4.9],[0,5.6],[-.95,5.6],[.95,5.8]].map(i=>[...i,.075])},{name:"Pyramidtrappan",par:3,cup:[-.35,7.2],polys:[Bt(-.95,-.6,.95,7.9)],h:(i,e)=>e<3.4?1*Fs(.9,2.9,e):To(0,1-.2*Math.floor((e-3.4)/.42+1))},{name:"Gruvbanan",par:3,cup:[.1,9.1],polys:[Bt(-.7,-.6,.7,2.3),Bt(-1.05,7.1,1.05,9.9)],blocks:[{p:[[-.7,1.2],[-.14,1.75],[-.14,2.3],[-.7,2.3]],top:.1},{p:[[.7,1.2],[.7,2.3],[.14,2.3],[.14,1.75]],top:.1}],rails:[{pts:ka([[0,0,1.9],[0,.05,2.2],[0,.6,3],[.35,.3,3.6],[1.1,.06,4.1],[1.35,.1,4.9],[.8,.48,5.4],[-.3,.5,5.6],[-.75,.2,6.1],[-.35,.03,6.7],[0,0,7.05],[0,0,7.35]],10),hw:.13,z:1.9,x:0,loss:.3,min:.9,kind:"gruva"}]},{name:"Skallerormen",par:4,cup:[1.35,7],polys:[Hx([[0,-.6],[0,1.2],[1.35,2.55],[-.1,4],[1.35,5.45],[1.35,7.5]],.44)]},{name:"Oasen",par:3,cup:[-.4,6.2],polys:[ka([[-.6,-.6],[.6,-.6],[1.3,1],[1.8,2.8],[1.75,4.8],[1.1,6.5],[-.2,7],[-1.4,6.5],[-1.85,4.8],[-1.75,2.8],[-1.2,1]],6,!0)],zones:[{t:"vatten",c:[.35,3.6,.62]},...[[-.35,1.9,.42],[-1.35,3.5,.36],[1.4,3.2,.34],[-.45,4.75,.4],[.75,5.3,.42],[1.1,1.75,.3]].map(i=>({t:"sand",c:i,mu:5}))]},{name:"Yxorna",par:3,cup:[0,6.9],polys:[Bt(-.55,-.6,.55,7.6)],movers:[[1.9,0],[3.5,2.1],[5.1,4.2]].map(([i,e])=>({pen:1,z:i,len:1.25,amp:.95,sp:2,ph:e,hx:.2,hz:.025}))},{name:"Saloonen",par:3,cup:[.65,6.3],polys:[Bt(-1.15,-.6,1.15,7)],blocks:[{p:Dr(-1.15,3.1,-.53,4.1),top:2},{p:Dr(.53,3.1,1.15,4.1),top:2}],movers:[0,Zt/2].map(i=>({spin:.8,x:0,z:3.6,ph:i,hx:.5,hz:.025,tall:1}))},{name:"Tornadon",par:3,cup:[0,6.4],polys:[[[-.7,-.6],[.7,-.6],[1.7,1.2],[1.7,5.9],[1,7.1],[-1,7.1],[-1.7,5.9],[-1.7,1.2]]],zones:[{t:"virvel",m:[1,.55,3.6,1.5,.37],r:1,k:3.6,pull:1.6}]},{name:"Skarab\xE9n",par:3,cup:[-3.7,3.2],polys:[(()=>{let i=[0,3.2],e=1.6,t=Math.asin(.55/e),n=Math.asin(.5/e);return[[-.55,-.6],[.55,-.6],...wo(...i,e,-Zt/2+t,Zt-n,34),[-4.4,3.7],[-4.4,2.7],...wo(...i,e,Zt+n,1.5*Zt-t,12)]})()],zones:[{t:"skiva",c:[0,3.2,1.25],w:1.35}],posts:[[0,3.2,.3]]}],W2=2.3,X2=()=>{let i=[[0,2.2,1.3],[0,2.2,1.7],[.12,2.16,2.1]],e=[0,3.4],t=1.02,n=60,s=-Zt/2+.35,r=s+2*Zt*2.5-.35+Zt-0;for(let a=0;a<=n;a++){let c=a/n,l=s+(2*Zt*2+Zt/2-.35)*c;i.push([e[0]+t*$h(l),2.1*(1-c)+.02,e[1]+t*Bp(l)])}let o=i.at(-1);return i.push([o[0],0,o[2]+.4],[o[0],0,o[2]+.8],[o[0],0,o[2]+1.05]),ka(i,4)},Vx=[{name:"Startbanan",par:2,cup:[.3,9.6],polys:[Bt(-.65,-.6,.65,10.4)],h:(i,e)=>.75*Fs(4.6,7.4,e),zones:[{t:"fart",r:[-.3,1.9,.3,2.7],a:[0,5]},{t:"fart",r:[-.3,3.9,.3,4.5],a:[0,4]},{t:"fart",r:[-.62,8.2,-.05,8.7],a:[5,0]}]},{name:"Kratrarna",par:3,up:.3,cup:[.55,6.2],polys:[Bt(-1.55,-.6,1.55,7.2,.4)],h:(i,e)=>{let t=0;for(let[n,s,r,o]of[[-.1,1.9,.5,.2],[1,3,.45,.18],[-.95,3.3,.5,.2],[.15,4.3,.5,.2],[-.8,5.6,.45,.17],[.55,6.2,.42,.1]]){let a=pc(i-n,e-s)/r;a<1.7&&(t+=a<1?-o*(1-a*a)+o*.28*a**6:o*.28*(1-Fs(1,1.7,a)))}return t}},{name:"Maskh\xE5let",par:3,cup:[.6,7.6],polys:[Bt(-1.1,-.6,1.1,3.2),Bt(-1.3,4.6,1.3,8.4)],zones:[{t:"port",c:[-.6,2.4,.17],to:[-.7,5],da:.35},{t:"port",c:[.6,2.4,.17],to:[.9,5],da:0}],segs:[[0,1.2,0,3.2,.09],[.1,6.4,1.3,6.4,.09]]},{name:"Gravitationsbrunnen",par:2,cup:[0,3.9],polys:[zp(0,3.9,2.4,.6,56)],h:(i,e)=>{let t=pc(i,e-3.9);return e<1.4&&t>2.4?1.1:1.1-1.05*To(0,1-To(t,.13)/2.4)**1.7},zones:[{t:"yta",mu:.3,glas:1}],posts:[[0,1.75,.2]],movers:[0,1,2].map(i=>({orb:[0,3.9,1.05],sp:.8,ph:i*2*Zt/3,r:.17,sten:1}))},{name:"Hoppstenarna",par:3,up:1.5,cup:[0,7.6],polys:[Bt(-.7,-.6,.7,1.9),Bt(-.9,2.7,.9,4.8),Bt(-1.1,5.6,1.1,8.3)],openAt:(i,e)=>e>1.85&&e<2.95||e>4.65&&e<5.8,zones:[{t:"hopp",c:[0,1.45,.34],vy:1.3},{t:"hopp",c:[0,4.3,.4],vy:1.3}],gaps:1},{name:"Omloppsbanan",par:3,cup:[0,6.3],polys:[Bt(-1.7,-.6,1.7,7,.5)],blocks:[{p:Dr(-.62,3.5,.62,3.75),top:.1}],posts:[[-1.02,2.3,.23],[1.02,4.9,.27]],zones:[{t:"brunn",c:[-1.02,2.3,1.25],k:1.7},{t:"brunn",c:[1.02,4.9,1.25],k:1.7}]},{name:"Pressarna",par:3,cup:[0,7.3],polys:[Bt(-.6,-.6,.6,8)],movers:[1.9,3.4,4.9].map((i,e)=>({door:1,press:1,x:0,z:i,hx:.59,hz:.22,per:3.6,ph:-e*1.5,thr:-.1}))},{name:"Solpanelerna",par:3,cup:[.4,6.8],polys:[Bt(-1.2,-.6,1.2,7.5,.05)],h:(i,e)=>.13*Bx(i/.6)*Bx((e-1.2)/.6)*(e>1.2&&e<6?1:0)},{name:"Raketen",par:3,cup:[.1,7.3],polys:[Bt(-.6,-.6,.6,1.75),Bt(-1.4,4.1,1.7,8,.3)],h:(i,e)=>e<2?2.2:0,blocks:[{p:[[-.6,.8],[-.15,1.2],[-.15,1.75],[-.6,1.75]],top:.1},{p:[[.6,.8],[.6,1.75],[.15,1.75],[.15,1.2]],top:.1}],rails:[{pts:X2(),hw:.14,z:1.3,x:0,loss:.45,min:1.4,kind:"spiral"}],tall:[]}];Vx.forEach(i=>i.g=W2);var Gx=[...H2,...V2,...G2,...Vx].map(i=>({h:()=>0,...i}));var{PI:mc,sin:Vp,cos:Gp,hypot:Hp,max:Wx,min:Xx}=Math,q2=i=>Math.abs(i)<1?.5+.5*Gp(mc*i):0,Ur=(i,e,t)=>{let n=Wx(0,Xx(1,(t-i)/(e-i)));return n*n*(3-2*n)},Y2=(i,e,t,n,s,r=24)=>Array.from({length:r+1},(o,a)=>{let c=n+(s-n)*a/r;return[i+t*Gp(c),e+t*Vp(c)]}),Kh=(i,e,t,n,s=.14)=>[[i+s,e],[t-s,e],[t,e+s],[t,n-s],[t-s,n],[i+s,n],[i,n-s],[i,e+s]],Fr=i=>1.25*Vp(2*mc*i/7.4)*Ur(-.2,1.2,i),qx=i=>(Fr(i+.01)-Fr(i-.01))/.02,$2=()=>{let i=[],e=[];for(let n=-.6;n<=8.3;n+=.15){let s=qx(n),r=Hp(1,s),o=1/r,a=-s/r;i.push([Fr(n)-o*.56,n-a*.56]),e.push([Fr(n)+o*.56,n+a*.56])}return[...e.reverse(),...i]},Di={r:.4,z:3.2,x0:-.2,x1:.2},Z2=()=>{let i=[[-.2,0,2.9]];for(let e=0;e<=64;e++){let t=e/64*2*mc;i.push([-.2+.4*Ur(0,1,e/64),Di.r*(1-Gp(t)),Di.z+Di.r*Vp(t)])}return i.push([.2,0,3.6]),i},kp=(i,e,t,n,s)=>{let r=[i,.6,5.5],o=[i,.6,6.1],a=[e-n*.9,.02,t-s*.9],c=[e,0,t],l=[];for(let u=0;u<=30;u++){let h=u/30,d=1-h;l.push([0,1,2].map(p=>d*d*d*r[p]+3*d*d*h*o[p]+3*d*h*h*a[p]+h*h*h*c[p]))}return l},kt=[{name:"Uppv\xE4rmningen",par:2,cup:[0,5.7],polys:[Kh(-.7,-.6,.7,6.5)],h:(i,e)=>.15*q2((e-3)/1)},{name:"Kr\xF6ken",par:2,cup:[3.5,4.86],polys:[[[-.7,-.6],[.7,-.6],[.7,4],[4.2,4],[4.2,5.6],[.68,5.6],[-.7,4.2]]],h:()=>0,posts:[[1.9,5.25,.13]],way:[[0,4.7]]},{name:"V\xE4derkvarnen",par:3,cup:[.3,6.7],polys:[[[-.7,-.6],[.7,-.6],[.7,4.2],[1.15,4.9],[1.15,7.1],[.85,7.4],[-.85,7.4],[-1.15,7.1],[-1.15,4.9],[-.7,4.2]]],h:()=>0,blocks:[{p:[[-.7,3.2],[-.17,3.2],[-.17,4.2],[-.7,4.2]],top:3},{p:[[.17,3.2],[.7,3.2],[.7,4.2],[.17,4.2]],top:3}],mill:{z:3.02,y:1.2,len:1.13,w:.1,n:4,sp:.85},way:[[0,3],[0,4.4]]},{name:"Vulkanen",par:3,cup:[0,5],polys:[[[-.7,-.6],[.7,-.6],...Y2(0,5,1.75,-mc/2+.41,1.5*mc-.41,44)]],h:(i,e)=>{let t=Hp(i,e-5);return .4*(1-Ur(.24,1.3,t))-.05*(1-Ur(.06,.26,t))}},{name:"Loopen",par:3,cup:[.25,7],polys:[Kh(-.7,-.6,.7,8)],h:()=>0,blocks:[{p:[[-.7,2.1],[-.32,2.85],[-.32,3.32],[-.7,3.32]],top:.1},{p:[[.7,1.7],[.7,3.32],[-.08,3.32],[-.08,2.85]],top:.1}],segs:[[-.32,3.32,-.08,3.32,.1]],rails:[{pts:Z2(),hw:.12,z:2.9,x:-.2,loss:.35,loop:!0}],way:[[-.2,2.8],[.2,3.7]]},{name:"Hoppet",par:3,cup:[.3,6.5],polys:[[[-.7,-.6],[.7,-.6],[.7,1.2],[1.85,1.2],[1.85,7.6],[-1,7.6],[-1,4.5],[1.35,4.5],[1.35,3],[.7,3],[-.7,3]]],open:[6,7,9],h:(i,e)=>i<.7&&e<3.01?.24*Wx(0,(e-1.9)/1.1)**1.6:0,segs:[[.7,1.9,.7,3,.3]],water:[-1.7,3,1.35,4.5],way:[[0,3],[0,4.7]]},{name:"Stockarna",par:3,cup:[0,7.2],polys:[Kh(-.8,-.6,.8,8)],h:(i,e)=>.1*Ur(5.2,6.4,e),movers:[{z:2.3,a:.4,sp:1.3,ph:0,hx:.4,hz:.09},{z:4.3,a:.4,sp:1.6,ph:2,hx:.4,hz:.09}]},{name:"Ormen",par:3,cup:[Fr(7.7),7.7],polys:[$2()],h:(i,e)=>{let t=qx(e),n=(i-Fr(e))/Hp(1,t);return .16*Xx(1.3,(n/.56)**2)*Ur(.2,1.2,e)*(1-Ur(6.6,7.4,e))},sand:[[Fr(6.6)+.2,6.62,.22]],way:[1.2,2,3,4,5,5.8,6.8].map(i=>[Fr(i),i])},{name:"Slottet",par:3,cup:[.05,9.4],polys:[[[-.7,-.6],[.7,-.6],[.7,5.6],[-.7,5.6]],Kh(-1.9,6.9,1.9,10.2,.4)],h:(i,e)=>e<6?.6*Ur(2,4,e):0,tall:[[-.75,5.6,.75,5.6,3],[-1.9,6.9,1.9,6.9,3]],rails:[{pts:kp(0,0,7.05,0,1),hw:.11,z:5.52,x:0,loss:.3},{pts:kp(-.45,-1.35,7.05,-.2,1),hw:.11,z:5.52,x:-.45,loss:.3},{pts:kp(.45,1.35,7.05,.2,1),hw:.11,z:5.52,x:.45,loss:.3}],movers:[{z:8.2,x:.44,spin:1.5,hx:.5,hz:.05}],way:[[0,5.5],[0,7.1]]}];kt.push(...Gx);var Ha=["Parken","Sk\xE4rg\xE5rden","Fj\xE4llet","\xD6knen","M\xE5nbasen"];kt.forEach((i,e)=>{i.i=e,i.start=[0,0]});var lt=.03,ds=.078,K2=9.81,tn=1/480,Zx=7,Xp=.09,Kt=-.2,Ao=.13,{hypot:Ht,sqrt:J2,abs:Os,sin:Mi,cos:Ui,tan:j2,floor:Yx}=Math,Jh=(i,e,t)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>t!=i[r][1]>t&&e<(i[r][0]-i[s][0])*(t-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},gc=(i,e,t)=>{let n=i[2]-i[0],s=i[3]-i[1],r=Math.max(0,Math.min(1,((e-i[0])*n+(t-i[1])*s)/(n*n+s*s)));return[i[0]+r*n,i[1]+r*s]},Or=.2,Wp=class{constructor(e){this.H=e,this.g=e.g||K2,this.floor=Kt-(e.up||0),this.mu=.85;for(let a of e.zones||[])a.t==="yta"&&(this.mu=a.mu);this.Z=(e.zones||[]).filter(a=>a.t!=="yta");let t=this.walls=[];e.polys.forEach((a,c)=>a.forEach((l,u)=>{let h=a[(u+1)%a.length];!(c===0&&e.open?.includes(u))&&!e.openAt?.((l[0]+h[0])/2,(l[1]+h[1])/2)&&t.push([l[0],l[1],h[0],h[1],Xp,1])}));for(let a of e.blocks||[])a.p.forEach((c,l)=>{let u=a.p[(l+1)%a.p.length];t.push([c[0],c[1],u[0],u[1],a.top])});for(let a of[...e.segs||[],...e.tall||[]])t.push(a);let n=1e9,s=-1e9,r=1e9,o=-1e9;for(let a of e.polys)for(let[c,l]of a)n=Math.min(n,c),s=Math.max(s,c),r=Math.min(r,l),o=Math.max(o,l);this.box=[n,r,s,o],n-=.4,r-=.4,this.x0=n,this.z0=r,this.nx=Math.ceil((s+.4-n)/Or),this.nz=Math.ceil((o+.4-r)/Or),this.cells=[];for(let a=0;a<this.nz;a++)for(let c=0;c<this.nx;c++){let l=n+(c+.5)*Or,u=r+(a+.5)*Or,h=t.filter(p=>{let m=gc(p,l,u);return Ht(m[0]-l,m[1]-u)<Or*.71+lt+.02}),d=e.polys.some(p=>p.some((m,x)=>{let f=p[(x+1)%p.length],g=gc([m[0],m[1],f[0],f[1]],l,u);return Ht(g[0]-l,g[1]-u)<Or*.71}));this.cells.push({w:h,e:d,i:e.polys.some(p=>Jh(p,l,u))})}for(let a of e.rails||[]){a.len=[0];for(let c=1;c<a.pts.length;c++){let l=a.pts[c-1],u=a.pts[c];a.len.push(a.len[c-1]+Ht(u[0]-l[0],u[1]-l[1],u[2]-l[2]))}a.L=a.len.at(-1)}}cell(e,t){let n=Yx((e-this.x0)/Or),s=Yx((t-this.z0)/Or);return n<0||s<0||n>=this.nx||s>=this.nz?null:this.cells[s*this.nx+n]}on(e,t){let n=this.cell(e,t);return!!n&&(n.e?this.H.polys.some(s=>Jh(s,e,t)):n.i)}h(e,t){return this.H.h(e,t)}},qp=(i,e)=>{let t=i.m;return[t[0]*Mi(t[1]*e),t[2]+t[3]*Mi(t[4]*e+1)]},jh=(i,e)=>i.tilt.a*Mi(i.tilt.w*e),Q2=[],ii=i=>Q2[i]||=new Wp(kt[i]),$x=(i,e)=>{let t=1;for(;t<i.len.length-1&&i.len[t]<e;)t++;let n=i.pts[t-1],s=i.pts[t],r=i.len[t]-i.len[t-1]||1e-6,o=(e-i.len[t-1])/r;return{p:n.map((a,c)=>a+(s[c]-a)*o),d:n.map((a,c)=>(s[c]-a)/r)}},Ro=(i,e,t)=>({x:i,y:t.h(i,e)+lt,z:e,vx:0,vy:0,vz:0,g:!0,rest:!0,rail:null,done:null}),Yp=(i,e,t)=>{i.vx=Mi(e)*t,i.vz=Ui(e)*t,i.vy=0,i.rest=!1,i.done=null,i.t=0,i.mt=0,i.still=0,i.kl=0},dr=(i,e)=>i.spin?{x:i.x,z:i.z,a:i.spin*e+(i.ph||0),vx:0,w:i.spin}:i.orb?{x:i.orb[0]+i.orb[2]*Ui(i.sp*e+i.ph),z:i.orb[1]+i.orb[2]*Mi(i.sp*e+i.ph),a:0,vx:-i.orb[2]*i.sp*Mi(i.sp*e+i.ph),vz:i.orb[2]*i.sp*Ui(i.sp*e+i.ph),w:0}:i.door?{x:i.x,z:i.z,a:0,vx:0,w:0,y:.42*Math.max(0,Math.min(1,(Mi(2*Math.PI*e/i.per+i.ph)-i.thr)*4+.5))}:i.pen?(()=>{let t=i.amp*Mi(i.sp*e+i.ph);return{x:i.len*Mi(t),z:i.z,a:0,vx:i.len*Ui(t)*i.amp*i.sp*Ui(i.sp*e+i.ph),w:0,y:i.len*(1-Ui(t))+.012,th:t}})():{x:i.a*Mi(i.sp*e+i.ph),z:i.z,a:0,vx:i.a*i.sp*Ui(i.sp*e+i.ph),w:0};function $p(i,e,t,n,s){let r=i.H;for(let a of r.movers||[]){let c=dr(a,t);if(c.y>lt*2)continue;if(a.orb){let y=e.x-c.x,b=e.z-c.z,C=Ht(y,b);C<lt+a.r&&e.y<a.r*2&&s(y/C,b/C,lt+a.r-C,.6,c.vx,c.vz);continue}let l=Ui(c.a),u=Mi(c.a),h=e.x-c.x,d=e.z-c.z,p=h*l-d*u,m=h*u+d*l,x=Math.max(-a.hx,Math.min(a.hx,p)),f=Math.max(-a.hz,Math.min(a.hz,m)),g=p-x,_=m-f,S=Ht(g,_),v;if(S>=lt||e.y-n>.5)continue;S<1e-6?(g=0,_=m>=0?1:-1,v=lt+a.hz-Os(m),S=1,a.door&&(e.vz+=_*1.1)):v=lt-S,g/=S,_/=S;let E=g*l+_*u,M=-g*u+_*l;s(E,M,v,.55,c.vx+c.w*d,-c.w*h)}let o=r.mill;if(o&&Os(e.z-o.z)<lt+.025)for(let a=0;a<o.n;a++){let c=o.sp*t+a*2*Math.PI/o.n;if(Ui(c)<=0)continue;let l=o.y-e.y;if(l/Ui(c)>o.len+lt)continue;let u=j2(c)*l,h=e.x-u;if(Os(h)<o.w/Ui(c)+lt){let d=e.z<o.z?-1:1;s(0,d,lt+.025-Os(e.z-o.z),.5),e.vx+=Math.max(-1,Math.min(1,o.sp*l))*.3;break}}}function Zp(i,e,t){if(!e.rest||e.done||e.rail||!(i.H.movers||i.H.mill))return!1;let n=0;return $p(i,{...e},t,i.h(e.x,e.z),(s,r,o)=>{n=Math.max(n,o)}),n<.002?!1:(e.rest=!1,e.t=e.mt=e.still=0,!0)}function eE(i,e,t){let n=null;for(let s=.06;s<=.72&&!n;s+=.06)for(let r=0;r<24;r++){let o=r*Math.PI/12,a=e.x+Mi(o)*s,c=e.z+Ui(o)*s,l=i.cell(a,c);if(!i.on(a,c)||!l||Os(i.h(a,c)-i.h(e.x,e.z))>.2||l.w.some(h=>{let d=gc(h,a,c);return Ht(d[0]-a,d[1]-c)<lt+.01})||(i.H.posts||[]).some(h=>Ht(h[0]-a,h[1]-c)<h[2]+lt+.01))continue;let u=!1;for(let h of[0,.25,.5,.8])$p(i,{...e,x:a,z:c,y:i.h(a,c)+lt},t+h,i.h(a,c),()=>{u=!0});if(!u&&!(i.H.blocks||[]).some(h=>Jh(h.p,a,c))){n=[a,c];break}}n&&([e.x,e.z]=n,e.y=i.h(e.x,e.z)+lt),e.vx=e.vz=e.vy=0}function Qh(i,e,t,n){if(e.rest||e.done)return;let s=i.H;if(e.t+=tn,e.rail){let f=e.rail,g=f.r,_=$x(g,f.s);g.cv?f.v=g.cv:f.v-=i.g*(5/7)*_.d[1]*tn+Math.sign(f.v)*.25*tn,g.min&&f.v<g.min&&(f.v=g.min),!g.cv&&!g.min&&Os(f.v)<.06&&Os(_.d[1])<.12&&(f.v=-.35),f.s+=f.v*tn;let S=$x(g,Math.max(0,Math.min(g.L,f.s)));if([e.x,e.y,e.z]=S.p,e.y+=lt,e.vx=S.d[0]*f.v,e.vy=S.d[1]*f.v,e.vz=S.d[2]*f.v,f.s>=g.L&&g.cannon){let v=g.cannon[0]+g.cannon[1]*f.v0;e.vx=S.d[0]*v,e.vy=S.d[1]*v,e.vz=S.d[2]*v,e.rail=null,e.g=!1,n?.("kanon",1)}else if(f.s>=g.L){let v=g.keep?f.v0*g.keep:f.v*(1-g.loss),E=Ht(S.d[0],S.d[2])||1;e.vx=S.d[0]/E*v,e.vz=S.d[2]/E*v,e.vy=0,e.rail=null,e.g=!0,e.z+=.02}else f.s<=0&&(e.vy=0,e.rail=null,e.g=!0,e.z-=.03,e.vz=-Os(f.v)*.8,e.vx=0);return}let[r,o]=s.cup,a=e.x,c=e.z,l=Ht(e.x-r,e.z-o),u=i.on(e.x,e.z);e.vy-=0;let h=i.g,d=u?i.h(e.x,e.z):i.floor,p=!1;if(l<ds&&e.y<d+lt*3){e.vy-=h*tn,e.g=!1;let f=l>1e-6?1/l:0,g=(e.x-r)*f,_=(e.z-o)*f;if(e.y<d){let S=ds-lt;if(l>S){e.x=r+g*S,e.z=o+_*S;let v=e.vx*g+e.vz*_;v>0&&(e.vx-=1.35*v*g,e.vz-=1.35*v*_,e.clk||n?.("kopp",v),e.clk=1)}if(e.y<d-Ao+lt){e.y=d-Ao+lt,e.done="hole",e.rest=!0,e.vx=e.vy=e.vz=0,n?.("hal",1);return}}else{let S=-g*(ds-l),v=-_*(ds-l),E=e.y-d,M=Ht(S,E,v);if(M<lt&&M>1e-6){let y=S/M,b=E/M,C=v/M,w=e.vx*y+e.vy*b+e.vz*C;e.x+=y*(lt-M),e.y+=b*(lt-M),e.z+=C*(lt-M),w<0&&(e.vx-=1.25*w*y,e.vy-=1.25*w*b,e.vz-=1.25*w*C)}}}else{let f=e.y-lt-d;if(f<=0||e.g&&f<.006){if(u)if(f<-.022&&s.i>8){let _=-(i.h(e.x+.03,e.z)-i.h(e.x-.03,e.z)),S=-(i.h(e.x,e.z+.03)-i.h(e.x,e.z-.03));i.on(e.x-Math.sign(e.vx)*.03,e.z-Math.sign(e.vz)*.03)||(_=-e.vx,S=-e.vz);let v=Ht(_,S)||1;_/=v,S/=v;let E=e.vx*_+e.vz*S;E<0&&(e.vx-=1.5*E*_,e.vz-=1.5*E*S),e.x=e.px+_*.002,e.z=e.pz+S*.002,e.vy-=h*tn,e.y+=e.vy*tn,i.on(e.x,e.z)&&e.y-lt<i.h(e.x,e.z)&&(e.y=i.h(e.x,e.z)+lt,e.vy=Math.max(0,e.vy)),e.nw=(e.nw||0)+1,e.nw>2e3&&(e.rest=!0,e.nw=0);return}else{let _=-(i.h(e.x+.004,e.z)-i.h(e.x-.004,e.z))/.008,S=-(i.h(e.x,e.z+.004)-i.h(e.x,e.z-.004))/(2*.004);Ht(_,S)>3&&(_=S=0);let v=1/J2(_*_+S*S+1),E=v;_*=v,S*=v;let M=e.vx*_+e.vy*E+e.vz*S,y=!e.g;e.y=d+lt;let b=y&&M<-.35?1.38:1;if(b>1&&n?.("duns",-M),e.vx-=b*M*_,e.vy-=b*M*E,e.vz-=b*M*S,e.g=b===1,p=e.g,p){let C=h*5/7,w=C*E*_,D=C*E*S,z=-C*(1-E*E),F=Ht(e.vx,e.vy,e.vz),k=i.mu,G=w,K=D,q=0,ie=0;for(let $ of i.Z){if($.t==="virvel"){let[Ne,Ye]=qp($,t),we=e.x-Ne,Ge=e.z-Ye,st=Ht(we,Ge);if(st<$.r){let ze=Math.min(1,(1-st/$.r)*2.2),tt=1/Math.max(st,.08);G+=ze*(-Ge*tt*$.k-we*tt*$.pull),K+=ze*(we*tt*$.k-Ge*tt*$.pull)}continue}let xe=$.c,Me=$.r,et=xe?e.x-xe[0]:0,ee=xe?e.z-xe[1]:0,Re=xe?Ht(et,ee):0;if(!(xe?Re>xe[2]:e.x<Me[0]||e.x>Me[2]||e.z<Me[1]||e.z>Me[3])){if($.t==="sand")k=$.mu;else if($.t==="fart")G+=$.a[0],K+=$.a[1],e.fz||n?.("fart",1),e.fz=30;else if($.t==="band")q=$.v[0],ie=$.v[1],k=3.2;else if($.t==="skiva"){let Ne=Math.max(0,Math.min(1,(9-e.t)/2));q=-ee*$.w*Ne,ie=et*$.w*Ne,k=1.5}else if($.t==="brunn"){let Ne=$.k*(1-Re/xe[2])**.5/Math.max(Re,.05);G-=et*Ne,K-=ee*Ne}else if($.t==="vatten"){e.done="water",e.rest=!0,n?.("water",1);return}else if($.t==="hopp"){if(Re<xe[2]-.02){e.vy=$.vy,e.y+=.008,e.g=!1,n?.("hopp",1),e.x+=e.vx*tn,e.z+=e.vz*tn;return}}else if($.t==="port"){let Ne=$.da,Ye=Ui(Ne),we=Mi(Ne),Ge=e.vx,st=e.vz,ze=Ht(Ge,st)||1,tt=Math.max(ze,1)/ze;e.vx=(Ge*Ye+st*we)*tt,e.vz=(-Ge*we+st*Ye)*tt,e.x=$.to[0],e.z=$.to[1],e.y=i.h(e.x,e.z)+lt,n?.("port",1);return}}}e.fz&&e.fz--,s.tilt&&(G+=C*Mi(jh(s,t)));for(let $ of s.sand||[])Ht(e.x-$[0],e.z-$[1])<$[2]&&(k=5);let ne=s.tilt?0:Ht(G,K);if(F<.035&&ne<k*1.05&&!q&&!ie){if(e.vx=e.vy=e.vz=0,(e.still+=tn)>.15){e.rest=!0;return}}else{e.still=0,e.vx+=G*tn,e.vy+=z*tn,e.vz+=K*tn,F=Ht(e.vx-q,e.vy,e.vz-ie);let $=Math.max(0,1-(k+.06*F)*tn/Math.max(F,1e-6));e.vx=q+(e.vx-q)*$,e.vy*=$,e.vz=ie+(e.vz-ie)*$}if(e.t>(e.mt||0)+1||e.t<e.mt){if(e.mt&&Ht(e.x-e.mx,e.z-e.mz)<.012&&e.t>e.mt){e.vx=e.vy=e.vz=0,e.rest=!0;return}e.mt=e.t,e.mx=e.x,e.mz=e.z}if(e.t>25){e.vx=e.vy=e.vz=0,e.rest=!0;return}}}else if(f<=0||e.y<0){e.done=(s.pools||(s.water?[s.water]:[])).some(g=>e.x>g[0]-.05&&e.x<g[2]+.05&&e.z>g[1]-.05&&e.z<g[3]+.05)?"water":"out",e.rest=!0,n?.(e.done,1);return}}else e.g=!1;p||(e.vy-=h*tn)}e.px=e.x,e.pz=e.z,e.x+=e.vx*tn,e.y+=e.vy*tn,e.z+=e.vz*tn;for(let f of s.rails||[])if(Os(e.x-f.x)<f.hw&&e.z>=f.z&&c<f.z&&e.vz>0){e.rail={r:f,s:.001,v:e.vz,v0:e.vz},n?.("rals",e.vz);return}let m=(f,g,_,S,v=0,E=0)=>{e.x+=f*_,e.z+=g*_;let M=(e.vx-v)*f+(e.vz-E)*g;M<0&&(e.vx-=(1+S)*M*f,e.vz-=(1+S)*M*g,e.still=0,M<-.08&&n?.("vagg",-M))},x=i.cell(e.x,e.z);if(x)for(let f of x.w){let g=gc(f,e.x,e.z),_=e.x-g[0],S=e.z-g[1],v=Ht(_,S);v<lt&&e.y-lt<(i.on(g[0],g[1])||f[5]||f[4]<1?s.h(g[0],g[1]):0)+f[4]&&(v<1e-7?(e.x=a,e.z=c,e.vx*=-.5,e.vz*=-.5):(e.wl=.06,m(_/v,S/v,lt-v,.74)))}for(let f of s.posts||[]){let g=e.x-f[0],_=e.z-f[1],S=Ht(g,_);S<lt+f[2]&&(e.wl=.06,m(g/S,_/S,lt+f[2]-S,.7),f[3]&&(e.vx+=g/S*f[3],e.vz+=_/S*f[3],n?.("studs",1)))}(s.movers||s.mill)&&(e.wl=Math.max(0,(e.wl||0)-tn),$p(i,e,t,d,(...f)=>{e.ml=1,m(...f)}),e.ml&&e.wl>0?e.kl=(e.kl||0)+tn:e.kl=Math.max(0,(e.kl||0)-tn*.5),e.ml=0,e.kl>.5&&(e.kl=0,eE(i,e,t)))}function Kx(i,e,t=.95){let n=e.x-i.x,s=e.y-i.y,r=e.z-i.z;Os(s)<lt&&(s=0);let o=Ht(n,s,r)||1;n/=o,s/=o,r/=o;let a=(i.vx-e.vx)*n+(i.vy-e.vy)*s+(i.vz-e.vz)*r;if(a<=.02)return null;let c=(1+t)/2*a;return i.vx-=c*n,i.vy-=c*s,i.vz-=c*r,i.x=e.x-n*lt*2.002,i.z=e.z-r*lt*2.002,s&&(i.y=e.y-s*lt*2.002),i.still=0,{x:c*n,y:c*s,z:c*r,v:a}}function Kp(i,e,t,n,s){let r={...e,rail:null};Yp(r,t,n);let o=s,a=0;for(;!r.rest&&a++<480*26;)Qh(i,r,o),o+=tn;return r.sec=a*tn,r}var pi=.07;function Jx(i){if(i.F)return i.F;let[e,t,n,s]=i.box,r=i.H,o=Math.ceil((n-e)/pi)+1,a=Math.ceil((s-t)/pi)+1,c=o*a,l=new Float64Array(c).fill(1e9),u=new Uint8Array(c),h=new Float32Array(c),d=(_,S)=>Math.max(0,Math.min(a-1,Math.round((S-t)/pi)))*o+Math.max(0,Math.min(o-1,Math.round((_-e)/pi)));for(let _=0;_<a;_++)for(let S=0;S<o;S++){let v=e+S*pi,E=t+_*pi,M=_*o+S,y=i.cell(v,E);h[M]=i.on(v,E)?r.h(v,E):-9;let b=h[M]>-9;if(!b&&(r.water?v<1.35&&E>2.9&&E<4.6:r.gaps)&&v>e&&v<n&&(b=!0,u[M]=2),b)for(let C of y?.w||[]){let w=gc(C,v,E);if(Ht(w[0]-v,w[1]-E)<pi*.72){b=!1;break}}if(b)for(let C of r.posts||[])Ht(C[0]-v,C[1]-E)<C[2]+.02&&(b=!1);if(b)for(let C of r.zones||[])C.t==="vatten"&&Ht(C.c[0]-v,C.c[1]-E)<C.c[2]+.04&&(b=!1);for(let C of r.blocks||[])b&&Jh(C.p,v,E)&&(b=!1);b?u[M]||(u[M]=1):u[M]=0}let p={},m=(_,S,v)=>(p[S]||=[]).push([_,v]);for(let _ of r.rails||[]){let S=_.pts.at(-1),v=S[0],E=S[2];_.cannon&&([v,E]=[0,6]);for(let M of[-.07,0,.07])for(let y of[0,.07,.14,.21])for(let b of[0,.1,.2])m(d(_.x+M,_.z-y),d(v,E+b),1.5)}for(let _ of r.zones||[])_.t==="port"&&m(d(_.c[0],_.c[1]),d(..._.to),.3);let x=[[0,d(...r.cup)]];l[x[0][1]]=0;let f=(_,S)=>{let v=x.push([_,S])-1;for(;v;){let E=v-1>>1;if(x[E][0]<=_)break;[x[E],x[v]]=[x[v],x[E]],v=E}},g=()=>{let _=x[0],S=x.pop();if(x.length){x[0]=S;let v=0;for(;;){let E=2*v+1;if(E>=x.length||(E+1<x.length&&x[E+1][0]<x[E][0]&&E++,x[E][0]>=x[v][0]))break;[x[E],x[v]]=[x[v],x[E]],v=E}}return _};for(;x.length;){let[_,S]=g();if(_>l[S])continue;let v=S%o,E=S/o|0;for(let M=-1;M<2;M++)for(let y=-1;y<2;y++){let b=v+M,C=E+y;if(!M&&!y||b<0||C<0||b>=o||C>=a)continue;let w=C*o+b;if(!u[w]||M&&y&&(!u[E*o+b]||!u[C*o+v])||r.i>8&&u[w]===1&&u[S]===1&&h[S]-h[w]>.1)continue;let D=_+pi*Ht(M,y)*(u[w]===2?1.4:1);D<l[w]-1e-6&&(l[w]=D,f(D,w))}for(let[M,y]of p[S]||[])_+y<l[M]&&(l[M]=_+y,f(_+y,M))}return i.F={D:l,at(_,S){let v=Math.round((_-e)/pi),E=Math.round((S-t)/pi),M=1e9;for(let y=0;y<4&&M>1e8;y++)for(let b=-y;b<=y;b++)for(let C=-y;C<=y;C++){let w=v+b,D=E+C;w>=0&&D>=0&&w<o&&D<a&&(M=Math.min(M,l[D*o+w]+y*pi))}return M},next(_,S){let v=Math.round((_-e)/pi),E=Math.round((S-t)/pi),M=0,y=_,b=S;for(let C=0;C<60;C++){let w=null,D=l[E*o+v]??1e9;for(let ie=-2;ie<3;ie++)for(let ne=-2;ne<3;ne++){let $=v+ie,xe=E+ne;$>=0&&xe>=0&&$<o&&xe<a&&l[xe*o+$]<D&&(D=l[xe*o+$],w=[$,xe])}if(!w)break;let z=e+w[0]*pi,F=t+w[1]*pi;if(Ht(w[0]-v,w[1]-E)>3)break;let k=z-_,G=F-S,K=Ht(k,G),q=!0;for(let ie=.1;ie<K;ie+=.1)if(!u[d(_+k*ie/K,S+G*ie/K)]&&ie>.15){q=!1;break}if(!q)break;[v,E]=w,y=z,b=F,M=K}return[y,b,M]}}}var jx=(i,e,t)=>Jx(i).at(e,t);function Jp(i,e,t){let[n,s,r]=Jx(i).next(e,t),o=i.H.cup;return r>.12?Math.atan2(n-e,s-t):Math.atan2(o[0]-e,o[1]-t)}var{PI:ht,sin:nn,cos:gn,hypot:ed,min:e1,max:Io,abs:xc,floor:t1,ceil:jp}=Math,Mn=i=>new Yt({roughness:.3,...i}),ri=(i,e=1)=>new kn({color:new Be(i).multiplyScalar(e)});function nd(i,e,t=1){let n=He("vatten",!1,i),s=Mn({color:e,roughness:.07,normalMap:n,normalScale:new ge(.34,.34),envMapIntensity:1.25,transparent:t<1,opacity:t});return s.customProgramCacheKey=()=>"vatten",s.onBeforeCompile=r=>{r.uniforms.uT=Ga,r.fragmentShader=`uniform float uT;
`+r.fragmentShader.replace("#include <normal_fragment_maps>","vec3 wa=texture2D(normalMap,vNormalMapUv+uT*vec2(.021,.009)).xyz,wb=texture2D(normalMap,vNormalMapUv*.37-uT*vec2(.009,.013)).xyz; vec3 mapN=normalize(vec3((wa.xy+wb.xy-1.)*normalScale,1.)); normal=normalize(tbn*mapN);")},s}var si=(i,e=40)=>new Vl(i.map(t=>new ge(...t)),e),on=(i,e,t,n=24)=>new Xt(i,e,t,n),mt=(i,e,t)=>new at(i,e,t),n1=(i,e,t)=>{let n=i.attributes.uv;for(let s=0;s<n.count;s++)n.setXY(s,n.getX(s)*e,n.getY(s)*t);return i},Co=(i,e,t=60,n=12)=>new Yi(new Jn(i),t,e,n);function _c(i,e,t=.004,n=0){let s=[],r=[],o=[];if(e.length===3)for(let u=0;u<=12;u++)for(let h=0;h<=48;h++){let d=h/48*2*ht,p=e[2]*u/12,m=e[0]+p*gn(d),x=e[1]+p*nn(d);if(s.push(m,i.h(m,x)+t,x),n?r.push(m/n,x/n):r.push(.5+.5*gn(d)*u/12,.5+.5*nn(d)*u/12),u&&h){let f=u*49+h;o.push(f-1,f,f-48-1,f-1,f-48-1,f-48-2)}}else{let c=Io(2,jp((e[2]-e[0])/.1)),l=Io(2,jp((e[3]-e[1])/.08));for(let u=0;u<=l;u++)for(let h=0;h<=c;h++){let d=e[0]+(e[2]-e[0])*h/c,p=e[1]+(e[3]-e[1])*u/l;if(s.push(d,i.h(d,p)+t,p),n?r.push(d/n,p/n):r.push(h/c,u/l),h&&u){let m=u*(c+1)+h;o.push(m-1,m,m-c-1,m-1,m-c-1,m-c-2)}}}let a=new ut;if(a.setAttribute("position",new qe(s,3)),a.setAttribute("uv",new qe(r,2)),a.setIndex(o),a.computeVertexNormals(),a.attributes.normal.getY(0)<0||a.attributes.normal.getY(5)<0){for(let c=0;c<o.length;c+=3)[o[c],o[c+1]]=[o[c+1],o[c]];a.setIndex(o),a.computeVertexNormals()}return a}var Va=(i,e={})=>new Qn({transparent:!0,depthWrite:!1,side:yt,uniforms:{uT:Ga},vertexShader:"varying vec2 vU; varying vec3 vP; void main(){vU=uv;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 vU; varying vec3 vP; uniform float uT; ${fr} void main(){ vec4 c=vec4(0.); ${i} gl_FragColor=c; }`,...e}),td=(i,e,t,n,s,r,o,a)=>{let c=i[o()<.5?0:1].clone();return a&&(c.material=a),c.position.set(t,n,s),c.scale.set(r*(.8+o()*.5),r*(.7+o()*.4),r*(.8+o()*.5)),c.rotation.set(o()*6,o()*6,o()*6),e.add(c),c};function tE(i,e){let t={jup:["#c99a6b","#e9d3b0","#a8683f","#f0e2c8"],mars:["#a8482a","#c96b3f","#7d2f1c","#d98a5a"],is:["#6fb4d8","#a9d9ee","#3f7fae","#d8f0f8"]}[i],n=Sn(e*1e3|0);return P(new It(e,48,32),Pe({roughness:.75,map:$t(512,256,(s,r,o)=>{for(let a=0;a<o;a++){let c=nn(a*.11)*.5+nn(a*.043+2)*.5+(n()-.5)*.25;s.fillStyle=t[t1((c+1.2)/2.4*4)&3],s.fillRect(0,a,r,1)}s.globalAlpha=.28;for(let a=0;a<260;a++)s.fillStyle=t[n()*4|0],s.beginPath(),s.ellipse(n()*r,n()*o,6+n()*42,1+n()*5,0,0,7),s.fill()})}))}function Qp(i,e,t=2){let n=new it,s=Sn(e),r=B.kaktus||=Pe({vertexColors:!0,roughness:.75}),o=(c,l)=>{let u=new Jn(c),h=34,d=72,p=[],m=[],x=[],f=u.computeFrenetFrames(h,!1);for(let S=0;S<=h;S++){let v=S/h,E=u.getPointAt(v),M=v>.86?Math.sqrt(Io(0,1-((v-.86)/.14)**2)):1,y=l*(.86+.14*nn(v*ht))*M;for(let b=0;b<=d;b++){let C=b/d*2*ht,w=gn(C*12),D=y*(1+.1*w),z=f.normals[S],F=f.binormals[S];p.push(E.x+(z.x*gn(C)+F.x*nn(C))*D,E.y+(z.y*gn(C)+F.y*nn(C))*D,E.z+(z.z*gn(C)+F.z*nn(C))*D);let k=w>.93&&S%2?1:0,G=.42+.4*(w*.5+.5);if(m.push(k?.85:.19*G*1.5,k?.8:.36*G*1.5,k?.6:.17*G*1.5),S&&b){let K=S*(d+1)+b;x.push(K-1,K-d-1,K,K-d-1-1+0,K-d-1,K-1)}}}let g=new ut;g.setAttribute("position",new qe(p,3)),g.setAttribute("color",new qe(m,3)),g.setIndex(x),g.computeVertexNormals();let _=r;_.side=yt,n.add(P(g,_))},a=i*.085;o([Je(0,-.05,0),Je(0,i*.4,.01),Je(.01,i*.8,0),Je(0,i,0)],a);for(let c=0;c<t;c++){let l=c*2.6+s()*1.2,u=i*(.32+s()*.22),h=i*(.2+s()*.06),d=gn(l),p=nn(l);o([Je(d*a*.5,u,p*a*.5),Je(d*h*.8,u+.02*i,p*h*.8),Je(d*h*1.1,u+i*.1,p*h*1.1),Je(d*h*1.12,u+i*(.28+s()*.15),p*h*1.12)],a*.68)}if(s()<.6)for(let c=0;c<5;c++){let l=c*1.3;n.add(P(new It(a*.22,10,8),B.blomma||=Pe({color:14830202}),gn(l)*a*.5,i*.995,nn(l)*a*.5))}return n}var nE=(i,e,t=10)=>$t(512,64,(n,s,r)=>{for(let o=-1;o<=t;o++){n.fillStyle=o%2?i:e,n.beginPath();let a=s/t;n.moveTo(o*a,0),n.lineTo((o+1)*a,0),n.lineTo((o+1)*a+a/2,r),n.lineTo(o*a+a/2,r),n.fill()}}),iE=()=>$t(160,100,(i,e,t)=>{i.fillStyle="#1c5fa8",i.fillRect(0,0,e,t),i.fillStyle="#f7c81e",i.fillRect(50,0,20,t),i.fillRect(0,40,e,20)});function Qx(i,e,t,n,s,r,o,a,c,l,u,h,d,p=.7){let m=new yn,x=e-.06,f=t+.06;m.moveTo(x,r);for(let S of l)m.lineTo(S-u,r),m.lineTo(S-u,h),m.lineTo(S+u,h),m.lineTo(S+u,r);m.lineTo(f,r),m.lineTo(f,o),m.lineTo((e+t)/2,o+p),m.lineTo(x,o),i.add(P(Vt(new jn(m,{depth:s-n,bevelEnabled:!1}),.9),a,0,0,n));let g=(f-x)/2,_=ed(g,p)+.16;for(let S of[-1,1]){let v=P(n1(mt(_,.05,s-n+.3),_*.9,1.3),c,(e+t)/2+S*g/2*1.03,o+p/2+.02,(n+s)/2);v.rotation.z=-S*Math.atan2(p,g),i.add(v)}for(let S of[x,f])for(let v of[n,s])i.add(P(mt(.07,o-r,.07),d,S,(o+r)/2,v));for(let S of l)for(let v of[n-.012,s+.012]){i.add(P(mt(u*2+.1,.05,.03),d,S,h+.02,v));for(let E of[-1,1])i.add(P(mt(.045,h-r,.03),d,S+E*(u+.02),(h+r)/2,v))}}var sE={Fyren(i,e,t,n){let s=Pe({color:16118506,roughness:.55}),r=Pe({color:12069406,roughness:.5}),o=h=>.82-.34*(h/3.1)**.85,a=(h,d,p)=>t.add(P(si(Array.from({length:7},(m,x)=>{let f=h+(d-h)*x/6;return[o(f),f]}),56),p,0,0,3.4));t.add(P(on(.95,.97,.4,56),B.granit,0,0,3.4)),a(.19,.8,s),a(.8,1.4,r),a(1.4,2,s),a(2,2.6,r),a(2.6,3.1,s),t.add(P(on(.66,.5,.1,48),Pe({color:2237994,metalness:.6,roughness:.5}),0,3.14,3.4));for(let h=0;h<20;h++){let d=h/20*2*ht;t.add(P(on(.008,.008,.26,6),B.steel,nn(d)*.62,3.32,3.4+gn(d)*.62))}for(let h of[3.3,3.45])t.add(P(new en(.62,.009,8,56).rotateX(ht/2),B.steel,0,h,3.4));t.add(P(on(.33,.33,.5,16),Mn({color:16777215,transmission:0,transparent:!0,opacity:.28,roughness:.03}),0,3.44,3.4));let c=P(new It(.13,24,16),ri(16769696,3),0,3.44,3.4,!1);t.add(c),t.add(P(si([[.4,0],[.36,.08],[.2,.25],[.05,.33],[.03,.42],[0,.43]],40),r,0,3.69,3.4));let l=P(new Ts(.5,5,24,1,!0).translate(0,-2.5,0).rotateX(-ht/2),new kn({color:16771504,transparent:!0,opacity:.012,side:yt,depthWrite:!1,blending:_o}),0,3.44,3.4,!1);l.receiveShadow=!1,t.add(l),n.push(h=>l.rotation.y=h*.9);let u=P(mt(.3,.55,.06),B.woodDark,0,.47,3.4-.8);t.add(u);for(let[h,d]of[[.9,1.1],[-1.4,1.75],[2.8,2.3]]){let p=P(mt(.14,.22,.06),Mn({color:1450283,roughness:.1}),nn(h)*(o(d)-.01),d,3.4-gn(h)*(o(d)-.01));p.rotation.y=-h,t.add(p)}},B\u00E5thuset(i,e,t){Qx(t,-1.15,1.15,3.2,4.3,e.floor,1.05,B.red,B.roof,[-.71,0,.71],.21,.45,B.paint,.6);let n=new en(.13,.04,14,32);t.add(P(n,Pe({map:$t(256,32,(s,r,o)=>{for(let a=0;a<8;a++)s.fillStyle=a%2?"#f4f1e8":"#d0361f",s.fillRect(a*32,0,32,o)}),roughness:.5}),0,1.18,3.17))},Bojarna(i,e,t){i.posts.forEach((n,s)=>{let r=Mn({color:[14168863,15909144,3115594][s%3],roughness:.35,clearcoat:.6});t.add(P(si([[0,0],[n[2]*.92,0],[n[2],.03],[n[2],.11],[n[2]*.86,.15],[n[2]*.45,.3],[n[2]*.3,.38],[0,.39]],40),r,n[0],i.h(n[0],n[1]),n[1])),t.add(P(new en(n[2]+.002,.017,12,40).rotateX(ht/2),B.gummi,n[0],.045,n[1])),t.add(P(on(.007,.007,.16,8),B.steel,n[0],.45,n[1]),P(new It(.024,16,12),ri([16732208,16765498,5308304][s%3],1.6),n[0],.54,n[1]))})},Kanonen(i,e,t){let n=Pe({color:2435115,metalness:.85,roughness:.42}),s=new it;s.add(P(si([[.075,0],[.12,0],[.125,.03],[.105,.05],[.1,.4],[.115,.42],[.115,.46],[.13,.48],[.135,.8],[.15,.82],[.15,.88],[.1,.96],[.035,1],[.035,1.05],[0,1.06]].map(([o,a])=>[o,-a]),44),n)),s.rotation.x=.86,s.position.set(0,.56,2.76),t.add(s);for(let o of[-.17,.17]){t.add(P(vc([[o-.025,1.95],[o+.025,1.95],[o+.025,2.75],[o-.025,2.75]],.3),B.woodDark,0,0,0));for(let a of[2.1,2.6])t.add(P(on(.09,.09,.045,28).rotateZ(ht/2),B.wood,o*1.25,.09,a))}let r=Sn(4);for(let o=0;o<6;o++)t.add(P(new It(.065,24,16),n,-.5+o%3*.13+(o>2?.065:0),o>2?.27:.165,1.95+(o>2?.04:0)))},Skutan(i,e,t,n,s,r){let o=B.wood;for(let[c,l,u]of[[i.posts[0],3.4,1.15],[i.posts[1],2.7,.9]]){t.add(P(on(c[2]*.55,c[2],l,20),o,c[0],l/2,c[1]));for(let m of[.34*l,.82*l]){let x=P(on(.028,.028,u*2.1,12).rotateZ(ht/2),B.woodDark,0,m+.28,c[1]-.06);t.add(x)}let h=new qt(u*1.9,.48*l-.06,18,14),d=h.attributes.position;for(let m=0;m<d.count;m++){let x=d.getX(m)/(u*.95),f=d.getY(m)/(.24*l);d.setZ(m,.3*(1-x*x)*(1-f*f*.8)),d.setX(m,d.getX(m)*(1-.1*(f+1)/2))}h.computeVertexNormals(),t.add(P(h,B.sail,0,.58*l+.28,c[1]-.04));for(let m of[-1,1])for(let x of[-.5,0,.5])t.add(Bs(Je(m*1.22,.1,c[1]+x),Je(0,l*.9,c[1]),.008,B.gummi));let p=P(new qt(.34,.2,8,2).translate(.17,0,0),Pe({map:iE(),side:yt}),0,l+.02,c[1]);t.add(p)}t.add(Bs(Je(0,.12,7.8),Je(0,.75,9.1),.06,B.wood));for(let c of i.blocks){let[l,,u]=c.p,h=u[0]-l[0],d=u[1]-l[1],p=(l[0]+u[0])/2,m=(l[1]+u[1])/2;if(h>.6){t.add(P(Vt(mt(h,.3,d),.6),B.wood,p,.15,m));for(let x=-3;x<4;x++)t.add(P(mt(.018,.02,d),B.woodDark,p+x*.11,.31,m))}else{t.add(P(Vt(mt(h,.28,d),.5),B.wood,p,.14,m));for(let x of[-1,1])t.add(P(mt(h+.02,.04,.02),B.woodDark,p,.06,m+x*d/2),P(mt(h+.02,.04,.02),B.woodDark,p,.24,m+x*d/2))}}let a=P(new en(.16,.014,10,40),B.woodDark,.62,.42,-.72);t.add(a);for(let c=0;c<4;c++){let l=P(on(.008,.008,.46,8),B.woodDark,.62,.42,-.72);l.rotation.z=c*ht/4,t.add(l)}t.add(P(mt(.05,.45,.05),B.woodDark,.62,.2,-.76))},Igloon(i,e,t){let n=Pe({color:15398143,roughness:.72,normalMap:He("sno_n",!1,2)}),s=.24,r=[[0,.17,.78,1],[.175,.34,.77,.985],[.345,.5,.72,.94],[.505,.64,.62,.85]],o=Sn(6);r.forEach(([a,c,l,u],h)=>{let d=13-h;for(let p=0;p<d;p++){let m=ht/2+s+(2*ht-2*s)*p/d,x=ht/2+s+(2*ht-2*s)*(p+1)/d,f=.012,g=[...Array.from({length:5},(S,v)=>{let E=m+f+(x-m-2*f)*v/4;return[u*gn(E),3.4+u*nn(E)]}),...Array.from({length:5},(S,v)=>{let E=x-f-(x-m-2*f)*v/4;return[l*gn(E),3.4+l*nn(E)]})];if(h===3&&o()<.45)continue;let _=P(vc(g,c-a,.02),n,0,a,0);t.add(_)}})},Skidliften(i,e,t,n){for(let r of[-.98,.98])for(let o of[1.2,3.5,5.9]){let a=i.h(0,o);t.add(P(on(.035,.045,1.5+a,14),B.steel,r,(a+1.1)/2,o))}let s=ri(16760944,3);for(let r of[-.98,.98]){let o=Co([Je(r,1.3,1.2),Je(r,i.h(0,2.35)+1.2,2.35),Je(r,i.h(0,3.5)+1.3,3.5),Je(r,i.h(0,4.7)+1.2,4.7),Je(r,i.h(0,5.9)+1.3,5.9)],.006,40,6);t.add(P(o,B.gummi));for(let a=0;a<9;a++){let c=1.3+a*.56;t.add(P(new It(.028,12,10),s,r,1.2+.06*gn((c-1.2)/2.35*2*ht)+i.h(0,c),c,!1))}}},Linbanan(i,e,t,n){let s=i.rails[0].pts,r=1.5;for(let[h,d]of[[2.62,0],[5.82,1.4]]){for(let p of[-1,1])t.add(Bs(Je(p*.55,e.floor,h),Je(p*.16,d+r,h),.07,B.woodDark));t.add(P(mt(.62,.08,.1),B.woodDark,0,d+r,h)),t.add(P(on(.13,.13,.04,32).rotateX(ht/2),B.steel,0,d+r+.04,h))}t.add(P(Co([Je(0,r+.16,2.62),Je(0,2.55,4.3),Je(0,1.4+r+.16,5.82)],.013,60,8),B.gummi));let o=new it,a=Mn({color:12593692,clearcoat:.8,roughness:.3}),c=Mn({color:10470616,transparent:!0,opacity:.3,roughness:.05});o.add(P(mt(.44,.03,.42),a,0,-.012,0),P(mt(.44,.1,.02),a,0,.3,-.2),P(mt(.44,.1,.02),a,0,.3,.2),P(mt(.48,.05,.46),a,0,.37,0));for(let h of[-1,1])o.add(P(mt(.02,.12,.42),a,h*.21,.05,0),P(mt(.012,.18,.4),c,h*.21,.2,0),P(mt(.025,.36,.025),a,h*.21,.17,.2),P(mt(.025,.36,.025),a,h*.21,.17,-.2));let l=P(on(.012,.012,1,10),B.steel,0,.9,0);o.add(l),t.add(o);let u=[0,.005,2.62];o.position.set(...u),i.car=o,o.userData.p=u,n.push(()=>{let h=o.userData.b;h?o.position.set(h[0],h[1]-lt,h[2]+.1):o.position.lerp(Je(...u),.04);let d=o.position.y,p=o.position.z,m=Io(0,e1(1,(p-2.62)/3.2)),x=r+.16+1.4*m-.12*nn(m*ht),f=Io(.3,x-d-.37);l.scale.y=f,l.position.y=.37+f/2})},Gruvbanan(i,e,t,n,s,r){let o=i.rails[0].pts,a=o.length,c=Je(0,1,0),l=[[],[]],u=new Jn(o.map(f=>Je(f[0],f[1],f[2]))),h=110,d=[];for(let f=0;f<=h;f++){let g=u.getPointAt(f/h),_=u.getTangentAt(f/h),S=Je(0,0,0).crossVectors(_,c).normalize();if(l[0].push(g.clone().addScaledVector(S,.055).add(Je(0,.004,0))),l[1].push(g.clone().addScaledVector(S,-.055).add(Je(0,.004,0))),f%2===0){let v=P(mt(.2,.018,.04),B.wood);v.position.copy(g).add(Je(0,-.018,0)),v.lookAt(g.clone().add(_).add(Je(0,-.018,0))),t.add(v)}if(f%6===3&&g.y>e.floor+.1)for(let v of[-1,1]){let E=g.clone().addScaledVector(S,v*.085),M=E.clone().addScaledVector(S,v*(g.y-e.floor)*.16);M.y=e.floor,t.add(Bs(M,E.add(Je(0,-.03,0)),.024,B.woodDark))}}for(let f of l)t.add(P(new Yi(new Jn(f),260,.011,8),Pe({color:9075306,metalness:.9,roughness:.4})));let p=[[-.42,2.36],[.42,2.36]];for(let[f,g]of p)t.add(P(mt(.1,1.15,.1),B.woodDark,f,.37,g));t.add(P(mt(1.05,.12,.12),B.woodDark,0,.98,2.36)),t.add(P(new qt(.7,.17).rotateY(ht),Pe({map:$t(512,128,(f,g,_)=>{f.fillStyle="#7a5532",f.fillRect(0,0,g,_),f.fillStyle="#f0dfb8",f.font="700 84px Familjen, sans-serif",f.textAlign="center",f.fillText("GRUVAN",g/2,94)})}),0,1,2.29));let m=new it;m.add(P(new Xt(.24,.17,.26,4,1).rotateY(ht/4).scale(1.1,1,.8),Pe({color:5916214,metalness:.7,roughness:.6}),0,.22,0));for(let f of[-.12,.12])for(let g of[-.11,.11])m.add(P(on(.05,.05,.03,20).rotateX(ht/2),B.gummi,f,.05,g));m.position.set(1.3,i.floorY||-.2,7.9),t.add(m);let x=Sn(3);for(let f=0;f<7;f++)td(r,m,(x()-.5)*.25,.38+x()*.04,(x()-.5)*.18,.055,x,Pe({color:14263850,metalness:.9,roughness:.3}))},Pyramidtrappan(i,e,t){for(let n of[-1,1])for(let s=0;s<7;s++){let r=e.floor+s*.28,o=1.75-s*.25,a=.6+s*.32,c=6.1-s*.36;t.add(P(Vt(mt(o,.285,c-a),1.1),B.sand,n*(1.06+o/2),r+.14,(a+c)/2))}},Yxorna(i,e,t,n){for(let s of i.movers){for(let u of[-1,1])t.add(P(Vt(mt(.16,1.75,.2),.8),B.sand,u*.78,.67,s.z)),t.add(P(mt(.22,.07,.26),B.sand,u*.78,1.57,s.z));t.add(P(Vt(mt(1.85,.15,.24),.8),B.sand,0,1.68,s.z));let r=new it,o=s.len;r.add(P(on(.014,.014,o-.16,12),B.woodDark,0,-(o-.16)/2,0));let a=new yn;a.moveTo(-.05,.2),a.quadraticCurveTo(-.1,.12,-.22,.15),a.quadraticCurveTo(-.2,0,0,-.02),a.quadraticCurveTo(.2,0,.22,.15),a.quadraticCurveTo(.1,.12,.05,.2);let c=new jn(a,{depth:.016,bevelSize:.008,bevelThickness:.012,bevelSegments:2,curveSegments:20});r.add(P(c,Pe({color:13153418,metalness:1,roughness:.28}),0,-o+.01,-.008)),r.add(P(new It(.035,16,12),B.guld,0,0,0)),r.position.set(0,s.len+.012+.02,s.z),t.add(r);let l=r.position.y;i.h(0,s.z),n.push(u=>r.rotation.z=dr(s,u).th)}},Saloonen(i,e,t,n){Qx(t,-1.15,1.15,3.1,4.1,e.floor,1.15,B.saloon,B.woodDark,[0],.53,.62,B.wood,.28),t.add(P(Vt(mt(2.6,.75,.07),1),B.saloon,0,1.5,2.9)),t.add(P(mt(2.7,.07,.13),B.wood,0,1.9,2.9)),t.add(P(new qt(1.7,.4).rotateY(ht),Pe({map:$t(1024,240,(o,a,c)=>{o.fillStyle="#5a1d12",o.fillRect(0,0,a,c),o.strokeStyle="#e8c98a",o.lineWidth=12,o.strokeRect(14,14,a-28,c-28),o.fillStyle="#f0d9a4",o.font="700 150px Familjen, sans-serif",o.textAlign="center",o.fillText("SALOON",a/2,172)})}),0,1.52,2.855)),t.add(P(n1(mt(2.7,.045,.62),3,1),B.woodDark,0,.98,2.86));for(let o of[-1.25,1.25])t.add(P(on(.03,.035,1.15,12),B.wood,o,.4,2.62));let s=new it,r=Mn({color:13148272,transparent:!0,opacity:.4,roughness:.1});s.add(P(on(.028,.028,.56,16),B.guld,0,.28,0));for(let o=0;o<4;o++){let a=new it;a.add(P(mt(.46,.2,.04),B.wood,.25,.11,0),P(mt(.44,.28,.016),r,.25,.36,0),P(mt(.46,.035,.04),B.wood,.25,.51,0),P(mt(.03,.5,.042),B.wood,.475,.26,0)),a.rotation.y=o*ht/2,s.add(a)}s.position.set(0,.004,3.6),t.add(s),n.push(o=>s.rotation.y=i.movers[0].spin*o)},Skarab\u00E9n(i,e,t,n){let s=new it,r=B.guld;s.add(P(Vt(on(.29,.3,.3,40),.6),B.sand,0,.15,0)),s.add(P(new It(.19,32,20).scale(1,.55,1.25),r,0,.37,0),P(new It(.12,24,16).scale(1.1,.6,.7),r,0,.36,.24)),s.add(P(new en(.19,.006,6,40).scale(1,1.25,1).rotateY(ht/2).rotateX(ht/2),B.gummi,0,.4,0));for(let o of[-1,1])for(let a=0;a<3;a++)s.add(P(Co([Je(o*.1,.36,-.12+a*.13),Je(o*.24,.42,-.16+a*.17),Je(o*.3,.31,-.2+a*.2)],.013,14,8),r));s.position.set(0,0,3.2),t.add(s),n.push(o=>s.rotation.y=-i.zones[0].w*o*1);for(let[o,a]of[[1.95,1.7],[1.95,4.7]])t.add(P(Vt(new Xt(.17,.26,2.3,4).rotateY(ht/4),.8),B.sand,o,2.3/2-.2,a),P(new Ts(.17,.22,4).rotateY(ht/4),r,o,2.3-.09,a))},Gravitationsbrunnen(i,e,t){for(let n=0;n<3;n++){let s=P(new en(2.62+n*.12,.012,8,120).rotateX(ht/2),ri(6979071,1.6-n*.4),0,1-n*.22,3.9,!1);t.add(s)}},Pressarna(i,e,t,n){let s=nE("#e9b51c","#1c1c1c",12);for(let r of i.movers){for(let c of[-1,1])t.add(P(mt(.14,1.5,.5),B.plat,c*.79,.53,r.z),P(mt(.16,.1,.52),Pe({map:s}),c*.79,.02,r.z));t.add(P(mt(1.75,.24,.54),B.plat,0,1.36,r.z));let o=new it;o.add(P(mt(1.16,.26,.43),B.plat,0,.13,0),P(mt(1.17,.06,.44),Pe({map:s,roughness:.5}),0,.035,0));for(let c of[-.36,.36])o.add(P(on(.05,.05,1,24),B.steel,c,.75,0));t.add(o),n.push(c=>{o.position.set(0,.008+dr(r,c).y*1.05,r.z)});let a=P(mt(.05,.05,.02),ri(16724e3,2),0,1.36,r.z-.28,!1);t.add(a),n.push(c=>a.material.color.set(dr(r,c).y>.1?3211120:16724e3))}},Raketen(i,e,t,n){let s=Mn({color:15659250,roughness:.32,clearcoat:.5}),r=Mn({color:12986908,roughness:.3,clearcoat:.6}),o=3.4;t.add(P(si([[.34,.15],[.4,.3],[.52,.75],[.56,1.5],[.55,2.3],[.47,3],[.32,3.6]],56),s,0,0,o),P(si([[.322,3.59],[.2,3.95],[.08,4.2],[.02,4.32],[.015,4.6],[0,4.62]],48),r,0,0,o)),t.add(P(si([[.2,.25],[.24,.1],[.34,-.12],[.31,-.12],[.18,.12]],40),Pe({color:3356218,metalness:.9,roughness:.4}),0,0,o));for(let a=0;a<4;a++){let c=new yn;c.moveTo(.4,.95),c.quadraticCurveTo(.8,.7,.84,-.2),c.lineTo(.76,-.2),c.quadraticCurveTo(.66,.2,.4,.28);let l=P(new jn(c,{depth:.04,bevelSize:.01,bevelThickness:.01}).translate(0,0,-.02),r,0,0,o);l.rotation.y=a*ht/2+ht/4,t.add(l)}for(let[a,c]of[[2.55,ht],[2.55,0]])t.add(P(new en(.13,.022,14,36),B.steel,nn(c)*.54,a,o+gn(c)*.52),P(new It(.125,24,16).scale(1,1,.3),Mn({color:1784408,roughness:.04,clearcoat:1}),nn(c)*.54,a,o+gn(c)*.52));for(let a of[1.15,1.95])t.add(P(new en(.555,.012,10,64).rotateX(ht/2),r,0,a,o));for(let[a,c]of[[-.55,-.5],[.55,-.5],[-.55,1.6],[.55,1.6]])t.add(P(on(.045,.045,2.3,16),B.steel,a,.95,c));for(let a of[.4,1.3])t.add(Bs(Je(-.55,a,-.5),Je(-.55,a+.8,1.6),.03,B.steel),Bs(Je(.55,a,-.5),Je(.55,a+.8,1.6),.03,B.steel))}},rE=(i,e,t,n,s,r=0)=>{let o=new Jn(e.pts.map(x=>Je(...x))),a=260,c=Je(0,1,0),l=[],u=[],h=[],d=[[],[]],p=9;for(let x=0;x<=a;x++){let f=o.getPointAt(x/a),g=o.getTangentAt(x/a),_=Je(0,0,0).crossVectors(g,c).normalize(),S=Je(0,0,0).crossVectors(_,g).normalize();for(let v=0;v<p;v++){let E=-ht*.92+ht*.84*v/(p-1),M=f.clone().addScaledVector(_,gn(E)*t).addScaledVector(S,nn(E)*t*.8+t*.78+r);if(u.push(M.x,M.y,M.z),x&&v){let y=x*p+v;h.push(y-1,y-p,y,y-1,y-p-1,y-p)}v===0&&d[0].push(M),v===p-1&&d[1].push(M)}}let m=new ut;m.setAttribute("position",new qe(u,3)),m.setIndex(h),m.computeVertexNormals(),i.add(P(m,n));for(let x of d)i.add(P(new Yi(new Jn(x.filter((f,g)=>g%3===0)),260,.009,8),s))};function i1(i,e,t,n,s,r){let o=t1(i.i/9),a=Sn(i.i*13),c=e.floor;if(sE[i.name]?.(i,e,t,n,s,r),!["Fyren","B\xE5thuset","Skutan","Igloon","Saloonen"].includes(i.name))for(let l of i.blocks||[]){let u=i.h(l.p[0][0],l.p[0][1]);t.add(P(Vt(vc(l.p,l.top),.8),s.block,0,u,0))}for(let l of i.segs||[]){let u=ed(l[2]-l[0],l[3]-l[1]),h=jp(u/.3),d=-Math.atan2(l[3]-l[1],l[2]-l[0]);if(i.net){for(let v=0;v<=5;v++){let E=l[0]+(l[2]-l[0])*v/5,M=l[1]+(l[3]-l[1])*v/5;t.add(P(on(.011,.011,.3,10),Pe({color:v%5?15263976:14035484}),E,i.h(E,M)+.15,M))}let p=new qt(u,.13,10,1),m=p.attributes.position,x=$t(512,64,(v,E,M)=>{v.clearRect(0,0,E,M),v.strokeStyle="#ff6a1a",v.lineWidth=3;for(let y=-64;y<E;y+=16)v.beginPath(),v.moveTo(y,0),v.lineTo(y+64,M),v.moveTo(y+64,0),v.lineTo(y,M),v.stroke();v.lineWidth=9,v.strokeRect(0,0,E,M)});for(let v=0;v<m.count;v++){let E=m.getX(v)/u+.5,M=l[0]+(l[2]-l[0])*E,y=l[1]+(l[3]-l[1])*E;m.setXYZ(v,M,i.h(M,y)+.075+m.getY(v),y)}p.computeVertexNormals(),t.add(P(p,Pe({map:x,alphaTest:.4,side:yt})));let[f,g]=xc(l[2])<xc(l[0])?[l[2],l[3]]:[l[0],l[1]],_=i.h(f,g),S=l[0]<0?14035484:1856968;t.add(P(on(.013,.013,.75,10),Pe({color:S}),f,_+.37,g)),t.add(P(new qt(.26,.2).translate(l[0]<0?-.13:.13,0,0),Pe({color:S,side:yt}),f,_+.62,g));continue}for(let p=0;p<h;p++){let m=(p+.5)/h,x=l[0]+(l[2]-l[0])*m,f=l[1]+(l[3]-l[1])*m,g=i.thick?.34+a()*.2:l[4]+.005,_=P(Vt(i.thick?new at(u/h*1.04,g,.085,2,4,1):mt(u/h*1.02,g,.05),.7),i.thick?B.is:s.block,x,i.h(x,f)+g/2-.01,f);if(i.thick){let S=_.geometry.attributes.position;for(let v=0;v<S.count;v++){let E=nn(S.getX(v)*31+p)*gn(S.getY(v)*23+p*2);S.setZ(v,S.getZ(v)+E*.012),S.getY(v)>g*.4&&S.setY(v,S.getY(v)+nn(S.getX(v)*19+p*3)*.03)}_.geometry.computeVertexNormals()}_.rotation.y=d,t.add(_)}}["Bojarna","Skutan","Skarab\xE9n","Omloppsbanan"].includes(i.name)||(i.posts||[]).forEach((l,u)=>{let h=i.h(l[0],l[1]);if(i.name==="Curlingbanan"){let d=[13117468,15252762][u%2];t.add(P(si([[0,0],[.07,0],[l[2]*.94,.025],[l[2],.05],[l[2],.075],[l[2]*.92,.1],[.08,.125],[0,.125]],44),Pe({map:He("granit"),roughness:.25}),l[0],h,l[1]),P(on(l[2]*.72,l[2]*.72,.012,36),Mn({color:d,clearcoat:1}),l[0],h+.122,l[1]));let p=P(Co([Je(-.055,.125,0),Je(-.05,.17,0),Je(.02,.178,0),Je(.075,.172,0)],.012,20,10),Mn({color:d,clearcoat:1}),l[0],h,l[1]);p.rotation.y=u*1.9,t.add(p)}else if(o===3){let d=Qp(.42+a()*.5,u*7+3,1+(a()*2.4|0)),p=l[2]/(.085*.42);d.position.set(l[0],h,l[1]),d.rotation.y=a()*6,t.add(d),t.add(P(on(l[2],l[2]*1.06,.075,28),B.lera,l[0],h+.036,l[1]))}else t.add(P(si([[l[2],0],[l[2],.1],[l[2]*.8,.14],[l[2]*.5,.5],[l[2]*.4,.52],[0,.52]],36),B.plat,l[0],h,l[1]),P(new It(l[2]*.42,24,16),ri(6279423,2.2),l[0],h+.56,l[1],!1))}),i.name==="Omloppsbanan"&&i.posts.forEach((l,u)=>{let h=tE(u?"jup":"mars",l[2]*1.1);if(h.position.set(l[0],l[2]*.95,l[1]),t.add(h),n.push(d=>h.rotation.y=d*.5),u){let d=new Ea(l[2]*1.45,l[2]*2.1,72).rotateX(-ht/2+.3),p=P(d,Pe({color:14270874,transparent:!0,opacity:.55,side:yt}),l[0],l[2]*.95+.02,l[1]);t.add(p)}});for(let l of i.movers||[]){if(l.door&&!l.press){let u=P(Vt(mt(l.hx*2-.01,.45,.05),.5),B.dorr,l.x,.22,l.z);t.add(u),n.push(h=>u.position.y=.225+dr(l,h).y*1.02)}if(l.orb){let u;if(o===2){u=P(new It(l.r,40,28),Pe({color:15923455,roughness:.8,normalMap:He("sno_n",!1,2),normalScale:new ge(1.6,1.6)}));let m=u.geometry.attributes.position;for(let x=0;x<m.count;x++){let f=1+.025*nn(m.getX(x)*31)*gn(m.getZ(x)*27+m.getY(x)*19);m.setXYZ(x,m.getX(x)*f,m.getY(x)*f,m.getZ(x)*f)}u.geometry.computeVertexNormals()}else u=r[a()<.5?0:1].clone(),u.material=B.sten4,u.scale.setScalar(l.r*.95);t.add(u);let h=new Ct,d=Je(0,0,0),p=0;n.push(m=>{let x=dr(l,m),f=Io(0,e1(.1,m-p));p=m,u.position.set(x.x,i.h(x.x,x.z)+l.r*.97,x.z);let g=ed(x.vx,x.vz);d.set(x.vz/g,0,-x.vx/g),u.quaternion.premultiply(h.setFromAxisAngle(d,g*f/l.r))})}}for(let l of i.zones||[]){if(l.t==="band"){let[u,h,d,p]=l.r,m=p-h,x=$t(128,128,(f,g,_)=>{f.fillStyle="#26282b",f.fillRect(0,0,g,_),f.strokeStyle="#e8b820",f.lineWidth=15,f.beginPath(),f.moveTo(18,40),f.lineTo(64,84),f.lineTo(110,40),f.stroke();for(let S=0;S<128;S+=16)f.fillStyle="rgba(255,255,255,.07)",f.fillRect(0,S,g,3)});x.wrapS=x.wrapT=Cn,x.repeat.set(1,m/(d-u)),t.add(P(_c(i,l.r,.006),Pe({map:x,roughness:.7}),0,0,0,!1)),n.push(f=>x.offset.y=-(f*l.v[1]/(d-u))%1);for(let f of[u-.012,d+.012]){let g=[];for(let _=0;_<=20;_++){let S=h+m*_/20;g.push(Je(f,i.h(f,S)+.004,S))}t.add(P(Co(g,.009,50,8),B.steel))}}if(l.t==="fart"){let[u,h,d,p]=l.r,m=xc(l.a[0])>xc(l.a[1]);t.add(P(_c(i,l.r,.005),Va(`vec2 u=${m?"vec2(vU.y,vU.x)":"vU"}; float s=fract(u.y*3.-abs(u.x-.5)*1.4-uT*1.8); float a=smoothstep(.45,.5,s)*smoothstep(.95,.8,s); float e=step(.03,vU.x)*step(vU.x,.97)*step(.03,vU.y)*step(vU.y,.97); c=vec4(mix(vec3(.02,.05,.08),vec3(.15,1.5,1.9),max(a,1.-e)),.95);`),0,0,0,!1))}if(l.t==="skiva"){let u=$t(1024,1024,(d,p)=>{let m=p/2;d.fillStyle="#c9964e",d.fillRect(0,0,p,p),d.translate(m,m);for(let x=0;x<1500;x++)d.fillStyle=`rgba(${90+a()*90},${50+a()*60},20,.12)`,d.fillRect((a()-.5)*p,(a()-.5)*p,a()*26,2);d.strokeStyle="#6b431c",d.lineWidth=9;for(let x of[500,455,330,200])d.beginPath(),d.arc(0,0,x,0,7),d.stroke();for(let x=0;x<24;x++){d.save(),d.rotate(x*ht/12),d.lineWidth=7,d.beginPath(),d.moveTo(0,335),d.lineTo(0,450),d.stroke(),d.fillStyle="#6b431c";let f=x%4;if(d.translate(43,390),d.rotate(ht/24),f===0)d.beginPath(),d.arc(0,0,21,0,7),d.stroke();else if(f===1)d.beginPath(),d.moveTo(-20,20),d.lineTo(0,-24),d.lineTo(20,20),d.closePath(),d.stroke();else if(f===2)for(let g=-1;g<2;g++)d.beginPath(),d.moveTo(-22,g*16),d.quadraticCurveTo(-8,g*16-12,0,g*16),d.quadraticCurveTo(10,g*16+12,22,g*16),d.stroke();else d.beginPath(),d.ellipse(0,0,24,12,0,0,7),d.stroke(),d.beginPath(),d.arc(0,0,6,0,7),d.fill();d.restore()}for(let x=0;x<12;x++)d.save(),d.rotate(x*ht/6),d.fillStyle=x%2?"#a86c2c":"#e0b870",d.beginPath(),d.moveTo(0,205),d.lineTo(40,325),d.lineTo(-40,325),d.fill(),d.restore()}),h=P(new fi(l.c[2],72).rotateX(-ht/2),Pe({map:u,roughness:.75}),l.c[0],.005,l.c[1],!1);t.add(h),t.add(P(new en(l.c[2],.012,10,96).rotateX(ht/2),B.guld,l.c[0],.002,l.c[1])),n.push(d=>h.rotation.y=-l.w*d)}if(l.t==="sand"){let u=_c(i,l.c,.006,.8),h=u.attributes.position;for(let d=0;d<h.count;d++){let p=ed(h.getX(d)-l.c[0],h.getZ(d)-l.c[1])/l.c[2];h.setY(d,h.getY(d)+.012*(1-p*p)+.003*nn(h.getX(d)*40))}u.computeVertexNormals(),t.add(P(u,B.losSand,0,0,0,!1))}if(l.t==="vatten"){t.add(P(_c(i,l.c,.004,1),nd(1.2,1010290),0,0,0,!1));for(let u=0;u<6.28;u+=.24)td(r,t,l.c[0]+gn(u)*(l.c[2]+.02),.012,l.c[1]+nn(u)*(l.c[2]+.02),.04+a()*.022,a,B.sten3);s.palm&&[[.42,.1],[-.32,.35],[.05,-.42]].forEach(([u,h],d)=>{let p=s.palm(1.7+d*.35,d);p.position.set(l.c[0]+u*.9,0,l.c[1]+h*.9),t.add(p)})}if(l.t==="brunn"&&t.add(P(_c(i,l.c,.005),Va("float d=length(vU-.5)*2.; float s=fract(d*4.+uT*.55); float a=smoothstep(.75,1.,s)*(1.-d)*step(d,1.)+.10*(1.-d); c=vec4(vec3(.45,.6,1.9)*1.3,a);"),0,0,0,!1)),l.t==="hopp"&&(t.add(P(on(l.c[2],l.c[2],.012,48),B.plat,l.c[0],i.h(l.c[0],l.c[1])+.004,l.c[1],!1),P(new en(l.c[2]-.02,.012,10,64).rotateX(ht/2),ri(16752688,2.4),l.c[0],i.h(l.c[0],l.c[1])+.012,l.c[1],!1)),t.add(P(new fi(l.c[2]-.05,48).rotateX(-ht/2),Va("float d=length(vU-.5)*2.; float s=fract(d*2.5-uT*1.3); c=vec4(2.2,1.0,.2,smoothstep(.5,1.,s)*(1.-d*.4)*.85);"),l.c[0],i.h(l.c[0],l.c[1])+.013,l.c[1],!1))),l.t==="port"){let u=l.to[0]<0?"vec3(1.6,.35,2.2)":"vec3(.25,1.7,1.5)",h=l.to[0]<0?12603647:4259800;for(let[d,p,m]of[[l.c[0],l.c[1],1],[l.to[0],l.to[1]-.1,-1]])t.add(P(new fi(.2,48).rotateX(-ht/2),Va(`vec2 p=(vU-.5)*2.; float d=length(p),a=atan(p.y,p.x)+${m}.*(uT*2.2+3.5/(d+.18)); float n=fb(vec2(a*1.2,d*3.)+3.); c=vec4(${u}*(.25+1.6*pow(n,1.6))*(1.-.6*smoothstep(.5,.0,d)),smoothstep(1.,.9,d));`),d,i.h(d,p)+.008,p,!1)),t.add(P(new en(.205,.016,12,56).rotateX(ht/2),ri(h,2),d,i.h(d,p)+.012,p,!1))}if(l.t==="virvel"){let u=si(Array.from({length:24},(E,M)=>{let y=M/23;return[.07+.62*y**1.7,y*2.6]}),40),h=Va("float n=fb(vec2(vU.x*9.+uT*2.6-vP.y*1.6,vP.y*2.2-uT*1.5)); float a=smoothstep(.34,.72,n)*(1.-smoothstep(.55,1.,vU.y))*smoothstep(0.,.06,vU.y); c=vec4(mix(vec3(.62,.42,.25),vec3(1.,.8,.56),n),min(1.,a*1.25));"),d=P(u,h,0,0,0,!1),p=P(u.clone().scale(.62,.92,.62),h,0,0,0,!1);d.receiveShadow=p.receiveShadow=!1;let m=160,x=new ut,f=new Float32Array(m*3),g=Array.from({length:m},()=>[a()*6.28,a(),.7+a()]);x.setAttribute("position",new wt(f,3));let _=new cs(x,new qi({color:12618325,size:.022,transparent:!0,opacity:.8}));_.frustumCulled=!1;let S=P(new fi(.75,48).rotateX(-ht/2),Va("vec2 p=(vU-.5)*2.; float d=length(p),a=atan(p.y,p.x); float n=ns(vec2(a*2.+d*6.-uT*4.,d*5.)); c=vec4(.85,.62,.4,n*(1.-d)*step(d,1.)*.9);"),0,.012,0,!1),v=new it;v.add(d,p,_,S),t.add(v),n.push(E=>{let[M,y]=qp(l,E);v.position.set(M,0,y);for(let b=0;b<m;b++){let C=g[b],w=(C[1]+E*.16*C[2])%1,D=C[0]-E*5*C[2],z=.1+.7*w**1.4+.06*nn(E*3+b);f[b*3]=gn(D)*z,f[b*3+1]=w*2.1,f[b*3+2]=nn(D)*z}x.attributes.position.needsUpdate=!0})}}for(let l of i.rails||[])l.kind==="spiral"&&rE(t,l,.075,Mn({color:10475775,transparent:!0,opacity:.42,side:yt,roughness:.05,clearcoat:1}),ri(5818623,1.7));if(i.name==="Curlingbanan"){let[l,u]=i.cup;[[.62,2777800],[.42,16054527],[.24,13117468]].forEach(([h,d],p)=>t.add(P(new Ea(p===2?.085:[.42,.24][p],h,72).rotateX(-ht/2),Mn({color:d,roughness:.25,transparent:!0,opacity:.75}),l,.003,u,!1)));for(let h of[1.6,6.6])t.add(P(mt(1.88,.002,.035),Pe({color:13117468}),0,.003,h,!1))}if((i.pools||[]).forEach(l=>{let u=i.tilt?t.userData.S=new it:t,h=c+.09;u.add(P(new qt(l[2]-l[0],l[3]-l[1]).rotateX(-ht/2),nd(Io(1,(l[2]-l[0])/2.2),805468),(l[0]+l[2])/2,h,(l[1]+l[3])/2,!1));let d=(p,m)=>td(r,u,p+(a()-.5)*.09,c+.05,m+(a()-.5)*.09,.1+a()*.1,a,B.sten1);for(let p=l[0];p<=l[2];p+=.21)for(let m of[l[1],l[3]])!e.on(p,m)&&!(xc(p)<.75&&m<1)&&d(p,m);for(let p=l[1];p<=l[3];p+=.21)d(l[0],p),d(l[2],p)}),i.name==="Kanonen")for(let l=0;l<6.28;l+=.13)td(r,t,gn(l)*1.52,c+.1,6.1+nn(l)*1.52,.12+a()*.07,a,B.sten1);if(i.name==="Bryggan")for(let l=0;l<5;l++){let u=1.7+l*.75,h=.02+(u-1.5)/3.3*.59;for(let d of[-1,1])t.add(P(on(.045,.05,.5,16),B.woodDark,h+d*.37,-.02-.1,u)),t.add(P(new en(.049,.012,8,20).rotateX(ht/2),Pe({color:14270602}),h+d*.37,.06,u))}if(i.name==="Hoppstenarna")for(let[l,u,h]of[[0,.6,.4],[0,3.75,.5],[0,6.95,.6]])t.add(P(si([[.75,0],[.5,.1],[.16,.32],[.13,1.3],[.3,1.52]].reverse().map(([d,p])=>[d,c+1.55-p]),40),B.plat,l,0,u),P(new en(.4,.018,10,56).rotateX(ht/2),ri(5292287,2.4),l,-.25,u,!1))}var{PI:hn,sin:Lo,cos:yc,hypot:Xa,min:Po,max:zr,floor:s1,ceil:oE,abs:id}=Math,em=.1,Br=.07,Wa=(i,e,t,n)=>{let s=[];for(let r=0;r<i.length;r++){let o=i[r],a=i[(r+1)%i.length],c=(o[e]-t)*n,l=(a[e]-t)*n;if(c>=0&&s.push(o),c>0&&l<0||c<0&&l>0){let u=c/(c-l);s.push([o[0]+(a[0]-o[0])*u,o[1]+(a[1]-o[1])*u])}}return s},tm=i=>i.reduce((e,t,n)=>{let s=i[(n+1)%i.length];return e+t[0]*s[1]-s[0]*t[1]},0)/2;function aE(i,e){let t=[],n=[],s=[],r=[],o=new Be,a=e.walls,c=(u,h,d,p)=>{let m=u+(d-u)*.002,x=h+(p-h)*.002,f=.006,g=i.h(m,x),_=(i.h(m+f,x)-i.h(m-f,x))/(2*f),S=(i.h(m,x+f)-i.h(m,x-f))/(2*f),v=id(_)>4||id(S)>4?0:1,E=1/Xa(_*v,1,S*v);t.push(u,g,h),n.push(-_*v*E,E,-S*v*E),r.push(u,h);let M=9;for(let b of(e.cell(u,h)||{w:a}).w){let C=b[2]-b[0],w=b[3]-b[1],D=zr(0,Po(1,((u-b[0])*C+(h-b[1])*w)/(C*C+w*w)));M=Po(M,Xa(b[0]+D*C-u,b[1]+D*w-h))}let y=.5+.5*Po(1,M/.11)**.7;if(o.setRGB(1,1,1),i.i===3){let b=Xa(u,h-5),C=.5+.5*Lo(Math.atan2(u,h-5)*7+Lo(b*9)*1.4),w=1-Po(1,zr(0,(b-(.5+C*.5))/.12));o.lerp(new Be(4.6,.52,1.15),w),b<.3&&o.lerp(new Be(15,1.5,.5),(1-b/.3)*.9)}for(let b of i.sand||[])Xa(u-b[0],h-b[1])<b[2]&&o.setRGB(4.2,2.35,3.4);s.push(o.r*y,o.g*y,o.b*y)};for(let u of i.polys){let h=1e9,d=-1e9,p=1e9,m=-1e9;for(let[x,f]of u)h=Po(h,x),d=zr(d,x),p=Po(p,f),m=zr(m,f);h=s1(h/Br)*Br,p=s1(p/Br)*Br;for(let x=p;x<m;x+=Br){let f=Wa(Wa(u,1,x,1),1,x+Br,-1);if(f.length<3)continue;let g=(_,S,v,E)=>{let M=Wa(Wa(E?Wa(Wa(f,1,S,1),1,S+v,-1):f,0,_,1),0,_+v,-1);if(M.length<3||id(tm(M))<1e-7)return;let y=_+v/2,b=S+v/2;if(M.length>6&&E<3){for(let F of[0,v/2])for(let k of[0,v/2])g(_+F,S+k,v/2,E+1);return}let C=M.map(F=>new ge(...F)),w=tm(M)>0,D=Xi.triangulateShape(w?C:C.reverse(),[]),z=w?M:[...M].reverse();for(let F of D)for(let k of[F[0],F[2],F[1]])c(z[k][0],z[k][1],y,b)};for(let _=h;_<d;_+=Br)g(_,x,Br,0)}}let l=new ut;return l.setAttribute("position",new qe(t,3)),l.setAttribute("normal",new qe(n,3)),l.setAttribute("color",new qe(s,3)),l.setAttribute("uv",new qe(r,2)),l}function lE(i,e){let t=e?e.felt(i):Pe({map:He("filt",!0,1.6),normalMap:He("filt_n",!1,3.2),normalScale:new ge(1.1,1.1),vertexColors:!0,roughness:.96,color:new Be(3.1,2.05,1.15)}),n=new ge(...i.cup),s=t.onBeforeCompile;return t.customProgramCacheKey=()=>"matta"+(t.userData.key||""),t.onBeforeCompile=(r,o)=>{s.call(t,r,o),r.uniforms.cup={value:n},r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position.xz;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vL; uniform vec2 cup;`).replace("#include <map_fragment>",`float cd=distance(vL,cup); if(cd<${ds}) discard;
#include <map_fragment>
 float st=smoothstep(.45,.55,fract(vL.y*.72)); diffuseColor.rgb*=mix(.93,1.05,st);${t.userData.frag||""}`)},t}var cE=i=>[[0,null],[0,i-.014],[.014,i],[em-.014,i],[em,i-.014],[em,null]];function uE(i,e,t,n){let s=[],r=[],o=[],a=t.length,c=tm(t)>0?1:-1,l=(f,g)=>{let _=g[0]-f[0],S=g[1]-f[1],v=Xa(_,S)||1;return[S/v*c,-_/v*c]},u=t.map((f,g)=>l(f,t[(g+1)%a])),h=t.map((f,g)=>{let _=u[(g-1+a)%a],S=u[g],v=_[0]+S[0],E=_[1]+S[1],M=2/zr(.35,v*v+E*E);return[v*M/1,E*M/1].map(y=>y)}),d=0,p=0,m=(f,g,_,S,v,E,M,y,b)=>{s.push(...f,...g,..._),r.push(...S,...v,...E),o.push(...M,...y,...b)};for(let f=0;f<a;f++){let g=t[f],_=t[(f+1)%a],S=Xa(_[0]-g[0],_[1]-g[1]),v=n===0&&i.open?.includes(f)||!!i.openAt?.((g[0]+_[0])/2,(g[1]+_[1])/2),E=cE(v?-.004:Xp),M=zr(1,oE(S/.12)),y=u[f],b=(g[0]+_[0])/2-y[0]*.01,C=(g[1]+_[1])/2-y[1]*.01;f&&u[f][0]*u[f-1][0]+u[f][1]*u[f-1][1]<.95&&(p+=.37);let w=(D,z)=>{let F=E[z][0],k=g[0]+(_[0]-g[0])*D,G=g[1]+(_[1]-g[1])*D,K=h[f][0]+(h[(f+1)%a][0]-h[f][0])*D,q=h[f][1]+(h[(f+1)%a][1]-h[f][1])*D;return[k+K*F,E[z][1]===null?i.under?i.h(k+(b-k)*.01,G+(C-G)*.01)-i.under:e.floor-.1:i.h(k+(b-k)*.01,G+(C-G)*.01)+E[z][1],G+q*F]};for(let D=0;D<M;D++)for(let z=0;z<E.length-1;z++){let F=D/M,k=(D+1)/M,G=w(F,z),K=w(k,z),q=w(k,z+1),ie=w(F,z+1),ne=new N(K[0]-G[0],K[1]-G[1],K[2]-G[2]),$=new N(ie[0]-G[0],ie[1]-G[1],ie[2]-G[2]),xe=ne.cross($).normalize(),Me=z===0?[-y[0],0,-y[1]]:z===1?[-y[0],1,-y[1]]:z===2?[0,1,0]:z===3?[y[0],1,y[1]]:[y[0],0,y[1]],et=xe.x*Me[0]+xe.y*Me[1]+xe.z*Me[2]<0;et&&xe.negate();let ee=[xe.x,xe.y,xe.z],Re=z/9+p,Ne=Re+(z===0||z===4?.22:z===2?.1:.02),Ye=d+F*S,we=d+k*S,Ge=[Re,Ye],st=[Re,we],ze=[Ne,we],tt=[Ne,Ye];et?(m(G,q,K,ee,ee,ee,Ge,ze,st),m(G,ie,q,ee,ee,ee,Ge,tt,ze)):(m(G,K,q,ee,ee,ee,Ge,st,ze),m(G,q,ie,ee,ee,ee,Ge,ze,tt))}for(let D of[0,1]){let z=D?1:-1,F=[(_[0]-g[0])/S*z,0,(_[1]-g[1])/S*z],k=E.map((G,K)=>w(D,K));for(let G=1;G<k.length-1;G++)m(k[0],k[G],k[G+1],F,F,F,[0,0],[0,.1],[.1,.1]),m(k[0],k[G+1],k[G],F,F,F,[0,0],[.1,.1],[0,.1])}d+=S*.8}if(i.i===8)for(let f=0;f<o.length;f+=2)[o[f],o[f+1]]=[o[f+1]*1.35,o[f]*1.6];let x=new ut;return x.setAttribute("position",new qe(s,3)),x.setAttribute("normal",new qe(r,3)),x.setAttribute("uv",new qe(o,2)),x}var vc=(i,e,t=.012)=>{let n=new jn(new yn(i.map(s=>new ge(s[0],s[1]))),{depth:e-t,bevelSize:t*.8,bevelOffset:-t*.8,bevelThickness:t,bevelSegments:2});return n.rotateX(hn/2),n.translate(0,e-t,0),n},Bs=(i,e,t,n)=>{let s=new N().subVectors(e,i),r=P(new at(t,s.length(),t),n);return r.position.copy(i).addScaledVector(s,.5),r.quaternion.setFromUnitVectors(new N(0,1,0),s.normalize()),r},Je=(i,e,t)=>new N(i,e,t);function hE(i,e){let o=i.mill,a=new yn;a.moveTo(-.72,Kt),a.lineTo(-.17,Kt),a.lineTo(-.17,.2),a.absarc(0,.2,.17,hn,0,!0),a.lineTo(.17,Kt),a.lineTo(.72,Kt),a.lineTo(.72,.95),a.lineTo(-.72,.95);let c=new jn(a,{depth:4.2-3.2,bevelEnabled:!1,curveSegments:16});e.add(P(Vt(c,.9),B.red,0,0,3.2));let l=new yn;l.absarc(0,.2,.215,0,hn),l.lineTo(-.215,0),l.lineTo(-.17,0),l.lineTo(-.17,.2),l.absarc(0,.2,.17,hn,0,!0),l.lineTo(.17,0),l.lineTo(.215,0);for(let _ of[3.2-.018,4.2-.004])e.add(P(new jn(l,{depth:.022,bevelEnabled:!1,curveSegments:16}),B.paint,0,0,_));for(let _ of[-.72,.72])for(let S of[3.2,4.2])e.add(P(new at(.09,.95-Kt,.09),B.paint,_,(.95+Kt)/2,S));e.add(P(new at(.72*2+.16,.05,4.2-3.2+.16),B.paint,0,.95+.02,(3.2+4.2)/2));let u=new Xt(.34,.6,1.05,8,1).rotateY(hn/8),h=u.attributes.uv;for(let _=0;_<h.count;_++)h.setXY(_,h.getX(_)*4,h.getY(_));let d=(3.2+4.2)/2;e.add(P(u,B.red,0,.95+.55,d));for(let _=0;_<8;_++){let S=hn/8+_*hn/4;e.add(Bs(Je(Lo(S)*.605,.95+.03,d+yc(S)*.605),Je(Lo(S)*.345,.95+1.08,d+yc(S)*.345),.035,B.paint))}e.add(P(new Xt(.4,.4,.05,24),B.paint,0,.95+1.09,d));let p=new It(.37,28,14,0,hn*2,0,hn/2),m=p.attributes.uv;for(let _=0;_<m.count;_++)m.setXY(_,m.getX(_)*3,m.getY(_));let x=P(p,B.roof,0,.95+1.1,d);x.scale.y=1.05,e.add(x),e.add(P(new It(.04,16,12),B.steel,0,.95+1.5,d));let f=(_,S,v,E)=>{let M=new it;M.add(P(new at(.2,.24,.03),B.paint)),M.add(P(new at(.155,.195,.034),new Yt({color:1779504,roughness:.08,clearcoat:1}))),M.add(P(new at(.014,.195,.04),B.paint),P(new at(.155,.014,.04),B.paint)),M.position.set(_,S,v),M.rotation.y=E,e.add(M)};f(-.45,.58,3.2-.002,0),f(.45,.58,3.2-.002,0);for(let _ of[-1,1])f(_*.72,.5,d-.2,hn/2),f(_*.72,.5,d+.2,hn/2);e.add(P(new Xt(.045,.045,.75,20).rotateX(hn/2),B.woodDark,0,o.y,o.z+.34));let g=new it;for(let _=0;_<o.n;_++){let S=new it;S.add(P(new at(.035,o.len,.025),B.wood,0,-o.len/2,0));let v=o.w*1.7,E=.22,M=o.len-.02;for(let C=E;C<=M;C+=.1)S.add(P(new at(v,.013,.012),B.wood,0,-C,.004));for(let C of[-v/2,v/2])S.add(P(new at(.013,M-E,.012),B.wood,C,-(E+M)/2,.004));let y=new qt(v*.94,M-E,4,12),b=y.attributes.position;for(let C=0;C<b.count;C++)b.setZ(C,.014*yc(b.getX(C)/v*hn));y.computeVertexNormals(),S.add(P(y,B.sail,0,-(E+M)/2,-.018)),S.rotation.z=_*2*hn/o.n,g.add(S)}return g.add(P(new It(.07,20,14),B.enamelRed,0,0,-.02)),g.position.set(0,o.y,o.z),e.add(g),_=>g.rotation.z=o.sp*_}function dE(i,e){let o=(c,l,u,h)=>{let d=new yn;d.moveTo(-.82,Kt),d.lineTo(.82,Kt),d.lineTo(.82,1.5),d.lineTo(-.82,1.5);for(let p of u){let m=new lo;m.moveTo(p-.1,l-.02),m.lineTo(p+.1,l-.02),m.lineTo(p+.1,l+.12),m.absarc(p,l+.12,.1,0,hn),d.holes.push(m)}e.add(P(Vt(new jn(d,{depth:h,bevelEnabled:!1,curveSegments:14}),.9),B.stone,0,0,c))};o(5.63,.6,[-.45,0,.45],.14),e.add(P(Vt(new at(.82*2,1.5-Kt,6.86-5.63-.34),.9),B.stone,0,(1.5+Kt)/2,(5.63+6.86)/2)),e.add(P(new qt(1.5,.5).rotateY(hn),B.dark,0,.75,5.63+.165,!1)),o(6.86-.14,0,[0],.14),e.add(P(new qt(1.5,.5),B.dark,0,.15,6.86-.165,!1));let a=(c,l,u=.13,h=.13,d=1.5)=>e.add(P(Vt(new at(u,.15,h),.9),B.stone,c,d+.07,l));for(let c=0;c<6;c++){let l=-.62+c*.25;a(l,5.63+.065),a(l,6.86-.065)}for(let c of[-.95,.95])for(let l of[5.63+.16,6.86-.16]){let h=new Xt(.27,.29,1.95-Kt,28),d=h.attributes.uv;for(let _=0;_<d.count;_++)d.setXY(_,d.getX(_)*2,d.getY(_)*2.3);e.add(P(h,B.stone,c,(1.95+Kt)/2,l));let p=new Xt(.33,.28,.2,28);e.add(P(p,B.stone,c,1.95+.06,l));for(let _=0;_<9;_++){let S=_/9*2*hn,v=P(new at(.1,.12,.07),B.stone,c+Lo(S)*.295,1.95+.21,l+yc(S)*.295);v.rotation.y=S,e.add(v)}let m=new Ts(.29,.62,32,6),x=m.attributes.uv;for(let _=0;_<x.count;_++)x.setXY(_,x.getX(_)*3,x.getY(_)*1.2);e.add(P(m,B.roof,c,1.95+.46,l)),e.add(P(new Xt(.008,.008,.42,8),B.steel,c,1.95+.95,l));let f=new qt(.26,.15,10,2);f.translate(.13,0,0);let g=P(f,Pe({map:pE(),side:yt}),c,1.95+1.07,l);Sc.push(g),e.add(g)}for(let c of[-1.35,1.35]){let l=new en(.096,.011,12,36),u=P(l,B.steel,c,.078,6.97);e.add(u)}for(let c of[-1,1]){let l=new Jn(i.rails[c<0?1:2].pts.filter(h=>id(h[0])>.62&&h[2]<6.985).map(h=>Je(h[0],h[1]+.075,h[2]))),u=B.steel.clone();u.side=yt,u.roughness=.3,e.add(P(new Yi(l,48,.092,28),u))}}var fE,pE=()=>fE||=$t(160,100,(i,e,t)=>{i.fillStyle="#1c5fa8",i.fillRect(0,0,e,t),i.fillStyle="#f7c81e",i.fillRect(50,0,20,t),i.fillRect(0,40,e,20)}),Sc=[];function mE(i){let e=gE.rails[0],t=e.pts,n=[],s=[],r=[],o=.085,a=h=>{let d=t[zr(0,h-1)],p=t[Po(t.length-1,h+1)],m=Je(p[0]-d[0],p[1]-d[1],p[2]-d[2]).normalize(),x=Je(1,0,0).addScaledVector(m,-m.x).normalize();return{d:m,s:x,n:new N().crossVectors(m,x).negate()}},c=[[],[]];t.forEach((h,d)=>{let{s:p,n:m}=a(d),x=m.dot(Je(0,Di.r-h[1],Di.z-h[2]))<0&&h[1]>.01?m.negate():m;h[1]<=.01&&x.y<0&&x.negate();for(let f of[-1,1])n.push(h[0]+p.x*o*f+x.x*.002,h[1]+p.y*o*f+x.y*.002+.002,h[2]+p.z*o*f+x.z*.002),r.push(f<0?0:1,d/8),c[f<0?0:1].push(Je(n.at(-3),n.at(-2),n.at(-1)).addScaledVector(x,.018));if(d){let f=d*2;s.push(f-2,f-1,f,f,f-1,f+1)}});let l=new ut;l.setAttribute("position",new qe(n,3)),l.setAttribute("uv",new qe(r,2)),l.setIndex(s),l.computeVertexNormals();let u=B.enamelRed.clone();u.side=yt,i.add(P(l,u));for(let h of c)i.add(P(new Yi(new Jn(h),220,.0085,10),B.steel));for(let h of[-1,1])i.add(Bs(Je(h*.36,0,Di.z+.02),Je(h*.13,Di.r*2+.02,Di.z),.022,B.steel));i.add(Bs(Je(-.13,Di.r*2+.02,Di.z),Je(.13,Di.r*2+.02,Di.z),.022,B.steel))}var gE=kt[4];function xE(i,e=0){let t=new it,n=$t(512,384,(s,r,o)=>{s.fillStyle="#f3efe2",s.fillRect(0,0,r,o),s.strokeStyle="#1d4a33",s.lineWidth=14,s.strokeRect(18,18,r-36,o-36),s.fillStyle="#1d4a33",s.textAlign="center",s.font="700 190px Familjen, sans-serif",s.fillText(i.i%9+1,r/2,215),s.font=`600 ${i.name.length>15?42:52}px Familjen, sans-serif`,s.fillText(i.name,r/2,290),s.font="500 40px Familjen, sans-serif",s.fillText("Par "+i.par,r/2,342)});t.add(P(new at(.5,.38,.03),B.wood,0,.72,.018)),t.add(P(new qt(.46,.345),Pe({map:n,roughness:.6}),0,.72,.034,!1));for(let s of[-.2,.2])t.add(P(new at(.05,.95+e,.05),B.wood,s,.45-e/2,-.02));return t}function sd(i,e,t){let n=kt[i],s=ii(i),r=new it,o=[],a=P(aE(n,s),lE(n,t),0,0,0,!!n.under);a.userData.hel=!0,r.add(a),r.add(P(gx(n.polys.map((S,v)=>uE(n,s,S,v))),t?t.border(n):i===8?B.stone:i%3===1?B.woodDark:B.wood));let[c,l]=n.cup,u=n.h(c+ds,l),h=new Xt(ds,ds,Ao,40,6,!0),d=[];for(let S=0;S<h.attributes.position.count;S++){let v=.1+.62*(h.attributes.position.getY(S)/Ao+.5)**1.6;d.push(v,v,v)}h.setAttribute("color",new qe(d,3));let p=P(h,Pe({color:14210248,vertexColors:!0,side:mn,roughness:.6,envMapIntensity:.5}),c,u-Ao/2-.004,l,!1);r.add(p),r.add(P(new fi(ds,32).rotateX(-hn/2),Pe({color:1710359}),c,u-Ao,l,!1)),r.add(P(new en(ds+.001,.004,8,48).rotateX(hn/2),B.paint,c,u-.001,l,!1));for(let S of r.children.slice(-3))S.userData.hel=!0;let m=new it;m.add(P(new Xt(.007,.007,1.05,10),B.paint,0,.42,0));let x=new qt(.3,.19,12,3);x.translate(.155,0,0);let f=P(x,Pe({side:yt,roughness:.9,map:$t(192,128,(S,v,E)=>{S.fillStyle="#d8352a",S.fillRect(0,0,v,E),S.fillStyle="#fff",S.font="700 96px Familjen, sans-serif",S.textAlign="center",S.fillText(i%9+1,v/2,98)})}),0,.84,0);f.material.onBeforeCompile=S=>S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",dt.map_fragment.replace("vMapUv","vec2(gl_FrontFacing?vMapUv.x:1.-vMapUv.x,vMapUv.y)")),Sc.push(f),m.add(f),m.position.set(c,u,l),m.traverse(S=>S.userData.hel=!0),r.add(m),r.add(P(new at(.42,.012,.3),Pe({color:2302751,roughness:.95}),0,n.h(0,0)+.002,0,!1));let g=.6;for(;s.on(g,-.35);)g+=.1;let _=xE(n,(n.up||0)+(i>8?n.h(0,0):0));if(_.position.set(i===5?-1.25:zr(1.15,g+.4),Kt+(i>8?n.h(0,0):0),i===5?-.2:-.35),_.rotation.y=hn+(i===5?-.5:.5)*1,r.add(_),n.mill&&o.push(hE(n,r)),i===8&&dE(n,r),i===4){mE(r);for(let S of n.blocks)r.add(P(Vt(vc(S.p,S.top),.5),B.woodDark));r.add(P(new at(.24,.1,.03),B.woodDark,-.2,.05,3.335))}if(i===5){let S=P(new at(.03,.5,1.1),B.wood,.7,.06,2.45);r.add(S);let[v,E,M,y]=n.water,b=He("vatten",!1,1.6,.9);b.wrapS=b.wrapT=Cn;let C=new Yt({color:867132,roughness:.06,metalness:0,normalMap:b,normalScale:new ge(.32,.32),envMapIntensity:1.3,clearcoat:1,clearcoatRoughness:.03});r.add(P(new qt(M-v+.5,y-E).rotateX(-hn/2),C,(v+M)/2+.25,-.11,(E+y)/2,!1)),o.push(z=>b.offset.set(z*.025,Lo(z*.3)*.05));let w=Sn(5),D=(z,F,k)=>{let G=e[w()<.5?0:1].clone();G.position.set(z,Kt+.02,F),G.scale.setScalar(k),G.rotation.set(w()*3,w()*6,w()*3),r.add(G)};for(let z=E-.15;z<y+.3;z+=.2)D(v-.02+w()*.08,z,.05+w()*.035);for(let z=v;z<-1.05;z+=.17)D(z,y+.1,.05+w()*.03);for(let z=v;z<-.85;z+=.17)D(z,E-.06,.05+w()*.03);for(let z=E+.1;z<y;z+=.2)D(1.98+w()*.05,z,.045+w()*.03)}if(t)i1(n,s,r,o,t,e);else for(let S of n.posts||[]){let v=e[0].clone();v.scale.setScalar(S[2]*.92),v.position.set(S[0],.03,S[1]),r.add(v)}if(!t)for(let S of n.movers||[]){let v=new it;if(S.spin)v.add(P(new at(S.hx*2,.075,S.hz*2),Pe({roughness:.4,map:$t(512,64,(E,M,y)=>{for(let b=0;b<10;b++)E.fillStyle=b%2?"#f4efe4":"#c2281f",E.beginPath(),E.moveTo(b*56-30,0),E.lineTo(b*56+26,0),E.lineTo(b*56+56,y),E.lineTo(b*56,y),E.fill()})}),0,.045,0)),v.add(P(new Xt(.045,.05,.12,24),B.steel,0,.055,0));else{let E=new Xt(S.hz,S.hz,S.hx*2,28,1,!0).rotateZ(hn/2),M=E.attributes.uv;for(let b=0;b<M.count;b++)M.setXY(b,M.getX(b)*1.5,M.getY(b)*1.6);v.add(P(E,Pe({map:He("bjork"),normalMap:He("bjork_n",!1),roughness:.85}),0,S.hz,0));let y=Pe({map:$t(128,128,(b,C)=>{b.fillStyle="#c99c66",b.fillRect(0,0,C,C);for(let w=60;w>2;w-=4)b.strokeStyle=w%8?"#a87a48":"#8f6236",b.lineWidth=1.6,b.beginPath(),b.ellipse(64,63,w,w*.96,0,0,7),b.stroke()})});for(let b of[-1,1])v.add(P(new fi(S.hz,28).rotateY(b*hn/2),y,b*S.hx,S.hz,0))}r.add(v),o.push(E=>{let M=dr(S,E);v.position.set(M.x,0,M.z),v.rotation.y=M.a}),S.spin||r.add(P(new at(1.6,.004,.05),B.dark,0,.002,S.z,!1))}if(i===3){let S=Sn(9);for(let v=0;v<9;v++){let E=S()*6.28,M=e[v%2].clone();M.scale.setScalar(.07+S()*.06),M.position.set(Lo(E)*1.98,Kt+.03,5+yc(E)*1.98),!(M.position.z<3.5)&&(M.rotation.y=S()*6,r.add(M))}}return{G:r,H:n,T:s,flag:m,tick:S=>{for(let v of o)v(S)}}}var{PI:Rt,sin:Dt,cos:mi,hypot:Oi,min:nm,max:pr,abs:kr,floor:im,sqrt:gR,pow:fs,atan2:r1}=Math,No=(i,e,t)=>new N(i,e,t),Jt=(i,e,t)=>new Be(i,e,t),rd=84,a1=(i,e=0,t=1)=>nm(t,pr(e,i)),oi=(i,e,t)=>{let n=a1((t-i)/(e-i));return n*n*(3-2*n)},od=(i,e)=>{let t=Dt(i*127.1+e*311.7)*43758.5453;return t-im(t)},l1=(i,e)=>{let t=im(i),n=im(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return(od(t,n)*(1-o)+od(t+1,n)*o)*(1-a)+(od(t,n+1)*(1-o)+od(t+1,n+1)*o)*a},Fi=(i,e,t=5)=>{let n=.5,s=0;for(let r=0;r<t;r++)s+=n*l1(i,e),i=i*2.03+17,e=e*2.03+9,n*=.5;return s},o1=(i,e,t=6)=>{let n=.5,s=0,r=1;for(let o=0;o<t;o++){let a=1-kr(l1(i,e)*2-1);a*=a*r,r=a1(a*1.6),s+=n*a,i=i*2.1+13,e=e*2.1+5,n*=.5}return s},ai=(i,e,t,n=20)=>new Xt(i,e,t,n),bi=(i,e,t)=>new at(i,e,t),_E={1:"float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.58,.78,.93),vec3(.05,.22,.60),pow(y,.48)); c=mix(c,vec3(1.,.96,.88),pow(1.-y,9.)*.35); c+=vec3(1.,.93,.78)*(pow(mu,8.)*.12+pow(mu,120.)*.5); if(n.y>.01){vec2 p=n.xz/(n.y+.10)*.9; float a=fb(p*vec2(.8,1.5)+fb(p*2.)*.6),k=smoothstep(.56,.86,a)*smoothstep(.01,.16,n.y),b=fb((p+sun.xz*.1)*vec2(.8,1.5)+fb(p*2.)*.6); c=mix(c,mix(vec3(1.12,1.1,1.06),vec3(.70,.78,.88),clamp((b-.55)*2.4,0.,1.)),k*.9);} c+=vec3(1.,.95,.85)*smoothstep(.99945,.9998,mu)*30.; g=vec3(.10,.24,.30);",2:`float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.13,.24,.42),vec3(.008,.022,.075),pow(y,.45)); c+=vec3(.55,.33,.30)*pow(1.-y,10.)*.30*(.5+.5*n.z); vec3 q=n*170.; vec3 iq=floor(q); float h=hs(iq.xy+iq.z*17.3); float st=smoothstep(.35,.0,length(fract(q)-.5))*step(.9925,h); c+=st*vec3(.8,.9,1.2)*(h-.99)*130.*smoothstep(.02,.25,n.y);
      if(n.y>.03){ vec3 au=vec3(0.); for(int i=0;i<26;i++){ float H=1.+float(i)*.055; vec2 p=n.xz/n.y*H*.55+vec2(3.,1.); float w=ns(p*.55)*3.+ns(p*1.4)*.8; float l=abs(sin(p.y*1.25+w*1.7+p.x*.35)); float r=pow(1.-l,9.)*(.45+.55*ns(vec2(p.x*7.+w*3.,p.y*2.))); float t=float(i)/26.; au+=r*mix(vec3(.05,1.,.42),vec3(.42,.12,.85),smoothstep(.15,.95,t))*exp(-t*2.3); } c+=au*.17*smoothstep(.03,.22,n.y)*smoothstep(1.,.75,n.y); }
      c+=vec3(.55,.68,1.)*(pow(mu,24.)*.10+pow(mu,300.)*.35); float md=length(n-sun); if(md<.034){ float z=fb(n.xy*70.); c=vec3(1.7,1.75,1.8)*(.62+.6*z); } g=vec3(.17,.24,.36);`,3:"float y=max(n.y,0.),mu=max(dot(n,sun),0.); c=mix(vec3(.98,.60,.36),vec3(.20,.36,.66),pow(y,.42)); c=mix(c,vec3(1.,.50,.22),pow(1.-y,7.)*(.25+.5*pow(mu,2.))); c+=vec3(1.,.68,.34)*(pow(mu,7.)*.28+pow(mu,90.)*.7); if(n.y>.02){vec2 p=n.xz/(n.y+.12)*vec2(.5,1.9); float a=fb(p+fb(p*1.7)*.7),k=smoothstep(.50,.84,a)*smoothstep(.02,.22,n.y); c=mix(c,mix(vec3(1.05,.72,.55),vec3(.62,.42,.48),clamp((a-.6)*2.5,0.,1.)),k*.62);} c+=vec3(1.,.8,.5)*smoothstep(.9992,.9997,mu)*25.; g=vec3(.36,.20,.11);",4:`float mu=max(dot(n,sun),0.); vec3 q=n*190.; vec3 iq=floor(q); float h=hs(iq.xy+iq.z*17.3); float st=smoothstep(.42,.0,length(fract(q)-.5))*step(.9905,h); c=st*mix(vec3(1.,.8,.6),vec3(.7,.85,1.3),fract(h*937.))*(h-.985)*110.; vec3 a=normalize(vec3(.3,.55,-.8)); float b=exp(-pow(dot(n,a)*3.2,2.)); float f=fb(n.xy*6.+n.z*4.); c+=b*vec3(.10,.095,.13)*pow(f,2.)*1.6; c-=b*.03*smoothstep(.45,.7,fb(n.zy*9.)); c=max(c,vec3(0.)); c+=vec3(1.,.97,.9)*(pow(mu,700.)*.6+smoothstep(.99965,.9998,mu)*40.);
      vec3 E=normalize(vec3(-.42,.36,.83)); float R=.155; vec3 dv=n-E*dot(n,E); float d=length(dv); if(dot(n,E)>0.&&d<R*1.13){ if(d<R){ vec3 up=normalize(cross(E,vec3(.25,1.,.1))),ri=cross(up,E); vec2 e=vec2(dot(dv,up),dot(dv,ri))/R; float zz=sqrt(max(0.,1.-dot(e,e))); vec3 N=normalize(up*e.x+ri*e.y-E*zz); vec3 s=vec3(e.x,e.y,zz)*1.; float L=fb(s.xy*2.6+s.z*1.3+4.); vec3 lc=mix(vec3(.10,.26,.09),vec3(.46,.36,.20),smoothstep(.5,.72,fb(s.yx*5.+2.))); vec3 ec=mix(vec3(.012,.075,.24),lc,smoothstep(.505,.53,L)); ec=mix(ec,vec3(.85),smoothstep(.80,.90,abs(e.x+.1))); float cl=smoothstep(.50,.74,fb(s.xy*vec2(3.,5.)+fb(s.yx*6.)*1.2)); ec=mix(ec,vec3(1.),cl*.9); float li=smoothstep(-.12,.35,dot(N,normalize(sun+vec3(-.3,.2,.25)))); c=ec*li*1.5+vec3(.18,.42,1.)*pow(1.-zz,2.6)*li*1.3; } else c+=vec3(.16,.42,1.1)*pow(1.-(d-R)/(R*.13),3.)*.55; } g=vec3(.12,.12,.125);`};function vE(i,e,t,n){let s=u=>new zt(new It(100,48,32),new Qn({side:mn,depthWrite:!1,uniforms:{sun:{value:sn.clone()}},vertexShader:"varying vec3 d; void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d; uniform vec3 sun; ${fr} void main(){ vec3 n=normalize(d),c=vec3(0.),g=vec3(0.); ${_E[i]} ${u?"c=min(c,vec3(6.)); if(n.y<0.) c=mix(c,g,smoothstep(0.,-.08,n.y));":"if(n.y<0.) c=mix(c,g,smoothstep(0.,-.05,n.y));"} gl_FragColor=vec4(c,1.); }`})),r=new Es;r.add(s(0));let o=new Mo(Pt?1024:2048,{type:Ni});new Cr(1,200,o).update(t,r);let c=new Es;c.add(s(1));let l=new Lr(t);e.environment=l.fromScene(c,0,.1,1e3).texture,e.environmentIntensity=n,e.background=o.texture,e.backgroundIntensity=1}var qa=(i,e=.25,t=.6,n=1,s=0)=>{let r=i.onBeforeCompile,o=i.customProgramCacheKey?.();return i.customProgramCacheKey=()=>"sno"+e+t+n+s+(r?r.toString().length+o:""),i.onBeforeCompile=(a,c)=>{r?.call(i,a,c),s&&(a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
${fr}`)),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normal,viewMatrix); float sn=smoothstep(${e.toFixed(2)},${t.toFixed(2)},wn.y${s?"*.42+(fb(vMapUv*7.)-.42)*1.9":""})*${n.toFixed(2)}; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),sn);`)},i},yE=(i={})=>{let e=Pe({map:He("klippa"),normalMap:He("klippa_n",!1),roughness:.95,...i});return e.customProgramCacheKey=()=>"lager"+(i.k||""),e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ; varying vec3 vWN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec4 qq=vec4(position,1.); vec3 qn=normal;
#ifdef USE_INSTANCING
 qq=instanceMatrix*qq; qn=mat3(instanceMatrix)*qn;
#endif
 vQ=(modelMatrix*qq).xyz; vWN=normalize(mat3(modelMatrix)*qn);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; varying vec3 vWN; ${fr}`).replace("#include <map_fragment>","vec3 an=abs(vWN); vec2 su=vec2((an.x>an.z?vQ.z:vQ.x)*.055+fb(vQ.xz*.03)*.6,vQ.y*.085+fb(vQ.xz*.05)*.25); vec3 a=texture2D(map,su).rgb,b2=texture2D(map,su*.27+.4).rgb; vec3 g=a*(.45+1.1*b2.g*1.6); g=mix(g,vec3(.80,.47,.27)*(.75+.5*fb(vQ.xz*.7)),smoothstep(.55,.85,vWN.y)); diffuseColor.rgb*=g;").replace("#include <normal_fragment_maps>","vec3 mn=texture2D(normalMap,su).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(an.x>an.z?vec3(0.,mn.y,mn.x):vec3(mn.x,mn.y,0.),0.)).xyz*.55);")},e},SE={1:{sun:[-.5,.66,-.56],col:16773330,int:4.4,env:.85,exp:.92,fog:[12178402,.0042]},2:{sun:[-.52,.5,-.69],col:11848959,int:2.7,env:1.5,exp:1.18,fog:[2835302,.0075]},3:{sun:[-.78,.42,-.46],col:16761480,int:4.9,env:.82,exp:.92,fog:[14721658,.0048]},4:{sun:[-.66,.5,-.56],col:16775406,int:5.2,env:1.7,exp:1.02,fog:null}};function ME(i){let e=(s,r,o)=>{let a=Pe({map:He("matta",!0,1.6),normalMap:He("filt_n",!1,3.2),normalScale:new ge(1.1,1.1),vertexColors:!0,roughness:.96,...s});return a.userData={frag:r,key:o},a},t=()=>{let s=Mn({map:He("is",!0,.5),normalMap:He("is_n",!1,.5),normalScale:new ge(.5,.5),vertexColors:!0,roughness:.13,clearcoat:1,clearcoatRoughness:.06,color:Jt(.95,1,1.05)});return s.userData={frag:"diffuseColor.rgb*=1.;",key:"is"},s};if(i===1)return{felt:s=>s.name==="Skutan"||s.name==="Bryggan"?(()=>{let r=Pe({map:He("plank",!0,.9),normalMap:He("plank_n",!1,.9),vertexColors:!0,roughness:.8,color:Jt(1.35,1.3,1.22)});return r.userData={key:"dack"},r})():s.name==="Sn\xE4ckan"?e({color:Jt(1.9,1.5,1.12),roughness:.7}):s.name==="H\xE4llarna"?e({color:Jt(.42,1.1,.55)}):e({color:Jt(.12,.78,1.12)}),border:s=>s.name==="H\xE4llarna"?B.granit:s.name==="Skutan"?B.woodDark:B.vit,block:B.vit};if(i===2)return{felt:s=>s.zones?.some(r=>r.ice)?t():e({color:[Jt(.95,1.35,1.9),Jt(1.75,.3,.34),Jt(.35,.85,1.75)][s.i%3]}),border:s=>s.name==="Glaci\xE4rsprickan"?B.is:B.snowood,block:B.snowood};if(i===3)return{felt:s=>e({color:s.i%2?Jt(2.1,1.02,.42):Jt(1.15,1.32,.36)}),border:s=>[B.sandk,B.woodDark,B.lerv][s.i%3],block:B.sandk,palm:bE};let n=Jt(.2,1.3,2.2);return{felt:s=>{if(s.name==="Solpanelerna"){let r=Mn({map:$t(512,512,(o,a)=>{o.fillStyle="#0b1d4a",o.fillRect(0,0,a,a);for(let c=0;c<8;c++)for(let l=0;l<8;l++){let u=o.createLinearGradient(c*64,l*64,c*64+64,l*64+64);u.addColorStop(0,"#16327c"),u.addColorStop(1,"#0a1840"),o.fillStyle=u,o.fillRect(c*64+2,l*64+2,60,60)}o.strokeStyle="#8fa4c8",o.lineWidth=1;for(let c=0;c<32;c++)o.beginPath(),o.moveTo(0,c*16+8),o.lineTo(a,c*16+8),o.stroke();o.lineWidth=5,o.strokeStyle="#c4cad4",o.strokeRect(0,0,a,a)}),vertexColors:!0,roughness:.22,clearcoat:1,color:Jt(1.5,1.5,1.6)});return r.map.wrapS=r.map.wrapT=Cn,r.map.repeat.set(1/1.2,1/1.2),r.userData={key:"sol"},r}if(s.name==="Gravitationsbrunnen"){let r=Mn({color:724770,vertexColors:!0,roughness:.25,clearcoat:1});return r.map=He("matta",!0,1.6),r.userData={key:"brunn",frag:"{ vec2 q=vL-vec2(0.,3.9); float d=length(q),a=atan(q.y,q.x); float l=smoothstep(.06,.0,abs(fract(d*4.)-.5)*.5/ max(fwidth(d*4.),.001)*.06)+smoothstep(.05,.0,abs(fract(a*24./6.2831)-.5)*d*.26); diffuseColor.rgb+=clamp(l,0.,1.)*vec3(.05,.22,1.3)*(d<2.4?1.:0.); }"},r}if(s.name==="Kratrarna"){let r=Pe({map:He("mane",!0,.7),normalMap:He("mane_n",!1,.7),vertexColors:!0,roughness:1,color:Jt(1.7,1.65,1.6)});return r.userData={key:"krater"},r}return e({color:[Jt(.24,.3,.95),Jt(.75,.3,1.05),Jt(.2,.72,.78)][s.i%3]})},border:()=>B.manblock,block:B.manblock,edge:n}}function bE(i,e){let t=new it,n=Sn(e+9),s=.25+n()*.25,r=Array.from({length:7},(f,g)=>{let _=g/6;return No(s*_*_,i*_,0)}),o=B.palmst||=Pe({map:He("tall",!0,2,6),normalMap:He("tall_n",!1,2,6),roughness:.95,color:Jt(1.2,1.05,.8)}),a=new Jn(r),c=new Yi(a,40,.055,14),l=c.attributes.position;t.add(P(c,o));let u=B.palmbl||=Pe({vertexColors:!0,side:yt,roughness:.6}),h=[],d=[],p=15;for(let f=0;f<p;f++){let g=f/p*6.283*2.4+n(),_=.55-f/p*1,S=.75+n()*.25,v=mi(g),E=Dt(g),M=-E,y=v;for(let b=0;b<20;b++){let C=(b+1)/21,w=S*C*(1-.15*C),D=_*C*S-.75*C*C*S,z=.24*Dt(Rt*fs(C,.7))+.02,F=C+.035,k=_*F*S-.75*F*F*S;for(let G of[-1,1]){let K=v*w,q=E*w,ie=S*F*(1-.15*F),ne=v*(w+z*.7)+M*z*G,$=E*(w+z*.7)+y*z*G;h.push(K,D,q,v*ie,k,E*ie,ne,D-z*.45,$);let xe=.55+n()*.35;for(let Me of[.6,.6,1])d.push(.22*xe*Me*1.3,.42*xe*Me,.1*xe*Me)}}}let m=new ut;m.setAttribute("position",new qe(h,3)),m.setAttribute("color",new qe(d,3)),m.computeVertexNormals();let x=P(m,u);x.position.copy(r[6]),t.add(x);for(let f=0;f<5;f++)t.add(P(new It(.035,12,10),B.woodDark,r[6].x+mi(f*1.3)*.06,i-.05,Dt(f*1.3)*.06));return t.rotation.y=n()*6,t}async function c1(i,e,t,n){let s=SE[i],r=i*9,o=Sn(i*101),a=new Nt;sn.set(...s.sun).normalize(),delete B.palmst,delete B.palmbl,B.vit=Pe({map:He("panel"),normalMap:He("panel_n",!1),color:15328988,roughness:.75}),B.snowood=qa(Pe({map:He("tra"),normalMap:He("tra_n",!1),color:Jt(1.25,1.55,1.75),roughness:.75}),.5,.85,.9),B.sandk=B.sand.clone(),B.lerv=Pe({map:He("klippa",!0,.7),normalMap:He("klippa_n",!1,.7),roughness:.9,color:Jt(1.15,1.1,1.05)}),B.manblock=Pe({map:He("plat",!0,1.4),normalMap:He("plat_n",!1,1.4),metalness:.35,roughness:.5,color:Jt(1.5,1.52,1.56)}),vE(i,t,n,s.env),t.fog=s.fog?new so(...s.fog):null;let c=om(e,s.col,s.int),{pool:l,fill:u}=rm(e);i===4&&e.add(new ql(7311312,3815477,.55));let[h,d]=await Promise.all(["rock1","rock2"].map(qh)),p=[Mc(h),Mc(d)],m=i===1?B.granit:i===2?qa(B.granit.clone(),.3,.65):i===3?B.sten3:B.sten4;for(let R of p)R.material=m;i===2&&(B.sten1=m);let x=ME(i),f=kt.slice(r,r+9).map(R=>{let O=sd(R.i,p,x),[V,H,Y]=Ei[R.i],te=-Kt+(R.up||0);if(O.G.position.set(V,te,H),O.G.rotation.y=Y,e.add(O.G),O.G.userData.S){let le=O.G.userData.S;le.position.copy(O.G.position),le.rotation.y=Y,e.add(le)}if(x.edge){let le=EE(R,ii(R.i));O.G.add(P(le,new kn({side:yt}),0,0,0,!1)),O.G.children.at(-1).material.color=x.edge}return O}),g=[],_=(R,O,V)=>{let H=bn(r+R,O,0,V);return[H.x,H.z]};for(let R=0;R<8;R++){let O=ii(r+R).box,V=kt[r+R].cup,H=V[0]>=(O[0]+O[2])/2?O[2]+.8:O[0]-.8;g.push([_(R,H,nm(V[1],O[3])),_(R,H*.8,O[3]+1.4),_(R+1,0,-2.4),_(R+1,0,-1.1)])}let S=[-20.5,-21];g.push([[S[0]+2.4,S[1]],[S[0]+5,S[1]+1],_(0,0,-2.2),_(0,0,-1.1)]);let v=(R,O)=>{let V=1-O;return[0,1].map(H=>V*V*V*R[0][H]+3*V*V*O*R[1][H]+3*V*O*O*R[2][H]+O*O*O*R[3][H])},E=(R,O,V)=>{for(let H of g)for(let Y=0;Y<=1;Y+=.05){let te=v(H,Y);if(Oi(te[0]-R,te[1]-O)<V)return!0}return!1},M=(R,O,V)=>!ks(R,O,V,i)&&!E(R,O,1.15)&&Oi(R-S[0],O-S[1])>4.4,y=Pt?1024:2048,b=document.createElement("canvas");b.width=b.height=y;let C=b.getContext("2d");C.fillStyle="#000",C.fillRect(0,0,y,y);let w=R=>(R/rd+.5)*y;C.globalCompositeOperation="lighter",C.lineCap=C.lineJoin="round",C.filter=`blur(${y/400}px)`,C.strokeStyle="#f00",C.lineWidth=1.15/rd*y;for(let R of g)C.beginPath(),C.moveTo(w(R[0][0]),w(R[0][1])),C.bezierCurveTo(w(R[1][0]),w(R[1][1]),w(R[2][0]),w(R[2][1]),w(R[3][0]),w(R[3][1])),C.stroke();for(let R=0;R<9;R++){let O=kt[r+R];for(let V of O.polys)C.strokeStyle="#00b000",C.lineWidth=.36/rd*y,C.beginPath(),V.forEach((H,Y)=>{let te=_(R,...H);Y?C.lineTo(w(te[0]),w(te[1])):C.moveTo(w(te[0]),w(te[1]))}),C.closePath(),C.stroke()}C.filter="none";let D=new ir(b);D.flipY=!1,D.anisotropy=8;let z=(R,O)=>{let V=r1(O,R),H=27.5+3.2*Dt(V*3+1)+2.2*Dt(V*5)+1.2*Dt(V*9+2);return fs(fs(kr(R)/1,4)+fs(kr(O)/1.12,4),.25)-H},F=[];if(i===4)for(let R=0;R<90;R++){let O=o()*6.28,V=27+o()**.8*75,H=.8+o()**3*9;F.push([mi(O)*(V+H),Dt(O)*(V+H),H])}let k={1:(R,O)=>{let V=z(R,O);return V<0?.25*Fi(R*.2,O*.2,3)*oi(0,-5,V)*oi(26,30,Oi(R,O)):-.02-1.7*oi(0,9,V)},2:(R,O)=>{let V=Oi(R,O);return oi(25,42,V)*(1.8*Fi(R*.06,O*.06,4)+pr(0,V-40)*.06)},3:(R,O)=>{let V=Oi(R,O);return oi(25,45,V)*(1.9*kr(Dt(R*.05+Fi(R*.04,O*.04,3)*5))*.9+pr(0,V-50)*.02)},4:(R,O)=>{let V=Oi(R,O),H=oi(25,45,V)*(3*Fi(R*.045,O*.045,5)-1);for(let[Y,te,le]of F){let de=Oi(R-Y,O-te)/le;de<1.9&&(H+=le*(de<1?.22*(de*de-1)+.07:.07*(1-oi(1,1.9,de))))}return H*oi(23,28,V)}}[i],G=Pt?150:230,K=new qt(210,210,G,G).rotateX(-Rt/2),q=K.attributes.position;for(let R=0;R<q.count;R++)q.setY(R,k(q.getX(R),q.getZ(R)));K.computeVertexNormals();let ie={1:["sand","sand_n",.42,"float sh=pow(pow(abs(vW.x),4.)+pow(abs(vW.y)/1.12,4.),.25); float gr=smoothstep(.40,.56,n1*.8+n2*.25)*smoothstep(27.,21.,sh); vec3 g=T(map,.42)*vec3(1.1,1.12,1.15)*(.85+.3*n2); vec3 gs=T(t2,.62)*mix(vec3(2.1,2.5,1.2),vec3(3.1,2.8,1.6),n2); g=mix(g,gs,gr); g=mix(g,T(t3,.3)*1.05,smoothstep(.62,.68,n3+gr*.0)*.95); g*=mix(1.,.55,smoothstep(27.,30.,sh)); g=mix(g,T(map,.7)*.95*(.9+.2*n2),pth*.8);","gras","granit"],2:["sno","sno_n",.3,"vec3 g=mix(T(map,.3),T(map,.09),.4)*(.92+.14*n2); g=mix(g,vec3(.62,.72,.86)*(.75+.5*fb(vW*7.)),pth*.55);","gras","granit"],3:["sand","sand_n",.3,"vec3 g=T(map,.3)*vec3(1.12,.84,.62)*(.8+.4*n2); vec3 rk=T(t3,.22)*(.8+.5*n2); g=mix(g,rk,smoothstep(.52,.66,n1*.75+n3*.3)*.75); g=mix(g,vec3(.50,.33,.22)*(.6+.8*fb(vW*9.)),pth*.55);","jord","klippa"],4:["mane","mane_n",.3,"vec3 g=mix(T(map,.3),T(map,.07),.45)*(.85+.35*n2)*1.05; g=mix(g,g*.62+vec3(.03),pth*(.55+.45*step(.5,fract(vW.x*3.+vW.y*3.)))*.8);","gras","granit"]}[i],ne=Pe({map:He(ie[0]),normalMap:He(ie[1],!1),normalScale:new ge(...i===2?[.8,.8]:i===4?[1.3,1.3]:[1,1]),roughness:i===2?.8:1});ne.customProgramCacheKey=()=>"mark"+i,ne.onBeforeCompile=R=>{R.uniforms.mk={value:D},R.uniforms.t2={value:He(ie[4])},R.uniforms.t3={value:He(ie[5])},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vW=position.xz; vMapUv=position.xz*${ie[2]}; vNormalMapUv=position.xz*${ie[2]};`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform sampler2D mk,t2,t3; ${fr}
#define T(t,s) texture2D(t,vW*(s)).rgb`).replace("#include <map_fragment>",`vec2 mu=vW/${rd}.+.5; vec4 mm=(mu.x<0.||mu.y<0.||mu.x>1.||mu.y>1.)?vec4(0.):texture2D(mk,mu); float n1=fb(vW*.13+5.),n2=fb(vW*1.7),n3=fb(vW*.33+21.),pth=smoothstep(.35,.65,mm.r+(n2-.5)*.5); ${ie[3]} g*=1.-.5*mm.g; diffuseColor.rgb*=g;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>${i===2?`
 float gl=step(.985,hs(floor(vW*230.)))*step(.5,fract(dot(normalize(vViewPosition),vec3(37.,17.,29.))*3.)); diffuseColor.rgb+=gl*.9;`:""}`)},e.add(P(K,ne,0,0,0,!1));let $=(R,O,V,H,Y=Pt?200:320,te=Pt?30:46)=>{let le=[],de=[];for(let ce=0;ce<=te;ce++)for(let ue=0;ue<=Y;ue++){let me=ue/Y*2*Rt,Z=R+(O-R)*(ce/te),ve=mi(me)*Z,ae=Dt(me)*Z;if(le.push(ve,V(ve,ae,Z,me,ce/te),ae),ue&&ce){let Ee=ce*(Y+1)+ue;de.push(Ee-1,Ee-Y-2,Ee,Ee,Ee-Y-2,Ee-Y-1)}}let fe=new ut;if(fe.setAttribute("position",new qe(le,3)),fe.setAttribute("uv",new qe(le.filter((ce,ue)=>ue%3!==1).map(ce=>ce*.05),2)),fe.setIndex(de),fe.computeVertexNormals(),fe.attributes.normal.getY(Y*3)<0){for(let ce=0;ce<de.length;ce+=3)[de[ce],de[ce+1]]=[de[ce+1],de[ce]];fe.setIndex(de),fe.computeVertexNormals()}let L=P(fe,H,0,0,0,!1);return e.add(L),L},xe=(R,O,V,H,Y)=>{let te=[];for(let le=0;le<R*60&&te.length<R;le++){let de=(o()-.5)*2*O,fe=(o()-.5)*2*O;!M(de,fe,V)||i===1&&z(de,fe)>-1||te.some(L=>Oi(L.x-de,L.z-fe)<H)||Y&&!Y(de,fe)||te.push({x:de,z:fe,y:k(de,fe),a:o()*6.28,s:.8+o()*.45})}return te},Me=(R,O,V=-.05)=>R.map(H=>(a.position.set(H.x,(H.y||0)+V,H.z),a.rotation.set(H.rx||0,H.a,H.rz||0),a.scale.setScalar(O*H.s),a.updateMatrix(),{...H,m:a.matrix.clone()})),et=R=>R.map(O=>{let V=.85+O.a%1*.28;return{...O,c:Jt(V*1.02,V,V*.92)}}),ee=(R,O,V,H)=>{let Y=Pt?13:19,te=Me(O,H),le=et(te);if(te.length&&(l(R.near.branches,R.bm,te,0,Y,!0),l(R.near.leaves,R.lm,le,0,Y,!0),l(R.far.branches,R.bm,te,Y,999,!1),l(R.far.leaves,R.lm,le,Y,999,!1)),V.length){let de=Me(V,H);l(R.far.branches,R.bm,de,0,999,!1),l(R.far.leaves,R.lm,et(de),0,999,!1)}},Re=(R,O,V,H,Y,te)=>{let le=xe(R,O,V,.6).map(de=>({...de,s:H+o()**2*(Y-H),rx:o()*.6,rz:o()*.6}));for(let de=0;de<2;de++){let fe=Me(le.filter((L,ce)=>ce%2===de),1,.03);fe.length&&l(p[de].geometry,m,fe,0,999,!0,1)}},Ne=(R,O,V,H,Y)=>{let te=[];for(let le=0;le<R*30&&te.length<R;le++){let de=o()*6.28,fe=O+o()**1.3*(V-O),L=mi(de)*fe,ce=Dt(de)*fe;if(te.some(me=>Oi(me.x-L,me.z-ce)<H))continue;let ue=Y(L,ce);ue!=null&&te.push({x:L,z:ce,y:ue,a:o()*6.28,s:.85+o()*.7})}return te},Ye=()=>{},we=null,Ge=[];if(i===1){let R=P(new fi(900,96).rotateX(-Rt/2),nd(420,738136),0,-.32,0,!1);e.add(R);let O=(ue,me,Z)=>{let ve=-3;for(let[ae,Ee,I,T]of V){let X=Oi(ue-mi(ae)*Ee,me-Dt(ae)*Ee)/I;X<1.4&&(ve=pr(ve,T*(1-X**1.7)+(Fi(ue*.09,me*.09,4)-.45)*T*.9-.2))}return ve},V=Array.from({length:15},(ue,me)=>{let Z=me/15*6.283+o()*.3,ve=85+o()*95;return[Z,ve,13+o()*24,2.4+o()*5]}),H=Pe({map:He("granit",!0,4),normalMap:He("granit_n",!1,4),roughness:.95,color:Jt(1.05,.98,.95)});H.onBeforeCompile=ue=>{ue.fragmentShader=ue.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.17,.06),smoothstep(.93,.985,wn.y)*.85);`)},H.customProgramCacheKey=()=>"oar",$(62,215,O,H,Pt?260:460,Pt?40:70);let Y=zs("pine",13977,"tall","blad_gran",13031080,{leaves:{count:22,size:2.1}}),te=zs("aspen",18020,"bjork","blad_asp",14871232,{leaves:{count:14,size:3},children:{0:14,1:4},start:{1:.34}});ee(Y,xe(13,26,2.2,5),Ne(Pt?90:170,66,205,3.4,(ue,me)=>{let Z=O(ue,me);return Z>.9?Z:null}),.15),ee(te,xe(9,25,2.2,5),[],.125);let le=zs("bush",45590,"ek","blad_ask",10465916),de=xe(26,26,1.6,2.2).map(ue=>({...ue,s:.8+o()*.6}));ee({near:le.far,far:le.far,bm:le.bm,lm:le.lm},de,[],.055),Re(46,27,.8,.12,.75);{let ue=[];for(let me=0;me<90;me++){let Z=o()*6.28,ve=18;for(;z(mi(Z)*ve,Dt(Z)*ve)<.6+o()*2.2;)ve+=.4;let ae=mi(Z)*ve,Ee=Dt(Z)*ve;ue.push({x:ae,z:Ee,y:k(ae,Ee),a:o()*6,s:.5+o()**2*1.7,rx:o(),rz:o()})}for(let me=0;me<2;me++)l(p[me].geometry,m,Me(ue.filter((Z,ve)=>ve%2===me),1,.1),0,999,!1,1)}let fe=Ya(e,"Klubbor och krabbor");fe.position.set(S[0],0,S[1]),fe.rotation.y=Rt/2-.3,[[30,6,-Rt/2+.1],[30.5,11.5,-Rt/2-.1],[-30,15,Rt/2]].forEach(([ue,me,Z],ve)=>{let ae=new it;Ya(ae,["Sj\xF6bod 1","Sj\xF6bod 2","R\xF6keriet"][ve],[B.red,B.vit,B.red][ve]).scale.setScalar(.82),ae.position.set(ue,.35,me),ae.rotation.y=Z,e.add(ae),ae.add(P(Vt(bi(5.4,.12,6),1.2),B.plank,0,.02,-.9));for(let I of[-2.4,2.4])for(let T of[-3.6,-1,1.7])ae.add(P(ai(.1,.1,1.8,12),B.woodDark,I,-.8,T))});let L=(ue,me,Z,ve)=>{let ae=new it,Ee=new ut,I=[],T=[],X=22,he=9;for(let Q=0;Q<=X;Q++)for(let se=0;se<=he;se++){let Te=Q/X*2-1,We=1.05*fs(pr(0,1-fs(kr(Te),2.6)),.75)*(Te<0?1:.92),U=se/he*Rt,re=-.55*fs(Dt(U),.7)*(1-.4*Te*Te)+.25*Te*Te;if(I.push(mi(U)*We,re+.45,Te*3.3),Q&&se){let ye=Q*(he+1)+se;T.push(ye-1,ye-he-2,ye,ye,ye-he-2,ye-he-1)}}Ee.setAttribute("position",new qe(I,3)),Ee.setIndex(T),Ee.computeVertexNormals();let pe=Mn({color:[15921902,1916774,9054748][ve%3],roughness:.25,clearcoat:1,side:yt});ae.add(P(Ee,pe));let Ae=new yn;for(let Q=0;Q<=30;Q++){let se=Q/30*2-1,Te=1*fs(pr(0,1-fs(kr(se),2.6)),.75);Q?Ae.lineTo(Te,se*3.2):Ae.moveTo(Te,se*3.2)}for(let Q=30;Q>=0;Q--){let se=Q/30*2-1;Ae.lineTo(-fs(pr(0,1-fs(kr(se),2.6)),.75),se*3.2)}ae.add(P(new Gl(Ae).rotateX(Rt/2),Pe({map:He("plank"),side:yt}),0,.47,0),P(bi(1,.4,1.7),B.paint,0,.66,.3),P(ai(.045,.06,8,12),B.steel,0,4.4,.7));let Ie=(Q,se)=>{let Te=new ut,We=[],U=[],re=12;for(let ye=0;ye<=re;ye++)for(let Ce=0;Ce<=re;Ce++){let De=ye/re,Oe=Ce/re*(1-De),rt=[0,1,2].map(be=>Q[0][be]*(1-De-Oe)+Q[1][be]*Oe+Q[2][be]*De);if(We.push(rt[0]+se*Dt(Rt*Oe)*(1-De)*Dt(Rt*nm(1,De+.3)),rt[1],rt[2]),ye&&Ce){let be=ye*(re+1)+Ce;U.push(be-1,be-re-2,be,be,be-re-2,be-re-1)}}return Te.setAttribute("position",new qe(We,3)),Te.setIndex(U),Te.computeVertexNormals(),P(Te,B.sail)};return ae.add(Ie([[0,1.2,.62],[0,1.2,-2.7],[0,8.1,.66]],.5),Ie([[0,.8,3.2],[0,1,.85],[0,7,.8]],.4)),ae.position.set(ue,-.42,me),ae.rotation.y=Z,e.add(ae),ae},ce=[[48,-14,.6],[44,26,2.2],[-46,-4,-.4],[-40,34,1.4],[6,52,1.9],[-12,-50,.2],[62,8,2.8]].map(([ue,me,Z],ve)=>L(ue,me,Z,ve));Ye=ue=>ce.forEach((me,Z)=>{me.rotation.z=.05*Dt(ue*.8+Z),me.rotation.x=.025*Dt(ue*.6+Z*2),me.position.y=-.42+.05*Dt(ue*.9+Z*1.7)}),we={n:Pt?5e3:15e3,h:1.7,col:Jt(.62,.6,.3),rule:(ue,me)=>Fi(ue*.13+5,me*.13+5)*.8+Fi(ue*1.7,me*1.7)*.25>.47}}if(i===2){let R=Pe({map:He("granit",!0,3),normalMap:He("granit_n",!1,3),roughness:.95,color:Jt(.42,.47,.58)});R.onBeforeCompile=ve=>{ve.fragmentShader=ve.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.92,1.),smoothstep(.42,.66,wn.y));`)},R.customProgramCacheKey=()=>"fjall",$(66,270,(ve,ae,Ee)=>oi(75,150,Ee)*(o1(ve*.0135+3,ae*.0135)*92+o1(ve*.045,ae*.045,4)*9)*(1-.55*oi(215,270,Ee))+(Ee-60)*.05+1,R,Pt?260:460,Pt?46:84);let V=zs("pine",13977,"tall","blad_gran",10466980,{leaves:{count:24,size:2.2}});qa(V.lm,-.02,.42,.88,1),qa(V.bm,.5,.8),ee(V,xe(Pt?24:32,27.5,3,3.4),Ne(Pt?150:300,31,92,2.6,(ve,ae)=>k(ve,ae)+(Oi(ve,ae)>66?.8:0)),.165),Re(26,28,.8,.12,.8);let H=qa(B.roof.clone(),.2,.4),Y=Pe({map:He("tra"),normalMap:He("tra_n",!1),color:Jt(1,1.1,1.05),roughness:.8}),te=ri(16757850,2.2);[[S[0],S[1],Rt/2-.3,"V\xE4rmestugan"],[25,24,Rt+.6,"Skidf\xF6rr\xE5det"]].forEach(([ve,ae,Ee,I])=>{let T=Ya(e,I,Y,H);T.position.set(ve,k(ve,ae)-.1,ae),T.rotation.y=Ee;for(let X of[-1.45,1.45])T.add(P(bi(.74,.84,.01),te,X,1.6,1.786,!1)),T.add(P(bi(.05,.84,.02),B.paint,X,1.6,1.8),P(bi(.74,.05,.02),B.paint,X,1.72,1.8))});let le=ri(16755021,3.2),de=$t(128,128,(ve,ae)=>{let Ee=ve.createRadialGradient(64,64,0,64,64,64);Ee.addColorStop(0,"rgba(255,190,100,.75)"),Ee.addColorStop(.25,"rgba(255,150,60,.25)"),Ee.addColorStop(1,"rgba(255,120,30,0)"),ve.fillStyle=Ee,ve.fillRect(0,0,ae,ae)}),fe=new Tr({map:de,blending:_o,depthWrite:!1,transparent:!0});for(let ve=0;ve<9;ve++){let ae=ii(r+ve).box;for(let[Ee,I]of[[ae[0]-.45,-.2],[ae[2]+.45,(ae[1]+ae[3])/2+.4],[ae[0]-.45,ae[3]-.4]]){let T=bn(r+ve,Ee,Kt,I);T.y=0;let X=new it;X.add(P(ai(.028,.035,.85,12),B.gummi,0,.42,0),P(bi(.15,.02,.15),B.gummi,0,.86,0),P(bi(.1,.17,.1),le,0,.955,0,!1),P(new Ts(.125,.1,4).rotateY(Rt/4),qa(B.gummi.clone(),.2,.5),0,1.09,0));for(let[pe,Ae]of[[-1,-1],[1,-1],[-1,1],[1,1]])X.add(P(bi(.012,.18,.012),B.gummi,pe*.056,.955,Ae*.056));let he=new oo(fe);he.scale.setScalar(1.5),he.position.y=.96,X.add(he),X.position.copy(T),e.add(X),Ge.push([ve,T.x,1,T.z])}}let L=Pt?700:1800,ce=new Float32Array(L*3),ue=Array.from({length:L},()=>[o()*24-12,o()*9,o()*24-12,.5+o()]),me=new ut;me.setAttribute("position",new wt(ce,3));let Z=new cs(me,new qi({color:14674687,size:.035,transparent:!0,opacity:.85,map:$t(32,32,ve=>{let ae=ve.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"#fff"),ae.addColorStop(1,"rgba(255,255,255,0)"),ve.fillStyle=ae,ve.fillRect(0,0,32,32)}),depthWrite:!1}));Z.frustumCulled=!1,e.add(Z),Ye=(ve,ae)=>{let Ee=ae.position.x,I=ae.position.z,T=(X,he)=>(X%he+he)%he;for(let X=0;X<L;X++){let he=ue[X];ce[X*3]=Ee-12+T(he[0]+Dt(ve*.5+X)*.4+ve*.25-Ee,24),ce[X*3+1]=T(he[1]-ve*.55*he[3],9),ce[X*3+2]=I-12+T(he[2]+mi(ve*.4+X)*.4-I,24)}me.attributes.position.needsUpdate=!0}}if(i===3){let R=yE();$(58,260,(le,de,fe)=>{let L=Fi(le*.013+7,de*.013,5);return 24*(oi(.535,.565,L)*.5+oi(.585,.61,L)*.3+oi(.635,.655,L)*.3)*oi(84,112,fe)*(1+.25*Fi(le*.02,de*.02,3))+Fi(le*.1,de*.1,4)*2.2+1},R,Pt?300:560,Pt?60:110);let V=(le,de)=>{let fe=Sn(de),L=[],ce=26;for(let Z=0;Z<=ce;Z++){let ve=Z/ce,ae=.62+.16*Dt(ve*17+de)+.1*Dt(ve*41+de*2)-.28*ve+(ve>.78?.38*oi(.78,.86,ve):0);L.push([pr(.02,ae*le*.3*(ve>.97?.72:1)),ve*le])}L.push([0,le*1.005]);let ue=si(L,40),me=ue.attributes.position;for(let Z=0;Z<me.count;Z++){let ve=r1(me.getZ(Z),me.getX(Z)),ae=me.getY(Z),Ee=1+.16*Dt(ve*3+ae*1.1+de)+.09*Dt(ve*7+de-ae*2.3);me.setX(Z,me.getX(Z)*Ee+.12*ae*Dt(de)),me.setZ(Z,me.getZ(Z)*Ee)}return ue.computeVertexNormals(),P(ue,R)};[...xe(5,27,2.6,7),...Ne(16,32,56,8,(le,de)=>k(le,de))].forEach((le,de)=>{let fe=V(de<5?2.6+o()*1.6:5+o()*8,de*3+1);fe.position.set(le.x,le.y-.15,le.z),fe.rotation.y=le.a,e.add(fe)}),[...xe(24,27,1.5,2.6),...Ne(26,30,50,4,(le,de)=>k(le,de))].forEach((le,de)=>{let fe=Qp(1.3+o()*1.9,de*5+1,1+(o()*3|0));fe.position.set(le.x,le.y-.04,le.z),fe.rotation.y=le.a,fe.traverse(L=>{L.isMesh&&de>23&&(L.castShadow=!1)}),e.add(fe)});let H=zs("bush",45590,"ek","blad_ask",11573852),Y=xe(30,28,1.2,2).map(le=>({...le,s:.5+o()*.5}));ee({near:H.far,far:H.far,bm:H.bm,lm:H.lm},Y,[],.045),Re(60,28,.7,.08,.7);let te=Ya(e,"Guldgr\xE4varens klubbor",B.saloon,B.woodDark);te.position.set(S[0],0,S[1]),te.rotation.y=Rt/2-.3;for(let le=0;le<6;le++){let de=new it;de.add(P(si([[.2,0],[.24,.15],[.255,.3],[.24,.45],[.2,.6],[0,.6]],28),B.wood));for(let L of[.12,.48])de.add(P(new en(.238,.011,8,36).rotateX(Rt/2),B.gummi,0,L,0));let fe=[S[0]+2.6+le%3*.55,S[1]+3.1+(le>2?.55:0)];de.position.set(fe[0],0,fe[1]),e.add(de)}for(let[le,de,fe]of[[-19,6,.4],[20,-7,1.9]]){let L=new it;L.add(P(new en(.55,.045,10,48),B.woodDark));for(let ce=0;ce<6;ce++){let ue=P(ai(.02,.02,1.05,8),B.wood);ue.rotation.z=ce*Rt/6,L.add(ue)}L.add(P(ai(.09,.09,.16,20).rotateX(Rt/2),B.woodDark)),L.position.set(le,.5,de),L.rotation.set(-.25,fe,0),M(le,de,.8)&&e.add(L)}we={n:Pt?1600:4200,h:1.5,col:Jt(.95,.72,.36),rule:(le,de)=>Fi(le*.8,de*.8)>.5&&o()<.6}}if(i===4){let R=Pe({map:He("mane",!0,2),normalMap:He("mane_n",!1,2),roughness:1,color:Jt(1,1,1)});$(98,330,(fe,L,ce)=>oi(98,170,ce)*(Fi(fe*.011+2,L*.011,6)*62-13)-1.5+Fi(fe*.05,L*.05,4)*3,R),Re(150,34,.5,.05,.6);let O=Mn({color:15790579,roughness:.4,clearcoat:.3,map:He("plat",!0,3,2),normalMap:He("plat_n",!1,3,2)}),V=ri(16767392,1.8),H=ri(5883135,2.4),Y=(fe,L,ce,ue)=>{let me=new it;me.add(P(ai(ce*1.02,ce*1.06,.7,56),B.plat,0,.35,0),P(new It(ce,56,24,0,2*Rt,0,Rt/2),O,0,.7,0),P(new en(ce*1.01,.06,12,80).rotateX(Rt/2),H,0,.72,0,!1));for(let Z=0;Z<10;Z++){let ve=Z/10*6.283,ae=P(bi(.5,.3,.08),V,Dt(ve)*ce*.968,1.32,mi(ve)*ce*.968,!1);ae.rotation.set(-.27,ve,0,"YXZ"),me.add(ae)}return me.add(P(ai(.72,.72,1.6,32).rotateX(Rt/2),B.plat,0,.75,ce+.35),P(ai(.52,.52,.06,32).rotateX(Rt/2),B.gummi,0,.75,ce+1.16),P(new en(.56,.035,10,40),H,0,.75,ce+1.17,!1)),me.add(P(ai(.03,.05,2,10),B.steel,0,ce+1.5,0),P(new It(.07,14,10),ri(16724e3,3),0,ce+2.5,0,!1)),me.position.set(fe,k(fe,L)-.1,L),me.rotation.y=ue,e.add(me),me};Y(S[0]-2.5,S[1]-2,3.1,Rt/2-.4),Y(-31,-10,4.4,Rt/2),Y(-33,4,3.2,Rt/2+.3),Y(30,27,3.8,Rt+.7);let te=Co([No(-31,1,-6),No(-32,1,-2),No(-33,1,1)],.75,30,24);e.add(P(te,O));let le=$t(1024,160,(fe,L,ce)=>{fe.fillStyle="#10233f",fe.fillRect(0,0,L,ce),fe.fillStyle="#9fe0ff",fe.font="700 88px Familjen, sans-serif",fe.textAlign="center",fe.fillText("M\xE5nbasen, bana 1\u20139",L/2,112)});{let[fe,L]=_(0,-2.4,-2.2),ce=P(new qt(2.6,.42),new kn({map:le}),fe,1.5,L,!1);ce.rotation.y=Ei[r][2]+Rt,e.add(ce);let ue=P(bi(2.7,.5,.06),B.plat,fe,1.5,L);ue.position.x+=Dt(ce.rotation.y)*-.04,ue.position.z+=mi(ce.rotation.y)*-.04,ue.rotation.y=ce.rotation.y,e.add(ue);for(let me of[-1,1])e.add(P(ai(.035,.035,1.5,12),B.steel,fe+mi(ce.rotation.y)*me*1.1,.75,L-Dt(ce.rotation.y)*me*1.1))}let de=(fe,L,ce,ue)=>{let me=new it;me.add(P(ai(.12,.35,ce*1.2,20),B.plat,0,ce*.6,0));let Z=new it,ve=O.clone();ve.side=yt,Z.add(P(si(Array.from({length:14},(ae,Ee)=>{let I=Ee/13;return[ce*I,ce*.36*I*I]}),56),ve));for(let ae=0;ae<3;ae++){let Ee=ae*2.094,I=No(mi(Ee)*ce*.8,ce*.24,Dt(Ee)*ce*.8),T=No(0,ce*.85,0),X=T.clone().sub(I),he=P(ai(.025,.025,X.length(),8),B.steel);he.position.copy(I).addScaledVector(X,.5),he.quaternion.setFromUnitVectors(No(0,1,0),X.normalize()),Z.add(he)}return Z.add(P(ai(.12,.18,.3,18),B.plat,0,ce*.87,0)),Z.position.y=ce*1.25,Z.rotation.x=.75,me.add(Z),me.position.set(fe,k(fe,L),L),me.rotation.y=ue,e.add(me),Z};de(27.5,-27,2.6,-2.4),de(33,-20,1.8,-2),de(-24,27,2.1,2.3);{let fe=new it;fe.add(P(bi(1.1,.14,2),B.plat,0,.52,0),P(bi(.9,.35,.7),O,0,.75,-.55));for(let ce of[-.72,.72])for(let ue of[-.75,0,.75])fe.add(P(new en(.24,.085,14,36).rotateY(Rt/2),B.gummi,ce,.33,ue),P(ai(.2,.2,.12,24).rotateZ(Rt/2),B.steel,ce,.33,ue));for(let ce of[-.25,.25])fe.add(P(bi(.36,.08,.4),B.sail,ce,.63,.3),P(bi(.36,.45,.07),B.sail,ce,.85,.5));fe.add(P(ai(.02,.02,1.1,8),B.steel,.4,1.1,-.8),P(si([[0,0],[.2,.03],[.3,.09]],30),B.sail,.4,1.65,-.8));for(let ce of[-.35,.35])fe.add(P(new It(.07,14,10),V,ce,.58,-1.02,!1));let L=[6,0];for(let ce=0;ce<500;ce++){let ue=(o()-.5)*44,me=(o()-.5)*44;if(M(ue,me,1.6)){L=[ue,me];break}}fe.position.set(L[0],0,L[1]),fe.rotation.y=o()*6,e.add(fe)}for(let fe=0;fe<9;fe++){let L=g[fe];for(let ce=.1;ce<1;ce+=.2)for(let ue of[-1,1]){let me=v(L,ce),Z=v(L,ce+.02),ve=Oi(Z[0]-me[0],Z[1]-me[1])||1,ae=me[0]+(Z[1]-me[1])/ve*.75*ue,Ee=me[1]-(Z[0]-me[0])/ve*.75*ue;ks(ae,Ee,.3,i)||e.add(P(ai(.05,.07,.07,18),B.plat,ae,.035,Ee),P(new It(.038,14,8,0,6.3,0,Rt/2),H,ae,.07,Ee,!1))}}}if(i!==4)for(let R of[0,3,5,7]){let O=ii(r+R).box,V=O[2]+1.3,H=(O[1]+O[3])/2+1,Y=bn(r+R,V,Kt,H);if(ks(Y.x,Y.z,.6,i))continue;Y.y=0;let te=sm();te.position.copy(Y),te.rotation.y=Ei[r+R][2]-Rt/2,e.add(te)}let st;if(we){let R=[],O=[],V=[],H=Sn(3);for(let te=0;te<7;te++){let le=H()*6.28,de=(H()-.5)*.08,fe=(H()-.5)*.08,L=(.5+H()*.6)*.1,ce=.4+H()*.5,ue=.0042,me=Dt(le),Z=mi(le),ve=[[0,0],[.5,.25],[1,1]];for(let ae=0;ae<2;ae++){let Ee=ue*(1-ae*.3),I=ae?0:ue*.7,T=(Ie,Q,se,Te)=>[de+me*ce*Q*.1+Z*se*Te,Ie*L,fe+Z*ce*Q*.1-me*se*Te],X=T(...ve[ae],Ee,-1),he=T(...ve[ae],Ee,1),pe=T(...ve[ae+1],I,1),Ae=T(...ve[ae+1],I,-1);for(let Ie of ae?[X,he,pe]:[X,he,pe,X,pe,Ae]){R.push(...Ie);let Q=Ie[1]/.1;O.push(.35+.75*Q,.35+.75*Q,.3+.6*Q),V.push(me*.25,1,Z*.25)}}}let Y=new ut;Y.setAttribute("position",new qe(R,3)),Y.setAttribute("color",new qe(O,3)),Y.setAttribute("normal",new qe(V,3)),st=new Pi(Y,bc(Pe({vertexColors:!0,side:yt,roughness:.85,color:we.col}),".22"),we.n),st.receiveShadow=!0,st.frustumCulled=!1,e.add(st)}let ze=Ge.length?[0,1,2].map(()=>{let R=new fo(16752714,5.5,7,1.8);return e.add(R),R}):[],tt=-1,_t=1;function _e(R){if(R===tt)return;tt=R;let O=ii(R),V=O.box,H=kt[R],Y=Sn(R+50),te=bn(R,(V[0]+V[2])/2,0,(V[1]+V[3])/2);if(c.target.position.copy(te),c.position.copy(te).addScaledVector(sn,30),u(te.x,te.z),Ge.filter(le=>le[0]===R-r).forEach((le,de)=>ze[de]?.position.set(le[1],le[2],le[3])),st){let le=0,de=3,fe=H.pools?.[0];for(let L=0;L<we.n*4&&le<we.n;L++){let ce=V[0]-de+Y()*(V[2]-V[0]+2*de),ue=V[1]-de+Y()*(V[3]-V[1]+2*de);if(O.on(ce,ue)||O.on(ce+.14,ue)||O.on(ce-.14,ue)||O.on(ce,ue+.14)||O.on(ce,ue-.14)||fe&&ce>fe[0]-.2&&ce<fe[2]+.2&&ue>fe[1]-.2&&ue<fe[3]+.2)continue;let me=bn(R,ce,Kt,ue),Z=ks(me.x,me.z,.15,i);if(me.y=0,Z&&Z-1!==R||!we.rule(me.x,me.z)||le%3&&E(me.x,me.z,.6)||H.name==="Pyramidtrappan"&&kr(ce)<3&&ue>0&&ue<6.3)continue;a.position.copy(me),a.rotation.set(0,Y()*6.28,0);let ve=(.6+Y()*.8)*we.h;a.scale.set(ve,ve*(.7+Y()*.6),ve),a.updateMatrix(),st.setMatrixAt(le++,a.matrix)}st.userData.n=le,st.count=le*_t|0,st.instanceMatrix.needsUpdate=!0}}return{holes:f,sun:c,setHole:_e,exposure:s.exp,density(R){_t=R,st&&(st.count=(st.userData.n||0)*R|0)},update:Ye}}function EE(i,e){let t=[],n=[];for(let r of i.polys)r.forEach((o,a)=>{let c=r[(a+1)%r.length];if(i.openAt?.((o[0]+c[0])/2,(o[1]+c[1])/2))return;let l=Oi(c[0]-o[0],c[1]-o[1]),u=pr(1,Math.ceil(l/.12)),h=e.on((o[0]+c[0])/2+(c[1]-o[1])/l*.02,(o[1]+c[1])/2-(c[0]-o[0])/l*.02)?1:-1;for(let d=0;d<=u;d++){let p=d/u,m=o[0]+(c[0]-o[0])*p,x=o[1]+(c[1]-o[1])*p,f=(c[1]-o[1])/l*.003,g=-(c[0]-o[0])/l*.003,_=i.h(m+((o[0]+c[0])/2-m)*.01,x+((o[1]+c[1])/2-x)*.01),S=t.length/3;t.push(m+f*h,_+.05,x+g*h,m+f*h,_+.068,x+g*h),d&&n.push(S-2,S-1,S,S,S-1,S+1)}});let s=new ut;return s.setAttribute("position",new qe(t,3)),s.setIndex(n),s.computeVertexNormals(),s}var Ti={b:{value:new N(0,-99,0)},w:{value:0},r:{value:.17},one:{value:1}};function ad(i,e){if(!i?.isMeshStandardMaterial||i.userData.kapad)return;i.userData.kapad=!0;let t=i.onBeforeCompile,n="kapa"+(e?1:0)+i.customProgramCacheKey();i.customProgramCacheKey=()=>n,i.onBeforeCompile=(s,r)=>{t.call(i,s,r),s.uniforms.kutB=Ti.b,s.uniforms.kutW=e?Ti.one:Ti.w,s.uniforms.kutR=Ti.r,s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 kutB; uniform float kutW,kutR;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
  { vec3 kb=(viewMatrix*vec4(kutB,1.)).xyz,kp=-vViewPosition; float kl=length(kb),kt=dot(kp,kb)/(kl*kl),kn=fract(sin(dot(floor(gl_FragCoord.xy),vec2(12.9898,78.233)))*43758.5);
  if(kutW>.01&&kt>0.&&kt<1.-.034/kl&&length(kp-kb*kt)/(kutR*kl*kt+.02)<kutW*(.82+.18*kn)) discard; ${e?"if(length(kp)<.7+.7*kn) discard;":""} }`)}}var{PI:Ki,sin:Vs,cos:mr,hypot:Hs,min:lm,max:TE,abs:am}=Math,sn=new N(-.62,.56,-.48).normalize(),d1=0,Ei=[[-13,-17,.06],[-14.6,4.2,-.1],[-3.4,12.4,Ki+.08],[-2.6,-3.6,Ki-.12],[6.2,-18.5,.1],[6.6,-4.6,-.08],[13.6,17.6,Ki+.55],[17.8,3.2,Ki+.1],[15.6,-19.6,-.06]];for(let i=1;i<5;i++)for(let e=0;e<9;e++){let t=i*9+e,n=ii(t).box,s=kt[t].pools?.[0]||n,r=Math.floor(e/3),o=r===1?2-e%3:e%3,a=(r===1?Math.PI:0)+Math.sin(t*7.3)*.1,c=(Math.min(n[0],s[0])+Math.max(n[2],s[2]))/2,l=(Math.min(n[1],s[1])+Math.max(n[3],s[3]))/2,u=Math.cos(a),h=Math.sin(a);Ei.push([(r-1)*11.5+Math.sin(t*3.1)*.7-(c*u+l*h),(o-1)*14+Math.sin(t*5.7)*.6-(-c*h+l*u),a])}var Ga={value:0},$a=84,bn=(i,e,t,n,s=new N)=>{let[r,o,a]=Ei[i],c=mr(a),l=Vs(a),u=kt[i];if(u.tilt){let h=jh(u,d1),d=e*mr(h)+t*Vs(h);t=-e*Vs(h)+t*mr(h),e=d}return s.set(r+e*c+n*l,t-Kt+(u.up||0),o-e*l+n*c)},wE=(i,e,t)=>{let[n,s,r]=Ei[i],o=mr(r),a=Vs(r),c=e-n,l=t-s;return[c*o-l*a,c*a+l*o]},ks=(i,e,t,n=0)=>{for(let s=n*9;s<n*9+9;s++){let[r,o]=wE(s,i,e),a=ii(s).box;if(r>a[0]-t&&r<a[2]+t&&o>a[1]-t&&o<a[3]+t)return s+1;let c=kt[s].pools?.[0];if(c&&r>c[0]-t&&r<c[2]+t&&o>c[1]-t&&o<c[3]+t)return s+1}return 0},fr="float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*ns(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}",u1=(i,e)=>{let t=Hs(i,e);return TE(0,t-34)**1.35*.055*(.7+.5*Vs(i*.06)*mr(e*.05+1))};function h1(){let i=new Qn({side:mn,depthWrite:!1,fog:!1,uniforms:{sun:{value:sn},t:Ga,env:{value:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sun; uniform float t,env; ${fr}
    void main(){ vec3 n=normalize(d); float y=max(n.y,0.),mu=max(dot(n,sun),0.); vec3 c=mix(vec3(.50,.66,.82),vec3(.085,.23,.56),pow(y,.52)); c=mix(c,vec3(1.,.83,.62),pow(1.-y,7.)*(.28+.45*pow(mu,3.))); c+=vec3(1.,.82,.55)*(pow(mu,9.)*.18+pow(mu,90.)*.35);
      if(n.y>.015){ vec2 p=n.xz/(n.y+.14)*1.25+t*.004; float a=fb(p*1.1+fb(p*2.3)*.55); float k=smoothstep(.50,.78,a)*smoothstep(.015,.2,n.y); float b=fb((p+sun.xz*.09)*1.1+fb((p+sun.xz*.09)*2.3)*.55); vec3 cl=mix(vec3(1.02,.98,.93),vec3(.58,.64,.73),clamp((b-.45)*2.1,0.,1.))+pow(mu,6.)*vec3(.35,.26,.14); c=mix(c,cl,k*.92); }
      c+=vec3(1.,.9,.7)*smoothstep(.99955,.9998,mu)*(1.-env)*30.; if(env>.5){ c+=vec3(1.,.85,.62)*smoothstep(.985,1.,mu)*4.; if(n.y<0.) c=mix(c,vec3(.10,.15,.055),smoothstep(0.,-.08,n.y)); } gl_FragColor=vec4(c,1.); 
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),e=new zt(new It(300,32,20),i);return e.frustumCulled=!1,e.renderOrder=-1,e}var bc=(i,e,t="position.y")=>{let n=i.onBeforeCompile;return i.customProgramCacheKey=()=>"vind"+e+t+sn.x.toFixed(3),i.onBeforeCompile=(s,r)=>{n?.call(i,s,r),s.uniforms.uT=Ga,s.vertexShader=`uniform float uT;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 wo=instanceMatrix[3].xyz;
  #else
  vec3 wo=modelMatrix[3].xyz;
  #endif
  float ww=sin(uT*1.7+wo.x*.8+wo.z*.6+position.x*1.3)+.5*sin(uT*3.9+wo.z*2.+position.z*2.1); transformed.xz+=vec2(.8,.6)*ww*${e}*(${t});`)},i};function zs(i,e,t,n,s,r={}){let o=new Vh;o.options.seed=e;let a=JSON.parse(JSON.stringify(AE[i]));a.seed=e,Object.assign(a.leaves,r.leaves||{}),r.children&&Object.assign(a.branch.children,r.children),r.start&&Object.assign(a.branch.start,r.start),o.loadFromJson(a);let c=o.createGeometry({sectionStride:1,segmentFactor:Pt?.7:1,leafStride:Pt?2:1,leafScale:Pt?1.32:1.08}),l=o.createGeometry({sectionStride:3,segmentFactor:.5,leafStride:3,leafScale:1.6});for(let m of[c,l]){let x=m.leaves.attributes.position,f=m.leaves.attributes.normal;m.leaves.computeBoundingBox();let g=m.leaves.boundingBox.getCenter(new N),_=new N,S=new Float32Array(x.count*3),v=m.leaves.boundingBox.max.y,E=m.leaves.boundingSphere?.radius||20;m.leaves.computeBoundingSphere();for(let M=0;M<x.count;M++){_.fromBufferAttribute(x,M).sub(g);let y=lm(1,_.length()/(m.leaves.boundingSphere.radius*.85));_.y+=E*.25,_.normalize(),f.setXYZ(M,f.getX(M)*.35+_.x*.75,f.getY(M)*.35+_.y*.75,f.getZ(M)*.35+_.z*.75);let b=.38+.62*y**1.4;S[M*3]=S[M*3+1]=S[M*3+2]=b}m.leaves.setAttribute("color",new wt(S,3))}let u=bc(new ei({map:He(n),alphaTest:.42,side:yt,roughness:.72,color:s,vertexColors:!0,envMapIntensity:.8}),".045","uv.y"),h=u.onBeforeCompile;u.onBeforeCompile=(m,x)=>{h(m,x),m.fragmentShader=m.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","").replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;")).replace("#include <opaque_fragment>",`float back=pow(max(dot(normalize(-vViewPosition),normalize((viewMatrix*vec4(${sn.x},${sn.y},${sn.z},0.)).xyz)),0.),2.); outgoingLight+=diffuseColor.rgb*vec3(1.1,1.25,.35)*(back*.9+.10)*vColor.r;
#include <opaque_fragment>`)};let d=He(t+"_n",!1,1,.5),p=Pe({map:He(t,!0,1,.5),normalMap:d,roughness:.95});return{near:c,far:l,lm:u,bm:p}}var AE={oak:zh,aspen:Oh,pine:kh,bush:Bh};function Ya(i,e="Wolt's minigolf",t=B.red,n=B.roof){let s=new it,r=4.6,o=3.4,a=2.35;s.add(P(Vt(new at(r,a,o),1.1),t,0,a/2+.25,0)),s.add(P(Vt(new at(r+.12,.35,o+.12),.9),B.stone,0,.12,0));let c=new yn([[-o/2,0],[o/2,0],[0,1.5]].map(p=>new ge(...p))),l=Vt(new jn(c,{depth:r,bevelEnabled:!1}).rotateY(Ki/2).translate(-r/2,0,0),1.1);s.add(P(l,t,0,a+.25,0));for(let p of[-1,1]){let m=new at(r+.7,.08,2.65),x=m.attributes.uv;for(let g=0;g<x.count;g++)x.setXY(g,x.getX(g)*3.4,x.getY(g)*1.9);let f=P(m,n,0,a+.92,p*1.02);f.rotation.x=p*Math.atan2(1.5,o/2),s.add(f);for(let g of[-1,1]){let _=P(new at(.05,.16,2.6),B.paint,g*(r/2+.33),a+.86,p*1.02);_.rotation.x=f.rotation.x,s.add(_),s.add(P(new at(.16,a,.16),B.paint,g*r/2,a/2+.27,p*o/2))}}s.add(P(Vt(new at(.55,1.2,.55),.7),B.stone,1.1,a+1.75,-.35));let u=new Yt({color:1581610,roughness:.05,clearcoat:1}),h=p=>{s.add(P(new at(.96,1.06,.07),B.paint,p,1.6,o/2+.02),P(new at(.78,.88,.08),u,p,1.6,o/2+.025)),s.add(P(new at(.05,.88,.1),B.paint,p,1.6,o/2+.03),P(new at(.78,.05,.1),B.paint,p,1.72,o/2+.03))};h(-1.45),h(1.45),s.add(P(new at(1.08,2.1,.07),B.paint,0,1.3,o/2+.02),P(Vt(new at(.9,1.98,.09),1.1),Pe({map:He("panel"),color:3103302}),0,1.26,o/2+.03),P(new It(.035,14,10),B.steel,.34,1.2,o/2+.1)),s.add(P(Vt(new at(1.5,.22,.8),.9),B.stone,0,.1,o/2+.4));let d=$t(1024,160,(p,m,x)=>{p.fillStyle="#f3efe2",p.fillRect(0,0,m,x),p.fillStyle="#7d2016",p.font="700 92px Familjen, sans-serif",p.textAlign="center",p.fillText(e,m/2,112)});return s.add(P(new at(2.7,.46,.05),B.paint,0,2.72,o/2+.03),P(new qt(2.6,.4),Pe({map:d}),0,2.72,o/2+.062,!1)),i.add(s),s}function sm(){let i=new it;for(let t=0;t<3;t++)i.add(P(new at(1.5,.035,.115),B.wood,0,.45,-.13+t*.13));for(let t=0;t<2;t++){let n=P(new at(1.5,.12,.03),B.wood,0,.65+t*.16,-.235-t*.03);n.rotation.x=-.16,i.add(n)}let e=Pe({color:1842974,metalness:.8,roughness:.45});for(let t of[-.6,.6]){for(let s of[-.18,.18])i.add(P(new at(.045,.44,.045),e,t,.22,s));i.add(P(new at(.045,.04,.42),e,t,.42,0));let n=P(new at(.04,.5,.035),e,t,.66,-.27);n.rotation.x=-.16,i.add(n)}return i}function rm(i){let e=new Nt,t=[];return{pool:(r,o,a,c,l,u,h=3.6)=>{let d=new Pi(r,o,a.length),p={im:d,items:a,r0:c,r1:l,crown:h,n:0,sn:0};a[0].c&&d.setColorAt(0,a[0].c),d.receiveShadow=!0,d.castShadow=u,d.frustumCulled=!1,u&&(d.onBeforeShadow=()=>{d.count=p.sn},d.onAfterShadow=()=>{d.count=p.n}),i.add(d),t.push(p)},fill:(r,o)=>{for(let a of t){let c=[];for(let l of a.items){let u=l.x-r,h=l.z-o,d=Hs(u,h);if(d<a.r0||d>=a.r1)continue;let p=u*sn.x+h*sn.z,m=u-sn.x*p,x=h-sn.z*p,f=Hs(m,x,sn.y*p),g=u*sn.x+h*sn.z+4*sn.y;f=lm(f,Hs(u-sn.x*g,4-sn.y*g,h-sn.z*g)),c.push([f,l])}c.sort((l,u)=>l[0]-u[0]),c.forEach(([l,u],h)=>{a.im.setMatrixAt(h,u.m),u.c&&a.im.setColorAt(h,u.c)}),a.n=c.length,a.sn=c.filter(l=>l[0]<11.6+a.crown).length,a.im.count=a.n,a.im.visible=a.n>0,a.im.instanceMatrix.needsUpdate=!0,a.im.instanceColor&&(a.im.instanceColor.needsUpdate=!0)}}}}var Mc=i=>{let e,t;i.traverse(o=>{o.isMesh&&(e=o.geometry.clone().applyMatrix4(o.matrixWorld),t=o.material)}),e.computeBoundingBox();let n=e.boundingBox,s=n.getCenter(new N),r=2/(n.max.x-n.min.x);return e.translate(-s.x,-s.y,-s.z).scale(r,r,r),P(e,t)};function om(i,e,t){let n=new mo(e,t);n.castShadow=!0,n.shadow.mapSize.setScalar(Pt?2048:4096);let s=n.shadow.camera;return s.left=s.bottom=-8.5,s.right=s.top=8.5,s.near=1,s.far=60,n.shadow.normalBias=.012,n.shadow.bias=-3e-4,n.shadow.radius=3,i.add(n,n.target),n}var RE=(i,e,t)=>{for(let n of Sc){let s=n.geometry.attributes.position;if(!(Hs(n.getWorldPosition(t).x-e.position.x,t.z-e.position.z)>16)){for(let r=0;r<s.count;r++){let o=s.getX(r);s.setZ(r,Vs(o*22-i*6)*.022*lm(1,o*9))}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}};function f1(i,e){let t=null,n=null,s=1,r=new N,o={env:-1,async load(a){if(a!==o.env){if(n){i.remove(n);let c=new Set;n.traverse(l=>{l.geometry?.dispose();for(let u of[].concat(l.material||[]))c.has(u)||(c.add(u),u.dispose());l.dispose?.(),l.shadow&&l.shadow.map?.dispose()}),i.environment?.dispose(),i.background?.isTexture&&i.background.dispose(),i.background=null}Sc.length=0,Ox(),n=new it,sn.set(-.62,.56,-.48).normalize(),t=a?await c1(a,n,i,e):await CE(n,i,e),i.add(n),o.env=a,o.solid=[],n.updateMatrixWorld(!0);for(let c of t.holes)c.G.traverse(l=>{l.isMesh&&!l.userData.hel&&ad(l.material)});n.traverse(c=>{!c.isMesh||c.userData.hel||!c.material?.isMeshStandardMaterial||(c.isInstancedMesh?c.castShadow&&ad(c.material,!0):c.castShadow&&(ad(c.material),o.solid.push(c)))}),o.sun=t.sun,e.userData?.lowShadow&&o.sun.shadow.mapSize.setScalar(1024),t.density(s)}},hole:a=>t.holes[a%9],setHole(a){t.setHole(a)},density(a){s=a,t?.density(a)},get exposure(){return t?.exposure||.96},update(a,c){if(t){d1=a,Ga.value=a%1e3;for(let l of t.holes)l.tick(a),l.H.tilt&&l.G.rotation.set(0,Ei[l.H.i][2],-jh(l.H,a),"YXZ");t.update(a,c),RE(a,c,r)}}};return o}async function CE(i,e,t){let n=h1(),s=new Es,r=h1();r.material.uniforms.env.value=1,s.add(r);let o=new Lr(t);e.environment=o.fromScene(s,0,.1,1e3).texture,e.environmentIntensity=.88,i.add(n),e.fog=new so(11847375,.0052);let a=om(i,16769716,4.3),{pool:c,fill:l}=rm(i),[u,h,d,p,m]=await Promise.all(["rock1","rock2","flower_yellow","flower_white","flower_blue"].map(qh)),x=[Mc(u),Mc(h)],f=kt.slice(0,9).map((R,O)=>{let V=sd(O,x),[H,Y,te]=Ei[O];return V.G.position.set(H,-Kt,Y),V.G.rotation.y=te,i.add(V.G),V}),g=[],_=(R,O,V)=>{let H=bn(R,O,0,V);return[H.x,H.z]};for(let R=0;R<8;R++){let O=ii(R),V=kt[R].cup,H=1.35,Y=_(R,R===1?4.9:O.box[2]+.75,V[1]),te=_(R,R===1?4.9:O.box[2]*.4,O.box[3]+1),le=_(R+1,0,-2.2),de=_(R+1,0,-1.1);g.push([Y,te,le,de])}let S=[-21.5,-12.5];g.push([[S[0]+2.2,S[1]],[-17,-15],_(0,0,-2),_(0,0,-1.1)]);let v=Sn(77),E=[],M=(R,O,V)=>{if(ks(R,O,V))return!1;for(let H of g)for(let Y=0;Y<H.length-1;Y++)for(let te=0;te<=1;te+=.1)if(Hs(H[Y][0]+(H[Y+1][0]-H[Y][0])*te-R,H[Y][1]+(H[Y+1][1]-H[Y][1])*te-O)<1.3)return!1;return Hs(R-S[0],O-S[1])>4.2};for(let R=0;R<4e3&&E.length<34;R++){let O=(v()-.5)*58,V=(v()-.5)*58,H=0;for(let Y of[4,6.5,9])ks(O-sn.x/sn.y*Y*.75,V-sn.z/sn.y*Y*.75,.3)&&H++;H&&v()<.4+H*.2||!M(O,V,2.1)||E.some(Y=>Hs(Y.x-O,Y.z-V)<4.6)||E.push({x:O,z:V,k:v()<.42?0:v()<.72?1:2,s:.8+v()*.45,a:v()*6.28})}let y=[];for(let R=0;R<9e3&&y.length<(Pt?130:230);R++){let O=v()*6.28,V=32+v()**1.4*44,H=Vs(O)*V,Y=mr(O)*V;y.some(te=>Hs(te.x-H,te.z-Y)<3.2)||y.push({x:H,z:Y,y:u1(H,Y),k:v()<.36?0:v()<.4?1:2,s:.85+v()*.7,a:v()*6.28})}let b=2048,C=document.createElement("canvas");C.width=C.height=b;let w=C.getContext("2d");w.fillStyle="#000",w.fillRect(0,0,b,b);let D=R=>(R/$a+.5)*b;w.globalCompositeOperation="lighter",w.lineCap=w.lineJoin="round",w.filter="blur(5px)",w.strokeStyle="#f00",w.lineWidth=1.15/$a*b;for(let R of g)w.beginPath(),w.moveTo(D(R[0][0]),D(R[0][1])),w.bezierCurveTo(D(R[1][0]),D(R[1][1]),D(R[2][0]),D(R[2][1]),D(R[3][0]),D(R[3][1])),w.stroke();for(let R=0;R<9;R++){let O=_(R,0,-1.1);w.fillStyle="#f00",w.beginPath(),w.arc(D(O[0]),D(O[1]),1.05/$a*b,0,7),w.fill()}for(let R of E){let O=w.createRadialGradient(D(R.x),D(R.z),0,D(R.x),D(R.z),1.5/$a*b);O.addColorStop(0,"rgba(0,150,0,1)"),O.addColorStop(1,"rgba(0,0,0,1)"),w.fillStyle=O,w.fillRect(D(R.x)-60,D(R.z)-60,120,120)}w.filter="blur(7px)";for(let R=0;R<9;R++)for(let O of kt[R].polys)w.strokeStyle="#00b000",w.lineWidth=.34/$a*b,w.beginPath(),O.forEach((V,H)=>{let Y=_(R,...V);H?w.lineTo(D(Y[0]),D(Y[1])):w.moveTo(D(Y[0]),D(Y[1]))}),w.closePath(),w.stroke();w.filter="none";let z=new ir(C);z.flipY=!1,z.anisotropy=8;let F=w.getImageData(0,0,b,b).data,k=(R,O)=>{let V=Math.floor(D(R)),H=Math.floor(D(O));return V<0||H<0||V>=b||H>=b?0:F[(H*b+V)*4]/255},G=new qt(260,260,130,130).rotateX(-Ki/2),K=G.attributes.position;for(let R=0;R<K.count;R++)K.setY(R,u1(K.getX(R),K.getZ(R)));G.computeVertexNormals();let q=Pe({map:He("gras",!0,1),normalMap:He("jord_n",!1,1),normalScale:new ge(.7,.7),roughness:1}),ie={value:He("grus")};q.onBeforeCompile=R=>{R.uniforms.mk={value:z},R.uniforms.gr=ie,R.uniforms.jo={value:He("jord")},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vW;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vW=position.xz; vMapUv=position.xz*.62; vNormalMapUv=position.xz*.62;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vW; uniform sampler2D mk,gr,jo; ${fr}`).replace("#include <map_fragment>",`
    vec2 mu=vW/${$a}.+.5; vec4 mm=(mu.x<0.||mu.y<0.||mu.x>1.||mu.y>1.)?vec4(0.):texture2D(mk,mu); float n1=fb(vW*.16),n2=fb(vW*1.9); vec3 a=texture2D(map,vMapUv).rgb,b=texture2D(map,vMapUv*.23+.3).rgb; vec3 g=mix(a,b,.35)*mix(vec3(1.75,2.5,.95),vec3(2.7,2.75,1.15),smoothstep(.35,.65,n1))*(.75+.5*n2); vec3 di=texture2D(jo,vMapUv*.8).rgb*1.5; g=mix(g,di,smoothstep(.62,.75,n2*.6+n1*.45+mm.g*.32)*.75);
    vec3 gv=texture2D(gr,vW*.75).rgb*vec3(2.5,2.3,2.0)*(.8+.4*n2); float gk=smoothstep(.38,.62,mm.r+(n2-.5)*.5); g=mix(g,gv,gk); g*=1.-.55*mm.g*(1.-.4*gk); diffuseColor.rgb*=g;`)};let ne=P(G,q,0,0,0,!1);i.add(ne);let $=[zs("oak",35729,"ek","blad_ek",14015664),zs("aspen",18020,"bjork","blad_asp",14871232,{leaves:{count:14,size:3},children:{0:14,1:4},start:{1:.34}}),zs("pine",13977,"tall","blad_gran",12175792,{leaves:{count:22,size:2.1}})],xe=[.165,.15,.19],Me=new Nt;((R,O,V)=>$.forEach((H,Y)=>{let te=R.filter(le=>le.k===Y);if(te.length)for(let[le,de]of[[H[O].branches,H.bm],[H[O].leaves,H.lm]]){let fe=new Pi(le,de,te.length);te.forEach((L,ce)=>{if(Me.position.set(L.x,(L.y||0)-.05,L.z),Me.rotation.set(0,L.a,0),Me.scale.setScalar(xe[Y]*L.s),Me.updateMatrix(),fe.setMatrixAt(ce,Me.matrix),de===H.lm){let ue=.82+L.a%1*.3;fe.setColorAt(ce,new Be(ue*(1+L.s%.1*1.5),ue,ue*.9))}}),fe.castShadow=V,fe.receiveShadow=V,fe.computeBoundingSphere(),i.add(fe)}}))(y,"far",!1),$.forEach((R,O)=>{let V=E.filter(te=>te.k===O);if(!V.length)return;for(let te of V)Me.position.set(te.x,-.05,te.z),Me.rotation.set(0,te.a,0),Me.scale.setScalar(xe[O]*te.s),Me.updateMatrix(),te.m=Me.matrix.clone();let H=V.map(te=>{let le=.85+te.a%1*.28;return{...te,c:new Be(le*(1+te.s%.1*1.5),le,le*.9)}}),Y=Pt?13:19;c(R.near.branches,R.bm,V,0,Y,!0),c(R.near.leaves,R.lm,H,0,Y,!0),c(R.far.branches,R.bm,V,Y,999,!1),c(R.far.leaves,R.lm,H,Y,999,!1)});let ee=zs("bush",45590,"ek","blad_ask",12570766),Re=[];for(let R=0;R<3e3&&Re.length<46;R++){let O=(v()-.5)*62,V=(v()-.5)*62;!M(O,V,1.7)||Re.some(H=>Hs(H.x-O,H.z-V)<2)||Re.push([O,V])}let Ne=Re.map(R=>(Me.position.set(R[0],-.02,R[1]),Me.rotation.set(0,R[0]*9,0),Me.scale.setScalar(.05+am(R[1]*7)%1*.035),Me.updateMatrix(),{x:R[0],z:R[1],m:Me.matrix.clone()}));c(ee.far.branches,ee.bm,Ne,0,999,!0,1),c(ee.far.leaves,ee.lm,Ne.map(R=>({...R,c:new Be().setScalar(.85+am(R.x)%1*.25)})),0,999,!0,1),[d,p,m].forEach((R,O)=>{let V=[];for(let Y=0;Y<900&&V.length<110;Y++){let te=v()*6.28,le=6+v()*24,de=Vs(te)*le,fe=mr(te)*le;if(M(de,fe,.5))for(let L=0;L<11;L++){let ce=de+(v()+v()-1)*.8,ue=fe+(v()+v()-1)*.8;!ks(ce,ue,.2)&&k(ce,ue)<.2&&V.push([ce,ue,v()])}}let H=V.map(Y=>(Me.position.set(Y[0],0,Y[1]),Me.rotation.set(0,Y[2]*40,0),Me.scale.setScalar(.11+Y[2]*.06),Me.updateMatrix(),{x:Y[0],z:Y[1],m:Me.matrix.clone()}));H.length&&R.traverse(Y=>{Y.isMesh&&c(Y.geometry.clone().applyMatrix4(Y.matrixWorld),bc(Y.material,".03"),H,0,Pt?14:24,!Pt,.3)})});for(let R=0,O=0;R<16&&O<900;O++){let V=(v()-.5)*50,H=(v()-.5)*50;if(!M(V,H,.7))continue;let Y=x[R%2].clone();Y.scale.setScalar(.12+v()*.3),Y.position.set(V,.04,H),Y.rotation.y=v()*6,i.add(Y),R++}let Ye=Ya(i);Ye.position.set(S[0],0,S[1]),Ye.rotation.y=Ki/2-.25;for(let[R,O,V,H]of[[0,2,2.6,-Ki/2],[2,-2.3,5.6,Ki/2],[4,1.95,4.6,-Ki/2],[6,2.1,3,-Ki/2],[8,3,9,-Ki/2]]){let Y=sm(),te=bn(R,O,Kt,V);Y.position.copy(te),Y.rotation.y=Ei[R][2]+H,i.add(Y)}let we=(()=>{let R=[],O=[],V=[],H=Sn(3);for(let te=0;te<6;te++){let le=H()*6.28,de=(H()-.5)*.07,fe=(H()-.5)*.07,L=.55+H()*.55,ce=.25+H()*.4,ue=.0042,me=Vs(le),Z=mr(le),ve=[[0,0],[.5,.22],[1,1]];for(let ae=0;ae<2;ae++){let[Ee,I]=ve[ae],[T,X]=ve[ae+1],he=ue*(1-Ee*.5),pe=ae?0:ue*.75,Ae=(We,U,re,ye)=>[de+me*ce*U*.075+Z*re*ye,We*L*.075,fe+Z*ce*U*.075-me*re*ye],Ie=Ae(Ee,I,he,-1),Q=Ae(Ee,I,he,1),se=Ae(T,X,pe,1),Te=Ae(T,X,pe,-1);for(let We of ae?[Ie,Q,se]:[Ie,Q,se,Ie,se,Te]){R.push(...We);let U=We[1]/.075;O.push(.22+.85*U,.25+.8*U,.16+.5*U),V.push(me*.25,1,Z*.25)}}}let Y=new ut;return Y.setAttribute("position",new qe(R,3)),Y.setAttribute("color",new qe(O,3)),Y.setAttribute("normal",new qe(V,3)),Y})(),Ge=Pt?9e3:3e4,st=bc(Pe({vertexColors:!0,side:yt,roughness:.85,color:8362554}),".13","position.y");{let R=st.onBeforeCompile;st.onBeforeCompile=(O,V)=>{R(O,V),O.fragmentShader=O.fragmentShader.replace("#include <normal_fragment_begin>",dt.normal_fragment_begin.replace("normal *= faceDirection;","").replace(/float faceDirection = [^;]+;/,"float faceDirection = 1.0;"))}}let ze=new Pi(we,st,Ge);ze.receiveShadow=!0,ze.frustumCulled=!1,i.add(ze);let tt=-1,_t=1;function _e(R){if(R===tt)return;tt=R;let O=ii(R),V=O.box,H=Sn(R+50),Y=bn(R,(V[0]+V[2])/2,0,(V[1]+V[3])/2);a.target.position.copy(Y),a.position.copy(Y).addScaledVector(sn,30),l(Y.x,Y.z);let te=0,le=2.6,de=(ue,me)=>{for(let Z=0;Z<6.3;Z+=.785)if(O.on(ue+Vs(Z)*.135,me+mr(Z)*.135))return!0;return!1},fe=new Be,ce=(ue=>ue.water)(kt[R]);for(let ue=0;ue<Ge*2.4&&te<Ge;ue++){let me=(H()+H()+H())/3,Z=V[0]-le+me*(V[2]-V[0]+2*le),ve=V[1]-le+H()*(V[3]-V[1]+2*le);if(O.on(Z,ve)||de(Z,ve)||ce&&Z>ce[0]-.1&&Z<ce[2]+.7&&ve>ce[1]-.1&&ve<ce[3]+.15||R===8&&am(Z)<1.3&&ve>5.4&&ve<7)continue;let ae=bn(R,Z,Kt,ve);if(k(ae.x,ae.z)>.22+H()*.3||ks(ae.x,ae.z,.12)-1!==R&&ks(ae.x,ae.z,.12))continue;Me.position.copy(ae),Me.rotation.set(0,H()*6.28,0);let Ee=.6+H()*.75;Me.scale.set(Ee*1.1,Ee*(.7+H()*.5),Ee*1.1),Me.updateMatrix(),ze.setMatrixAt(te,Me.matrix);let I=H();ze.setColorAt(te,fe.setRGB(.85+I*.5,.9+I*.25,.8)),te++}ze.userData.n=te,ze.count=te*_t|0,ze.instanceMatrix.needsUpdate=!0,ze.instanceColor.needsUpdate=!0}return{holes:f,sun:a,setHole:_e,trees:E,density(R){_t=R,ze.count=(ze.userData.n||0)*R|0},update(R,O){n.position.copy(O.position)}}}var Hr=["#f4f1e8","#ff6a2b","#ffd23a","#e8407f","#3d8bff","#8a5cf0","#27c2b0","#e2352b"],p1=8,ps=10,IE=["Birger","Gunilla","Kjell","Siv","Roffe","Berit","Lasse"],Do=kt.map(i=>i.par),cm=()=>Math.random().toString(36).slice(2,10)+Math.random().toString(36).slice(2,10),ld=class{constructor(e,t){this.code=e,this.empty=t,this.pl=[],this.phase="lobby",this.hole=0,this.env=0,this.host=null,this.deadline=0,this.round=0,this.timers={}}send(e,t){let n=JSON.stringify(e);for(let s of this.pl)s.ws&&s!==t&&s.ws.send(n)}pub(){return{t:"state",code:this.code,phase:this.phase,env:this.env,hole:this.hole,round:this.round,host:this.host,now:Date.now(),deadline:this.deadline,pl:this.pl.map(e=>({id:e.id,name:e.name,color:e.color,bot:e.bot||0,on:!!(e.ws||e.bot),sc:e.sc,s:e.s,done:e.done,holed:e.holed}))}}sync(){this.send(this.pub())}after(e,t,n){clearTimeout(this.timers[e]),n&&(this.timers[e]=setTimeout(n,t),this.timers[e].unref?.())}free(e){return Hr.includes(e)&&!this.pl.some(t=>t.color===e)?e:Hr.find(t=>!this.pl.some(n=>n.color===t))||Hr[0]}make(e){return{id:cm().slice(0,6),token:cm()+cm(),sc:Array(9).fill(null),s:0,done:!1,holed:!1,...e}}join(e,t){let n=t.token&&this.pl.find(s=>s.token===t.token&&!s.bot);if(this.after("empty"),n){if(n.ws&&n.ws!==e){let s=n.ws;n.ws=null,s.room=null,s.close?.()}n.name=t.name}else{if(this.pl.length>=p1){let s=this.pl.findIndex(r=>!r.ws);if(s<0)return null;this.pl.splice(s,1)}n=this.make({name:t.name}),n.color=this.free(t.color),this.pl.push(n),this.phase==="play"&&(n.late=this.hole)}if(n.ws=e,e.room=this,e.player=n,this.pl.some(s=>s.id===this.host&&s.ws)||(this.host=n.id),e.send(JSON.stringify({t:"joined",id:n.id,token:n.token,code:this.code})),n.pos&&e.send(JSON.stringify({t:"back",pos:n.pos})),this.sync(),this.phase==="play")for(let s of this.pl)s!==n&&s.pos&&e.send(JSON.stringify({t:"p",id:s.id,h:s.pos.h,x:s.pos.x,y:s.pos.y||0,z:s.pos.z,r:1}));return n}leave(e,t){e.ws=null,(t||this.phase==="lobby")&&(this.pl=this.pl.filter(s=>s!==e));let n=this.pl.filter(s=>s.ws);if(!n.length){this.after("empty",t?10:18e4,()=>{for(let s in this.timers)clearTimeout(this.timers[s]);this.empty?.(this)});return}this.host===e.id&&(this.host=n[0].id),this.check(),this.sync()}begin(e){if(e===0)for(let t of this.pl)t.sc=Array(9).fill(null);this.phase="play",this.hole=e,this.round++,this.deadline=0,this.after("dl"),this.after("nx");for(let t of this.pl)t.s=0,t.done=t.holed=!1,t.pos=null;this.sync()}finish(e,t){e.done||(e.done=!0,e.holed=t,e.sc[this.hole]=e.s=Math.min(ps,Math.max(1,e.s)))}check(){if(this.phase!=="play")return;let e=this.pl.filter(t=>t.ws||t.bot);if(e.length){if(e.every(t=>t.done))return this.result();!this.deadline&&e.length>1&&e.filter(t=>!t.bot).some(t=>t.done)&&e.some(t=>!t.done)&&(this.deadline=Date.now()+9e4,this.after("dl",9e4,()=>{for(let t of this.pl)!t.done&&(t.ws||t.bot)&&(t.s=ps,this.finish(t,!1));this.result()}))}}result(){for(let e of this.pl)e.done||(e.s=ps,this.finish(e,!1));if(this.after("dl"),this.phase=this.hole===8?"end":"result",this.phase==="end")for(let e of this.pl)e.ws&&e.sc.every(t=>t!=null)&&this.onRound?.(e,this.env,e.sc.reduce((t,n)=>t+n,0));this.deadline=this.phase==="result"?Date.now()+9e3:0,this.phase==="result"&&this.after("nx",9e3,()=>this.begin(this.hole+1)),this.sync()}handle(e,t){let n=e.id===this.host,s=t.as&&n&&this.pl.find(o=>o.id===t.as&&o.bot)||e,r=o=>typeof o=="number"&&isFinite(o)&&Math.abs(o)<60;switch(t.t){case"leave":return this.leave(e,!0);case"start":n&&(this.phase==="lobby"||this.phase==="end")&&this.begin(0);return;case"env":n&&(this.phase==="lobby"||this.phase==="end")&&Number.isInteger(t.e)&&t.e>=0&&t.e<Ha.length&&(this.env=t.e,this.phase==="end"&&(this.phase="lobby"),this.sync());return;case"lobby":n&&this.phase==="end"&&(this.phase="lobby",this.pl=this.pl.filter(o=>o.ws||o.bot),this.sync());return;case"next":n&&this.phase==="result"&&this.begin(this.hole+1);return;case"bot":if(n&&this.phase==="lobby"&&this.pl.length<p1){let o=this.pl.map(c=>c.name),a=this.make({name:IE.find(c=>!o.includes(c))||"Bot",bot:[1,2,3].includes(t.lv)?t.lv:2});a.color=this.free(Hr[1+Math.floor(Math.random()*7)]),this.pl.push(a),this.sync()}return;case"unbot":n&&this.phase==="lobby"&&(this.pl=this.pl.filter(o=>!(o.bot&&o.id===t.id)),this.sync());return;case"color":this.phase==="lobby"&&Hr.includes(t.c)&&!this.pl.some(o=>o!==e&&o.color===t.c)&&(e.color=t.c,this.sync());return;case"p":return this.phase!=="play"||t.h!==this.hole||![t.x,t.y,t.z].every(r)?void 0:(t.r&&(s.pos={h:t.h,x:t.x,y:t.y,z:t.z}),this.send({t:"p",id:s.id,h:t.h,x:t.x,y:t.y,z:t.z,r:t.r?1:0},e));case"bump":{let o=this.pl.find(l=>l.id===t.to),a=[t.vx,t.vy,t.vz];if(this.phase!=="play"||t.h!==this.hole||!o||o===s||!o.s||o.done||s.done||![t.x,t.z,...a].every(r)||Math.hypot(...a)>14)return;(o.bot?this.pl.find(l=>l.id===this.host)?.ws:o.ws)?.send(JSON.stringify({t:"bump",id:o.id,by:s.id,h:t.h,x:t.x,z:t.z,vx:t.vx,vy:t.vy,vz:t.vz}));return}case"hit":if(this.phase!=="play"||t.h!==this.hole||s.done)return;s.s=Math.min(ps,s.s+1),this.send({t:"s",id:s.id,s:s.s});return;case"pen":if(this.phase!=="play"||t.h!==this.hole||s.done)return;s.s=Math.min(ps,s.s+1),this.send({t:"s",id:s.id,s:s.s,w:t.w==="water"?"water":"out"}),s.s>=ps&&(this.finish(s,!1),this.check(),this.sync());return;case"rest":this.phase==="play"&&t.h===this.hole&&!s.done&&s.s>=ps&&(this.finish(s,!1),this.check(),this.sync());return;case"hole":if(this.phase!=="play"||t.h!==this.hole||s.done)return;this.finish(s,!0),!s.bot&&!t.k&&this.onHole?.(s,this.env,this.hole,s.s),this.check(),this.sync();return;case"chat":{let o=String(t.s||"").replace(/\s+/g," ").trim().slice(0,160);o&&this.send({t:"chat",id:e.id,name:e.name,color:e.color,s:o});return}}}},wi=(i,e=0)=>i.sc.reduce((t,n,s)=>n==null?t:[t[0]+n,t[1]+n-Do[e*9+s],t[2]+1],[0,0,0]);var Un,Uo,cd=!0,um,m1=i=>{cd=i,Uo&&(Uo.gain.value=i?.7:0)};function Ec(){if(Un){Un.state==="suspended"&&Un.resume();return}try{Un=new(window.AudioContext||window.webkitAudioContext)}catch{return}Uo=Un.createGain(),Uo.gain.value=cd?.7:0,Uo.connect(Un.destination),um=Un.createBuffer(1,Un.sampleRate,Un.sampleRate);let i=um.getChannelData(0);for(let e=0;e<i.length;e++)i[e]=Math.random()*2-1;g1()}var Dn=(i,e,t,n,s="sine",r=0)=>{let o=Un.currentTime+r,a=Un.createOscillator(),c=Un.createGain();a.type=s,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(n,o+.002),c.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(Uo),a.start(o),a.stop(o+t+.02)},Gs=(i,e,t,n,s=0,r=i)=>{let o=Un.currentTime+s,a=Un.createBufferSource(),c=Un.createBiquadFilter(),l=Un.createGain();a.buffer=um,c.type="bandpass",c.Q.value=e,c.frequency.setValueAtTime(i,o),c.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(l).connect(Uo),a.start(o,Math.random()*.4,t+.02)},Za=0;function Bi(i,e=1){if(!Un||!cd)return;let t=Un.currentTime;if(e=Math.min(1,e),i==="vagg"){if(t-Za<.04)return;Za=t;let n=.06+e*.25;Dn(420,260,.07,n,"triangle"),Gs(1400,1.2,.035,n*.8)}else if(i==="slag"){let n=.15+e*.35;Dn(1150,700,.05,n,"triangle"),Gs(2600,1,.025,n)}else if(i==="krock"){let n=.12+e*.4;Dn(2100,1500,.045,n,"triangle"),Dn(3300,2600,.03,n*.6,"sine"),Gs(3800,1.4,.02,n*.7)}else if(i==="kopp")Dn(900,620,.06,.15,"triangle");else if(i==="hal")Dn(520,300,.1,.3,"triangle"),Dn(610,330,.09,.24,"triangle",.09),Dn(560,300,.08,.16,"triangle",.17);else if(i==="duns")Gs(300,.8,.08,.3*e);else if(i==="water"){Gs(700,.7,.5,.5,0,2400),Gs(1500,.8,.5,.2,.1,500);for(let n=0;n<5;n++)Dn(500+Math.random()*500,1100+Math.random()*500,.07,.08,"sine",.2+n*.08)}else if(i==="out")Gs(500,.6,.2,.25);else if(i==="kanon")Gs(140,.6,.55,.9,0,60),Dn(120,38,.4,.5,"sine"),Gs(900,.5,.18,.3);else if(i==="hopp")Dn(180,620,.22,.22,"sine"),Dn(90,310,.2,.15,"triangle");else if(i==="port")Dn(1200,200,.3,.13,"sine"),Dn(300,1500,.32,.1,"sine",.05);else if(i==="studs"){if(t-Za<.05)return;Za=t,Dn(330,520,.11,.22,"square")}else if(i==="fart"){if(t-Za<.2)return;Za=t,Dn(260,780,.25,.09,"sawtooth")}else i==="rals"?Gs(900,2,.5,.12,0,1800):i==="jubel"?[523,659,784,1047].forEach((n,s)=>{Dn(n,n,.35,.12,"triangle",s*.09)}):i==="klick"&&Dn(700,500,.03,.06,"triangle")}function g1(){if(cd&&Un.state==="running"&&!document.hidden){let i=2600+Math.random()*1800,e=2+Math.floor(Math.random()*5);for(let t=0;t<e;t++)Dn(i*(1+Math.random()*.2),i*(.8+Math.random()*.5),.08+Math.random()*.06,.012,"sine",t*.13)}setTimeout(g1,1800+Math.random()*5200)}var Se=i=>document.querySelector(i),{sin:xn,cos:Fn,PI:qs,min:qn,max:ms,hypot:ji,atan2:T1,abs:pd,random:zi}=Math,xi=(i,e,t)=>qn(t,ms(e,i)),Qi=i=>String(i).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Ys=new URLSearchParams(location.search),Hn={get(i){try{return localStorage.getItem("mg_"+i)}catch{return null}},set(i,e){try{localStorage.setItem("mg_"+i,e)}catch{}}},es=new Dh({canvas:Se("#duk"),antialias:!0,powerPreference:"high-performance"});es.shadowMap.enabled=!0;es.shadowMap.type=go;es.toneMapping=Jl;es.toneMappingExposure=.96;var ts=new Es,wn=new Rn(50,1,.04,950),ja=Ys.has("q")?+Ys.get("q"):Pt?1:0,Vn,wm=[[2,1],[1.5,.7],[1.1,.4],[.8,.15]],Am=()=>{let i=innerWidth,e=innerHeight;es.setPixelRatio(qn(devicePixelRatio||1,wm[ja][0])),es.setSize(i,e,!1),wn.aspect=i/e,wn.fov=i<e?64:50,wn.updateProjectionMatrix()};addEventListener("resize",Am);var Le=null,Ft=null,li=null,il="menu",ko=-1,ln=new Map,Ji=0,gi=.42,_i=2.4,gs=null,VR=new N,ki=0,Ut=null,Xr=!1,Oo=0,x1=0,_d=Date.now()-performance.now(),Ho=null,pm=0,mm=!1,gr=0,Wr={},xr=()=>(_d+performance.now())/1e3%86400,qr=()=>Le?.pl.find(i=>i.id===Ft),gm=()=>li?.local,an=()=>Le.env*9+Le.hole,xs=()=>ii(an()),Tn=i=>li?.send(i),PE=$t(1024,512,(i,e,t)=>{i.fillStyle="#fff",i.fillRect(0,0,e,t);for(let n=1;n<16;n++){let s=Math.round(30*xn(n/16*qs));for(let r=0;r<s;r++){let o=(r+n%2/2)/s*e,a=n/16*t,c=11/xn(n/16*qs),l=i.createRadialGradient(0,0,0,0,0,11);l.addColorStop(0,"#444"),l.addColorStop(.8,"#bbb"),l.addColorStop(1,"#fff"),i.save(),i.translate(o,a),i.scale(c/11,1),i.fillStyle=l,i.beginPath(),i.arc(0,0,11,0,7),i.fill(),i.restore()}}},!1),LE=new It(lt,40,28);function NE(i){let e=new Yt({map:$t(256,128,(t,n,s)=>{t.fillStyle=i,t.fillRect(0,0,n,s),t.fillStyle="rgba(30,30,30,.75)",t.fillRect(0,s/2-3,n,6)}),roughness:.32,clearcoat:.7,clearcoatRoughness:.2,bumpMap:PE,bumpScale:.35});return P(LE,e)}function DE(i){let e=ln.get(i.id);return e&&e.color!==i.color&&(ts.remove(e.m),e.el.remove(),ln.delete(i.id),e=null),e||(e={id:i.id,color:i.color,m:NE(i.color),el:document.createElement("div"),net:[],prev:new N,hits:0,pd:new Map,at:{x:0,y:0,z:0,vx:0,vy:0,vz:0}},e.el.className="namn",Se("#namn").append(e.el),ts.add(e.m),ln.set(i.id,e)),e.el.textContent=i.name,e}var wc=(i,e,t,n)=>{i.at.x=e,i.at.y=t,i.at.z=n,bn(an(),e,t,n,$s);let s=$s.distanceTo(i.prev);if(s>1e-5&&s<.5){ud.set($s.z-i.prev.z,0,i.prev.x-$s.x);let r=ud.length();r>1e-6&&(ud.divideScalar(r),i.m.quaternion.premultiply(UE.setFromAxisAngle(ud,s/lt)))}i.prev.copy($s),i.m.position.copy($s)},$s=new N,ud=new N,UE=new Ct,Xn=new N,Wn=new it,On,_1;function FE(){let i=new yn;i.moveTo(-.055,0),i.lineTo(.055,0),i.quadraticCurveTo(.065,0,.065,.012),i.lineTo(.06,.032),i.lineTo(-.06,.032),i.lineTo(-.065,.012),i.quadraticCurveTo(-.065,0,-.055,0);let e=new jn(i,{depth:.022,bevelSize:.003,bevelThickness:.003,bevelSegments:3}),t=Pe({color:13620440,metalness:1,roughness:.24});Wn.add(P(e,t,0,.004,-.028));let n=new it;n.add(P(new Xt(.0055,.0048,.7,14),t,0,.37,0),P(new Xt(.013,.0105,.25,18),Pe({color:1513498,roughness:.9}),0,.8,0)),n.position.set(-.035,.02,-.015),n.rotation.z=.3,n.rotation.x=-.06,Wn.add(n),Wn.visible=!1,ts.add(Wn),_1=new kn({transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}),On=new Pi(new fi(.013,20).rotateX(-qs/2),_1,16),On.frustumCulled=!1,On.visible=!1,On.renderOrder=3,ts.add(On)}var hd=new Nt,OE=new Be,Rm=i=>.35+(Zx-.35)*i**1.45;function BE(i,e,t){On.visible=t>.02;let n=xs(),s=.25+1.7*t;for(let r=0;r<16;r++){let o=.07+s*r/16,a=i.x+xn(e)*o,c=i.z+Fn(e)*o;bn(an(),a,(n.on(a,c)?n.h(a,c):i.y-lt)+.009,c,hd.position),hd.scale.setScalar(1.15-r*.045),hd.updateMatrix(),On.setMatrixAt(r,hd.matrix),On.setColorAt(r,OE.setHSL(.3-.3*t,.95,.62))}On.instanceMatrix.needsUpdate=On.instanceColor.needsUpdate=!0}function xm(i,e,t){bn(an(),i.x-xn(e)*(lt+.012+t),xs().h(i.x,i.z)+.002+ms(0,t)**2*.35,i.z-Fn(e)*(lt+.012+t),Wn.position),Wn.rotation.y=e+Ei[an()][2],Wn.visible=!0}var md=()=>{let i=qr(),e=ln.get(Ft);return il==="spel"&&Le?.phase==="play"&&i&&!i.done&&e?.b?.rest&&!e.b.done&&!Oo&&ki<=0&&i.s<ps};function w1(i,e,t,n){let s=Rm(t);if(i.b.done=null,Yp(i.b,e,s),i.pd.clear(),i.knock=null,i.simT=xr(),i.hits++,i.last=i.last||[0,0],Tn({t:"hit",h:Le.hole,...n?{as:i.id}:{}}),n)i.m.position.distanceTo(wn.position)<9&&Bi("slag",t*.4);else{Bi("slag",t);let r=qr();r.s++,Md()}}function v1(){let i=ln.get(Ft),e=Ut.a,t=Ut.p;if(Ut=null,On.visible=!1,t<.03){Wn.visible=!1,U1();return}Oo=performance.now();let n=Le.hole,s=ko,r=.06+t*.2,o=()=>{let a=(performance.now()-Oo)/110;if(Le?.hole!==n||s!==ko||Le.phase!=="play"){Oo=0,Wn.visible=!1;return}if(!i.b.rest||i.b.done){Oo=0,Wn.visible=!1;return}if(a<1)xm(i.b,e,r*(1-a*a)),requestAnimationFrame(o);else{let c={...i.b};w1(i,e,t),Se("#tips").hidden=!0,Hn.set("kan",1);let l=performance.now(),u=()=>{let h=(performance.now()-l)/420;h<1&&ko===s?(xm(c,e,-.13*xn(h*qs*.6)),requestAnimationFrame(u)):(Wn.visible=!1,Oo=0)};u()}};o()}var zE=i=>(e,t)=>{let n=i.m.position.distanceTo(wn.position),s=i.id===Ft?1:xi(1.4-n/5,0,.6);s>.05&&Bi(e,t*s*(e==="vagg"?.35:1))},A1=i=>i.id===Ft||i.bot&&Le.host===Ft;function Cm(i,e,t){let n=i.b;n.rest&&(n.rest=!1,n.t=n.mt=n.still=0,i.knock=e,i.simT=t),n.g=n.vy<.3,i.pd.clear(),i.th=null,i.wait=0,i.id===Ft&&Ut&&(Ut=null,gr=0,On.visible=Wn.visible=!1)}function kE(i){let e=i.b;if(!(e.rail||e.rest))for(let t of Le.pl){let n=ln.get(t.id);if(!n||n===i||t.done||!(t.on||t.bot)||!(t.s>0||n.hits)){n&&i.pd.delete(t.id);continue}let s=A1(t),r=s||n.pred?n.b:n.at;if(!r||r.done||r.rail||n.back){i.pd.delete(t.id);continue}let o=ji(r.x-e.x,r.y-e.y,r.z-e.z),a=i.pd.get(t.id);if(i.pd.set(t.id,o),!(a>=lt*2&&o<lt*2)||!s&&!n.pred&&ji(r.vx,r.vz)>.15&&i.id>t.id)continue;let c=Kx(e,r);if(!c)continue;i.pd.set(t.id,lt*2.002),s||(Tn({t:"bump",h:Le.hole,to:t.id,x:r.x,z:r.z,vx:c.x,vy:c.y,vz:c.z,...i.id===Ft?{}:{as:i.id}}),n.pred||(n.b={...Ro(r.x,r.z,xs()),y:r.y,vx:r.vx,vy:r.vy,vz:r.vz},n.pred={x:r.x,y:r.y,z:r.z,t:0},n.net=[]),n.pred.t=0),n.b.vx+=c.x,n.b.vy+=c.y,n.b.vz+=c.z,n.id===Ft&&n.b.rest&&nl("Krock!",`${Le.pl.find(u=>u.id===i.id).name} sk\xF6t p\xE5 din boll`),Cm(n,i.id,i.simT);let l=i.m.position.distanceTo(wn.position);l<9&&Bi("krock",qn(1,c.v/3)*(l<4?1:.5))}}function HE(i,e,t){let n=i.b,s=xr(),r=xs();for((s-i.simT>.3||s<i.simT-1)&&(i.simT=s-.3);i.simT<s&&!n.rest;)Qh(r,n,i.simT),i.simT+=tn;n.rest&&!i.pred.t&&(i.pred.t=t);let o=i.net.at(-1);if(o?.r||e.done||i.pred.t&&t-i.pred.t>1500){let a=o||i.pred;return i.net=[{t:t-130,x:n.x,y:n.y,z:n.z},{t:t+110,x:a.x,y:a.y,z:a.z}],i.pred=null,!1}return wc(i,n.x,n.y,n.z),!0}function _m(i,e){let t=i.b,n=xr();if(t.rest&&!t.done&&!i.back&&Le.phase==="play"&&(i.hits||Le.pl.find(l=>l.id===i.id)?.s)&&Zp(xs(),t,n)&&(t.rest=!0,Cm(i,"hinder",n)),t.rest)return;let s=xr();(s-i.simT>.3||s<i.simT-1)&&(i.simT=s-.3);let r=zE(i),o=xs();for(;i.simT<s&&!t.rest;)Qh(o,t,i.simT,r),i.simT+=tn,kE(i);let a=e?{as:i.id}:{},c=Le.hole;if(t.rest)if(t.done==="hole")Tn({t:"p",h:c,x:t.x,y:t.y,z:t.z,...a}),Tn({t:"hole",h:c,...i.knock?{k:1}:{},...a}),e||GE(i.knock),i.knock=null;else if(t.done&&i.knock){let l=t.done;l==="water"&&vm(i.m.position),e||nl(l==="water"?"Knuffad i vattnet!":"Bortknuffad!","Inget extra slag. Du f\xE5r tillbaka din plats."),i.knock=null,i.back=performance.now()+900}else if(t.done){let l=t.done;l==="water"&&vm(i.m.position),Tn({t:"pen",h:c,w:l,...a}),e||(nl(l==="water"?"Plask!":"Utanf\xF6r banan","Ett extra slag. Du sl\xE5r om fr\xE5n samma plats."),qr().s=qn(ps,qr().s+1),Md()),i.back=performance.now()+(l==="water"?900:700)}else t.done=null,i.knock=null,i.last=[t.x,t.z],Tn({t:"p",h:c,x:t.x,y:t.y,z:t.z,r:1,...a}),Tn({t:"rest",h:c,...a}),e||R1();else(s-(i.sent||0)>.066||s<i.sent)&&(i.sent=s,Tn({t:"p",h:c,x:+t.x.toFixed(3),y:+t.y.toFixed(3),z:+t.z.toFixed(3),...a}))}function VE(i,e){i.back&&performance.now()>i.back&&(i.back=0,i.b=Ro(...i.last||[0,0],xs()),i.b.s0=1,Tn({t:"p",h:Le.hole,x:i.b.x,y:i.b.y,z:i.b.z,r:1,...e?{as:i.id}:{}}),e||R1())}var Im=i=>Jp(xs(),i.x,i.z),R1=()=>{gs=Im(ln.get(Ft).b)},gd=[];function vm(i){let e=new ut,t=60,n=new Float32Array(t*3),s=[];for(let o=0;o<t;o++){n.set([i.x,i.y,i.z],o*3);let a=zi()*6.28,c=zi()*.7;s.push([xn(a)*c,1+zi()*1.4,Fn(a)*c])}e.setAttribute("position",new wt(n,3));let r=new cs(e,new qi({color:14282482,size:.022,transparent:!0,opacity:.9}));r.frustumCulled=!1,ts.add(r),gd.push({m:r,v:s,t:0})}function GE(i){let e=i&&Le.pl.find(s=>s.id===i)?.name;if(e){nl("Inknuffad i h\xE5l!",`Tacka ${e} f\xF6r hj\xE4lpen`),setTimeout(()=>Bi("jubel"),260);return}let t=qr().s,n=t-Do[an()];nl(t===1?"H\xE5l-i-ett!":n<=-2?"Eagle!":n===-1?"Birdie!":n===0?"Par":n===1?"Bogey":`${t} slag`,t===1?"Rakt i koppen p\xE5 f\xF6rsta slaget":`${t} slag p\xE5 par ${Do[an()]}`),(n<0||t===1)&&setTimeout(()=>Bi("jubel"),260)}var WE={1:[14,.085,.16],2:[70,.022,.05],3:[150,.008,.022]};function XE(i,e){if(i.done||e.back||!e.b.rest||e.b.done||i.s>=ps)return;let t=performance.now();e.wait||=t+900+zi()*2600+(e.hits?0:ki*1e3);let[n,s,r]=WE[i.bot],o=xs(),a=kt[an()];if(e.th||(e.th={k:0,best:null}),e.th.k<n){let l=performance.now();for(;e.th.k<n&&performance.now()-l<3;){let u=zi()<.55?Im(e.b):T1(a.cup[0]-e.b.x,a.cup[1]-e.b.z),h=u+(zi()+zi()-1)*(e.th.k<n*.6?.5:2.2),d=zi()**1.1,p=Kp(o,e.b,h,Rm(d),xr()+1),m=p.done==="hole"?-3:p.done?40:jx(o,p.x,p.z);(!e.th.best||m<e.th.best.v)&&(e.th.best={v:m,a:h,pw:d}),e.th.k++}return}if(t<e.wait)return;let c=e.th.best;e.th=null,e.wait=0,w1(e,c.a+(zi()+zi()-1)*s*2,xi(c.pw*(1+(zi()+zi()-1)*r*2),.05,1),!0)}var Rc=!1,vd=[];async function qE(i){Rc=!0;let e=Se("#laddar");e.querySelector("b").textContent=Ha[i],e.querySelector("img").src=`assets/miljo${i}.webp`,e.hidden=!1,await new Promise(t=>setTimeout(t,90));try{await Vn.load(i),es.toneMappingExposure=Vn.exposure,await C1(5e3)}catch(t){console.error(t)}for(Ka=!0,xd=Ac=0,Rc=!1,e.hidden=!0;vd.length&&!Rc;)Pm(vd.shift())}var ym=0,C1=i=>new Promise(e=>{let t=performance.now(),n=()=>!ym||performance.now()-t>i?e():setTimeout(n,60);n()});function Pm(i){if(Rc){vd.push(i);return}if(i.t==="state"&&i.phase!=="lobby"&&i.env!==Vn.env){vd.unshift(i),qE(i.env);return}if(i.t==="joined"){if(Ft=i.id,Ho=i.code,pm=0,bm&&(bm=!1,Tn({t:"env",e:Ws})),!gm()){Hn.set("tok_"+Ho,i.token);try{history.replaceState(null,"","?rum="+Ho)}catch{}}}else if(i.t==="state"){if(!gm()){let t=i.now-performance.now();(pd(t-_d)>250||!y1)&&(_d=t),y1=!0}let e=Le;Le=i;for(let[t,n]of ln)i.pl.some(s=>s.id===t)||(ts.remove(n.m),n.el.remove(),ln.delete(t));i.pl.forEach(DE),i.phase==="lobby"?(ko=-1,tl("lobby")):(i.round!==ko&&YE(e),tl("spel"),Se("#kort").hidden=!(i.phase==="result"||i.phase==="end")&&!zo,i.phase==="result"&&e?.phase==="play"&&(setTimeout(()=>{Le?.phase==="result"&&(Se("#kort").hidden=!1)},1100),Se("#kort").hidden=!0),i.phase==="play"&&e?.phase!=="play"&&(zo=!1,Se("#kort").hidden=!0)),JE()}else if(i.t==="back")Vr=i.pos;else if(i.t==="bump"){let e=Le?.pl.find(s=>s.id===i.id),t=ln.get(i.id),n=t?.b;if(e&&n&&A1(e)&&Le.phase==="play"&&i.h===Le.hole&&!e.done&&!n.done&&!n.rail&&!t.back&&ji(n.x-i.x,n.z-i.z)<.7){let s=n.rest;n.vx+=i.vx,n.vy+=i.vy,n.vz+=i.vz,Cm(t,i.by,xr()),Bi("krock",qn(1,ji(i.vx,i.vz)/3)),i.id===Ft&&s&&nl("Krock!",`${Le.pl.find(r=>r.id===i.by)?.name||"N\xE5gon"} sk\xF6t p\xE5 din boll`)}}else if(i.t==="p"){let e=ln.get(i.id);if(e&&i.h===Le?.hole){if(e.b&&Le.pl.find(t=>t.id===i.id)?.bot&&Le.host===Ft)return;e.net.push({t:performance.now(),x:i.x,y:i.y,z:i.z,r:i.r}),e.net.length>30&&e.net.shift(),i.r&&(e.rest=i),e.seen=!0}}else if(i.t==="s"){let e=Le?.pl.find(t=>t.id===i.id);if(e){if(i.id===Ft&&e.s===i.s)return;if(e.s=i.s,Md(),i.w==="water"&&i.id!==Ft){let t=ln.get(i.id);t&&vm(t.m.position)}}}else if(i.t==="rekord")L1(i);else if(i.t==="chat")jE(i);else if(i.t==="error"){if(i.code==="noroom"){try{history.replaceState(null,"",location.pathname)}catch{}li=null,document.body.classList.remove("bjuden"),Se("#inbjuden").hidden=!0}tl("menu"),Se("#fel").textContent=i.msg,Se("#fel").hidden=!1}}var y1=!1,Vr=null,zo=!1;function YE(){ko=Le.round,Vn.setHole(an());let i=xs();for(let t of ln.values())t.net=[],t.rest=null,t.seen=!1,t.hits=0,t.pred=null,t.knock=null,t.pd.clear(),t.last=[0,0],t.back=0,t.th=null,t.wait=0,t.simT=xr(),t.b=Ro(0,0,i),t.m.scale.setScalar(1);let e=qr();if(Vr&&Vr.h===Le.hole&&e.s){let t=ln.get(Ft);t.last=[Vr.x,Vr.z],t.b=Ro(Vr.x,Vr.z,i)}Vr=null,Ji=Im(ln.get(Ft).b),gs=null,gi=.42,_i=innerWidth<innerHeight?2.9:2.3,ki=e.done?0:2.9,Xr=!1,Ut=null,Oo=0,Wn.visible=On.visible=!1,Se("#banner b").textContent=`${Ha[Le.env]}, bana ${Le.hole+1}`,Se("#banner span").textContent=kt[an()].name,Gr=null,N1();{let t=P1(an());Se("#banner em").textContent=t?`Rekord: ${t.slag} slag, ${t.namn}`:Gn?.on&&Gn.bast?"Inget rekord \xE4n":""}Se("#banner").classList.remove("visa"),Se("#banner").offsetWidth,Se("#banner").classList.add("visa"),U1()}function Sm(i){mm=!1;let e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+location.pathname.replace(/[^/]*$/,"")+"ws");li={send:s=>e.readyState===1&&e.send(JSON.stringify(s)),close:()=>e.close()};let t=li;Se("#vantar").hidden=!1,e.onopen=()=>{Se("#vantar").hidden=!0,li.send(i)},e.onmessage=s=>li===t&&Pm(JSON.parse(s.data));let n=setInterval(()=>t.send({t:"ping"}),2e4);e.onclose=()=>{clearInterval(n),Se("#vantar").hidden=!0,!(mm||li!==t)&&(Ho&&pm++<12?(Se("#vantar").hidden=!1,Se("#vantar").textContent="Kopplar upp igen\u2026",setTimeout(()=>li===t&&Sm({t:"join",code:Ho,name:el().name,color:el().color,token:Hn.get("tok_"+Ho)}),qn(5e3,600*pm))):(tl("menu"),Se("#fel").textContent="Det gick inte att n\xE5 servern. V\xE4nta en halv minut och f\xF6rs\xF6k igen, den kan beh\xF6va vakna.",Se("#fel").hidden=!1))}}var Gn=null,Gr=null,Lm=async()=>{if(!window.PROV){try{let i=await fetch("api/statistik");i.ok?Gn=await i.json():Gn={on:!0,fel:!0}}catch{Gn=Gn||null}Se("#rekord").hidden=!Gn?.on,I1()}},I1=()=>{for(let i of document.querySelectorAll(".miljo button")){let e=i.querySelector("small"),t=Gn?.rundor?.find(n=>n.env===+i.dataset.e);e&&(e.hidden=!Gn?.rundor,e.classList.toggle("tom",!t),e.innerHTML=t?`<span>${Qi(t.namn)}</span><b>${t.slag} slag</b>`:"Inget rekord \xE4n")}},P1=i=>Gn?.bast?.[i];function L1(i){Gr={...i,g:i.env*9+i.bana},Gn?.on&&((Gn.bast||={})[Gr.g]={namn:i.namn,slag:i.slag,tid:new Date().toISOString()}),il==="spel"&&Le?.phase!=="play"&&Nm(),N1(),setTimeout(()=>Bi("jubel"),500)}var N1=()=>{let i=Se("#nyrekord"),e=Gr&&Le&&Gr.g===an();i.hidden=!e,e&&(i.textContent=`${Gr.forst?"F\xF6rsta rekordet p\xE5 banan":"Nytt banrekord"}: ${Gr.namn}, ${Gr.slag} slag`)},S1=i=>window.PROV||!Gn?.on?Promise.resolve({}):fetch("api/resultat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(i)}).then(e=>e.ok?e.json():{}).catch(()=>({})),Bo=0,$E=i=>new Date(i).toLocaleDateString("sv-SE",{day:"numeric",month:"short",year:"numeric"});async function ZE(){Se("#rekordbok").hidden=!1,Bo=Ws,Mm(),await Lm(),Mm()}function Mm(){yd("#miljo3",Bo);let i=Gn?.on&&Gn.bast;if(Se("#rekinfo").hidden=!!i,Se("#rekinfo").textContent=Gn?.fel?"Statistiken g\xE5r inte att h\xE4mta just nu. F\xF6rs\xF6k igen om en stund.":"H\xE4mtar rekorden\u2026",Se("#rekdel").hidden=!i,!i)return;Se("#rektab").innerHTML=`<thead><tr><th>Bana</th><th>Par</th><th>Slag</th><th>Rekord av</th><th class="dat">Datum</th></tr></thead><tbody>${KE(Bo).map((o,a)=>{let c=P1(Bo*9+a);return`<tr><th>${a+1}. ${Qi(kt[Bo*9+a].name)}</th><td>${o}</td><td class="${c?c.slag===1?"ett":c.slag<o?"under":"":""}"><span>${c?c.slag:"\u2013"}</span></td><td>${c?Qi(c.namn):""}</td><td class="dat">${c?$E(c.tid):""}</td></tr>`}).join("")}</tbody>`;let e=Gn.rundor.filter(o=>o.env===Bo);Se("#rekrundor").innerHTML=e.length?e.map(o=>`<li><span>${Qi(o.namn)}</span><b>${o.slag} slag</b></li>`).join(""):'<li style="list-style:none;margin-left:-22px">Ingen har spelat hela rundan \xE4n</li>';let t=(Se("#mittnamn").value.trim()||"").toLowerCase(),n=Gn.spelare,s=n.slice(0,8),r=n.find(o=>o.namn.toLowerCase()===t);r&&!s.includes(r)&&s.push(r),Se("#rekspelare").innerHTML=s.length?`<thead><tr><th>Spelare</th><th>Rekord</th><th>H\xE5l-i-ett</th><th>Rundor</th></tr></thead><tbody>${s.map(o=>`<tr class="${o===r?"jag":""}"><th>${Qi(o.namn)}</th><td>${o.rekord}</td><td>${o.ett}</td><td>${o.rundor}</td></tr>`).join("")}</tbody>`:""}var KE=i=>Do.slice(i*9,i*9+9);function M1(i,e){let t=new ld("SOLO",null);t.env=Ws,t.onHole=(r,o,a,c)=>S1({namn:r.name,env:o,bana:a,slag:c}).then(l=>l.rekord&&L1(l.rekord)),t.onRound=(r,o,a)=>S1({namn:r.name,env:o,runda:a}),li={local:!0,send:r=>t.handle(s.player,JSON.parse(JSON.stringify(r))),close:()=>{for(let r in t.timers)clearTimeout(t.timers[r]);s.room=null,t.pl=[]}};let n=li,s={send:r=>setTimeout(()=>li===n&&Pm(JSON.parse(r)),0)};t.join(s,el());for(let r=0;r<i;r++)li.send({t:"bot",lv:e});li.send({t:"start"})}var el=()=>({name:(Se("#mittnamn").value.trim()||"Spelare").slice(0,14),color:D1||Hn.get("farg")||Hr[1]}),D1;function dd(){mm=!0,Tn({t:"leave"}),li?.close(),li=null,Le=null,Ft=null,Ho=null,ko=-1,Lm();for(let i of ln.values())ts.remove(i.m),i.el.remove();ln.clear(),Wn.visible=!1,On&&(On.visible=!1);try{history.replaceState(null,"",location.pathname)}catch{}document.body.classList.remove("bjuden"),Se("#inbjuden").hidden=!0,tl("menu")}var tl=i=>{il=i,document.body.dataset.v=i;for(let e of document.querySelectorAll("[data-in]"))e.hidden=e.dataset.in!==i;i!=="spel"&&(Se("#kort").hidden=!0,zo=!1)},bm=!1,b1,nl=(i,e)=>{let t=Se("#sag");t.querySelector("b").textContent=i,t.querySelector("span").textContent=e||"",t.classList.remove("visa"),t.offsetWidth,t.classList.add("visa"),clearTimeout(b1),b1=setTimeout(()=>t.classList.remove("visa"),2300)},U1=()=>{Se("#tips").hidden=!!Hn.get("kan")},F1=i=>i>0?"+"+i:i===0?"\xB10":"\u2212"+-i,Sd=i=>`<i class="boll" style="--c:${i}"></i>`;function Md(){if(!Le||il!=="spel")return;let i=qr();Se("#bana").innerHTML=`<b>${Le.hole+1}</b><span>${Qi(kt[an()].name)}<small>Par ${Do[an()]}</small></span>`,Se("#slag").innerHTML=i?`<b>${i.s}</b><small>slag</small>`:"",Se("#spelare").innerHTML=Le.pl.length<2?"":[...Le.pl].sort((e,t)=>wi(e,Le.env)[1]-wi(t,Le.env)[1]).map(e=>`<li class="${e.on?"":"borta"}">${Sd(e.color)}<span>${Qi(e.name)}</span><em>${e.done?(e.holed?"i h\xE5l, ":"")+e.s:e.s||"\u2013"}</em><strong>${wi(e,Le.env)[2]?F1(wi(e,Le.env)[1]):""}</strong></li>`).join("")}function JE(){Md();let i=Le.host===Ft;Le.phase==="lobby"&&(Se("#kod").textContent=Le.code,Se("#lista").innerHTML=Le.pl.map(e=>`<li>${Sd(e.color)}<span>${Qi(e.name)}${e.id===Le.host?" <small>startar rundan</small>":e.bot?` <small>dator, ${["","l\xE4tt","normal","sv\xE5r"][e.bot]}</small>`:""}</span>${i&&e.bot?`<button data-un="${e.id}" aria-label="Ta bort ${Qi(e.name)}">Ta bort</button>`:""}</li>`).join(""),Se("#vardrad").hidden=Se("#kor").hidden=!i,Se("#vantastart").hidden=i,Se("#plusbot").disabled=Le.pl.length>=8,yd("#miljo2",Le.env,!i)),(Le.phase==="play"||Le.phase==="result"||Le.phase==="end")&&Nm()}var Tc=()=>Do.slice(Le.env*9,Le.env*9+9);function Nm(){let i=[...Le.pl].filter(s=>s.on||wi(s,Le.env)[2]).sort((s,r)=>wi(s,Le.env)[1]-wi(r,Le.env)[1]||wi(s,Le.env)[0]-wi(r,Le.env)[0]),e=Le.host===Ft,t=Le.phase==="end",n=i.filter(s=>wi(s,Le.env)[1]===wi(i[0],Le.env)[1]);Se("#korttitel").textContent=t?i.length<2?`Rundan klar p\xE5 ${wi(i[0],Le.env)[0]} slag`:n.length>1?`Delad seger: ${n.map(s=>s.name).join(" och ")}`:n[0].id===Ft?"Du vann!":`${n[0].name} vann!`:Le.phase==="result"?`Bana ${Le.hole+1} klar`:"Po\xE4ngkort",Se("#tabell").innerHTML=`<thead><tr><th>Bana</th>${Tc().map((s,r)=>`<th class="${r===Le.hole?"nu":""}">${r+1}</th>`).join("")}<th>Slag</th><th>+/\u2212</th></tr><tr class="par"><th>Par</th>${Tc().map(s=>`<td>${s}</td>`).join("")}<td>${Tc().reduce((s,r)=>s+r)}</td><td></td></tr></thead><tbody>${i.map(s=>{let r=wi(s,Le.env);return`<tr class="${s.id===Ft?"jag":""}"><th>${Sd(s.color)}${Qi(s.name)}</th>${s.sc.map((o,a)=>`<td class="${o==null?"":o===1?"ett":o<Tc()[a]?"under":o>Tc()[a]?"over":""}"><span>${o??""}</span></td>`).join("")}<td><b>${r[0]||""}</b></td><td><b>${r[2]?F1(r[1]):""}</b></td></tr>`}).join("")}</tbody>`,Se("#nasta").hidden=!(Le.phase==="result"&&e),Se("#igen").hidden=Se("#byt").hidden=!(t&&e),Se("#lamna").hidden=!t,Se("#stang").hidden=Le.phase!=="play",Se("#korttext").textContent=t&&!e?"Den som startade rundan kan k\xF6ra en ny.":""}function jE(i){let e=document.createElement("p");for(e.innerHTML=`${Sd(i.color)}<b>${Qi(i.name)}</b> ${Qi(i.s)}`,Se("#prat").append(e);Se("#prat").children.length>5;)Se("#prat").firstChild.remove();setTimeout(()=>e.classList.add("gammal"),9e3)}var Ws=xi(+(Hn.get("env")||0)||0,0,4),yd=(i,e,t)=>{let n=Se(i);n.children.length||(n.innerHTML=Ha.map((s,r)=>`<button type="button" data-e="${r}"><i><img src="assets/miljo${r}.webp" alt="" width="240" height="160"><span>${s}</span></i><small></small></button>`).join("")),I1();for(let s of n.children){let r=+s.dataset.e===e;r&&s.getAttribute("aria-pressed")!=="true"&&n.scrollTo({left:s.offsetLeft-n.offsetLeft-60,behavior:"smooth"}),s.setAttribute("aria-pressed",r),s.disabled=!!t}},pn=(i,e)=>Se(i).addEventListener("click",t=>{Ec(),Bi("klick"),e(t)});function QE(){Se("#mittnamn").value=Hn.get("namn")||"",Se("#mittnamn").addEventListener("change",()=>Hn.set("namn",Se("#mittnamn").value.trim()));let i=()=>{let m=el().color;Se("#farger").innerHTML=Hr.map((x,f)=>`<button style="--c:${x}" data-c="${x}" class="${x===m?"vald":""}" aria-label="Boll ${["vit","orange","gul","rosa","bl\xE5","lila","turkos","r\xF6d"][f]}" aria-pressed="${x===m}"></button>`).join("")};i(),Se("#farger").addEventListener("click",m=>{let x=m.target.dataset?.c;x&&(Hn.set("farg",x),D1=x,i())});let e=+(Hn.get("lv")||2),t=+(Hn.get("nb")||2);Lm(),pn("#rekord",ZE),pn("#rekstang",()=>Se("#rekordbok").hidden=!0),Se("#miljo3").addEventListener("click",m=>{let x=m.target.closest("button");x&&(Bo=+x.dataset.e,Mm(),Bi("klick"))}),yd("#miljo",Ws),Se("#miljo").addEventListener("click",m=>{let x=m.target.closest("button");x&&(Ws=+x.dataset.e,Hn.set("env",Ws),yd("#miljo",Ws),Ec(),Bi("klick"))}),Se("#miljo2").addEventListener("click",m=>{let x=m.target.closest("button");x&&(Ws=+x.dataset.e,Hn.set("env",Ws),Tn({t:"env",e:Ws}),Bi("klick"))});let n=(m,x,f)=>{let g=()=>{for(let _ of Se(m).querySelectorAll("button"))_.setAttribute("aria-pressed",+_.dataset.v===x())};Se(m).addEventListener("click",_=>{let S=_.target.dataset?.v;S&&(f(+S),g())}),g()};n("#niva",()=>e,m=>{e=m,Hn.set("lv",m)}),n("#antal",()=>t,m=>{t=m,Hn.set("nb",m)}),pn("#sjalv",()=>M1(0)),pn("#dator",()=>{Se("#botval").hidden=!Se("#botval").hidden}),pn("#korbot",()=>M1(t,e)),pn("#skapa",()=>{Se("#fel").hidden=!0,bm=!0,Sm({t:"create",...el()})}),Se("#gamed").addEventListener("submit",m=>{m.preventDefault(),Ec();let x=Se("#kodfalt").value.trim();x&&Sm({t:"join",code:x,...el(),token:Hn.get("tok_"+x.toUpperCase())})}),pn("#kopiera",async()=>{let m=location.origin+location.pathname+"?rum="+Le.code;try{Pt&&navigator.share?await navigator.share({title:"Minigolf",text:"H\xE4ng med p\xE5 minigolf!",url:m}):(await navigator.clipboard.writeText(m),Se("#kopiera").textContent="L\xE4nken \xE4r kopierad",setTimeout(()=>Se("#kopiera").textContent="Kopiera l\xE4nk",2200))}catch(x){x.name!=="AbortError"&&(Se("#lank").hidden=!1,Se("#lank").value=m,Se("#lank").select())}}),pn("#plusbot",()=>Tn({t:"bot",lv:+Se("#botniva").value})),Se("#lista").addEventListener("click",m=>{let x=m.target.dataset?.un;x&&Tn({t:"unbot",id:x})}),pn("#kor",()=>Tn({t:"start"})),pn("#utlobby",dd),pn("#nasta",()=>Tn({t:"next"})),pn("#igen",()=>Tn({t:"start"})),pn("#byt",()=>gm()?dd():Tn({t:"lobby"})),pn("#lamna",dd),pn("#stang",()=>{zo=!1,Se("#kort").hidden=!0}),pn("#bkort",()=>{zo=!zo,Le.phase==="play"&&(Nm(),Se("#kort").hidden=!zo)}),pn("#bover",()=>{Xr=!Xr,ki=0});let s=Hn.get("ljud")!=="0",r=()=>{m1(s),Se("#bljud").setAttribute("aria-pressed",s),Se("#bljud").title=s?"St\xE4ng av ljudet":"Sl\xE5 p\xE5 ljudet"};r(),pn("#bljud",()=>{s=!s,Hn.set("ljud",s?1:0),r()}),pn("#bmeny",()=>{Se("#slut").hidden=!1}),pn("#nej",()=>Se("#slut").hidden=!0),pn("#ja",()=>{Se("#slut").hidden=!0,dd()}),pn("#bchat",()=>{let m=Se("#skriv");m.hidden=!m.hidden,m.hidden||Se("#rad").focus()}),Se("#skriv").addEventListener("submit",m=>{m.preventDefault();let x=Se("#rad").value.trim();x&&Tn({t:"chat",s:x}),Se("#rad").value="",Se("#skriv").hidden=!0,Se("#rad").blur()}),window.PROV&&(Se("#online").hidden=!0,Se("#provtext").hidden=!1);let o=Se("#duk"),a=new Map,c=null,l,u,h=0,d=(m,x)=>{let f=ln.get(Ft);if(!f)return!1;Xn.copy(f.m.position).project(wn);let g=(Xn.x+1)/2*innerWidth,_=(1-Xn.y)/2*innerHeight;return Xn.z<1&&ji(m-g,x-_)<ms(64,qn(innerWidth,innerHeight)*.11)};o.addEventListener("pointerdown",m=>{Ec();try{o.setPointerCapture(m.pointerId)}catch{}if(a.set(m.pointerId,[m.clientX,m.clientY]),document.activeElement?.blur?.(),ki>0){ki=0;return}if(a.size===2){c==="sikta"&&(Ut=null,On.visible=Wn.visible=!1),c="zoom";let[x,f]=[...a.values()];h=ji(x[0]-f[0],x[1]-f[1]);return}l=m.clientX,u=m.clientY,md()&&!Xr&&m.button===0&&d(l,u)?(c="sikta",gs=null,Ut={a:Ji,p:0}):c="snurra"}),o.addEventListener("pointermove",m=>{let x=a.get(m.pointerId);if(!x){o.style.cursor=md()&&d(m.clientX,m.clientY)?"grab":"";return}let f=m.clientX-x[0],g=m.clientY-x[1];if(a.set(m.pointerId,[m.clientX,m.clientY]),c==="zoom"&&a.size>1){let[_,S]=[...a.values()],v=ji(_[0]-S[0],_[1]-S[1]);_i=xi(_i*h/v,.7,7),h=v}else if(c==="snurra")gs=null,Ji-=f*.0055,gi=xi(gi+g*.004,.1,1.35);else if(c==="sikta"&&Ut){let _=m.clientX-l,S=m.clientY-u,v=ji(_,S),E=xi(qn(innerWidth,innerHeight)*.42,130,300);if(Ut.p=xi((v-10)/E,0,1),v>10){let M=Ji;Ut.a=T1(xn(M)*S+Fn(M)*_,Fn(M)*S-xn(M)*_)}}});let p=m=>{a.delete(m.pointerId)&&(c==="sikta"&&Ut&&(m.type==="pointerup"?v1():(Ut=null,On.visible=Wn.visible=!1)),a.size?c==="zoom"&&(c="vila"):c=null)};o.addEventListener("pointerup",p),o.addEventListener("pointercancel",p),o.addEventListener("wheel",m=>{m.preventDefault(),_i=xi(_i*(1+xi(m.deltaY,-100,100)*.0012),.7,7)},{passive:!1}),o.addEventListener("contextmenu",m=>m.preventDefault()),addEventListener("keydown",m=>{if(!/INPUT|SELECT/.test(m.target.tagName)){if(m.key==="Escape"&&Ut&&(Ut=null,gr=0,c=null,On.visible=Wn.visible=!1),m.key===" "&&il==="spel"){if(m.preventDefault(),m.repeat)return;m.target.tagName==="BUTTON"&&m.target.blur(),ki>0?ki=0:md()&&(gs=null,gr=performance.now(),Ut={a:Ji,p:0})}/^Arrow/.test(m.key)&&(Wr[m.key]=1,m.preventDefault())}}),addEventListener("keyup",m=>{delete Wr[m.key],m.key===" "&&gr&&(gr=0,Ut&&v1())}),addEventListener("blur",()=>{for(let m in Wr)delete Wr[m]})}var hm=performance.now(),E1=zi()*100,xd=0,Ac=0,Xs=new N,Qa=new N,En=new N,dm=new N,Ka=!0,eT=[[2,[2.4,1.3,.2],[-.2,.5,3.6]],[8,[2.6,1.9,2.2],[0,.5,6]],[5,[-2.6,1.1,1.2],[.5,0,4]],[4,[1.9,.8,.9],[0,.35,3.5]],[3,[2.4,1.2,2.2],[0,.2,5]]],tT=Ys.has("test"),Em=1,nT=[eT,[[10,[2.6,1.5,-1.5],[-.6,1.3,4]],[17,[-3.6,1.6,-2.5],[0,1.3,4]],[12,[2.7,1.5,.4],[-.2,.6,3.6]]],[[26,[3.2,1.5,.5],[-.5,1.6,5]],[19,[2.8,1.7,-1.5],[-1,1.6,4]],[22,[2.8,1.3,.2],[0,.8,3.8]]],[[34,[3,1.3,-1.5],[-1,1.5,5]],[28,[3.2,1.9,-1.8],[0,.8,3.6]],[33,[2.7,1.2,-.4],[0,.9,3.5]]],[[44,[3.4,2.2,8.6],[-.5,1.9,2]],[39,[3.4,2.4,-.4],[0,.9,4]],[41,[2.6,1.1,-1.5],[-1.5,1.6,5]]]];function O1(i){if(requestAnimationFrame(O1),Rc){hm=i;return}let e=qn(.1,(i-hm)/1e3);hm=i,B1(e,i),Vn.update(xr(),wn),!tT||Em>0?(Em--,es.render(ts,wn)):ts.updateMatrixWorld(),!Ys.has("q")&&document.visibilityState==="visible"&&(xd++,Ac+=e,Ac>3&&(xd/Ac<36&&ja<3&&(ja++,Am(),Vn.density(wm[ja][1]),ja===2&&(es.userData={lowShadow:!0},Vn.sun.shadow.mapSize.setScalar(1024),Vn.sun.shadow.map?.dispose(),Vn.sun.shadow.map=null)),xd=Ac=0))}function B1(i,e){for(let f=gd.length-1;f>=0;f--){let g=gd[f],_=g.m.geometry.attributes.position;g.t+=i,g.v.forEach((S,v)=>{S[1]-=6*i,_.setXYZ(v,_.getX(v)+S[0]*i,_.getY(v)+S[1]*i,_.getZ(v)+S[2]*i)}),_.needsUpdate=!0,g.m.material.opacity=.9*(1-g.t),g.t>1&&(ts.remove(g.m),g.m.geometry.dispose(),gd.splice(f,1))}if(il!=="spel"||!Le){Vo.visible=!1,Ti.w.value=0,Ti.b.value.set(0,-99,0),E1+=i;let f=nT[Vn.env],g=E1/11,_=Math.floor(g)%f.length,S=g%1,[v,E,M]=f[_];Vn.setHole(v);let y=(S-.5)*.5,b=Fn(y),C=xn(y),w=E[0]-M[0],D=E[2]-M[2];bn(v,M[0]+w*b+D*C,E[1]+xn(S*3)*.12,M[2]-w*C+D*b,wn.position);let z=innerWidth>innerHeight&&innerWidth>800;bn(v,...M,Qa),wn.lookAt(Qa),z&&wn.rotateY(.2),document.body.style.setProperty("--dip",xi(1-qn(S,1-S)*16,0,1)),Ka=!0;return}document.body.style.setProperty("--dip",0);let t=kt[an()],n=xs(),s=qr(),r=ln.get(Ft);if(!s||!r)return;let o=Le.host===Ft;for(let f of Le.pl){let g=ln.get(f.id),_=f.id===Ft||f.bot&&o;if(g.b||(g.b=Ro(0,0,n)),_){if(f.bot&&g.net.length){let M=g.net.at(-1);g.net=[],g.last=[M.x,M.z],g.b=Ro(M.x,M.z,n)}Le.phase==="play"?(_m(g,!!f.bot),VE(g,!!f.bot),f.bot&&XE(f,g)):g.b.rest||_m(g,!!f.bot),wc(g,g.b.x,g.b.y,g.b.z)}else if(!(g.pred&&HE(g,f,e))){let M=g.net,y=e-130,b=g.at.x,C=g.at.y,w=g.at.z;for(;M.length>2&&M[1].t<y;)M.shift();if(M.length>1){let k=xi((y-M[0].t)/ms(1,M[1].t-M[0].t),0,1),G=ji(M[1].x-M[0].x,M[1].z-M[0].z)>1.2?1:k;wc(g,M[0].x+(M[1].x-M[0].x)*G,M[0].y+(M[1].y-M[0].y)*G,M[0].z+(M[1].z-M[0].z)*G)}else M[0]?wc(g,M[0].x,M[0].y,M[0].z):wc(g,0,lt+n.h(0,0),0);let D=g.at,z=1/ms(i,.004),F=ji(D.x-b,D.z-w)>.4;D.vx=F?0:D.vx*.5+(D.x-b)*z*.5,D.vy=0,D.vz=F?0:D.vz*.5+(D.z-w)*z*.5}let S=f.id===Ft||f.on&&(f.s>0||g.seen)&&!(f.done&&!f.holed&&(!_||g.b.rest));g.m.visible=S;let v=g.b.done==="hole"&&_,E=S&&f.id!==Ft&&!f.done;E&&(Xn.copy(g.m.position),Xn.y+=.09,Xn.project(wn),E=Xn.z<1&&pd(Xn.x)<1&&pd(Xn.y)<1&&g.m.position.distanceTo(wn.position)<9,E&&(g.el.style.transform=`translate(-50%,-100%) translate(${(Xn.x+1)/2*innerWidth}px,${(1-Xn.y)/2*innerHeight}px)`)),g.el.hidden=!E}if(t.car){let f=null;for(let g of Le.pl){let _=ln.get(g.id);_?.b?.rail&&(f=[_.b.x,_.b.y,_.b.z])}t.car.userData.b=f}let a=Vn.hole(an()).flag,c=9;for(let f of Le.pl){let g=ln.get(f.id);g?.m.visible&&!(f.done&&(!g.b||g.b.rest))&&(bn(an(),t.cup[0],0,t.cup[1],Xn),c=qn(c,ji(g.m.position.x-Xn.x,g.m.position.z-Xn.z)))}if(a.userData.y??=a.position.y,a.position.y+=((c<.9?.75:0)+a.userData.y-a.position.y)*qn(1,i*5),gr&&Ut){let f=(e-gr)/1500%2;Ut.p=f>1?2-f:f}if(Wr.ArrowLeft&&(Ji+=i*1.3,gs=null),Wr.ArrowRight&&(Ji-=i*1.3,gs=null),Wr.ArrowUp&&(gi=xi(gi+i,.1,1.35)),Wr.ArrowDown&&(gi=xi(gi-i,.1,1.35)),gr&&Ut&&(Ut.a=Ji),Ut&&(md()?(BE(r.b,Ut.a,Ut.p),xm(r.b,Ut.a,.015+Ut.p*.2)):(Ut=null,On.visible=Wn.visible=!1)),Se("#kraft").style.setProperty("--k",Ut?Ut.p:0),Se("#kraft").hidden=!Ut,gs!=null&&oT()){let f=(gs-Ji)%(2*qs);f>qs&&(f-=2*qs),f<-qs&&(f+=2*qs),Ji+=f*qn(1,i*4),pd(f)<.005&&(gs=null)}let l=r;if(s.done&&Le.phase==="play"&&r.b.rest){let f=Le.pl.filter(g=>!g.done&&g.on&&g.id!==Ft).map(g=>ln.get(g.id));f.length&&(l=f.find(g=>!g.b?.rest)||f.find(g=>g.id===x1)||f[0]),x1=l.id}let u=Ei[an()][2],h=n.box,d=Ji+u,p=innerWidth<innerHeight;if(En.copy(l.m.position),En.y+=.06,Xr){bn(an(),(h[0]+h[2])/2,0,(h[1]+h[3])/2,En);let f=ms(h[3]-h[1],(h[2]-h[0])*(p?2:1.2));Xs.set(En.x-xn(d)*f*.45,En.y+f*(p?1.15:.95),En.z-Fn(d)*f*.45)}else Xs.set(En.x-xn(d)*Fn(gi)*_i,En.y+xn(gi)*_i,En.z-Fn(d)*Fn(gi)*_i),Qa.set(xn(d),0,Fn(d)),En.addScaledVector(Qa,_i*.22),Xs.y=ms(Xs.y,.32);if(ki>0){ki-=i;let f=xi(1-ki/2.6,0,1),g=f*f*(3-2*f);bn(an(),t.cup[0]+1.1*(1-g),1.35+t.h(...t.cup),t.cup[1]+1.5,$s),bn(an(),t.cup[0],t.h(...t.cup),t.cup[1]-.6,Xn),$s.lerp(Xs,g),$s.y+=xn(g*qs)*([2,8,10,12,17,28,33,44].includes(an())?2.2:.9),Xs.copy($s),En.lerpVectors(Xn,En,g),Ka=!0}rT(l,i,d,t,n),dm.distanceTo(En)>3.5&&(Ka=!0);let m=Ka?1:1-Math.exp(-i*(Xr?5:11));wn.position.lerp(Xs,m),dm.lerp(En,m),Ka=!1,wn.lookAt(dm);let x=Le.deadline&&Le.phase!=="end"?ms(0,Math.ceil((Le.deadline-(_d+e))/1e3)):0;Se("#tid").hidden=!(x&&Le.phase==="play"),x&&(Se("#tid").textContent=`${x} s kvar`,Le.phase==="result"&&(Se("#nasta").textContent=`N\xE4sta bana (${x})`,Se("#korttext").textContent=Le.host===Ft?"":`N\xE4sta bana om ${x}`))}var Ja=0,fm=0,Tm=0,iT=0,fd=new Kl,Fo=new N,z1=new Tr({map:$t(128,128,i=>{i.lineWidth=9,i.strokeStyle="rgba(15,36,25,.75)",i.beginPath(),i.arc(64,64,50,0,7),i.stroke(),i.lineWidth=5,i.strokeStyle="#fff",i.beginPath(),i.arc(64,64,50,0,7),i.stroke()}),depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1}),Vo=new oo(z1);Vo.renderOrder=20;Vo.visible=!1;ts.add(Vo);var sT=(i,e,t,n,s)=>{let r=n-Ei[an()][2],o=-xn(r)*Fn(s),a=-Fn(r)*Fn(s),c=xn(s),l=qn(_i,3.2);for(let u=.05;u<l;u+=u<.5?.035:.09){let h=t.x+o*u,d=t.z+a*u,p=t.y+c*u;if(i.on(h,d)&&p<i.h(h,d)+.012)return!0;let x=i.cell(h,d);if(x)for(let f of x.w){if(f[4]>.6)continue;let g=f[2]-f[0],_=f[3]-f[1],S=xi(((h-f[0])*g+(d-f[1])*_)/(g*g+_*_||1),0,1),v=f[0]+g*S,E=f[1]+_*S;if(ji(v-h,E-d)<.1&&p<e.h(v,E)+f[4]+.015)return!0}}return!1};function rT(i,e,t,n,s){let r=i.at,o=Xr||ki>0;if(iT++%5===0){if(o)fm=0;else{let l=gi;for(;l<1.4&&sT(s,n,r,t,l);)l+=.06;fm=l>=1.4?1.4-gi:l-gi}let c=!1;if(!o&&i.m.visible)for(let[l,u]of[[0,0],[0,.024],[.026,0],[-.026,0]]){Fo.copy(i.m.position),Fo.x-=Fn(t)*l,Fo.z+=xn(t)*l,Fo.y+=u,Fo.sub(wn.position);let h=Fo.length();if(h<.3)break;if(fd.set(wn.position,Fo.divideScalar(h)),fd.near=.04,fd.far=h-.036,fd.intersectObjects(Vn.solid,!1).some(d=>d.object.visible)){c=!0;break}}Tm=c?1:0}if(Ja+=(fm-Ja)*qn(1,e*6),Ja>.005&&!o){let c=gi+Ja;En.copy(i.m.position),En.y+=.06,Xs.set(En.x-xn(t)*Fn(c)*_i,En.y+xn(c)*_i,En.z-Fn(t)*Fn(c)*_i),Qa.set(xn(t),0,Fn(t)),En.addScaledVector(Qa,_i*.22*ms(0,1-Ja)),Xs.y=ms(Xs.y,.32)}Ti.b.value.copy(i.m.position),Ti.r.value=Xr?.5:.17,Ti.w.value+=(Tm-Ti.w.value)*qn(1,e*9);let a=Ti.w.value>.25&&i.m.visible&&!i.b?.done;Vo.visible=a,a&&(Vo.position.copy(i.m.position),Vo.scale.setScalar(ms(.1,wn.position.distanceTo(i.m.position)*.05)),z1.opacity=qn(1,Ti.w.value))}var oT=()=>!Ut&&!gr;(async()=>{Am(),za.onStart=()=>ym=1,za.onProgress=(i,e,t)=>Se("#stapel")?.style.setProperty("--k",e/Math.max(t,34)),await document.fonts.load("700 20px Familjen").catch(()=>{}),await new Promise(i=>setTimeout(i,30)),za.onLoad=()=>ym=0;try{Vn=f1(ts,es),await Vn.load(Ys.has("env")?+Ys.get("env"):0),es.toneMappingExposure=Vn.exposure}catch(i){console.error(i),Se("#ladd p").textContent="Spelet gick inte att ladda. Ladda om sidan och prova igen.";return}FE(),Vn.density(wm[ja][1]),await C1(9e3),QE(),tl("menu"),Ys.get("rum")&&!window.PROV&&(Se("#kodfalt").value=Ys.get("rum"),document.body.classList.add("bjuden"),Se("#inbjuden").hidden=!1,Se("#inbjuden").textContent=`Du \xE4r bjuden till runda ${Ys.get("rum").slice(0,5).toUpperCase()}. Skriv ditt namn och tryck p\xE5 G\xE5 med.`),requestAnimationFrame(O1),Se("#ladd").classList.add("klar"),setTimeout(()=>Se("#ladd").remove(),700),Ys.has("test")&&(window.G={draw:()=>Em=1,balls:ln,get st(){return Le},get me(){return Ft},tick:B1,simulate:Kp,track:ii,clock:xr,power:Rm,get cam(){return wn},set:(i,e,t)=>{Ji=i,gi=e,_i=t,gs=null},skip:()=>ki=0,W:Vn,rend:es,goal:Jp,HOLES:kt,gh:an,send:Tn,run:_m,KUT:Ti,get lift(){return Ja},get hid(){return Tm},poke:Zp})})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
