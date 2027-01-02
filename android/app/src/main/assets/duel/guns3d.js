(()=>{var Vd=0,Dh=1,Hd=2;var Do=1,El=2,Er=3,ls=0,nn=1,Le=2,Is=0,Cr=1,Hi=2,Nh=3,Uh=4,Cl=5;var Ps=100,Wd=101,qd=102,Xd=103,Yd=104,Zd=200,No=201,Jd=202,Kd=203,Fh=204,Rr=205,$d=206,Qd=207,jd=208,tf=209,ef=210,nf=211,sf=212,rf=213,of=214,qa=0,Xa=1,Ya=2,lr=3,Za=4,Ja=5,Ka=6,$a=7,Rl=0,af=1,lf=2,zn=0,Oh=1,Bh=2,zh=3,Uo=4,kh=5,Gh=6,Vh=7,vh="attached",cf="detached",Hh=300,Wi=301,cs=302,Fo=303,Oo=304,oi=1e3,yi=1001,Qa=1002,Ge=1003,Il=1004;var Wh=1005;var en=1006,hf=1007;var qi=1008;var ln=1009,qh=1010,Xh=1011,Ir=1012,Pl=1013,hi=1014,_n=1015,An=1016,Ll=1017,Dl=1018,Ls=1020,Yh=35902,Zh=35899,Jh=1021,Kh=1022,$n=1023,Mi=1026,bi=1027,Pr=1028,Nl=1029,hs=1030,Ul=1031;var Fl=1033,Bo=33776,zo=33777,ko=33778,Go=33779,Ol=35840,Bl=35841,zl=35842,kl=35843,Gl=36196,Vl=37492,Hl=37496,Wl=37488,ql=37489,Vo=37490,Xl=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,$l=37812,Ql=37813,jl=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,hc=36283,uc=36284,Ho=36285,dc=36286;var io=2300,ja=2301,Ha=2302,yh=2303,Mh=2400,Sh=2401,bh=2402;var uf=3200;var Wo=0,df=1,Xi="",Be="srgb",so="srgb-linear",ro="linear",Ae="srgb";var Wa=7680;var ff=519,pf=512,mf=513,gf=514,$h=515,xf=516,_f=517,Qh=518,jh=519,tu=35044;var eu="300 es",Wn=2e3,cr=2001;function Mp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Sp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Sp.Float16Array=Float16Array);function bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function vf(){let s=oo("canvas");return s.style.display="block",s}var Ku={},hr=null;function ao(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function yf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=yf(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=yf(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function qn(...s){let t=s.join(" ");t in Ku||(Ku[t]=!0,Zt(...s))}function Mf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Sf={[qa]:qa,[Ya]:Ka,[Za]:Za,[lr]:Ja,[Xa]:Xa,[Ka]:Ya,[$a]:$a,[Ja]:lr},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,lo=180/Math.PI;function Yi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function Tp(s,t){return(s%t+t)%t}function Hc(s,t,e){return(1-e)*s+e*t}function fc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function pc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Tf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=pc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var at=au,Ue=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],p=r[o+0],u=r[o+1],d=r[o+2],m=r[o+3];if(f!==m||l!==p||c!==u||h!==d){let x=l*p+c*u+h*d+f*m;x<0&&(p=-p,u=-u,d=-d,m=-m,x=-x);let g=1-a;if(x<.9995){let _=Math.acos(x),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,l=l*g+p*a,c=c*g+u*a,h=h*g+d*a,f=f*g+m*a}else{l=l*g+p*a,c=c*g+u*a,h=h*g+d*a,f=f*g+m*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],p=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-a*u,t[e+2]=c*d+h*u+a*p-l*f,t[e+3]=h*d-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),p=l(n/2),u=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var P=lu,Wc=new P,$u=new Ue,cu=class cu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],u=n[5],d=n[8],m=i[0],x=i[3],g=i[6],_=i[1],b=i[4],y=i[7],T=i[2],M=i[5],v=i[8];return r[0]=o*m+a*_+l*T,r[3]=o*x+a*b+l*M,r[6]=o*g+a*y+l*v,r[1]=c*m+h*_+f*T,r[4]=c*x+h*b+f*M,r[7]=c*g+h*y+f*v,r[2]=p*m+u*_+d*T,r[5]=p*x+u*b+d*M,r[8]=p*g+u*y+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,d=e*f+n*p+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/d;return t[0]=f*m,t[1]=(i*c-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=p*m,t[4]=(h*e-i*l)*m,t[5]=(i*r-a*e)*m,t[6]=u*m,t[7]=(n*l-c*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(t,e)),this}rotate(t){return qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-t)),this}translate(t,e){return qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var ee=cu,qc=new ee,Qu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ju=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let s={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xi?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[so]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Qu,fromXYZ:ju,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}var xe=wp();function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=oo("canvas")),Hs.width=t.width,Hs.height=t.height;let i=Hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ap=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xc(i[o].image)):r.push(Xc(i[o]))}else r=Xc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var Ep=0,Yc=new P,Tn=class s extends Si{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=yi,i=yi,r=en,o=qi,a=$n,l=ln,c=s.DEFAULT_ANISOTROPY,h=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Yi(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oi:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oi:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Hh;Tn.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],m=l[2],x=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-m)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+m)<.1&&Math.abs(d+x)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(u+1)/2,T=(g+1)/2,M=(h+p)/4,v=(f+m)/4,w=(d+x)/4;return b>y&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=M/n,r=v/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=M/i,r=w/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=w/r),this.set(n,i,r,e),this}let _=Math.sqrt((x-d)*(x-d)+(f-m)*(f-m)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(x-d)/_,this.y=(f-m)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var _e=hu,el=class extends Si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dr=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Al=class Al{constructor(t,e,n,i,r,o,a,l,c,h,f,p,u,d,m,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,f,p,u,d,m,x)}set(t,e,n,i,r,o,a,l,c,h,f,p,u,d,m,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=p,g[3]=u,g[7]=d,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,d=a*h,m=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-m*c,e[9]=-a*l,e[2]=m-p*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p+m*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=m+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,m=c*f;e[0]=p-m*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=m-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,d=a*h,m=a*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+m,e[1]=l*f,e[5]=m*c+p,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,d=a*l,m=a*c;e[0]=l*h,e[4]=m-p*f,e[8]=d*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-m*f}else if(t.order==="XZY"){let p=o*l,u=o*c,d=a*l,m=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+m,e[5]=o*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*h,e[10]=m*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Rp)}lookAt(t,e,n){let i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),$i.crossVectors(n,Pn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),$i.crossVectors(n,Pn)),$i.normalize(),ca.crossVectors(Pn,$i),i[0]=$i.x,i[4]=ca.x,i[8]=Pn.x,i[1]=$i.y,i[5]=ca.y,i[9]=Pn.y,i[2]=$i.z,i[6]=ca.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],u=n[13],d=n[2],m=n[6],x=n[10],g=n[14],_=n[3],b=n[7],y=n[11],T=n[15],M=i[0],v=i[4],w=i[8],C=i[12],S=i[1],R=i[5],D=i[9],L=i[13],U=i[2],z=i[6],k=i[10],B=i[14],$=i[3],X=i[7],tt=i[11],ft=i[15];return r[0]=o*M+a*S+l*U+c*$,r[4]=o*v+a*R+l*z+c*X,r[8]=o*w+a*D+l*k+c*tt,r[12]=o*C+a*L+l*B+c*ft,r[1]=h*M+f*S+p*U+u*$,r[5]=h*v+f*R+p*z+u*X,r[9]=h*w+f*D+p*k+u*tt,r[13]=h*C+f*L+p*B+u*ft,r[2]=d*M+m*S+x*U+g*$,r[6]=d*v+m*R+x*z+g*X,r[10]=d*w+m*D+x*k+g*tt,r[14]=d*C+m*L+x*B+g*ft,r[3]=_*M+b*S+y*U+T*$,r[7]=_*v+b*R+y*z+T*X,r[11]=_*w+b*D+y*k+T*tt,r[15]=_*C+b*L+y*B+T*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],m=t[7],x=t[11],g=t[15],_=l*u-c*p,b=a*u-c*f,y=a*p-l*f,T=o*u-c*h,M=o*p-l*h,v=o*f-a*h;return e*(m*_-x*b+g*y)-n*(d*_-x*T+g*M)+i*(d*b-m*T+g*v)-r*(d*y-m*M+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],m=t[13],x=t[14],g=t[15],_=e*a-n*o,b=e*l-i*o,y=e*c-r*o,T=n*l-i*a,M=n*c-r*a,v=i*c-r*l,w=h*m-f*d,C=h*x-p*d,S=h*g-u*d,R=f*x-p*m,D=f*g-u*m,L=p*g-u*x,U=_*L-b*D+y*R+T*S-M*C+v*w;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(a*L-l*D+c*R)*z,t[1]=(i*D-n*L-r*R)*z,t[2]=(m*v-x*M+g*T)*z,t[3]=(p*M-f*v-u*T)*z,t[4]=(l*S-o*L-c*C)*z,t[5]=(e*L-i*S+r*C)*z,t[6]=(x*y-d*v-g*b)*z,t[7]=(h*v-p*y+u*b)*z,t[8]=(o*D-a*S+c*w)*z,t[9]=(n*S-e*D-r*w)*z,t[10]=(d*M-m*y+g*_)*z,t[11]=(f*y-h*M-u*_)*z,t[12]=(a*C-o*R-l*w)*z,t[13]=(e*R-n*C+i*w)*z,t[14]=(m*b-d*T-x*_)*z,t[15]=(h*T-f*b+p*_)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,d=r*f,m=o*h,x=o*f,g=a*f,_=l*c,b=l*h,y=l*f,T=n.x,M=n.y,v=n.z;return i[0]=(1-(m+g))*T,i[1]=(u+y)*T,i[2]=(d-b)*T,i[3]=0,i[4]=(u-y)*M,i[5]=(1-(p+g))*M,i[6]=(x+_)*M,i[7]=0,i[8]=(d+b)*v,i[9]=(x-_)*v,i[10]=(1-(p+m))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),l=Ws.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,e.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-i),p=(e+t)/(e-t),u=(n+i)/(n-i),d,m;if(l)d=r/(o-r),m=o*r/(o-r);else if(a===Wn)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===cr)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),p=-(e+t)/(e-t),u=-(n+i)/(n-i),d,m;if(l)d=1/(o-r),m=o/(o-r);else if(a===Wn)d=-2/(o-r),m=-(o+r)/(o-r);else if(a===cr)d=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Al.prototype.isMatrix4=!0;var kt=Al,Ws=new P,ni=new kt,Cp=new P(0,0,0),Rp=new P(1,1,1),$i=new P,ca=new P,Pn=new P,td=new kt,ed=new Ue,Xn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],p=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,nd=new P,qs=new Ue,Pi=new kt,ha=new P,Vr=new P,Pp=new P,Lp=new Ue,id=new P(1,0,0),sd=new P(0,1,0),rd=new P(0,0,1),od={type:"added"},Dp={type:"removed"},Xs={type:"childadded",child:null},Zc={type:"childremoved",child:null},Jc=!0,Kc=!0,Ke=class s extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Xn,n=new Ue,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new ee}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ha.copy(t):ha.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Vr,ha,this.up):Pi.lookAt(ha,Vr,this.up),this.quaternion.setFromRotationMatrix(Pi),i&&(Pi.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Pi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Ke.DEFAULT_UP=new P(0,1,0);var Et=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Np={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let x=e.getJointPose(m,n),g=this._getHandJoint(c,m);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Ms={h:0,s:0,l:0};function $c(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Tp(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=$c(o,r,t+1/3),this.g=$c(o,r,t),this.b=$c(o,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return xe.workingToColorSpace(xn.copy(this),t),Math.round(he(xn.r*255,0,255))*65536+Math.round(he(xn.g*255,0,255))*256+Math.round(he(xn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Be){xe.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,i=xn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Ms),ii.s===0&&(ii.h=Ms.h),Ms.s===0&&(Ms.h=ii.h);let n=Hc(ii.h,Ms.h,e),i=Hc(ii.s,Ms.s,e),r=Hc(ii.l,Ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Jt;Jt.NAMES=wf;var Yn=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},si=new P,Li=new P,Qc=new P,Di=new P,Ys=new P,Zs=new P,ad=new P,jc=new P,th=new P,eh=new P,nh=new _e,ih=new _e,sh=new _e,pr=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),si.subVectors(t,e),i.cross(si);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){si.subVectors(i,e),Li.subVectors(n,e),Qc.subVectors(t,e);let o=si.dot(si),a=si.dot(Li),l=si.dot(Qc),c=Li.dot(Li),h=Li.dot(Qc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return nh.setScalar(0),ih.setScalar(0),sh.setScalar(0),nh.fromBufferAttribute(t,e),ih.fromBufferAttribute(t,n),sh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(nh,r.x),o.addScaledVector(ih,r.y),o.addScaledVector(sh,r.z),o}static isFrontFacing(t,e,n,i){return si.subVectors(n,e),Li.subVectors(t,e),si.cross(Li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return si.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),si.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ys.subVectors(i,n),Zs.subVectors(r,n),jc.subVectors(t,n);let l=Ys.dot(jc),c=Zs.dot(jc);if(l<=0&&c<=0)return e.copy(n);th.subVectors(t,i);let h=Ys.dot(th),f=Zs.dot(th);if(h>=0&&f<=h)return e.copy(i);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ys,o);eh.subVectors(t,r);let u=Ys.dot(eh),d=Zs.dot(eh);if(d>=0&&u<=d)return e.copy(r);let m=u*c-l*d;if(m<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Zs,a);let x=h*d-u*f;if(x<=0&&f-h>=0&&u-d>=0)return ad.subVectors(r,i),a=(f-h)/(f-h+(u-d)),e.copy(i).addScaledVector(ad,a);let g=1/(x+m+p);return o=m*g,a=p*g,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ai=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),da.subVectors(this.max,Hr),Js.subVectors(t.a,Hr),Ks.subVectors(t.b,Hr),$s.subVectors(t.c,Hr),!rh(Up,Js,Ks,$s,da)))return!1;Qi.subVectors(Ks,Js),ji.subVectors($s,Ks),Ss.subVectors(Js,$s);let e=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-Ss.z,Ss.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,Ss.z,0,-Ss.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-Ss.y,Ss.x,0];return rh(e,Js,Ks,$s,da)?(fa.crossVectors(Qi,ji),e=[fa.x,fa.y,fa.z],rh(e,Js,Ks,$s,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new P,new P,new P,new P,new P,new P,new P,new P],ri=new P,ua=new ai,Js=new P,Ks=new P,$s=new P,Qi=new P,ji=new P,Ss=new P,Hr=new P,da=new P,fa=new P,bs=new P,Up=[1,0,0,0,1,0,0,0,1];function rh(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bs.fromArray(s,r);let a=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=n.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ze=new P,pa=new at,Fp=0,se=class extends Si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?pc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.array)}};var As=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Op=new ai,Wr=new P,oh=new P,Dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(oh)),this.expandByPoint(Wr.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bp=0,Hn=new kt,ah=new Ke,Qs=new P,Ln=new ai,qr=new ai,_i=new P,ma=new P,ga=new P,ne=class s extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mp(t)?Es:As)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ot(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,Ln.min),ga.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ma.addVectors(Ln.min,qr.min),ga.addVectors(Ln.max,qr.max),Ln.expandByPoint(ma),Ln.expandByPoint(ga)):(Ln.expandByPoint(qr.min),Ln.expandByPoint(qr.max))}Ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)_i.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(_i));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_i.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),_i.add(Qs)),i=Math.max(i,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new se(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let h=new P,f=new P,p=new P,u=new at,d=new at,m=new at,x=new P,g=new P;function _(C,S,R){c[C]=c[S]=c[R]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,S),p.fromBufferAttribute(n,R),u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,R),f.sub(h),p.sub(h),d.sub(u),m.sub(u);let D=1/(d.x*m.y-m.x*d.y);isFinite(D)&&(x.copy(f).multiplyScalar(m.y).addScaledVector(p,-d.y).multiplyScalar(D),g.copy(p).multiplyScalar(d.x).addScaledVector(f,-m.x).multiplyScalar(D),a[C].add(x),a[S].add(x),a[R].add(x),l[C].add(g),l[S].add(g),l[R].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,S=b.length;C<S;++C){let R=b[C],D=R.start,L=R.count;for(let U=D,z=Math.min(t.count,D+L);U<z;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new P,T=new P,M=new P,v=new P;function w(C){M.fromBufferAttribute(i,C),v.copy(M);let S=a[C];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),T.crossVectors(v,S);let D=T.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,S=n.count;C<S;++C)c[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,u=n.count;p<u;p++)n.setXYZ(p,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),m=t.getX(p+1),x=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,x),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let m=0,x=l.length;m<x;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*h;for(let g=0;g<h;g++)p[d++]=c[u++]}return new se(p,h,f)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tu,this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ld(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ld(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Yi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var bn=new P,mr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?pc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Tf(t,this.data.array)}},lh=new P,zp=new P,kp=new ee,Rn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=lh.subVectors(n,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(lh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(lh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gp=0,Zn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=Cr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Rr,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gr=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Xr=new P,tr=new P,er=new P,nr=new at,Yr=new at,Af=new kt,xa=new P,Zr=new P,_a=new P,cd=new at,ch=new at,hd=new at,fo=class extends Ke{constructor(t=new gr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uo(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new mr(n,3,0,!1)),js.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;va(xa.set(-.5,-.5,0),er,o,tr,i,r),va(Zr.set(.5,-.5,0),er,o,tr,i,r),va(_a.set(.5,.5,0),er,o,tr,i,r),cd.set(0,0),ch.set(1,0),hd.set(1,1);let a=t.ray.intersectTriangle(xa,Zr,_a,!1,Xr);if(a===null&&(va(Zr.set(-.5,.5,0),er,o,tr,i,r),ch.set(0,1),a=t.ray.intersectTriangle(xa,_a,Zr,!1,Xr),a===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:pr.getInterpolation(Xr,xa,Zr,_a,cd,ch,hd,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function va(s,t,e,n,i,r){nr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Yr.x=r*nr.x-i*nr.y,Yr.y=i*nr.x+r*nr.y):Yr.copy(nr),s.copy(t),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(Af)}var Ui=new P,hh=new P,ya=new P,Ma=new P,xr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){hh.copy(t).add(e).multiplyScalar(.5),ya.copy(e).sub(t).normalize(),Ma.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),h=Math.abs(1-o*o),f,p,u,d;if(h>0)if(f=o*l-a,p=o*a-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let m=1/h;f*=m,p*=m,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(hh).addScaledVector(ya,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),i=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,d=e.x-o.x,m=e.y-o.y,x=e.z-o.z,g=n.x-o.x,_=n.y-o.y,b=n.z-o.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),v,w,C,S,R,D,L,U,z,k,B,$;if(y>=T&&y>=M?(C=l,D=f,z=d,$=g,l>=0?(v=c,w=h,S=p,R=u,L=m,U=x,k=_,B=b):(v=h,w=c,S=u,R=p,L=x,U=m,k=b,B=_)):T>=M?(C=c,D=p,z=m,$=_,c>=0?(v=h,w=l,S=u,R=f,L=x,U=d,k=b,B=g):(v=l,w=h,S=f,R=u,L=d,U=x,k=g,B=b)):(C=h,D=u,z=x,$=b,h>=0?(v=l,w=c,S=f,R=p,L=d,U=m,k=g,B=_):(v=c,w=l,S=p,R=f,L=m,U=d,k=_,B=g)),C===0)return null;let X=v/C,tt=w/C,ft=1/C,mt=S-X*D,Gt=R-tt*D,J=L-X*z,pt=U-tt*z,K=k-X*$,lt=B-tt*$,ct=K*pt-lt*J,Dt=mt*lt-Gt*K,Ee=J*Gt-pt*mt;if(i){if(ct<0||Dt<0||Ee<0)return null}else if((ct<0||Dt<0||Ee<0)&&(ct>0||Dt>0||Ee>0))return null;let Xt=ct+Dt+Ee;if(Xt===0)return null;let oe=ft*(ct*D+Dt*z+Ee*$);return(Xt>0?oe<0:oe>0)?null:this.at(oe/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ud=new kt,Ts=new xr,Sa=new Dn,dd=new P,ba=new P,Ta=new P,wa=new P,fd=new P,pd=new P,md=new P,Aa=new at,Ea=new at,Ca=new at,uh=new _e,Ra=new _e,gd=new P,Ia=new P,ot=class extends Ke{constructor(t=new ne,e=new Fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ra.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(uh.fromBufferAttribute(o[c],e),a?Ra.addScaledVector(uh,f):Ra.addScaledVector(uh.sub(n),f))}n.add(Ra)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(Sa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Sa,dd)===null||Ts.origin.distanceToSquared(dd)>(t.far-t.near)**2))&&(ud.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(ud),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=o[x.materialIndex],_=Math.max(x.start,u.start),b=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let y=_,T=b;y<T;y+=3){let M=a.getX(y),v=a.getX(y+1),w=a.getX(y+2);i=Pa(this,g,t,n,c,h,f,M,v,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);i=Pa(this,o,t,n,c,h,f,_,b,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,m=p.length;d<m;d++){let x=p[d],g=o[x.materialIndex],_=Math.max(x.start,u.start),b=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let y=_,T=b;y<T;y+=3){let M=y,v=y+1,w=y+2;i=Pa(this,g,t,n,c,h,f,M,v,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let x=d,g=m;x<g;x+=3){let _=x,b=x+1,y=x+2;i=Pa(this,o,t,n,c,h,f,_,b,y),i&&(i.faceIndex=Math.floor(x/3),e.push(i))}}}};function Vp(s,t,e,n,i,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ls,a),l===null)return null;Ia.copy(a),Ia.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ia);return c<e.near||c>e.far?null:{distance:c,point:Ia.clone(),object:s}}function Pa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ba),s.getVertexAttribute("position",l,Ta),s.getVertexAttribute("position",c,wa);let h=Vp(s,t,e,n,ba,Ta,wa,gd);if(h){let f=new P;pr.getBarycoord(gd,ba,Ta,wa,f),i&&(s.getVertexAttribute("uv",a,Aa),s.getVertexAttribute("uv",l,Ea),s.getVertexAttribute("uv",c,Ca),h.uv=new at().addScaledVector(Aa,f.x).addScaledVector(Ea,f.y).addScaledVector(Ca,f.z)),r&&(s.getVertexAttribute("uv1",a,Aa),s.getVertexAttribute("uv1",l,Ea),s.getVertexAttribute("uv1",c,Ca),h.uv1=new at().addScaledVector(Aa,f.x).addScaledVector(Ea,f.y).addScaledVector(Ca,f.z)),o&&(s.getVertexAttribute("normal",a,fd),s.getVertexAttribute("normal",l,pd),s.getVertexAttribute("normal",c,md),h.normal=new P().addScaledVector(fd,f.x).addScaledVector(pd,f.y).addScaledVector(md,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new P,materialIndex:0};pr.getNormal(ba,Ta,wa,p.normal),h.face=p,h.barycoord=f}return h}var Jr=new _e,xd=new _e,_d=new _e,vd=new _e,Kr=new _e,La=new P,dh=new Dn,yd=new kt,fh=new xr,po=class extends ot{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new kt,this.bindMatrixInverse=new kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,La),this.boundingBox.expandByPoint(La)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,La),this.boundingSphere.expandByPoint(La)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dh.copy(this.boundingSphere),dh.applyMatrix4(i),t.ray.intersectsSphere(dh)!==!1&&(yd.copy(i).invert(),fh.copy(t.ray).applyMatrix4(yd),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,fh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Kr),n.x=Kr.x,n.y=Kr.y,n.z=Kr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;xd.fromBufferAttribute(i.attributes.skinIndex,t),_d.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Jr.copy(e),e.set(0,0,0,0)):(Jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=_d.getComponent(r);if(o!==0){let a=xd.getComponent(r);vd.copy(Jr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(vd,o)}}return e.isVector4&&(e.w=Jr.w),e.applyMatrix4(this.bindMatrixInverse)}},_r=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends Tn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Ge,h=Ge,f,p){super(null,o,a,l,c,h,i,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Md=new kt,Hp=new kt,mo=class s{constructor(t=[],e=[]){this.uuid=Yi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Hp;Md.multiplyMatrices(a,e[r]),Md.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new es(e,t,t,$n,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(Zt("Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Bi=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new kt,Sd=new kt,Da=[],bd=new ai,Wp=new kt,$r=new ot,Qr=new Dn,Nn=class extends ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),bd.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Qr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),Sd.multiplyMatrices(n,ir),$r.matrixWorld=Sd,$r.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(i*this.count),i,this.count,Pr,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Dn,qp=new at(.5,.5),Na=new P,ns=class{constructor(t=new Rn,e=new Rn,n=new Rn,i=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],m=r[9],x=r[10],g=r[11],_=r[12],b=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-o,u-h,g-d,T-_).normalize(),i[1].setComponents(c+o,u+h,g+d,T+_).normalize(),i[2].setComponents(c+a,u+f,g+m,T+b).normalize(),i[3].setComponents(c-a,u-f,g-m,T-b).normalize(),n)i[4].setComponents(l,p,x,y).normalize(),i[5].setComponents(c-l,u-p,g-x,T-y).normalize();else if(i[4].setComponents(c-l,u-p,g-x,T-y).normalize(),e===Wn)i[5].setComponents(c+l,u+p,g+x,T+y).normalize();else if(e===cr)i[5].setComponents(l,p,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=qp.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Na.x=i.normal.x>0?t.max.x:t.min.x,Na.y=i.normal.y>0?t.max.y:t.min.y,Na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new kt,nl=class s{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ns),n[i].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ns),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var zi=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},il=new P,sl=new P,wd=new kt,jr=new xr,Ua=new Dn,ph=new P,Ad=new P,rl=class extends Ke{constructor(t=new ne,e=new zi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)il.fromBufferAttribute(e,i-1),sl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=il.distanceTo(sl);t.setAttribute("lineDistance",new Ot(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(i),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;wd.copy(i).invert(),jr.copy(t.ray).applyMatrix4(wd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=u,x=d-1;m<x;m+=c){let g=h.getX(m),_=h.getX(m+1),b=Fa(this,t,jr,l,g,_,m);b&&e.push(b)}if(this.isLineLoop){let m=h.getX(d-1),x=h.getX(u),g=Fa(this,t,jr,l,m,x,d-1);g&&e.push(g)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let m=u,x=d-1;m<x;m+=c){let g=Fa(this,t,jr,l,m,m+1,m);g&&e.push(g)}if(this.isLineLoop){let m=Fa(this,t,jr,l,d-1,u,d-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Fa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(il.fromBufferAttribute(a,i),sl.fromBufferAttribute(a,r),e.distanceSqToSegment(il,sl,ph,Ad)>n)return;ph.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ph);if(!(c<t.near||c>t.far))return{distance:c,point:Ad.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Ed=new P,Cd=new P,is=class extends rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ed.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ed.distanceTo(Cd);t.setAttribute("lineDistance",new Ot(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var go=class extends Tn{constructor(t=[],e=Wi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends Tn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Tn{constructor(t,e,n=hi,i,r,o,a=Ge,l=Ge,c,h=Mi,f=1){if(h!==Mi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends ki{constructor(t,e=hi,n=Wi,i,r,o=Ge,a=Ge,l,c=Mi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},dn=class s extends ne{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function d(m,x,g,_,b,y,T,M,v,w,C){let S=y/v,R=T/w,D=y/2,L=T/2,U=M/2,z=v+1,k=w+1,B=0,$=0,X=new P;for(let tt=0;tt<k;tt++){let ft=tt*R-L;for(let mt=0;mt<z;mt++){let Gt=mt*S-D;X[m]=Gt*_,X[x]=ft*b,X[g]=U,c.push(X.x,X.y,X.z),X[m]=0,X[x]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),f.push(mt/v),f.push(1-tt/w),B+=1}}for(let tt=0;tt<w;tt++)for(let ft=0;ft<v;ft++){let mt=p+ft+z*tt,Gt=p+ft+z*(tt+1),J=p+(ft+1)+z*(tt+1),pt=p+(ft+1)+z*tt;l.push(mt,Gt,pt),l.push(Gt,J,pt),$+=6}a.addGroup(u,$,C),u+=$,p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class s extends ne{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,p=e,u=2*f+p,d=n*2+r,m=i+1,x=new P,g=new P;for(let _=0;_<=d;_++){let b=0,y=0,T=0,M=0;if(_<=n){let C=_/n,S=C*Math.PI/2;y=-h-t*Math.cos(S),T=t*Math.sin(S),M=-t*Math.cos(S),b=C*f}else if(_<=n+r){let C=(_-n)/r;y=-h+C*e,T=t,M=0,b=f+C*p}else{let C=(_-n-r)/n,S=C*Math.PI/2;y=h+t*Math.sin(S),T=t*Math.cos(S),M=t*Math.sin(S),b=f+p+C*f}let v=Math.max(0,Math.min(1,b/u)),w=0;_===0?w=-.5/i:_===d&&(w=.5/i);for(let C=0;C<=i;C++){let S=C/i,R=S*Math.PI*2,D=Math.sin(R),L=Math.cos(R);g.x=-T*L,g.y=y,g.z=T*D,a.push(g.x,g.y,g.z),x.set(-T*L,M,T*D),x.normalize(),l.push(x.x,x.y,x.z),c.push(S+w,v)}if(_>0){let C=(_-1)*m;for(let S=0;S<i;S++){let R=C+S,D=C+S+1,L=_*m+S,U=_*m+S+1;o.push(R,D,L),o.push(D,U,L)}}}this.setIndex(o),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Jn=class s extends ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=n+f/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(a,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class s extends ne{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,m=[],x=n/2,g=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(u,2));function _(){let y=new P,T=new P,M=0,v=(e-t)/n;for(let w=0;w<=r;w++){let C=[],S=w/r,R=S*(e-t)+t;for(let D=0;D<=i;D++){let L=D/i,U=L*l+a,z=Math.sin(U),k=Math.cos(U);T.x=R*z,T.y=-S*n+x,T.z=R*k,f.push(T.x,T.y,T.z),y.set(z,v,k).normalize(),p.push(y.x,y.y,y.z),u.push(L,1-S),C.push(d++)}m.push(C)}for(let w=0;w<i;w++)for(let C=0;C<r;C++){let S=m[C][w],R=m[C+1][w],D=m[C+1][w+1],L=m[C][w+1];(t>0||C!==0)&&(h.push(S,R,L),M+=3),(e>0||C!==r-1)&&(h.push(R,D,L),M+=3)}c.addGroup(g,M,0),g+=M}function b(y){let T=d,M=new at,v=new P,w=0,C=y===!0?t:e,S=y===!0?1:-1;for(let D=1;D<=i;D++)f.push(0,x*S,0),p.push(0,S,0),u.push(.5,.5),d++;let R=d;for(let D=0;D<=i;D++){let U=D/i*l+a,z=Math.cos(U),k=Math.sin(U);v.x=C*k,v.y=x*S,v.z=C*z,f.push(v.x,v.y,v.z),p.push(0,S,0),M.x=z*.5+.5,M.y=k*.5*S+.5,u.push(M.x,M.y),d++}for(let D=0;D<i;D++){let L=T+D,U=R+D;y===!0?h.push(U,U+1,L):h.push(U+1,U,L),w+=3}c.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends $e{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class s extends ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new P,y=new P,T=new P;for(let M=0;M<e.length;M+=3)u(e[M+0],b),u(e[M+1],y),u(e[M+2],T),l(b,y,T,_)}function l(_,b,y,T){let M=T+1,v=[];for(let w=0;w<=M;w++){v[w]=[];let C=_.clone().lerp(y,w/M),S=b.clone().lerp(y,w/M),R=M-w;for(let D=0;D<=R;D++)D===0&&w===M?v[w][D]=C:v[w][D]=C.clone().lerp(S,D/R)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let S=Math.floor(C/2);C%2===0?(p(v[w][S+1]),p(v[w+1][S]),p(v[w][S])):(p(v[w][S+1]),p(v[w+1][S+1]),p(v[w+1][S]))}}function c(_){let b=new P;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=x(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;o.push(y,1-T)}d(),f()}function f(){for(let _=0;_<o.length;_+=6){let b=o[_+0],y=o[_+2],T=o[_+4],M=Math.max(b,y,T),v=Math.min(b,y,T);M>.9&&v<.1&&(b<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function d(){let _=new P,b=new P,y=new P,T=new P,M=new at,v=new at,w=new at;for(let C=0,S=0;C<r.length;C+=9,S+=6){_.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),M.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),w.set(o[S+4],o[S+5]),T.copy(_).add(b).add(y).divideScalar(3);let R=x(T);m(M,S+0,_,R),m(v,S+2,b,R),m(w,S+4,y,R)}}function m(_,b,y,T){T<0&&_.x===1&&(o[b]=_.x-1),y.x===0&&y.z===0&&(o[b]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,u=(o-h)/p;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new kt;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(he(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Un{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},al=class extends Mr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,i(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Rd=new P,Id=new P,mh=new nu,gh=new nu,xh=new nu,ss=class extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Id.subVectors(i[0],i[1]).add(i[0]),c=Id);let f=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Rd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(p),u),x=Math.pow(p.distanceToSquared(h),u);m<1e-4&&(m=1),d<1e-4&&(d=m),x<1e-4&&(x=m),mh.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,m,x),gh.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,m,x),xh.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,m,x)}else this.curveType==="catmullrom"&&(mh.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),gh.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),xh.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(mh.calc(l),gh.calc(l),xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function Xp(s,t){let e=1-s;return e*e*t}function Yp(s,t){return 2*(1-s)*s*t}function Zp(s,t){return s*s*t}function eo(s,t,e,n){return Xp(s,t)+Yp(s,e)+Zp(s,n)}function Jp(s,t){let e=1-s;return e*e*e*t}function Kp(s,t){let e=1-s;return 3*e*e*s*t}function $p(s,t){return 3*(1-s)*s*s*t}function Qp(s,t){return s*s*s*t}function no(s,t,e,n,i){return Jp(s,t)+Kp(s,e)+$p(s,n)+Qp(s,i)}var vo=class extends Un{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Un{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y),no(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Un{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Un{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Un{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y),eo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Pd(a,l.x,c.x,h.x,f.x),Pd(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:ss,CubicBezierCurve:vo,CubicBezierCurve3:ll,EllipseCurve:Mr,LineCurve:yo,LineCurve3:cl,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:hl,SplineCurve:So}),ul=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Th[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},li=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Mo(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new vo(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Mr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Kn=class extends li{constructor(t){super(t),this.uuid=Yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new li().fromJSON(i))}return this}};function jp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ef(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=sm(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,f=l;for(let p=e;p<i;p+=e){let u=s[p],d=s[p+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Ef(s,t,e,n,i){let r;if(i===mm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ld(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ld(o/n|0,s[o],s[o+1],r);return r&&Sr(r,r.next)&&(wo(r),r=r.next),r}function Cs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||ke(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&cm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?em(s,n,i,r):tm(s)){t.push(l.i,s.i,c.i),wo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=nm(Cs(s),t),bo(s,t,e,n,i,r,2)):o===2&&im(s,t,e,n,i,r):bo(Cs(s),t,e,n,i,r,1);break}}}function tm(s){let t=s.prev,e=s,n=s.next;if(ke(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),f=Math.min(a,l,c),p=Math.max(i,r,o),u=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=f&&d.y<=u&&to(i,a,r,l,o,c,d.x,d.y)&&ke(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function em(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ke(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,p=o.y,u=Math.min(a,l,c),d=Math.min(h,f,p),m=Math.max(a,l,c),x=Math.max(h,f,p),g=wh(u,d,t,e,n),_=wh(m,x,t,e,n),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=_;){if(b.x>=u&&b.x<=m&&b.y>=d&&b.y<=x&&b!==i&&b!==o&&to(a,h,l,f,c,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=u&&y.x<=m&&y.y>=d&&y.y<=x&&y!==i&&y!==o&&to(a,h,l,f,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=u&&b.x<=m&&b.y>=d&&b.y<=x&&b!==i&&b!==o&&to(a,h,l,f,c,p,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=m&&y.y>=d&&y.y<=x&&y!==i&&y!==o&&to(a,h,l,f,c,p,y.x,y.y)&&ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nm(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Sr(n,i)&&Rf(n,e,e.next,i)&&To(n,i)&&To(i,n)&&(t.push(n.i,e.i,i.i),wo(e),wo(e.next),e=s=i),e=e.next}while(e!==s);return Cs(e)}function im(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&dm(o,a)){let l=If(o,a);o=Cs(o,o.next),l=Cs(l,l.next),bo(o,t,e,n,i,r,0),bo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function sm(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Ef(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(um(c))}i.sort(rm);for(let r=0;r<i.length;r++)e=om(i[r],e);return e}function rm(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function om(s,t){let e=am(s,t);if(!e)return t;let n=If(e,s);return Cs(n,n.next),Cs(e,e.next)}function am(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Sr(s,e))return e;do{if(Sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);To(e,s)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&lm(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function lm(s,t){return ke(s.prev,s,t.prev)<0&&ke(t.next,s,s.next)<0}function cm(s,t,e,n){let i=s;do i.z===0&&(i.z=wh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hm(i)}function hm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function wh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function um(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Cf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function to(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Cf(s,t,e,n,i,r,o,a)}function dm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!fm(s,t)&&(To(s,t)&&To(t,s)&&pm(s,t)&&(ke(s.prev,s,t.prev)||ke(s,t.prev,t))||Sr(s,t)&&ke(s.prev,s,s.next)>0&&ke(t.prev,t,t.next)>0)}function ke(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sr(s,t){return s.x===t.x&&s.y===t.y}function Rf(s,t,e,n){let i=Ba(ke(s,t,e)),r=Ba(ke(s,t,n)),o=Ba(ke(e,n,s)),a=Ba(ke(e,n,t));return!!(i!==r&&o!==a||i===0&&Oa(s,e,t)||r===0&&Oa(s,n,t)||o===0&&Oa(e,s,n)||a===0&&Oa(e,t,n))}function Oa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ba(s){return s>0?1:s<0?-1:0}function fm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Rf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function To(s,t){return ke(s.prev,s,s.next)<0?ke(s,t,s.next)>=0&&ke(s,s.prev,t)>=0:ke(s,t,s.prev)<0||ke(s,s.next,t)<0}function pm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function If(s,t){let e=Ah(s.i,s.x,s.y),n=Ah(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ld(s,t,e,n){let i=Ah(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ah(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Eh=class{static triangulate(t,e,n=2){return jp(t,e,n)}},Fi=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Dd(t),Nd(n,t);let o=t.length;e.forEach(Dd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Nd(n,e[l]);let a=Eh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Dd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ci=class s extends ne{constructor(t=new Kn([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ot(i,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:gm,b,y=!1,T,M,v,w;if(g){b=g.getSpacedPoints(h),y=!0,p=!1;let rt=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,rt),M=new P,v=new P,w=new P}p||(x=0,u=0,d=0,m=0);let C=a.extractPoints(c),S=C.shape,R=C.holes;!Fi.isClockWise(S)&&(S=S.reverse());for(let rt=0,yt=R.length;rt<yt;rt++){let xt=R[rt];Fi.isClockWise(xt)&&(R[rt]=xt.reverse())}function L(rt){let xt=10000000000000001e-36,Ut=rt[0];for(let wt=1;wt<=rt.length;wt++){let ae=wt%rt.length,qt=rt[ae],de=qt.x-Ut.x,me=qt.y-Ut.y,Te=de*de+me*me,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Ut.x),Math.abs(Ut.y)),Xe=xt*O*O;if(Te<=Xe){rt.splice(ae,1),wt--;continue}Ut=qt}}L(S),R.forEach(L);let U=R.length,z=S;for(let rt=0;rt<U;rt++){let yt=R[rt];S=S.concat(yt)}function k(rt,yt,xt){return yt||$t("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(yt,xt)}let B=S.length;function $(rt,yt,xt){let Ut,wt,ae,qt=rt.x-yt.x,de=rt.y-yt.y,me=xt.x-rt.x,Te=xt.y-rt.y,O=qt*qt+de*de,Xe=qt*Te-de*me;if(Math.abs(Xe)>Number.EPSILON){let fe=Math.sqrt(O),Ce=Math.sqrt(me*me+Te*Te),_t=yt.x-de/fe,He=yt.y+qt/fe,Kt=xt.x-Te/Ce,ie=xt.y+me/Ce,I=((Kt-_t)*Te-(ie-He)*me)/(qt*Te-de*me);Ut=_t+qt*I-rt.x,wt=He+de*I-rt.y;let A=Ut*Ut+wt*wt;if(A<=2)return new at(Ut,wt);ae=Math.sqrt(A/2)}else{let fe=!1;qt>Number.EPSILON?me>Number.EPSILON&&(fe=!0):qt<-Number.EPSILON?me<-Number.EPSILON&&(fe=!0):Math.sign(de)===Math.sign(Te)&&(fe=!0),fe?(Ut=-de,wt=qt,ae=Math.sqrt(O)):(Ut=qt,wt=de,ae=Math.sqrt(O/2))}return new at(Ut/ae,wt/ae)}let X=[];for(let rt=0,yt=z.length,xt=yt-1,Ut=rt+1;rt<yt;rt++,xt++,Ut++)xt===yt&&(xt=0),Ut===yt&&(Ut=0),X[rt]=$(z[rt],z[xt],z[Ut]);let tt=[],ft,mt=X.concat();for(let rt=0,yt=U;rt<yt;rt++){let xt=R[rt];ft=[];for(let Ut=0,wt=xt.length,ae=wt-1,qt=Ut+1;Ut<wt;Ut++,ae++,qt++)ae===wt&&(ae=0),qt===wt&&(qt=0),ft[Ut]=$(xt[Ut],xt[ae],xt[qt]);tt.push(ft),mt=mt.concat(ft)}let Gt;if(x===0)Gt=Fi.triangulateShape(z,R);else{let rt=[],yt=[];for(let xt=0;xt<x;xt++){let Ut=xt/x,wt=u*Math.cos(Ut*Math.PI/2),ae=d*Math.sin(Ut*Math.PI/2)+m;for(let qt=0,de=z.length;qt<de;qt++){let me=k(z[qt],X[qt],ae);Dt(me.x,me.y,-wt),Ut===0&&rt.push(me)}for(let qt=0,de=U;qt<de;qt++){let me=R[qt];ft=tt[qt];let Te=[];for(let O=0,Xe=me.length;O<Xe;O++){let fe=k(me[O],ft[O],ae);Dt(fe.x,fe.y,-wt),Ut===0&&Te.push(fe)}Ut===0&&yt.push(Te)}}Gt=Fi.triangulateShape(rt,yt)}let J=Gt.length,pt=d+m;for(let rt=0;rt<B;rt++){let yt=p?k(S[rt],mt[rt],pt):S[rt];y?(v.copy(T.normals[0]).multiplyScalar(yt.x),M.copy(T.binormals[0]).multiplyScalar(yt.y),w.copy(b[0]).add(v).add(M),Dt(w.x,w.y,w.z)):Dt(yt.x,yt.y,0)}for(let rt=1;rt<=h;rt++)for(let yt=0;yt<B;yt++){let xt=p?k(S[yt],mt[yt],pt):S[yt];y?(v.copy(T.normals[rt]).multiplyScalar(xt.x),M.copy(T.binormals[rt]).multiplyScalar(xt.y),w.copy(b[rt]).add(v).add(M),Dt(w.x,w.y,w.z)):Dt(xt.x,xt.y,f/h*rt)}for(let rt=x-1;rt>=0;rt--){let yt=rt/x,xt=u*Math.cos(yt*Math.PI/2),Ut=d*Math.sin(yt*Math.PI/2)+m;for(let wt=0,ae=z.length;wt<ae;wt++){let qt=k(z[wt],X[wt],Ut);Dt(qt.x,qt.y,f+xt)}for(let wt=0,ae=R.length;wt<ae;wt++){let qt=R[wt];ft=tt[wt];for(let de=0,me=qt.length;de<me;de++){let Te=k(qt[de],ft[de],Ut);y?Dt(Te.x,Te.y+b[h-1].y,b[h-1].x+xt):Dt(Te.x,Te.y,f+xt)}}}K(),lt();function K(){let rt=i.length/3;if(p){let yt=0,xt=B*yt;for(let Ut=0;Ut<J;Ut++){let wt=Gt[Ut];Ee(wt[2]+xt,wt[1]+xt,wt[0]+xt)}yt=h+x*2,xt=B*yt;for(let Ut=0;Ut<J;Ut++){let wt=Gt[Ut];Ee(wt[0]+xt,wt[1]+xt,wt[2]+xt)}}else{for(let yt=0;yt<J;yt++){let xt=Gt[yt];Ee(xt[2],xt[1],xt[0])}for(let yt=0;yt<J;yt++){let xt=Gt[yt];Ee(xt[0]+B*h,xt[1]+B*h,xt[2]+B*h)}}n.addGroup(rt,i.length/3-rt,0)}function lt(){let rt=i.length/3,yt=0;ct(z,yt),yt+=z.length;for(let xt=0,Ut=R.length;xt<Ut;xt++){let wt=R[xt];ct(wt,yt),yt+=wt.length}n.addGroup(rt,i.length/3-rt,1)}function ct(rt,yt){let xt=rt.length;for(;--xt>=0;){let Ut=xt,wt=xt-1;wt<0&&(wt=rt.length-1);for(let ae=0,qt=h+x*2;ae<qt;ae++){let de=B*ae,me=B*(ae+1),Te=yt+Ut+de,O=yt+wt+de,Xe=yt+wt+me,fe=yt+Ut+me;Xt(Te,O,Xe,fe)}}}function Dt(rt,yt,xt){l.push(rt),l.push(yt),l.push(xt)}function Ee(rt,yt,xt){oe(rt),oe(yt),oe(xt);let Ut=i.length/3,wt=_.generateTopUV(n,i,Ut-3,Ut-2,Ut-1);Me(wt[0]),Me(wt[1]),Me(wt[2])}function Xt(rt,yt,xt,Ut){oe(rt),oe(yt),oe(Ut),oe(yt),oe(xt),oe(Ut);let wt=i.length/3,ae=_.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);Me(ae[0]),Me(ae[1]),Me(ae[3]),Me(ae[1]),Me(ae[2]),Me(ae[3])}function oe(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function Me(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return xm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Th[i.type]().fromJSON(i)),new s(n,t.options)}},gm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],p=t[i*3],u=t[i*3+1],d=t[i*3+2],m=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-f),new at(p,1-d),new at(m,1-g)]:[new at(a,1-l),new at(h,1-f),new at(u,1-d),new at(x,1-g)]}};function xm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class s extends ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ao=class s extends ne{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=he(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new P,p=new at,u=new P,d=new P,m=new P,x=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-x,u.z=g*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:x=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,u.x=g*1,u.y=-x,u.z=g*0,d.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(d)}for(let _=0;_<=e;_++){let b=n+_*h*i,y=Math.sin(b),T=Math.cos(b);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*T,o.push(f.x,f.y,f.z),p.x=_/e,p.y=M/(t.length-1),a.push(p.x,p.y);let v=l[3*M+0]*y,w=l[3*M+1],C=l[3*M+0]*T;c.push(v,w,C)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,T=y,M=y+t.length,v=y+t.length+1,w=y+1;r.push(T,M,w),r.push(v,w,M)}this.setIndex(r),this.setAttribute("position",new Ot(o,3)),this.setAttribute("uv",new Ot(a,2)),this.setAttribute("normal",new Ot(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var an=class s extends ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,p=e/l,u=[],d=[],m=[],x=[];for(let g=0;g<h;g++){let _=g*p-o;for(let b=0;b<c;b++){let y=b*f-r;d.push(y,-_,0),m.push(0,0,1),x.push(b/a),x.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let b=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),M=_+1+c*g;u.push(b,y,M),u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ie=class s extends ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new P,p=new P,u=[],d=[],m=[],x=[];for(let g=0;g<=n;g++){let _=[],b=g/n,y=o+b*a,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),v=0;g===0&&o===0?v=.5/e:g===n&&l===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let C=w/e,S=i+C*r;f.x=-M*Math.cos(S),f.y=T,f.z=M*Math.sin(S),d.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),x.push(C+v,1-b),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],T=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&u.push(b,y,M),(g!==n-1||l<Math.PI)&&u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class s extends ne{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],p=new P,u=new P,d=new P;for(let m=0;m<=n;m++){let x=o+m/n*a;for(let g=0;g<=i;g++){let _=g/i*r;u.x=(t+e*Math.cos(x))*Math.cos(_),u.y=(t+e*Math.cos(x))*Math.sin(_),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(g/i),f.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){let g=(i+1)*m+x-1,_=(i+1)*(m-1)+x-1,b=(i+1)*(m-1)+x,y=(i+1)*m+x;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Eo=class extends Zn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ud(i))i.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ud(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Ud(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function _m(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function iu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Pf={clone:Ds,merge:vn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=_m(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},dl=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ve=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},On=class extends ve{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return he(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Co=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},fl=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function za(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ml=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sh:r=t,a=2*e-n;break;case bh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:o=t,l=2*n-e;break;case bh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),m=d*d,x=m*d,g=-p*x+2*p*m-p*d,_=(1+p)*x+(-1.5-2*p)*m+(-.5+p)*d+1,b=(-1-u)*x+(1.5+u)*m+.5*d,y=u*x-u*m;for(let T=0;T!==a;++T)r[T]=g*o[h+T]+_*o[c+T]+b*o[l+T]+y*o[f+T];return r}},gl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},xl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_l=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(i-e),m=1-d;for(let x=0;x!==a;++x)r[x]=o[c+x]*m+o[l+x]*d;return r}let p=a*2,u=t-1;for(let d=0;d!==a;++d){let m=o[c+d],x=o[l+d],g=u*p+d*2,_=f[g],b=f[g+1],y=t*p+d*2,T=h[y],M=h[y+1],v=Sm(n,e,_,T,i);r[d]=Lf(v,m,b,M,x)}return r}};function Lf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Mm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Sm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Lf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Mm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),za(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new _l(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;za(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;za(this.settings)&&(Od(this.settings.inTangents,t),Od(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&bp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,p=f-n,u=f+n;for(let d=0;d!==n;++d){let m=e[f+d];if(m!==e[p+d]||m!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let u=0;u!==n;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,za(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Fd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Od(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ja;var os=class extends Bn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};vl.prototype.ValueTypeName="color";var yl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};yl.prototype.ValueTypeName="number";var Ml=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Bn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=io;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Bn{constructor(t,e,n,i){super(t,e,n,i)}};Sl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new bl,Tl=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var _h=new kt,Bd=new P,zd=new P,Tr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bd),zd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(_h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ka=new P,Ga=new Ue,vi=new P,Rs=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,Ga,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ka,Ga,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ga,vi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new P,kd=new at,Gd=new at,Je=class extends Rs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,kd,Gd),e.subVectors(Gd,kd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ch=class extends Tr{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=lo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Io=class extends br{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Rh=class extends Tr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends br{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Rs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ih=class extends Tr{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lo=class extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,or=1,Ar=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Je(rr,or,t,e);i.layers=this.layers,this.add(i);let r=new Je(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Je(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Je(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Je(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Je(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,i),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},wl=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",bm=new RegExp("["+su+"]","g"),ru="[^"+su+"]",Tm="[^"+su.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",ru),Am=/(WCOD+)?/.source.replace("WCOD",Tm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Rm=new RegExp("^"+wm+Am+Em+Cm+"$"),Im=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"],Ph=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(t){let e=Rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(e.objectIndex)||Va.includes(i)||Va.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Ph;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);var uu=class uu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};uu.prototype.isMatrix2=!0;var Lh=uu;function ou(s,t,e,n){let i=Pm(n);switch(e){case Jh:return s*t;case Pr:return s*t/i.components*i.byteLength;case Nl:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case Ul:return s*t*2/i.components*i.byteLength;case Kh:return s*t*3/i.components*i.byteLength;case $n:return s*t*4/i.components*i.byteLength;case Fl:return s*t*4/i.components*i.byteLength;case Bo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:case kl:return Math.max(s,16)*Math.max(t,8)/4;case Ol:case zl:return Math.max(s,8)*Math.max(t,8)/2;case Gl:case Vl:case Wl:case ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hl:case Vo:case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ac:case lc:case cc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ho:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pm(s){switch(s){case ln:case qh:return{byteLength:1,components:1};case Ir:case Xh:case An:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case hi:case Pl:case _n:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function e0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Om(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let f=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,f);else{p.sort(i);let u=0;for(let d=1;d<p.length;d++){let m=p[u],x=p[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,p[u]=x)}p.length=u+1;for(let d=0,m=p.length;d<m;d++){let x=p[d];s.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,qm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ANISOTROPY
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ng=`PhysicalMaterial material;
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
#endif`,Ug=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,a1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,E1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k1=`uniform float backgroundBlurriness;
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
}`,G1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,W1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,ex=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:km,alphamap_pars_fragment:Gm,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Wm,aomap_pars_fragment:qm,batching_pars_vertex:Xm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:$m,bumpmap_pars_fragment:Qm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:eg,clipping_planes_vertex:ng,color_fragment:ig,color_pars_fragment:sg,color_pars_vertex:rg,color_vertex:og,common:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:hg,emissivemap_fragment:ug,emissivemap_pars_fragment:dg,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Rg,envmap_vertex:vg,fog_vertex:yg,fog_pars_vertex:Mg,fog_fragment:Sg,fog_pars_fragment:bg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:wg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Eg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Pg,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ng,lights_physical_pars_fragment:Ug,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,lightprobes_pars_fragment:zg,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Gg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Hg,map_fragment:Wg,map_pars_fragment:qg,map_particle_fragment:Xg,map_particle_pars_fragment:Yg,metalnessmap_fragment:Zg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Kg,morphcolor_vertex:$g,morphnormal_vertex:Qg,morphtarget_pars_vertex:jg,morphtarget_vertex:t1,normal_fragment_begin:e1,normal_fragment_maps:n1,normal_pars_fragment:i1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:a1,clearcoat_normal_fragment_maps:l1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:h1,opaque_fragment:u1,packing:d1,premultiplied_alpha_fragment:f1,project_vertex:p1,dithering_fragment:m1,dithering_pars_fragment:g1,roughnessmap_fragment:x1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:y1,shadowmap_vertex:M1,shadowmask_pars_fragment:S1,skinbase_vertex:b1,skinning_pars_vertex:T1,skinning_vertex:w1,skinnormal_vertex:A1,specularmap_fragment:E1,specularmap_pars_fragment:C1,tonemapping_fragment:R1,tonemapping_pars_fragment:I1,transmission_fragment:P1,transmission_pars_fragment:L1,uv_pars_fragment:D1,uv_pars_vertex:N1,uv_vertex:U1,worldpos_vertex:F1,background_vert:O1,background_frag:B1,backgroundCube_vert:z1,backgroundCube_frag:k1,cube_vert:G1,cube_frag:V1,depth_vert:H1,depth_frag:W1,distance_vert:q1,distance_frag:X1,equirect_vert:Y1,equirect_frag:Z1,linedashed_vert:J1,linedashed_frag:K1,meshbasic_vert:$1,meshbasic_frag:Q1,meshlambert_vert:j1,meshlambert_frag:tx,meshmatcap_vert:ex,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:dx,shadow_vert:fx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Yo=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Is});r.uniforms.tEquirect.value=e;let o=new ot(i,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=en),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},xc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ot(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _c(s,t,e){return new Yo(s,{minFilter:qi,generateMipmaps:t,type:An,colorSpace:so,depthBuffer:e})}function Nr(s,t,e){return new wn({name:s,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:nn,blending:Is,depthTest:!1,depthWrite:!1})}function Nf(s){return Nr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(s){return Nr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xx=256,Ff=256,_x=512,pu=class{constructor(t){this._cubeMapGenerator=new xc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(fc(6/r),16),xx),a=Math.min(2*o,Ff),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_c(o,!1,!1),n.texture.minFilter=en);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=vx());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Wi||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fc(i),Ff),_x);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_c(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function vx(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},wi={basic:{uniforms:vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:vn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:vn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:vn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:vn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:vn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:vn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:vn([It.common,It.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:vn([It.lights,It.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};wi.physical={uniforms:vn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var mc={r:0,b:0,g:0},yx=new kt,n0=new ee;n0.set(-1,0,0,0,1,0,0,0,1);function Mx(s,t,e,n,i,r){let o=new Jt(0),a=i===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,d=null;function m(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Wi||v===cs||v===Fo||v===Oo)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(T):M=t.get(M)}return M}function x(T){let M=T.background,v=u.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(T,v));let w=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new pu(s)),v.renderTarget=d.fromTexture(M,w,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(T){let M=!1,v=m(T);v===null?b(o,a):v&&v.isColor&&(b(v,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,M){let v=m(M);v&&v.isCubeTexture?(c===void 0&&(c=new ot(new dn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ds(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,C,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n0),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,(h!==v||f!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ot(new an(2,2),new wn({name:"BackgroundMaterial",uniforms:Ds(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,p=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,M){T.getRGB(mc,iu(s)),e.buffers.color.setClear(mc.r,mc.g,mc.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(T,M=1){o.set(T),a=M,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:g,addToRenderList:_,dispose:y}}function Sx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(R,D,L,U,z){let k=!1,B=f(R,U,L,D);r!==B&&(r=B,c(r.object)),k=u(R,U,L,z),k&&d(R,U,L,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,y(R,D,L,U),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(R){return s.bindVertexArray(R)}function h(R){return s.deleteVertexArray(R)}function f(R,D,L,U){let z=U.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let B=R.isInstancedMesh===!0?R.id:0,$=k[B];$===void 0&&($={},k[B]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let tt=X[z];return tt===void 0&&(tt=p(l()),X[z]=tt),tt}function p(R){let D=[],L=[],U=[];for(let z=0;z<e;z++)D[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:U,object:R,attributes:{},index:null}}function u(R,D,L,U){let z=r.attributes,k=D.attributes,B=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let ft=z[X],mt=k[X];if(mt===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(mt=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(mt=R.instanceColor)),ft===void 0||ft.attribute!==mt||mt&&ft.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function d(R,D,L,U){let z={},k=D.attributes,B=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let ft=k[X];ft===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(ft=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(ft=R.instanceColor));let mt={};mt.attribute=ft,ft&&ft.data&&(mt.data=ft.data),z[X]=mt,B++}r.attributes=z,r.attributesNum=B,r.index=U}function m(){let R=r.newAttributes;for(let D=0,L=R.length;D<L;D++)R[D]=0}function x(R){g(R,0)}function g(R,D){let L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[R]=1,U[R]===0&&(s.enableVertexAttribArray(R),U[R]=1),z[R]!==D&&(s.vertexAttribDivisor(R,D),z[R]=D)}function _(){let R=r.newAttributes,D=r.enabledAttributes;for(let L=0,U=D.length;L<U;L++)D[L]!==R[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function b(R,D,L,U,z,k,B){B===!0?s.vertexAttribIPointer(R,D,L,z,k):s.vertexAttribPointer(R,D,L,U,z,k)}function y(R,D,L,U){m();let z=U.attributes,k=L.getAttributes(),B=D.defaultAttributeValues;for(let $ in k){let X=k[$];if(X.location>=0){let tt=z[$];if(tt===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(tt=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(tt=R.instanceColor)),tt!==void 0){let ft=tt.normalized,mt=tt.itemSize,Gt=t.get(tt);if(Gt===void 0)continue;let J=Gt.buffer,pt=Gt.type,K=Gt.bytesPerElement,lt=pt===s.INT||pt===s.UNSIGNED_INT||tt.gpuType===Pl;if(tt.isInterleavedBufferAttribute){let ct=tt.data,Dt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Ee=tt.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Xt=0;Xt<X.locationSize;Xt++)g(X.location+Xt,ct.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)x(X.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Xt=0;Xt<X.locationSize;Xt++)b(X.location+Xt,mt/X.locationSize,pt,ft,Dt*K,(Ee+mt/X.locationSize*Xt)*K,lt)}else{if(tt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct,tt.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ct=0;ct<X.locationSize;ct++)x(X.location+ct);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ct=0;ct<X.locationSize;ct++)b(X.location+ct,mt/X.locationSize,pt,ft,mt*K,mt/X.locationSize*ct*K,lt)}}else if(B!==void 0){let ft=B[$];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(X.location,ft);break;case 3:s.vertexAttrib3fv(X.location,ft);break;case 4:s.vertexAttrib4fv(X.location,ft);break;default:s.vertexAttrib1fv(X.location,ft)}}}}_()}function T(){C();for(let R in n){let D=n[R];for(let L in D){let U=D[L];for(let z in U){let k=U[z];for(let B in k)h(k[B].object),delete k[B];delete U[z]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;let D=n[R.id];for(let L in D){let U=D[L];for(let z in U){let k=U[z];for(let B in k)h(k[B].object),delete k[B];delete U[z]}}delete n[R.id]}function v(R){for(let D in n){let L=n[D];for(let U in L){let z=L[U];if(z[R.id]===void 0)continue;let k=z[R.id];for(let B in k)h(k[B].object),delete k[B];delete z[R.id]}}}function w(R){for(let D in n){let L=n[D],U=R.isInstancedMesh===!0?R.id:0,z=L[U];if(z!==void 0){for(let k in z){let B=z[k];for(let $ in B)h(B[$].object),delete B[$];delete z[k]}delete L[U],Object.keys(L).length===0&&delete n[D]}}}function C(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:x,disableUnusedAttributes:_}}function bx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Tx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==$n&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let w=v===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ln&&v!==_n&&!w&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:M}}function wx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Rn,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||n!==0||i;return i=p,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,m=f.clipIntersection,x=f.clipShadows,g=s.get(f);if(!i||d===null||d.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,b=_*4,y=g.clippingState||null;l.value=y,y=h(d,p,b,u);for(let T=0;T!==b;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,u,d){let m=f!==null?f.length:0,x=null;if(m!==0){if(x=l.value,d!==!0||x===null){let g=u+m*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<g)&&(x=new Float32Array(g));for(let b=0,y=u;b!==m;++b,y+=4)o.copy(f[b]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}var Of=256,Ax=3,Ex=20,i0=256,s0=16,Cx=3,Rx=new P,Ix=new Jt,Dr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Rx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(Ix));let x=new Ar(n,i,h);return x.position.copy(a),x.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Of,fc(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===cs?this._setSize(t.image.length===0?Of:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_c(t,!1,!1),n=Math.log2(t)-Ax;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_c(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Px(),this._integrationMaterial=Lx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/s0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Cx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Px(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function Lx(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s0}},`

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
	`)}function Dx(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ex}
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
	`)}function Nx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Fo||u===Oo)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let m=new Yo(d.height);return m.fromEquirectangularTexture(s,p),t.set(p,m),p.addEventListener("dispose",c),a(m.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===Fo||u===Oo,m=u===Wi||u===cs;if(d||m){let x=e.get(p),g=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Dr(s)),x=d?n.fromEquirectangular(p,x):n.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),x.texture;if(x!==void 0)return x.texture;{let _=p.image;return d&&_&&_.height>0||m&&_&&l(_)?(n===null&&(n=new Dr(s)),x=d?n.fromEquirectangular(p):n.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,e.set(p,x),p.addEventListener("dispose",h),x.texture):null}}}return p}function a(p,u){return u===Fo?p.mapping=Wi:u===Oo&&(p.mapping=cs),p}function l(p){let u=0,d=6;for(let m=0;m<d;m++)p[m]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function Ux(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&qn("WebGLRenderer: "+n+" extension not supported."),i}}}function Fx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,m){return i[m.id]!==void 0||(m.addEventListener("dispose",a),i[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function h(d){let m=d.attributes;for(let x in m)t.update(m[x],s.ARRAY_BUFFER)}function f(d){let m=d.index,x=d.attributes.position,g=0;if(x===void 0)return;let _=m!==null?m.count:x.count-1,b=x.count>=65535?Es:As,y=new b(Math.ceil(_/3)*6,1),T=y.array;if(m!==null){let v=m.array;g=m.version;for(let w=0,C=0;w<_;w+=3){let S=v[w+0],R=v[w+1],D=v[w+2];T[C++]=S,T[C++]=R,T[C++]=R,T[C++]=D,T[C++]=D,T[C++]=S}}else{g=x.version;for(let v=0,w=0;v<_;v+=3){let C=v+0,S=v+1,R=v+2;T[w++]=C,T[w++]=S,T[w++]=S,T[w++]=R,T[w++]=R,T[w++]=C}}y.version=g;let M=r.get(d);M&&t.remove(M),r.set(d,y)}function p(d){let m=r.get(d);if(m){let x=d.index;x!==null&&m.version<x.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in i){let m=i[d].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function Ox(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){s.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,u){u!==0&&(s.drawElementsInstanced(n,p,r,f*o,u),e.update(p,n,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,u);let m=0;for(let x=0;x<u;x++)m+=p[x];e.update(m,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bx(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zx(s,t,e){let n=new WeakMap,i=new _e;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;u===!0&&(b=1),d===!0&&(b=2),m===!0&&(b=3);let y=a.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*f),v=new co(M,y,T,f);v.type=_n,v.needsUpdate=!0;let w=b*4;for(let S=0;S<f;S++){let R=x[S],D=g[S],L=_[S],U=y*T*4*S;for(let z=0;z<R.count;z++){let k=z*w;u===!0&&(i.fromBufferAttribute(R,z),M[U+k+0]=i.x,M[U+k+1]=i.y,M[U+k+2]=i.z,M[U+k+3]=0),d===!0&&(i.fromBufferAttribute(D,z),M[U+k+4]=i.x,M[U+k+5]=i.y,M[U+k+6]=i.z,M[U+k+7]=0),m===!0&&(i.fromBufferAttribute(L,z),M[U+k+8]=i.x,M[U+k+9]=i.y,M[U+k+10]=i.z,M[U+k+11]=L.itemSize===4?i.w:1)}}p={count:f,texture:v,size:new at(y,T)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<c.length;m++)u+=c[m];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function kx(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Gx={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[zh]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[Gh]:"AGX_TONE_MAPPING",[Vh]:"NEUTRAL_TONE_MAPPING",[kh]:"CUSTOM_TONE_MAPPING"};function Vx(s,t,e,n,i,r){let o=new un(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ne;h.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let f=new dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ot(h,f),u=new Po(-1,1,1,-1,0,1),d=null,m=null,x=!1,g,_=null,b=[],y=!1,T=performance.now();this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),l!==null&&l.setSize(M,v);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(M,v)}},this.setEffects=function(M){b=M,y=b.length>0&&b[0].isRenderPass===!0;let v=o.width,w=o.height;b.length>0&&a===null&&(a=new un(v,w,{type:An,depthBuffer:!1,stencilBuffer:!1}),l=new un(v,w,{type:An,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&b.some(S=>S.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ki(v,w),r===!0&&(c.format=bi,c.type=Ls)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(v,w),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,v){if(x||M.toneMapping===zn&&b.length===0)return!1;if(_=v,v!==null){let w=v.width,C=v.height;(o.width!==w||o.height!==C)&&this.setSize(w,C)}return y===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=zn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,x=!0;let v=performance.now(),w=(v-T)/1e3;T=v;let C=o,S=a;for(let R=0;R<b.length;R++){let D=b[R];D.enabled!==!1&&(D.render(M,S,C,w),D.needsSwap!==!1&&(C=S,S=S===a?l:a))}if(d!==M.outputColorSpace||m!==M.toneMapping){d=M.outputColorSpace,m=M.toneMapping,f.defines={},xe.getTransfer(d)===Ae&&(f.defines.SRGB_TRANSFER="");let R=Gx[m];R&&(f.defines[R]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(p,u),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var r0=new Tn,o0=new ki(1,1),a0=new xo(1),l0=new co,c0=new dr,h0=new go,Bf=[],zf=[],kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function Ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Bf[i];if(r===void 0&&(r=new Float32Array(i),Bf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function sn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function rn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function yc(s,t){let e=zf[t];e===void 0&&(e=new Int32Array(t),zf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2fv(this.addr,t),rn(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;s.uniform3fv(this.addr,t),rn(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4fv(this.addr,t),rn(e,t)}}function Yx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Vf.set(n),s.uniformMatrix2fv(this.addr,!1,Vf),rn(e,n)}}function Zx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Gf.set(n),s.uniformMatrix3fv(this.addr,!1,Gf),rn(e,n)}}function Jx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;kf.set(n),s.uniformMatrix4fv(this.addr,!1,kf),rn(e,n)}}function Kx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $x(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2iv(this.addr,t),rn(e,t)}}function Qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3iv(this.addr,t),rn(e,t)}}function jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4iv(this.addr,t),rn(e,t)}}function t_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2uiv(this.addr,t),rn(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3uiv(this.addr,t),rn(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4uiv(this.addr,t),rn(e,t)}}function Mc(s){return s.version===0&&(s.compareFunction=jh,s.needsUpdate=!0),s}function s_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Mc(o0):r=r0,e.setTexture2D(t||r,i)}function r_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||c0,i)}function o_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Mc(a0):r=h0,e.setTextureCube(t||r,i)}function a_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||l0,i)}function l_(s){switch(s){case 5126:return Hx;case 35664:return Wx;case 35665:return qx;case 35666:return Xx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return $x;case 35668:case 35672:return Qx;case 35669:case 35673:return jx;case 5125:return t_;case 36294:return e_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(s,t){s.uniform1fv(this.addr,t)}function h_(s,t){let e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function u_(s,t){let e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function d_(s,t){let e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function f_(s,t){let e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function p_(s,t){let e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function m_(s,t){let e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function g_(s,t){s.uniform1iv(this.addr,t)}function x_(s,t){s.uniform2iv(this.addr,t)}function __(s,t){s.uniform3iv(this.addr,t)}function v_(s,t){s.uniform4iv(this.addr,t)}function y_(s,t){s.uniform1uiv(this.addr,t)}function M_(s,t){s.uniform2uiv(this.addr,t)}function S_(s,t){s.uniform3uiv(this.addr,t)}function b_(s,t){s.uniform4uiv(this.addr,t)}function T_(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Mc(o0):o=r0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function w_(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||c0,r[o])}function A_(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Mc(a0):o=h0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function E_(s,t,e){let n=this.cache,i=t.length,r=yc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||l0,r[o])}function C_(s){switch(s){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return M_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}var mu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=l_(e.type)}},gu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C_(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Hf(s,t){s.seq.push(t),s.map[t.id]=t}function R_(s,t,e){let n=s.name,i=n.length;for(du.lastIndex=0;;){let r=du.exec(n),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Hf(e,c===void 0?new mu(a,s,t):new gu(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new xu(a),Hf(e,f)),e=f}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);R_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Wf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var I_=37297,P_=0;function L_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qf=new ee;function D_(s){xe._getMatrix(qf,xe.workingColorSpace,s);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case ro:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+L_(s.getShaderSource(t),a)}else return r}function N_(s,t){let e=D_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U_={[Oh]:"Linear",[Bh]:"Reinhard",[zh]:"Cineon",[Uo]:"ACESFilmic",[Gh]:"AgX",[Vh]:"Neutral",[kh]:"Custom"};function F_(s,t){let e=U_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new P;function O_(){xe.getLuminanceCoefficients(gc);let s=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function z_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xo(s){return s!==""}function Yf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Zf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G_=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(s){return s.replace(G_,V_)}function V_(s,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _u(e)}var H_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(s){return s.replace(H_,W_)}function W_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Kf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var q_={[Do]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function X_(s){return q_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y_={[cs]:"ENVMAP_MODE_REFRACTION"};function Z_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J_={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[af]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function K_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":J_[s.combine]||"ENVMAP_BLENDING_NONE"}function $_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=X_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z_(e),f=K_(e),p=B_(e),u=z_(r),d=i.createProgram(),m,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xo).join(`
`),m.length>0&&(m+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xo).join(`
`),x.length>0&&(x+=`
`)):(m=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),x=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?ue.tonemapping_pars_fragment:"",e.toneMapping!==zn?F_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,N_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=_u(o),o=Yf(o,e),o=Zf(o,e),a=_u(a),a=Yf(a,e),a=Zf(a,e),o=Jf(o),a=Jf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,x=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=g+m+o,b=g+x+a,y=Wf(i,i.VERTEX_SHADER,_),T=Wf(i,i.FRAGMENT_SHADER,b);i.attachShader(d,y),i.attachShader(d,T),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function M(S){if(s.debug.checkShaderErrors){let R=i.getProgramInfoLog(d)||"",D=i.getShaderInfoLog(y)||"",L=i.getShaderInfoLog(T)||"",U=R.trim(),z=D.trim(),k=L.trim(),B=!0,$=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,y,T);else{let X=Xf(i,y,"vertex"),tt=Xf(i,T,"fragment");$t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+X+`
`+tt)}else U!==""?Zt("WebGLProgram: Program Info Log:",U):(z===""||k==="")&&($=!1);$&&(S.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:m},fragmentShader:{log:k,prefix:x}})}i.deleteShader(y),i.deleteShader(T),v=new Lr(i,d),w=k_(i,d)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(d,I_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=T,this}var Q_=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new yu(t),e.set(t,n)),n}},yu=class{constructor(t){this.id=Q_++,this.code=t,this.usedTimes=0}};function j_(s){return s===hs||s===Vo||s===Ho}function tv(s,t,e,n,i,r){let o=new ho,a=new vu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,w,C,S,R,D){let L=S.fog,U=R.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||z,k),$=p[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ft=tt!==void 0?tt.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let Gt,J,pt,K;if($){let Rt=wi[$];Gt=Rt.vertexShader,J=Rt.fragmentShader}else{Gt=v.vertexShader,J=v.fragmentShader;let Rt=a.getVertexShaderStage(v),ce=a.getFragmentShaderStage(v);a.update(v,Rt,ce),pt=Rt.id,K=ce.id}let lt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),Dt=R.isInstancedMesh===!0,Ee=R.isBatchedMesh===!0,Xt=!!v.map,oe=!!v.matcap,Me=!!B,rt=Me&&B.isPMREMTexture===!0,yt=!!v.aoMap,xt=!!v.lightMap,Ut=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,ae=!!v.displacementMap,qt=!!v.emissiveMap,de=!!v.metalnessMap,me=!!v.roughnessMap,Te=v.anisotropy>0,O=v.clearcoat>0,Xe=v.diffuseRoughness>0,fe=v.dispersion>0,Ce=v.retroreflectivity>0,_t=v.iridescence>0,He=v.sheen>0,Kt=v.transmission>0,ie=Te&&!!v.anisotropyMap,I=O&&!!v.clearcoatMap,A=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ht=Xe&&!!v.diffuseRoughnessMap,it=_t&&!!v.iridescenceMap,vt=_t&&!!v.iridescenceThicknessMap,St=He&&!!v.sheenColorMap,et=He&&!!v.sheenRoughnessMap,nt=!!v.specularMap,Mt=!!v.specularColorMap,Ft=!!v.specularIntensityMap,N=Kt&&!!v.transmissionMap,j=Kt&&!!v.thicknessMap,ut=!!v.gradientMap,gt=!!v.alphaMap,At=v.alphaTest>0,Ct=!!v.alphaHash,Qt=!!v.extensions,dt=zn;v.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(dt=s.toneMapping);let le=rt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ht={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Gt,fragmentShader:J,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:K,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&R._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&R.instanceColor!==null,instancingMorph:Dt&&R.morphTexture!==null,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:oe,envMap:Me,envMapMode:Me&&B.mapping,envMapPMREM:rt,envMapMaxLod:rt?le.length-1:null,envMapSize:rt?le[0].width:null,aoMap:yt,lightMap:xt,bumpMap:Ut,normalMap:wt,displacementMap:ae,emissiveMap:qt,normalMapObjectSpace:wt&&v.normalMapType===df,normalMapTangentSpace:wt&&v.normalMapType===Wo,packedNormalMap:wt&&v.normalMapType===Wo&&j_(v.normalMap.format),metalnessMap:de,roughnessMap:me,anisotropy:Te,anisotropyMap:ie,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:Xe,diffuseRoughnessMap:ht,dispersion:fe,retroreflection:Ce,iridescence:_t,iridescenceMap:it,iridescenceThicknessMap:vt,sheen:He,sheenColorMap:St,sheenRoughnessMap:et,specularMap:nt,specularColorMap:Mt,specularIntensityMap:Ft,transmission:Kt,transmissionMap:N,thicknessMap:j,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Cr&&v.alphaToCoverage===!1,alphaMap:gt,alphaTest:At,alphaHash:Ct,combine:v.combine,mapUv:Xt&&u(v.map.channel),aoMapUv:yt&&u(v.aoMap.channel),lightMapUv:xt&&u(v.lightMap.channel),bumpMapUv:Ut&&u(v.bumpMap.channel),normalMapUv:wt&&u(v.normalMap.channel),displacementMapUv:ae&&u(v.displacementMap.channel),emissiveMapUv:qt&&u(v.emissiveMap.channel),metalnessMapUv:de&&u(v.metalnessMap.channel),roughnessMapUv:me&&u(v.roughnessMap.channel),anisotropyMapUv:ie&&u(v.anisotropyMap.channel),clearcoatMapUv:I&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(v.sheenRoughnessMap.channel),specularMapUv:nt&&u(v.specularMap.channel),specularColorMapUv:Mt&&u(v.specularColorMap.channel),specularIntensityMapUv:Ft&&u(v.specularIntensityMap.channel),transmissionMapUv:N&&u(v.transmissionMap.channel),thicknessMapUv:j&&u(v.thicknessMap.channel),alphaMapUv:gt&&u(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(wt||Te),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Xt||gt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ct,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Le,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function m(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(x(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function x(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let w=p[v.type],C;if(w){let S=wi[w];C=Pf.clone(S.uniforms)}else C=v.uniforms;return C}function b(v,w){let C=h.get(w);return C!==void 0?++C.usedTimes:(C=new $_(s,w,v,i),c.push(C),h.set(w,C)),C}function y(v){if(--v.usedTimes===0){let w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:m,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function ev(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function nv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $f(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Qf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,d,m,x,g){let _=s[t];return _===void 0?(_={id:p.id,object:p,geometry:u,material:d,materialVariant:o(p),groupOrder:m,renderOrder:p.renderOrder,z:x,group:g},s[t]=_):(_.id=p.id,_.object=p,_.geometry=u,_.material=d,_.materialVariant=o(p),_.groupOrder=m,_.renderOrder=p.renderOrder,_.z=x,_.group=g),t++,_}function l(p,u,d,m,x,g,_){_.reversedDepth===!0&&(x=-x);let b=a(p,u,d,m,x,g);d.transmission>0?n.push(b):d.transparent===!0?i.push(b):e.push(b)}function c(p,u,d,m,x,g){let _=a(p,u,d,m,x,g);d.transmission>0?n.unshift(_):d.transparent===!0?i.unshift(_):e.unshift(_)}function h(p,u){e.length>1&&e.sort(p||nv),n.length>1&&n.sort(u||$f),i.length>1&&i.sort(u||$f)}function f(){for(let p=t,u=s.length;p<u;p++){let d=s[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function iv(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Qf,s.set(n,[o])):i>=r.length?(o=new Qf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function sv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Jt};break;case"SpotLight":e={position:new P,direction:new P,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ov=0;function av(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function lv(s){let t=new sv,e=rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new kt,o=new kt;function a(c){let h=0,f=0,p=0,u=0,d=0,m=0,x=0,g=0,_=0,b=0,y=0,T=0,M=0,v=0,w=0,C=0;c.sort(av);for(let R=0,D=c.length;R<D;R++){let L=c[R],U=L.color,z=L.intensity,k=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hs?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*z,f+=U.g*z,p+=U.b*z;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[d]=tt,n.sunShadowMap[d]=B;let ft=X.getViewportCount();for(let mt=0;mt<ft;mt++)n.sunShadowMatrix[m+mt]=X.getMatrix(mt),n.sunShadowCascade[m+mt]=X._cascadeData[mt];m+=ft,d++}n.sun[u]=$,u++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[x]=tt,n.directionalShadowMap[x]=B,n.directionalShadowMatrix[x]=L.shadow.matrix,T++}n.directional[x]=$,x++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(z),$.distance=k,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let X=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=B,v++}_++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(U).multiplyScalar(z),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=$,b++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[g]=tt,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=L.shadow.matrix,M++}n.point[g]=$,g++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(z),$.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[y]=$,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let S=n.hash;(S.sunLength!==u||S.directionalLength!==x||S.pointLength!==g||S.spotLength!==_||S.rectAreaLength!==b||S.hemiLength!==y||S.numSunShadows!==d||S.numDirectionalShadows!==T||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==w)&&(n.sun.length=u,n.directional.length=x,n.spot.length=_,n.rectArea.length=b,n.point.length=g,n.hemi.length=y,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,S.sunLength=u,S.directionalLength=x,S.pointLength=g,S.spotLength=_,S.rectAreaLength=b,S.hemiLength=y,S.numSunShadows=d,S.numDirectionalShadows=T,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=w,n.version=ov++)}function l(c,h){let f=0,p=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[p];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(y.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let T=n.hemi[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function jf(s){let t=new lv(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function cv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new jf(s),t.set(i,[a])):r>=o.length?(a=new jf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,dv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],fv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],t0=new kt,qo=new P,fu=new P;function pv(s,t,e){let n=new ns,i=new at,r=new at,o=new _e,a=new fl,l=new pl,c={},h=e.maxTextureSize,f={[ls]:nn,[nn]:ls,[Le]:Le},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new ne;d.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new ot(d,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let g=this.type;this.render=function(M,v,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===El&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let C=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Is),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=g!==this.type;L&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=M.length;U<z;U++){let k=M[U],B=k.shadow;if(B===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let $=B.getFrameExtents();i.multiply($),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Er){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new un(i.x,i.y,{format:hs,type:An,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new ki(i.x,i.y,_n),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=Mi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge}else k.isPointLight?(B.map=new Yo(i.x),B.map.depthTexture=new xo(i.x,hi)):(B.map=new un(i.x,i.y),B.map.depthTexture=new ki(i.x,i.y,hi)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=Mi,this.type===Do?(B.map.depthTexture.compareFunction=X?Qh:$h,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ge,B.map.depthTexture.magFilter=Ge);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,w);let ft=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:w.layers;for(let mt=0;mt<tt;mt++){let Gt=B.getCamera(mt);if(k.isPointLight){let J=B.camera,pt=B.matrix,K=k.distance||J.far;K!==J.far&&(J.far=K,J.updateProjectionMatrix()),qo.setFromMatrixPosition(k.matrixWorld),J.position.copy(qo),fu.copy(J.position),fu.add(dv[mt]),J.up.copy(fv[mt]),J.lookAt(fu),J.updateMatrixWorld(),pt.makeTranslation(-qo.x,-qo.y,-qo.z),t0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(t0,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,mt),s.clear();else{mt===0&&(s.setRenderTarget(B.map),s.clear());let J=B.getViewport(mt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),D.viewport(o)}n=B.getFrustum(mt),y(v,w,Gt,k,ft,this.type)}B.isPointLightShadow!==!0&&this.type===Er&&_(B,w),B.needsUpdate=!1}g=this.type,x.needsUpdate=!1,s.setRenderTarget(C,S,R)};function _(M,v){let w=t.update(m);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new un(i.x,i.y,{format:hs,type:An}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,w,p,m,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,w,u,m,null)}function b(M,v,w,C){let S=null,R=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=w.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=S.uuid,L=v.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let z=U[L];z===void 0&&(z=S.clone(),U[L]=z,v.addEventListener("dispose",T)),S=z}if(S.visible=v.visible,S.wireframe=v.wireframe,C===Er?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:f[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=s.properties.get(S);D.light=w}return S}function y(M,v,w,C,S,R){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===Er)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let U=t.update(M),z=M.material;if(Array.isArray(z)){let k=U.groups;for(let B=0,$=k.length;B<$;B++){let X=k[B],tt=z[X.materialIndex];if(tt&&tt.visible){let ft=b(M,tt,C,R);M.onBeforeShadow(s,M,v,w,U,ft,X),s.renderBufferDirect(w,null,U,ft,M,X),M.onAfterShadow(s,M,v,w,U,ft,X)}}}else if(z.visible){let k=b(M,z,C,R);M.onBeforeShadow(s,M,v,w,U,k,null),s.renderBufferDirect(w,null,U,k,M,null),M.onAfterShadow(s,M,v,w,U,k,null)}}let L=M.children;for(let U=0,z=L.length;U<z;U++)y(L[U],v,w,C,S,R)}function T(M){M.target.removeEventListener("dispose",T);for(let w in c){let C=c[w],S=M.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}function mv(s,t){function e(){let N=!1,j=new _e,ut=null,gt=new _e(0,0,0,0);return{setMask:function(At){ut!==At&&!N&&(s.colorMask(At,At,At,At),ut=At)},setLocked:function(At){N=At},setClear:function(At,Ct,Qt,dt,le){le===!0&&(At*=dt,Ct*=dt,Qt*=dt),j.set(At,Ct,Qt,dt),gt.equals(j)===!1&&(s.clearColor(At,Ct,Qt,dt),gt.copy(j))},reset:function(){N=!1,ut=null,gt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,ut=null,gt=null,At=null;return{setReversed:function(Ct){if(j!==Ct){let Qt=t.get("EXT_clip_control");Ct?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),j=Ct;let dt=At;At=null,this.setClear(dt)}},getReversed:function(){return j},setTest:function(Ct){Ct?ct(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(Ct){ut!==Ct&&!N&&(s.depthMask(Ct),ut=Ct)},setFunc:function(Ct){if(j&&(Ct=Sf[Ct]),gt!==Ct){switch(Ct){case qa:s.depthFunc(s.NEVER);break;case Xa:s.depthFunc(s.ALWAYS);break;case Ya:s.depthFunc(s.LESS);break;case lr:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case Ja:s.depthFunc(s.GEQUAL);break;case Ka:s.depthFunc(s.GREATER);break;case $a:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}gt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,j&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){N=!1,ut=null,gt=null,At=null,j=!1}}}function i(){let N=!1,j=null,ut=null,gt=null,At=null,Ct=null,Qt=null,dt=null,le=null;return{setTest:function(Ht){N||(Ht?ct(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(Ht){j!==Ht&&!N&&(s.stencilMask(Ht),j=Ht)},setFunc:function(Ht,Rt,ce){(ut!==Ht||gt!==Rt||At!==ce)&&(s.stencilFunc(Ht,Rt,ce),ut=Ht,gt=Rt,At=ce)},setOp:function(Ht,Rt,ce){(Ct!==Ht||Qt!==Rt||dt!==ce)&&(s.stencilOp(Ht,Rt,ce),Ct=Ht,Qt=Rt,dt=ce)},setLocked:function(Ht){N=Ht},setClear:function(Ht){le!==Ht&&(s.clearStencil(Ht),le=Ht)},reset:function(){N=!1,j=null,ut=null,gt=null,At=null,Ct=null,Qt=null,dt=null,le=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],m=null,x=!1,g=null,_=null,b=null,y=null,T=null,M=null,v=null,w=new Jt(0,0,0),C=0,S=!1,R=null,D=null,L=null,U=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=$>=2);let tt=null,ft={},mt=s.getParameter(s.SCISSOR_BOX),Gt=s.getParameter(s.VIEWPORT),J=new _e().fromArray(mt),pt=new _e().fromArray(Gt);function K(N,j,ut,gt){let At=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(N,Ct),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<ut;Qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,gt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(j+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Ct}let lt={};lt[s.TEXTURE_2D]=K(s.TEXTURE_2D,s.TEXTURE_2D,1),lt[s.TEXTURE_CUBE_MAP]=K(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[s.TEXTURE_2D_ARRAY]=K(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),lt[s.TEXTURE_3D]=K(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(lr),wt(!1),ae(Dh),ct(s.CULL_FACE),xt(Is);function ct(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ee(N,j){return N===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===j&&p[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),p[s.DRAW_FRAMEBUFFER]=j,p[s.READ_FRAMEBUFFER]=j,!0):p[N]===j?!1:(s.bindFramebuffer(N,j),p[N]=j,!0)}function Xt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),p[N]||null}function oe(N,j){let ut=d,gt=!1;if(N){ut=u.get(j),ut===void 0&&(ut=[],u.set(j,ut));let At=N.textures;if(ut.length!==At.length||ut[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Qt=At.length;Ct<Qt;Ct++)ut[Ct]=s.COLOR_ATTACHMENT0+Ct;ut.length=At.length,gt=!0}}else ut[0]!==s.BACK&&(ut[0]=s.BACK,gt=!0);gt&&s.drawBuffers(ut)}function Me(N){return m!==N?(s.useProgram(N),m=N,!0):!1}let rt={[Ps]:s.FUNC_ADD,[Wd]:s.FUNC_SUBTRACT,[qd]:s.FUNC_REVERSE_SUBTRACT};rt[Xd]=s.MIN,rt[Yd]=s.MAX;let yt={[Zd]:s.ZERO,[No]:s.ONE,[Jd]:s.SRC_COLOR,[Fh]:s.SRC_ALPHA,[ef]:s.SRC_ALPHA_SATURATE,[jd]:s.DST_COLOR,[$d]:s.DST_ALPHA,[Kd]:s.ONE_MINUS_SRC_COLOR,[Rr]:s.ONE_MINUS_SRC_ALPHA,[tf]:s.ONE_MINUS_DST_COLOR,[Qd]:s.ONE_MINUS_DST_ALPHA,[nf]:s.CONSTANT_COLOR,[sf]:s.ONE_MINUS_CONSTANT_COLOR,[rf]:s.CONSTANT_ALPHA,[of]:s.ONE_MINUS_CONSTANT_ALPHA};function xt(N,j,ut,gt,At,Ct,Qt,dt,le,Ht){if(N===Is){x===!0&&(Dt(s.BLEND),x=!1);return}if(x===!1&&(ct(s.BLEND),x=!0),N!==Cl){if(N!==g||Ht!==S){if((_!==Ps||T!==Ps)&&(s.blendEquation(s.FUNC_ADD),_=Ps,T=Ps),Ht)switch(N){case Cr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hi:s.blendFunc(s.ONE,s.ONE);break;case Nh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case Cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}b=null,y=null,M=null,v=null,w.set(0,0,0),C=0,g=N,S=Ht}return}At=At||j,Ct=Ct||ut,Qt=Qt||gt,(j!==_||At!==T)&&(s.blendEquationSeparate(rt[j],rt[At]),_=j,T=At),(ut!==b||gt!==y||Ct!==M||Qt!==v)&&(s.blendFuncSeparate(yt[ut],yt[gt],yt[Ct],yt[Qt]),b=ut,y=gt,M=Ct,v=Qt),(dt.equals(w)===!1||le!==C)&&(s.blendColor(dt.r,dt.g,dt.b,le),w.copy(dt),C=le),g=N,S=!1}function Ut(N,j){N.side===Le?Dt(s.CULL_FACE):ct(s.CULL_FACE);let ut=N.side===nn;j&&(ut=!ut),wt(ut),N.blending===Cr&&N.transparent===!1?xt(Is):xt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let gt=N.stencilWrite;a.setTest(gt),gt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){R!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),R=N)}function ae(N){N!==Vd?(ct(s.CULL_FACE),N!==D&&(N===Dh?s.cullFace(s.BACK):N===Hd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),D=N}function qt(N){N!==L&&(B&&s.lineWidth(N),L=N)}function de(N,j,ut){N?(ct(s.POLYGON_OFFSET_FILL),(U!==j||z!==ut)&&(U=j,z=ut,o.getReversed()&&(j=-j,ut=-ut),s.polygonOffset(j,ut))):Dt(s.POLYGON_OFFSET_FILL)}function me(N){N?ct(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function Te(N){N===void 0&&(N=s.TEXTURE0+k-1),tt!==N&&(s.activeTexture(N),tt=N)}function O(N,j,ut){ut===void 0&&(tt===null?ut=s.TEXTURE0+k-1:ut=tt);let gt=ft[ut];gt===void 0&&(gt={type:void 0,texture:void 0},ft[ut]=gt),(gt.type!==N||gt.texture!==j)&&(tt!==ut&&(s.activeTexture(ut),tt=ut),s.bindTexture(N,j||lt[N]),gt.type=N,gt.texture=j)}function Xe(){let N=ft[tt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{s.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function _t(){try{s.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function He(){try{s.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Kt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ie(){try{s.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function I(){try{s.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function A(){try{s.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function G(){try{s.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ht(){try{s.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function it(N){return f[N]!==void 0?f[N]:s.getParameter(N)}function vt(N,j){f[N]!==j&&(s.pixelStorei(N,j),f[N]=j)}function St(N){J.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),J.copy(N))}function et(N){pt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),pt.copy(N))}function nt(N,j){let ut=c.get(j);ut===void 0&&(ut=new WeakMap,c.set(j,ut));let gt=ut.get(N);gt===void 0&&(gt=s.getUniformBlockIndex(j,N.name),s.uniformBlockBinding(j,gt,gt),ut.set(N,gt))}function Mt(N,j,ut){let At=c.get(j).get(N);l[At]!==ut&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,ut),l[At]=ut)}function Ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,ft={},p={},l={},u=new WeakMap,d=[],m=null,x=!1,g=null,_=null,b=null,y=null,T=null,M=null,v=null,w=new Jt(0,0,0),C=0,S=!1,R=null,D=null,L=null,U=null,z=null,J.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:Dt,bindFramebuffer:Ee,getBoundFramebuffer:Xt,drawBuffers:oe,useProgram:Me,setBlending:xt,setMaterial:Ut,setFlipSided:wt,setCullFace:ae,setLineWidth:qt,setPolygonOffset:de,setScissorTest:me,activeTexture:Te,bindTexture:O,unbindTexture:Xe,compressedTexImage2D:fe,compressedTexImage3D:Ce,texImage2D:G,texImage3D:ht,pixelStorei:vt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:A,texSubImage2D:_t,texSubImage3D:He,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ie,scissor:St,viewport:et,reset:Ft}}function gv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,m=new FinalizationRegistry(I=>d.delete(I)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return x?new OffscreenCanvas(I,A):oo("canvas")}function _(I,A,G){let ht=1,it=ie(I);if((it.width>G||it.height>G)&&(ht=G/Math.max(it.width,it.height)),ht<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let vt=Math.floor(ht*it.width),St=Math.floor(ht*it.height);p===void 0&&(p=g(vt,St));let et=A?g(vt,St):p;return et.width=vt,et.height=St,et.getContext("2d").drawImage(I,0,0,vt,St),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+vt+"x"+St+")."),et}else return"data"in I&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function b(I){return I.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function y(I){s.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(I,A,G,ht,it,vt=!1){if(I!==null){if(s[I]!==void 0)return s[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8),G===s.UNSIGNED_SHORT&&St&&(et=St.R16_EXT),G===s.SHORT&&St&&(et=St.R16_SNORM_EXT)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),A===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8),G===s.UNSIGNED_SHORT&&St&&(et=St.RG16_EXT),G===s.SHORT&&St&&(et=St.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RG8UI),G===s.UNSIGNED_SHORT&&(et=s.RG16UI),G===s.UNSIGNED_INT&&(et=s.RG32UI),G===s.BYTE&&(et=s.RG8I),G===s.SHORT&&(et=s.RG16I),G===s.INT&&(et=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGB8UI),G===s.UNSIGNED_SHORT&&(et=s.RGB16UI),G===s.UNSIGNED_INT&&(et=s.RGB32UI),G===s.BYTE&&(et=s.RGB8I),G===s.SHORT&&(et=s.RGB16I),G===s.INT&&(et=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),G===s.UNSIGNED_INT&&(et=s.RGBA32UI),G===s.BYTE&&(et=s.RGBA8I),G===s.SHORT&&(et=s.RGBA16I),G===s.INT&&(et=s.RGBA32I)),A===s.RGB&&(G===s.UNSIGNED_SHORT&&St&&(et=St.RGB16_EXT),G===s.SHORT&&St&&(et=St.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),A===s.RGBA){let nt=vt?ro:xe.getTransfer(it);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=nt===Ae?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&St&&(et=St.RGBA16_EXT),G===s.SHORT&&St&&(et=St.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(I,A){let G;return I?A===null||A===hi||A===Ls?G=s.DEPTH24_STENCIL8:A===_n?G=s.DEPTH32F_STENCIL8:A===Ir&&(G=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hi||A===Ls?G=s.DEPTH_COMPONENT24:A===_n?G=s.DEPTH_COMPONENT32F:A===Ir&&(G=s.DEPTH_COMPONENT16),G}function w(I,A){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function C(I){let A=new WeakRef(I);n.get(I).__ref=A,d.add(A),m.register(I,A,A)}function S(I){let A=n.get(I).__ref;A!==void 0&&(d.delete(A),m.unregister(A))}function R(I){L(I.target)}function D(I){U(I.target)}function L(I){I.removeEventListener("dispose",R),S(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function U(I){I.removeEventListener("dispose",D),S(I),$(I)}function z(){for(let I of d){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):L(A))}d.clear(),f.clear()}function k(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,ht=u.get(G);if(ht){let it=ht[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(I),Object.keys(ht).length===0&&u.delete(G)}n.remove(I)}function B(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let G=I.source,ht=u.get(G);delete ht[A.__cacheKey],o.memory.textures--}function $(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let vt=0;vt<A.__webglFramebuffer[it].length;vt++)s.deleteFramebuffer(A.__webglFramebuffer[it][vt]);else s.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)s.deleteFramebuffer(A.__webglFramebuffer[it]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ht=I.textures;for(let it=0,vt=ht.length;it<vt;it++){let St=n.get(ht[it]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ht[it])}n.remove(I)}let X=0;function tt(){X=0}function ft(){return X}function mt(I){X=I}function Gt(){let I=X;return I>=i.maxTextures&&Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,I}function J(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function pt(I,A){let G=n.get(I);if(I.isVideoTexture&&He(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ht=I.image;if(ht===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function K(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){xt(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function lt(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){xt(G,I,A);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function ct(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Ut(G,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let Dt={[oi]:s.REPEAT,[yi]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},Ee={[Ge]:s.NEAREST,[Il]:s.NEAREST_MIPMAP_NEAREST,[Wh]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[hf]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},Xt={[pf]:s.NEVER,[jh]:s.ALWAYS,[mf]:s.LESS,[$h]:s.LEQUAL,[gf]:s.EQUAL,[Qh]:s.GEQUAL,[xf]:s.GREATER,[_f]:s.NOTEQUAL};function oe(I,A){let G=A.magFilter,ht=A.minFilter;if(A.type===_n&&A.format!==Mi&&A.format!==bi&&t.has("OES_texture_float_linear")===!1&&((G!==Ge||ht!==Ge&&ht!==Il)&&qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ge,ht=ht!==Ge&&ht!==en&&A.mipmaps.length>0?Il:Ge),s.texParameteri(I,s.TEXTURE_WRAP_S,Dt[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Dt[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Dt[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ee[G]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ee[ht]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ge||A.minFilter!==Wh&&A.minFilter!==qi||A.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Me(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",R),C(A));let ht=A.source,it=u.get(ht);it===void 0&&(it={},u.set(ht,it));let vt=J(A);if(vt!==I.__cacheKey){it[vt]===void 0&&(it[vt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[vt].usedTimes++;let St=it[I.__cacheKey];St!==void 0&&(it[I.__cacheKey].usedTimes--,St.usedTimes===0&&B(A)),I.__cacheKey=vt,I.__webglTexture=it[vt].texture}return G}function rt(I,A,G){return Math.floor(Math.floor(I/G)/A)}function yt(I,A,G,ht){let vt=I.updateRanges;if(vt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,G,ht,A.data);else{vt.sort((Ft,N)=>Ft.start-N.start);let St=0;for(let Ft=1;Ft<vt.length;Ft++){let N=vt[St],j=vt[Ft],ut=N.start+N.count,gt=rt(j.start,A.width,4),At=rt(N.start,A.width,4);j.start<=ut+1&&gt===At&&rt(j.start+j.count-1,A.width,4)===gt?N.count=Math.max(N.count,j.start+j.count-N.start):(++St,vt[St]=j)}vt.length=St+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ft=0,N=vt.length;Ft<N;Ft++){let j=vt[Ft],ut=Math.floor(j.start/4),gt=Math.ceil(j.count/4),At=ut%A.width,Ct=Math.floor(ut/A.width),Qt=gt,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,At,Ct,Qt,dt,G,ht,A.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function xt(I,A,G){let ht=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ht=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ht=s.TEXTURE_3D);let it=Me(I,A),vt=A.source;e.bindTexture(ht,I.__webglTexture,s.TEXTURE0+G);let St=n.get(vt);if(vt.version!==St.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let dt=xe.getPrimaries(xe.workingColorSpace),le=A.colorSpace===Xi?null:xe.getPrimaries(A.colorSpace),Ht=A.colorSpace===Xi||dt===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=_(A.image,!1,i.maxTextureSize);nt=Kt(A,nt);let Mt=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),N=M(A.internalFormat,Mt,Ft,A.normalized,A.colorSpace,A.isVideoTexture);oe(ht,A);let j,ut=A.mipmaps,gt=A.isVideoTexture!==!0,At=St.__version===void 0||it===!0,Ct=vt.dataReady,Qt=w(A,nt);if(A.isDepthTexture)N=v(A.format===bi,A.type),At&&(gt?e.texStorage2D(s.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,N,nt.width,nt.height,0,Mt,Ft,null));else if(A.isDataTexture)if(ut.length>0){gt&&At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,ut[0].width,ut[0].height);for(let dt=0,le=ut.length;dt<le;dt++)j=ut[dt],gt?Ct&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,Mt,Ft,j.data):e.texImage2D(s.TEXTURE_2D,dt,N,j.width,j.height,0,Mt,Ft,j.data);A.generateMipmaps=!1}else gt?(At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,nt.width,nt.height),Ct&&yt(A,nt,Mt,Ft)):e.texImage2D(s.TEXTURE_2D,0,N,nt.width,nt.height,0,Mt,Ft,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){gt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,N,ut[0].width,ut[0].height,nt.depth);for(let dt=0,le=ut.length;dt<le;dt++)if(j=ut[dt],A.format!==$n)if(Mt!==null)if(gt){if(Ct)if(A.layerUpdates.size>0){let Ht=ou(j.width,j.height,A.format,A.type);for(let Rt of A.layerUpdates){let ce=j.data.subarray(Rt*Ht/j.data.BYTES_PER_ELEMENT,(Rt+1)*Ht/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,Rt,j.width,j.height,1,Mt,ce)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,nt.depth,Mt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,N,j.width,j.height,nt.depth,0,j.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,j.width,j.height,nt.depth,Mt,Ft,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,N,j.width,j.height,nt.depth,0,Mt,Ft,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{gt&&At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,ut[0].width,ut[0].height);for(let dt=0,le=ut.length;dt<le;dt++)j=ut[dt],A.format!==$n?Mt!==null?gt?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,N,j.width,j.height,0,j.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Ct&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,j.width,j.height,Mt,Ft,j.data):e.texImage2D(s.TEXTURE_2D,dt,N,j.width,j.height,0,Mt,Ft,j.data)}else if(A.isDataArrayTexture)if(gt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,N,nt.width,nt.height,nt.depth),Ct)if(A.layerUpdates.size>0){let dt=ou(nt.width,nt.height,A.format,A.type);for(let le of A.layerUpdates){let Ht=nt.data.subarray(le*dt/nt.data.BYTES_PER_ELEMENT,(le+1)*dt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,nt.width,nt.height,1,Mt,Ft,Ht)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ft,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,Mt,Ft,nt.data);else if(A.isData3DTexture)gt?(At&&e.texStorage3D(s.TEXTURE_3D,Qt,N,nt.width,nt.height,nt.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ft,nt.data)):e.texImage3D(s.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,Mt,Ft,nt.data);else if(A.isFramebufferTexture){if(At)if(gt)e.texStorage2D(s.TEXTURE_2D,Qt,N,nt.width,nt.height);else{let dt=nt.width,le=nt.height;for(let Ht=0;Ht<Qt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,N,dt,le,0,Mt,Ft,null),dt>>=1,le>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let dt=s.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==dt){dt.appendChild(nt),f.add(A),dt.onpaint=ce=>{let Ye=ce.changedElements;for(let ti of f)Ye.includes(ti.image)&&(ti.needsUpdate=!0)},dt.requestPaint();return}let le;try{le=dt.getElementImageDefaultSize(nt)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;dt.requestPaint();return}let Ht=Math.ceil(le.width),Rt=Math.ceil(le.height);if(Ht===0||Rt===0)return;(At||I.__width!==Ht||I.__height!==Rt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ht,Rt,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ht,I.__height=Rt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,nt,{width:Ht,height:Rt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(gt&&At){let dt=ie(ut[0]);e.texStorage2D(s.TEXTURE_2D,Qt,N,dt.width,dt.height)}for(let dt=0,le=ut.length;dt<le;dt++)j=ut[dt],gt?Ct&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,Mt,Ft,j):e.texImage2D(s.TEXTURE_2D,dt,N,Mt,Ft,j);A.generateMipmaps=!1}else if(gt){if(At){let dt=ie(nt);e.texStorage2D(s.TEXTURE_2D,Qt,N,dt.width,dt.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Ft,nt)}else e.texImage2D(s.TEXTURE_2D,0,N,Mt,Ft,nt);b(A)&&A.mipmapsAutoUpdate===!0&&y(ht),St.__version=vt.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Ut(I,A,G){if(A.image.length!==6)return;let ht=Me(I,A),it=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let vt=n.get(it);if(it.version!==vt.__version||ht===!0){e.activeTexture(s.TEXTURE0+G);let St=xe.getPrimaries(xe.workingColorSpace),et=A.colorSpace===Xi?null:xe.getPrimaries(A.colorSpace),nt=A.colorSpace===Xi||St===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ft=A.image[0]&&A.image[0].isDataTexture,N=[];for(let Rt=0;Rt<6;Rt++)!Mt&&!Ft?N[Rt]=_(A.image[Rt],!0,i.maxCubemapSize):N[Rt]=Ft?A.image[Rt].image:A.image[Rt],N[Rt]=Kt(A,N[Rt]);let j=N[0],ut=r.convert(A.format,A.colorSpace),gt=r.convert(A.type),At=M(A.internalFormat,ut,gt,A.normalized,A.colorSpace),Ct=A.isVideoTexture!==!0,Qt=vt.__version===void 0||ht===!0,dt=it.dataReady,le=w(A,j);oe(s.TEXTURE_CUBE_MAP,A);let Ht;if(A.isDepthTexture){if(At=v(A.format===bi,A.type),Qt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,j.width,j.height,0,ut,gt,null)}else if(Mt){Ct&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,le,At,j.width,j.height);for(let Rt=0;Rt<6;Rt++){Ht=N[Rt].mipmaps;for(let ce=0;ce<Ht.length;ce++){let Ye=Ht[ce];A.format!==$n?ut!==null?Ct?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,Ye.width,Ye.height,ut,Ye.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,At,Ye.width,Ye.height,0,Ye.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,0,0,Ye.width,Ye.height,ut,gt,Ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce,At,Ye.width,Ye.height,0,ut,gt,Ye.data)}}}else{if(Ht=A.mipmaps,Ct&&Qt){Ht.length>0&&le++;let Rt=ie(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,le,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Ft){Ct?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,N[Rt].width,N[Rt].height,ut,gt,N[Rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,N[Rt].width,N[Rt].height,0,ut,gt,N[Rt].data);for(let ce=0;ce<Ht.length;ce++){let ti=Ht[ce].image[Rt].image;Ct?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,ti.width,ti.height,ut,gt,ti.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,At,ti.width,ti.height,0,ut,gt,ti.data)}}else{Ct?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ut,gt,N[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,ut,gt,N[Rt]);for(let ce=0;ce<Ht.length;ce++){let Ye=Ht[ce];Ct?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,0,0,ut,gt,Ye.image[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ce+1,At,ut,gt,Ye.image[Rt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),vt.__version=it.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function wt(I,A,G,ht,it,vt){let St=r.convert(G.format,G.colorSpace),et=r.convert(G.type),nt=M(G.internalFormat,St,et,G.normalized,G.colorSpace),Mt=n.get(A),Ft=n.get(G);if(Ft.__renderTarget=A,!Mt.__hasExternalTextures){let N=Math.max(1,A.width>>vt),j=Math.max(1,A.height>>vt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,vt,nt,N,j,A.depth,0,St,et,null):e.texImage2D(it,vt,nt,N,j,0,St,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),_t(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,it,Ft.__webglTexture,0,Ce(A)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ht,it,Ft.__webglTexture,vt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(I,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let ht=A.depthTexture,it=ht&&ht.isDepthTexture?ht.type:null,vt=v(A.stencilBuffer,it),St=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_t(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),vt,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),vt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,vt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,I)}else{let ht=A.textures;for(let it=0;it<ht.length;it++){let vt=ht[it],St=r.convert(vt.format,vt.colorSpace),et=r.convert(vt.type),nt=M(vt.internalFormat,St,et,vt.normalized,vt.colorSpace);_t(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),nt,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),nt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,nt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qt(I,A,G){let ht=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(A.depthTexture);it.__renderTarget=A;let vt=ht?A.depthTexture.image[0]:A.depthTexture.image;(!it.__webglTexture||vt.width!==A.width||vt.height!==A.height)&&(vt.width=A.width,vt.height=A.height,A.depthTexture.needsUpdate=!0),ht?ct(A.depthTexture,0):pt(A.depthTexture,0);let St=it.__webglTexture,et=Ce(A),nt=ht?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,Mt=A.depthTexture.format===bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Mi)_t(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,nt,St,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,nt,St,0);else if(A.depthTexture.format===bi)_t(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,nt,St,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ht){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ht.removeEventListener("dispose",it)};ht.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=ht}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ht=0;ht<6;ht++)qt(A.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?qt(A.__webglFramebuffer[0],I,0):qt(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ht]),A.__webglDepthbuffer[ht]===void 0)A.__webglDepthbuffer[ht]=s.createRenderbuffer(),ae(A.__webglDepthbuffer[ht],I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer[ht];s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,vt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ae(A.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,vt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,vt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(I,A,G){let ht=n.get(I);A!==void 0&&wt(ht.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&de(I)}function Te(I){let A=I.texture,G=n.get(I),ht=n.get(A);I.addEventListener("dispose",D),C(I);let it=I.textures,vt=I.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture()),ht.__version=A.version,o.memory.textures++),vt){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let nt=0;nt<A.mipmaps.length;nt++)G.__webglFramebuffer[et][nt]=s.createFramebuffer()}else G.__webglFramebuffer[et]=s.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)G.__webglFramebuffer[et]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(St)for(let et=0,nt=it.length;et<nt;et++){let Mt=n.get(it[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&_t(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];G.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let Mt=r.convert(nt.format,nt.colorSpace),Ft=r.convert(nt.type),N=M(nt.internalFormat,Mt,Ft,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),j=Ce(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,N,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,G.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(vt){e.bindTexture(s.TEXTURE_CUBE_MAP,ht.__webglTexture),oe(s.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)wt(G.__webglFramebuffer[et][nt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else wt(G.__webglFramebuffer[et],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(A)?y(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let et=0,nt=it.length;et<nt;et++){let Mt=it[et],Ft=n.get(Mt),N=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ft.__webglTexture),oe(N,Mt),wt(G.__webglFramebuffer,I,Mt,s.COLOR_ATTACHMENT0+et,N,0),b(Mt)&&y(N)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),oe(et,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)wt(G.__webglFramebuffer[nt],I,A,s.COLOR_ATTACHMENT0,et,nt);else wt(G.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,et,0);b(A)?y(et):A.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&de(I)}function O(I){let A=I.textures;for(let G=0,ht=A.length;G<ht;G++){let it=A[G];if(b(it)&&it.mipmapsAutoUpdate===!0){let vt=T(I),St=n.get(it).__webglTexture;e.bindTexture(vt,St),y(vt),e.unbindTexture()}}}let Xe=[];function fe(I){if(I.samples>0){if(_t(I)===!1){let A=I.textures,G=I.width,ht=I.height,it=s.COLOR_BUFFER_BIT,vt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(I),et=A.length>1;if(et)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ft=n.get(A[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ft,0)}s.blitFramebuffer(0,0,G,ht,0,0,G,ht,it,s.NEAREST),l===!0&&(Xe.length=0,Xe.push(s.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Xe.push(vt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Xe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ft=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Ft,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ce(I){return Math.min(i.maxSamples,I.samples)}function _t(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Kt(I,A){let G=I.colorSpace,ht=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==so&&G!==Xi&&(xe.getTransfer(G)===Ae?(ht!==$n||it!==ln)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),A}function ie(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Gt,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=mt,this.setTexture2D=pt,this.setTexture2DArray=K,this.setTexture3D=lt,this.setTextureCube=ct,this.rebindTextures=me,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=_t,this.dispose=z}function xv(s,t){function e(n,i=Xi){let r,o=xe.getTransfer(i);if(n===ln)return s.UNSIGNED_BYTE;if(n===Ll)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qh)return s.BYTE;if(n===Xh)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Pl)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===An)return s.HALF_FLOAT;if(n===Jh)return s.ALPHA;if(n===Kh)return s.RGB;if(n===$n)return s.RGBA;if(n===Mi)return s.DEPTH_COMPONENT;if(n===bi)return s.DEPTH_STENCIL;if(n===Pr)return s.RED;if(n===Nl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===Ul)return s.RG_INTEGER;if(n===Fl)return s.RGBA_INTEGER;if(n===Bo||n===zo||n===ko||n===Go)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Vl||n===Hl||n===Wl||n===ql||n===Vo||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Gl||n===Vl)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hc||n===uc||n===Ho||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:_v,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ot(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Si{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,m=typeof XRWebGLBinding!="undefined",x=new Mu,g={},_=e.getContextAttributes(),b=null,y=null,T=[],M=[],v=new at,w=null,C=null,S=new Je;S.viewport=new _e;let R=new Je;R.viewport=new _e;let D=[S,R],L=new wl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=T[J];return pt===void 0&&(pt=new fr,T[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=T[J];return pt===void 0&&(pt=new fr,T[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=T[J];return pt===void 0&&(pt=new fr,T[J]=pt),pt.getHandSpace()};function k(J){let pt=M.indexOf(J.inputSource);if(pt===-1)return;let K=T[pt];K!==void 0&&(K.update(J.inputSource,J.frame,c||o),K.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",$);for(let J=0;J<T.length;J++){let pt=M[J];pt!==null&&(M[J]=null,T[J].disconnect(pt))}U=null,z=null,x.reset();for(let J in g)delete g[J];if(t.setRenderTarget(b),u=null,p=null,f=null,i=null,y=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,lt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?bi:Mi,lt=_.stencil?Ls:hi);let Dt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Dt),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new un(p.textureWidth,p.textureHeight,{format:$n,type:ln,depthTexture:new ki(p.textureWidth,p.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,K),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new un(u.framebufferWidth,u.framebufferHeight,{format:$n,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(J){for(let pt=0;pt<J.removed.length;pt++){let K=J.removed[pt],lt=M.indexOf(K);lt>=0&&(M[lt]=null,T[lt].disconnect(K))}for(let pt=0;pt<J.added.length;pt++){let K=J.added[pt],lt=M.indexOf(K);if(lt===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=M.length){M.push(K),lt=Dt;break}else if(M[Dt]===null){M[Dt]=K,lt=Dt;break}if(lt===-1)break}let ct=T[lt];ct&&ct.connect(K)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let pt=J.near,K=J.far;x.texture!==null&&(x.depthNear>0&&(pt=x.depthNear),x.depthFar>0&&(K=x.depthFar)),L.near=R.near=S.near=pt,L.far=R.far=S.far=K,(U!==L.near||z!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=J.layers.mask|6,S.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let lt=J.parent,ct=L.cameras;X(L,lt);for(let Dt=0;Dt<ct.length;Dt++)X(ct[Dt],lt);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,L,lt)};function tt(J,pt,K){K===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(K.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=lo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return g[J]};let ft=null;function mt(J,pt){if(h=pt.getViewerPose(c||o),d=pt,h!==null){let K=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let lt=!1;K.length!==L.cameras.length&&(L.cameras.length=0,lt=!0);for(let Xt=0;Xt<K.length;Xt++){let oe=K[Xt],Me=null;if(u!==null)Me=u.getViewport(oe);else{let yt=f.getViewSubImage(p,oe);Me=yt.viewport,Xt===0&&(t.setRenderTargetTextures(y,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(y))}let rt=D[Xt];rt===void 0&&(rt=new Je,rt.layers.enable(Xt),rt.viewport=new _e,D[Xt]=rt),rt.matrix.fromArray(oe.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(oe.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Me.x,Me.y,Me.width,Me.height),Xt===0&&(L.matrix.copy(rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),lt===!0&&L.cameras.push(rt)}let ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let Xt=f.getDepthInformation(K[0]);Xt&&Xt.isValid&&Xt.texture&&x.init(Xt,i.renderState)}if(ct&&ct.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<K.length;Xt++){let oe=K[Xt].camera;if(oe){let Me=g[oe];Me||(Me=new _o,g[oe]=Me);let rt=f.getCameraImage(oe);Me.sourceTexture=rt}}}}for(let K=0;K<T.length;K++){let lt=M[K],ct=T[K];lt!==null&&ct!==void 0&&ct.update(lt,pt,c||o)}ft&&ft(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),d=null}let Gt=new e0;Gt.setAnimationLoop(mt),this.setAnimationLoop=function(J){ft=J},this.dispose=function(){}}},yv=new kt,u0=new ee;u0.set(-1,0,0,0,1,0,0,0,1);function Mv(s,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}function n(x,g){g.color.getRGB(x.fogColor.value,iu(s)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}function i(x,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(x,g):g.isMeshLambertMaterial?(r(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),h(x,g),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&u(x,g,y)):g.isMeshMatcapMaterial?(r(x,g),d(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),m(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?l(x,g,_,b):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===nn&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===nn&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(x.envMap.value=b,x.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(u0),x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}function l(x,g,_,b){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*_,x.scale.value=b*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}function h(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}function u(x,g,_){x.ior.value=g.ior,g.diffuseRoughness>0&&(x.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.retroreflectivity>0&&(x.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,g){g.matcap&&(x.matcap.value=g.matcap)}function m(x,g){let _=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sv(s,t,e,n){let i={},r={};function o(_,b){let y=b.program;n.uniformBlockBinding(_,y,i[_.id])}function a(_,b){let y=i[_.id];y===void 0&&(d(_),y=l(_),i[_.id]=y,_.addEventListener("dispose",x));let T=b.program;n.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let b=s.createBuffer(),y=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let M=0,v=y.length;M<v;M++){let w=y[M];if(Array.isArray(w))for(let C=0,S=w.length;C<S;C++)h(w[C],M,C,T);else h(w,M,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,y,T){if(p(_,b,y,T)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let S=v[C],R=m(S,!0);f(S,_.__data,w),w+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function p(_,b,y,T){let M=_.value,v=b+"_"+y;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let w=T[v],C=!1;for(let S=0;S<M.length;S++)u(M[S],w,S)===!0&&(C=!0);return C}return u(M,T,v)}function u(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let T=b[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function d(_){let b=_.uniforms,y=0,T=16;for(let v=0,w=b.length;v<w;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let S=0,R=C.length;S<R;S++){let D=C[S],L=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(b[v])||Array.isArray(D.value),z=y;for(let B=0,$=L.length;B<$;B++){let X=L[B],tt=m(X,U),ft=y%T,mt=ft%tt.boundary,Gt=ft+mt;y+=mt,Gt!==0&&T-Gt<tt.storage&&(y+=T-Gt),B===0&&(z=y),y+=tt.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((y-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let M=y%T;return M>0&&(y+=T-M),_.__size=y,_.__cache={},this}function m(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(_){let b=_.target;b.removeEventListener("dispose",x),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:g}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function Tv(){return Ti===null&&(Ti=new es(bv,16,16,hs,An),Ti.name="DFG_LUT",Ti.minFilter=en,Ti.magFilter=en,Ti.wrapS=yi,Ti.wrapT=yi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var vc=class{constructor(t={}){let{canvas:e=vf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=ln}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=u,x=new Set([Fl,Ul,Nl]),g=new Set([ln,hi,Ir,Ls,Ll,Dl]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,D=null,L=null,U=null,z=null;this._outputColorSpace=Be;let k=0,B=0,$=null,X=-1,tt=null,ft=new _e,mt=new _e,Gt=null,J=new Jt(0),pt=0,K=e.width,lt=e.height,ct=1,Dt=null,Ee=null,Xt=new _e(0,0,K,lt),oe=new _e(0,0,K,lt),Me=!1,rt=new ns,yt=new nl,xt=!1,Ut=!1,wt=new kt,ae=new P,qt=new _e,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Te(){return $===null?ct:1}let O=n;function Xe(E,F){return e.getContext(E,F)}let fe,Ce,_t,He,Kt,ie,I,A,G,ht,it,vt,St,et,nt,Mt,Ft,N,j,ut,gt,At,Ct;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),O===null){let F="webgl2";if(O=Xe(F,E),O===null)throw Xe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),$t("WebGLRenderer: "+E.message),E}function Qt(){fe=new Ux(O),fe.init(),gt=new xv(O,fe),Ce=new Tx(O,fe,t,gt),_t=new mv(O,fe),Ce.reversedDepthBuffer&&p&&_t.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),He=new Bx(O),Kt=new ev,ie=new gv(O,fe,_t,Kt,Ce,gt,He),I=new Nx(S),A=new Om(O),At=new Sx(O,A),G=new Fx(O,A,He,At),ht=new kx(O,G,A,At,He),N=new zx(O,Ce,ie),nt=new wx(Kt),it=new tv(S,I,fe,Ce,At,nt),vt=new Mv(S,Kt),St=new iv,et=new cv(fe),Ft=new Mx(S,I,_t,ht,d,l),Mt=new pv(S,ht,Ce),Ct=new Sv(O,He,Ce,_t),j=new bx(O,fe,He),ut=new Ox(O,fe,He),He.programs=it.programs,S.capabilities=Ce,S.extensions=fe,S.properties=Kt,S.renderLists=St,S.shadowMap=Mt,S.state=_t,S.info=He}m!==ln&&(C=new Vx(m,e.width,e.height,a,i,r));let dt=new Su(S,O);this.xr=dt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(E){E===void 0||E===ct||(ct=E,this.setSize(K,lt,!1))},this.getSize=function(E){return E.set(K,lt)},this.setSize=function(E,F,Z=!0){if(dt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,lt=F,e.width=Math.floor(E*ct),e.height=Math.floor(F*ct),Z===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(K*ct,lt*ct).floor()},this.setDrawingBufferSize=function(E,F,Z){K=E,lt=F,ct=Z,e.width=Math.floor(E*Z),e.height=Math.floor(F*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(m===ln){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ft)},this.getViewport=function(E){return E.copy(Xt)},this.setViewport=function(E,F,Z,V){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,F,Z,V),_t.viewport(ft.copy(Xt).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,F,Z,V){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,F,Z,V),_t.scissor(mt.copy(oe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){_t.setScissorTest(Me=E)},this.setOpaqueSort=function(E){Dt=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let V=0;if(E){let q=!1;if($!==null){let bt=$.texture.format;q=x.has(bt)}if(q){let bt=$.texture.type,Bt=g.has(bt),Tt=Ft.getClearColor(),Pt=Ft.getClearAlpha(),Yt=Tt.r,te=Tt.g,ge=Tt.b;Bt?(_[0]=Yt,_[1]=te,_[2]=ge,_[3]=Pt,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Yt,b[1]=te,b[2]=ge,b[3]=Pt,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),C!==null&&C.dispose(),Ft.dispose(),St.dispose(),et.dispose(),ie.dispose(),Kt.dispose(),I.dispose(),ht.dispose(),G.dispose(),At.dispose(),Ct.dispose(),it.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",ku),dt.removeEventListener("sessionend",Gu),_s.stop()};function le(E){E.preventDefault(),ao("WebGLRenderer: Context Lost."),R=!0}function Ht(){ao("WebGLRenderer: Context Restored."),R=!1;let E=He.autoReset,F=Mt.enabled,Z=Mt.autoUpdate,V=Mt.needsUpdate,q=Mt.type;Qt(),He.autoReset=E,Mt.enabled=F,Mt.autoUpdate=Z,Mt.needsUpdate=V,Mt.type=q}function Rt(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ce(E){let F=E.target;F.removeEventListener("dispose",ce),Ye(F)}function Ye(E){ti(E),Kt.remove(E)}function ti(E){let F=Kt.get(E).programs;F!==void 0&&(F.forEach(function(Z){it.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,V,q,bt){F===null&&(F=de);let Bt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Tt=_p(E,F,Z,V,q);_t.setMaterial(V,Bt);let Pt=Z.index,Yt=1;if(V.wireframe===!0){if(Pt=G.getWireframeAttribute(Z),Pt===void 0)return;Yt=2}let te=Z.drawRange,ge=Z.attributes.position,Vt=te.start*Yt,pe=(te.start+te.count)*Yt;bt!==null&&(Vt=Math.max(Vt,bt.start*Yt),pe=Math.min(pe,(bt.start+bt.count)*Yt)),Pt!==null?(Vt=Math.max(Vt,0),pe=Math.min(pe,Pt.count)):ge!=null&&(Vt=Math.max(Vt,0),pe=Math.min(pe,ge.count));let We=pe-Vt;if(We<0||We===1/0)return;At.setup(q,V,Tt,Z,Pt);let Pe,Re=j;if(Pt!==null&&(Pe=A.get(Pt),Re=ut,Re.setIndex(Pe)),q.isMesh)V.wireframe===!0?(_t.setLineWidth(V.wireframeLinewidth*Te()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(q.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),_t.setLineWidth(pn*Te()),q.isLineSegments?Re.setMode(O.LINES):q.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else q.isPoints?Re.setMode(O.POINTS):q.isSprite&&Re.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let pn=q._multiDrawStarts,zt=q._multiDrawCounts,Sn=q._multiDrawCount,we=Pt?A.get(Pt).bytesPerElement:1,vs=Kt.get(V).currentProgram.getUniforms();for(let mn=0;mn<Sn;mn++)vs.setValue(O,"_gl_DrawID",mn),Re.render(pn[mn]/we,zt[mn])}else if(q.isInstancedMesh)Re.renderInstances(Vt,We,q.count);else if(Z.isInstancedBufferGeometry){let pn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,zt=Math.min(Z.instanceCount,pn);Re.renderInstances(Vt,We,zt)}else Re.render(Vt,We)};function zu(E,F,Z,V){D!==null&&E.isNodeMaterial&&D.setObject(V,E),xt===!0&&nt.setState(E,Z,!1),E.transparent===!0&&E.side===Le&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,Gr(E,F,V),E.side=ls,E.needsUpdate=!0,Gr(E,F,V),E.side=Le):Gr(E,F,V)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),D!==null&&D.renderStart(E,F,Z),M=et.get(Z),M.init(F),w.push(M),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(M.pushLight(q),q.castShadow&&M.pushShadow(q))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,Ut),xt===!0&&nt.setGlobalState(this.clippingPlanes,F),D!==null&&Mt.render(M.state.shadowsArray,Z,F);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let Tt=bt[Bt];zu(Tt,Z,F,q),V.add(Tt)}else zu(bt,Z,F,q),V.add(bt)}),M=w.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(E,F,Z=null){let V=this.compile(E,F,Z);return new Promise(q=>{function bt(){if(V.forEach(function(Bt){let Pt=Kt.get(Bt).currentProgram;(Pt===void 0||Pt.isReady())&&V.delete(Bt)}),V.size===0){q(E);return}setTimeout(bt,10)}fe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let kc=null;function gp(E){kc&&kc(E)}function ku(){_s.stop()}function Gu(){_s.start()}let _s=new e0;_s.setAnimationLoop(gp),typeof self!="undefined"&&_s.setContext(self),this.setAnimationLoop=function(E){kc=E,dt.setAnimationLoop(E),E===null?_s.stop():_s.start()},dt.addEventListener("sessionstart",ku),dt.addEventListener("sessionend",Gu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(E,F);let Z=dt.enabled===!0&&dt.isPresenting===!0,V=C!==null&&($===null||Z)&&C.begin(S,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(F),F=dt.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,F,$),M=et.get(E,w.length),M.init(F),M.state.textureUnits=ie.getTextureUnits(),w.push(M),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?yt.setFromArrayCamera(F):rt.setFromProjectionMatrix(wt,Wn,F.reversedDepth),Ut=this.localClippingEnabled,xt=nt.init(this.clippingPlanes,Ut),T=St.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Bt=S.xr.getDepthSensingMesh();Bt!==null&&Gc(Bt,F,-1/0,S.sortObjects)}Gc(E,F,0,S.sortObjects),T.finish(),D!==null&&D.updateLights(M.state.lightsArray),S.sortObjects===!0&&T.sort(Dt,Ee),me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,me&&Ft.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),xt===!0&&nt.beginShadows();let q=M.state.shadowsArray;if(Mt.render(q,E,F),xt===!0&&nt.endShadows(),(V&&C.hasRenderPass())===!1){let Bt=T.opaque,Tt=T.transmissive;if(M.setupLights(),F.isArrayCamera){let Pt=F.cameras;if(Tt.length>0)for(let Yt=0,te=Pt.length;Yt<te;Yt++){let ge=Pt[Yt];Hu(Bt,Tt,E,ge)}me&&Ft.render(E);for(let Yt=0,te=Pt.length;Yt<te;Yt++){let ge=Pt[Yt];Vu(T,E,ge,ge.viewport)}}else Tt.length>0&&Hu(Bt,Tt,E,F),me&&Ft.render(E),Vu(T,E,F)}$!==null&&B===0&&(ie.updateMultisampleRenderTarget($),ie.updateRenderTargetMipmap($)),V&&C.end(S),E.isScene===!0&&E.onAfterRender(S,E,F),At.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(M=w[w.length-1],ie.setTextureUnits(M.state.textureUnits),xt===!0&&nt.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,D!==null&&D.renderEnd()};function Gc(E,F,Z,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Bt=F.isArrayCamera?yt:rt;if(!E.frustumCulled||E.intersectsFrustum(Bt)){V&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let Tt=ht.update(E),Pt=E.material;Pt.visible&&T.push(E,Tt,Pt,Z,qt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=F.isArrayCamera?yt:rt;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let Tt=ht.update(E),Pt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),qt.copy(Tt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(Pt)){let Yt=Tt.groups;for(let te=0,ge=Yt.length;te<ge;te++){let Vt=Yt[te],pe=Pt[Vt.materialIndex];pe&&pe.visible&&T.push(E,Tt,pe,Z,qt.z,Vt,F)}}else Pt.visible&&T.push(E,Tt,Pt,Z,qt.z,null,F)}}}let bt=E.children;for(let Bt=0,Tt=bt.length;Bt<Tt;Bt++)Gc(bt[Bt],F,Z,V)}function Vu(E,F,Z,V){let{opaque:q,transmissive:bt,transparent:Bt}=E;M.setupLightsView(Z),xt===!0&&nt.setGlobalState(S.clippingPlanes,Z),V&&_t.viewport(ft.copy(V)),q.length>0&&aa(q,F,Z),bt.length>0&&aa(bt,F,Z),Bt.length>0&&aa(Bt,F,Z),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Hu(E,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[V.id]===void 0){let Vt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[V.id]=new un(1,1,{generateMipmaps:!0,type:Vt?An:ln,minFilter:qi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let bt=M.state.transmissionRenderTarget[V.id],Bt=V.viewport||ft;bt.setSize(Bt.z*S.transmissionResolutionScale,Bt.w*S.transmissionResolutionScale);let Tt=S.getRenderTarget(),Pt=S.getActiveCubeFace(),Yt=S.getActiveMipmapLevel();S.setRenderTarget(bt),S.getClearColor(J),pt=S.getClearAlpha(),pt<1&&S.setClearColor(16777215,.5),S.clear(),me&&Ft.render(Z);let te=S.toneMapping;S.toneMapping=zn;let ge=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),M.setupLightsView(V),xt===!0&&nt.setGlobalState(S.clippingPlanes,V),aa(E,Z,V),ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,We=F.length;pe<We;pe++){let Pe=F[pe],{object:Re,geometry:pn,material:zt,group:Sn}=Pe;if(zt.side===Le&&Re.layers.test(V.layers)){let we=zt.side;zt.side=nn,zt.needsUpdate=!0,Wu(Re,Z,V,pn,zt,Sn),zt.side=we,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ie.updateMultisampleRenderTarget(bt),ie.updateRenderTargetMipmap(bt))}S.setRenderTarget(Tt,Pt,Yt),S.setClearColor(J,pt),ge!==void 0&&(V.viewport=ge),S.toneMapping=te}function aa(E,F,Z){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=E.length;q<bt;q++){let Bt=E[q],{object:Tt,geometry:Pt,group:Yt}=Bt,te=Bt.material;te.allowOverride===!0&&V!==null&&(te=V),Tt.layers.test(Z.layers)&&Wu(Tt,F,Z,Pt,te,Yt)}}function Wu(E,F,Z,V,q,bt){D!==null&&q.isNodeMaterial&&D.setObject(E,q),E.onBeforeRender(S,F,Z,V,q,bt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(S,F,Z,V,E,bt),q.transparent===!0&&q.side===Le&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,S.renderBufferDirect(Z,F,V,q,E,bt),q.side=ls,q.needsUpdate=!0,S.renderBufferDirect(Z,F,V,q,E,bt),q.side=Le):S.renderBufferDirect(Z,F,V,q,E,bt),E.onAfterRender(S,F,Z,V,q,bt)}function qu(E){let F=0;for(let Z of E)Z.texture!==null&&F++;return F}function Gr(E,F,Z){F.isScene!==!0&&(F=de);let V=Kt.get(E),q=M.state.lights,bt=M.state.shadowsArray,Bt=q.state.version,Tt=it.getParameters(E,q.state,bt,F,Z,M.state.lightProbeGridArray),Pt=it.getProgramCacheKey(Tt),Yt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let te=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=I.get(E.envMap||V.environment,te),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",ce),Yt=new Map,V.programs=Yt,V.programVariants=new Map);let ge=Yt.get(Pt);if(ge!==void 0){if(V.currentProgram===ge&&V.lightsStateVersion===Bt)return Yu(E,Tt),ge}else Tt.uniforms=it.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Z,Tt),E.onBeforeCompile(Tt,S),ge=it.acquireProgram(Tt,Pt),Yt.set(Pt,ge),V.uniforms=Tt.uniforms;let Vt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),Yu(E,Tt),V.needsLights=yp(E),V.lightsStateVersion=Bt,V.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.sunLights.value=q.state.sun,Vt.sunLightShadows.value=q.state.sunShadow,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.sunShadowMatrix.value=q.state.sunShadowMatrix,Vt.sunShadowCascade.value=q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=qu(M.state.lightProbeGridArray),V.currentProgram=ge,V.uniformsList=null,ge}function xp(E,F,Z,V,q){let bt=Kt.get(E),Bt=bt.currentProgram.id+","+V+","+q,Tt=bt.programVariants.get(Bt);return Tt===void 0?(Tt=Gr(E,F,Z),bt.programVariants.set(Bt,Tt)):(bt.currentProgram=Tt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=q),Tt}function Xu(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Yu(E,F){let Z=Kt.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function _p(E,F,Z,V,q){F.isScene!==!0&&(F=de),ie.resetTextureUnits();let bt=F.fog,Bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Tt=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xe.workingColorSpace,Pt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Yt=I.get(V.envMap||Bt,Pt),te=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ge=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Vt=!!Z.morphAttributes.position,pe=!!Z.morphAttributes.normal,We=!!Z.morphAttributes.color,Pe=zn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Pe=S.toneMapping);let Re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,pn=Re!==void 0?Re.length:0,zt=Kt.get(V),Sn=M.state.lights;if(xt===!0&&(Ut===!0||E!==tt)){let De=E===tt&&V.id===X;nt.setState(V,E,De)}let we=!1,vs=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Sn.state.version||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Yt||V.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==nt.numPlanes||zt.numIntersection!==nt.numIntersection)||zt.vertexAlphas!==te||zt.vertexTangents!==ge||zt.morphTargets!==Vt||zt.morphNormals!==pe||zt.morphColors!==We||zt.morphTargetsCount!==pn||zt.numLightProbeGrids!==qu(M.state.lightProbeGridArray)?we=!0:(zt.outputColorSpace!==Tt||zt.toneMapping!==Pe)&&(vs=!0):(we=!0,zt.__version=V.version);let mn=zt.currentProgram;(we===!0||vs===!0)&&(mn=vs===!0?xp(V,F,q,Tt,Pe):Gr(V,F,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,mn,zt));let la=!1,Ki=!1,ys=!1,Se=mn.getUniforms(),on=zt.uniforms;if(_t.useProgram(mn.program)&&(la=!0,Ki=!0,ys=!0),V.id!==X&&(X=V.id,Ki=!0),la||tt!==E){_t.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Se.setValue(O,"projectionMatrix",E.projectionMatrix),Se.setValue(O,"viewMatrix",E.matrixWorldInverse);let tn=Se.map.cameraPosition;tn!==void 0&&tn.setValue(O,ae.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&Se.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Ki=!0,ys=!0)}if(zt.needsLights&&(Sn.state.sunShadowMap.length>0&&Se.setValue(O,"sunShadowMap",Sn.state.sunShadowMap,ie),Sn.state.directionalShadowMap.length>0&&Se.setValue(O,"directionalShadowMap",Sn.state.directionalShadowMap,ie),Sn.state.spotShadowMap.length>0&&Se.setValue(O,"spotShadowMap",Sn.state.spotShadowMap,ie),Sn.state.pointShadowMap.length>0&&Se.setValue(O,"pointShadowMap",Sn.state.pointShadowMap,ie)),q.isSkinnedMesh){Se.setOptional(O,q,"bindMatrix"),Se.setOptional(O,q,"bindMatrixInverse");let De=q.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Se.setValue(O,"boneTexture",De.boneTexture,ie))}q.isBatchedMesh&&(Se.setOptional(O,q,"batchingTexture"),Se.setValue(O,"batchingTexture",q._matricesTexture,ie),Se.setOptional(O,q,"batchingIdTexture"),Se.setValue(O,"batchingIdTexture",q._indirectTexture,ie),Se.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Se.setValue(O,"batchingColorTexture",q._colorsTexture,ie));let ei=Z.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&N.update(q,Z,mn),(Ki||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,Se.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(on.envMapIntensity.value=F.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Tv()),Ki){if(Se.setValue(O,"toneMappingExposure",S.toneMappingExposure),zt.needsLights&&vp(on,ys),bt&&V.fog===!0&&vt.refreshFogUniforms(on,bt),vt.refreshMaterialUniforms(on,V,ct,lt,M.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let De=y,tn=0;for(let xi of M.state.lightProbeGridArray)xi.texture!==null&&(De.textures[tn]=xi.texture,De.min[tn]=xi.boundingBox.min,De.max[tn]=xi.boundingBox.max,De.resolution[tn]=xi.resolution,De.intensity[tn]=xi.intensity,tn++);for(let xi in De)De[xi].length=tn;on.probesSH.value=De.textures,on.probesMin.value=De.min,on.probesMax.value=De.max,on.probesResolution.value=De.resolution,on.probesIntensity.value=De.intensity}Lr.upload(O,Xu(zt),on,ie)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Lr.upload(O,Xu(zt),on,ie),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(O,"center",q.center),Se.setValue(O,"modelViewMatrix",q.modelViewMatrix),Se.setValue(O,"normalMatrix",q.normalMatrix),Se.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let De=V.uniformsGroups;for(let tn=0,xi=De.length;tn<xi;tn++){let Ju=De[tn];Ct.update(Ju,mn),Ct.bind(Ju,mn)}}return mn}function vp(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function yp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,F,Z){let V=Kt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Kt.get(E.texture).__webglTexture=F,Kt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Z=Kt.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){$=E,k=F,B=Z;let V=null,q=!1,bt=!1;if(E){let Tt=Kt.get(E);if(Tt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),ft.copy(E.viewport),mt.copy(E.scissor),Gt=E.scissorTest,_t.viewport(ft),_t.scissor(mt),_t.setScissorTest(Gt),X=-1;return}else if(Tt.__webglFramebuffer===void 0)ie.setupRenderTarget(E);else if(Tt.__hasExternalTextures)ie.rebindTextures(E,Kt.get(E.texture).__webglTexture,Kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let te=E.depthTexture;if(Tt.__boundDepthTexture!==te){if(te!==null&&Kt.has(te)&&(E.width!==te.image.width||E.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(bt=!0);let Yt=Kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?V=Yt[F][Z]:V=Yt[F],q=!0):E.samples>0&&ie.useMultisampledRTT(E)===!1?V=Kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?V=Yt[Z]:V=Yt,ft.copy(E.viewport),mt.copy(E.scissor),Gt=E.scissorTest}else ft.copy(Xt).multiplyScalar(ct).round(),mt.copy(oe).multiplyScalar(ct).round(),Gt=Me;if(Z!==0&&(V=L),_t.bindFramebuffer(O.FRAMEBUFFER,V)&&_t.drawBuffers(E,V),_t.viewport(ft),_t.scissor(mt),_t.setScissorTest(Gt),q){let Tt=Kt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,Z)}else if(bt){let Tt=F;for(let Pt=0;Pt<E.textures.length;Pt++){let Yt=Kt.get(E.textures[Pt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pt,Yt.__webglTexture,Z,Tt)}}else if(E!==null&&Z!==0){let Tt=Kt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,Z)}X=-1};function Zu(E){let F=Kt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ce.textureFormatReadable(E.format),F.__typeReadable=Ce.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,V,q,bt,Bt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Yt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);try{let te=E.textures[Tt],ge=te.format,Vt=te.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let pe=Zu(te);if(pe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q&&O.readPixels(F,Z,V,q,gt.convert(ge),gt.convert(Vt),bt)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,V,q,bt,Bt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q){let Yt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,Pt);let te=E.textures[Tt],ge=te.format,Vt=te.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let pe=Zu(te);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(F,Z,V,q,gt.convert(ge),gt.convert(Vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Yt);let Pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Mf(O,Pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(We),O.deleteSync(Pe),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(E.image.width*V),bt=Math.floor(E.image.height*V),Bt=F!==null?F.x:0,Tt=F!==null?F.y:0;ie.setTexture2D(E,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Bt,Tt,q,bt),_t.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,V=null,q=0,bt=0){let Bt,Tt,Pt,Yt,te,ge,Vt,pe,We,Pe=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(Z!==null)Bt=Z.max.x-Z.min.x,Tt=Z.max.y-Z.min.y,Pt=Z.isBox3?Z.max.z-Z.min.z:1,Yt=Z.min.x,te=Z.min.y,ge=Z.isBox3?Z.min.z:0;else{let Se=Math.pow(2,-q);Bt=Math.floor(E.width*Se),Tt=Math.floor(E.height*Se),E.isDataArrayTexture?Pt=Pe.depth:E.isData3DTexture?Pt=Math.floor(Pe.depth*Se):Pt=1,Yt=0,te=0,ge=0}V!==null?(Vt=V.x,pe=V.y,We=V.z):(Vt=0,pe=0,We=0);let Re=gt.convert(F.format),pn=gt.convert(F.type),zt;F.isData3DTexture?(ie.setTexture3D(F,0),zt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ie.setTexture2DArray(F,0),zt=O.TEXTURE_2D_ARRAY):(ie.setTexture2D(F,0),zt=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Sn=_t.getParameter(O.UNPACK_ROW_LENGTH),we=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),vs=_t.getParameter(O.UNPACK_SKIP_PIXELS),mn=_t.getParameter(O.UNPACK_SKIP_ROWS),la=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Pe.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pe.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,te),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let Ki=E.isDataArrayTexture||E.isData3DTexture,ys=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Se=Kt.get(E),on=Kt.get(F),ei=Kt.get(Se.__renderTarget),De=Kt.get(on.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,ei.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let tn=0;tn<Pt;tn++)Ki&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(E).__webglTexture,q,ge+tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,bt,We+tn)),O.blitFramebuffer(Yt,te,Yt+Bt,te+Tt,Vt,pe,Vt+Bt,pe+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Kt.has(E)){let Se=Kt.get(E),on=Kt.get(F);_t.bindFramebuffer(O.READ_FRAMEBUFFER,U),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let ei=0;ei<Pt;ei++)Ki?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.__webglTexture,q,ge+ei):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,q),ys?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,on.__webglTexture,bt,We+ei):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,on.__webglTexture,bt),q!==0?O.blitFramebuffer(Yt,te,Yt+Bt,te+Tt,Vt,pe,Vt+Bt,pe+Tt,O.COLOR_BUFFER_BIT,O.NEAREST):ys?O.copyTexSubImage3D(zt,bt,Vt,pe,We+ei,Yt,te,Bt,Tt):O.copyTexSubImage2D(zt,bt,Vt,pe,Yt,te,Bt,Tt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ys?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(zt,bt,Vt,pe,We,Bt,Tt,Pt,Re,pn,Pe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,bt,Vt,pe,We,Pe.width,Pe.height,Pt,Re,Pe.data):O.texSubImage3D(zt,bt,Vt,pe,We,Bt,Tt,Pt,Re,pn,Pe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Bt,Tt,Re,pn,Pe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Pe.width,Pe.height,Re,Pe.data):O.texSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Bt,Tt,Re,pn,Pe);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,vs),_t.pixelStorei(O.UNPACK_SKIP_ROWS,mn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,la),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),_t.unbindTexture()},this.initRenderTarget=function(E){Kt.get(E).__webglFramebuffer===void 0&&ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ie.setTextureCube(E,0):E.isData3DTexture?ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ie.setTexture2DArray(E,0):ie.setTexture2D(E,0),_t.unbindTexture()},this.resetState=function(){k=0,B=0,$=null,_t.reset(),At.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Sc=class extends Yn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new dn;t.deleteAttribute("uv");let e=new ve({side:nn}),n=new ve,i=new Vi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Nn(t,n,6),a=new Ke;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ot(t,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ot(t,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ot(t,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new ot(t,Fr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new ot(t,Fr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new ot(t,Fr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(s){return new Co({color:0,emissive:16777215,emissiveIntensity:s})}function us(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let f=s[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<s.length;++p){let u=s[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=s[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=d0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][p]);let d=d0(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function d0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?_n:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new se(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let m=h.getComponent(p,d);a.setComponent(p+f,d,m)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var m0=new Float64Array(1),f0=new Int32Array(m0.buffer);function g0(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e=s.getIndex(),n=Object.values(s.attributes),i=0;for(let M of n)i+=M.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*i),f=0;for(let M of n){let v=M.itemSize;for(let w=0;w<r;w++)for(let C=0;C<v;C++){let S=Math.trunc(M.getComponent(w,C)*l+c)+0;h[w*i+f+C]=S===S?S:.5}f+=v}let p=1;for(;p<r*2;)p<<=1;let u=p-1,d=new Uint32Array(p).fill(4294967295),m=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),g=new Uint32Array(o),_=0;for(let M=0;M<o;M++){let v=e?e.getX(M):M,w=m[v];if(w===4294967295){let C=v*i,S=-2128831035;for(let D=0;D<i;D++)m0[0]=h[C+D],S^=f0[0]^f0[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let R=S&u;for(;;){let D=d[R];if(D===4294967295){x[_]=v,w=_++,d[R]=v;break}let L=D*i,U=!0;for(let z=0;z<i;z++)if(h[L+z]!==h[C+z]){U=!1;break}if(U){w=m[D];break}R=R+1&u}m[v]=w}g[M]=w}let b=x.subarray(0,_),y=new Map,T=s.clone();for(let M in s.attributes)T.setAttribute(M,p0(s.attributes[M],b,y));for(let M in s.morphAttributes)T.morphAttributes[M]=s.morphAttributes[M].map(v=>p0(v,b,y));return T.setIndex(_>65535?new Es(g.buffer,1):new As(g,1)),T}function x0(s,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=s.index?s.toNonIndexed():s,i=n.attributes.position,r=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(r*3);for(let T=0;T<r;T++)o[3*T+0]=i.getX(T),o[3*T+1]=i.getY(T),o[3*T+2]=i.getZ(T)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){let M=9*T,v=o[M+0],w=o[M+1],C=o[M+2],S=o[M+3],R=o[M+4],D=o[M+5],L=o[M+6],U=o[M+7],z=o[M+8],k=L-S,B=U-R,$=z-D,X=v-S,tt=w-R,ft=C-D,mt=B*ft-$*tt,Gt=$*X-k*ft,J=k*tt-B*X,pt=1/(Math.sqrt(mt*mt+Gt*Gt+J*J)||1);h[3*T+0]=mt*pt,h[3*T+1]=Gt*pt,h[3*T+2]=J*pt}let f=new Int32Array(r),p=new Float64Array(r*3),u=1;for(;u<r*2;)u<<=1;let d=u-1,m=new Int32Array(u),x=0;for(let T=0;T<r;T++){let M=3*T,v=Math.trunc(o[M+0]*l),w=Math.trunc(o[M+1]*l),C=Math.trunc(o[M+2]*l),S=(Math.imul(v,73856093)^Math.imul(w,19349663)^Math.imul(C,83492791))&d;for(;;){let R=m[S];if(R===0){let L=3*x;p[L+0]=v,p[L+1]=w,p[L+2]=C,m[S]=x+1,f[T]=x++;break}let D=3*(R-1);if(p[D+0]===v&&p[D+1]===w&&p[D+2]===C){f[T]=R-1;break}S=S+1&d}}let g=new Int32Array(x+1);for(let T=0;T<r;T++)g[f[T]+1]++;for(let T=0;T<x;T++)g[T+1]+=g[T];let _=new Int32Array(r),b=g.slice(0,x);for(let T=0;T<c;T++){let M=3*T;_[b[f[M+0]]++]=T,_[b[f[M+1]]++]=T,_[b[f[M+2]]++]=T}let y=new Float32Array(r*3);for(let T=0;T<c;T++){let M=3*T,v=h[M+0],w=h[M+1],C=h[M+2];for(let S=0;S<3;S++){let R=M+S,D=f[R],L=0,U=0,z=0;for(let B=g[D],$=g[D+1];B<$;B++){let X=3*_[B],tt=h[X+0],ft=h[X+1],mt=h[X+2];v*tt+w*ft+C*mt>a&&(L+=tt,U+=ft,z+=mt)}let k=1/(Math.sqrt(L*L+U*U+z*z)||1);y[3*R+0]=L*k,y[3*R+1]=U*k,y[3*R+2]=z*k}}return n.setAttribute("normal",new se(y,3,!1)),n}function p0(s,t,e=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,o=n?e.get(i):void 0;if(o===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&e.set(i,o)}let a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}function Nt(s,t,e,n,i=.1){let[r,o,a,l]=Array.isArray(i)?i:[i,i,i,i];return[[s+r,e],[t-o,e],[t,e+o],[t,n-a],[t-a,n],[s+l,n],[s,n-l],[s,e+r]]}var Oe=(s,t=24,e=0,n=0,i=1)=>Array.from({length:t},(r,o)=>{let a=o/t*Math.PI*2;return[e+Math.cos(a)*s,n+Math.sin(a)*s*i]}),wv=(s,t)=>{let e=0,n=0;s.forEach(o=>{e+=o[0]/s.length,n+=o[1]/s.length});let i=Math.max(...s.map(o=>Math.abs(o[0]-e))),r=Math.max(...s.map(o=>Math.abs(o[1]-n)));return s.map(([o,a])=>[e+(o-e)*(1-t/i),n+(a-n)*(1-t/r)])};function jt(s,t=!0){let e=[],n=(a,l,c)=>e.push(...a,...l,...c),i=s.map(([a,l])=>l.map(([c,h])=>[c,h,a])),r=i[0].length;for(let a=0;a+1<i.length;a++)for(let l=0;l<r;l++){let c=(l+1)%r,h=i[a][l],f=i[a][c],p=i[a+1][c],u=i[a+1][l];n(h,f,p),n(h,p,u)}if(t){let a=(l,c)=>{Fi.triangulateShape(l.map(f=>new at(f[0],f[1])),[]).forEach(([f,p,u])=>c?n(l[f],l[u],l[p]):n(l[f],l[p],l[u]))};a(i[0],!0),a(i[i.length-1],!1)}let o=new ne;return o.setAttribute("position",new Ot(e,3)),o}function Ai(s,t,e,n=.1){let i=wv(e,n);return jt([[s,i],[s+n,e],[t-n,e],[t,i]])}var st=(s,t,e,n,i,r,o=.06)=>Ai(i,r,Nt(s,t,e,n,o),Math.min(o,(r-i)/3)),Y=(s,t=32,e=0,n=0,i=!0)=>jt(s.map(([r,o])=>[r,Oe(Math.max(o,.001),t,e,n)]),i);function Q(s,t,e=.12,n=[],i=0,r=2){let o=new Kn;typeof s=="function"?s(o):o.setFromPoints(s.map(l=>new at(l[0],l[1]))),n.forEach(l=>{let c=new li;typeof l=="function"?l(c):c.setFromPoints(l.map(h=>new at(h[0],h[1]))),o.holes.push(c)});let a=new ci(o,{depth:Math.max(.01,t-2*e),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:r,curveSegments:10});return a.translate(0,0,-(t-2*e)/2),a.rotateY(Math.PI/2),a.translate(i,0,0),a}function ye(s,t,e,n,i,r=18){let o=Y([[-i,e*.8],[-i+e*.2,e],[-n-e*.2,e],[-n,e*.8]],r);return o.rotateY(-Math.PI/2),o.translate(0,t,s),o}var fs=(s,t,e,n)=>i=>{let r=(n-e)/2,o=(e+n)/2;i.moveTo(s+r,e),i.lineTo(t-r,e),i.absarc(t-r,o,r,-Math.PI/2,Math.PI/2,!1),i.lineTo(s+r,n),i.absarc(s+r,o,r,Math.PI/2,Math.PI*1.5,!1)},re=(s,t=0,e=0,n=0,i=0,r=0,o=0)=>(i&&s.rotateX(i),r&&s.rotateY(r),o&&s.rotateZ(o),s.translate(t,e,n),s);function Av(s,t){s=s.index?s.toNonIndexed():s;for(let p of Object.keys(s.attributes))p!=="position"&&s.deleteAttribute(p);s=x0(s,t.crease||.55);let e=s.attributes.position,n=e.count,i=new Float32Array(n*2),r=new Float32Array(n*3),o=new P,a=new P,l=new P,c=new P,h=new P,f=new P;for(let p=0;p<n;p+=3){o.fromBufferAttribute(e,p),a.fromBufferAttribute(e,p+1),l.fromBufferAttribute(e,p+2),c.subVectors(a,o),h.subVectors(l,o),f.crossVectors(c,h);let u=f.length(),d=Math.max(c.length(),h.length(),a.distanceTo(l)),m=d>0?u/d:0;f.divideScalar(u||1);let x=Math.abs(f.x),g=Math.abs(f.y),_=Math.abs(f.z),b=t.wear&&m<.17?t.wear:0,y=t.off||0;[o,a,l].forEach((T,M)=>{let v=x>=g&&x>=_?[T.z,T.y]:g>=_?[T.x+3.3,T.z]:[T.x,T.y+5.1];i[(p+M)*2]=v[0]+y,i[(p+M)*2+1]=v[1]+y*.7;let w=Math.sin(T.z*1.7+T.y*2.3)*Math.sin(T.z*.63-T.x*1.9),C=1+b*Math.max(0,.55+w);for(let S=0;S<3;S++)r[(p+M)*3+S]=C})}return s.setAttribute("uv",new se(i,2)),s.setAttribute("color",new se(r,3)),s}var Lt=class{constructor(t){this.m=t,this.l={},this.g=new Et,this.n=0}add(t,e,n={}){let i={steel:1.5,alu:.6,poly:.3,bright:.4,gold:.5,blue:1.2,olive:1}[t]||0;return(this.l[t]=this.l[t]||[]).push(Av(e,{wear:n.wear===void 0?i:n.wear,crease:n.crease,off:this.n++*1.37})),this}both(t,e,n){this.add(t,e(1),n);let i=e(1);i.scale(-1,1,1);let r=i.index?i.toNonIndexed():i,o=r.attributes.position;for(let a=0;a<o.count;a+=3){let l=o.getX(a+1),c=o.getY(a+1),h=o.getZ(a+1);o.setXYZ(a+1,o.getX(a+2),o.getY(a+2),o.getZ(a+2)),o.setXYZ(a+2,l,c,h)}return this.add(t,r,n)}done(){for(let t of Object.keys(this.l)){let e=new ot(us(this.l[t]),this.m[t]);e.frustumCulled=!1,this.g.add(e)}return this.l=null,this.g}};function v0(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}function Ns(s,t,e,n,i=1,r=1){let o=new Float32Array(s*s),a=1,l=0,c=v0(n);for(let h=0;h<e;h++,t*=2,a*=.5){let f=Math.max(1,Math.round(t*i)),p=Math.max(1,Math.round(t*r)),u=new Float32Array(f*p).map(()=>c());l+=a;for(let d=0;d<s;d++){let m=d/s*p,x=m|0,g=m-x,_=g*g*(3-2*g),b=x%p*f,y=(x+1)%p*f;for(let T=0;T<s;T++){let M=T/s*f,v=M|0,w=M-v,C=w*w*(3-2*w),S=v%f,R=(v+1)%f;o[d*s+T]+=a*((u[b+S]*(1-C)+u[b+R]*C)*(1-_)+(u[y+S]*(1-C)+u[y+R]*C)*_)}}}for(let h=0;h<o.length;h++)o[h]/=l;return o}function _0(s,t,e,n,i=0,r=3.2){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d",{willReadFrequently:!0}),l=v0(e);a.lineCap="round";for(let f=0;f<t;f++){let p=i+(l()-.5)*r,u=n*(.2+l()),d=l()*s,m=l()*s,x=.5+l()*.9;a.strokeStyle=`rgba(255,255,255,${.12+l()*.6})`,a.lineWidth=x;for(let g of[-s,0,s])for(let _ of[-s,0,s])a.beginPath(),a.moveTo(d+g,m+_),a.quadraticCurveTo(d+g+Math.cos(p)*u*.5+(l()-.5)*6,m+_+Math.sin(p)*u*.5,d+g+Math.cos(p)*u,m+_+Math.sin(p)*u),a.stroke()}let c=a.getImageData(0,0,s,s).data,h=new Float32Array(s*s);for(let f=0;f<h.length;f++)h[f]=c[f*4+3]/255;return h}function bu(s,t,e,n){let i=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let l=(o*s+a)*4,c=t(o*s+a,a,o);i[l]=c[0],i[l+1]=c[1],i[l+2]=c[2],i[l+3]=255}let r=new es(i,s,s);return r.wrapS=r.wrapT=oi,r.repeat.set(1/n,1/n),r.magFilter=en,r.minFilter=qi,r.generateMipmaps=!0,r.anisotropy=4,e&&(r.colorSpace=Be),r.needsUpdate=!0,r}var ds=s=>Math.max(0,Math.min(255,s*255)),kn=(s,t,e)=>s+(t-s)*e,Zo=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},Ev=(s,t,e,n)=>(e*=s/512*.8,bu(s,(i,r,o)=>{let a=(t[o*s+(r+1)%s]-t[o*s+(r+s-1)%s])*e,l=(t[(o+1)%s*s+r]-t[(o+s-1)%s*s+r])*e,c=1/Math.sqrt(a*a+l*l+1);return[ds(-a*c/2+.5),ds(-l*c/2+.5),ds(c/2+.5)]},!1,n));function ui(s,t,e,n,i,r={}){let o=Array.from({length:s*s},(c,h)=>e(h)),a=bu(s,c=>[ds(o[c].c[0]),ds(o[c].c[1]),ds(o[c].c[2])],!0,t),l=bu(s,c=>[255,ds(o[c].r),ds(o[c].m)],!1,t);return new ve({map:a,roughnessMap:l,metalnessMap:l,roughness:1,metalness:1,normalMap:Ev(s,n,i,t),vertexColors:!0,envMapIntensity:1,...r})}function y0(s=512){let t=Ns(s,3,5,11),e=Ns(s,24,3,12),n=Ns(s,128,2,13),i=_0(s,260,5,s*.16),r=_0(s,46,9,s*.3),o=Ns(s,200,2,21,.03,1),a=Ns(s,90,2,31),l=p=>Float32Array.from({length:s*s},(u,d)=>p(d,d%s,d/s|0)),c={};c.steel=ui(s,9,p=>{let u=Math.min(1,Zo(.62,.8,t[p])*Zo(.45,.7,e[p])*.55+r[p]*.55),d=.29+(t[p]-.5)*.09+(n[p]-.5)*.05;return{c:[kn(d,.56,u),kn(d*1.02,.555,u),kn(d*1.08,.55,u)],r:Math.min(.9,.36+(e[p]-.5)*.3+t[p]*.12+i[p]*.1-u*.08),m:.94}},l(p=>n[p]*.35+e[p]*.2-i[p]*.55-r[p]*.7),.9),c.alu=ui(s,7,p=>{let u=r[p]*.4,d=.25+(t[p]-.5)*.07+(a[p]-.5)*.05;return{c:[kn(d,.5,u),kn(d*1.01,.5,u),kn(d*1.04,.51,u)],r:.5+(n[p]-.5)*.24+(t[p]-.5)*.18,m:.82}},l(p=>n[p]*.7-r[p]*.8),.45),c.poly=ui(s,5,p=>{let u=.17+(t[p]-.5)*.03+(n[p]-.5)*.04+i[p]*.05;return{c:[u,u,u*1.03],r:.66+(a[p]-.5)*.25-t[p]*.08,m:0}},l(p=>n[p]*.8+a[p]*.25),1.5),c.grip=ui(s,4,p=>{let u=p%s,d=p/s|0,m=s/16,x=Math.abs((u+d)%m/m-.5)*2,g=Math.abs((u-d+s*4)%m/m-.5)*2,_=1-Math.max(x,g),b=.095+_*.09+(n[p]-.5)*.03;return{c:[b,b,b*1.02],r:.78-_*.12,m:0}},l((p,u,d)=>{let m=s/16,x=Math.abs((u+d)%m/m-.5)*2,g=Math.abs((u-d+s*4)%m/m-.5)*2;return(1-Math.max(x,g))*3+n[p]*.2}),1.6),c.bright=ui(s,6,p=>{let u=.56+(o[p]-.5)*.18+(t[p]-.5)*.1;return{c:[u,u*.985,u*.96],r:.24+o[p]*.2+i[p]*.1,m:1}},l(p=>o[p]+i[p]*.4),.7);let h=Ns(s,70,3,41,.05,1),f=Ns(s,190,2,43,.04,1);return c.wood=ui(s,11,p=>{let u=p/s|0,d=.5+.5*Math.sin((u/s*9+t[p]*5)*6.283),m=d*.4+h[p]*.45+(f[p]-.5)*.5;return{c:[.17+m*.24,.085+m*.15,.04+m*.075],r:.36+f[p]*.22+i[p]*.06,m:0}},l(p=>f[p]*.8+h[p]*.4+r[p]*-.2),.8),c.grip2=ui(s,3,p=>{let u=p%s,d=p/s|0,m=s/12,x=Math.abs((u+d)%m/m-.5)*2,g=Math.abs((u-d+s*4)%m/m-.5)*2,_=1-Math.max(x,g);return{c:[.17+_*.2,.075+_*.1,.032+_*.04],r:.6-_*.1,m:0}},l((p,u,d)=>{let m=s/12,x=Math.abs((u+d)%m/m-.5)*2,g=Math.abs((u-d+s*4)%m/m-.5)*2;return(1-Math.max(x,g))*3}),1.4),c.gold=ui(s,6,p=>{let u=Zo(.4,.75,t[p])*.6+e[p]*.25;return{c:[.8-u*.32,.6-u*.3,.27-u*.14],r:.26+u*.35+i[p]*.12,m:1}},l(p=>e[p]*.4-i[p]*.5),.5),c.blue=ui(s,8,p=>{let u=r[p]*.5+Zo(.6,.85,t[p])*.35;return{c:[kn(.15,.45,u),kn(.165,.43,u),kn(.205,.41,u)],r:.3+(e[p]-.5)*.25+i[p]*.1,m:.95}},l(p=>e[p]*.3-i[p]*.4),.5),c.olive=ui(s,7,p=>{let u=Zo(.66,.74,t[p]*.5+e[p]*.5)+r[p]*.4,d=.9+(e[p]-.5)*.3;return{c:[kn(.17*d,.33,u),kn(.19*d,.32,u),kn(.1*d,.3,u)],r:kn(.62,.42,u)+(n[p]-.5)*.2,m:Math.min(1,u)*.8}},l(p=>n[p]*.9+e[p]*.5-r[p]*.6),1.2),c.lens=new On({color:1773624,roughness:.05,metalness:.4,envMapIntensity:2,iridescence:1,iridescenceIOR:1.8,side:Le}),c.brass=ui(256,3,p=>{let u=(p/256|0)*2*s+p%256*2,d=t[u%(s*s)];return{c:[.88-d*.12,.68-d*.14,.33-d*.08],r:.34+d*.2,m:1}},new Float32Array(65536),0),c.dark=new ve({color:328965,roughness:.95,metalness:0,vertexColors:!0}),c.glow=new ve({color:731664,emissive:5767018,emissiveIntensity:1.1,roughness:.4,vertexColors:!0}),c.red=new ve({color:7998730,emissive:16722456,emissiveIntensity:.35,roughness:.5,vertexColors:!0}),c.glass=new On({color:10470655,roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.6,side:Le,depthWrite:!1}),c}var Ei=Math.PI;function Gn(s,t,e,n){let i=new Lt(s);return i.add("brass",Y([[-e/2,t*.86],[-e/2+.03,t*(n?.9:.86)],[e/2-.22,t],[e/2-.2,t*.86],[e/2-.12,t*.86],[e/2-.1,t],[e/2,t]],14),{crease:.9}),n&&i.add("bright",Y([[-e/2-n,.02],[-e/2-n*.8,t*.36],[-e/2-n*.4,t*.7],[-e/2,t*.85]],14),{crease:1.2}),i.done()}function M0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s);e.add("poly",Q(m=>{m.moveTo(-9.4,-.98),m.lineTo(-10.1,-1.25),m.quadraticCurveTo(-10.3,-1.75,-9.2,-1.95),m.quadraticCurveTo(-7.7,-2.35,-7.75,-3.5),m.quadraticCurveTo(-8,-6,-9.4,-8.4),m.quadraticCurveTo(-10.3,-10.2,-10.55,-11.5),m.lineTo(-10.3,-11.9),m.lineTo(-5.3,-12.7),m.quadraticCurveTo(-4.5,-9.6,-3.7,-8.1),m.quadraticCurveTo(-3.55,-7.6,-3.2,-7.2),m.quadraticCurveTo(-2.7,-5.6,-2.45,-4.75),m.lineTo(1.7,-4.75),m.quadraticCurveTo(2.95,-4.7,3.1,-3.5),m.lineTo(3.2,-2.75),m.lineTo(8.7,-2.6),m.lineTo(9,-2.2),m.lineTo(9,-.98)},2.5,.3,[m=>{m.moveTo(-2.2,-2.3),m.quadraticCurveTo(-2.45,-3.4,-2,-4.1),m.lineTo(1.5,-4.15),m.quadraticCurveTo(2.45,-4.05,2.5,-3.2),m.lineTo(2.4,-2.3)}],0,4),{crease:.7}),e.both("grip",()=>Q(m=>{m.moveTo(-8,-4.3),m.quadraticCurveTo(-8.4,-6.4,-9.5,-8.5),m.quadraticCurveTo(-10.1,-9.9,-10.25,-11.1),m.lineTo(-5.7,-11.8),m.quadraticCurveTo(-5,-9.4,-4.3,-8.2),m.quadraticCurveTo(-3.6,-6.6,-3.3,-5.4),m.quadraticCurveTo(-4.4,-4.5,-5.4,-4.4)},.3,.13,[],1.2,3));for(let m=0;m<9;m++)e.add("poly",st(-.95,.95,-.09,.09,-.16,.16,.06).applyMatrix4(new kt().makeRotationX(.32).setPosition(0,-4-m*.82,7.86+Math.max(0,m-1)*.31)),{wear:0});for(let m=0;m<4;m++)e.add("dark",st(-1.28,1.28,-2.72,-2.45,-8.1+m*1.15,-7.6+m*1.15,.03));e.both("alu",()=>st(1.2,1.34,-2.05,-1.75,-8.6,-3.4,.05)),e.add("steel",st(-.75,.75,-1.05,-.7,-8.6,8.6,.05),{wear:0}),e.add("steel",Q([[-3.3,-1.25],[-2.8,-1.05],[.9,-1.1],[1.3,-1.35],[1.1,-1.65],[-1.6,-1.6],[-2.4,-1.75],[-3.3,-1.65]],.26,.07,[],-1.34));for(let m=0;m<4;m++)e.add("steel",st(-1.54,-1.42,-1.62,-1.28,2.5+m*.2,2.6+m*.2,.03));e.add("steel",Q([[1.9,-1.35],[3.1,-1.35],[3.1,-1.75],[1.9,-1.75]],2.86,.08)),e.add("steel",ye(-1.3,-1.9,.17,-1.29,1.29)),e.add("steel",ye(6.3,-2.3,.15,-1.29,1.29)),e.add("steel",ye(3.4,-4.35,.42,-1.5,-1.1)),e.add("poly",Q(m=>{m.moveTo(-.75,-1.9),m.lineTo(.35,-1.9),m.quadraticCurveTo(.05,-2.9,.65,-3.75),m.lineTo(.35,-3.95),m.quadraticCurveTo(-.55,-3.4,-.75,-1.9)},.75,.13,[],0,3)),e.add("steel",Q(m=>{m.moveTo(.1,-2.2),m.lineTo(.36,-2.2),m.quadraticCurveTo(.12,-2.95,.6,-3.6),m.lineTo(.4,-3.6),m.quadraticCurveTo(-.15,-3,.1,-2.2)},.24,.04));let r=Y([[-9.75,.44],[-9.45,.44]],28,0,.1);e.add("bright",jt([[-9.7,Oe(.72,28,0,.1)],[-9.62,Oe(.78,28,0,.1)],[-4.3,Oe(.78,28,0,.1)]]),{wear:0}),e.add("dark",re(r,0,0,-.02)),e.add("bright",st(-.93,.93,-.75,1.13,-4.3,-.6,.12),{wear:0}),e.add("bright",Y([[-9.5,.3],[-9.45,.36],[-9,.36]],18,0,-1.05),{wear:0});let o=(m,x)=>Nt(-m,m,-.95,x,[.06,.06,.5,.5]),a=o(1.27,1.32),l=o(1.2,1.22);n.add("steel",jt([[-9.35,o(1.02,1.04)],[-9.2,o(1.14,1.16)],[-8.2,l],[-7.9,a],[-4.35,a]]),{crease:.4});let c=[[-1.21,-.95],[1.21,-.95],[1.27,-.89],[1.27,-.15],[.98,-.12],[.95,1.05],[.1,1.32],[-.77,1.32],[-1.27,.82],[-1.27,-.89]];n.add("steel",jt([[-4.35,c],[-.6,c]])),n.add("steel",jt([[-.6,a],[9.05,a],[9.2,o(1.14,1.16)]]),{crease:.4}),n.add("bright",st(.75,1.3,.05,.42,-.62,1.7,.05),{wear:0});for(let m=0;m<8;m++)n.both("steel",()=>Q([[-8.7+m*.5,-.8],[-8.48+m*.5,-.8],[-8.18+m*.5,.72],[-8.4+m*.5,.72]],.13,.045,[],1.3,1));for(let m=0;m<5;m++)n.both("steel",()=>Q([[5+m*.5,-.7],[5.22+m*.5,-.7],[5.52+m*.5,.65],[5.3+m*.5,.65]],.13,.045,[],1.3,1));for(let m=0;m<26;m++)n.add("steel",st(-.62,.62,1.29,1.35,.3+m*.24,.42+m*.24,.025),{wear:.6});n.add("poly",Ai(9.12,9.3,Nt(-.82,.82,-.8,.92,.22),.05)),n.add("dark",Y([[9.3,.3],[9.31,.3]],20,0,-.1)),n.add("steel",Y([[9.28,.2],[9.34,.17]],18,0,-.1)),n.add("steel",Q([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],-.78)),n.add("steel",Q([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],.78)),n.add("steel",st(-1.13,1.13,1.26,1.5,6.95,8.58,.05));for(let m of[-.78,.78])n.add("glow",Y([[8.6,.13],[8.63,.12]],14,m,1.76));n.add("steel",Q([[8.5,1.2],[6.9,1.28],[7,1.95],[7.5,1.98]],.36,.05)),n.add("glow",Y([[-6.98,.13],[-6.95,.12]],14,0,1.76));let h=new kt().makeRotationX(-.245).setPosition(0,-1.6,5.35),f=m=>m.applyMatrix4(h);i.add("steel",f(Q([[-1.65,-10.6],[1.55,-10.6],[1.55,0],[-1.65,0]],1.75,.2))),i.add("poly",f(Q([[-2.45,-11.45],[2.2,-11.45],[2.35,-10.75],[-2.35,-10.75]],2.7,.18)));for(let m=0;m<5;m++)i.both("dark",()=>f(ye(1.1,-2-m*1.7,.14,.85,.89)));let p=new Et;p.add(i.done());let u=Gn(s,.48,1.9,.9);u.position.set(0,-1.35,5.2),p.add(u);let d=n.done();return t.add(e.done(),d,p),t.userData={slide:d,mag:p,magDir:new P(0,-Math.cos(.245),Math.sin(.245)),travel:4.2,muzzle:-10,port:new P(1.2,.7,-2.4),sight:1.98,brass:[.48,1.9]},t}function S0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=Nt(-1.55,1.55,-1.5,1.95,[.15,.15,.75,.75]);e.add("alu",jt([[-12.2,o],[-4.6,o]]));let a=[[-1.4,-1.5],[1.4,-1.5],[1.55,-1.35],[1.55,-.75],[1.05,-.7],[1.05,.75],[1.55,.8],[1.55,1.2],[.8,1.95],[-.8,1.95],[-1.55,1.2],[-1.55,-1.35]];e.add("alu",jt([[-4.6,a],[1.4,a]])),e.add("alu",jt([[1.4,o],[6.85,o],[7,Nt(-1.4,1.4,-1.35,1.8,[.15,.15,.7,.7])]])),e.add("dark",st(.2,1.04,-.7,.75,-4.6,1.4,.01)),e.add("alu",Q([[-6.4,1.1],[-1.5,1.1],[-1.9,.6],[-3.6,-.2],[-6,-.2]],.7,.2,[],1.7)),e.add("steel",re(Y([[0,.62],[1.5,.62],[1.62,.52]],20),1.75,-.1,4.4,0,.5)),e.add("steel",Q([[-1.4,-1],[4.6,-1],[4.6,-.75],[-1.4,-.75]],.16,.05,[],1.62)),e.add("steel",st(-2.15,2.15,1.3,1.72,6.2,7.25,.12)),e.add("steel",st(-.6,.6,1.25,1.7,3,6.4,.08)),e.add("steel",Q([[-7.3,1.25],[-5.7,1.25],[-5.4,1.72],[-7.2,1.72]],.45,.1,[],-2.2)),e.add("steel",Y([[6.9,1.5],[7.3,1.62],[7.6,1.62],[7.7,1.5]],32),{wear:0}),e.add("poly",Y([[7.6,1.3],[7.9,1.25],[7.95,1.1]],32)),e.add("dark",Y([[7.9,.45],[7.97,.42]],20)),e.add("steel",Q([[-7,-1.4],[-7.35,-1.4],[-7.35,-2.7],[-7,-2.7]],2.2,.08)),e.add("alu",jt([[-35.6,Nt(-.8,.8,1.9,2.3,.02)],[6.8,Nt(-.8,.8,1.9,2.3,.02)]]));for(let S=0;S<42;S++)e.add("alu",jt([[-35.5+S,Nt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])],[-35.45+S,Nt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35.05+S,Nt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35+S,Nt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])]]));let l=23.4,c=(S,R)=>{let D=[];if(R)for(let L=0;L<4;L++)D.push(fs(1.5+L*5.4,5.7+L*5.4,-.36,.36));return Q([[0,-S/2],[l,-S/2],[l,S/2],[0,S/2]],.3,.07,D,1.98,2)};for(let S=0;S<8;S++)S!==2&&e.add("alu",re(c(1.72,!0),0,0,-12.2,0,0,S*Ei/4));e.add("alu",jt([[-12.6,Oe(2.16,8).map(([S,R])=>[S*Math.cos(Ei/8)-R*Math.sin(Ei/8),S*Math.sin(Ei/8)+R*Math.cos(Ei/8)])],[-11.9,Oe(2.16,8).map(([S,R])=>[S*Math.cos(Ei/8)-R*Math.sin(Ei/8),S*Math.sin(Ei/8)+R*Math.cos(Ei/8)])]])),e.add("steel",Y([[-41.5,.78],[-37,.78],[-36.8,.92],[-28,.92],[-27.8,1.1],[-12,1.15]],28),{wear:0}),e.add("steel",st(-.95,.95,-.95,1.55,-33,-30.8,.15)),e.add("steel",Y([[-31,.24],[-12,.24]],12,0,1.25),{wear:0}),e.add("steel",Y([[-41.9,1.15],[-41.6,1.25],[-41,1.25],[-40.8,1.1]],28),{wear:0});for(let S=0;S<4;S++)e.add("steel",Y([[-46.9+S*1.25,1.02],[-46.8+S*1.25,1.16],[-46.35+S*1.25,1.16],[-46.25+S*1.25,1.02]],28),{wear:0});for(let S of[0,Ei])e.add("steel",re(st(-.45,.45,.72,1.08,-46.6,-41.8,.08),0,0,0,0,0,S));e.add("dark",Y([[-46.7,.72],[-41.8,.72]],20)),e.add("dark",Y([[-46.92,.4],[-46.9,.4]],18)),e.add("alu",Q(S=>{S.moveTo(11.6,-1.5),S.lineTo(11.6,-2.6),S.lineTo(11,-5.9),S.lineTo(4,-5.2),S.lineTo(3.4,-3.9),S.lineTo(-3.4,-3.3),S.lineTo(-7,-2.6),S.lineTo(-7,-1.5)},2.7,.22,[],0,3)),e.add("alu",Q(S=>{S.moveTo(3.9,-4.6),S.lineTo(3.4,-6.1),S.lineTo(-2.2,-6),S.lineTo(-3.2,-5.1),S.lineTo(-3.2,-3.2),S.lineTo(3.9,-3.6)},1.3,.15,[S=>{S.moveTo(3.1,-4),S.lineTo(2.9,-5.6),S.lineTo(-1.9,-5.5),S.lineTo(-2.6,-4.8),S.lineTo(-2.6,-3.4)}])),e.add("steel",Q(S=>{S.moveTo(-.2,-3.4),S.lineTo(.8,-3.6),S.quadraticCurveTo(.35,-4.5,1,-5.3),S.lineTo(.7,-5.45),S.quadraticCurveTo(-.3,-4.7,-.2,-3.4)},.6,.1)),e.add("poly",Q(S=>{S.moveTo(-2.4,-3.2),S.quadraticCurveTo(-3,-5.6,-4,-8),S.quadraticCurveTo(-4.9,-10.4,-5.3,-12.2),S.lineTo(-8.7,-11.6),S.quadraticCurveTo(-8.2,-8.6,-7.1,-6),S.quadraticCurveTo(-6.6,-4.6,-7.4,-3.1),S.lineTo(-6.6,-2.7)},2.5,.5,[],0,5),{crease:.8}),e.both("grip",()=>Q(S=>{S.moveTo(-3.3,-5.2),S.quadraticCurveTo(-4.6,-8.4,-5.5,-11.3),S.lineTo(-8.1,-10.9),S.quadraticCurveTo(-7.6,-8.2,-6.6,-5.6)},.24,.1,[],1.27,3));for(let[S,R]of[[-9.9,-2.1],[5.6,-2.1],[-.4,-2.7],[2,-2.9]])e.add("steel",ye(S,R,.26,-1.42,1.42));e.add("steel",Q(S=>{S.moveTo(-3.2,-2.5),S.lineTo(-1.6,-2.3),S.lineTo(-1.5,-2.65),S.lineTo(-3.1,-3)},.3,.08,[],-1.55)),e.add("steel",ye(2.4,-2.7,.42,-1.6,-1.2)),e.add("steel",Q([[4.4,-2.2],[6.1,-2.2],[6.2,-3.5],[5.4,-3.6],[5.3,-2.7],[4.4,-2.7]],.3,.08,[],-1.5)),e.add("steel",Q([[4.6,-3.2],[5.6,-3.2],[5.6,-3.9],[4.6,-3.9]],.35,.1,[],1.5));let h=new Lt(s),f=-1.5;h.add("alu",st(-1.35,1.35,2.75,3.35,f-2.6,f+2.6,.15)),h.add("alu",st(-1.7,1.7,2.2,2.95,f-1.6,f+1.6,.15)),h.add("steel",ye(f,2.55,.36,-2.1,-1.6)),h.add("steel",ye(f,2.55,.36,1.6,2.1));let p=new Kn,u=(S,R,D,L,U)=>{S.moveTo(-R+U,D),S.lineTo(R-U,D),S.quadraticCurveTo(R,D,R,D+U),S.lineTo(R,L-U),S.quadraticCurveTo(R,L,R-U,L),S.lineTo(-R+U,L),S.quadraticCurveTo(-R,L,-R,L-U),S.lineTo(-R,D+U),S.quadraticCurveTo(-R,D,-R+U,D)};u(p,1.72,3.2,6.5,.45);let d=new li;u(d,1.46,3.5,6.24,.35),p.holes.push(d);let m=new ci(p,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});m.translate(0,0,f-2.1),h.add("alu",m);for(let S of[-1,1])h.add("alu",Q([[3.5,3.2],[-1,3.2],[-.8,3.6],[1.4,4],[2.7,5.9],[3.5,6.1]],.24,.06,[],S*1.58));let x=new ot(new an(2.92,2.74),s.glass);x.position.set(0,4.87,f-1.8),x.rotation.x=-.06;let g=new Et;g.add(h.done(),x),t.add(g),n.add("bright",Y([[-4.4,.86],[-4.2,.98],[2.6,.98],[2.8,.86]],26),{wear:0}),n.add("steel",st(.7,1.02,-.2,.25,-3.6,-1.6,.05),{wear:0});let _=[],b=S=>{let R=.06+S*.42;return[new P(0,-4.6-Math.sin(R)*36+Math.sin(.06)*36,-7.55-(Math.cos(.06)-Math.cos(R))*36),R]},y=(S,R,D,L)=>{let[U,z]=b(S);return Nt(-R,R,-D,D,L).map(([k,B])=>[k,U.y+B*Math.sin(z)*1,U.z+B*Math.cos(z)])},T=S=>{let R=[],D=(...k)=>k.forEach(B=>R.push(...B)),L=S[0].length;for(let k=0;k+1<S.length;k++)for(let B=0;B<L;B++){let $=(B+1)%L;D(S[k][B],S[k][$],S[k+1][$]),D(S[k][B],S[k+1][$],S[k+1][B])}let U=(k,B)=>{for(let $=1;$+1<L;$++)B?D(k[0],k[$+1],k[$]):D(k[0],k[$],k[$+1])};U(S[0],!0),U(S[S.length-1],!1);let z=new ne;return z.setAttribute("position",new Ot(R,3)),z};for(let S=0;S<=10;S++)_.push(y(S/10,1.12,3,.3));i.add("poly",T(_),{crease:.4});for(let S=0;S<7;S++)i.add("poly",T([y(.2+S*.1,1.14,3.02,.3),y(.212+S*.1,1.25,3.12,.3),y(.238+S*.1,1.25,3.12,.3),y(.25+S*.1,1.14,3.02,.3)]));i.add("poly",T([y(.955,1.3,3.2,.3),y(.965,1.42,3.35,.35),y(1.03,1.42,3.35,.35),y(1.045,1.3,3.2,.3)])),i.add("steel",Q([[4.7,-4.7],[10.4,-4.7],[10.4,-2.2],[4.7,-2.2]],2,.2));let M=new Et;M.add(i.done());let v=Gn(s,.47,4.2,1.4);v.position.set(.2,-1.95,-6.9),M.add(v),r.add("steel",Y([[6.9,1.45],[7.4,1.5],[17.5,1.5]],28),{wear:0}),r.add("poly",Q(S=>{S.moveTo(-11.5,1.75),S.lineTo(-23.6,2),S.lineTo(-24.2,1.6),S.lineTo(-24.2,-9.6),S.lineTo(-23.4,-10.2),S.lineTo(-21.6,-9.9),S.quadraticCurveTo(-18.6,-4.4,-12.4,-3.2),S.lineTo(-11.2,-2.4)},3.3,.45,[S=>{S.moveTo(-17.5,-2.6),S.lineTo(-22.4,-2.4),S.lineTo(-22.4,-7.6),S.quadraticCurveTo(-20.6,-4.2,-17.5,-3.4)}],0,4),{crease:.7}),r.add("grip",st(-1.6,1.6,-10,1.9,24.1,25,.3));let w=n.done(),C=r.done();return t.add(e.done(),w,M,C),t.userData={frame:g,slide:w,mag:M,stock:C,magDir:new P(0,-.97,-.12),travel:5.2,muzzle:-47.4,port:new P(1.9,.2,-1.6),sight:4.87,brass:[.47,4.2]},t}var fn=Math.PI,Or=(s,t,e)=>new P(s,t,e);function b0(s,t,e,n){s.add("alu",jt([[t,Nt(-.8,.8,n-.5,n,.03)],[e,Nt(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",Ai(i,i+.52,Nt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function T0(s,t,e,n,i,r=1){let o=i-n,a=n+o*.3,l=i-o*.26,c=1.5*r,h=2.5*r,f=2.05*r,p=(n+i)/2;s.add("alu",Y([[n,h-.12],[n+.2,h],[n+o*.17,h],[a,c],[l,c],[i-o*.16,f],[i-.3,f],[i,f-.15]],40,0,e,!1),{crease:.5,wear:.3}),s.add("dark",Y([[n+.5,h-.25],[n+.52,h-.25]],36,0,e)),s.add("dark",Y([[i-.5,f-.2],[i-.48,f-.2]],36,0,e));for(let d=0;d<18;d++){let m=d/18*fn*2;s.add("poly",re(st(-.12,.12,f-.03,f+.1,i-o*.12,i-.6,.03),0,0,0,0,0,m).translate(0,e,0))}s.add("alu",st(-1.45*r,1.45*r,e-1.5*r,e+1.5*r,p-1.7,p+1.7,.35)),s.add("alu",re(Y([[0,1.15*r],[1.5*r,1.15*r],[1.65*r,1*r]],24),0,e+1.4*r,p,-fn/2).translate(0,0,0)),s.add("alu",re(Y([[0,1.1*r],[1.4*r,1.1*r],[1.55*r,.95*r]],24),1.4*r,e,p,0,fn/2));for(let d=0;d<16;d++){let m=d/16*fn*2;s.add("alu",re(st(-.07,.07,0,1.1*r,1.12*r,1.22*r,.03),0,0,0,0,m,0).translate(0,e+1.65*r,p))}for(let d of[a+.6,l-1.7])s.add("alu",Y([[d,c+.28],[d+.15,c+.36],[d+1.05,c+.36],[d+1.2,c+.28]],32,0,e)),s.add("alu",st(-1.25,1.25,2.9,e-c+.1,d,d+1.2,.12)),s.add("steel",ye(d+.6,e-c-.35,.28,-1.75,1.75));let u=new Et;for(let[d,m,x]of[[n+.4,h-.28,-1],[i-.4,f-.24,1]]){let g=new ot(new Jn(m,32),t.lens);g.position.set(0,e,d),x<0&&(g.rotation.y=fn),u.add(g)}return u}function w0(s,t,e,n){s.add("steel",st(-1.7,1.7,e-.8,e,t-1,t+1,.2)),s.both("steel",()=>re(Y([[-n,.5],[-n+.5,.62],[-n+2.6,.62],[-n+2.7,.42],[-n*.45,.42],[-n*.44,.62],[0,.62]],16),1.35,e-.95,t,.03,.02)),s.both("grip",()=>re(Y([[-n-.7,.55],[-n-.5,.75],[-n+.5,.75],[-n+.6,.6]],16),1.35,e-.95,t,.03,.02))}function A0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=Oe(1.6,36),a=o.map(([d,m])=>d>.35&&m>-.35?[.35+(d-.35)*.25,m>.9?m:m*.6]:[d,m]);e.add("steel",jt([[-14,o],[-7.5,o]])),e.add("steel",jt([[-7.5,a],[.5,a]])),e.add("steel",jt([[.5,o],[7.6,o],[8,Oe(1.35,36)]]));let l=d=>Array.from({length:48},(m,x)=>{let g=x/48*fn*2,_=Math.max(0,Math.cos(g*6))**2*.2;return[Math.cos(g)*(d-_),Math.sin(g)*(d-_)]});e.add("steel",Y([[-26,1.32],[-14,1.5]],32),{wear:0}),e.add("steel",jt([[-66,l(1.12)],[-27,l(1.3)],[-26,Oe(1.32,48)]]),{wear:.2,crease:.3}),e.add("steel",Y([[-70,1.02],[-66,1.12]],32),{wear:0}),e.add("steel",Y([[-70.6,1.25],[-70.3,1.4],[-69.4,1.4],[-69.2,1.2]],30));for(let d=0;d<3;d++)e.add("steel",st(-1.75,1.75,-1.15,1.15,-78+d*2.4,-76.6+d*2.4,.3));e.add("steel",st(-1.7,1.7,.85,1.12,-77.6,-70.4,.1)),e.add("steel",st(-1.7,1.7,-1.12,-.85,-77.6,-70.4,.1)),e.add("dark",Y([[-77.4,.6],[-70.4,.6]],20)),e.add("dark",Y([[-78.03,.45],[-78.01,.45]],20)),e.add("poly",Q(d=>{d.moveTo(48,-.9),d.lineTo(48.6,-1.6),d.lineTo(47,-3.4),d.lineTo(14,-4.3),d.lineTo(12.4,-5.2),d.lineTo(3.2,-4.8),d.lineTo(-3,-4.1),d.lineTo(-8.5,-3.6),d.lineTo(-8.5,-.7)},4.4,.7,[d=>fs(17,24,-2.9,-1.9)(d),d=>fs(27,34,-2.8,-1.9)(d),d=>fs(37,44,-2.7,-1.9)(d)],0,5),{crease:.7}),e.add("poly",Q(d=>{d.moveTo(-2.2,-3.6),d.quadraticCurveTo(-3,-6.2,-4.2,-8.6),d.quadraticCurveTo(-5,-10.6,-5.2,-12.6),d.lineTo(-9.2,-12),d.quadraticCurveTo(-8.8,-9,-7.6,-6.4),d.quadraticCurveTo(-7,-4.6,-8,-3)},3,.8,[],0,5),{crease:.8}),e.both("grip",()=>Q(d=>{d.moveTo(-3.4,-5.6),d.quadraticCurveTo(-4.8,-8.6,-5.6,-11.6),d.lineTo(-8.6,-11.2),d.quadraticCurveTo(-8,-8.6,-7,-6)},.26,.1,[],1.5,3)),e.add("steel",Q(d=>{d.moveTo(3.6,-4.5),d.lineTo(3,-7),d.lineTo(-1.6,-6.9),d.lineTo(-3,-5.6),d.lineTo(-3,-4)},1.1,.12,[d=>{d.moveTo(2.9,-4.7),d.lineTo(2.5,-6.5),d.lineTo(-1.4,-6.4),d.lineTo(-2.4,-5.4),d.lineTo(-2.4,-4.2)}])),e.add("steel",Q(d=>{d.moveTo(-.3,-4.4),d.lineTo(.7,-4.5),d.quadraticCurveTo(.2,-5.4,.9,-6.2),d.lineTo(.6,-6.35),d.quadraticCurveTo(-.5,-5.6,-.3,-4.4)},.6,.1));for(let[d,m]of[[-11,-2.6],[-3.5,-3.2],[5.2,-2.6]])e.add("steel",ye(d,m,.34,-2.24,2.24));e.both("dark",()=>Cv(-46,-15)),b0(e,-13.6,7.2,2.35),w0(e,-44,-3.1,20),n.add("bright",Y([[-7.4,.95],[5.6,.95]],26),{wear:0});for(let d=0;d<6;d++)n.add("bright",re(st(-.12,.12,.9,1.05,-7,5,.05),0,0,0,0,0,d*fn/3),{wear:0});n.add("steel",Y([[5.4,1.2],[8.6,1.2],[9.4,.8]],26),{wear:0}),n.add("steel",re(Y([[0,.5],[3.4,.42],[3.6,.42]],16),1.2,-.3,6.6,0,-fn/2-.1,-.75).translate(0,0,0)),n.add("poly",new Ie(1,20,14).translate(4.1,-2.9,6.3),{crease:1.2}),i.add("steel",Q([[4.2,-4.4],[12.2,-4.4],[12.2,-9.2],[4.4,-8.8]],2.5,.25)),i.add("poly",Q([[4,-8.6],[12.5,-9],[12.5,-9.9],[4,-9.4]],2.8,.2)),i.both("dark",()=>Q([[5.2,-5.6],[11.4,-5.6],[11.4,-5.9],[5.2,-5.9]],.1,.02,[],1.24));let c=new Et;c.add(i.done());let h=Gn(s,.6,5.1,2);h.position.set(0,-4.1,-8),c.add(h),r.add("poly",Q(d=>{d.moveTo(-8,-.9),d.lineTo(-28,-.7),d.lineTo(-33,-.7),d.lineTo(-33.6,-1.4),d.lineTo(-33.6,-12.6),d.lineTo(-32.6,-13.2),d.lineTo(-30,-12.6),d.quadraticCurveTo(-22,-7.2,-12,-6),d.lineTo(-8,-4.6)},3.6,.7,[d=>{d.moveTo(-17,-3.4),d.lineTo(-29.6,-3.4),d.lineTo(-30,-9.4),d.quadraticCurveTo(-25,-6.4,-17,-5)}],0,5),{crease:.7}),r.add("poly",st(-1.5,1.5,-.5,1.5,13,26,.6)),r.add("grip",st(-1.9,1.9,-13.4,-.4,33.6,35,.4)),r.both("steel",()=>ye(16,-.5,.9,1.7,2.3));let f=T0(e,s,5.6,-17,9,1),p=n.done(),u=r.done();return t.add(e.done(),p,c,u,f),t.userData={slide:p,mag:c,stock:u,magDir:Or(0,-.97,-.1),travel:8,muzzle:-78,port:Or(1.9,.4,-4),sight:5.6,brass:[.6,5.1]},t}var Cv=(s,t)=>st(2.14,2.24,-1.3,-1.15,s,t,.02);function E0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=d=>Nt(-2.5,2.5,-1.9,d,[.3,.3,1.2,1.2]),a=o(2.7);e.add("steel",jt([[-30.4,Nt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])],[-30,a],[-6.5,a]]));let l=a.map(([d,m])=>d>1&&m>-.9&&m<2?[1.35,m]:[d,m]);e.add("steel",jt([[-6.5,l],[4,l]])),e.add("steel",jt([[4,a],[11.8,a],[12.2,Nt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])]]));for(let d=0;d<5;d++)e.both("dark",()=>Q(m=>{let x=9.6+d*4.1;m.moveTo(x,-.9),m.lineTo(x+2.4,-.9),m.lineTo(x+3.1,.9),m.lineTo(x+.7,.9)},.12,.04,[],2.47)),e.both("steel",()=>Q(m=>{let x=9.45+d*4.1;m.moveTo(x,-1.1),m.lineTo(x+2.65,-1.1),m.lineTo(x+3.45,1.1),m.lineTo(x+.6,1.1)},.24,.07,[m=>{let x=9.7+d*4.1;m.moveTo(x,-.85),m.lineTo(x+2.25,-.85),m.lineTo(x+2.9,.85),m.lineTo(x+.75,.85)}],2.52));e.add("alu",Q(d=>{d.moveTo(30,-1.8),d.lineTo(29,-4.4),d.lineTo(18,-5),d.lineTo(15.5,-6.6),d.lineTo(4,-6.2),d.lineTo(2.4,-5),d.lineTo(-4,-4.5),d.lineTo(-12,-3.8),d.lineTo(-12,-1.8)},4.3,.4,[],0,3));for(let[d,m]of[[-27,-3],[-20,-3.4],[-3,-3.4],[3,-3.2],[10,-2.6]])e.add("steel",ye(d,m,.5,-2.3,2.3)),e.both("dark",()=>ye(d,m,.2,2.28,2.33));e.add("steel",Y([[-84,1.5],[-50,1.75],[-49.8,2],[-30,2.1]],36),{wear:0});for(let d=0;d<12;d++)e.add("steel",Y([[-48.4+d*1.4,2.05],[-48.2+d*1.4,2.45],[-47.7+d*1.4,2.45],[-47.5+d*1.4,2.05]],32),{wear:.4});for(let d=0;d<4;d++)e.add("steel",Ai(-97+d*3.7,-95.4+d*3.7,Nt(-3.1+d*.25,3.1-d*.25,-1.7,1.7,.5),.15));e.add("steel",st(-2.6,2.6,1.25,1.68,-96.6,-84.4,.12)),e.add("steel",st(-2.6,2.6,-1.68,-1.25,-96.6,-84.4,.12)),e.add("dark",Y([[-96.8,.95],[-84.2,.95]],22)),e.add("dark",Y([[-97.04,.75],[-97.02,.75]],24)),e.add("poly",Q(d=>{d.moveTo(-3.6,-4.4),d.quadraticCurveTo(-4.4,-7,-5.6,-9.4),d.quadraticCurveTo(-6.4,-11.6,-6.6,-13.8),d.lineTo(-10.8,-13.2),d.quadraticCurveTo(-10.2,-10,-9,-7.2),d.quadraticCurveTo(-8.6,-5.4,-9.4,-4)},3.2,.8,[],0,5),{crease:.8}),e.both("grip",()=>Q(d=>{d.moveTo(-4.9,-6.4),d.quadraticCurveTo(-6.2,-9.6,-7,-12.8),d.lineTo(-10.2,-12.3),d.quadraticCurveTo(-9.6,-9.6,-8.5,-6.8)},.26,.1,[],1.6,3)),e.add("steel",Q(d=>{d.moveTo(2.8,-5),d.lineTo(2.2,-8.2),d.lineTo(-2.8,-8),d.lineTo(-4.4,-6.4),d.lineTo(-4.4,-4.6)},1.3,.14,[d=>{d.moveTo(2,-5.2),d.lineTo(1.6,-7.6),d.lineTo(-2.6,-7.4),d.lineTo(-3.7,-6.2),d.lineTo(-3.7,-4.8)}])),e.add("steel",Q(d=>{d.moveTo(-1.4,-4.9),d.lineTo(-.3,-5),d.quadraticCurveTo(-.8,-6,-.1,-6.9),d.lineTo(-.5,-7.1),d.quadraticCurveTo(-1.6,-6.2,-1.4,-4.9)},.7,.1)),b0(e,-29.6,11.4,3.1),w0(e,-28,-4.4,26),n.add("bright",Y([[-6.4,1.5],[3.9,1.5]],30),{wear:0}),n.add("steel",st(1.2,4,.5,1.3,-1.6,-.4,.2)),n.add("steel",ye(-1,.9,.75,3.4,5)),i.add("steel",Q([[5.2,-5.6],[15.6,-6],[15,-15.4],[5,-14.6]],3.3,.3)),i.add("poly",Q([[4.6,-14.2],[15.4,-15],[15.4,-16.2],[4.6,-15.4]],3.7,.25));for(let d=0;d<3;d++)i.both("steel",()=>Q([[6+d*3,-7.2],[7.2+d*3,-7.2],[7+d*3,-13.6],[5.8+d*3,-13.6]],.2,.08,[],1.68));let c=new Et;c.add(i.done());let h=Gn(s,1,9.4,4.4);h.position.set(0,-5.4,-9.2),c.add(h),r.add("alu",jt([[12.2,Nt(-1.9,1.9,-1.5,1.6,.6)],[32,Nt(-1.7,1.7,-1.4,1.5,.6)]])),r.add("poly",st(-1.7,1.7,1.4,3,16,28,.7)),r.add("alu",Q([[-31,2.4],[-33.6,2.4],[-33.6,-11.4],[-31,-10.6]],3.8,.4)),r.add("alu",Q([[-14,-1.2],[-17,-1.2],[-31.6,-9.6],[-31.6,-7.4]],1.6,.2)),r.add("grip",st(-2.1,2.1,-12,2.8,33.6,36,.6));let f=T0(e,s,6.9,-27,7,1.15),p=n.done(),u=r.done();return t.add(e.done(),p,c,u,f),t.userData={slide:p,mag:c,stock:u,magDir:Or(0,-.98,-.05),travel:7.5,muzzle:-97,port:Or(2.8,.6,-1.5),sight:6.9,brass:[1,9.4]},t}function C0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("wood",Q(h=>{h.moveTo(21,-.1),h.quadraticCurveTo(21.8,-.9,20.6,-1.7),h.lineTo(4,-2.5),h.quadraticCurveTo(.5,-2.8,-2,-3.1),h.quadraticCurveTo(-6.4,-3.9,-8.6,-7.2),h.quadraticCurveTo(-10.4,-10.2,-11.2,-13.2),h.quadraticCurveTo(-13.4,-14.4,-15.2,-12.6),h.quadraticCurveTo(-14.8,-8,-12.2,-4),h.quadraticCurveTo(-10.4,-1.1,-7.2,.1),h.quadraticCurveTo(-5.6,.8,-4.2,.85),h.lineTo(-3.6,.1)},2.9,1.05,[],0,7),{crease:1}),e.both("grip2",()=>Q(h=>{h.moveTo(-8.4,-4.4),h.quadraticCurveTo(-10.6,-7.4,-11.7,-11),h.lineTo(-13.6,-10.6),h.quadraticCurveTo(-12.9,-7,-10.6,-3.6)},.2,.08,[],1.38,3)),e.add("gold",new Ie(1,28,18).scale(1.55,1.35,2.3).rotateX(.35).translate(0,-13.4,13.3),{crease:1.4}),e.add("gold",Ai(-21.6,-20.2,Oe(1.62,32,0,-.75,.68),.25),{crease:.9});for(let h of[-16.4,-9])e.add("gold",Y([[h-.8,.5],[h-.7,.62],[h+.7,.62],[h+.8,.5]],20,0,-2.45));e.add("gold",Q(h=>{h.moveTo(4.6,-2.3),h.quadraticCurveTo(4.6,-5.4,1,-5.7),h.quadraticCurveTo(-3.2,-5.9,-4.6,-3.7),h.lineTo(-7.6,-5.6),h.lineTo(-7.9,-5.1),h.lineTo(-4.4,-2.9),h.lineTo(-3.9,-3.4),h.quadraticCurveTo(-2.8,-5.3,.9,-5.2),h.quadraticCurveTo(4,-4.9,4,-2.3)},.95,.14,[],0,3),{crease:.8}),e.add("steel",Q(h=>{h.moveTo(-.8,-2.6),h.lineTo(.2,-2.6),h.quadraticCurveTo(-.6,-3.7,.4,-4.8),h.lineTo(0,-4.9),h.quadraticCurveTo(-1.4,-3.9,-.8,-2.6)},.4,.08));let o=h=>Oe(h,8).map(([f,p])=>[f*Math.cos(fn/8)-p*Math.sin(fn/8),f*Math.sin(fn/8)+p*Math.cos(fn/8)]);e.add("blue",jt([[-25,o(1.02)],[-24.8,o(1.1)],[-3,o(1.34)],[3.2,o(1.4)],[3.6,o(1.2)]])),e.add("dark",Y([[-25.03,.68],[-25.01,.68]],28)),e.add("bright",Y([[-25.02,.86],[-25.005,.86]],28),{wear:0});for(let h of[-19,-1.6,.4])e.add("gold",jt([[h,o(1.33+(h>-10?.08:-.12))],[h+.35,o(1.33+(h>-10?.08:-.12))]]));e.add("gold",Q([[23.4,.95],[22.2,.95],[22.4,1.5],[23,1.6]],.22,.05)),e.add("blue",st(-.55,.55,1.1,1.75,1.8,2.3,.05)),e.add("blue",st(-.45,.45,.3,.95,3.2,7.4,.15)),e.add("steel",re(Y([[0,.3],[.12,.26]],14),0,1,6,-fn/2)),e.add("steel",Q(h=>{h.moveTo(4.8,-.5),h.quadraticCurveTo(5.6,-1.2,4.6,-1.9),h.lineTo(-2.4,-2.3),h.quadraticCurveTo(-6,-2.3,-7.4,-1.3),h.quadraticCurveTo(-5.6,-.5,-3,-.3)},.36,.1,[],1.6,3)),e.add("steel",Q(h=>{h.moveTo(1.9,.15),h.lineTo(-.5,.15),h.quadraticCurveTo(-.3,-.7,.7,-.7),h.quadraticCurveTo(1.7,-.7,1.9,.15)},1.1,.14,[],2.1)),e.add("steel",Q(h=>{h.moveTo(4.5,-.9),h.lineTo(1.6,-.75),h.lineTo(1.6,-.95),h.lineTo(4.1,-1.35)},.3,.06,[],1.95));for(let[h,f]of[[-4.2,-1.2],[5.6,-1.3],[1.6,-1.5]])e.add("bright",ye(h,f,.24,1.74,1.86),{wear:0});r.add("steel",Q(h=>{h.moveTo(.35,0),h.lineTo(-1.9,0),h.lineTo(-1.9,.3),h.lineTo(-.7,.4),h.quadraticCurveTo(-.5,1.6,-.1,2.6),h.lineTo(.3,2.5),h.quadraticCurveTo(.1,1.2,.5,.3)},.9,.1));let a=r.done();a.position.set(2.1,.15,-2.1),n.add("steel",Q(h=>{h.moveTo(.5,-.4),h.quadraticCurveTo(.9,.6,.1,1.5),h.quadraticCurveTo(-.5,2.4,.4,3),h.lineTo(1.7,3),h.lineTo(1.7,3.4),h.lineTo(.2,3.5),h.quadraticCurveTo(-1.5,2.8,-.9,1.3),h.quadraticCurveTo(-.5,.4,-.7,-.4),h.quadraticCurveTo(-.1,-.8,.5,-.4)},.5,.12,[],0,3),{crease:.8}),n.add("steel",Q([[.1,4],[1.7,4],[1.7,4.35],[.1,4.35]],.6,.08)),n.add("steel",re(Y([[0,.2],[1.35,.2],[1.4,.36],[2.1,.36]],14),0,3,-.7,-fn/2)),n.add("dark",Q([[.4,3.42],[2.1,3.55],[2.5,3.7],[2.1,3.9],[.4,4]],.55,.08)),n.add("bright",ye(0,0,.36,.25,.42),{wear:0});let l=n.done();l.position.set(2.05,-.9,2.3),i.add("wood",Y([[-23,.3],[-3,.26]],14,0,0),{crease:1}),i.add("gold",Y([[-24.6,.3],[-24.4,.42],[-23.2,.42],[-22.8,.3]],16));let c=i.done();return c.position.set(0,-2.45,0),t.add(e.done(),a,l,c),t.userData={slide:l,mag:c,friz:a,flint:!0,magDir:Or(0,0,-1),travel:0,muzzle:-26,port:Or(2.1,.6,-1.3),sight:1.72,brass:null},t}function Tu(s){let t=new Lt(s),e=c=>2.95*Math.sqrt(Math.max(.02,1-(c/4.15)**2)),n=[],i=64,r=40;for(let c=0;c<=r;c++){let h=-3.95+c/r*7.7,f=Math.abs((h+4)/1.28%1-.5)*2;n.push([h,Array.from({length:i},(p,u)=>{let d=u/i*fn*2,m=Math.abs(u/i*8%1-.5)*2,x=Math.max(0,(Math.max(f,m)-.74)/.26),g=e(h)-(Math.abs(h)<3.5?x*.34:0);return[Math.cos(d)*g,Math.sin(d)*g]})])}t.add("olive",jt(n),{crease:.55}),t.add("steel",Y([[3.5,1.35],[3.9,1.35],[4,1.15],[5.4,1.15],[5.6,.95]],24)),t.add("steel",st(-.62,.62,-.9,1.5,5.3,6.3,.12));let o=t.done();o.children.forEach(c=>c.geometry.rotateX(-fn/2));let a=new Lt(s);a.add("olive",Q(c=>{c.moveTo(-1.5,6.3),c.lineTo(1.4,6.3),c.quadraticCurveTo(2.4,6.1,2.7,4.8),c.lineTo(3.55,1.2),c.quadraticCurveTo(3.75,-.6,3.3,-2.2),c.lineTo(3.05,-2.2),c.quadraticCurveTo(3.45,-.6,3.25,1.1),c.lineTo(2.4,4.6),c.quadraticCurveTo(2.1,5.8,1.3,5.95),c.lineTo(-1.5,5.95)},1.1,.08),{crease:.7}),a.add("steel",ye(.5,5.5,.14,-1.6,1.4)),a.add("bright",new Fn(1.25,.13,10,36).rotateY(fn/2-.5).translate(-2.3,4.6,.6),{crease:1.4,wear:0});let l=new Et;return l.add(o,a.done()),l}var Us=Math.PI,ps=(s,t,e)=>new P(s,t,e);function R0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("blue",Y([[-22,.72],[-21.8,.8],[-1.2,.95],[-.9,1.05]],30,0,.75)),e.add("dark",Y([[-22.04,.5],[-22.02,.5]],22,0,.75)),e.add("blue",Y([[-19.5,.5],[-19.3,.56],[-1,.56]],18,.35,-.62)),e.add("blue",Q([[21.4,1.5],[18.6,1.5],[19.2,2.3],[20.6,2.5]],.28,.06)),e.add("steel",Q(f=>{f.moveTo(1.4,2.15),f.lineTo(-7.2,2.3),f.lineTo(-8.4,1.3),f.lineTo(-8.2,-1.2),f.lineTo(-6.6,-2.6),f.lineTo(1.4,-2.2)},1.7,.22,[f=>{f.moveTo(.4,1.5),f.lineTo(-5.4,1.5),f.lineTo(-5.4,-1.75),f.lineTo(.4,-1.75)}],0,3)),e.add("steel",st(-.22,.22,2.2,2.42,0,7.4,.04)),e.add("gold",Q(f=>{f.moveTo(.6,-2),f.quadraticCurveTo(.8,-5,-2.4,-5.2),f.quadraticCurveTo(-5.4,-5.2,-5.8,-2.6),f.lineTo(-5.2,-2.6),f.quadraticCurveTo(-5,-4.7,-2.4,-4.7),f.quadraticCurveTo(.2,-4.6,.1,-2)},.8,.1,[],0,3),{crease:.8}),e.add("steel",Q(f=>{f.moveTo(-2.4,-2.2),f.lineTo(-1.4,-2.2),f.quadraticCurveTo(-2.1,-3.2,-1.3,-4.2),f.lineTo(-1.7,-4.3),f.quadraticCurveTo(-3,-3.3,-2.4,-2.2)},.45,.08)),e.add("wood",Q(f=>{f.moveTo(-6,-2.1),f.quadraticCurveTo(-6.6,-4.6,-8.2,-7),f.quadraticCurveTo(-9.4,-9,-9.6,-11.2),f.quadraticCurveTo(-12.2,-12.2,-14,-10.6),f.quadraticCurveTo(-13,-7,-11,-4.2),f.quadraticCurveTo(-9.4,-2,-9,.2),f.lineTo(-7.6,.6)},2.7,.85,[],0,6),{crease:1}),e.add("gold",Q(f=>{f.moveTo(-8.6,.9),f.quadraticCurveTo(-9.6,-1.6,-11.4,-4),f.quadraticCurveTo(-13.4,-7,-14.4,-10.8),f.lineTo(-13.8,-10.8),f.quadraticCurveTo(-12.8,-7,-10.8,-4),f.quadraticCurveTo(-8.8,-1.4,-8,.8)},1.3,.14,[],0,3),{crease:.8}),e.both("gold",()=>ye(9.6,-5.6,.55,1.3,1.48));let o=2.05,a=Array.from({length:72},(f,p)=>{let u=p/72*Us*2,d=Math.max(0,Math.cos(u*6))**6*.42;return[Math.cos(u)*(o-d),Math.sin(u)*(o-d)]});n.add("blue",jt([[-.2,Oe(o-.2,72)],[.1,a],[3.2,a],[3.4,Oe(o,72)],[5.2,Oe(o,72)],[5.3,Oe(o-.15,72)]]),{crease:.4,wear:.5});for(let f=0;f<6;f++){let p=(f+.5)/6*Us*2;n.add("dark",Y([[-.25,.5],[-.22,.5]],16,Math.cos(p)*1.32,Math.sin(p)*1.32)),n.add("brass",Y([[5.25,.56],[5.42,.56]],16,Math.cos(p)*1.32,Math.sin(p)*1.32))}let l=n.done();l.position.y=-.1,i.add("steel",Q(f=>{f.moveTo(-.3,-.6),f.lineTo(.5,-.2),f.quadraticCurveTo(.2,1.4,.7,2.2),f.lineTo(.2,2.5),f.quadraticCurveTo(-1.4,2.6,-2.2,3.3),f.lineTo(-2.4,2.8),f.quadraticCurveTo(-1.4,1.8,-.8,1.4),f.quadraticCurveTo(-.7,.3,-.9,-.4)},.6,.12,[],0,3));let c=i.done();c.position.set(0,.9,8.1),r.add("dark",st(-.01,.01,-.01,.01,0,.02,.001));let h=r.done();return t.add(e.done(),l,c,h),t.userData={slide:c,mag:h,cyl:l,revolver:!0,magDir:ps(0,0,0),travel:0,muzzle:-23,port:ps(1,0,2),sight:2.5,brass:null},t}function I0(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("alu",jt([[-34,Nt(-1,1,-1.4,.2,.3)],[6,Nt(-1.3,1.3,-1.8,.2,.3)]])),e.both("alu",()=>st(.25,.75,.1,.55,-33,2,.08)),e.add("poly",Q(g=>{g.moveTo(28,-1.2),g.lineTo(26,-4.4),g.lineTo(10,-4.8),g.lineTo(7,-3.4),g.lineTo(-2,-3.6),g.lineTo(-10,-3),g.lineTo(-10,-.4),g.lineTo(0,-.6)},3.4,.6,[g=>{g.moveTo(23,-2.2),g.lineTo(12,-2.4),g.lineTo(12.6,-3.6),g.lineTo(22,-3.5)}],0,4),{crease:.7}),e.add("poly",Q(g=>{g.moveTo(-2,-3.2),g.quadraticCurveTo(-3,-6,-4.2,-8.4),g.lineTo(-4.8,-12),g.lineTo(-8.6,-11.4),g.quadraticCurveTo(-8,-8,-7,-5.6),g.lineTo(-7.6,-3)},2.8,.75,[],0,5),{crease:.8}),e.add("steel",Q(g=>{g.moveTo(3,-3.6),g.lineTo(2.6,-6.4),g.lineTo(-1.6,-6.4),g.lineTo(-3,-5),g.lineTo(-3,-3.4)},1,.12,[g=>{g.moveTo(2.4,-3.7),g.lineTo(2.1,-5.9),g.lineTo(-1.4,-5.9),g.lineTo(-2.4,-4.8),g.lineTo(-2.4,-3.6)}])),e.add("steel",Q(g=>{g.moveTo(0,-3.6),g.lineTo(.8,-3.7),g.quadraticCurveTo(.3,-4.7,1,-5.6),g.lineTo(.7,-5.7),g.quadraticCurveTo(-.4,-4.9,0,-3.6)},.5,.09)),n.add("alu",st(-3.2,3.2,-1.6,.6,-36.5,-33.2,.4));let o=g=>{let _=[];for(let y=0;y<=10;y++){let T=y/10;_.push([3+T*21,-35+T*T*13])}let b=[];for(let y=0;y<10;y++){let[T,M]=_[y],[v,w]=_[y+1];b.push(re(st(-Math.hypot(v-T,w-M)/2-.1,Math.hypot(v-T,w-M)/2+.1,g,g+.55-y*.012,-.95+y*.03,.95-y*.03,.12),(T+v)/2,0,(M+w)/2,0,-Math.atan2(w-M,v-T)))}return b};for(let g of[-1.35,-.2])for(let _=0;_<10;_++)n.both("poly",()=>o(g)[_]);n.both("steel",()=>re(Y([[-.8,2.3],[-.7,2.6],[-.35,2.6],[-.2,2.1],[.2,2.1],[.35,2.6],[.7,2.6],[.8,2.3]],34),24,-.4,-21.8,Us/2)),n.both("dark",()=>re(Y([[-.9,.7],[.9,.7]],16),24,-.4,-21.8,Us/2));let a=new Et,l=new ve({color:1315086,roughness:.7}),c=g=>{let _=new ot(new $e(.11,.11,1,6),l);_.userData.x=g,_.frustumCulled=!1,a.add(_)};c(-1),c(1),i.add("dark",Y([[-32,.28],[-3,.28]],10,0,.62),{crease:1}),i.add("bright",Y([[-36,.02],[-33.4,.42],[-32,.3]],8,0,.62));for(let g=0;g<3;g++)i.add("red",re(st(-.04,.04,.25,1.35,-7,-3.6,.02),0,0,0,0,0,g*Us*2/3).translate(0,.62,0));let h=i.done();Rv(e,-16,4,2.7),e.add("alu",st(-.6,.6,.1,2.3,-15,-13,.1)),e.add("alu",st(-.6,.6,.1,2.3,1,3,.1));let f=new Et,p=(g,_,b,y=30)=>{let T=new Fn(g,_,8,y);return T.translate(0,4.5,b),T};r.add("alu",st(-.5,.5,2.6,3.55,.3,1.5,.1)),r.add("poly",p(1.05,.17,.9)),r.add("alu",st(-.5,.5,2.6,3,-14.7,-13.3,.1)),r.add("steel",st(-.08,.08,2.9,4.42,-14.1,-13.9,.02)),r.add("poly",p(1.3,.14,-14,32)),f.add(r.done());let u=new ot(new Ie(.15,12,10),new Fe({color:6750010,toneMapped:!1}));u.position.set(0,4.5,-13.85),f.add(u);let d=new Lt(s);d.add("poly",Q(g=>{g.moveTo(-9,-.6),g.lineTo(-29,-.4),g.lineTo(-30,-1.2),g.lineTo(-30,-11),g.lineTo(-28,-11.4),g.quadraticCurveTo(-20,-5.4,-9,-4.2)},3.2,.7,[],0,4),{crease:.7});let m=d.done(),x=new Et;return t.add(e.done(),n.done(),f,h,a,m,x),t.userData={slide:x,mag:h,stock:m,str:a,bow:!0,magDir:ps(0,.3,1),travel:0,muzzle:-36,port:ps(0,0,0),sight:4.5,frame:f,brass:null},t}function Rv(s,t,e,n){s.add("alu",jt([[t,Nt(-.8,.8,n-.5,n,.03)],[e,Nt(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",Ai(i,i+.52,Nt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function wu(s){let t=new Lt(s);t.add("olive",Y([[-20,.3],[-18.5,1.6],[-14,3.4],[-8,3.7],[-3,3.4],[2,1.9],[3,1.8]],28)),t.add("steel",Y([[3,1.8],[16,1.8],[16.4,1.5]],24)),t.add("gold",Y([[-3.1,3.46],[-2.5,3.4]],28));for(let e=0;e<4;e++)t.add("steel",re(Q([[-9,1.6],[-16,1.6],[-17.5,4.6],[-15,4.8]],.2,.04),0,0,0,0,0,e*Us/2+Us/4));return t.add("dark",Y([[16.42,1.2],[16.44,1.2]],18)),t.done()}function P0(s){let t=new Et,e=new Lt(s),n=new Lt(s);e.add("olive",Y([[-42,3.3],[-41.6,3.7],[-39,3.7],[-38.6,3.2],[-10,3.2],[22,3.2],[22.4,3.7],[27,4.6],[30,5.4],[30.3,5.2]],44,0,0,!1),{crease:.5}),e.add("dark",Y([[-41,3.05],[-40.9,3.05]],34)),e.add("steel",Y([[-34,3.3],[-33.8,3.45],[-32.6,3.45],[-32.4,3.3]],40)),e.add("wood",Y([[-18,3.3],[-17.6,3.9],[0,3.9],[.4,3.3]],40),{crease:.9}),e.add("gold",Y([[2.2,3.28],[2.9,3.28]],40));for(let[l,c]of[[-14,0],[2,1]])e.add("alu",st(-1.1,1.1,-4.4,-2.9,l-1.5,l+3.2,.2)),e.add("poly",re(Q(h=>{h.moveTo(1.6,0),h.quadraticCurveTo(.6,-3.4,-.3,-6.4),h.lineTo(-.7,-8.6),h.lineTo(-3.9,-8.2),h.quadraticCurveTo(-3.4,-4.4,-2.4,0)},2.7,.7,[],0,5),0,-4.2,l),{crease:.8}),c&&(e.add("steel",re(Q(h=>{h.moveTo(6,0),h.lineTo(5.4,-3),h.lineTo(1.6,-3),h.lineTo(1.4,0)},.8,.1,[h=>{h.moveTo(5.4,-.2),h.lineTo(5,-2.5),h.lineTo(2,-2.5),h.lineTo(1.9,-.2)}]),0,-4.3,l)),e.add("steel",re(Q([[3.8,0],[3.2,0],[3.4,-1.8],[3.8,-1.9]],.5,.08),0,-4.3,l)));n.add("alu",st(-4.9,-3,-.4,.8,-9,-4,.15)),n.add("alu",Y([[-11,1.35],[-10.8,1.55],[-7.6,1.55],[-7.4,1.2],[0,1.2],[.2,1.45],[2.4,1.45],[2.6,1.3]],32,-4.6,2.2,!1)),n.add("dark",Y([[-10.6,1.3],[-10.58,1.3]],26,-4.6,2.2)),n.add("alu",st(-5.2,-3.9,.6,1.4,-8,-3,.15));let i=new ot(new Jn(1.2,26),s.lens);i.position.set(-4.6,2.2,2.2);let r=new Et,o=wu(s);o.position.z=-36,r.add(o);let a=new Et;return t.add(e.done(),n.done(),i,a,r),t.userData={slide:a,mag:r,rocket:!0,magDir:ps(0,0,-1),travel:0,muzzle:-44,port:ps(0,0,0),sight:2.2,brass:null},t}function L0(s){let t=new Et,e=new Lt(s);e.add("bright",Q(r=>{r.moveTo(0,1.55),r.lineTo(9.5,1.6),r.quadraticCurveTo(14.6,1.1,18.4,-.5),r.quadraticCurveTo(14,-1.6,9,-1.7),r.lineTo(0,-1.6)},.44,.2,[],0,2),{wear:.5}),e.add("steel",Q([[.4,1.62],[9.6,1.62],[13.4,1.05],[12.4,.7],[.4,.75]],.5,.06)),e.both("dark",()=>Q([[1,.4],[10,.4],[10.6,.1],[1,-.05]],.06,.02,[],.23));for(let r=0;r<9;r++)e.add("steel",Q([[.8+r*.75,1.5],[1.3+r*.75,2],[1.45+r*.75,1.5]],.36,.04));e.add("steel",Ai(0,.75,Nt(-.6,.6,-2.8,2.5,.35),.12)),e.add("grip",jt([[.7,Oe(1.25,26,0,0,1.3)],[3,Oe(1.42,26,0,0,1.3)],[6,Oe(1.25,26,0,0,1.28)],[9,Oe(1.4,26,0,0,1.3)],[11.6,Oe(1.3,26,0,0,1.3)]]),{crease:.9}),e.add("steel",Y([[11.6,1.5],[12.6,1.6],[13.2,1.1]],24));let n=new Et,i=new Et;return t.add(e.done(),n,i),t.userData={slide:n,mag:i,knife:!0,magDir:ps(0,0,0),travel:0,muzzle:-18,port:ps(0,0,0),sight:0,brass:null},t}function D0(s){let t=new Lt(s);t.add("alu",Y([[-31,2],[-30.7,2.25],[-14.5,2.25],[-14,2.5],[-9.6,2.5],[-9.2,2.2]],36,0,-4.6,!1)),t.add("dark",Y([[-30,1.85],[-29.9,1.85]],28,0,-4.6)),t.add("gold",Y([[-29.6,.2],[-28,1.4],[-26,1.8]],24,0,-4.6));for(let e=0;e<5;e++)t.add("poly",Y([[-28+e*2.4,2.25],[-27.8+e*2.4,2.55],[-26.4+e*2.4,2.55],[-26.2+e*2.4,2.25]],34,0,-4.6));return t.add("alu",st(-1.2,1.2,-3,-1.9,-29,-10,.2)),t.add("steel",Q(e=>{e.moveTo(11.5,-6.4),e.lineTo(11,-9),e.lineTo(7.6,-8.8),e.lineTo(7.4,-6)},.8,.1,[e=>{e.moveTo(10.9,-6.6),e.lineTo(10.5,-8.5),e.lineTo(8.1,-8.4),e.lineTo(8,-6.3)}])),t.done()}function Au(s){let t=new Lt(s);return t.add("gold",Y([[-4.4,.3],[-3.4,1.5],[-1.2,1.95],[-.8,2]],26)),t.add("steel",Y([[-.8,2],[3.4,2],[3.6,1.7]],26)),t.done()}var be=Math.random,Qe=(s,t)=>s+be()*(t-s),En=(...s)=>new P(...s),Jo=(s,t,e)=>Math.max(t,Math.min(e,s)),bc={transparent:!0,depthWrite:!1,blending:Cl,blendSrc:No,blendDst:Rr,blendSrcAlpha:No,blendDstAlpha:Rr},O0=(s,t)=>{let e=document.createElement("canvas");return e.width=e.height=s,t(e.getContext("2d"),s),e};function Iv(s,t){let e=new Gi(1,1),n=e.attributes.position,i=new Float32Array(n.count*2);for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=.72+.42*Math.abs(Math.sin(o*5.1+s)*Math.cos(a*4.3-s*2)+.5*Math.sin(l*6.7+s*3));o*=c,a*=c*.86,l*=t?.2:c*.7,n.setXYZ(r,o,a,l),i[r*2]=o*.6+.5,i[r*2+1]=a*.6+l*.3+.5}return e.setAttribute("uv",new se(i,2)),e.computeVertexNormals(),e}function N0(s,t){let e=o=>{let a=new In(O0(128,o));return a.wrapS=a.wrapT=oi,a},n=[];for(let o=0;o<1500;o++)n.push([be()*128,be()*128,.5+be()*2.4,be()]);let i=e(o=>{o.fillStyle=`rgb(${s})`,o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,250,.16)":`rgba(${t},.24)`,o.fillRect(a,l,c,c)});i.colorSpace=Be;let r=e(o=>{o.fillStyle="#808080",o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,255,.35)":"rgba(0,0,0,.4)",o.beginPath(),o.arc(a,l,c,0,7),o.fill()});return new ve({map:i,bumpMap:r,bumpScale:2.5,roughnessMap:r,roughness:1,metalness:0})}function Pv(s){let t=s*7919+13,e=()=>(t=t*16807%2147483647)/2147483647;return new In(O0(128,n=>{n.fillStyle="#fff",n.beginPath();let i=30,r=e()*7;for(let o=0;o<=i*4;o++){let a=o/i/4*Math.PI*2,l=22+6*Math.sin(a*3+r)+5*Math.sin(a*7+r*2)+9*Math.pow(Math.abs(Math.sin(a*5.5+r*3)),9);n.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l)}n.fill();for(let o=0;o<34;o++){let a=e()*7,l=26+e()*34,c=(1-l/66)*7*e()+.8;n.save(),n.translate(64+Math.cos(a)*l,64+Math.sin(a)*l),n.rotate(a),n.scale(1+e()*1.6,1),n.beginPath(),n.arc(0,0,c,0,7),n.fill(),n.restore()}}))}var Lv="varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",Dv=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uC, uSmoke, uAmb; uniform float uR, uT, uHeat, uDens, uSeed; varying vec3 vP;
float fbm(vec3 p){ return texture(uN, p).r * 0.55 + texture(uN, p * 2.13 + 0.31).r * 0.28 + texture(uN, p * 4.6 + 0.7).r * 0.17; }
vec3 fire(float h){ return vec3(5.2, 1.9, 0.42) * h * h + vec3(3.0, 2.6, 1.7) * pow(h, 6.0) * 2.4; }
void main(){ vec3 rd = normalize(vP - cameraPosition), oc = cameraPosition - uC; float b = dot(oc, rd), h = b * b - dot(oc, oc) + uR * uR; if (h < 0.0) discard; h = sqrt(h); float a = max(0.0, -b - h), z = -b + h; if (z <= 0.0) discard;
  float st = (z - a) / 18.0, s = a + st * (0.2 + 0.6 * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uT) * 43758.5453)); vec3 c = vec3(0.0); float al = 0.0;
  for (int i = 0; i < 18; i++) { vec3 p = cameraPosition + rd * s, q = (p - uC) / uR; s += st; if (p.z < 0.0) continue; float r = length(q), n = fbm(q * 0.42 + uSeed + vec3(0.0, 0.0, -uT * 0.09)), big = texture(uN, q * 0.19 + uSeed * 1.7 - vec3(0.0, 0.0, uT * 0.03)).r, d = smoothstep(0.78, 0.42, r + (0.5 - big) * 1.15 + (0.52 - n) * 1.1) * smoothstep(1.0, 0.8, r) * uDens; if (d < 0.004) continue;
    float heat = clamp(uHeat * (1.5 - r * 1.15 + (n - 0.5) * 3.2), 0.0, 1.0), up = texture(uN, q * 0.42 + uSeed + vec3(0.0, 0.0, 0.07 - uT * 0.09)).r; vec3 sm = uSmoke * (0.5 + 0.75 * smoothstep(0.75, 0.3, up)) * uAmb; float k = 1.0 - exp(-d * st * 5.5 * (0.62 + 2.6 * heat)); c += (1.0 - al) * k * (sm + fire(heat)); al += (1.0 - al) * k; if (al > 0.98) break; }
  gl_FragColor = vec4(c, al); }`,Nv=`attribute vec4 aK, aV; uniform vec3 uC; uniform float uT, uCeil, uZ; varying vec2 vU; varying float vA, vS; varying vec4 vK;
vec3 at(float t){ if (aK.x < 0.5) { vec3 p = uC + aV.xyz * uZ * (1.0 - exp(-2.2 * t)) / 2.2; p.z -= 4.9 * t * t; return vec3(p.xy, max(p.z, 0.015)); }
  if (aK.x < 1.5) { float vt = 2.2 + aV.w * 3.2, z = uCeil - vt * (t - vt / 9.8 * (1.0 - exp(-9.8 * t / vt))); vec2 w = vec2(sin(t * 5.0 + aV.w * 40.0), cos(t * 4.3 + aV.w * 31.0)) * 0.05 * (1.0 - aV.w); return vec3(uC.xy + aV.xy + aV.xy * aV.z * min(t, 1.0) + (z > 0.012 ? w : vec2(0.0)), max(z, 0.012)); }
  if (aK.x < 2.5) return vec3(uC.xy + aV.xy * (1.0 + 0.16 * t), uCeil - 0.12 - (0.24 + aV.w * 0.5) * t); vec3 q = uC + aV.xyz * (1.0 - exp(-1.6 * t)); q.xy += 0.12 * vec2(sin(t * 3.0 + aV.w * 20.0), cos(t * 2.6 + aV.w * 17.0)); q.z += 0.5 * t - 0.22 * t * t; return vec3(q.xy, max(q.z, 0.02)); }
void main(){ float t = uT - aK.w, u = t / aK.z; vK = aK; vU = position.xy * 2.0; vS = aV.w; if (t < 0.0 || u > 1.0) { gl_Position = vec4(0.0, 0.0, 9.0, 1.0); return; } vec4 m = viewMatrix * vec4(at(t), 1.0); float s = aK.y;
  if (aK.x < 0.5) { vec4 o = viewMatrix * vec4(at(max(0.0, t - 0.028)), 1.0); vec2 d = m.xy - o.xy; float l = length(d); d = l > 1e-4 ? d / l : vec2(1.0, 0.0); m.xy += d * position.x * (l + s) + vec2(-d.y, d.x) * position.y * s; vA = pow(1.0 - u, 0.7); }
  else if (aK.x < 1.5) { float a = aV.w * 50.0 + t * (6.0 + aV.w * 9.0) * step(0.02, at(t).z); vec2 q = position.xy * vec2(1.0, 0.45 + 0.55 * abs(sin(a * 0.7))); m.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * q * s; vA = 1.0 - smoothstep(0.86, 1.0, u); }
  else if (aK.x < 2.5) { m.xy += position.xy * s * (0.5 + 1.3 * sqrt(u)); vA = smoothstep(0.0, 0.1, u) * pow(1.0 - u, 1.4); } else { m.xy += position.xy * s; vA = (1.0 - u) * (0.6 + 0.4 * sin(t * 30.0 + aV.w * 60.0)); }
  gl_Position = projectionMatrix * m; }`,Uv=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uAmb; uniform float uFlash, uDust, uLdr; varying vec2 vU; varying float vA, vS; varying vec4 vK; void main(){ float r = length(vU);
  if (vK.x < 0.5) { float k = exp(-3.5 * vU.y * vU.y) * smoothstep(1.0, 0.6, abs(vU.x)) * vA; gl_FragColor = vec4(mix(vec3(4.5, 1.1, 0.16), vec3(7.0, 5.4, 2.8), vA) * k, 0.0); }
  else if (vK.x < 1.5) { if (abs(vU.x) + abs(vU.y) * 0.8 > 0.95 + 0.25 * sin(vS * 90.0 + vU.x * 5.0)) discard; vec3 c = mix(vec3(0.62, 0.59, 0.54), vec3(0.95, 0.94, 0.9), fract(vS * 13.0)) * (uAmb * (0.75 + 0.25 * vU.y) + vec3(1.6, 0.9, 0.4) * uFlash); gl_FragColor = vec4(c * vA, vA); }
  else if (vK.x < 2.5) { float n = texture(uN, vec3(vU * 0.3 + vS * 7.0, vS)).r, a = smoothstep(1.0, 0.1, r + (0.5 - n) * 1.3) * vA * uDust; gl_FragColor = vec4((vec3(0.86, 0.84, 0.79) * uAmb + vec3(1.2, 0.6, 0.25) * uFlash) * a, a); }
  else { float k = exp(-4.0 * r * r) * vA; gl_FragColor = vec4(vec3(3.4, 0.9, 0.14) * k, 0.0); } if (uLdr > 0.5) gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb * 1.25); }`,Br=4,U0=Br*Br,F0=3.9,Fv=1.9,Ov="uniform vec3 uC; uniform float uR, uFlip; varying vec2 vU; void main(){ vU = vec2(position.x * uFlip, position.y); vec4 m = viewMatrix * vec4(uC, 1.0); m.z = min(m.z, -uR * 0.85); m.xy += position.xy * uR * 1.02; gl_Position = projectionMatrix * m; }",Bv=`uniform sampler2D uAt; uniform float uT, uLdr; uniform vec3 uAmb; varying vec2 vU;
vec4 cell(float i){ vec2 c = vec2(mod(i, 4.0), floor(i / 4.0)); return texture2D(uAt, (c + 0.5 + clamp(vU, -0.985, 0.985) * 0.5) / 4.0); }
void main(){ float f = pow(clamp(uT / 3.9, 0.0, 1.0), 1.0 / 1.9) * 15.0, i = floor(f); vec4 c = mix(cell(i), cell(min(i + 1.0, 15.0)), f - i); if (c.a < 0.004) discard; float hot = smoothstep(0.75, 1.5, max(c.r, c.g) / max(c.a, 0.02)); c.rgb *= mix(uAmb, vec3(1.0), hot); c *= 1.0 - smoothstep(3.3, 3.9, uT); if (uLdr > 0.5) c.rgb = 1.0 - exp(-c.rgb * 1.25); gl_FragColor = c; }`,zv="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Tc=class{constructor(t,e){this.div0=(navigator.deviceMemory||4)<=4||(navigator.hardwareConcurrency||8)<=6?3:2,this.r=t,this.w3=e;let n=32,i=new Uint8Array(n*n*n);{let h=new Float32Array(n*n*n).map(be),f=(p,u,d)=>h[(d+n)%n*n*n+(u+n)%n*n+(p+n)%n];for(let p=0,u=0;p<n;p++)for(let d=0;d<n;d++)for(let m=0;m<n;m++,u++)i[u]=Jo(((f(m,d,p)*2+f(m+1,d,p)+f(m,d+1,p)+f(m,d,p+1)+f(m-1,d,p))/6-.5)*2.1+.5,0,1)*255}let r=this.n3=new dr(i,n,n,n);r.format=Pr,r.minFilter=r.magFilter=en,r.wrapS=r.wrapT=r.wrapR=oi,r.unpackAlignment=1,r.needsUpdate=!0,this.amb={value:En(.8,.8,.8)},this.ldr={value:1},this.at={value:null},this.scene=new Yn,this.pool=[],this.seen=new WeakSet,this.live=0;let o=this.half=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),a=()=>new un(4,4,{type:o?An:ln,depthBuffer:!1});this.a=new un(4,4,{type:o?An:ln}),this.b=a(),this.c=a(),this.qs=new Yn,this.qc=new Rs,this.quad=new ot(new an(2,2)),this.quad.frustumCulled=!1,this.qs.add(this.quad);let l=(h,f={})=>new wn({uniforms:{t:{value:null},g:{value:null},p:{value:new at}},vertexShader:zv,fragmentShader:"uniform sampler2D t, g; uniform vec2 p; varying vec2 vU; "+h,depthTest:!1,depthWrite:!1,toneMapped:!1,...f});this.mb=l("void main(){ vec3 c = vec3(0.0); for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 9.0); c += max(texture2D(t, vU + p * float(i)).rgb - p.x * 0.0, 0.0) * w; } gl_FragColor = vec4(c / 5.2, 1.0); }"),this.mt=l("void main(){ vec3 c = texture2D(t, vU).rgb; gl_FragColor = vec4(max(c - 0.95, 0.0), 1.0); }"),this.mo=l("void main(){ vec3 b = texture2D(g, vU).rgb; gl_FragColor = vec4(1.0 - exp(-b * 1.1), 0.0); }",bc),this.light=new Vi(16753226,0,14,1.3),e.add(this.light),this.spot=new Io(16773586,0,16,.5,.55,.9),e.add(this.spot,this.spot.target),this.mats=[N0("112,108,100","40,36,32"),N0("226,223,214","150,142,128")],this.sets=[0,1].map(h=>[0,1].map(p=>{let u=new Nn(Iv(p*3.7+h,h),this.mats[h],64);return u.frustumCulled=!1,u.count=0,e.add(u),u})),this.junk=[],this.drops=new Nn(new Ie(1,8,6),new ve({roughness:.12,metalness:0,envMapIntensity:.8}),170),this.drops.frustumCulled=!1,this.drops.count=0,this.drops.setColorAt(0,new Jt),e.add(this.drops);let c=[1,2,3,4].map(Pv);this.pools=Array.from({length:40},(h,f)=>{let p=c[f%4],u=new ot(new an(1,1),new ve({alphaMap:p,bumpMap:p,bumpScale:3,transparent:!0,depthWrite:!1,roughness:.2,metalness:0,envMapIntensity:.35}));return u.visible=!1,u.renderOrder=-1,e.add(u),u})}boom(t,e,n){let i=this.pool.find(m=>!m.o),r=i?i.u:{uC:{value:En()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:be()*9},uSmoke:{value:En(.3,.28,.26)},uAmb:this.amb,uN:{value:this.n3},uCeil:{value:0},uZ:{value:1},uFlash:{value:0},uDust:{value:.2},uLdr:this.ldr,uAt:this.at,uFlip:{value:1}};r.uFlip.value=be()<.5?-1:1,r.uC.value.set(...t.at),r.uSeed.value=be()*9,r.uCeil.value=n||0,r.uZ.value=t.z;let o={b:t,u:r,Z:t.z,ceil:n};if(!i){let m=new ot(new an(2,2),new wn({vertexShader:Ov,fragmentShader:Bv,uniforms:r,toneMapped:!1,...bc}));m.frustumCulled=!1;let x=new Lo,g=new an(1,1);x.index=g.index,x.setAttribute("position",g.attributes.position);let _=1900,b=new Float32Array(_*4),y=new Float32Array(_*4);x.setAttribute("aK",new Bi(b,4)),x.setAttribute("aV",new Bi(y,4));let T=new ot(x,new wn({vertexShader:Nv,fragmentShader:Uv,side:Le,uniforms:r,...bc}));T.frustumCulled=!1,T.renderOrder=1,this.scene.add(m,T),i={fog:m,pts:T,K:b,W:y,M:_,u:r},this.pool.push(i)}i.o=o;let{K:a,W:l,M:c}=i,h=Math.sqrt(t.z),f=(m,x,g,_,b,y,T,M,v)=>{a.set([x,g,_,b],m*4),l.set([y,T,M,v],m*4)},p=0,u=()=>{let m=be()*6.283,x=be(),g=Math.sqrt(1-x*x);return[Math.cos(m)*g,Math.sin(m)*g,x]};for(;p<460;p++){let m=u(),x=5+be()*16;f(p,0,Qe(.006,.016),Qe(.25,1.1),be()*.02,m[0]*x,m[1]*x,m[2]*x,be())}for(;p<580;p++){let m=u(),x=Qe(.4,2)*h;f(p,3,Qe(.014,.034),Qe(.8,2.4),be()*.1,m[0]*x,m[1]*x,m[2]*x,be())}for(;p<c;p++){if(!n){f(p,9,0,.001,-9,0,0,0,0);continue}let m=3.3*h*Math.sqrt(be()),x=be()*6.283,g=Math.cos(x)*m,_=Math.sin(x)*m;if(p<1820){let b=be()<.6?be()*.35:.3+be()*be()*3.4;f(p,1,.006+.034*be()**2.4,Qe(4,7.5),.02+m/30+b,g,_,Qe(-.03,.12),be())}else f(p,2,Qe(.6,1.5),Qe(2,4.6),.05+m/20+be()*.8,g,_,0,be())}let d=this.q();i.pts.geometry.instanceCount=1/0,d<.7&&(i.pts.geometry.instanceCount=Math.round(460+(c-460)*d*.6)),i.pts.geometry.attributes.aK.needsUpdate=i.pts.geometry.attributes.aV.needsUpdate=!0;for(let m=0;m<34*d;m++){let x=u(),g=Qe(2,8.5)*h;this.toss({k:0,g:m%2,s:.012+.036*be()**2,p:[t.at[0],t.at[1],Math.max(.05,t.at[2])],v:[x[0]*g,x[1]*g,1+x[2]*g*.8],at:e})}if(n)for(let m=0;m<54*d;m++){let x=2.6*h*Math.sqrt(be()),g=be()*6.283;this.toss({k:1,g:m%2,s:.022+.085*be()**2.2,p:[t.at[0]+Math.cos(g)*x,t.at[1]+Math.sin(g)*x,n-.02],v:[Qe(-.5,.5),Qe(-.5,.5),Qe(-1.4,0)],at:e+60+x*40+(be()<.6?be()*300:be()*1900)})}}toss(t){t.q=new Ue().random(),t.w=En(Qe(-1,1),Qe(-1,1),Qe(-1,1)).normalize(),t.o=Qe(4,17),t.life=Qe(5.5,7.5),this.junk.push(t),this.junk.length>40+100*this.q()&&this.junk.shift()}q(){let t=window.ARSENAL;return t&&t.q?t.q:1}step(t,e,n,i,r){this.amb.value.setScalar(r);for(let u of n.booms||[])this.seen.has(u)||(this.seen.add(u),this.cheap||this.boom(u,t,n.ceil));let o=0,a=null;this.live=0;for(let u of this.pool){let d=u.o;if(!d){u.fog.visible=u.pts.visible=!1;continue}let m=(t-d.b.t)/1e3/(d.Z>1.5?1.25:1),x=d.u;if(m>7.5){u.o=null,u.fog.visible=u.pts.visible=!1;continue}this.live++,x.uT.value=m,this.puff(x,m,d.b.at,d.Z,d.ceil),x.uFlash.value=2.2*Math.exp(-m*6),u.fog.visible=m<3.9,u.pts.visible=!0;let g=90*d.Z*Math.exp(-m*6.5)*(.85+.15*Math.sin(t/17));g>o&&(o=g,a=x.uC.value)}this.light.intensity=o,a&&this.light.position.set(a.x,a.y,a.z+.25);let l=[[0,0],[0,0]],c=this.M4=this.M4||new kt,h=En(),f=En(),p=new Ue;this.junk=this.junk.filter(u=>t-u.at<u.life*1e3);for(let u of this.junk){if(t<u.at)continue;let d=(t-u.at)/1e3;if(!u.rest){u.v[2]-=9.8*e;for(let _=0;_<3;_++)u.p[_]+=u.v[_]*e;let g=u.s*(u.k?.25:.6);if(u.p[2]<g)if(u.p[2]=g,u.v[2]<-.9)u.v[2]*=-(u.k?.18:.36),u.v[0]=u.v[0]*.6+Qe(-.5,.5),u.v[1]=u.v[1]*.6+Qe(-.5,.5),u.o*=.7;else{u.v[2]=0;let _=Math.exp(-e*7);u.v[0]*=_,u.v[1]*=_,u.o*=_,u.o<.25&&(u.rest=!0)}u.q.premultiply(p.setFromAxisAngle(u.w,u.o*e))}let m=this.sets[u.k][u.g],x=l[u.k][u.g];x>=64||(l[u.k][u.g]++,h.setScalar(u.s*Jo((u.life-d)*2,0,1)),m.setMatrixAt(x,c.compose(f.set(...u.p),u.q,h)))}for(let u of[0,1])for(let d of[0,1]){let m=this.sets[u][d];m.count=l[u][d],m.instanceMatrix.needsUpdate=!0}return this.junk.length&&this.live++,this.blood(i),this.live>0}blood(t){let e=this.drops,n=this.M4,i=new Ue,r=En(0,0,1),o=En(),a=En(),l=En(),c=this.col=this.col||{blood:new Jt(.15,.002,.003),goo:new Jt(.1,.003,.012),ich:new Jt(.12,.26,.012)},h=0;for(let p of t&&t.on?t.fx():[]){if(!c[p.k]||h>=170)continue;let u=t.T-p.t;if(u<0)continue;o.set(p.v[0],p.v[1],p.v[2]-9.8*u);let d=o.length();a.set(p.p[0]+p.v[0]*u,p.p[1]+p.v[1]*u,p.p[2]+p.v[2]*u-4.9*u*u),i.setFromUnitVectors(r,o.normalize());let m=p.s*(.55+.1*Math.sin(u*40+p.s*900));l.set(m,m,m*(1+Math.min(3.2,d*.5))),e.setMatrixAt(h,n.compose(a,i,l)),e.setColorAt(h++,c[p.k])}e.count=h,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);let f=t&&t.on?t.pools:[];this.pools.forEach((p,u)=>{let d=u<(this.most||40)?f[u+Math.max(0,f.length-(this.most||40))]:null;if(!d){p.visible=!1;return}let m=t.T-d.t;p.visible=!0,p.position.set(d.x,d.y,.007+u*25e-5),p.rotation.z=d.a,p.scale.set(d.r*d.w*Math.min(1,.45+m*4),d.r*Math.min(1,.45+m*4),1),p.material.color.copy(c[d.k]),p.material.roughness=.2+Math.min(.5,m*.035),p.material.opacity=Jo((d.l-m)/3,0,1)*.95})}puff(t,e,n,i,r){t.uR.value=i*(.45+1.4*(1-Math.exp(-e*8))+.2*Math.min(e,4)),t.uC.value.set(n[0],n[1],Math.max(.15,n[2])+i*(.35+.3*(1-Math.exp(-e*1.4)))),t.uHeat.value=1.25*Math.exp(-e*3.4),t.uDens.value=Math.min(1,e*30)*Math.pow(Jo(1-e/F0,0,1),1.7);let o=Jo(e/1.2,0,1),a=r?1:.35;t.uSmoke.value.set(.17+.5*o*a,.155+.49*o*a,.145+.46*o*a)}sheet(t){let e=this.r,n=new un(t*Br,t*Br,{type:this.half?An:ln,depthBuffer:!1}),i={uC:{value:En()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:3.7},uSmoke:{value:En()},uAmb:{value:En(1,1,1)},uN:{value:this.n3}},r=new ot(new dn(2,2,2),new wn({vertexShader:Lv,fragmentShader:Dv,side:nn,uniforms:i,depthTest:!1,...bc})),o=new Yn,a=new Je(10,1,.1,100),l=e.toneMapping,c=e.autoClear;r.frustumCulled=!1,o.add(r),e.toneMapping=zn,e.setRenderTarget(n),e.autoClear=!1,e.clear();for(let h=0;h<U0;h++){let f=F0*Math.pow(h/(U0-1),Fv);this.puff(i,Math.max(.012,f),[0,0,.1],1,1),i.uDens.value=Math.max(i.uDens.value,.02),i.uT.value=f;let p=i.uR.value,u=p*9;r.scale.setScalar(p*1.01),r.position.copy(i.uC.value),a.fov=2*Math.atan(1.02*p/u)*180/Math.PI,a.updateProjectionMatrix(),a.up.set(0,0,1),a.position.copy(i.uC.value).add(En(0,-u,0)),a.lookAt(i.uC.value),n.viewport.set(h%Br*t,Math.floor(h/Br)*t,t,t),n.scissor.copy(n.viewport),n.scissorTest=!0,e.setRenderTarget(n),e.render(o,a)}n.scissorTest=!1,e.setRenderTarget(null),e.toneMapping=l,e.autoClear=c,r.geometry.dispose(),r.material.dispose(),this.at.value=n.texture,this.atlas=n}warm(t){this.at.value||this.sheet((navigator.deviceMemory||4)<=3?128:192);let e=this.r,n=performance.now(),i=[],r={at:[0,3,.1],t:n-200,z:1},o={at:[.4,3,.1],t:n-200,z:1};this.boom(r,n,2.6),this.boom(o,n,2.6);for(let c of this.pool)c.fog.visible=c.pts.visible=!0,c.u.uT.value=.2,c.u.uC.value.set(0,3,.5);let a=new kt().makeTranslation(0,3,1).scale(En(.01,.01,.01));this.drops.count=1,this.drops.setMatrixAt(0,a),this.drops.setColorAt(0,new Jt(.1,0,0));for(let c of this.sets)for(let h of c)h.count=1,h.setMatrixAt(0,a),h.instanceMatrix.needsUpdate=!0;for(let c of this.pools)c.visible=!0,c.position.set(0,3,.01);let l=[];this.w3.traverse(c=>{c.isInstancedMesh&&!c.count&&(c.count=1,l.push(c)),c.frustumCulled&&(c.frustumCulled=!1,i.push(c))}),e.render(this.w3,t),this.render(t,64,64),this.ldr.value=1,e.setRenderTarget(null),e.clear();for(let c of i)c.frustumCulled=!0;for(let c of l)c.count=0;this.drops.count=0;for(let c of this.sets)for(let h of c)h.count=0;for(let c of this.pools)c.visible=!1;for(let c of this.pool)c.o=null,c.fog.visible=c.pts.visible=!1;this.junk.length=0}usable(){if(this.ok===void 0){let t=this.r,e=t.getContext();t.setRenderTarget(this.b),this.ok=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null)}return this.ok}size(t,e){let n=Math.max(2,Math.round(t/6)),i=Math.max(2,Math.round(e/6));if(!(this.b.width===n&&this.b.height===i))for(let r of[this.a,this.b,this.c])r.setSize(n,i)}pass(t,e,n,i,r=0,o=0){t.uniforms.t.value=n,t.uniforms.g.value=i,t.uniforms.p.value.set(r,o),this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}render(t,e,n){if(!this.pool.some(a=>a.o))return;let i=this.r,r=i.toneMapping;i.toneMapping=zn,i.setRenderTarget(null),i.render(this.scene,t);let o=!1;for(let a of this.pool)a.o&&a.u.uT.value<1.1&&(o=!0);if(o&&this.bloom!==!1&&this.usable()){this.size(e,n),this.ldr.value=0,i.setRenderTarget(this.a),i.clear(),i.render(this.scene,t),this.ldr.value=1;let{b:a,c:l}=this;this.pass(this.mt,a,this.a.texture);for(let c of[1,2.4])this.pass(this.mb,l,a.texture,null,c/a.width,0),this.pass(this.mb,a,l.texture,null,0,c/a.height);this.pass(this.mo,null,null,a.texture)}i.toneMapping=r}};var Ac=null,B0=null,Ko={s:0};function kv(s,t){let e=s.attributes.position,n=s.index.array,i=new Map,r=new Uint32Array(e.count),o=[],a=[];for(let c=0;c<e.count;c++){let h=Math.round(e.getX(c)/t)+"|"+Math.round(e.getY(c)/t)+"|"+Math.round(e.getZ(c)/t),f=i.get(h);f===void 0&&(i.set(h,f=o.length),o.push(c)),r[c]=f}for(let c=0;c<n.length;c+=3){let h=r[n[c]],f=r[n[c+1]],p=r[n[c+2]];h!==f&&f!==p&&h!==p&&a.push(h,f,p)}let l=new ne;for(let c of["position","color"]){let h=s.attributes[c],f=new Float32Array(o.length*h.itemSize);o.forEach((p,u)=>{for(let d=0;d<h.itemSize;d++)f[u*h.itemSize+d]=h.array[p*h.itemSize+d]}),l.setAttribute(c,new se(f,h.itemSize))}return l.setIndex(a),l.computeVertexNormals(),l}var k0=()=>B0=B0||fetch("hands.bin").then(s=>s.arrayBuffer()).then(s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i={},r=[[.07,.054,.034],[.016,.017,.018],[.026,.026,.027],[.04,.031,.02]];for(let o in e){let a=e[o],l=new ne,c=new Int16Array(s,n+a.p,a.n*3),h=new Float32Array(a.n*3),f=new Float32Array(a.n*4),p=new Uint8Array(s,n+a.m,a.n);for(let u=0;u<h.length;u++)h[u]=c[u]/1e3;for(let u=0;u<a.n;u++)f.set([...r[p[u]],p[u]===0||p[u]===3?1:.3],u*4);l.setAttribute("position",new se(h,3)),l.setAttribute("normal",new se(new Int8Array(s,n+a.q,a.n*3),3,!0)),l.setAttribute("color",new se(f.map((u,d)=>d%4===3?1:u),4)),l.setIndex(new se(new Uint16Array(s,n+a.x,a.i),1)),i[o]=Ko.s?kv(l,Ko.s):l}return Ac=i}),z0=s=>{let t=new ve({vertexColors:!0,roughness:.86,metalness:0,...s});return Ko.s||(t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; float hN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(0.0, 57.0, 113.0, 170.0) + dot(i, vec3(1.0, 57.0, 113.0)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 1.0) * 43758.5453), w = mix(u, v, f.x); return mix(mix(w.x, w.y, f.y), mix(w.z, w.w, f.y), f.z); }
float hW(vec3 p){ return sin(p.x * 17.0 + p.y * 9.0) * sin(p.z * 17.0 - p.y * 9.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
float cloth = smoothstep(0.027, 0.04, diffuseColor.r); diffuseColor.rgb *= 0.72 + 0.5 * hN(vO * 1.7) + 0.06 * cloth * hW(vO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.42 + 0.2 * hN(vO * 5.0), roughnessFactor, cloth);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a = hW(vO) * cloth * 0.05 + hN(vO * 2.6) * 0.16; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (dFdx(a) * r1 + dFdy(a) * r2); normal = normalize(abs(det) * normal - gr * 0.45); }`)}),t};function Gv(){let s=Ko.s?9:30,t=Ko.s?8:34,e=[],n=[],i=[];for(let o=0;o<=t;o++)for(let a=0;a<=s;a++){let l=o/t,c=a/s*Math.PI*2,h=2.3+46*l*l*.7+46*l*.3,f=.22*Math.sin(h*1.15+1.6*Math.sin(c+.6))*Math.min(1,l*5)*(1-l*.4)+.1*Math.sin(c*5+h*.7),p=(o===0?2.55:2.95+3*l+(o<3?.16:0))+f;e.push(Math.cos(c)*p*1.18,Math.sin(c)*p,o===0?3.2:h);let u=o<3?.6:1;n.push(.04*u,.049*u,.03*u,1)}for(let o=0;o<t;o++)for(let a=0;a<s;a++){let l=o*(s+1)+a,c=l+s+1;i.push(l,l+1,c+1,l,c+1,c)}let r=new ne;return r.setAttribute("position",new Ot(e,3)),r.setAttribute("color",new Ot(n,4)),r.setIndex(i),r.computeVertexNormals(),r}var wc=null,Eu=null;var $o=class extends Et{constructor(t=1,e="open"){super(),wc=wc||[z0({}),z0({side:Le,roughness:.95})],Eu=Eu||Gv(),this.name="hand",this.pose=e,this.box=new Et,this.box.scale.x=t,this.mesh=new ot(Ac[e],wc[0]),this.arm=new ot(Eu,wc[1]),this.box.add(this.mesh,this.arm),this.add(this.box),this.side=t}as(t){return t!==this.pose&&Ac[t]&&(this.pose=t,this.mesh.geometry=Ac[t]),this}},G0=(s,t)=>{let e=new P(...s).normalize().negate(),n=new P(...t).normalize().negate();n.addScaledVector(e,-n.dot(e)).normalize();let i=new P().crossVectors(n,e);return new Ue().setFromRotationMatrix(new kt().makeBasis(i,n,e))};var Wt=(...s)=>new P(...s),di=s=>s<=0?0:s>=1?1:s*s*(3-2*s),Vv=Wt(1,1,1),Hv={fist:Wt(0,-2.7,-6.9),trig:Wt(0,-2.7,-6.9),mag:Wt(0,-3,-7.6),cup:Wt(0,-3.5,-7.4),pinch:Wt(-3.4,-6,-9.6),ball:Wt(-.6,-5.5,-8.2),open:Wt(0,-2,-8)},pi=G0,Vn=(s,t,e,n)=>({at:Wt(s,t,e),q:pi([.12,-Math.sin(n),-Math.cos(n)],[-1,0,.1]),pose:"trig"}),fi=pi([.82,.28,-.5],[.1,1,.12]),Zi=pi([.28,.06,-1],[1,.1,.24]),ms=pi([.42,.74,-.52],[.78,-.6,-.12]),Ec=pi([.72,.12,-.68],[-.05,1,.1]),Wv=pi([-.45,.1,-.9],[-.55,-.8,-.1]),qv={pistol:{r:Vn(0,-5.6,6.2,.3),m:{at:Wt(0,-11.6,8.6),q:Zi,pose:"mag"},k:{left:Wt(.2,.6,1.6)}},rifle:{r:Vn(0,-7.4,6.2,.34),l:{at:Wt(0,-1,-26),q:fi,pose:"cup"},lgl:{at:Wt(0,-5.4,-21),q:fi,pose:"cup"},m:{at:Wt(0,-14.5,-10.4),q:Zi,pose:"mag"},k:{left:Wt(.2,.6,-5)}},sniper:{r:Vn(0,-7.6,6.6,.34),l:{at:Wt(0,-2.2,-27),q:fi,pose:"cup"},m:{at:Wt(0,-9.2,-8.4),q:Ec,pose:"cup"},k:{knob:1}},heavy:{r:Vn(0,-8.6,7.4,.34),l:{at:Wt(0,-2.6,-29),q:fi,pose:"cup"},m:{at:Wt(0,-12.6,-11.4),q:Zi,pose:"mag"},k:{knob:1}},flint:{r:Vn(0,-6.4,9.4,.62)},revolver:{r:Vn(0,-6.2,8.4,.5)},bow:{r:Vn(0,-7.2,6.4,.34),l:{at:Wt(0,-2.6,-17),q:fi,pose:"cup"}},ppsh:{r:Vn(0,-5.6,9.4,.42),l:{at:Wt(0,-1.6,-20.5),q:fi,pose:"cup"},m:{at:Wt(0,-14.2,-7.6),q:Ec,pose:"cup"},k:{knob:1}},pkm:{r:Vn(0,-7.6,5.6,.34),l:{at:Wt(0,-2.2,-26),q:fi,pose:"cup"},m:{at:Wt(.8,-13.4,-11.4),q:Ec,pose:"cup"},k:{knob:1}},ak:{r:Vn(0,-7.6,6.4,.36),l:{at:Wt(0,-1.6,-23.5),q:fi,pose:"cup"},lgl:{at:Wt(0,-6.2,-25),q:fi,pose:"cup"},m:{at:Wt(0,-13.6,-11.4),q:Zi,pose:"mag"},k:{knob:1}},flame:{r:Vn(0,-7.2,5.4,.3),l:{at:Wt(0,-7,-30.4),q:Zi,pose:"mag"},m:{at:Wt(0,-12.4,-17),q:Ec,pose:"cup"},k:{knob:1}},paint:{r:Vn(0,-8,6.4,.34),l:{at:Wt(0,-7.4,-11.6),q:Zi,pose:"mag"},m:{at:Wt(5.95,8.5,-7.4),q:ms,pose:"cup"},k:{knob:1}},rocket:{r:Vn(0,-9.4,4.6,.2),l:{at:Wt(0,-4.4,-12),q:fi,pose:"cup"}},knife:{r:{at:Wt(0,-.2,6.6),q:pi([-.86,.3,-.42],[.18,.9,-.3]),pose:"fist"}}},Xv=pi([-.05,.4,-.9],[-1,0,.1]),Yv={1:Wt(19,-30,6),[-1]:Wt(-21,-46,-12)},Zv={at:Wt(-17,-33,-18),q:pi([.45,.4,-.8],[.7,.6,.1]),pose:"open"},Cc=class{constructor(t,e){this.v=t,this.scene=e,this.props={},this.on=!1,k0().then(()=>{this.R=new $o(1,"trig"),this.L=new $o(-1,"cup");for(let n of[this.R,this.L])n.matrixAutoUpdate=!1,n.visible=!1,e.add(n)}).catch(n=>console.warn("\u0440\u0443\u043A\u0438: "+n))}prop(t,e){let n=this.props[t];return n||(n=this.props[t]=e(),n.visible=!1,this.scene.add(n)),n}spot(t,e,n){let i=t.q.clone(),r=t.at.clone();if(e){r.applyMatrix4(e);let a=new Ue;e.decompose(Wt(),a,Wt()),i.premultiply(a)}let o=Hv[t.pose].clone();return o.x*=n,{p:r.sub(o.applyQuaternion(i)),q:i,pose:t.pose}}put(t,e){t.as(e.pose),t.matrix.compose(e.p,e.q,Vv),t.matrixWorldNeedsUpdate=!0,t.visible=!0;let n=Yv[t.side].clone().add(t.side>0?Wt(-9,-16,-16).multiplyScalar(this.drop||0):Wt()).sub(e.p).applyQuaternion(e.q.clone().invert());n.x*=t.side,n.normalize();let i=Wt(0,0,1),r=i.angleTo(n);r>.62&&n.lerpVectors(i,n,.62/r).normalize(),t.arm.quaternion.setFromUnitVectors(i,n)}mixed(t,e,n){return n<=0?t:n>=1?e:{p:t.p.clone().lerp(e.p,n),q:t.q.clone().slerp(e.q,n),pose:n<.5?t.pose:e.pose}}knob(t,e){let n=this.knobs=this.knobs||{};if(n[t])return n[t];let i=Wt(),r=Wt(),o=0,a=-1e9;e.updateMatrixWorld(!0);let l=e.matrixWorld.clone().invert(),c=h=>e.traverse(f=>{let p=f.geometry&&f.geometry.attributes.position;if(p)for(let u=0;u<p.count;u++)h(r.fromBufferAttribute(p,u).applyMatrix4(f.matrixWorld).applyMatrix4(l))});return c(h=>{a=Math.max(a,h.x)}),c(h=>{h.x>a-1&&(i.add(h),o++)}),n[t]=i.divideScalar(o||1)}walk(t,e){for(let n=0;n<t.length;n++){let[i,r,o]=t[n];if(e<i){if(!n)return o();let a=t[n-1],l=di((e-a[1])/(i-a[1])),c=this.mixed(a[2](),o(),l);return c.seg=l<.5?n-1:n,c}if(e<=r){let a=o();return a.seg=n,a}}return t[t.length-1][2]()}frame(t,e,n,i,r,o,a){if(this.nk=i.nade==="pnade"?"pnade":"",!this.R)return;let l=qv[t],c=i.scoped;for(let R in this.props)this.props[R].visible=!1;if(!l||c){this.R.visible=this.L.visible=!1,this.now=null;return}let h=window.ARSENAL||{},f=-1,p=e.matrixWorld,u=()=>this.spot(Zv,null,f),d=n.mag;d.updateMatrixWorld(!0);let m=t==="pistol"||t==="revolver"||t==="flint"?di(this.v.aim):0,x=l.r.pose==="trig"?this.mixed({p:l.r.at,q:l.r.q,pose:"trig"},{p:l.r.at,q:Xv,pose:"trig"},m):null,g=this.spot(x?{at:l.r.at,q:x.q,pose:"trig"}:l.r,p,1);this.drop=m;let _=g;if(l.k&&l.k.knob){let R=r>=0?(r-.72)*5e3:o-330,D=n.bolt?di((R+230)/200)*(1-di((R-800)/190)):r>=0?di((r-.755)/.05)*(1-di((r-.925)/.05)):0;D>0&&(_=this.mixed(g,this.spot({at:this.knob(t,n.slide),q:Wv,pose:"pinch"},n.slide.matrixWorld,1),D))}this.put(this.R,_);let b=(t==="rifle"||t==="ak")&&i.arms&&i.arms.gl,y=t==="ak"?[-.8,-5]:[0,0],T=()=>l.l?this.spot(b?l.lgl:l.l,p,f):u(),M=(R,D=p)=>()=>this.spot(R,D,f),v=R=>(R.visible=!0,R),w,C=i.now-(i.nadeAt===void 0?-1e9:i.nadeAt),S=(i.now-(i.glAt===void 0?-1e9:i.glAt))/1e3;if(C>=0&&C<660)w=this.toss(C,u);else if(b&&S>=0&&S<1.45&&r<0){let R=this.prop("shell",()=>this.v.shell()),D=S<.62?0:1-di((S-.62)/.36),L=Wt(0,-4.6+y[0]-D*5,-34+y[1]-D*13+(S>.98?8:0));w=this.walk([[0,.14,T],[.4,.5,u],[.7,1.02,M({at:Wt(0,0,1.2),q:Zi,pose:"pinch"},new kt().multiplyMatrices(p,new kt().setPosition(L)))],[1.34,1.45,T]],S),S>.5&&S<1&&(v(R),R.position.copy(L).applyMatrix4(p),R.quaternion.setFromRotationMatrix(p),w.seg===1&&R.position.add(w.p).sub(M({at:Wt(0,0,1.2),q:Zi,pose:"pinch"},new kt().multiplyMatrices(p,new kt().setPosition(L)))().p))}else if(r<0)w=T();else if(n.bow){let R=di((r-.25)/.45),D=-21+18.4*R;w=this.walk([[0,.05,T],[.2,.7,M({at:Wt(-.6,.6,D),q:ms,pose:"cup"})],[.745,.75,M({at:Wt(-9,-13,2),q:ms,pose:"pinch"})],[.79,.965,M({at:Wt(0,.9,-11),q:ms,pose:"pinch"},d.matrixWorld)],[1,1,T]],r)}else if(n.rocket)w=this.walk([[0,.06,T],[.3,.4,u],[.44,.66,M({at:Wt(0,-.4,-36),q:fi,pose:"cup"},d.matrixWorld)],[.76,.86,M({at:Wt(-3,1,2),q:ms,pose:"pinch"})],[1,1,T]],r);else if(n.revolver){let R=(r-.14)/.112,D=Math.floor(R),L=R-D,U=R>=0&&R<6?Math.sin(Math.min(1,L*1.15)*Math.PI):0,z=this.prop("round",()=>this.v.brass44()),k={at:Wt(-1.4-6*(1-U),-.9-9*(1-U),8.4+3*(1-U)),q:pi([.5,.35,-.8],[.8,.1,.5]),pose:"pinch"};w=this.walk([[0,.02,u],[.13,.83,M(k)],[1,1,u]],r),R>0&&R<6&&L<.5&&(v(z).position.copy(k.at).add(Wt(.4,.3,-1)).applyMatrix4(p),z.quaternion.setFromRotationMatrix(p))}else if(n.flint){let R=this.prop("horn",()=>this.v.horn()),D=di((r-.05)/.03)*(1-di((r-.27)/.03)),L={at:Wt(-1.6,5.4+1.4*Math.sin(i.now/160),-23.5),q:ms,pose:"cup"};w=this.walk([[0,.02,u],[.08,.27,M(L)],[.315,.86,M({at:Wt(0,0,-20.5),q:Zi,pose:"pinch"},d.matrixWorld)],[.91,.955,M({at:Wt(1.6,3.4,3.2),q:ms,pose:"pinch"})],[1,1,u]],r),D>.01&&(v(R).position.copy(L.at).applyMatrix4(p),R.quaternion.setFromRotationMatrix(p),R.rotateX(-.9),R.scale.setScalar(D))}else{let R={at:l.m.at,q:l.m.q,pose:l.m.pose},D=n.slide.position.z,L=[[0,.03,T],[.12,.735,M(R,d.matrixWorld)]];l.k.left&&L.push([.79,.9,M({at:l.k.left.clone().add(Wt(0,0,D)),q:ms,pose:"cup"})]),L.push([1,1,T]),w=this.walk(L,r)}this.put(this.L,w),this.now=w}toss(t,e){let n=this.prop("nade"+(this.nk||""),()=>this.v.nadeModel(this.nk)),i=[[0,-17,-28,-26,.5],[110,-13,-8.5,-27,1.35],[180,-10.5,-3.4,-31,1.2],[262,-4.2,1.4,-42,.45],[360,-2.6,-5,-46,0],[660,-12,-38,-36,.1]],r=0;for(;r<i.length-2&&t>i[r+1][0];)r++;let o=i[r],a=i[r+1],l=(t-o[0])/(a[0]-o[0]),c=r===0?di(l):r===2?l:r===4?l*l:l,h=d=>o[d]+(a[d]-o[d])*c,f=h(4),p=pi([.2,Math.sin(f),-Math.cos(f)],[.3,-Math.cos(f),-Math.sin(f)]),u=this.spot({at:Wt(h(1),h(2),h(3)),q:p,pose:t<255?"ball":"open"},null,-1);return t<255&&(n.visible=!0,n.position.set(h(1),h(2),h(3)),n.quaternion.copy(p),n.rotateX(.5),n.scale.setScalar(1)),u}};var Ri={k:1.6},Fs=(s,t,e)=>new P(s,t,e),Mn=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},gs=(s,t)=>Math.exp(-(s/t)*(s/t)),Ci=(s,t,e)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function W0(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),o=f=>f*f*(3-2*f),a=o(s-n),l=o(t-i),c=o(e-r),h=(f,p,u)=>f+(p-f)*u;return h(h(h(Ci(n,i,r),Ci(n+1,i,r),a),h(Ci(n,i+1,r),Ci(n+1,i+1,r),a),l),h(h(Ci(n,i,r+1),Ci(n+1,i,r+1),a),h(Ci(n,i+1,r+1),Ci(n+1,i+1,r+1),a),l),c)}var Qn=(s,t,e,n=4)=>{let i=0,r=.5,o=0;for(let a=0;a<n;a++)i+=r*W0(s,t,e),o+=r,s=s*2.03+3.1,t=t*2.03+1.7,e=e*2.03+5.3,r*=.5;return i/o};function ze(s,t,e,n,i=[.62,.55,.38],r=[.8,.76,.6],o=[0,0,0],a=7,l=0){let c=[],h=[],f=[],u=Fs(...t).normalize(),d=Fs(...o),m=Fs(0,0,1).cross(u);m.lengthSq()<.001&&m.set(1,0,0),m.normalize();let x=u.clone().cross(m);for(let _=0;_<=6;_++){let b=_/6,y=Fs(...s).addScaledVector(u,e*b).addScaledVector(d,e*b*b),T=_===6?4e-4:n*(1-b)**.8*(1+(l&&_%2?l:0));for(let M=0;M<a;M++){let v=M/a*6.2832;c.push(y.x+(m.x*Math.cos(v)+x.x*Math.sin(v))*T,y.y+(m.y*Math.cos(v)+x.y*Math.sin(v))*T,y.z+(m.z*Math.cos(v)+x.z*Math.sin(v))*T);let w=Mn(0,.55,b)*(.85+.3*Ci(_,M,1));h.push(...i.map((C,S)=>C+(r[S]-C)*w))}if(_)for(let M=0;M<a;M++){let v=(M+1)%a,w=_*a;f.push(w-a+M,w-a+v,w+v,w-a+M,w+v,w+M)}}let g=new ne;return g.setAttribute("position",new Ot(c,3)),g.setAttribute("color",new Ot(h,3)),g.setIndex(f),g.computeVertexNormals(),g}var Os=(s,t,e,n,i,r,o,a,l,c=.15)=>Array.from({length:s},(h,f)=>{let p=(f/(s-1)-.5)*2*t,u=Ci(f,s,l+2),d=o*(.6+.75*u)*(Math.abs(Math.abs(p)-t*.45)<t*.14?1.7:1);return ze([Math.sin(p)*i,e+Math.cos(p)*r,n],[Math.sin(p)*c+(u-.5)*.3,Math.cos(p)*c,l],d,a*(.85+.4*u),[.42,.24,.13],[.78,.71,.5],[0,-.12,0],6)}),Jv=s=>us(s.map(t=>{let e=t.index?t.toNonIndexed():t;for(let n of Object.keys(e.attributes))["position","normal","color"].includes(n)||e.deleteAttribute(n);return e}));function q0(s,t){let e=new Gi(1,Math.round(s)),n=e.attributes.position,i=n.count,r=new Map,o=[],a=[],l=[];for(let h=0;h<i;h++){let f=n.getX(h),p=n.getY(h),u=n.getZ(h),d=Math.round(f*1e4)+"|"+Math.round(p*1e4)+"|"+Math.round(u*1e4),m=r.get(d);if(m===void 0){m=o.length/3,r.set(d,m);let x=t(f,p,u);o.push(x[0],x[1],x[2]),a.push(x[3],x[4],x[5])}l.push(m)}let c=new ne;return c.setAttribute("position",new Ot(o,3)),c.setAttribute("color",new Ot(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function X0(s=1,t=0){return q0(Math.max(9,11*Ri.k),(e,n,i)=>{let r=Math.abs(e),o=Mn(.05,.4,n),a=o*Mn(.3,.15,Math.hypot((r-.4)*1.05,(i-0)*1.18+(r-.4)*.22)),l=o*Mn(.02,-.03,Math.max(r-.035-Math.max(0,-i-.13)*.36,-i-.45,i+.13)),c=o*gs(i-.27+r*.08,.1)*Mn(.75,.5,r),h=o*gs(r-.66,.16)*gs(i+.27,.13),f=gs(r-.9,.2)*gs(n-.35,.25)*gs(i-.12,.26),p=o*gs(i+.56,.16)*Mn(.5,.25,r),u=Mn(-.45,-.8,i)*Mn(.6,.1,n),d=Mn(-.1,-.8,n)*gs(i-.1,.5),m=Math.abs(Qn(e*2.6+4,n*2.6,i*2.6,4)-.5),x=Mn(.022,.004,m)*Mn(-.15,.25,i)*(1-a),g=Qn(e*7,n*7,i*7,3),_=1+.085*c+.13*h-.1*f+.12*p-.24*u+.07*d-.4*a-.22*l-.03*x+(g-.5)*.035,b=1-.24*o*Mn(-.25,-.75,i),y=(.4+.28*g)*(1-.55*Mn(.55,.35,Qn(e*3+9,n*3,i*3,3)))*(1-.35*f)*(1-.5*u),T=Math.max(a,l),M=[y,y*.84,y*.58].map(w=>w*(1-.975*Mn(.15,.8,T)));M=M.map((w,C)=>w*(1-x)+x*(t?[2.6,.62,.05][C]:.02));let v=Mn(.02,.2,T)*Mn(.5,.25,T);return t&&(M=M.map((w,C)=>w+v*[.5,.1,0][C])),[e*.1*_*b*s,n*.13*_*s,(i*.122*_+.02)*s,...M]})}function V0(s,t,e=7){let n=new ss(s.map(h=>Fs(...h))),i=s.length*4,r=[],o=[],a=[],l=null;for(let h=0;h<=i;h++){let f=h/i,p=n.getPoint(f),u=n.getTangent(f),d=f*(s.length-1),m=Math.min(s.length-2,d|0),x=s[m][3]+(s[m+1][3]-s[m][3])*(d-m),g=(l||Fs(.3,.5,.8)).clone().addScaledVector(u,-u.dot(l||Fs(.3,.5,.8))).normalize(),_=u.clone().cross(g);l=g;for(let b=0;b<e;b++){let y=b/e*6.2832;r.push(p.x+(g.x*Math.cos(y)+_.x*Math.sin(y))*x,p.y+(g.y*Math.cos(y)+_.y*Math.sin(y))*x,p.z+(g.z*Math.cos(y)+_.z*Math.sin(y))*x);let T=.75+.5*W0(p.x*60+b,p.y*60,p.z*60);o.push(...t.map(M=>M*T))}if(h)for(let b=0;b<e;b++){let y=(b+1)%e,T=h*e;a.push(T-e+b,T-e+y,T+y,T-e+b,T+y,T+b)}}let c=new ne;return c.setAttribute("position",new Ot(r,3)),c.setAttribute("color",new Ot(o,3)),c.setIndex(a),c.computeVertexNormals(),c}var H0=[.55,.47,.32],Qo=[.05,.035,.028],jo=[.34,.27,.2],Kv=[.17,.012,.012],Cu={};function $v(s,t){let e=s+t;if(Cu[e])return Cu[e];let n={},i=(r,...o)=>{(n[r]=n[r]||[]).push(...o)};if(s==="zombie"){let r=t%2?1:-1;i(2,q0(8,(o,a,l)=>{let c=Qn(o*5,a*5,l*5,3);return[r*.078+o*.08,.066+a*.05*(.85+c*.3)*Math.sqrt(Math.max(.1,1-o*o*.3)),.045+l*.125,...Kv.map(h=>h*(.35+1.5*c))]}));for(let o=0;o<6;o++){let a=.135-o*.041,l=1-.05*o;i(2,V0([[r*.008,.118,a+.012,.0075],[r*.06,.126*l,a,.007],[r*.118,.106*l,a-.016,.0065],[r*.16,.04,a-.03,.005]],H0))}i(2,V0([[0,.1,.165,.01],[0,.117,.05,.01],[0,.118,-.075,.007]],H0))}else if(s==="monster"){for(let r of[-1,1])i(4,ze([r*.058,.01,.128],[r*.85,-.3,.7],.23,.027,Qo,jo,[-r*.25,.45,.45],9,.13),ze([r*.088,-.02,.11],[r,-.35,.15],.1,.016,Qo,jo,[0,.2,.4],7,.1));for(let r=0;r<4;r++)i(2,ze([0,-.118+r*.004,.17-r*.07],[0,-1,.55-r*.12],.14-r*.012,.02,Qo,jo,[0,0,.35],7,.1));for(let r=0;r<2;r++)i(1,ze([0,-.105,.08-r*.07],[0,-1,.15],.085-r*.015,.016,Qo,jo,[0,0,.3],7));for(let[r,o]of[[6,1],[9,-1]])for(let a=0;a<3;a++)i(r,ze([0,-.02+a*.03,.045],[0,-.5+a*.5,1],.09-Math.abs(a-1)*.025,.014,Qo,jo,[0,0,.2],6))}for(let r in n)n[r]=Jv(n[r]);return Cu[e]=n}function Y0(s,t,e=0){let n=$v(t,e%2),i=new ve({vertexColors:!0,roughness:.55,metalness:0});s.dread=[];for(let r in n){let o=new ot(n[r],i);o.frustumCulled=!1,s.b[r].add(o),s.dread.push(o)}return i}var Ii=Math.random,mi=(...s)=>new P(...s),ea=(s,t,e)=>Math.sin(s*21+t*7)*Math.sin(t*23-e*9)*Math.sin(e*19+s*5);function cn(s,t,e,n,i,r,o=.05,a=4){let l=Ri.k,c=new Gi(1,Math.round(a*l));c.deleteAttribute("uv"),c.deleteAttribute("normal");let h=g0(c,1e-4),f=h.attributes.position,p=new Float32Array(f.count*3);for(let u=0;u<f.count;u++){let d=f.getX(u),m=f.getY(u),x=f.getZ(u),g=l>1.2?Qn(d*6+s*90,m*6,x*6,l>2?4:3):.5,_=l>1.2?1-Math.abs(Qn(d*3.1+7,m*4.3,x*3.1+e*50,3)*2-1):.7,b=1+o*ea(d,m,x)+o*.6*ea(d*2.3,m*2.3,x*2.3)+(g-.5)*o*1.7-(_>.86?(_-.86)*o*4:0),y=r(d,m,x).map(T=>T*(l>1.2?(.55+g*.9)*(_>.86?1-(_-.86)*4:1):1));f.setXYZ(u,d*s*b,m*t*b+n,x*e*b+i),p.set(y,u*3)}return h.setAttribute("color",new se(p,3)),h.computeVertexNormals(),h}var Z0=(s,t,e)=>{let n=.018+.02*Math.abs(ea(s*1.7,t,e));return[n*1.5,n,n*.75]},Qv=(s,t,e)=>{let n=Math.max(0,Math.sin(t*9+Math.abs(s)*5))*Math.max(0,e),i=e<-.2&&Math.abs(s)<.2+.24*Math.abs(t)&&Math.abs(t)<.62?1:0,r=.02+.02*Math.abs(ea(s,t*2,e));return[r*1.6+n*.12+i*.42,r+n*.05+i*.012,r*.7+n*.015]},Cn=(s,t=9,e=[.03,.02,.014])=>{let n=[],i=[],r=[];s.forEach(([a,l,c,h],f)=>{let p=s[Math.max(0,f-1)],u=s[Math.min(s.length-1,f+1)],d=mi(u[0]-p[0],u[1]-p[1],u[2]-p[2]).normalize(),m=mi(1,0,0).cross(d).normalize(),x=d.clone().cross(m);for(let g=0;g<t;g++){let _=g/t*6.2832,b=1+.12*ea(f*.7,g*.9,a*9);n.push(a+(m.x*Math.cos(_)+x.x*Math.sin(_))*h*b,l+(m.y*Math.cos(_)+x.y*Math.sin(_))*h*b,c+(m.z*Math.cos(_)+x.z*Math.sin(_))*h*b),i.push(...e)}if(f)for(let g=0;g<t;g++){let _=(g+1)%t,b=f*t;r.push(b-t+g,b-t+_,b+_,b-t+g,b+_,b+g)}});let o=new ne;return o.setAttribute("position",new Ot(n,3)),o.setAttribute("color",new Ot(i,3)),o.setIndex(r),o.computeVertexNormals(),o},ta=()=>new On({vertexColors:!0,roughness:.62,metalness:0,clearcoat:.12,clearcoatRoughness:.35,envMapIntensity:.55});function na(s,t,e,n){let i=s.attributes.position,r=s.attributes.normal,o=[];for(let l=0;l<t;l++){let c=Ii()*i.count|0,h=e*(.5+Ii()),f=[i.getX(c),i.getY(c),i.getZ(c)];o.push(...f,f[0]+(r.getX(c)+(Ii()-.5)*.7)*h,f[1]+(r.getY(c)-.4*Ii())*h,f[2]+(r.getZ(c)+(Ii()-.5)*.7)*h)}let a=new ne;return a.setAttribute("position",new Ot(o,3)),new is(a,new zi({color:n,transparent:!0,opacity:.75}))}var ia=class{constructor(t=1,e=0){this.k=t;let n=this.root=new Et,i=this.body=new Et,r=cn(.2,.27,.185,-.33,.05,Qv,.05,e?3:5),o=cn(.135,.165,.085,.03,0,Z0,.07,e?3:4),a=cn(.05,.08,.05,-.12,.02,Z0,.03,2),l=[-1,1].map(m=>Cn([[.035*m,.13,0,.02],[.035*m,.15,0,.034],[.04*m,.2,-.025,.04],[.04*m,.215,-.07,.03],[.036*m,.2,-.1,.014],[.036*m,.198,-.105,5e-4]],10)),c=[-1,1].map(m=>Cn([[.038*m,.205,-.09,.012],[.034*m,.215,-.125,.009],[.024*m,.2,-.16,.005],[.014*m,.175,-.18,.001]],8,[.1,.03,.008])),h=e?[]:[-1,1].flatMap(m=>[ze([.07*m,.1,.07],[.5*m,.35,1],.1,.014,[.03,.02,.015],[.25,.08,.03],[0,-.5,.2],7,.1),ze([.1*m,.02,.06],[.9*m,0,1],.075,.012,[.03,.02,.015],[.25,.08,.03],[0,-.4,.2],7)]),f=[-1,1].map(m=>Cn([[.08*m,.14,0,.018],[.13*m,.23,.05,.016],[.12*m,.31,.01,.014],[.1*m,.35,-.07,.017],[.1*m,.355,-.085,5e-4]],8));this.ab=new ot(r,ta()),i.add(this.ab,new ot(us([o,a,...l,...c,...f,...h].map(m=>m.index?m.toNonIndexed():m)),ta())),this.ab.add(na(r,e?260:1300,.045,5913122)),i.add(na(o,e?90:500,.03,5913122));let p=new Fe({color:16722448,toneMapped:!1});for(let[m,x,g]of[[.028,.045,.017],[.068,.04,.011],[.05,.072,.01],[.085,.062,.008]])for(let _ of[-1,1]){let b=new ot(new Ie(g,10,8),p);b.position.set(m*_,.17-Math.abs(m)*.5,x),i.add(b)}n.add(i);let u=(m,x,g,_)=>{let b=Cn([[0,0,-.02,5e-4],[0,0,0,m*.8],[0,0,.04,m],[0,0,.35,x],[0,0,.93,g],[0,0,1,g*.8],[0,0,1.02,5e-4]].map(([M,v,w,C])=>[M,v,w,C]),9),y=b.attributes.color,T=b.attributes.position;for(let M=0;M<y.count;M++){let v=T.getZ(M)>.75||T.getZ(M)<.12?_:1;y.setXYZ(M,.034*v,.02*v,.013*v)}return b};this.legs=[u(.03,.036,.023,2.6),u(.024,.024,.016,2.8),u(.016,.012,.004,1.5)].map(m=>{let x=new Nn(m,ta(),8);return x.frustumCulled=!1,n.add(x),x}),this.down=[];for(let m=0;m<(e?0:700);m++)this.down.push([Ii()*8|0,Ii()*3|0,Ii(),Ii()*6.283,.018+Ii()*.03]);let d=new ne;d.setAttribute("position",new se(new Float32Array(e?6:4200),3)),this.lh=new is(d,new zi({color:6964519,transparent:!0,opacity:.7})),this.lh.frustumCulled=!1,n.add(this.lh),n.visible=!1,n.traverse(m=>{m.frustumCulled=!1})}set(t,e){let{r:n,f:i,u:r,c:o,legs:a}=t;this.root.visible=!0,this.body.position.set(...o),this.body.quaternion.setFromRotationMatrix(new kt().makeBasis(mi(...n),mi(...i),mi(...r))),this.body.scale.setScalar(this.k),this.ab.scale.setScalar(1+.03*Math.sin(t.t*3));let l=new kt,c=new Ue,h=mi(0,0,1),f=[];a.forEach((m,x)=>{f[x]=[];for(let g=0;g<3;g++){let _=mi(...m[g]),b=mi(...m[g+1]).sub(_),y=b.length();b.divideScalar(y||1),c.setFromUnitVectors(h,b),this.legs[g].setMatrixAt(x,l.compose(_,c,mi(this.k,this.k,y))),f[x][g]=[_,b,y]}});for(let m of this.legs)m.instanceMatrix.needsUpdate=!0,m.material.emissive.setRGB(.25*e,0,0);this.ab.material.emissive.setRGB(.25*e,0,0);let p=this.lh.geometry.attributes.position,u=mi(),d=mi();this.down.forEach(([m,x,g,_,b],y)=>{let[T,M,v]=f[m][x];d.set(Math.cos(_),Math.sin(_),.4).normalize(),d.addScaledVector(M,-d.dot(M)).normalize(),u.copy(T).addScaledVector(M,v*g),p.setXYZ(y*2,u.x,u.y,u.z),u.addScaledVector(d,b+.02).addScaledVector(M,b*.5),p.setXYZ(y*2+1,u.x,u.y,u.z)}),p.needsUpdate=!0}};var J0=()=>window.FOES,K0={};function jv(s){let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i=(m,x)=>{let g=new m(s,n,x);return n+=Math.ceil(g.byteLength/4)*4,g},r=i(Uint16Array,e.nv*3),o=i(Int8Array,e.nv*3),a=i(Uint8Array,e.nv*4),l=i(Uint8Array,e.nv*4),c=i(Uint8Array,e.nv*4),h=i(Uint16Array,e.ni),f=new Float32Array(e.nv*3),p=new Float32Array(e.nv*3),u=new Float32Array(e.nv*2);for(let m=0;m<e.nv;m++){for(let x=0;x<3;x++)f[m*3+x]=r[m*3+x]/65535*e.sz+e.lo[x],p[m*3+x]=(a[m*4+x]/255)**3.5;u[m*2]=a[m*4+3]/255}let d=new ne;return d.setAttribute("position",new se(f,3)),d.setAttribute("normal",new se(o,3,!0)),d.setAttribute("color",new se(p,3)),d.setAttribute("uv",new se(u,2)),d.setAttribute("skinIndex",new se(l,4)),d.setAttribute("skinWeight",new se(c,4,!0)),d.setIndex(new se(h,1)),d.addGroup(0,e.main,0),d.addGroup(e.main,e.ni-e.main,1),d.boundingSphere=new Dn(new P(0,0,1),3),d}var j0=s=>K0[s]=K0[s]||fetch("foe-"+s+".bin").then(t=>t.arrayBuffer()).then(jv),$0=`uniform vec4 wA[8]; uniform vec4 wB[8]; uniform float wN;
float wh(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); } float wn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(wh(i), wh(i + vec3(1,0,0)), f.x), mix(wh(i + vec3(0,1,0)), wh(i + vec3(1,1,0)), f.x), f.y), mix(mix(wh(i + vec3(0,0,1)), wh(i + vec3(1,0,1)), f.x), mix(wh(i + vec3(0,1,1)), wh(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec2 wound(vec3 p){ float b = 0.0, h = 0.0, n = -1.0; for (int i = 0; i < 8; i++) { if (float(i) >= wN) break; vec4 a = wA[i], q = wB[i]; vec3 d = p - a.xyz; float s = a.w, r = length(d); if (r > 0.62) continue; if (n < 0.0) n = wn(p * 62.0) * 0.6 + wn(p * 150.0) * 0.4; float ou = dot(d.xy, q.xy), la = d.x * q.y - d.y * q.x; h = max(h, 1.0 - smoothstep(s * 0.20, s * 0.34, r + (n - 0.5) * s * 0.2)); b = max(b, 1.0 - smoothstep(s * 0.75, s * 1.15, r + (n - 0.5) * s * 1.7)); b = max(b, smoothstep(0.74, 0.80, n) * (1.0 - smoothstep(s * 1.2, s * 3.4, r)));
  if (ou > -0.07 && d.z < 0.0) for (int k = 0; k < 4; k++) { float e = fract(q.w * (3.71 + float(k) * 5.17)), g = fract(q.w * (9.13 + float(k) * 2.31)), x0 = (e - 0.5) * s * 1.5, L = (0.10 + 0.34 * g) * clamp(q.z / (2.5 + 4.0 * e), 0.0, 1.0), z = -d.z; if (z < L) { float w = mix(0.0085, 0.0035, z / max(L, 0.01)) + 0.0045 * smoothstep(L - 0.016, L - 0.004, z); b = max(b, 1.0 - smoothstep(w, w + 0.0035, abs(la - x0 + sin(p.z * 55.0 + e * 20.0) * 0.0045 + sin(p.z * 21.0 + g * 9.0) * 0.006))); } } } return vec2(b, h); }
`,Q0="if (wN > 0.5) { vec2 wd = wound(vRest); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.004, 0.006) * tone, wd.x * 0.93); diffuseColor.rgb *= 1.0 - wd.y * 0.88; wet = wd.x; }",zr=class{constructor(t,e){this.k=t;let n=J0().KIND[t],i=n.off.map((f,p)=>{let u=new _r;return u.position.set(...f),u});J0().P.forEach((f,p)=>{f>=0&&i[f].add(i[p])});let r=this.mat=new ve({vertexColors:!0,metalness:0,roughness:1}),o=this.tone={value:new Jt(1,1,1)},a=this.hurt={value:0},l=this.W={wA:{value:Array.from({length:8},()=>new _e)},wB:{value:Array.from({length:8},()=>new _e)},wN:{value:0}};r.userData.lite?(r.onBeforeCompile=f=>{f.uniforms.tone=o,f.uniforms.hurt=a,Object.assign(f.uniforms,l),f.vertexShader=`varying vec3 vRest;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position;`),f.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest;
`+$0+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= tone; float wet = 0.0; `+Q0+" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);")},r.customProgramCacheKey=()=>"foe0w"):r.onBeforeCompile=f=>{f.uniforms.tone=o,f.uniforms.hurt=a,Object.assign(f.uniforms,l),f.vertexShader=`varying vec3 vRest; varying float vRough;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRough = uv.x;`),f.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;
float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`+$0+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float wet = 0.0; float gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; `+Q0+" diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);").replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0), 0.22, wet * 0.85);")};let c=new Fe({vertexColors:!0,toneMapped:!1}),h=this.o=new po(e,[r,c]);h.frustumCulled=!1,h.add(i[0]),h.updateMatrixWorld(!0),h.bind(new mo(i)),this.b=i,this.root=new Et,this.root.add(h),this.root.visible=!1}wound(t,e,n=.045){let i=this.o,r=i.geometry,o=r.attributes.position,a=r.attributes.normal,l=this.b,c=i.skeleton.boneInverses,h=r.userData.dom;if(!h){let y=r.attributes.skinIndex,T=r.attributes.skinWeight;h=r.userData.dom=new Uint8Array(o.count);for(let M=0;M<o.count;M++){let v=-1;for(let w=0;w<4;w++){let C=T.getComponent(M,w);C>v&&(v=C,h[M]=y.getComponent(M,w))}}}this.root.updateMatrixWorld(!0);let f=l.map((y,T)=>new kt().multiplyMatrices(y.matrixWorld,c[T]).elements),p=o.count>4e3?2:1,u=-1,d=1e9;for(let y=0;y<o.count;y+=p){let T=f[h[y]],M=o.getX(y),v=o.getY(y),w=o.getZ(y),C=T[0]*M+T[4]*v+T[8]*w+T[12]-t[0],S=T[1]*M+T[5]*v+T[9]*w+T[13]-t[1],R=T[2]*M+T[6]*v+T[10]*w+T[14]-t[2],D=C*e[0]+S*e[1]+R*e[2],L=C-e[0]*D,U=S-e[1]*D,z=R-e[2]*D,k=L*L+U*U+z*z+Math.max(0,D+.35)*.02;k<d&&(d=k,u=y)}if(u<0)return;let m=this.W,x=this.wi=((this.wi===void 0?-1:this.wi)+1)%8,g=a.getX(u),_=a.getY(u),b=Math.hypot(g,_)||1;m.wA.value[x].set(o.getX(u),o.getY(u),o.getZ(u),n),m.wB.value[x].set(g/b,_/b,0,Math.random()),m.wN.value=Math.max(m.wN.value,x+1)}ooze(t){let e=this.W;for(let n=0;n<e.wN.value;n++){let i=e.wB.value[n];i.z<9&&(i.z+=t)}}arm(t,e){this.gun!==t&&(this.gun&&this.root.remove(this.gun),this.gun=t,this.grip=e,t&&(t.scale.setScalar(.0105),t.rotation.set(Math.PI/2,0,0),this.root.add(t)))}set(t,e,n,i,r){if(t.q.forEach((o,a)=>this.b[a].quaternion.set(...o)),this.b[0].position.set(...t.root),this.root.position.set(e,n,i),this.root.rotation.set(0,0,r),this.gun){let o=t.pos[11],a=.0105,[l,c,h]=this.grip;this.gun.position.set(o[0]-l*a,o[1]+.03+h*a,o[2]-c*a),this.gun.rotation.x=Math.PI/2+(this.tilt||0)}}},tp={pistol:[0,-6,6],rifle:[0,-7.5,5.8],sniper:[0,-8,6],heavy:[0,-9,7],flint:[0,-6,9],revolver:[0,-6,7],bow:[0,-7,6],rocket:[0,-9,4],ppsh:[0,-6,7],pkm:[0,-7.5,5],ak:[0,-7.5,5.8]};function ep(){let s=new Kn([[-.32,0],[.32,0],[.3,.1],[.17,.32],[.12,.86],[-.12,.86],[-.17,.32],[-.3,.1]].map(a=>new at(...a))),t=new ci(s,{depth:1.24,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});t.rotateX(Math.PI/2),t.rotateZ(Math.PI/2),t.translate(-.62,0,0),t.computeBoundingBox();let e=t.boundingBox;t.translate(-(e.min.x+e.max.x)/2,-(e.min.y+e.max.y)/2,-e.min.z);let n=256,i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d");r.fillStyle="#8f8b82",r.fillRect(0,0,n,n);for(let a=0;a<5200;a++){let l=90+Math.random()*90;r.fillStyle=`rgba(${l},${l*.98},${l*.92},.35)`,r.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*2,1+Math.random()*2)}for(let a=0;a<26;a++){r.fillStyle=`rgba(40,36,30,${.05+Math.random()*.1})`;let l=6+Math.random()*40;r.fillRect(Math.random()*n,Math.random()*n,l*.3,l*2)}let o=new In(i);return o.wrapS=o.wrapT=oi,o.colorSpace=Be,new ot(t,new ve({map:o,bumpMap:o,bumpScale:1.5,roughness:.95}))}var jn=s=>new P(...s),ip=new P(0,0,1),Ji=(s,t,e)=>Math.sin(s*17+t*5)*Math.sin(t*19-e*7)*Math.sin(e*13+s*3),je=s=>us(s.map(t=>{let e=t.index?t.toNonIndexed():t;return e.deleteAttribute("uv"),e})),ty=(s,t,e,n)=>Cn([[0,0,-s*.6,5e-4],[0,0,0,s*.92],[0,0,.3,t],[0,0,.8,e],[0,0,1,e*.95],[0,0,1+e*.4,5e-4]],9,n),gi=(s,t,e,n,i=0,r=0,o=0,a=1)=>(s.scale(a,a,a),s.rotateX(i),s.rotateY(r),s.rotateZ(o),s.translate(t,e,n),s),Ve=(s,t)=>{let e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++)n.set(typeof t=="function"?t(e.getX(i),e.getY(i),e.getZ(i)):t,i*3);return s.setAttribute("color",new se(n,3)),s},Ru=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},kr=new kt,np=new Ue,xs=class{constructor(t){this.root=new Et,this.body=new Et,this.root.add(this.body),this.s=t,this.mats=[],this.limbs=[]}mat(t={}){let e=Object.assign(ta(),t);return this.mats.push(e),e}bone(t,e,n,i,r,o){let a=new Nn(ty(e,n,i,r),this.mat(o),t);return this.root.add(a),this.limbs.push(a),a}put(t,e,n,i,r=this.s){let o=jn(n),a=jn(i).sub(o),l=a.length()||.001;a.divideScalar(l),np.setFromUnitVectors(ip,a),t.setMatrixAt(e,kr.compose(o,np,new P(r,r,l))),t.instanceMatrix.needsUpdate=!0}end(){this.root.visible=!1,this.root.traverse(t=>{t.frustumCulled=!1})}basis(t){this.root.visible=!0,this.s=t.s,this.body.position.set(...t.c),this.body.scale.setScalar(t.s),this.body.quaternion.setFromRotationMatrix(kr.makeBasis(jn(t.r),jn(t.f),jn(t.u)))}red(t){for(let e of this.mats)e.emissive&&e.emissive.setRGB(.3*t,0,0)}cut(t){for(let e of this.mats)e.clippingPlanes=t;this.cuts=t}},Pu=(s,t,e)=>{let n=new Et,i=new ot(new Ie(s,16,12),new On({color:t,roughness:.12,clearcoat:1,emissive:t,emissiveIntensity:.35})),r=new ot(new Ie(s*.55,12,8),new Fe({color:328450}));return r.position.y=s*.62,r.scale.set(e?1.35:.8,.8,e?.42:.8),n.add(i,r),n},Rc=class extends xs{constructor(){super(1);let t=(d,m,x)=>Math.max(0,Math.sin(d*14+1)*Math.sin(m*13)*Math.sin(x*11+2)),e=(d,m,x)=>{let g=x>-.15?1:0,_=t(d,m,x),b=.028+.045*Math.abs(Ji(d*1.6,m*1.6,x));return g?[b*1+_*.34,b*1.05+_*.05,b*.5+_*.02]:[.2+b,.17+b*.7,.075]},n=(d,m)=>{let x=d.attributes.position,g=d.attributes.normal;for(let _=0;_<x.count;_++){let b=x.getZ(_)>-.02?t(x.getX(_)*5,x.getY(_)*4,x.getZ(_)*6)*m:0;x.setXYZ(_,x.getX(_)+g.getX(_)*b,x.getY(_)+g.getY(_)*b,x.getZ(_)+g.getZ(_)*b)}return d.computeVertexNormals(),d},i=this.mat({roughness:.5,clearcoat:.35,clearcoatRoughness:.35}),r=n(cn(.205,.25,.155,-.03,-.01,e,.05,5),.022),o=n(cn(.165,.16,.085,.2,.075,e,.04,4),.012);this.trunk=new ot(r,i),this.body.add(this.trunk,new ot(o,i)),this.jaw=new Et,this.jaw.position.set(0,.1,.03),this.jaw.add(new ot(cn(.158,.155,.05,.1,-.02,(d,m,x)=>x>.3?[.32,.03,.035]:[.2+.03*Ji(d,m,x),.165,.075],.03,4),i));let a=new ot(Cn([[0,.02,.012,.02],[0,.12,.02,.034],[0,.22,.016,.03],[0,.25,.01,5e-4]],10,[.5,.05,.07]),i);this.jaw.add(a),this.body.add(this.jaw);let l=[.035,.03,.018],c=[.42,.33,.2],h=[];for(let d=0;d<7;d++)for(let m of d%2?[-.05,.05]:[-.1,0,.1]){let x=.16-d*.068;h.push(ze([m,x,.135-m*m*3-Math.max(0,-x)**2*1.2-(x>.08?.01:0)],[m*3,-.45,1],.075-Math.abs(m)*.25-Math.abs(d-3)*.006,.014,l,c,[0,-.35,0],6,.1))}this.body.add(new ot(je([...h,...Os(19,1.45,.2,.045,.152,.146,.034,.0062,-1)]),i)),this.jaw.add(new ot(je(Os(17,1.4,.1,-.005,.14,.138,.032,.006,1)),i));let f=new ot(cn(.14,.13,.05,.2,.045,()=>[.16,.012,.015],.02,3),i);this.body.add(f);for(let d of[-1,1]){let m=Pu(.042,11545606,1);{let g=Pu(.02,11545606,1);g.position.set(.128*d,.16,.128),g.rotation.z=-.95*d,this.body.add(g)}m.position.set(.095*d,.215,.15),m.rotation.z=-.55*d,this.body.add(m);let x=new ot(cn(.05,.05,.034,0,0,e,.05,2),i);x.position.set(.09*d,.195,.158),this.body.add(x)}let p=[.04,.047,.017],u=[.06,.064,.024];this.arm=this.bone(4,.044,.04,.026,p,{roughness:.45,clearcoat:.5}),this.leg=this.bone(6,.07,.062,.03,p,{roughness:.45,clearcoat:.5}),this.toe=this.bone(12,.013,.01,.012,u,{roughness:.45,clearcoat:.5}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.75*t.mouth,this.trunk.scale.setScalar(1+.025*Math.sin(t.t*5));let n=t.J;[4,7].forEach((i,r)=>{this.put(this.arm,r*2,n[i],n[i+1]),this.put(this.arm,r*2+1,n[i+1],n[i+2]),this.fan(r*3,n[i+2],t,r?1:-1,.09,0)}),[10,14].forEach((i,r)=>{for(let o=0;o<3;o++)this.put(this.leg,r*3+o,n[i+o],n[i+o+1]);this.fan(6+r*3,n[i+3],t,r?1:-1,.12,t.leap)}),this.red(e)}fan(t,e,n,i,r,o){for(let a=0;a<3;a++){let l=(a-1)*.5+i*.35,c=Math.cos(l)*r*n.s*(1-2*o),h=Math.sin(l)*r*n.s;this.put(this.toe,t+a,e,[e[0]+n.f[0]*c+n.r[0]*h,e[1]+n.f[1]*c+n.r[1]*h,e[2]+n.f[2]*c+n.r[2]*h])}}};function ey(s,t){let e=new ne,n=5,i=t.length*7*n*n;return e.setAttribute("position",new se(new Float32Array(i*9*2),3)),e.setAttribute("color",new se(new Float32Array(i*9*2),3)),e.setAttribute("normal",new se(new Float32Array(i*9*2),3)),new ot(e,s)}var Ic=class extends xs{constructor(t){super(1),this.kind=t;let e=this.pt=t==="ptero",n=window.BEASTS.WING[t],i=(c,h,f)=>{let p=.028+.03*Math.abs(Ji(c*2,h*2,f*2));return e?f<-.25?[p*5,p*3.6,p*2.2]:[p*2.1+.02,p*1.45,p*.95]:[p*1.7,p*1.1,p*.8]},r=this.mat({roughness:e?.6:.85,clearcoat:e?.2:0}),o=cn(n.body*(e?.42:.62),n.body*1.15,n.body*(e?.44:.6),0,0,i,e?.05:.07,4);if(this.body.add(new ot(o,r)),e||this.body.add(na(o,900,.015,4861986)),this.head=new Et,this.root.add(this.head),this.jaw=new Et,e){let c=(x,g,_,b,y)=>{let T=[];for(let v=0;v<=7;v++){let w=v/7;T.push([0,.04+w*g,(y?.02:-.02)+(y?-.03:.02)*w*w,Math.max(.002,_*(1-w)**.8)])}let M=Cn(T,10,[.32,.17,.05]);return M.scale(.62,1,b),Ve(M,(v,w,C)=>{let S=w/g;return[.34-.2*S,.16-.09*S,.045+.02*Ji(v*9,w*9,C*9)]})},h=cn(.075,.13,.085,0,.01,i,.04,3),f=Cn([[0,.05,.05,.03],[0,-.06,.1,.045],[0,-.2,.19,.036],[0,-.33,.28,.018],[0,-.38,.31,5e-4]],9);f.scale(.35,1,1),Ve(f,(x,g,_)=>[.42+.12*Ji(x,g*3,_),.075,.03]),this.head.add(new ot(je([h,f,c(1,n.beak,.062,.8,1)]),r)),this.jaw.add(new ot(c(1,n.beak*.92,.05,.55,0),r));let p=[],u=[],d=n.beak;for(let x=0;x<15;x++)for(let g of[-1,1]){let _=.1+x/15*.82,b=.062*(1-_)**.8*.55;p.push(ze([b*g,.04+_*d,.005-.02*_*_],[.25*g,.1,-1],.032*(1.1-.5*_),.006,[.4,.22,.12],[.8,.74,.55],[0,-.3,0],5)),x%2&&u.push(ze([b*g,.04+_*d*.92,-.005+.015*_*_],[.25*g,.1,1],.026*(1.1-.5*_),.005,[.4,.22,.12],[.8,.74,.55],[0,-.3,0],5))}this.head.add(new ot(je(p),r)),this.jaw.add(new ot(je(u),r));{let x=[];for(let g=0;g<9;g++)x.push(ze([0,n.body*(.95-g*.24),n.body*.4*Math.sqrt(Math.max(.1,1-(.83-g*.21)**2))],[0,-.8,1],.1-Math.abs(g-3)*.008,.017,[.06,.03,.02],[.5,.2,.09],[0,-.3,0],6,.1));this.body.add(new ot(je(x),r))}let m=new ot(Cn([[0,.05,0,.014],[0,.2,.012,.016],[0,.34,.01,5e-4]],7,[.45,.05,.05]),r);this.jaw.add(m);for(let x of[-1,1]){let g=Pu(.024,16726536,0);g.position.set(.064*x,.05,.045),g.rotation.z=-1.1*x,this.head.add(g)}this.neck=this.bone(1,.1,.07,.066,[.07,.045,.03])}else{let c=cn(.052,.058,.05,0,0,i,.06,3),h=cn(.026,.028,.022,.055,-.012,()=>[.09,.05,.04],.08,2),f=m=>{let x=new yr(.032,.105,9,3,!0);return x.scale(1,1,.4),x.rotateX(Math.PI/2),x.rotateY(.28*m),x.translate(.036*m,-.012,.08),Ve(x,(g,_)=>_>-.012?[.2,.08,.07]:[.045,.03,.022])},p=m=>ze([.013*m,.072,-.02],[.1*m,.15,-1],.044,.0058,[.45,.25,.15],[.85,.8,.62],[0,-.25,0],6),u=this.mat({roughness:.8,clearcoat:0,side:Le});this.head.add(new ot(je([c,h,f(-1),f(1),p(-1),p(1),...Os(9,1.1,.045,-.02,.024,.032,.014,.0026,-1),...[-1,1].map(m=>ze([.03*m,-.01,.045],[.6*m,-.5,1],.045,.007,[.05,.03,.02],[.3,.12,.06],[0,-.3,.2],6))]),u),na(c,360,.011,4861986)),this.jaw.add(new ot(je([cn(.022,.034,.01,.045,0,()=>[.3,.04,.04],.03,2),...Os(9,1.1,.045,.003,.02,.031,.016,.0026,1)]),u)),this.jaw.position.z=-.026;let d=new Fe({color:16720912,toneMapped:!1});for(let m of[-1,1]){let x=new ot(new Ie(.0095,9,7),d);x.position.set(.026*m,.045,.014),this.head.add(x)}}this.head.add(this.jaw);let a=e?[.075,.045,.028]:[.05,.028,.022],l=e?1:.42;this.up=this.bone(4,.05*l,.042*l,.03*l,a),this.fin=this.bone(6,.022*l,.016*l,.006*l,a),this.foot=this.bone(2,.03*l,.024*l,.012*l,a),this.mem=ey(this.mat({roughness:.55,side:Le,clearcoat:.15,transparent:!1}),window.BEASTS.MEM[t](3)),this.root.add(this.mem),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.s,r=this.pt;this.head.position.set(...n[1]),this.head.scale.setScalar(i);let o=this.body.quaternion.clone();r&&o.multiply(new Ue().setFromEuler(new Xn(-.14,0,-t.look))),this.head.quaternion.copy(o),this.jaw.rotation.x=-.55*t.mouth,r&&this.put(this.neck,0,t.w(0,.2,.05),n[1]),[3,9].forEach((a,l)=>{this.put(this.up,l*2,n[a],n[a+1]),this.put(this.up,l*2+1,n[a+1],n[a+2]);for(let c=0;c<3;c++)this.put(this.fin,l*3+c,n[a+2],n[a+3+c],r&&c?i*.02:i);this.put(this.foot,l,t.w((l?1:-1)*.02,-.1,-.02),n[15+l])}),this.sheet(t),this.red(e)}sheet(t){let e=t.J,n=this.mem.geometry,i=n.attributes.position,r=n.attributes.color,o=n.attributes.normal,a=5,l=a+1,c=this.wm||(this.wm={G:new Float64Array(l*l*3),Z:[0,l,l+1,0,l+1,1]}),h=c.G,f=i.array,p=o.array,u=r.array,d=-(this.pt?.07:.025)*t.s,m=t.u[0]*d,x=t.u[1]*d,g=t.u[2]*d,_=0;for(let b=0;b<10;b++){let y=b<5?3:9,T=b%5,M=T===0||T===2?e[y+1]:e[y+2],v=T===0?e[y]:T===1?e[y+1]:T===2?e[2]:T===3?e[y+5]:e[y+4],w=T===0?e[2]:T===1||T===2?e[y+5]:T===3?e[y+4]:e[y+3],C=M[0],S=M[1],R=M[2],D=v[0]-C,L=v[1]-S,U=v[2]-R,z=w[0]-C,k=w[1]-S,B=w[2]-R,$=L*B-U*k,X=U*z-D*B,tt=D*k-L*z,ft=1/(Math.sqrt($*$+X*X+tt*tt)||1);$*=ft,X*=ft,tt*=ft;for(let mt=0,Gt=0;mt<=a;mt++)for(let J=0;J<=a;J++,Gt+=3){let pt=mt/a,K=J/a,lt=4*K*(1-K)*pt,ct=1-lt*.13;h[Gt]=C+((D+(z-D)*K)*pt+m*lt)*ct,h[Gt+1]=S+((L+(k-L)*K)*pt+x*lt)*ct,h[Gt+2]=R+((U+(B-U)*K)*pt+g*lt)*ct}for(let mt=0;mt<a;mt++)for(let Gt=0;Gt<a;Gt++)for(let J=0;J<6;J++){let pt=mt*l+Gt+c.Z[J],K=pt*3;if(f[_]=h[K],f[_+1]=h[K+1],f[_+2]=h[K+2],p[_]=$,p[_+1]=X,p[_+2]=tt,!c.ok){let lt=Math.floor(pt/l)/a,ct=pt%l/a,Dt=.75+.35*Math.sin(ct*19+lt*5)*Math.sin(lt*11);this.pt?(u[_]=(.17+.09*lt)*Dt,u[_+1]=(.075+.02*lt)*Dt,u[_+2]=.04*Dt):(u[_]=(.075+.05*lt)*Dt,u[_+1]=.026*Dt,u[_+2]=.024*Dt)}_+=3}}n.setDrawRange(0,_/3),i.needsUpdate=o.needsUpdate=!0,c.ok||(c.ok=!0,r.needsUpdate=!0)}},sp=()=>new On({vertexColors:!0,roughness:.46,metalness:.85,clearcoat:.12,side:Le}),zs=(s,t,e)=>{let n=.1+.07*Math.abs(Ji(s*2.1,t*2.3,e*1.9)),i=Math.max(0,Ji(s*3+1,t*2,e*4))*.3;return[n+i*.75,n+i*.22,n*1.04]};function Bs(s,t,e,n=.02,i=0,r=0){let o=new $e(s*(1-i),s,t,18,5,!0,Math.PI-e/2,e),a=o.attributes.position;o.rotateX(Math.PI/2);for(let f=0;f<a.count;f++){let p=a.getZ(f)/t*2,u=1+r*(1-p*p);a.setX(f,a.getX(f)*u),a.setY(f,a.getY(f)*u)}o.computeVertexNormals();let l=o.clone(),c=l.attributes.position,h=o.attributes.normal;for(let f=0;f<c.count;f++)c.setXYZ(f,c.getX(f)+h.getX(f)*n,c.getY(f)+h.getY(f)*n,c.getZ(f));return[Ve(o,zs),Ve(l,zs)]}var Iu=(s,t=.011)=>s.map(([e,n,i])=>Ve(gi(new Ie(t,7,5),e,n,i),[.42,.4,.37])),Pc=class extends zr{constructor(t){super("zombie",t);let e=this.st=sp(),n=(d,m)=>{let x=new ot(je(m),e);return x.frustumCulled=!1,this.b[d].add(x),x},i=d=>d,r=window.FOES.KIND.zombie,o=i(Bs(.215,.36,2.9,.02,.06,.12)).map(d=>(d.scale(1.02,.86,1),d.translate(0,0,.07),d)),a=[];for(let d=-4;d<=4;d++)for(let m of[-.08,.22])a.push([Math.sin(d*.3)*.235,Math.cos(d*.3)*.205,m]);n(2,[...o,...Iu(a),Ve(gi(new dn(.1,.03,.2),0,.225,.08),zs)]),n(1,i(Bs(.185,.17,2.7,.016,-.05)).map(d=>(d.scale(1,.86,1),d))),n(0,[...i(Bs(.2,.16,2.5,.016,.1)).map(d=>(d.scale(1,.85,1),d.translate(0,0,-.02),d))]);let l=(d,m,x)=>i(Bs(.145,m,x,.014,.04,.05)).map(g=>(g.translate(0,.005,d),g)),c=new Ie(.16,20,8,0,Math.PI*2,0,1.15);c.rotateX(Math.PI/2),c.translate(0,.005,.105),n(4,[...l(.155,.08,3.5),...l(.02,.115,3.4),Ve(c,zs),...Iu([-1,-.6,.6,1].map(d=>[Math.sin(d)*.17,Math.cos(d)*.17,.15])),Ve(gi(new dn(.018,.02,.12),0,.168,.09),zs)]);let h=(d,m,x)=>{let g=new P(...r.off[m]),_=g.length();g.normalize();let b=new Ue().setFromUnitVectors(new P(0,0,-1),g);x.forEach(y=>{y.translate(0,0,-_*.5),y.applyQuaternion(b)}),n(d,x)};for(let[d,m]of[[6,7],[9,10]]){let x=new Ie(.15,16,8,0,Math.PI*2,0,1.45);x.rotateX(Math.PI/2),x.scale(1,1,.9);let g=new ot(je([Ve(x,zs),...Iu([0,1,2,3,4,5].map(_=>[Math.cos(_)*.14,Math.sin(_)*.14,.03]))]),e);g.position.set(d===6?-.03:.03,0,-.01),g.rotation.y=d===6?-.7:.7,this.b[d].add(g)}for(let[d,m]of[[7,8],[10,11]])h(d,m,Bs(.078,.2,4.6,.012,-.1));for(let[d,m]of[[12,13],[15,16]])h(d,m,Bs(.118,.27,3.2,.014,-.12));for(let[d,m]of[[13,14],[16,17]])h(d,m,Bs(.092,.28,3.4,.014,-.08));let f=new Et;this.glow=new On({color:9047816,emissive:16722440,emissiveIntensity:1.4,roughness:.15,clearcoat:1});let p=new ot(new vr(.085,.2,6,16).rotateX(Math.PI/2),this.glow);p.position.set(0,-.23,.06);let u=d=>Ve(gi(new $e(.093,.093,.035,18).rotateX(Math.PI/2),0,-.23,d),zs);f.add(p,new ot(je([u(-.08),u(.2),u(.06),Cn([[.06,-.22,.2,.014],[.15,-.2,.26,.014],[.16,-.05,.24,.014]],8,[.05,.05,.055]),Cn([[-.06,-.22,.2,.014],[-.15,-.2,.26,.014],[-.16,-.05,.24,.014]],8,[.05,.05,.055])]),e)),f.traverse(d=>{d.frustumCulled=!1}),this.b[2].add(f)}look(t,e){this.glow.emissiveIntensity=(e?2.2:1)+(e?1.4:.35)*Math.sin(t*(e?14:4))}};function rp(){let s=new Et,t=sp(),e=g=>(_,b,y)=>{let T=.9+.25*Ji(_*3,b*3,y*3);return g.map(M=>M*T)},n=e([.42,.045,.02]),i=e([.025,.026,.03]),r=e([.2,.2,.21]),o=(g,_,b,y,T,M,v)=>Ve(gi(new dn(g,_,b,2,2,2),y,T,M),v),a=(g,_,b=.016)=>{let y=jn(g),T=jn(_).sub(y),M=T.length(),v=new $e(b,b,M,9);return v.rotateX(Math.PI/2),v.translate(0,0,M/2),v.applyQuaternion(new Ue().setFromUnitVectors(ip,T.normalize())),v.translate(...g),Ve(v,i)},l=.34,c=.22,h=.56,f=[];for(let g of[-c,c])f.push(a([-l,g,.03],[l,g,.03]),a([-l,g,h],[l,g,h]),a([-l,g,.03],[-l,g,h]),a([l,g,.03],[l,g,h]));for(let g of[-l,l])for(let _ of[.03,h])f.push(a([g,-c,_],[g,c,_]));for(let g of[-l,l])for(let _ of[-c,c])f.push(Ve(gi(new Ie(.02,8,6),g,_,h),i),Ve(gi(new $e(.03,.036,.035,10).rotateX(Math.PI/2),g,_,.017),i));let p=new vr(.1,.36,5,14);p.rotateZ(Math.PI/2),p.scale(1,1.55,.72),f.push(Ve(gi(p,0,0,.485),n),Ve(gi(new $e(.034,.034,.03,14).rotateX(Math.PI/2),.05,0,.565),i)),f.push(o(.3,.3,.26,.13,0,.2,r));for(let g=0;g<9;g++)f.push(o(.31,.32,.007,.13,0,.1+g*.026,i));let u=new $e(.135,.135,.26,22);u.rotateZ(Math.PI/2),f.push(Ve(gi(u,-.17,0,.21),n));for(let g=0;g<6;g++){let _=new Fn(.137,.006,6,22);_.rotateY(Math.PI/2),_.translate(-.28+g*.044,0,.21),f.push(Ve(_,i))}f.push(o(.22,.02,.16,-.16,.225,.36,i));let d=new $e(.045,.045,.26,14);d.rotateZ(Math.PI/2),f.push(Ve(gi(d,.12,-.17,.36),r));let m=new ot(je(f),t);s.add(m),s.lamp=new ot(new Ie(.026,12,9),new Fe({color:4259680,toneMapped:!1})),s.lamp.position.set(-.22,.245,.39);let x=new ot(new Jn(.038,20).rotateX(-Math.PI/2).rotateY(Math.PI),new Fe({color:15262412}));return x.position.set(-.13,.237,.37),s.add(s.lamp,x),s.body=m,s.mats=[t],s.traverse(g=>{g.frustumCulled=!1}),s}function Lu(s){let t=new Et,e=document.createElement("canvas");e.width=256,e.height=192;let n=e.getContext("2d"),i=s==="med";n.fillStyle=i?"#e9e6df":"#4a5232",n.fillRect(0,0,256,192);for(let d=0;d<700;d++)n.fillStyle=`rgba(${i?"90,80,70":"15,18,8"},${Math.random()*.16})`,n.fillRect(Math.random()*256,Math.random()*192,1+Math.random()*9,1+Math.random()*2);if(i)n.fillStyle="#c4161c",n.fillRect(108,40,40,112),n.fillRect(72,76,112,40);else{n.fillStyle="#e3c44a",n.font="800 46px sans-serif",n.textAlign="center",n.fillText("\u041F\u0410\u0422\u0420\u041E\u041D\u042B",128,92,220);for(let d=0;d<5;d++){let m=68+d*30;n.fillStyle="#c99a35",n.fillRect(m-6,122,12,34),n.fillStyle="#b06a3a",n.beginPath(),n.moveTo(m-6,122),n.quadraticCurveTo(m,98,m+6,122),n.fill()}}n.strokeStyle="#0005",n.lineWidth=10,n.strokeRect(0,0,256,192);let r=new In(e);r.colorSpace=Be;let o=new On({map:r,roughness:i?.42:.6,metalness:i?0:.35,clearcoat:i?.4:0}),a=new dn(.3,i?.13:.17,.215);a.computeBoundingBox();let l=a.attributes.uv,c=a.attributes.normal,h=a.attributes.position;for(let d=0;d<l.count;d++)Math.abs(c.getY(d))>.5?l.setXY(d,h.getX(d)/.3*Math.sign(-c.getY(d))+.5,h.getZ(d)/.215+.5):l.setXY(d,.12,.12+l.getY(d)*.1);let f=new ve({color:3356475,metalness:.8,roughness:.4}),p=new ot(new Fn(.05,.009,8,16,Math.PI).rotateX(Math.PI/2),f);p.position.z=.107;let u=[-.09,.09].map(d=>{let m=new ot(new dn(.03,i?.14:.18,.04),f);return m.position.set(d,0,.06),m});return t.add(new ot(a,o),p,...u),t.traverse(d=>{d.frustumCulled=!1}),t}var Lc=class extends xs{constructor(){super(1);let t=this.NA=Ri.k>2?30:Ri.k>1.2?24:18,e=this.NL=Ri.k>2?130:Ri.k>1.2?84:48,n=(t+1)*(e+1),i=new ne,r=[],o=new Float32Array(n*3);for(let h=0;h<e;h++)for(let f=0;f<t;f++){let p=h*(t+1)+f,u=p+t+1;r.push(p,p+1,u+1,p,u+1,u)}for(let h=0;h<=e;h++)for(let f=0;f<=t;f++){let p=f/t*6.2832,u=Math.max(0,Math.sin(p)),d=.28+.72*Math.abs(Math.sin(h/e*43.2))**.7,m=.45+.95*Qn(Math.cos(p)*2.2,Math.sin(p)*2.2,h/e*22,4);o.set([(.2+.2*u)*d*m,(.055+.1*u)*d*m,(.045+.06*u)*d*m],(h*(t+1)+f)*3)}i.setAttribute("position",new se(new Float32Array(n*3),3)),i.setAttribute("normal",new se(new Float32Array(n*3),3)),i.setAttribute("color",new se(o,3)),i.setIndex(r),this.tube=new ot(i,this.mat({roughness:.32,clearcoat:.8,clearcoatRoughness:.25,side:Le})),this.root.add(this.tube);let a=this.mat({roughness:.4,clearcoat:.6,side:Le}),l=new ot(Ve(new Ie(.115,20,12).scale(1,.55,1),()=>[.05,.002,.004]),a);l.position.y=-.02,this.body.add(l);let c=(h,f,p,u,d)=>Array.from({length:p},(m,x)=>{let g=x/p*6.2832,_=new yr(d,u,6);_.rotateX(.5),_.rotateY(0),_.translate(0,u*.3,0),_.rotateZ(0);let b=new kt().makeRotationY(g);return _.translate(0,f,h),_.applyMatrix4(b),Ve(_,()=>[.72,.62,.42])});this.body.add(new ot(je([...c(.112,.03,20,.12,.014),...c(.078,0,13,.07,.011),...c(.048,-.01,8,.05,.009)]),a)),this.petal=Array.from({length:5},(h,f)=>{let p=new Et,u=new Et;p.rotation.y=f/5*6.2832,u.position.z=.125;let d=cn(.082,.1,.03,.07,0,(x,g,_)=>_<0?[.34,.05,.05]:[.24,.075,.055],.05,2),m=[-.045,-.015,.015,.045].map(x=>ze([x,.125-Math.abs(x)*.5,-.02],[x*4,.55,-1],.075,.0095,[.45,.22,.14],[.82,.74,.52],[0,-.35,0],6));for(let x=0;x<4;x++)for(let g of[-1,1])m.push(ze([g*.055,.03+x*.024,-.018],[g*.2,.1,-1],.04,.006,[.45,.22,.14],[.82,.74,.52],[0,-.2,0],5));for(let x=0;x<3;x++)m.push(ze([0,.02+x*.045,.026],[0,-.25,1],.05,.011,[.12,.03,.02],[.4,.2,.12],[0,-.4,0],6));return u.add(new ot(je([d,...m]),a)),p.add(u),this.body.add(p),u}),this.end()}set(t,e){this.basis(t);let n=t.J,i=this.tube.geometry,r=i.attributes.position,o=i.attributes.normal,a=this.NA,l=this.NL,c=new ss(n.map(jn)),h=t.WR,f=new P(...t.r),p=new P,u=new P,d=new P,m=new P,x=null;for(let g=0;g<=l;g++){let _=g/l;c.getPoint(_,p),c.getTangent(_,u),d.copy(x||f).addScaledVector(u,-u.dot(x||f)).normalize(),x=d.clone(),m.copy(u).cross(d);let b=_*8,y=Math.min(7,b|0),T=(h[y]+(h[y+1]-h[y])*(b-y))*t.s*(.94+.17*Math.abs(Math.sin(_*43.2))**.6+.04*Math.sin(t.t*5-_*24));for(let M=0;M<=a;M++){let v=M/a*6.2832,w=Math.cos(v),C=Math.sin(v),S=g*(a+1)+M,R=d.x*w+m.x*C,D=d.y*w+m.y*C,L=d.z*w+m.z*C,U=T*(1+.07*Math.sin(v*7+g*1.3)*Math.sin(g*.77));r.setXYZ(S,p.x+R*U,p.y+D*U,p.z+L*U),o.setXYZ(S,R,D,L)}}if(r.needsUpdate=o.needsUpdate=!0,Ri.k>1.2){i.computeVertexNormals();for(let g=0;g<=l;g++){let _=g*(a+1);o.setXYZ(_+a,o.getX(_),o.getY(_),o.getZ(_))}}for(let g of this.petal)g.rotation.x=-.6+1.6*Math.max(.05,t.mouth);this.red(e)}},Dc=class extends xs{constructor(){super(1);let t=(a,l,c)=>{let h=.6+.5*Math.abs(Ji(a,l,c)),f=Math.abs(l)>.75?.45:1;return c>-.1?[.1*h*f,.026*h*f,.012*h*f]:[.3*h,.14*h,.045*h]},e=je([cn(.082,.078,.036,0,0,t,.05,3),...[-1,1].flatMap(a=>[ze([.066*a,-.02,.016],[a,-.55,.45],.055,.011,[.06,.016,.008],[.6,.24,.05],[0,-.25,0],6),ze([.022*a,-.045,.03],[.15*a,-.8,.7],.035,.008,[.06,.016,.008],[.6,.24,.05],[0,-.2,0],5)])]),n=this.mat({roughness:.28,clearcoat:1,clearcoatRoughness:.15});this.seg=new Nn(e,n,13),this.root.add(this.seg),this.l1=this.bone(22,.016,.013,.01,[.42,.17,.03],{roughness:.3,clearcoat:.9}),this.l2=this.bone(22,.01,.008,.003,[.55,.26,.05],{roughness:.3,clearcoat:.9});let i=a=>je([Cn([[.03*a,.04,-.012,.024],[.095*a,.1,-.02,.021],[.088*a,.18,-.028,.013],[.02*a,.235,-.03,.001]],10,[.05,.012,.006]),...[0,1,2].map(l=>ze([(.082-l*.012)*a,.11+l*.032,-.022],[-a,.25,0],.034-l*.006,.006,[.08,.02,.01],[.55,.3,.1],[0,0,0],5))]),r=a=>Cn([[.03*a,.05,.02,.007],[.1*a,.16,.07,.005],[.2*a,.24,.05,.004],[.27*a,.34,-.01,.001]],6,[.4,.16,.03]);this.body.add(new ot(je([cn(.078,.075,.042,.01,0,t,.05,3),i(-1),i(1),r(-1),r(1)]),n));let o=new Fe({color:16752656,toneMapped:!1});for(let a of[-1,1])for(let l of[0,1]){let c=new ot(new Ie(.01-l*.003,8,6),o);c.position.set((.045+l*.014)*a,.055-l*.012,.024),this.body.add(c)}this.end()}set(t,e){this.basis(t),this.s=t.s;let n=t.J;for(let i=0;i<13;i++){let r=jn(n[Math.max(0,i-1)]),o=jn(n[Math.min(12,i+1)]),a=r.sub(o).normalize(),l=new P(0,0,t.up*(t.dead?-1:1)),c=a.clone().cross(l).normalize();l.copy(c).cross(a);let h=t.s*(i?1-i*.022:.001);kr.makeBasis(c,a,l),kr.scale(new P(h,h,h)),kr.setPosition(...n[i]),this.seg.setMatrixAt(i,kr)}this.seg.instanceMatrix.needsUpdate=!0,t.legs.forEach((i,r)=>{this.put(this.l1,r,i[0],i[1]),this.put(this.l2,r,i[1],i[2])}),this.red(e)}},Nc=class extends xs{constructor(){super(1);let t=this.NA=28,e=this.NL=22,n=(t+1)*(e+1),i=new ne,r=[];for(let m=0;m<e;m++)for(let x=0;x<t;x++){let g=m*(t+1)+x,_=g+t+1;m>e*.62&&(x*7+m*3)%11<(m-e*.62)*.9||r.push(g,g+1,_+1,g,_+1,_)}i.setAttribute("position",new se(new Float32Array(n*3),3)),i.setAttribute("color",new se(new Float32Array(n*4),4)),i.setIndex(r),i.computeVertexNormals(),this.cloth=new ot(i,this.mat({roughness:.95,clearcoat:0,side:Le,transparent:!0,depthWrite:!0})),this.root.add(this.cloth);let o=this.mat({roughness:.75,clearcoat:.1,transparent:!0}),a=(m,x,g)=>{let _=Math.min(Math.hypot((Math.abs(m)-.38)/.26,(g-.12)/.24),2),b=Math.hypot(m/.27,(g+.5)/.4),y=x>.2&&g<.1&&g>-.75?Ru(.09,.03,Math.abs(Math.abs(m)-.38-.05*Math.sin(g*14))):0,T=(.2+.3*Qn(m*3,x*3,g*3,4))*(1-.85*y);return x>.2&&(_<1||b<1)?[.004,.003,.004]:[T*.95,T,T*.93]},l=cn(.082,.098,.13,0,0,a,.03,5),c=l.attributes.position;for(let m=0;m<c.count;m++){let x=c.getX(m)/.082,g=c.getY(m),_=c.getZ(m)/.13;if(g>.02){let b=Math.hypot((Math.abs(x)-.38)/.28,(_-.12)/.26),y=Math.hypot(x/.3,(_+.5)/.43),T=Math.exp(-(((Math.abs(x)-.62)/.2)**2)-((_+.38)/.2)**2);c.setY(m,g-.05*Math.max(0,1-b)-.075*Math.max(0,1-y)-.022*T)}}l.computeVertexNormals(),this.face=new Et,this.face.add(new ot(l,o),new ot(je([...Os(9,.42,.005,-.022,.05,.072,.024,.0042,-1,.05),...Os(8,.38,0,-.112,.048,.064,.022,.004,1,.05)]),o));let h=new Fe({color:12577023,toneMapped:!1,transparent:!0});this.em=h;for(let m of[-1,1]){let x=new ot(new Ie(.0085,8,6),h);x.position.set(.031*m,.062,.016),this.face.add(x)}let f=[],p=Math.random;for(let m=0;m<(Ri.k>1.2?1500:500);m++){let x=p()*6.2832,g=Math.abs(Math.sin(x))*.3+.7;if(Math.sin(x)>.15)continue;let _=Math.cos(x)*.084*g,b=Math.sin(x)*.09-.005,y=.015+p()*.085,T=.4+p()*.6;for(let M=0;M<5;M++){let v=_*(1+.12*p())+(p()-.5)*.02,w=b*1.05-.008+(p()-.5)*.02,C=y-T/5;f.push(_,b,y,v,w,C),_=v,b=w,y=C}}let u=new ne;u.setAttribute("position",new Ot(f,3)),this.face.add(new is(u,new zi({color:723468,transparent:!0,opacity:.9}))),this.root.add(this.face);let d=[.24,.26,.25];this.arm=this.bone(4,.034,.026,.018,d,{roughness:.8,transparent:!0}),this.fin=this.bone(10,.009,.007,.002,d,{roughness:.8,transparent:!0}),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.w,r=t.s,o=this.NA,a=this.NL,l=this.cloth.geometry,c=l.attributes.position,h=l.attributes.color,f=t.t;this.face.position.set(...n[0]),this.face.scale.set(r,r,r*(1+.25*t.wail)),this.face.quaternion.copy(this.body.quaternion);for(let p=0;p<=a;p++){let u=p/a,d=1.5-1.32*u,m=.07+.13*Math.min(1,u*5)+.13*u*u,x=-.24*u*u;for(let g=0;g<=o;g++){let _=g/o*6.2832,b=1+(.1+.24*u)*Math.sin(_*7+1.3*Math.sin(u*4+f))+.1*u*Math.sin(_*3-f*2.4+u*6),y=i(Math.cos(_)*m*1.15*b+.06*u*Math.sin(f*1.5),Math.sin(_)*m*.8*b+x-.05*u*Math.sin(f*2.1+u*3),d+.02*Math.sin(_*5+f)),T=p*(o+1)+g,M=.2+.13*Math.sin(_*7+1.3*Math.sin(u*4+f))-.08*u;c.setXYZ(T,...y);let v=Ru(.42,.6,Qn(Math.cos(_)*2+3,Math.sin(_)*2,u*5,3))*Ru(.1,.9,u)*.85;h.setXYZW(T,M*(.92-.25*v),M*(1-.93*v),M*(.97-.9*v),(u>.6?1-(u-.6)*2.1:1)*.92*t.fade)}}c.needsUpdate=h.needsUpdate=!0,l.computeVertexNormals(),[4,7].forEach((p,u)=>{this.put(this.arm,u*2,n[p],n[p+1]),this.put(this.arm,u*2+1,n[p+1],n[p+2]);let d=jn(n[p+2]).sub(jn(n[p+1])).normalize();for(let m=0;m<5;m++){let x=(m-2)*.034,g=[0,1,2].map(_=>n[p+2][_]+d.getComponent(_)*.21*r+t.r[_]*x*r*1.5-t.u[_]*.03*r);this.put(this.fin,u*5+m,n[p+2],g)}});for(let p of this.mats)p.opacity=t.fade;this.em.opacity=t.fade,this.red(e)}},Uc=class extends xs{constructor(){super(1);let t=X0(1.08,1),e=this.mat({roughness:.6,clearcoat:.1}),n=(h,f)=>Array.from({length:11},(p,u)=>{let d=(u-5)*.165,m=new dn(.0125,.012,.027-Math.abs(u-5)*.0012,1,1,2),x=m.attributes.position;for(let g=0;g<x.count;g++)x.getZ(g)*(f<0?-1:1)<-.01&&x.setX(g,x.getX(g)*.62);return m.rotateZ(-d),m.translate(Math.sin(d)*.066,Math.cos(d)*.088+.022,h),Ve(m,(g,_,b)=>{let y=.34+.25*Qn(g*90,_*90,b*90,2);return[y*1.1,y*.86,y*.45]})});this.body.add(new ot(je([t,...n(-.098,1).map(h=>h.translate(0,.01,0)),...[-1,1].flatMap(h=>[ze([.07*h,.01,.1],[.8*h,-.2,.7],.2,.024,[.05,.03,.022],[.38,.12,.04],[-.35*h,.25,.55],10,.16),ze([.03*h,.075,.125],[.25*h,.35,1],.05,.011,[.05,.03,.022],[.38,.12,.04],[0,-.3,.2],7)])]),e)),this.jaw=new Et,this.jaw.position.set(0,-.02,-.075);let i=Cn([[-.075,-.02,.03,.014],[-.075,.02,-.02,.016],[-.045,.085,-.045,.018],[0,.108,-.05,.019],[.045,.085,-.045,.018],[.075,.02,-.02,.016],[.075,-.02,.03,.014]],9,[.36,.27,.16]);this.jaw.add(new ot(je([i,...n(-.012,-1).map(h=>h.translate(0,.006,-.012))]),e)),this.body.add(this.jaw);let r=new Fe({color:16752672,toneMapped:!1});for(let h of[-1,1]){let f=new ot(new Ie(.0135,10,8),r);f.position.set(.043*h,.078,.02),this.body.add(f)}let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,36,0,32,32,32);l.addColorStop(0,"rgba(255,220,130,.9)"),l.addColorStop(.35,"rgba(255,130,30,.55)"),l.addColorStop(1,"rgba(180,20,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);let c=new In(o);this.fl=Array.from({length:16},()=>{let h=new fo(new gr({map:c,blending:Hi,depthWrite:!1,toneMapped:!1,transparent:!0}));return this.root.add(h),h}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.7*t.mouth,this.fl.forEach((n,i)=>{let r=(t.t*1.6+i/16)%1,o=i*2.4+t.t*2,a=.09*(1-r*.6)*t.s;n.visible=!t.dead,n.position.set(t.c[0]+Math.cos(o)*a-t.f[0]*(.06+r*.16)*t.s,t.c[1]+Math.sin(o)*a-t.f[1]*(.06+r*.16)*t.s,t.c[2]+(.02+r*.42)*t.s);let l=(.24-.17*r)*t.s;n.scale.set(l,l*1.5,1),n.material.opacity=(1-r)*.85}),this.red(e)}};var ks=Math.PI,Fc=(s,t,e)=>new P(s,t,e),sa={wear:0};function op(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=new Lt(s),a=27.5,l=(m,x)=>Q([[0,-m/2],[a,-m/2],[a,m/2],[0,m/2]],.22,.06,x?[0,1,2,3,4].map(g=>fs(1.6+g*5.1,5.4+g*5.1,-.42,.42)):[],1.86,2);for(let m=0;m<8;m++)e.add("steel",re(l(1.6,m!==6&&m!==2),0,0,-13.5,0,0,m*ks/4),{wear:1.2});e.add("steel",Q([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],1.75)),e.add("steel",Q([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],-1.75)),e.add("steel",st(-1.86,1.86,1.72,1.96,-44.2,-41,.05)),e.add("steel",re(st(-1.86,1.86,-.12,.12,-2.4,2.4,.05),0,0,0,.98).translate(0,0,-42.9)),e.add("steel",st(-1.86,1.86,-1.96,-1.74,-41.8,-41,.05)),e.add("steel",Y([[-43.4,.72],[-43.2,.8],[-14,.95]],26),sa),e.add("dark",Y([[-43.44,.4],[-43.42,.4]],18));let c=(m,x)=>{let g=[[-m,-1.7],[m,-1.7]];for(let _=0;_<=12;_++){let b=_/12*ks;g.push([Math.cos(b)*m,x+Math.sin(b)*m])}return g};e.add("steel",jt([[-13.8,c(1.9,.1)],[9.4,c(1.9,.1)],[10.2,c(1.6,0)]]),{wear:1.3}),e.add("dark",st(-.85,.95,1.9,2.02,-9.4,-3.9,.02));for(let m of[-1,1])e.add("steel",st(m<0?-1.15:.95,m<0?-.95:1.15,1.8,2.08,-9.7,-3.6,.05));e.add("steel",ye(-13.4,-1.2,.42,-2.25,2.25)),e.add("steel",st(-1,1,1.2,2.35,8.6,10.4,.25));for(let m=0;m<3;m++)e.add("steel",st(-1.94,1.94,-1.2,-1.05,.5+m*2.6,1.6+m*2.6,.04));e.add("steel",st(-1,1,1.9,2.3,-1.6,1.4,.12)),e.add("steel",Q([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],-.52)),e.add("steel",Q([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],.52)),e.add("steel",st(-.8,.8,2.2,2.9,-.5,-.2,.05)),e.add("steel",st(-.7,.7,1.9,2.4,-39.6,-37.6,.1)),e.add("steel",Y([[-38.8,.13],[-38.4,.13]],10,0,3.1)),e.add("steel",st(-.13,.13,2.3,3.22,-38.8,-38.5,.03));{let m=Y([[-39.3,1],[-38,1]],26,0,3,!1),x=Y([[-39.3,.84],[-38,.84]],26,0,3,!1);x.index||x.scale(1,1,1),e.add("steel",m,sa),e.add("dark",x,sa)}r.add("wood",jt([[-10.6,Nt(-1.9,1.9,-4.6,-1.3,.55)],[-9.6,Nt(-2.2,2.2,-5,-1.2,.7)],[3,Nt(-2.2,2.2,-5,-1.2,.8)],[7,Nt(-2,2,-5.4,-1.3,1)]]),{crease:.9}),o.add("wood",Q(m=>{m.moveTo(-6,-1.2),m.quadraticCurveTo(-11,-1.5,-13.6,-3.1),m.lineTo(-37.5,-5.4),m.lineTo(-38.4,-17.2),m.quadraticCurveTo(-24,-11.2,-13.6,-8.9),m.quadraticCurveTo(-9.6,-8.2,-6,-5.3)},4,1.2,[],0,6),{crease:1}),o.add("steel",Q([[-37.4,-5.2],[-38.5,-5.2],[-39.4,-17.4],[-38.2,-17.4]],3.6,.15)),e.add("steel",Q(m=>{m.moveTo(6,-4.8),m.quadraticCurveTo(5.4,-7.9,1.6,-7.9),m.quadraticCurveTo(-3.4,-7.8,-5,-5.2),m.lineTo(-4.2,-4.9),m.quadraticCurveTo(-2.8,-7.3,1.5,-7.4),m.quadraticCurveTo(4.8,-7.4,5.3,-4.8)},1.3,.1)),e.add("steel",Q(m=>{m.moveTo(.4,-4.8),m.lineTo(1.3,-4.8),m.quadraticCurveTo(.7,-5.9,1.4,-6.9),m.lineTo(1,-7),m.quadraticCurveTo(0,-5.9,.4,-4.8)},.6,.1)),e.add("steel",Q([[9.8,-4.6],[4.4,-4.6],[4.4,-5.3],[9.8,-5.3]],4.2,.15)),n.add("bright",st(-.8,.9,1.6,1.95,-9.2,-4.2,.08),sa),n.add("steel",ye(-8.6,.1,.36,1.6,3.4)),n.add("steel",ye(-8.6,.1,.62,3.3,4.3),{crease:.8});let h=-9.6;i.add("steel",Y([[-9.9,6.9],[-9.6,7.35],[-4.9,7.35],[-4.6,6.9]],56,0,h),{crease:.4,wear:1.4}),i.add("steel",Y([[-10.35,5.6],[-10.2,5.9],[-9.7,5.9]],48,0,h)),i.add("steel",Y([[-10.9,1.1],[-10.7,1.4],[-10.2,1.4]],28,0,h)),i.add("bright",Y([[-11.1,.5],[-10.8,.6]],20,0,h));for(let m=0;m<6;m++)i.add("steel",re(st(-.35,.35,1.9,5.3,-10.42,-10.1,.1),0,0,0,0,0,m*ks/3).translate(0,h,0));i.add("steel",Y([[-4.7,4.4],[-4.35,4.4],[-4.2,4]],44,0,h)),i.add("steel",Q([[9,-3.4],[5.4,-3.4],[5.4,-1.2],[9,-1.2]],2.6,.15)),i.add("steel",re(st(-.5,.5,-.12,.12,-2.6,2.6,.05),0,h-7.4,-7.2));let f=new Et;f.add(i.done());let p=Gn(s,.49,2.5,.9);p.position.set(0,-.95,-7.2),f.add(p);let u=n.done(),d=o.done();return t.add(e.done(),r.done(),u,f,d),t.userData={slide:u,mag:f,stock:d,magDir:Fc(0,-1,0),travel:5.6,muzzle:-45,port:Fc(.2,2.2,-6.6),sight:3.22,brass:[.49,2.5]},t}function ap(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Y([[-60,.82],[-34,.95],[-33.6,1.25],[-20,1.4]],30),sa),e.add("steel",Y([[-68.4,1.45],[-68,1.55],[-62,1.15],[-60.6,1.1],[-60.2,1.3],[-59,1.3],[-58.8,.9]],30));for(let c=0;c<5;c++)e.add("dark",re(st(-.16,.16,1.18,1.48,-67.2,-62.8,.02),0,0,0,0,0,c*ks*.4));e.add("dark",Y([[-68.45,1],[-68.42,1]],22)),e.add("steel",Y([[-50,.95],[-49.6,1.1],[-21,1.1]],26,0,-2.6)),e.add("steel",Q([[51,1.1],[47.6,1.1],[47.2,-3.8],[51,-3.8]],2,.25)),e.add("steel",Y([[-52.4,.55],[-50.6,.75],[-50.2,.75]],20,0,-2.6));for(let c=0;c<7;c++)e.add("dark",st(-1.13,1.13,-2.75,-2.45,-44+c*3.2,-42.4+c*3.2,.05));for(let c of[-1,1])e.add("steel",re(Y([[0,.5],[2,.62],[17,.45],[17.4,.62],[21.5,.55]],14),c*1.75,-3.6,-45.8,.03,-c*.012)),e.add("steel",re(st(-.8,.8,-.18,.18,21,23.4,.08),c*1.6,-4.3,-45.8,.03));e.add("steel",st(-2.2,2.2,-4.2,-2.6,-46.6,-44.8,.25)),e.add("steel",st(-.75,.75,.6,2.4,-57.6,-55.6,.15)),e.add("steel",st(-.14,.14,2.3,4.2,-56.8,-56.4,.04));for(let c of[-1,1])e.add("steel",Q([[57.4,2.3],[55.8,2.3],[55.9,4.3],[56.6,4.75],[57.3,4.3]],.2,.05,[],c*.72));e.add("steel",st(-1.1,1.1,2.6,3.2,-9.4,-3.4,.15)),e.add("steel",Q([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],-.52)),e.add("steel",Q([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],.52)),e.add("steel",st(-.88,.88,3.1,3.9,-4.7,-4.3,.05)),e.add("steel",jt([[-21,Nt(-2,2,-3.6,1.2,.35)],[8.6,Nt(-2,2,-3.6,1.2,.35)],[9.2,Nt(-1.8,1.8,-3.3,1,.35)]]),{wear:1.4}),e.add("steel",jt([[-20,Nt(-1.9,1.9,1.2,2,[0,0,.5,.5])],[-16.5,Nt(-2,2,1.2,2.75,[0,0,.6,.6])],[2.6,Nt(-2,2,1.2,2.7,[0,0,.6,.6])],[8.4,Nt(-1.8,1.8,1.1,2,[0,0,.6,.6])]]));for(let c of[-1.1,0,1.1])e.add("steel",st(c-.16,c+.16,2.68,2.9,-15.6,-10.4,.06));e.both("steel",()=>Q([[14.8,-1.9],[-5.4,-1.9],[-5.4,-2.5],[14.8,-2.5]],.16,.06,[],2.02));for(let c of[-18.6,-11,-2.4,5.8])for(let h of[-.6,-3])e.add("steel",ye(c,h,.24,-2.1,2.1));e.add("steel",st(-3.4,3.4,0,1.25,-14.4,-9.4,.2)),e.add("dark",st(-3.45,3.45,.3,1,-13.9,-9.9,.03)),e.add("steel",re(Y([[-.2,.34],[5.2,.34]],14),-2,1.4,-24.2,-ks/2,0,.35)),e.add("poly",re(Y([[-6,.7],[-5.6,.95],[5.6,.95],[6,.7]],22),-3.9,6.4,-24.6),{crease:.8}),e.add("steel",Y([[-26,1.5],[-25.6,1.75],[-22.6,1.75],[-22.2,1.5]],30)),e.add("poly",Q(c=>{c.moveTo(-2.2,-3.4),c.quadraticCurveTo(-3,-6.6,-4.4,-11.6),c.lineTo(-7.9,-10.9),c.quadraticCurveTo(-6.6,-6.4,-6.8,-3.4)},2.5,.6,[],0,5),{crease:.8}),e.add("steel",Q(c=>{c.moveTo(4.2,-3.5),c.lineTo(3.8,-6.4),c.lineTo(-2.4,-6.4),c.lineTo(-2.9,-3.5)},1.2,.12,[c=>{c.moveTo(3.6,-3.7),c.lineTo(3.3,-5.9),c.lineTo(-2,-5.9),c.lineTo(-2.3,-3.7)}])),e.add("steel",Q(c=>{c.moveTo(.1,-3.4),c.lineTo(1,-3.4),c.quadraticCurveTo(.5,-4.5,1.1,-5.5),c.lineTo(.7,-5.6),c.quadraticCurveTo(-.3,-4.5,.1,-3.4)},.6,.1)),r.add("wood",Q(c=>{c.moveTo(-8.8,.8),c.lineTo(-33,-.2),c.lineTo(-34,-1),c.lineTo(-34.4,-12.6),c.lineTo(-32.6,-13.2),c.quadraticCurveTo(-22,-7.6,-8.8,-3.4)},3.4,.7,[c=>{c.moveTo(-15.6,-1.7),c.lineTo(-28.6,-2.2),c.lineTo(-28.8,-7.8),c.quadraticCurveTo(-22,-5,-15.6,-3.8)}],0,5),{crease:.8}),r.add("steel",Q([[-33.8,-.6],[-34.8,-.6],[-35.2,-12.8],[-34.2,-12.8]],3.2,.12)),n.add("steel",st(1.95,2.5,-1.5,-.7,-9.6,-7.2,.12)),n.add("steel",ye(-8.4,-1.1,.42,2.3,4.6)),n.add("steel",ye(-8.4,-1.1,.62,4.4,5)),i.add("olive",st(-3.6,3.4,-15.6,-4.4,-18.6,-4.2,.45),{wear:1.4});for(let c of[-15.2,-11.4,-7.6])i.both("olive",()=>Q([[-c-1.2,-14.4],[-c+1.2,-14.4],[-c+1.2,-6],[-c-1.2,-6]],.26,.1,[],3.52));for(let c of[-7.4,-10,-12.6])i.add("olive",st(-2.8,2.6,c-.5,c+.5,-4.35,-4,.12));i.add("olive",st(-3.8,3.6,-5.1,-4,-18.9,-3.9,.25)),i.add("steel",st(-.7,.7,-6.4,-4.6,-4.1,-3.7,.1)),i.add("steel",st(-1.2,1.2,-4.2,-3.4,-17,-6,.1));let o=new Et;o.add(i.done());for(let c=0;c<9;c++){let h=c/8,f=Gn(s,.62,5.2,1.5);f.position.set(3+1.55*Math.sin(h*ks*.92),-4.6+h*5.2,-9.3),f.rotation.z=h,o.add(f);let p=new ot(new $e(.7,.7,1.5,14,1,!0),s.steel);p.rotation.x=ks/2,p.position.copy(f.position),p.position.z-=2.6,o.add(p)}let a=n.done(),l=r.done();return t.add(e.done(),a,o,l),t.userData={slide:a,mag:o,stock:l,magDir:Fc(.12,-1,0),travel:7.5,muzzle:-68.6,port:Fc(-2.2,.2,-11),sight:4.3,brass:[.62,5.2]},t}var Gs=Math.PI,Oc=(s,t,e)=>new P(s,t,e),ra={wear:0},Du=s=>{let t=[],e=(...r)=>r.forEach(o=>t.push(...o)),n=s[0].length;for(let r=0;r+1<s.length;r++)for(let o=0;o<n;o++){let a=(o+1)%n;e(s[r][o],s[r][a],s[r+1][a]),e(s[r][o],s[r+1][a],s[r+1][o])}for(let[r,o]of[[s[0],0],[s[s.length-1],1]])for(let a=1;a+1<n;a++)o?e(r[0],r[a],r[a+1]):e(r[0],r[a+1],r[a]);let i=new ne;return i.setAttribute("position",new Ot(t,3)),i.computeVertexNormals(),i};function Nu(s,t,e,n,i=27){let r=l=>{let c=l*e;return[0,-3.4-Math.sin(c)*i,-9.4-(1-Math.cos(c))*i,c]},o=(l,c,h)=>{let[,f,p,u]=r(l);return Nt(-c,c,-h,h,.35).map(([d,m])=>[d,f-m*Math.sin(u),p+m*Math.cos(u)])};s.add(t,Du(Array.from({length:13},(l,c)=>o(c/12,n,3.2))),{crease:.4,wear:1.5});let a=Math.round(e*14);for(let l=0;l<a;l++){let c=.16+l*.74/a,h=.5/(e*i);s.add(t,Du([o(c,n+.02,3),o(c+h*.4,n+.16,2.8),o(c+h*1.1,n+.16,2.8),o(c+h*1.5,n+.02,3)]))}s.add(t,Du([o(.955,n+.1,3.3),o(.965,n+.24,3.5),o(1,n+.24,3.5),o(1.004,n+.1,3.3)]))}function lp(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Y([[-52,.74],[-37,.78],[-36.8,.88],[-13,1.05]],28),ra),e.add("steel",Y([[-55.6,.98],[-55.3,1.08],[-52.2,1.08],[-51.9,.9]],28)),e.add("steel",re(st(-.9,.9,-.25,.25,-1.2,1.2,.1),0,-.85,-55.2,.42)),e.add("dark",Y([[-55.66,.5],[-55.62,.5]],20)),e.add("steel",Y([[-52.8,.22],[-14,.22]],10,0,-1.5),ra),e.add("steel",st(-.85,.85,-1.1,1.25,-50.4,-47.2,.18)),e.add("steel",Q([[49.9,1.1],[47.7,1.1],[48.1,3.1],[49.5,3.1]],1,.12)),e.add("steel",Y([[-48.95,.13],[-48.55,.13]],10,0,4)),e.add("steel",st(-.12,.12,3,4.15,-48.9,-48.6,.03));for(let u of[-1,1])e.add("steel",Q([[49.4,3],[48.2,3],[48.3,4.4],[48.8,4.75],[49.3,4.4]],.18,.05,[],u*.62));e.add("steel",Q([[37.6,2.9],[35.2,3.1],[33.6,-1],[36.6,-1]],1.7,.25)),e.add("steel",Y([[-34.6,.95],[-34.2,1.05],[-31.4,1.05]],24,0,2.15));for(let u=0;u<4;u++)for(let d of[-1,1])e.add("dark",ye(-34+u*.75,2.4,.16,d<0?-1.08:1,d<0?-1:1.08,10));e.add("steel",st(-1.35,1.35,-1.2,2.9,-13.4,-8.2,.25)),e.add("steel",Q([[13,2.7],[6.6,3],[6.6,3.45],[12.6,3.35]],1.5,.08)),e.add("steel",st(-1,1,3,3.4,-10.6,-9.4,.12));for(let u of[-1,1])e.add("steel",st(u<0?-.8:.28,u<0?-.28:.8,3.3,4.2,-7,-6.65,.04));i.add("wood",jt([[-31.4,Nt(-1.25,1.25,1.35,3,[.2,.2,.7,.7])],[-29,Nt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-16,Nt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-13.6,Nt(-1.3,1.3,1.3,3,[.2,.2,.7,.7])]]),{crease:.9}),i.add("wood",jt([[-32.6,Nt(-1.5,1.5,-2.2,1,[.7,.7,.2,.2])],[-31,Nt(-1.95,1.95,-2.7,1.1,[.9,.9,.25,.25])],[-24,Nt(-2.3,2.3,-3,1.1,[1.1,1.1,.3,.3])],[-16,Nt(-2.05,2.05,-2.8,1.1,[1,1,.3,.3])],[-13.2,Nt(-1.8,1.8,-2.5,1,[.8,.8,.3,.3])]]),{crease:.9}),e.add("steel",st(-1.75,1.75,-2.5,1.2,-33.5,-32.5,.3)),e.add("steel",jt([[-13.4,Nt(-1.65,1.65,-3.3,1.25,.2)],[9.6,Nt(-1.65,1.65,-3.3,1.25,.2)],[10.4,Nt(-1.5,1.5,-3,1,.2)]]),{wear:1.5});let o=(u,d)=>{let m=[[-u,1],[u,1]];for(let x=0;x<=12;x++){let g=x/12*Gs;m.push([Math.cos(g)*u,1.15+Math.sin(g)*d])}return m};e.add("steel",jt([[-8.2,o(1.55,1.45)],[8.2,o(1.55,1.45)],[9.6,o(1.4,.9)]]),{crease:.5,wear:1.3});for(let u=0;u<6;u++)e.add("steel",jt([[-1.4+u*1.6,o(1.56,1.46)],[-1.2+u*1.6,o(1.66,1.58)],[-.9+u*1.6,o(1.66,1.58)],[-.7+u*1.6,o(1.56,1.46)]]),{crease:.5});e.add("dark",Q([[7.6,.55],[.6,.55],[.6,1.65],[7.6,1.65]],.12,.04,[],1.6));for(let[u,d]of[[-12,-2.2],[-11,-.6],[8.4,-1.2],[8.6,-2.6],[-3.4,-2.8],[5.4,-2.9]])e.add("steel",ye(u,d,.28,-1.78,1.78));e.both("steel",()=>Q([[11.6,-2],[6.6,-2],[6.6,-3],[11.6,-3]],.12,.05,[],1.68)),e.add("steel",Q([[7.4,.42],[7.4,-.02],[-2.4,-.55],[-3.8,-.75],[-4.2,.1],[-2.8,.5]],.2,.06,[],1.78)),e.add("steel",ye(3.6,-.1,.55,1.7,2.02)),e.add("steel",st(1.7,2.5,-.2,.15,-7.6,-6.7,.06)),e.add("steel",Q(u=>{u.moveTo(4.6,-3.2),u.lineTo(4.2,-5.9),u.quadraticCurveTo(3.9,-6.5,3.2,-6.5),u.lineTo(-2.2,-6.5),u.lineTo(-2.7,-3.2)},1.25,.1,[u=>{u.moveTo(4.1,-3.4),u.lineTo(3.8,-5.7),u.quadraticCurveTo(3.6,-6.1,3.1,-6.1),u.lineTo(-1.8,-6.1),u.lineTo(-2.2,-3.4)}])),e.add("steel",Q(u=>{u.moveTo(.2,-3.2),u.lineTo(1.1,-3.2),u.quadraticCurveTo(.6,-4.4,1.3,-5.5),u.lineTo(.9,-5.6),u.quadraticCurveTo(-.3,-4.4,.2,-3.2)},.6,.1)),e.add("steel",Q([[5.6,-3.2],[4.9,-3.2],[4.7,-5.4],[5.2,-5.5]],1.1,.08)),e.add("poly",Q(u=>{u.moveTo(-2.4,-3.2),u.quadraticCurveTo(-3.1,-5.8,-4.6,-8.6),u.lineTo(-6,-12.2),u.lineTo(-9,-11.2),u.quadraticCurveTo(-7.6,-8.4,-7,-6.2),u.lineTo(-6.9,-3.2)},2.7,.75,[],0,5),{crease:.8}),r.add("wood",Q(u=>{u.moveTo(-9.6,.9),u.lineTo(-14,.4),u.lineTo(-34.4,-1.6),u.lineTo(-35.4,-13),u.lineTo(-33.6,-13.4),u.quadraticCurveTo(-22,-7.4,-13.4,-4),u.lineTo(-9.6,-3.2)},3.4,1,[],0,6),{crease:1}),r.add("steel",Q([[-34.2,-1.4],[-35.2,-1.4],[-36.2,-13.2],[-35.2,-13.4]],3.2,.12)),n.add("bright",Y([[-7.4,.95],[-7.2,1.1],[-.8,1.1],[-.6,.95]],24,.35,1),ra),n.add("steel",ye(-6.4,.95,.36,1.4,3.6)),n.add("steel",re(Y([[0,.4],[1.8,.5],[2,.3]],16),3.5,.95,-6.4,0,Gs/2+.35),{crease:.8});let a=new Et,l={},c=(u,d)=>{let m=new Lt(s);d(m),l[u]=m.done(),l[u].visible=u==="30",a.add(l[u])};c("30",u=>Nu(u,"steel",.66,1.22)),c("45",u=>Nu(u,"steel",.96,1.22)),c("60",u=>{Nu(u,"poly",.74,1.95),u.add("poly",Q([[12.4,-3.2],[6.4,-3.2],[6.4,-5.6],[12.4,-6.2]],2.6,.2))}),c("75",u=>{u.add("steel",Q([[12.4,-3.2],[6.4,-3.2],[6.4,-6],[12.4,-6]],2.5,.2)),u.add("steel",Y([[-13.6,7],[-13.2,7.5],[-6,7.5],[-5.6,7]],56,0,-10.6),{crease:.4,wear:1.4}),u.add("steel",Y([[-14,5.4],[-13.5,5.8]],44,0,-10.6)),u.add("steel",Y([[-14.8,1.3],[-14.6,1.6],[-13.9,1.6]],26,0,-10.6));for(let m=0;m<8;m++)u.add("steel",re(st(-.35,.35,2,5.2,-14.2,-13.8,.1),0,0,0,0,0,m*Gs/4).translate(0,-10.6,0));u.add("bright",re(st(-.35,.35,-2.2,2.2,-15.1,-14.7,.08),0,0,0,0,0,.6).translate(0,-10.6,0))});let h=Gn(s,.56,3.9,1.4);h.position.set(.2,-2.6,-8.6),a.add(h);let f=n.done(),p=r.done();return t.add(e.done(),i.done(),f,a,p),t.userData={slide:f,mag:a,mags:l,stock:p,magDir:Oc(0,-.95,-.3),travel:5.6,muzzle:-55.7,port:Oc(1.9,1,-4),sight:4.15,brass:[.56,3.9]},t}function cp(s){let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Y([[-50,1.15],[-49.6,1.25],[-22,1.25],[-21.6,1.7],[6.4,1.7],[7,1.4]],30),{wear:1.3}),e.add("steel",Y([[-54.4,1.95],[-54.1,2.1],[-52,1.7],[-50.4,1.5],[-49.8,1.2]],30)),e.add("dark",Y([[-54.46,1.5],[-54.42,1.5]],24));for(let f=0;f<10;f++)e.add("steel",re(Q([[25,-.42],[48,-.42],[48,.42],[25,.42]],.16,.05,[],2.35),0,0,0,0,0,f*Gs/5),{wear:1.4});for(let f of[-48,-40.4,-32.8,-25])e.add("steel",Y([[f-.7,2.35],[f-.6,2.52],[f+.6,2.52],[f+.7,2.35]],34),{wear:1.4});for(let f of[-1,1])e.add("steel",Y([[-53.4,.3],[-20,.3]],12,f*.8,-2.9),ra);e.add("steel",Y([[-56.2,1],[-55.8,1.1],[-53.6,.8],[-52.6,.5]],22,0,-2.9)),e.add("bright",Y([[-56.3,.5],[-55.4,.5]],16,0,-2.9)),e.add("steel",st(-1.3,1.3,-3.5,-2.2,-46.6,-45.4,.15)),e.add("steel",st(-1.3,1.3,-3.5,-1.8,-25.6,-24.2,.15)),e.add("olive",jt([[-21,Nt(-1.9,1.9,-2.9,1.7,.6)],[-19.6,Nt(-2.2,2.2,-3.2,2,.7)],[5.4,Nt(-2.2,2.2,-3.2,2,.7)],[7.6,Nt(-1.7,1.7,-2.6,1.6,.6)]]),{wear:1.5}),e.add("steel",Y([[-.2,1.75],[0,1.9],[1.3,1.9],[1.5,1.7]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("bright",Y([[1.45,1.55],[1.52,1.5]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5),ra),e.add("dark",re(st(-.08,.08,-.1,1.2,1.5,1.6,.02),0,0,0,0,0,.7).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("steel",Y([[-.8,.5],[.8,.5]],14).rotateX(Gs/2).translate(0,2,-5));for(let f=0;f<9;f++){let p=f/9*Gs*.95;e.add("dark",Y([[-.7,.62],[-.5,.75],[.5,.75],[.7,.62]],16).rotateX(-p+.2).translate(-2.7,-1-Math.sin(p)*3.2,-6-Math.cos(p)*3))}e.add("steel",st(-.14,.14,2.4,4.3,-47.8,-47.4,.04));for(let f of[-1,1])e.add("steel",st(f<0?-.95:.4,f<0?-.4:.95,1.9,4.3,-10.4,-10,.05));e.add("steel",st(-.95,.95,1.9,3.5,-10.4,-10,.05));let o=f=>Q(p=>{p.moveTo(f+2,-3),p.quadraticCurveTo(f+1.2,-6,f+.2,-11.6),p.lineTo(f-3.4,-11),p.quadraticCurveTo(f-2.4,-6.4,f-2.4,-3)},2.8,.7,[],0,5);e.add("poly",o(-4.6),{crease:.8}),e.add("steel",Q(f=>{f.moveTo(4.6,-3),f.lineTo(4.2,-6.4),f.lineTo(-2.4,-6.4),f.lineTo(-2.9,-3)},1.2,.12,[f=>{f.moveTo(4,-3.2),f.lineTo(3.7,-5.9),f.lineTo(-2,-5.9),f.lineTo(-2.3,-3.2)}])),e.add("steel",Q(f=>{f.moveTo(.1,-3),f.lineTo(1,-3),f.quadraticCurveTo(.5,-4.2,1.1,-5.4),f.lineTo(.7,-5.5),f.quadraticCurveTo(-.3,-4.2,.1,-3)},.6,.1)),e.add("poly",re(o(0),0,.6,-30.5),{crease:.8}),e.add("steel",st(-1.6,1.6,-3.4,-2,-33.4,-27.6,.3));let a=-8.4;i.add("olive",Y([[-27.6,1.4],[-27.2,2.6],[-26,3.6],[-24.4,4.1],[-9.6,4.1],[-8,3.6],[-6.8,2.6],[-6.4,1.4]],40,0,a),{crease:.7,wear:1.5});for(let f of[-22.6,-11.4])i.add("steel",Y([[f-.7,4.12],[f-.6,4.28],[f+.6,4.28],[f+.7,4.12]],40,0,a));i.add("bright",Y([[-17.8,4.12],[-17.7,4.2],[-16.3,4.2],[-16.2,4.12]],40,0,a)),i.add("steel",Y([[-6.6,1.2],[-5.4,1.2],[-5.2,.8]],20,0,a));for(let f of[-22.6,-11.4])i.add("steel",st(-.9,.9,-4.8,-3,f-.6,f+.6,.12));n.add("steel",ye(-14,-.6,.4,2,3.6)),n.add("bright",re(Y([[-.25,1.35],[-.15,1.5],[.15,1.5],[.25,1.35]],24),3.8,-.6,-14,0,Gs/2)),r.add("steel",Y([[7,1.1],[24,1.1]],20)),r.add("poly",Q([[-23.6,2.2],[-25,2.2],[-25.6,-9],[-24,-9]],3.2,.4));let l=new Et;l.add(i.done());let c=n.done(),h=r.done();return t.add(e.done(),c,l,h),t.userData={slide:c,mag:l,stock:h,magDir:Oc(0,-1,.1),travel:0,muzzle:-54.6,port:Oc(2,0,-8),sight:4},t}var Bc=(s,t=0,e=0,n=0)=>(s.translate(t,e,n),s),ny=(s,t,e)=>{s.add("alu",st(-1.25,1.25,-.5,.45,t,e,.14)),s.add("steel",Bc(Y([[0,.42],[.5,.5],[.8,.42]],16).rotateY(Math.PI/2),1.2,-.05,(t+e)/2))};function hp(s){let t=new Et,e=new Lt(s);ny(e,-2.6,2.4),e.add("poly",st(-1.3,1.3,.4,.95,-2.7,2.5,.18)),e.add("poly",jt([[.4,Nt(-1.05,1.05,.9,1.35,.2)],[2.3,Nt(-.95,.95,.9,1.15,.12)]]));let n=new Kn,i=(c,h,f,p,u)=>{c.moveTo(-h+u,f),c.lineTo(h-u,f),c.quadraticCurveTo(h,f,h,f+u),c.lineTo(h,p-u),c.quadraticCurveTo(h,p,h-u,p),c.lineTo(-h+u,p),c.quadraticCurveTo(-h,p,-h,p-u),c.lineTo(-h,f+u),c.quadraticCurveTo(-h,f,-h+u,f)};i(n,1.55,.7,3.9,.7);let r=new li;i(r,1.27,1,3.62,.55),n.holes.push(r);let o=new ci(n,{depth:1.5,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});o.translate(0,0,-2.5),e.add("poly",o),e.add("steel",Bc(Y([[0,.3],[.22,.3]],14).rotateY(-Math.PI/2),-1.28,.7,1)),t.add(e.done());let a=new ot(new an(2.54,2.62),new Fe({color:7317704,transparent:!0,opacity:.1,depthWrite:!1,side:Le}));a.position.set(0,2.31,-1.9),t.add(a);let l=new Et;for(let[c,h]of[[.17,.2],[.09,.4],[.045,1]]){let f=new ot(new Jn(c,18),new Fe({color:h===1?16734794:16716808,transparent:!0,opacity:h,blending:Hi,depthWrite:!1,toneMapped:!1}));l.add(f)}return l.position.set(0,2.31,-1.86),t.add(l),t.userData={y:2.31,dot:l},t}function up(s){let t=new Et,e=new Lt(s),n=2.5;for(let i of[-2.2,1.9])e.add("alu",st(-1.25,1.25,-.5,.5,i-.6,i+.6,.12)),e.add("alu",st(-.6,.6,.4,1.4,i-.5,i+.5,.1)),e.add("alu",Y([[i-.55,1.62],[i+.55,1.62]],30,0,n));e.add("poly",Y([[-6.2,1.86],[-6,1.95],[-4.4,1.95],[-3.4,1.4],[3,1.4],[3.8,1.75],[5.8,1.75],[6,1.65]],36,0,n),{wear:0});for(let i=0;i<4;i++)e.add("poly",Y([[4.1+i*.4,1.82],[4.3+i*.4,1.82]],36,0,n),{wear:0});e.add("steel",Bc(Y([[0,.75],[1,.75],[1.15,.65]],22).rotateX(-Math.PI/2),0,n+1.2,-.3)),e.add("steel",Bc(Y([[0,.7],[.9,.7],[1.05,.6]],22).rotateY(Math.PI/2),1.2,n,-.3)),t.add(e.done());for(let[i,r,o]of[[6.03,1.5,0],[-6.23,1.7,Math.PI]]){let a=new ot(new Jn(r,28),new ve({color:795184,roughness:.08,metalness:.9}));a.position.set(0,n,i),a.rotation.y=o,t.add(a)}return t.userData={y:n},t}var Uu={rifle:[2.8,-1.4],ak:[2.72,-.6],ppsh:[2.1,5.2],pkm:[2.85,1.6],pistol:[1.72,-3.6,.72],revolver:[2.1,-5.5,.78],flint:[1.5,-8,.78],bow:[2.75,-3.5]};var Vs=Math.PI,dp=(s,t,e)=>new P(s,t,e),oa={wear:0};var iy=s=>{let t=(e,n)=>{s[e]||(s[e]=new ve({vertexColors:!0,...n}))};return t("orange",{color:14833164,roughness:.32,metalness:.45}),t("hop",{color:1382685,roughness:.16,metalness:.1}),t("ball",{color:16742932,roughness:.25}),t("ball2",{color:2275560,roughness:.25}),t("shellp",{color:15921900,roughness:.42}),s};function fp(s){iy(s);let t=new Et,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("alu",Y([[-46,1.02],[-45.7,1.16],[-30,1.16],[-29.6,1.36],[-28.6,1.36],[-28.2,1.2],[-17,1.3],[-16.5,1.55],[-14,1.55]],32)),e.add("dark",Y([[-46.05,.86],[-46,.86]],24));for(let u=0;u<5;u++)for(let d=0;d<4;d++){let m=d*Vs/2+u*.5;e.add("dark",Y([[-44+u*2.6-.75,.24],[-44+u*2.6+.75,.24]],10,Math.cos(m)*.98,Math.sin(m)*.98))}e.add("orange",Y([[-29.5,1.38],[-29.3,1.46],[-28.9,1.46],[-28.7,1.38]],32),oa),e.add("orange",jt([[-14.4,Nt(-1.6,1.6,-4.3,1.8,.6)],[-13.4,Nt(-1.85,1.85,-4.6,2.05,.75)],[-2,Nt(-1.85,1.85,-4.6,2.05,.75)],[4.6,Nt(-1.75,1.75,-4.2,2,.75)],[6.2,Nt(-1.4,1.4,-3.4,1.7,.6)]]),{crease:.7});for(let u of[-12.2,-9.8,-7.4,-5])e.both("dark",()=>st(1.78,1.9,-1.8,.7,u-.42,u+.42,.05));e.add("alu",Y([[6,1.15],[6.4,1.3],[8.2,1.3],[8.7,1]],28)),e.add("alu",Y([[6,.8],[7.4,.95],[7.8,.7]],24,0,-2.6)),e.add("steel",st(-.75,.75,1.95,2.45,-13,4,.12));for(let u=0;u<8;u++)e.add("steel",st(-.95,.95,2.4,2.72,-12.6+u*2.1,-11.6+u*2.1,.08));e.add("alu",Y([[-3.2,1.05],[-2.9,1.3],[2.6,1.3],[2.9,1.5],[4.4,1.5],[4.8,1.2]],28).rotateX(Vs/2).translate(0,-7.4,-11.6));for(let u=0;u<5;u++)e.add("dark",Y([[-.16,1.36],[.16,1.36]],28).rotateX(Vs/2).translate(0,-5.6-u*.95,-11.6));e.add("steel",Q(u=>{u.moveTo(-.2,-4.2),u.lineTo(.8,-4.4),u.quadraticCurveTo(.35,-5.2,1,-6.4),u.lineTo(.7,-6.6),u.quadraticCurveTo(-.3,-5.6,-.2,-4.2)},.7,.1)),e.add("orange",Q(u=>{u.moveTo(4.2,-4.2),u.lineTo(3.8,-7.6),u.lineTo(-2.6,-7.6),u.lineTo(-3,-4.2)},1.3,.14,[[[3.4,-4.7],[3.1,-7],[-2.2,-7],[-2.5,-4.7]]]),oa),e.add("poly",Q(u=>{u.moveTo(-2.4,-3.8),u.quadraticCurveTo(-3,-6,-4,-8.4),u.quadraticCurveTo(-4.9,-10.8,-5.3,-12.8),u.lineTo(-8.9,-12.2),u.quadraticCurveTo(-8.2,-8.4,-6.6,-3.8)},3,.75,[],0,5),{crease:.8}),e.add("alu",st(-1.3,1.3,-14,-12.2,4.6,9.4,.3)),e.add("dark",Y([[-8.4,.42],[8.4,.42]],14).rotateX(.16).translate(0,-11.7,-3.2)),e.add("steel",Y([[-.6,.66],[.6,.66]],6).rotateX(.16).translate(0,-10.5,-10.4));let o=u=>u.rotateZ(-.62).translate(.7,.9,-7.6);e.add("alu",o(Y([[-3.4,1.5],[-.2,1.5],[0,1.75],[.9,1.75],[1.1,1.5]],26).rotateX(Vs/2).translate(0,2.4,0))),e.add("steel",st(-.12,.12,2.4,3.55,-13,-12.6,.04));for(let u of[-1,1])e.add("steel",st(u<0?-.8:.35,u<0?-.35:.8,2.6,3.6,2.6,3,.05));let a=u=>u.translate(0,-3.2,0).scale(.7,.7,.7).translate(0,3.2,0).rotateZ(-.62).translate(.7,.9,-7.6),l=(u,d,m,x=0)=>Oe(1,28).map(([g,_])=>[g*d,_*m+x,u]),c=[[3.2,1.45,1.45,0],[4.4,1.9,2.2,.3],[6,3.5,5.2,1.4],[8.2,4.3,7.4,2],[10.6,4.4,7.8,2.1],[12,3.9,7,2],[12.9,2.6,5.2,1.8]].map(([u,d,m,x])=>[u,l(u,d,m,x).map(([g,_])=>[g,-_])]);i.add("hop",a(jt(c).rotateX(-Vs/2)),{crease:.9,wear:0}),i.add("dark",a(jt([[10.9,l(0,4.5,7.95,2.1).map(([u,d])=>[u,-d])],[11.4,l(0,4.5,7.95,2.1).map(([u,d])=>[u,-d])]]).rotateX(-Vs/2)),oa);for(let u=0;u<14;u++){let d=u*2.4,m=.5+u%5*.62,x=new Ie(.86,12,9);i.add(u%2?"ball":"ball2",a(x.translate(Math.cos(d)*m,12.6+u%3*.2,1.8+Math.sin(d)*m*1.9)),oa)}n.add("steel",ye(3.2,.2,.36,1.6,3.2)),n.add("bright",re(Y([[-.3,.55],[-.2,.68],[.2,.68],[.3,.55]],18),3.4,.2,3.2,0,Vs/2)),r.add("blue",Y([[9.6,1],[10.4,1.4],[11.4,3],[12.8,4],[27,4],[29.2,3.2],[30.2,1.4]],36,0,-13),{crease:.8}),r.add("orange",Y([[15,4.05],[15.1,4.12],[16.6,4.12],[16.7,4.05]],36,0,-13),oa);let h=new Et;h.add(i.done());let f=n.done(),p=r.done();return t.add(e.done(),f,h,p),t.userData={slide:f,mag:h,stock:p,magDir:dp(.62,1,0),travel:2.2,muzzle:-46.2,port:dp(2,0,-8),sight:3.45},t}var pp={pistol:{hip:[6.2,-7,-27.5,.15,.165,.03],aim:[0,0,-29]},rifle:{hip:[8.6,-9.6,-25,.1,.125,.05],aim:[0,0,-19.5]},sniper:{hip:[9.4,-11.6,-27,.1,.11,.05],aim:[0,0,-20]},heavy:{hip:[11.4,-13.6,-31,.1,.11,.05],aim:[0,0,-22]},flint:{hip:[7.4,-7.6,-34,.13,.17,.04],aim:[0,0,-34]},revolver:{hip:[6.6,-7.2,-30,.14,.17,.03],aim:[0,0,-31]},bow:{hip:[8.6,-10.4,-29,.1,.12,.04],aim:[0,0,-18]},ppsh:{hip:[8.8,-9.4,-26,.1,.125,.05],aim:[0,0,-21]},pkm:{hip:[10.4,-11.4,-29,.1,.115,.04],aim:[0,0,-22]},ak:{hip:[8.8,-9.4,-25,.1,.125,.05],aim:[0,0,-20]},flame:{hip:[10.8,-13.2,-36,.1,.12,.04],aim:[0,0,-22]},paint:{hip:[10.6,-14.6,-30,.1,.125,.04],aim:[0,0,-21]},rocket:{hip:[9.6,-6.4,-34,.05,.11,.02],aim:[4.6,0,-24]},knife:{hip:[8.2,-8.4,-27,.55,.5,-.35],aim:[6,-7,-26]}},Fu={pistol:10.8,rifle:7.5,sniper:7,heavy:7.5,revolver:7,flint:3.5,bow:4,ppsh:7,pkm:7.5,rocket:2.2,ak:7.5,flame:7,paint:-2},mp={pistol:[1,85,10,1700],rifle:[.5,55,13,1700],sniper:[1.7,130,20,3e3],heavy:[2.8,190,32,5200],flint:[1.9,170,17,2400],revolver:[1.6,120,15,2300],bow:[.35,90,0,0],ppsh:[.42,40,12,1700],ak:[.7,55,15,2200],flame:[.12,60,0,0],pkm:[.8,60,18,2900],paint:[.3,70,0,0],rocket:[1.8,260,24,5200],knife:[0,90,0,0]},zc={pistol:M0,rifle:S0,sniper:A0,heavy:E0,flint:C0,revolver:R0,bow:I0,rocket:P0,knife:L0,ppsh:op,pkm:ap,ak:lp,flame:cp,paint:fp};var qe=s=>s<=0?0:s>=1?1:s*s*(3-2*s),hn=(s,t,e)=>s+(t-s)*e,Ou=class{constructor(t){this.r=new vc({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!window.GUNS3D_SOFT});let e=this.r;e.toneMapping=Uo,e.setClearColor(0,0);let n=this.s=new Yn,i=new Dr(e);n.environment=i.fromScene(new Sc,.03).texture,i.dispose(),this.sun=new wr(16774374,2),this.sun.position.set(-18,40,22),n.add(this.sun),this.fire=new Vi(16757850,0,140,1.4),n.add(this.fire),this.c=new Je(42,2,1,400);let r=this.m=y0((window.ARSENAL&&ARSENAL.level?ARSENAL.level()<2:(navigator.deviceMemory||4)<4)?256:512);this.g={},this.home={},this.shells=[],e.debug.onShaderError=(o,a,l,c)=>{this.broken="\u0448\u0435\u0439\u0434\u0435\u0440: "+String(o.getProgramInfoLog(a)||o.getShaderInfoLog(c)||o.getShaderInfoLog(l)||"").slice(0,160)},this.flash=this.spark(),n.add(this.flash),this.arms=new Cc(this,n),this.w3=new Yn,this.w3.environment=n.environment,this.wl=new wr(16774374,2.2),this.wl.position.set(1,2,6),this.w3.add(this.wl),this.fx=new Tc(e,this.w3),this.wc=new Je(50,2,.05,120),this.nades={hand:[],gl:[],rocket:[]},e.autoClear=!1,e.localClippingEnabled=!0,this.floor=new Rn(new P(0,0,1),0),this.foes={},this.covers=[],this.holes=[],this.byId=new Map,this.aim=0,this.roll=0,this.last=0,this.shot=-1e9,this.ammo=-1,this.px=0,this.slow=0,this.n=0}gun(t){if(this.g[t])return this.g[t];let e=zc[t](this.m),n=e.userData;if(n.stock&&(n.stock.visible=!1),e.rotation.order="YXZ",this.g[t]=e,this.home[t]=n.mag.position.clone(),this.s.add(e),["pistol","rifle","sniper","ppsh","ak"].includes(t)){let i=t==="sniper"?17:13,r=t==="sniper"?2:1.75,o=n.sil=new ot(new $e(r,r,i,24).rotateX(Math.PI/2),new ve({color:1513756,roughness:.55,metalness:.7})),a=new ot(new $e(r*.36,r*.36,.2,16).rotateX(Math.PI/2),new Fe({color:0}));a.position.z=-i/2-.02,o.add(a);for(let l of[-.36,.36]){let c=new ot(new Fn(r,.14,6,24),o.material);c.position.z=l*i,o.add(c)}o.position.set(0,0,n.muzzle-i/2+1.5),o.visible=!1,e.add(o),n.silL=i-1.5}if((t==="rifle"||t==="ak")&&(n.gl=D0(this.m),t==="ak"&&n.gl.position.set(0,-.8,-5),n.gl.visible=!1,e.add(n.gl)),n.brass)for(let i=0;i<(t==="rifle"?6:t==="ppsh"||t==="pkm"||t==="ak"?8:t==="sniper"?3:2);i++){let r=Gn(this.m,...n.brass);r.visible=!1,r.userData={k:t,t:9},this.s.add(r),this.shells.push(r)}if(Uu[t]){let[i,r,o=1]=Uu[t];n.opt=[null,hp(this.m),up(this.m)];for(let a of n.opt)a&&(a.scale.setScalar(o),a.userData.y*=o,a.position.set(0,i,r),e.add(a))}if(this.r.compile(this.s,this.c),e.visible=!1,n.opt)for(let i of n.opt)i&&(i.visible=!1);return e}shell(){return Au(this.m)}nadeModel(){return Tu(this.m)}brass44(){return Gn(this.m,.55,3.2)}horn(){let t=new Et,e=new ve({color:5978652,roughness:.55}),n=new ot(new Ao([[0,-5],[1.6,-4.8],[2.1,-3],[1.9,0],[1.2,3],[.45,5.4],[.45,6.2],[0,6.2]].map(([o,a])=>new at(o,a)),22),e),i=new ot(new $e(.62,.62,.5,18),new ve({color:11570492,metalness:.9,roughness:.35}));i.position.y=5.2,t.add(n,i),t.rotation.x=Math.PI;let r=new Et;return r.add(t),r}worldGun(t){let e=this.wg=this.wg||{};if(!e[t]){let r=this.gun(t),o=r.userData,a=new kt,l=[],c=[],h=[],f=new P,p=new ee,u=new kt;r.updateMatrixWorld(!0),a.copy(r.matrixWorld).invert();let d=_=>{if(_.userData.avg)return _.userData.avg;let b=_.map&&_.map.image&&_.map.image.data,y=_.color.clone();if(b){let T=0,M=0,v=0,w=0;for(let C=0;C<b.length;C+=388)T+=b[C],M+=b[C+1],v+=b[C+2],w++;y.multiply(new Jt().setRGB(T/w/255,M/w/255,v/w/255,Be))}return _.userData.avg=y},m=new Set([o.sil,o.gl,...o.opt||[]]),x=_=>{if(m.has(_)||_.name==="hand")return;let b=_.geometry&&_.geometry.attributes,y=_.material;if(b&&b.position&&!y.transparent){let T=d(y),M=_.geometry.index,v=M?M.count:b.position.count;u.multiplyMatrices(a,_.matrixWorld),p.getNormalMatrix(u);for(let w=0;w<v;w++){let C=M?M.getX(w):w;f.fromBufferAttribute(b.position,C).applyMatrix4(u),l.push(f.x,f.y,f.z),f.fromBufferAttribute(b.normal,C).applyMatrix3(p).normalize(),c.push(f.x,f.y,f.z),h.push(T.r*(b.color?b.color.getX(C):1),T.g*(b.color?b.color.getY(C):1),T.b*(b.color?b.color.getZ(C):1))}}_.children.forEach(x)};x(r);let g=new ne;g.setAttribute("position",new Ot(l,3)),g.setAttribute("normal",new Ot(c,3)),g.setAttribute("color",new Ot(h,3)),e[t]=g}let n=new ot(e[t],this.wgm=this.wgm||new ve({vertexColors:!0,roughness:.48,metalness:.55}));n.frustumCulled=!1;let i=new Et;return i.add(n),i}prep(t){let e=t.filter(i=>zc[i]),n=()=>{e.length?(this.gun(e.shift()),setTimeout(n,30)):this.nade(0)};n()}nade(t,e="hand"){let n=this.nades[e];for(;n.length<=t;){let i=n.length?n[0].clone():(e==="hand"?Tu:e==="gl"?Au:wu)(this.m);i.scale.setScalar(e==="rocket"?.013:.019),i.visible=!1,this.w3.add(i),n.push(i),n.length===1&&this.r.compile(this.w3,this.wc)}return n[t]}async prepFoes(){if(this.foesOk)return;let t=(i,r)=>{let o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);r.forEach(([h,f])=>l.addColorStop(h,f)),a.fillStyle=l,a.beginPath();for(let h=0;h<=40;h++){let f=h/40*Math.PI*2,p=i?52+Math.sin(f*5)*5+Math.sin(f*9+1)*6:64;a.lineTo(64+Math.cos(f)*p,64+Math.sin(f)*p)}a.fill();let c=new In(o);return c.colorSpace=Be,new Fe({map:c,transparent:!0,depthWrite:!1,toneMapped:!1})},e=t(1,[[0,"#050302"],[.7,"#080504"],[.86,"#2a1e14"],[1,"#3a2c1c"]]),n=t(0,[[0,"rgba(0,0,0,.62)"],[.5,"rgba(0,0,0,.4)"],[1,"rgba(0,0,0,0)"]]);for(let i=0;i<12;i++){let r=new ot(new an(1.3,1.3),i<6?e.clone():n.clone());r.position.z=i<6?.004:.006,r.material.clippingPlanes=r.cut=this.cuts(),r.renderOrder=-1,r.visible=!1,this.w3.add(r),this.holes.push(r)}for(let i of["zombie","monster","soldier"]){let r=await j0(i);this.bodies=this.bodies||{},this.bodies[i]=r,this.foes[i]=[];for(let o=0;o<2;o++)this.body(i);await new Promise(o=>setTimeout(o,20))}for(let i=0;i<4;i++){let r=ep();r.material.clippingPlanes=r.cut=this.cuts(),r.visible=!1,this.w3.add(r),this.covers.push(r)}this.bodies.brute=this.bodies.zombie,this.foes.brute=[],this.body("brute"),this.wild={toad:[],crawl:[],bat:[],ptero:[],worm:[],centi:[],ghost:[],skull:[]};for(let i in this.wild)this.beast(i),await new Promise(r=>setTimeout(r,10));this.gen=rp(),this.w3.add(this.gen),this.loot={med:[Lu("med")],ammo:[Lu("ammo")]};for(let i in this.loot)this.loot[i][0].visible=!1,this.w3.add(this.loot[i][0]);this.spider=new ia,this.w3.add(this.casts(this.spider.root)),this.w3.environmentRotation.x=Math.PI/2,this.spider.root.visible=!0;for(let i in this.foes)this.foes[i][0].root.visible=!0;for(let i in this.wild)this.wild[i][0].root.visible=!0;for(let i of["toad","bat","crawl","centi","worm","skull","ghost"])this.beast(i).root.visible=!0,await new Promise(r=>setTimeout(r,10));for(let i in this.nades)this.nade(0,i).visible=!0;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!0;this.gen.visible=!0;for(let i in this.loot)this.loot[i][0].visible=!0;try{this.warm()}catch(i){console.warn("\u043F\u0440\u043E\u0433\u0440\u0435\u0432: "+i)}for(let i in this.nades)for(let r of this.nades[i])r.visible=!1;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!1;for(let i in this.loot)this.loot[i][0].visible=!1;for(let i in this.wild)for(let r of this.wild[i])r.root.visible=!1;this.gen.visible=!1,this.props=!0;for(let i in this.foes)this.foes[i][0].root.visible=!1;this.spider.root.visible=!1,this.foesOk=!0}warm(){let t=this.wc;t.aspect=1,t.position.set(0,0,1.4),t.up.set(0,0,1),t.lookAt(0,3,1),t.updateProjectionMatrix(),this.fx.warm(t),this.r.clear();let e=this.flash,n=e.visible,i=this.shells.map(a=>a.visible);e.visible=!0;let r=[],o=this.arms&&this.arms.R?[this.arms.R,this.arms.L]:[];for(let a of o)a.visible=!0,a.traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of window.ARSENAL&&ARSENAL.kit||[])zc[a]&&this.gun(a);for(let a in this.g)this.g[a].visible=!0,this.g[a].traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of this.shells)a.visible=!0,a.frustumCulled=!1;this.r.render(this.s,this.c);for(let a of r)a.frustumCulled=!0;for(let a in this.g)this.g[a].visible=!1;e.visible=n,this.shells.forEach((a,l)=>{a.visible=i[l]}),this.r.clear()}body(t){let e=t==="brute"?new Pc(this.bodies[t]):new zr(t,this.bodies[t]);return(t==="zombie"||t==="monster")&&(e.dm=Y0(e,t,this.foes[t].length)),e.mat.clippingPlanes=e.o.material[1].clippingPlanes=e.cut=this.cuts(),e.dm&&(e.dm.clippingPlanes=e.cut),e.st&&(e.st.clippingPlanes=e.glow.clippingPlanes=e.cut),this.w3.add(this.casts(e.root)),this.foes[t].push(e),e}beast(t){let e=t==="toad"?new Rc:t==="crawl"?new ia(.42,1):t==="worm"?new Lc:t==="centi"?new Dc:t==="ghost"?new Nc:t==="skull"?new Uc:new Ic(t);return e.cut&&(e.pl=this.cuts(),e.cut(e.pl)),this.w3.add(this.casts(e.root)),this.wild[t].push(e),e}drawProps(t){let e=t.on&&t.gen?t.gen():null;if(this.gen.visible=!!e,e){this.gen.position.set(e.x,e.y,0),this.gen.rotation.z=Math.atan2(e.y,e.x)+Math.PI/2+.35;let i=e.hp>0,r=i?.0025:0;this.gen.body.position.set((Math.random()-.5)*r,0,(Math.random()-.5)*r),this.gen.lamp.material.color.setHex(i?e.hp>e.max*.3?4259680:16724e3:2101264),this.gen.body.material.color.setScalar(i?1:.35)}let n={med:0,ammo:0};for(let i of t.on&&t.loot?t.loot:[]){let r=this.loot[i.k],o=n[i.k]++;if(!r[o]){if(o>5)continue;r.push(r[0].clone()),this.w3.add(r[o])}let a=r[o],l=14-(t.T-i.t);a.visible=l>3||t.T*5%1>.4,a.position.set(i.x,i.y,.2+.03*Math.sin(t.T*3+i.id)),a.rotation.z=Math.atan2(i.y,i.x)+Math.PI/2+.5*Math.sin(t.T*1.2+i.id)}for(let i in n)for(let r=n[i];r<this.loot[i].length;r++)this.loot[i][r].visible=!1}cuts(){return Array.from({length:5},()=>new Rn(new P(0,0,1),1e3))}cutBy(t,e,n){t[0].normal.set(0,0,1),t[0].constant=-e;for(let i=0;i<4;i++){let r=t[i+1];n?(r.normal.set(...n.pl[i]),r.constant=-1.4*n.pl[i][2]):(r.normal.set(0,0,1),r.constant=1e3)}}drawFoes(t){this.drawProps(t);let e=new Set,n={toad:0,crawl:0,bat:0,ptero:0,worm:0,centi:0,ghost:0,skull:0},i=0,r=0,o=6;for(let a of this.holes)a.visible=!1;for(let a of this.covers)a.visible=!1;this.spider.root.visible=!1;for(let a of t.on?t.foes:[]){if(a.kind==="spider"){a.Q&&this.spider.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2));continue}if(this.wild[a.kind]){if(!a.Q)continue;let u=this.wild[a.kind],d=u[n[a.kind]]||(u.length<8?this.beast(a.kind):null);if(!d)continue;n[a.kind]++,d.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2)),d.pl&&this.cutBy(d.pl,a.far||a.kind==="worm"||a.s==="rise"&&!a.roof?a.base||0:-9,a.far?t.win:null);let m=this.holes[o];if(o<12&&!a.roof){o++;let x=Math.max(0,a.z),g=a.kind==="ptero"?1.6:.62;m.visible=!0,m.position.set(a.x,a.y,(a.base||0)+.006),this.cutBy(m.cut,-9,a.far?t.win:null),m.material.opacity=(this.shadowNow?.35:.75)*Math.max(.12,1-x/3.2)*Math.max(0,1-(a.sink||0)*3),m.scale.setScalar(g*(a.k||1))}continue}if(!a.P)continue;let l=this.byId.get(a.id);if(!l||!l.root){if(l=this.foes[a.kind].find(u=>!e.has(u)&&![...this.byId.entries()].some(([d,m])=>m===u&&t.foes.some(x=>x.id===d))),!l&&this.foes[a.kind].length<6&&(l=this.body(a.kind)),!l)continue;this.byId.set(a.id,l),l.tone.value.setScalar(a.tone),a.kind==="soldier"&&l.arm(this.worldGun(a.gun),tp[a.gun])}e.add(l),l.root.visible=!0,l.hurt.value=a.kind==="brute"?Math.max(0,1-(t.T-a.flinch)/.2)*(t.WD.open(a)?.6:0):Math.max(0,1-(t.T-a.t0)/.2)*(a.s==="hurt"?.55:0),l.tilt=a.s==="die"?-1.2*Math.min(1,t.T-a.t0):-.05*a.kick;let c=a.k||1,h=a.base||0,f=a.far?t.win:null;if(l.set(a.P,a.x,a.y,h-(a.sink||0),a.yaw),l.root.scale.setScalar(c),this.cutBy(l.cut,h,f),l.look&&l.look(t.T,t.WD.open(a)),a.kind==="soldier"){let u=this.covers[i++];if(u){let d=[-a.x/(a.r||1),-a.y/(a.r||1)],m=a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur):a.s==="die"?Math.max(0,1-(a.sink||0)*3):1;u.visible=!0,u.position.set(a.x+d[0]*.62*c,a.y+d[1]*.62*c,h-.9*c*(1-m*m*(3-2*m))),u.scale.setScalar(c),this.cutBy(u.cut,h,f),u.rotation.z=Math.atan2(d[1],d[0])-Math.PI/2}}else{a.s==="rise"&&(a.hole=[a.x,a.y,t.T,h]);let u=a.hole?a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur*4):Math.max(0,1-(t.T-a.hole[2])/2.5):0,d=this.holes[r];u>0&&r<6&&(r++,d.visible=!0,d.position.x=a.hole[0],d.position.y=a.hole[1],d.rotation.z=a.id,d.material.opacity=u,d.scale.setScalar((.5+.5*u)*c),d.position.z=a.hole[3]+.004,this.cutBy(d.cut,-9,f))}let p=this.holes[o];o<12&&a.s!=="rise"&&(o++,p.visible=!0,p.position.x=a.x,p.position.y=a.y,p.position.z=h+.006,this.cutBy(p.cut,-9,f),p.material.opacity=(this.shadowNow?.45:.9)*Math.max(0,1-(a.sink||0)*3),p.scale.setScalar((a.kind==="monster"||a.s==="die"?1.25:.8)*c))}for(let a in n)for(let l=n[a];l<this.wild[a].length;l++)this.wild[a][l].root.visible=!1;for(let a in this.foes)for(let l of this.foes[a])e.has(l)||(l.root.visible=!1);for(let a of[...this.byId.keys()])t.foes.some(l=>l.id===a)||this.byId.delete(a)}spark(){let e=document.createElement("canvas");e.width=e.height=192;let n=e.getContext("2d"),i=192/2;n.globalCompositeOperation="lighter";let r=(a,l)=>{let c=n.createRadialGradient(0,0,0,0,0,a);l.forEach(([h,f])=>c.addColorStop(h,f)),n.fillStyle=c,n.fillRect(-a,-a,2*a,2*a)};[[0,.95,.2],[.9,.62,.26],[1.75,.85,.17],[2.7,.55,.3],[3.5,.9,.2],[4.3,.5,.28],[5.3,.75,.22]].forEach(([a,l,c])=>{n.save(),n.translate(i+Math.cos(a)*i*l*.4,i+Math.sin(a)*i*l*.4),n.rotate(a),n.scale(1,c),r(i*l*.58,[[0,"rgba(255,214,130,.75)"],[.35,"rgba(255,150,50,.42)"],[1,"rgba(255,70,0,0)"]]),n.restore()}),n.translate(i,i),r(i*.95,[[0,"rgba(255,170,80,.4)"],[.4,"rgba(255,120,40,.13)"],[1,"rgba(255,80,0,0)"]]),r(i*.36,[[0,"rgba(255,255,245,1)"],[.45,"rgba(255,240,190,.85)"],[1,"rgba(255,190,90,0)"]]);let o=new ot(new an(1,1),new Fe({map:new In(e),transparent:!0,blending:Hi,depthWrite:!1,toneMapped:!1}));return o.visible=!1,o}level(t){if(this.lv===t)return;this.lv=t,this.fx.bloom=t>=2,this.fx.cheap=!1,this.fx.most=[8,10,24,40][t];let e=t>=3;if(!this.floorS){this.shadowOn=e;let n=this.wl;e&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=El,n.castShadow=!0,n.position.set(2.4,3.4,9),n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:16}),n.shadow.bias=-8e-4,n.shadow.normalBias=.02,n.shadow.radius=5),this.floorS=new ot(new an(13,13),new Eo({opacity:.46})),this.floorS.position.z=.003,this.floorS.receiveShadow=!0,this.floorS.visible=e,this.floorS.renderOrder=-2,this.w3.add(this.floorS)}this.shadowOn&&(this.shadowNow=e,this.floorS.visible=e,this.r.shadowMap.autoUpdate=e)}casts(t){return this.lv<2&&t.traverse(e=>{if(e.isMesh)for(let n of[].concat(e.material))n.clearcoat&&(n.clearcoat=0)}),this.shadowOn&&t.traverse(e=>{e.isMesh&&e.geometry.attributes.position.count>120&&(e.castShadow=!0)}),t}timer(t){let e=this.r.getContext();this.tq===void 0&&(this.tq=e.getExtension("EXT_disjoint_timer_query_webgl2")||null,this.ql=[],this.qn=0);let n=this.tq;if(!n)return;if(t){if(this.qn++%4||this.ql.length>3)return;let r=e.createQuery();e.beginQuery(n.TIME_ELAPSED_EXT,r),this.qo=r;return}this.qo&&(e.endQuery(n.TIME_ELAPSED_EXT),this.ql.push(this.qo),this.qo=null);let i=this.ql[0];if(i&&e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)){if(this.ql.shift(),!e.getParameter(n.GPU_DISJOINT_EXT)){let r=e.getQueryParameter(i,e.QUERY_RESULT)/1e6;r>0&&r<400&&(this.gpu=this.gpu?this.gpu+(r-this.gpu)*.15:r)}e.deleteQuery(i)}}size(t,e,n){this.w===t&&this.h===e&&this.d===n||(Object.assign(this,{w:t,h:e,d:n}),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.c.aspect=t/e,this.c.updateProjectionMatrix())}room(t){let e=this.rc||(this.rc=Object.assign(document.createElement("canvas"),{width:8,height:8})),n=e.getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,8,8);let i=n.getImageData(0,0,8,8).data,r=0,o=0,a=0;for(let h=0;h<256;h+=4)r+=i[h],o+=i[h+1],a+=i[h+2];let l=(r+o+a)/3/64/255;if(l<.004)return;let c=1/(16320*l);this.want={l:hn(.55,1.75,Math.min(1,l*1.35)),c:[hn(1,r*c,.35),hn(1,o*c,.35),hn(1,a*c,.35)]}}catch{}}eject(t,e){let n=this.shells.find(r=>r.userData.k===t&&r.userData.t>.7);if(!n)return;n.userData.t=0,n.visible=!0,n.position.copy(e.localToWorld(e.userData.port.clone())),n.quaternion.copy(e.quaternion);let i=()=>Math.random();n.userData.v=new P(70+i()*35,62+i()*30,14+i()*22),n.userData.w=new P(i()*20,14+i()*22,i()*12)}frame(t){if(this.broken)throw new Error(this.broken);let e=performance.now();this.r.info.autoReset=!1,this.r.info.reset(),this.timer(!0);let n=Math.max(.001,Math.min(.05,(t.now-this.last)/1e3||.016));this.last=t.now;let i=t.shown,r=this.gun(i),o=r.userData,a=pp[i],[l,c,h,f]=mp[i];for(let K in this.g)this.g[K].visible=K===i;this.aim=hn(this.aim,t.aiming&&t.reload<0&&t.drop<.05?1:0,1-Math.exp(-n*16));let p=qe(this.aim);t.shotAt!==this.shot&&t.shotAt>0&&(this.shot=t.shotAt,this.at=t.now,this.roll=Math.random()-.5,o.brass&&!o.bolt&&this.eject(i,r),this.late=o.bolt,this.flash.rotation.z=Math.random()*6,this.flash.userData.s=.8+Math.random()*.5);let u=t.now-(this.at||-1e9),d=u<30?u/30:Math.exp(-(u-30)/c),m=t.reload,x=(m<0?0:qe(m/.14)*(1-qe((m-.86)/.14)))+((i==="rifle"||i==="ak")&&m<0?qe(((t.now-t.glAt)/1e3-.12)/.3)*(1-qe(((t.now-t.glAt)/1e3-1.1)/.3))*.8:0),g=1-p*.85,_=t.now/1e3;this.dipTo!==void 0&&(x=this.dipTo);let b=a.hip,y=o.opt&&o.opt[Math.min(2,t.arms&&t.arms.sight?t.arms.sight(i):0)],T=[a.aim[0],a.aim[1]-(y?y.position.y+y.userData.y:o.sight),a.aim[2]];if(o.opt){for(let K of o.opt)K&&(K.visible=K===y);o.frame&&(o.frame.visible=!y),y&&y.userData.dot&&(y.userData.dot.visible=p>.35)}let M=Math.sin(_*1.1)*.12*g,v=Math.sin(_*2.2)*.1*g,w=Math.min(1,this.w/this.h/1.75);r.position.set(hn(b[0]*w,T[0],p)+M-x*2.4+d*this.roll*.4,hn(b[1],T[1],p)+v+x*(Fu[i]===void 0?5:Fu[i])-t.drop*24+d*.35*l,hn(b[2],T[2],p)+d*2.6*l-x*2),r.rotation.set(hn(b[3],0,p)+d*hn(.15,.06,p)*l+x*.34-t.drop*.9,hn(b[4],0,p)+d*this.roll*.03+x*.25,hn(b[5],0,p)+d*this.roll*.06-x*.55+t.drop*.25);let C=u<28?u/28:u<95?1-(u-28)/67:0,S=i==="pistol"&&(t.ammo===0||m>=0&&this.dry);if(m<0&&(this.dry=t.ammo===0),o.bolt&&(C=0),S&&u>28&&m<.88&&(C=1),m>=0&&!S&&(C=Math.max(C,m>.76&&m<.92?Math.sin((m-.76)/.16*Math.PI):0)),o.bolt){let K=m>=0?(m-.72)*5e3:u-330,lt=qe(K/110)*(1-qe((K-760)/110));o.slide.rotation.z=lt*1.05,C=qe((K-100)/200)*(1-qe((K-480)/240)),m<0&&this.late&&K>260&&K<700&&(this.late=!1,this.eject(i,r))}if(o.mags){let K=(GUNS[i]||{}).mag||30,lt=K>74?"75":K>59?"60":K>44?"45":"30";if(this.magId!==lt){this.magId=lt;for(let ct in o.mags)o.mags[ct].visible=ct===lt}}o.gl&&(o.gl.visible=!!(t.arms&&t.arms.gl));let R=o.sil&&GUNS[i]&&GUNS[i].sil;if(o.sil&&(o.sil.visible=!!R),o.revolver){let K=6-t.ammo;this.cyl=hn(this.cyl||0,K*Math.PI/3+(m>=0?m*Math.PI*4:0),1-Math.exp(-n*22)),o.cyl.rotation.z=this.cyl,o.slide.rotation.x=u<40?.1:u<260?hn(.1,.62,qe((u-60)/200)):.62}else if(o.bow){let K=m<0?t.ammo>0?1:0:qe((m-.25)/.45),lt=hn(-21,-2.6,K);o.str.children.forEach(ct=>{let Dt=ct.userData.x*22.4,Ee=-Dt,Xt=lt+21.8,oe=Math.hypot(Ee,Xt,1);ct.position.set(Dt/2,.1,(lt-21.8)/2),ct.scale.set(1,oe,1),ct.quaternion.setFromUnitVectors(new P(0,1,0),new P(Ee/oe,1/oe,Xt/oe))})}else if(o.knife){let K=(t.now-(t.swing||-1e9))/400,lt=K>=0&&K<1,ct=lt?qe(K/.2)*(1-qe((K-.2)/.16)):0,Dt=lt?qe((K-.2)/.26)*(1-qe((K-.6)/.4)):0;r.position.x+=ct*3.5-Dt*13,r.position.y+=ct*5+Dt*4.6,r.position.z+=ct*1.5-Dt*10,r.rotation.x+=ct*.35-Dt*.62,r.rotation.y+=Dt*.5-ct*.35,r.rotation.z+=Dt*1.15-ct*.3}else o.flint||(o.slide.position.z=C*o.travel);let D=o.mag,L=0;if(D.visible=!0,o.flint)this.ram(o,m,u,t.ammo);else if(o.bow||o.rocket)D.visible=m<0?t.ammo>0:m>(o.rocket?.4:.74),D.position.copy(this.home[i]),m>=0&&(D.position.z+=(1-qe((m-(o.rocket?.4:.74))/.22))*(o.rocket?-46:-20));else if(!(o.revolver||o.knife)){if(D.rotation.set(0,0,0),m>.12&&m<.42){let K=(m-.12)/.3;L=K*K*(i==="pistol"?24:46),D.rotation.set(K*.5,0,K*.4),D.visible=K<.97}else m>=.42&&m<.72&&(L=(1-qe((m-.42)/.28))*26);D.position.copy(this.home[i]).addScaledVector(o.magDir,L)}r.updateMatrixWorld(!0);let U=r.localToWorld(new P(0,0,o.muzzle-1)),z=this.flash,k=u<48&&h>0&&!R;z.visible=k,this.fire.intensity=k?f*(1-u/60):0,k&&(z.position.copy(U),z.scale.setScalar(h*z.userData.s*(.7+u/90)*hn(1,.6,p)),z.quaternion.copy(this.c.quaternion),z.rotateZ(this.roll*6),this.fire.position.copy(U).add(new P(0,2.5,3)));for(let K of this.shells){let lt=K.userData;if(lt.t>.7){K.visible=!1;continue}lt.t+=n,lt.v.y-=380*n,K.position.addScaledVector(lt.v,n),K.rotation.x+=lt.w.x*n,K.rotation.y+=lt.w.y*n,K.rotation.z+=lt.w.z*n}if(t.video&&(!this.want||t.now-this.roomAt>1500&&!this.fx.live)&&(this.roomAt=t.now,this.room(t.video)),this.want){let K=this.want,lt=1-Math.exp(-n*3);this.lit=hn(this.lit||1,K.l,lt),this.s.environmentIntensity=this.lit*1.25,this.sun.intensity=this.lit*2,this.sun.color.setRGB(...K.c)}r.visible=!0,this.arms.frame(i,r,o,t,m,u,n),this.r.clear();let B=t.arms,$=0,X={hand:0,gl:0,rocket:0},tt=B&&B.cam&&B.camp&&this.foesOk&&B.camp.on;if(B&&B.cam)for(let K of B.nades){$++;let lt=this.nade(X[K.k||"hand"]++,K.k||"hand");lt.position.set(...K.at),lt.quaternion.set(...K.q),lt.visible=!0}for(let K in X)for(let lt=X[K];lt<this.nades[K].length;lt++)this.nades[K][lt].visible=!1;tt?this.drawFoes(B.camp):this.foesOk&&this.drawFoes({foes:[],on:!1});let ft=B&&B.light||{dark:0,torch:0},mt=1-.93*ft.dark,Gt=B&&B.cam&&this.fx.step(t.now,n,B,tt?B.camp:null,Math.min(1,.3+.45*(this.lit||1))*mt);if($||tt||Gt){let K=B.cam,lt=this.wc;lt.fov=Math.atan(this.h/2/K.f)*360/Math.PI,lt.aspect=this.w/this.h,lt.updateProjectionMatrix(),lt.position.set(0,0,K.eye),lt.quaternion.setFromRotationMatrix(new kt().makeBasis(new P(...K.right),new P(...K.up),new P(...K.fwd).negate())),this.w3.environmentIntensity=(this.lit||1)*1.3*mt,this.wl.intensity=2.2*mt;let ct=this.fx.spot;ct.intensity=ft.torch?26:0,ft.torch&&(ct.position.set(0,0,K.eye-.12),ct.target.position.set(K.fwd[0]*5,K.fwd[1]*5,K.eye+K.fwd[2]*5)),this.r.render(this.w3,lt),Gt&&this.fx.render(lt,this.w*this.d,this.h*this.d),this.r.clearDepth()}mt<1?(this.s.environmentIntensity*=mt+.12,this.sun.intensity*=mt):this.dimmed&&(this.s.environmentIntensity=(this.lit||1)*1.25,this.sun.intensity=(this.lit||1)*2),this.dimmed=mt<1,r.visible=!t.scoped,this.r.render(this.s,this.c);let J=U.project(this.c);this.muz=[(J.x+1)/2*this.w,(1-J.y)/2*this.h],this.timer(!1),this.calls=this.r.info.render.calls,this.tris=this.r.info.render.triangles;let pt=performance.now()-e;this.cpu=this.cpu?this.cpu+(pt-this.cpu)*.1:pt}ram(t,e,n,i){let r=t.mag,o=this.home.flint;r.rotation.set(0,0,0),r.position.copy(o);let a=.95,l=i>0?0:1;if(n<60&&(l=Math.min(1,n/35)),e>=0){l=1-qe((e-.92)/.05);let c=qe((e-.3)/.08)*(1-qe((e-.84)/.07));if(c>0){let h=(e-.4)/.42,f=h>0&&h<1?Math.abs(Math.sin(h*Math.PI*4))*(.55+.45*Math.min(1,h*1.5)):0;r.position.set(0,hn(o.y,0,qe(c*1.6-.6)),o.z-c*27+f*21)}}t.slide.rotation.x=-l*a+.12,t.friz.rotation.x=-(e>=0&&e<.9||n<5e3&&i===0?1:0)*.9}};function Bu(){let s=window.drawGun,t=document.createElement("canvas"),e=window.ARSENAL&&ARSENAL.camp,n=!e&&document.getElementById("boom")||document.getElementById("cam");t.id="gun3d",t.style.cssText="pointer-events:none;display:none",n.after(t);let i,r=0,o=0,a=()=>window.ARSENAL&&ARSENAL.level?ARSENAL.level():2,l=()=>Math.min(window.devicePixelRatio||1,[1,1,1.5,2][a()]),c=1,h=l(),f=16.7,p=0,u=0,d=0,m=_=>{let b=window.ARSENAL||{},y=_-o;if(o&&y>0&&y<250&&(f+=(y-f)*.08),o=_,window.GUNS3D_SOFT||_-p<500)return;p=_;let T=16.7*(b.every||1),M=i.gpu||0,v=(b.heat||0)>=2,w=v?.8:1;if(f>T*1.17||M>14.5*(b.every||1)){if(u=0,c>.61)c=Math.max(.6,c-(f>T*1.5?.2:.1)),f=T;else if(++d>6&&(d=0,b.lower&&b.lower())){if(!i)return;c=1,f=T}}else d=0,c>w?c=w:f<T*1.06&&(!M||M<10.5)&&c<w?++u>7&&(u=0,c=Math.min(w,c+.1)):u=0;let S=Math.round(l()*c*100)/100;S!==h&&(h=S),i.scale=c},x=_=>{console.warn("3D-\u043E\u0440\u0443\u0436\u0438\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E: "+_),window.guns3d="off: "+_,drawGun=s,t.remove(),window.guns3dStop=null;try{i&&i.r.dispose()}catch{}i=null};try{i=new Ou(t)}catch(_){x(_.message||_);return}t.addEventListener("webglcontextlost",_=>{_.preventDefault(),x("\u0433\u0440\u0430\u0444\u0438\u043A\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430")}),i.level(a()),window.guns3d="on",window.guns3dView=i,window.guns3dStop=x;let g=window.ARSENAL;g?i.prep(g.kit):i.prep(["pistol","rifle"]),drawGun=_=>{let b=switchPose(_),y=reloadUntil?Math.max(0,Math.min(1,1-(reloadUntil-_)/GUNS[reloadGun].reload)):-1;r=_,t.style.display&&(t.style.display="",o=0),i.level(a()),i.size(W,H,h);try{i.frame({now:_,gun,shown:b.gun||gun,drop:b.drop,reload:y,aiming,ammo:ammo[b.gun||gun],shotAt:lastShot,arms:window.ARSENAL,swing:window.ARSENAL&&ARSENAL.swing?ARSENAL.swing():0,nadeAt:window.ARSENAL&&ARSENAL.nadeAt?ARSENAL.nadeAt():-1e9,glAt:window.ARSENAL&&ARSENAL.glAt?ARSENAL.glAt():-1e9,scoped:window.ARSENAL&&ARSENAL.scoped,video:window.EYE?window.CAMERA_STILL||null:video.readyState>1?video:null})}catch(T){x(T.message||T);return}m(_)},(function _(b){i&&(b-r>150&&!t.style.display&&(t.style.display="none"),requestAnimationFrame(_))})(0)}/[?&]soft/.test(location.search)&&(window.GUNS3D_SOFT=1);window.guns3dAgain=()=>{window.guns3d==="on"&&(guns3dStop("\u0434\u0440\u0443\u0433\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C"),Bu())};window.guns3dStart=()=>{window.guns3d!=="on"&&Bu()};typeof drawGun=="function"&&setTimeout(()=>{window.ARSENAL&&ARSENAL.lite?window.guns3d="off: \u043B\u0451\u0433\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430":Bu()},250);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
