(()=>{var zd=0,Ph=1,kd=2;var Do=1,Al=2,Er=3,as=0,nn=1,Oe=2,Rs=0,Cr=1,Is=2,Lh=3,Dh=4,El=5;var Ps=100,Gd=101,Vd=102,Hd=103,Wd=104,qd=200,No=201,Xd=202,Yd=203,Nh=204,Rr=205,Zd=206,Jd=207,Kd=208,$d=209,Qd=210,jd=211,tf=212,ef=213,nf=214,Wa=0,qa=1,Xa=2,lr=3,Ya=4,Za=5,Ja=6,Ka=7,Cl=0,sf=1,rf=2,Bn=0,Uh=1,Fh=2,Oh=3,Uo=4,Bh=5,zh=6,kh=7,xh="attached",of="detached",Gh=300,Hi=301,ls=302,Fo=303,Oo=304,ii=1e3,gi=1001,$a=1002,ke=1003,Rl=1004;var Vh=1005;var en=1006,af=1007;var Wi=1008;var an=1009,Hh=1010,Wh=1011,Ir=1012,Il=1013,oi=1014,_n=1015,wn=1016,Pl=1017,Ll=1018,Ls=1020,qh=35902,Xh=35899,Yh=1021,Zh=1022,Zn=1023,xi=1026,Mi=1027,Pr=1028,Dl=1029,cs=1030,Nl=1031;var Ul=1033,Bo=33776,zo=33777,ko=33778,Go=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Vl=37496,Hl=37488,Wl=37489,Vo=37490,ql=37491,Xl=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,$l=37813,Ql=37814,jl=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,Ho=36285,uc=36286;var io=2300,Qa=2301,Va=2302,_h=2303,vh=2400,yh=2401,Mh=2402;var lf=3200;var Wo=0,cf=1,qi="",Fe="srgb",so="srgb-linear",ro="linear",Ae="srgb";var Ha=7680;var hf=519,uf=512,df=513,ff=514,Jh=515,pf=516,mf=517,Kh=518,$h=519,Qh=35044;var jh="300 es",Hn=2e3,cr=2001;function pp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var mp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(mp.Float16Array=Float16Array);function gp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function gf(){let s=oo("canvas");return s.style.display="block",s}var Yu={},hr=null;function ao(...s){let t="THREE."+s.shift();hr?hr("log",t,...s):console.log(t,...s)}function xf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Zt(...s){s=xf(s);let t="THREE."+s.shift();if(hr)hr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function $t(...s){s=xf(s);let t="THREE."+s.shift();if(hr)hr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Wn(...s){let t=s.join(" ");t in Yu||(Yu[t]=!0,Zt(...s))}function _f(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vf={[Wa]:Wa,[Xa]:Ja,[Ya]:Ya,[lr]:Za,[qa]:qa,[Ja]:Xa,[Ka]:Ka,[Za]:lr},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,lo=180/Math.PI;function Xi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function xp(s,t){return(s%t+t)%t}function Gc(s,t,e){return(1-e)*s+e*t}function dc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Mf(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ru=class ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var at=ru,De=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],m=n[i+3],f=r[o+0],u=r[o+1],d=r[o+2],p=r[o+3];if(m!==p||l!==f||c!==u||h!==d){let g=l*f+c*u+h*d+m*p;g<0&&(f=-f,u=-u,d=-d,p=-p,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);x=Math.sin(x*_)/M,a=Math.sin(a*_)/M,l=l*x+f*a,c=c*x+u*a,h=h*x+d*a,m=m*x+p*a}else{l=l*x+f*a,c=c*x+u*a,h=h*x+d*a,m=m*x+p*a;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],m=r[o],f=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*m+l*u-c*f,t[e+1]=l*d+h*f+c*m-a*u,t[e+2]=c*d+h*u+a*f-l*m,t[e+3]=h*d-a*m-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),m=a(r/2),f=l(n/2),u=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*m+c*u*d,this._y=c*u*m-f*h*d,this._z=c*h*d+f*u*m,this._w=c*h*m-f*u*d;break;case"YXZ":this._x=f*h*m+c*u*d,this._y=c*u*m-f*h*d,this._z=c*h*d-f*u*m,this._w=c*h*m+f*u*d;break;case"ZXY":this._x=f*h*m-c*u*d,this._y=c*u*m+f*h*d,this._z=c*h*d+f*u*m,this._w=c*h*m-f*u*d;break;case"ZYX":this._x=f*h*m-c*u*d,this._y=c*u*m+f*h*d,this._z=c*h*d-f*u*m,this._w=c*h*m+f*u*d;break;case"YZX":this._x=f*h*m+c*u*d,this._y=c*u*m+f*h*d,this._z=c*h*d-f*u*m,this._w=c*h*m-f*u*d;break;case"XZY":this._x=f*h*m-c*u*d,this._y=c*u*m-f*h*d,this._z=c*h*d+f*u*m,this._w=c*h*m+f*u*d;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],f=n+a+m;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=i+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var P=ou,Vc=new P,Zu=new De,au=class au{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],u=n[5],d=n[8],p=i[0],g=i[3],x=i[6],_=i[1],M=i[4],b=i[7],w=i[2],y=i[5],v=i[8];return r[0]=o*p+a*_+l*w,r[3]=o*g+a*M+l*y,r[6]=o*x+a*b+l*v,r[1]=c*p+h*_+m*w,r[4]=c*g+h*M+m*y,r[7]=c*x+h*b+m*v,r[2]=f*p+u*_+d*w,r[5]=f*g+u*M+d*y,r[8]=f*x+u*b+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,f=a*l-h*r,u=c*r-o*l,d=e*m+n*f+i*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return t[0]=m*p,t[1]=(i*c-h*n)*p,t[2]=(a*n-i*o)*p,t[3]=f*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-a*e)*p,t[6]=u*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var te=au,Hc=new te,Ju=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ku=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _p(){let s={enabled:!0,workingColorSpace:so,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[so]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Ju,fromXYZ:Ku,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),s}var xe=_p();function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ar(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Hs,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hs===void 0&&(Hs=oo("canvas")),Hs.width=t.width,Hs.height=t.height;let i=Hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wc(i[o].image)):r.push(Wc(i[o]))}else r=Wc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}var yp=0,qc=new P,bn=class s extends _i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=gi,i=gi,r=en,o=Wi,a=Zn,l=an,c=s.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Xi(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ii:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ii:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Gh;bn.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],m=l[8],f=l[1],u=l[5],d=l[9],p=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-p)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+p)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(u+1)/2,w=(x+1)/2,y=(h+f)/4,v=(m+p)/4,T=(d+g)/4;return M>b&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=v/n):b>w?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=y/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=T/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-d)*(g-d)+(m-p)*(m-p)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(m-p)/_,this.z=(f-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var Se=lu,tl=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},co=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dr=class extends bn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,n,i,r,o,a,l,c,h,m,f,u,d,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,m,f,u,d,p,g)}set(t,e,n,i,r,o,a,l,c,h,m,f,u,d,p,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=m,x[14]=f,x[3]=u,x[7]=d,x[11]=p,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),o=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*m,d=a*h,p=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=u+d*c,e[5]=f-p*c,e[9]=-a*l,e[2]=p-f*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*m,d=c*h,p=c*m;e[0]=f+p*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=p+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*m,d=c*h,p=c*m;e[0]=f-p*a,e[4]=-o*m,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=p-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*m,d=a*h,p=a*m;e[0]=l*h,e[4]=d*c-u,e[8]=f*c+p,e[1]=l*m,e[5]=p*c+f,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,d=a*l,p=a*c;e[0]=l*h,e[4]=p-f*m,e[8]=d*m+u,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*m+d,e[10]=f-p*m}else if(t.order==="XZY"){let f=o*l,u=o*c,d=a*l,p=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=f*m+p,e[5]=o*h,e[9]=u*m-d,e[2]=d*m-u,e[6]=a*h,e[10]=p*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,Sp)}lookAt(t,e,n){let i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ki.crossVectors(n,Pn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ki.crossVectors(n,Pn)),Ki.normalize(),la.crossVectors(Pn,Ki),i[0]=Ki.x,i[4]=la.x,i[8]=Pn.x,i[1]=Ki.y,i[5]=la.y,i[9]=Pn.y,i[2]=Ki.z,i[6]=la.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],u=n[13],d=n[2],p=n[6],g=n[10],x=n[14],_=n[3],M=n[7],b=n[11],w=n[15],y=i[0],v=i[4],T=i[8],R=i[12],S=i[1],C=i[5],D=i[9],L=i[13],U=i[2],z=i[6],k=i[10],B=i[14],$=i[3],X=i[7],tt=i[11],dt=i[15];return r[0]=o*y+a*S+l*U+c*$,r[4]=o*v+a*C+l*z+c*X,r[8]=o*T+a*D+l*k+c*tt,r[12]=o*R+a*L+l*B+c*dt,r[1]=h*y+m*S+f*U+u*$,r[5]=h*v+m*C+f*z+u*X,r[9]=h*T+m*D+f*k+u*tt,r[13]=h*R+m*L+f*B+u*dt,r[2]=d*y+p*S+g*U+x*$,r[6]=d*v+p*C+g*z+x*X,r[10]=d*T+p*D+g*k+x*tt,r[14]=d*R+p*L+g*B+x*dt,r[3]=_*y+M*S+b*U+w*$,r[7]=_*v+M*C+b*z+w*X,r[11]=_*T+M*D+b*k+w*tt,r[15]=_*R+M*L+b*B+w*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],f=t[10],u=t[14],d=t[3],p=t[7],g=t[11],x=t[15],_=l*u-c*f,M=a*u-c*m,b=a*f-l*m,w=o*u-c*h,y=o*f-l*h,v=o*m-a*h;return e*(p*_-g*M+x*b)-n*(d*_-g*w+x*y)+i*(d*M-p*w+x*v)-r*(d*b-p*y+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],f=t[10],u=t[11],d=t[12],p=t[13],g=t[14],x=t[15],_=e*a-n*o,M=e*l-i*o,b=e*c-r*o,w=n*l-i*a,y=n*c-r*a,v=i*c-r*l,T=h*p-m*d,R=h*g-f*d,S=h*x-u*d,C=m*g-f*p,D=m*x-u*p,L=f*x-u*g,U=_*L-M*D+b*C+w*S-y*R+v*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/U;return t[0]=(a*L-l*D+c*C)*z,t[1]=(i*D-n*L-r*C)*z,t[2]=(p*v-g*y+x*w)*z,t[3]=(f*y-m*v-u*w)*z,t[4]=(l*S-o*L-c*R)*z,t[5]=(e*L-i*S+r*R)*z,t[6]=(g*b-d*v-x*M)*z,t[7]=(h*v-f*b+u*M)*z,t[8]=(o*D-a*S+c*T)*z,t[9]=(n*S-e*D-r*T)*z,t[10]=(d*y-p*b+x*_)*z,t[11]=(m*b-h*y-u*_)*z,t[12]=(a*R-o*C-l*T)*z,t[13]=(e*C-n*R+i*T)*z,t[14]=(p*M-d*w-g*_)*z,t[15]=(h*w-m*M+f*_)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,f=r*c,u=r*h,d=r*m,p=o*h,g=o*m,x=a*m,_=l*c,M=l*h,b=l*m,w=n.x,y=n.y,v=n.z;return i[0]=(1-(p+x))*w,i[1]=(u+b)*w,i[2]=(d-M)*w,i[3]=0,i[4]=(u-b)*y,i[5]=(1-(f+x))*y,i[6]=(g+_)*y,i[7]=0,i[8]=(d+M)*v,i[9]=(g-_)*v,i[10]=(1-(f+p))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ws.set(i[0],i[1],i[2]).length(),a=Ws.set(i[4],i[5],i[6]).length(),l=Ws.set(i[8],i[9],i[10]).length();r<0&&(o=-o),jn.copy(this);let c=1/o,h=1/a,m=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=m,jn.elements[9]*=m,jn.elements[10]*=m,e.setFromRotationMatrix(jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Hn,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-i),f=(e+t)/(e-t),u=(n+i)/(n-i),d,p;if(l)d=r/(o-r),p=o*r/(o-r);else if(a===Hn)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===cr)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Hn,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-i),f=-(e+t)/(e-t),u=-(n+i)/(n-i),d,p;if(l)d=1/(o-r),p=o/(o-r);else if(a===Hn)d=-2/(o-r),p=-(o+r)/(o-r);else if(a===cr)d=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};wl.prototype.isMatrix4=!0;var Gt=wl,Ws=new P,jn=new Gt,Mp=new P(0,0,0),Sp=new P(1,1,1),Ki=new P,la=new P,Pn=new P,$u=new Gt,Qu=new De,qn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],m=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $u.makeRotationFromQuaternion(t),this.setFromRotationMatrix($u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qu.setFromEuler(this),this.setFromQuaternion(Qu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,ju=new P,qs=new De,Ri=new Gt,ca=new P,Vr=new P,Tp=new P,wp=new De,td=new P(1,0,0),ed=new P(0,1,0),nd=new P(0,0,1),id={type:"added"},Ap={type:"removed"},Xs={type:"childadded",child:null},Xc={type:"childremoved",child:null},Yc=!0,Zc=!0,Je=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new qn,n=new De,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new te}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Yc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(td,t)}rotateY(t){return this.rotateOnAxis(ed,t)}rotateZ(t){return this.rotateOnAxis(nd,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(td,t)}translateY(t){return this.translateOnAxis(ed,t)}translateZ(t){return this.translateOnAxis(nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Vr,ca,this.up):Ri.lookAt(ca,Vr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),qs.setFromRotationMatrix(Ri),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(id),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ap),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(id),Xs.child=t,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),f=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=t}};Je.DEFAULT_UP=new P(0,1,0);var Pt=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let p of t.hand.values()){let g=e.getJointPose(p,n),x=this._getHandJoint(c,p);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),u=.02,d=.005;c.inputState.pinching&&f>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},ys={h:0,s:0,l:0};function Jc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=xp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return xe.workingToColorSpace(gn.copy(this),t),Math.round(ce(gn.r*255,0,255))*65536+Math.round(ce(gn.g*255,0,255))*256+Math.round(ce(gn.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(i-r)/m+(i<r?6:0);break;case i:l=(r-n)/m+2;break;case r:l=(n-i)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Fe){xe.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(ys),ti.s===0&&(ti.h=ys.h),ys.s===0&&(ys.h=ti.h);let n=Gc(ti.h,ys.h,e),i=Gc(ti.s,ys.s,e),r=Gc(ti.l,ys.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Jt;Jt.NAMES=Sf;var Xn=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new P,Ii=new P,Kc=new P,Pi=new P,Ys=new P,Zs=new P,sd=new P,$c=new P,Qc=new P,jc=new P,th=new Se,eh=new Se,nh=new Se,pr=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ei.subVectors(i,e),Ii.subVectors(n,e),Kc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ii),l=ei.dot(Kc),c=Ii.dot(Ii),h=Ii.dot(Kc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,u=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(nh,r.z),o}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),Ii.subVectors(t,e),ei.cross(Ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ei.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ys.subVectors(i,n),Zs.subVectors(r,n),$c.subVectors(t,n);let l=Ys.dot($c),c=Zs.dot($c);if(l<=0&&c<=0)return e.copy(n);Qc.subVectors(t,i);let h=Ys.dot(Qc),m=Zs.dot(Qc);if(h>=0&&m<=h)return e.copy(i);let f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Ys,o);jc.subVectors(t,r);let u=Ys.dot(jc),d=Zs.dot(jc);if(d>=0&&u<=d)return e.copy(r);let p=u*c-l*d;if(p<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Zs,a);let g=h*d-u*m;if(g<=0&&m-h>=0&&u-d>=0)return sd.subVectors(r,i),a=(m-h)/(m-h+(u-d)),e.copy(i).addScaledVector(sd,a);let x=1/(g+p+f);return o=p*x,a=f*x,e.copy(n).addScaledVector(Ys,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ha.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(t.matrixWorld),this.union(ha)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),ua.subVectors(this.max,Hr),Js.subVectors(t.a,Hr),Ks.subVectors(t.b,Hr),$s.subVectors(t.c,Hr),!ih(Cp,Js,Ks,$s,ua)))return!1;$i.subVectors(Ks,Js),Qi.subVectors($s,Ks),Ms.subVectors(Js,$s);let e=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-Ms.y,Ms.x,0];return ih(e,Js,Ks,$s,ua)?(da.crossVectors($i,Qi),e=[da.x,da.y,da.z],ih(e,Js,Ks,$s,ua)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new P,new P,new P,new P,new P,new P,new P,new P],ni=new P,ha=new si,Js=new P,Ks=new P,$s=new P,$i=new P,Qi=new P,Ms=new P,Hr=new P,ua=new P,da=new P,Ss=new P,Cp=[1,0,0,0,1,0,0,0,1];function ih(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ss.fromArray(s,r);let a=i.x*Math.abs(Ss.x)+i.y*Math.abs(Ss.y)+i.z*Math.abs(Ss.z),l=t.dot(Ss),c=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new P,fa=new at,Rp=0,se=class extends _i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fa.fromBufferAttribute(this,e),fa.applyMatrix3(t),this.setXY(e,fa.x,fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mf(t,this.array)}};var ws=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var As=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ip=new si,Wr=new P,sh=new P,Dn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ip.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Wr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(sh)),this.expandByPoint(Wr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pp=0,Vn=new Gt,rh=new Je,Qs=new P,Ln=new si,qr=new si,pi=new P,pa=new P,ma=new P,ne=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?As:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,Ln.min),ma.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(pa.addVectors(Ln.min,qr.min),ma.addVectors(Ln.max,qr.max),Ln.expandByPoint(pa),Ln.expandByPoint(ma)):(Ln.expandByPoint(qr.min),Ln.expandByPoint(qr.max))}Ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),pi.add(Qs)),i=Math.max(i,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new se(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new P,l[R]=new P;let h=new P,m=new P,f=new P,u=new at,d=new at,p=new at,g=new P,x=new P;function _(R,S,C){c[R]=c[S]=c[C]=1,h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,S),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,C),m.sub(h),f.sub(h),d.sub(u),p.sub(u);let D=1/(d.x*p.y-p.x*d.y);isFinite(D)&&(g.copy(m).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(D),x.copy(f).multiplyScalar(d.x).addScaledVector(m,-p.x).multiplyScalar(D),a[R].add(g),a[S].add(g),a[C].add(g),l[R].add(x),l[S].add(x),l[C].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,S=M.length;R<S;++R){let C=M[R],D=C.start,L=C.count;for(let U=D,z=Math.min(t.count,D+L);U<z;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new P,w=new P,y=new P,v=new P;function T(R){y.fromBufferAttribute(i,R),v.copy(y);let S=a[R];b.copy(S),b.sub(y.multiplyScalar(y.dot(S))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),w.crossVectors(v,S);let D=w.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,D)}for(let R=0,S=n.count;R<S;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,m=new P;if(t)for(let f=0,u=t.count;f<u;f+=3){let d=t.getX(f+0),p=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,g),h.subVectors(o,r),m.subVectors(i,r),h.cross(m),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),m.subVectors(i,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,f=new c.constructor(l.length*h),u=0,d=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?u=l[p]*a.data.stride+a.offset:u=l[p]*h;for(let x=0;x<h;x++)f[d++]=c[u++]}return new se(f,h,m)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){let u=c[m];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let f=0,u=m.length;f<u;f++)h.push(m[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Xi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Sn=new P,mr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?fc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mf(t,this.data.array)}},oh=new P,Lp=new P,Dp=new te,Rn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=oh.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(oh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dp.getNormalMatrix(t),i=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Np=0,Yn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Cr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Rr,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},gr=class extends Yn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js,Xr=new P,tr=new P,er=new P,nr=new at,Yr=new at,bf=new Gt,ga=new P,Zr=new P,xa=new P,od=new at,ah=new at,ad=new at,fo=class extends Je{constructor(t=new gr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ne;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new uo(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new mr(n,3,0,!1)),js.setAttribute("uv",new mr(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new at(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),bf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;_a(ga.set(-.5,-.5,0),er,o,tr,i,r),_a(Zr.set(.5,-.5,0),er,o,tr,i,r),_a(xa.set(.5,.5,0),er,o,tr,i,r),od.set(0,0),ah.set(1,0),ad.set(1,1);let a=t.ray.intersectTriangle(ga,Zr,xa,!1,Xr);if(a===null&&(_a(Zr.set(-.5,.5,0),er,o,tr,i,r),ah.set(0,1),a=t.ray.intersectTriangle(ga,xa,Zr,!1,Xr),a===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:pr.getInterpolation(Xr,ga,Zr,xa,od,ah,ad,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _a(s,t,e,n,i,r){nr.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Yr.x=r*nr.x-i*nr.y,Yr.y=i*nr.x+r*nr.y):Yr.copy(nr),s.copy(t),s.x+=Yr.x,s.y+=Yr.y,s.applyMatrix4(bf)}var Di=new P,lh=new P,va=new P,ya=new P,xr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){lh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),ya.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=ya.dot(this.direction),l=-ya.dot(va),c=ya.lengthSq(),h=Math.abs(1-o*o),m,f,u,d;if(h>0)if(m=o*l-a,f=o*a-l,d=r*h,m>=0)if(f>=-d)if(f<=d){let p=1/h;m*=p,f*=p,u=m*(m+o*f+2*a)+f*(o*m+f+2*l)+c}else f=r,m=Math.max(0,-(o*f+a)),u=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(o*f+a)),u=-m*m+f*(f+2*l)+c;else f<=-d?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c):f<=d?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),u=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(lh).addScaledVector(va,f),u}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),m>=0?(a=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,f=t.y-o.y,u=t.z-o.z,d=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,M=n.z-o.z,b=Math.abs(l),w=Math.abs(c),y=Math.abs(h),v,T,R,S,C,D,L,U,z,k,B,$;if(b>=w&&b>=y?(R=l,D=m,z=d,$=x,l>=0?(v=c,T=h,S=f,C=u,L=p,U=g,k=_,B=M):(v=h,T=c,S=u,C=f,L=g,U=p,k=M,B=_)):w>=y?(R=c,D=f,z=p,$=_,c>=0?(v=h,T=l,S=u,C=m,L=g,U=d,k=M,B=x):(v=l,T=h,S=m,C=u,L=d,U=g,k=x,B=M)):(R=h,D=u,z=g,$=M,h>=0?(v=l,T=c,S=m,C=f,L=d,U=p,k=x,B=_):(v=c,T=l,S=f,C=m,L=p,U=d,k=_,B=x)),R===0)return null;let X=v/R,tt=T/R,dt=1/R,mt=S-X*D,kt=C-tt*D,K=L-X*z,Y=U-tt*z,rt=k-X*$,vt=B-tt*$,ft=rt*Y-vt*K,Ot=mt*vt-kt*rt,Ee=K*kt-Y*mt;if(i){if(ft<0||Ot<0||Ee<0)return null}else if((ft<0||Ot<0||Ee<0)&&(ft>0||Ot>0||Ee>0))return null;let Xt=ft+Ot+Ee;if(Xt===0)return null;let ue=dt*(ft*D+Ot*z+Ee*$);return(Xt>0?ue<0:ue>0)?null:this.at(ue/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new Gt,bs=new xr,Ma=new Dn,cd=new P,Sa=new P,ba=new P,Ta=new P,hd=new P,ud=new P,dd=new P,wa=new at,Aa=new at,Ea=new at,ch=new Se,Ca=new Se,fd=new P,Ra=new P,lt=class extends Je{constructor(t=new ne,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ca.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(ch.fromBufferAttribute(o[c],e),a?Ca.addScaledVector(ch,m):Ca.addScaledVector(ch.sub(n),m))}n.add(Ca)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Ma.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Ma,cd)===null||bs.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),bs.copy(t.ray).applyMatrix4(ld),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,p=f.length;d<p;d++){let g=f[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,w=M;b<w;b+=3){let y=a.getX(b),v=a.getX(b+1),T=a.getX(b+2);i=Ia(this,x,t,n,c,h,m,y,v,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let g=d,x=p;g<x;g+=3){let _=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);i=Ia(this,o,t,n,c,h,m,_,M,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,p=f.length;d<p;d++){let g=f[d],x=o[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let b=_,w=M;b<w;b+=3){let y=b,v=b+1,T=b+2;i=Ia(this,x,t,n,c,h,m,y,v,T),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let d=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let g=d,x=p;g<x;g+=3){let _=g,M=g+1,b=g+2;i=Ia(this,o,t,n,c,h,m,_,M,b),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Up(s,t,e,n,i,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===as,a),l===null)return null;Ra.copy(a),Ra.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ra);return c<e.near||c>e.far?null:{distance:c,point:Ra.clone(),object:s}}function Ia(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,Sa),s.getVertexAttribute("position",l,ba),s.getVertexAttribute("position",c,Ta);let h=Up(s,t,e,n,Sa,ba,Ta,fd);if(h){let m=new P;pr.getBarycoord(fd,Sa,ba,Ta,m),i&&(s.getVertexAttribute("uv",a,wa),s.getVertexAttribute("uv",l,Aa),s.getVertexAttribute("uv",c,Ea),h.uv=new at().addScaledVector(wa,m.x).addScaledVector(Aa,m.y).addScaledVector(Ea,m.z)),r&&(s.getVertexAttribute("uv1",a,wa),s.getVertexAttribute("uv1",l,Aa),s.getVertexAttribute("uv1",c,Ea),h.uv1=new at().addScaledVector(wa,m.x).addScaledVector(Aa,m.y).addScaledVector(Ea,m.z)),o&&(s.getVertexAttribute("normal",a,hd),s.getVertexAttribute("normal",l,ud),s.getVertexAttribute("normal",c,dd),h.normal=new P().addScaledVector(hd,m.x).addScaledVector(ud,m.y).addScaledVector(dd,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};pr.getNormal(Sa,ba,Ta,f.normal),h.face=f,h.barycoord=m}return h}var Jr=new Se,pd=new Se,md=new Se,gd=new Se,Kr=new Se,Pa=new P,hh=new Dn,xd=new Gt,uh=new xr,po=class extends lt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingBox.expandByPoint(Pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Dn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Pa),this.boundingSphere.expandByPoint(Pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(i),t.ray.intersectsSphere(hh)!==!1&&(xd.copy(i).invert(),uh.copy(t.ray).applyMatrix4(xd),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,uh)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Kr),n.x=Kr.x,n.y=Kr.y,n.z=Kr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Se,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===xh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===of?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;pd.fromBufferAttribute(i.attributes.skinIndex,t),md.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(Jr.copy(e),e.set(0,0,0,0)):(Jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=md.getComponent(r);if(o!==0){let a=pd.getComponent(r);gd.copy(Jr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(gd,o)}}return e.isVector4&&(e.w=Jr.w),e.applyMatrix4(this.bindMatrixInverse)}},_r=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends bn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=ke,h=ke,m,f){super(null,o,a,l,c,h,i,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_d=new Gt,Fp=new Gt,mo=class s{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Fp;_d.multiplyMatrices(a,e[r]),_d.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ts(e,t,t,Zn,_n);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(Zt("Skeleton: No bone found with UUID:",r),o=new _r),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Fi=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ir=new Gt,vd=new Gt,La=[],yd=new si,Op=new Gt,$r=new lt,Qr=new Dn,Nn=class extends lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Op)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),yd.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(yd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Qr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ir),vd.multiplyMatrices(n,ir),$r.matrixWorld=vd,$r.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,e.push(l)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(i*this.count),i,this.count,Pr,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Dn,Bp=new at(.5,.5),Da=new P,es=class{constructor(t=new Rn,e=new Rn,n=new Rn,i=new Rn,r=new Rn,o=new Rn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],u=r[7],d=r[8],p=r[9],g=r[10],x=r[11],_=r[12],M=r[13],b=r[14],w=r[15];if(i[0].setComponents(c-o,u-h,x-d,w-_).normalize(),i[1].setComponents(c+o,u+h,x+d,w+_).normalize(),i[2].setComponents(c+a,u+m,x+p,w+M).normalize(),i[3].setComponents(c-a,u-m,x-p,w-M).normalize(),n)i[4].setComponents(l,f,g,b).normalize(),i[5].setComponents(c-l,u-f,x-g,w-b).normalize();else if(i[4].setComponents(c-l,u-f,x-g,w-b).normalize(),e===Hn)i[5].setComponents(c+l,u+f,x+g,w+b).normalize();else if(e===cr)i[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=Bp.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Da.x=i.normal.x>0?t.max.x:t.min.x,Da.y=i.normal.y>0?t.max.y:t.min.y,Da.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Md=new Gt,el=class s{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new es),n[i].setFromProjectionMatrix(Md,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new es),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Oi=class extends Yn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nl=new P,il=new P,Sd=new Gt,jr=new xr,Na=new Dn,dh=new P,bd=new P,sl=class extends Je{constructor(t=new ne,e=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)nl.fromBufferAttribute(e,i-1),il.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=nl.distanceTo(il);t.setAttribute("lineDistance",new Ft(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(i),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Sd.copy(i).invert(),jr.copy(t.ray).applyMatrix4(Sd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=u,g=d-1;p<g;p+=c){let x=h.getX(p),_=h.getX(p+1),M=Ua(this,t,jr,l,x,_,p);M&&e.push(M)}if(this.isLineLoop){let p=h.getX(d-1),g=h.getX(u),x=Ua(this,t,jr,l,p,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,g=d-1;p<g;p+=c){let x=Ua(this,t,jr,l,p,p+1,p);x&&e.push(x)}if(this.isLineLoop){let p=Ua(this,t,jr,l,d-1,u,d-1);p&&e.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ua(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(nl.fromBufferAttribute(a,i),il.fromBufferAttribute(a,r),e.distanceSqToSegment(nl,il,dh,bd)>n)return;dh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(dh);if(!(c<t.near||c>t.far))return{distance:c,point:bd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Td=new P,wd=new P,ns=class extends sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Td.fromBufferAttribute(e,i),wd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Td.distanceTo(wd);t.setAttribute("lineDistance",new Ft(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var go=class extends bn{constructor(t=[],e=Hi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},In=class extends bn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends bn{constructor(t,e,n=oi,i,r,o,a=ke,l=ke,c,h=xi,m=1){if(h!==xi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xo=class extends Bi{constructor(t,e=oi,n=Hi,i,r,o=ke,a=ke,l,c=xi){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_o=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class s extends ne{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],f=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(m,2));function d(p,g,x,_,M,b,w,y,v,T,R){let S=b/v,C=w/T,D=b/2,L=w/2,U=y/2,z=v+1,k=T+1,B=0,$=0,X=new P;for(let tt=0;tt<k;tt++){let dt=tt*C-L;for(let mt=0;mt<z;mt++){let kt=mt*S-D;X[p]=kt*_,X[g]=dt*M,X[x]=U,c.push(X.x,X.y,X.z),X[p]=0,X[g]=0,X[x]=y>0?1:-1,h.push(X.x,X.y,X.z),m.push(mt/v),m.push(1-tt/T),B+=1}}for(let tt=0;tt<T;tt++)for(let dt=0;dt<v;dt++){let mt=f+dt+z*tt,kt=f+dt+z*(tt+1),K=f+(dt+1)+z*(tt+1),Y=f+(dt+1)+z*tt;l.push(mt,kt,Y),l.push(kt,K,Y),$+=6}a.addGroup(u,$,R),u+=$,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class s extends ne{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,m=Math.PI/2*t,f=e,u=2*m+f,d=n*2+r,p=i+1,g=new P,x=new P;for(let _=0;_<=d;_++){let M=0,b=0,w=0,y=0;if(_<=n){let R=_/n,S=R*Math.PI/2;b=-h-t*Math.cos(S),w=t*Math.sin(S),y=-t*Math.cos(S),M=R*m}else if(_<=n+r){let R=(_-n)/r;b=-h+R*e,w=t,y=0,M=m+R*f}else{let R=(_-n-r)/n,S=R*Math.PI/2;b=h+t*Math.sin(S),w=t*Math.cos(S),y=t*Math.sin(S),M=m+f+R*m}let v=Math.max(0,Math.min(1,M/u)),T=0;_===0?T=-.5/i:_===d&&(T=.5/i);for(let R=0;R<=i;R++){let S=R/i,C=S*Math.PI*2,D=Math.sin(C),L=Math.cos(C);x.x=-w*L,x.y=b,x.z=w*D,a.push(x.x,x.y,x.z),g.set(-w*L,y,w*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+T,v)}if(_>0){let R=(_-1)*p;for(let S=0;S<i;S++){let C=R+S,D=R+S+1,L=_*p+S,U=_*p+S+1;o.push(C,D,L),o.push(D,U,L)}}}this.setIndex(o),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vi=class s extends ne{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new at;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){let u=n+m/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(a,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$e=class s extends ne{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],m=[],f=[],u=[],d=0,p=[],g=n/2,x=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ft(m,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(u,2));function _(){let b=new P,w=new P,y=0,v=(e-t)/n;for(let T=0;T<=r;T++){let R=[],S=T/r,C=S*(e-t)+t;for(let D=0;D<=i;D++){let L=D/i,U=L*l+a,z=Math.sin(U),k=Math.cos(U);w.x=C*z,w.y=-S*n+g,w.z=C*k,m.push(w.x,w.y,w.z),b.set(z,v,k).normalize(),f.push(b.x,b.y,b.z),u.push(L,1-S),R.push(d++)}p.push(R)}for(let T=0;T<i;T++)for(let R=0;R<r;R++){let S=p[R][T],C=p[R+1][T],D=p[R+1][T+1],L=p[R][T+1];(t>0||R!==0)&&(h.push(S,C,L),y+=3),(e>0||R!==r-1)&&(h.push(C,D,L),y+=3)}c.addGroup(x,y,0),x+=y}function M(b){let w=d,y=new at,v=new P,T=0,R=b===!0?t:e,S=b===!0?1:-1;for(let D=1;D<=i;D++)m.push(0,g*S,0),f.push(0,S,0),u.push(.5,.5),d++;let C=d;for(let D=0;D<=i;D++){let U=D/i*l+a,z=Math.cos(U),k=Math.sin(U);v.x=R*k,v.y=g*S,v.z=R*z,m.push(v.x,v.y,v.z),f.push(0,S,0),y.x=z*.5+.5,y.y=k*.5*S+.5,u.push(y.x,y.y),d++}for(let D=0;D<i;D++){let L=w+D,U=C+D;b===!0?h.push(U,U+1,L):h.push(U+1,U,L),T+=3}c.addGroup(x,T,b===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yr=class s extends $e{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rl=class s extends ne{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new P,b=new P,w=new P;for(let y=0;y<e.length;y+=3)u(e[y+0],M),u(e[y+1],b),u(e[y+2],w),l(M,b,w,_)}function l(_,M,b,w){let y=w+1,v=[];for(let T=0;T<=y;T++){v[T]=[];let R=_.clone().lerp(b,T/y),S=M.clone().lerp(b,T/y),C=y-T;for(let D=0;D<=C;D++)D===0&&T===y?v[T][D]=R:v[T][D]=R.clone().lerp(S,D/C)}for(let T=0;T<y;T++)for(let R=0;R<2*(y-T)-1;R++){let S=Math.floor(R/2);R%2===0?(f(v[T][S+1]),f(v[T+1][S]),f(v[T][S])):(f(v[T][S+1]),f(v[T+1][S+1]),f(v[T+1][S]))}}function c(_){let M=new P;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let _=new P;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let b=g(_)/2/Math.PI+.5,w=x(_)/Math.PI+.5;o.push(b,1-w)}d(),m()}function m(){for(let _=0;_<o.length;_+=6){let M=o[_+0],b=o[_+2],w=o[_+4],y=Math.max(M,b,w),v=Math.min(M,b,w);y>.9&&v<.1&&(M<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function u(_,M){let b=_*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function d(){let _=new P,M=new P,b=new P,w=new P,y=new at,v=new at,T=new at;for(let R=0,S=0;R<r.length;R+=9,S+=6){_.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),y.set(o[S+0],o[S+1]),v.set(o[S+2],o[S+3]),T.set(o[S+4],o[S+5]),w.copy(_).add(M).add(b).divideScalar(3);let C=g(w);p(y,S+0,_,C),p(v,S+2,M,C),p(T,S+4,b,C)}}function p(_,M,b,w){w<0&&_.x===1&&(o[M]=_.x-1),b.x===0&&b.z===0&&(o[M]=w/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new at:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Gt;for(let u=0;u<=t;u++){let d=u/t;i[u]=this.getTangentAt(d,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),m=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ce(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],u*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Un{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*m+this.aX,c=f*m+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Mr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,m){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+m)+(l-a)/m;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Ad=new P,Ed=new P,fh=new tu,ph=new tu,mh=new tu,is=class extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ed.subVectors(i[0],i[1]).add(i[0]),c=Ed);let m=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ad.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(m),u),p=Math.pow(m.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);p<1e-4&&(p=1),d<1e-4&&(d=p),g<1e-4&&(g=p),fh.initNonuniformCatmullRom(c.x,m.x,f.x,h.x,d,p,g),ph.initNonuniformCatmullRom(c.y,m.y,f.y,h.y,d,p,g),mh.initNonuniformCatmullRom(c.z,m.z,f.z,h.z,d,p,g)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,m.x,f.x,h.x,this.tension),ph.initCatmullRom(c.y,m.y,f.y,h.y,this.tension),mh.initCatmullRom(c.z,m.z,f.z,h.z,this.tension));return n.set(fh.calc(l),ph.calc(l),mh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function zp(s,t){let e=1-s;return e*e*t}function kp(s,t){return 2*(1-s)*s*t}function Gp(s,t){return s*s*t}function eo(s,t,e,n){return zp(s,t)+kp(s,e)+Gp(s,n)}function Vp(s,t){let e=1-s;return e*e*e*t}function Hp(s,t){let e=1-s;return 3*e*e*s*t}function Wp(s,t){return 3*(1-s)*s*s*t}function qp(s,t){return s*s*s*t}function no(s,t,e,n,i){return Vp(s,t)+Hp(s,e)+Wp(s,n)+qp(s,i)}var vo=class extends Un{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},al=class extends Un{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(t,i.x,r.x,o.x,a.x),no(t,i.y,r.y,o.y,a.y),no(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Un{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends Un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Un{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Un{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(eo(t,i.x,r.x,o.x),eo(t,i.y,r.y,o.y),eo(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],m=i[o>i.length-3?i.length-1:o+2];return n.set(Cd(a,l.x,c.x,h.x,m.x),Cd(a,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new at().fromArray(i))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:is,CubicBezierCurve:vo,CubicBezierCurve3:al,EllipseCurve:Mr,LineCurve:yo,LineCurve3:ll,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:cl,SplineCurve:So}),hl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Sh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},zi=class extends hl{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new yo(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Mo(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new vo(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Mr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends zi{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new zi().fromJSON(i))}return this}};function Xp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Tf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=$p(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,m=l;for(let f=e;f<i;f+=e){let u=s[f],d=s[f+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>m&&(m=d)}c=Math.max(h-a,m-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function Tf(s,t,e,n,i){let r;if(i===lm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Rd(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Rd(o/n|0,s[o],s[o+1],r);return r&&Sr(r,r.next)&&(wo(r),r=r.next),r}function Es(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||ze(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&nm(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Zp(s,n,i,r):Yp(s)){t.push(l.i,s.i,c.i),wo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Jp(Es(s),t),bo(s,t,e,n,i,r,2)):o===2&&Kp(s,t,e,n,i,r):bo(Es(s),t,e,n,i,r,1);break}}}function Yp(s){let t=s.prev,e=s,n=s.next;if(ze(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),m=Math.min(a,l,c),f=Math.max(i,r,o),u=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=m&&d.y<=u&&to(i,a,r,l,o,c,d.x,d.y)&&ze(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Zp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(ze(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,m=r.y,f=o.y,u=Math.min(a,l,c),d=Math.min(h,m,f),p=Math.max(a,l,c),g=Math.max(h,m,f),x=bh(u,d,t,e,n),_=bh(p,g,t,e,n),M=s.prevZ,b=s.nextZ;for(;M&&M.z>=x&&b&&b.z<=_;){if(M.x>=u&&M.x<=p&&M.y>=d&&M.y<=g&&M!==i&&M!==o&&to(a,h,l,m,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=u&&b.x<=p&&b.y>=d&&b.y<=g&&b!==i&&b!==o&&to(a,h,l,m,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=x;){if(M.x>=u&&M.x<=p&&M.y>=d&&M.y<=g&&M!==i&&M!==o&&to(a,h,l,m,c,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=_;){if(b.x>=u&&b.x<=p&&b.y>=d&&b.y<=g&&b!==i&&b!==o&&to(a,h,l,m,c,f,b.x,b.y)&&ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Sr(n,i)&&Af(n,e,e.next,i)&&To(n,i)&&To(i,n)&&(t.push(n.i,e.i,i.i),wo(e),wo(e.next),e=s=i),e=e.next}while(e!==s);return Es(e)}function Kp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&rm(o,a)){let l=Ef(o,a);o=Es(o,o.next),l=Es(l,l.next),bo(o,t,e,n,i,r,0),bo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function $p(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=Tf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(sm(c))}i.sort(Qp);for(let r=0;r<i.length;r++)e=jp(i[r],e);return e}function Qp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function jp(s,t){let e=tm(s,t);if(!e)return t;let n=Ef(e,s);return Es(n,n.next),Es(e,e.next)}function tm(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Sr(s,e))return e;do{if(Sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let m=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let m=Math.abs(i-e.y)/(n-e.x);To(e,s)&&(m<h||m===h&&(e.x>o.x||e.x===o.x&&em(o,e)))&&(o=e,h=m)}e=e.next}while(e!==a);return o}function em(s,t){return ze(s.prev,s,t.prev)<0&&ze(t.next,s,s.next)<0}function nm(s,t,e,n){let i=s;do i.z===0&&(i.z=bh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,im(i)}function im(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function bh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function sm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function wf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function to(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&wf(s,t,e,n,i,r,o,a)}function rm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!om(s,t)&&(To(s,t)&&To(t,s)&&am(s,t)&&(ze(s.prev,s,t.prev)||ze(s,t.prev,t))||Sr(s,t)&&ze(s.prev,s,s.next)>0&&ze(t.prev,t,t.next)>0)}function ze(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sr(s,t){return s.x===t.x&&s.y===t.y}function Af(s,t,e,n){let i=Oa(ze(s,t,e)),r=Oa(ze(s,t,n)),o=Oa(ze(e,n,s)),a=Oa(ze(e,n,t));return!!(i!==r&&o!==a||i===0&&Fa(s,e,t)||r===0&&Fa(s,n,t)||o===0&&Fa(e,s,n)||a===0&&Fa(e,t,n))}function Fa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Oa(s){return s>0?1:s<0?-1:0}function om(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function To(s,t){return ze(s.prev,s,s.next)<0?ze(s,t,s.next)>=0&&ze(s,s.prev,t)>=0:ze(s,t,s.prev)<0||ze(s,s.next,t)<0}function am(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ef(s,t){let e=Th(s.i,s.x,s.y),n=Th(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Rd(s,t,e,n){let i=Th(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Th(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var wh=class{static triangulate(t,e,n=2){return Xp(t,e,n)}},Ni=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Id(t),Pd(n,t);let o=t.length;e.forEach(Id);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Pd(n,e[l]);let a=wh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Id(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Pd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var ki=class s extends ne{constructor(t=new yi([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ft(i,3)),this.setAttribute("uv",new Ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:cm,M,b=!1,w,y,v,T;if(x){M=x.getSpacedPoints(h),b=!0,f=!1;let st=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,st),y=new P,v=new P,T=new P}f||(g=0,u=0,d=0,p=0);let R=a.extractPoints(c),S=R.shape,C=R.holes;!Ni.isClockWise(S)&&(S=S.reverse());for(let st=0,yt=C.length;st<yt;st++){let gt=C[st];Ni.isClockWise(gt)&&(C[st]=gt.reverse())}function L(st){let gt=10000000000000001e-36,Dt=st[0];for(let wt=1;wt<=st.length;wt++){let oe=wt%st.length,qt=st[oe],de=qt.x-Dt.x,me=qt.y-Dt.y,Te=de*de+me*me,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Dt.x),Math.abs(Dt.y)),qe=gt*O*O;if(Te<=qe){st.splice(oe,1),wt--;continue}Dt=qt}}L(S),C.forEach(L);let U=C.length,z=S;for(let st=0;st<U;st++){let yt=C[st];S=S.concat(yt)}function k(st,yt,gt){return yt||$t("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(yt,gt)}let B=S.length;function $(st,yt,gt){let Dt,wt,oe,qt=st.x-yt.x,de=st.y-yt.y,me=gt.x-st.x,Te=gt.y-st.y,O=qt*qt+de*de,qe=qt*Te-de*me;if(Math.abs(qe)>Number.EPSILON){let fe=Math.sqrt(O),Ce=Math.sqrt(me*me+Te*Te),xt=yt.x-de/fe,Ve=yt.y+qt/fe,Kt=gt.x-Te/Ce,ee=gt.y+me/Ce,I=((Kt-xt)*Te-(ee-Ve)*me)/(qt*Te-de*me);Dt=xt+qt*I-st.x,wt=Ve+de*I-st.y;let A=Dt*Dt+wt*wt;if(A<=2)return new at(Dt,wt);oe=Math.sqrt(A/2)}else{let fe=!1;qt>Number.EPSILON?me>Number.EPSILON&&(fe=!0):qt<-Number.EPSILON?me<-Number.EPSILON&&(fe=!0):Math.sign(de)===Math.sign(Te)&&(fe=!0),fe?(Dt=-de,wt=qt,oe=Math.sqrt(O)):(Dt=qt,wt=de,oe=Math.sqrt(O/2))}return new at(Dt/oe,wt/oe)}let X=[];for(let st=0,yt=z.length,gt=yt-1,Dt=st+1;st<yt;st++,gt++,Dt++)gt===yt&&(gt=0),Dt===yt&&(Dt=0),X[st]=$(z[st],z[gt],z[Dt]);let tt=[],dt,mt=X.concat();for(let st=0,yt=U;st<yt;st++){let gt=C[st];dt=[];for(let Dt=0,wt=gt.length,oe=wt-1,qt=Dt+1;Dt<wt;Dt++,oe++,qt++)oe===wt&&(oe=0),qt===wt&&(qt=0),dt[Dt]=$(gt[Dt],gt[oe],gt[qt]);tt.push(dt),mt=mt.concat(dt)}let kt;if(g===0)kt=Ni.triangulateShape(z,C);else{let st=[],yt=[];for(let gt=0;gt<g;gt++){let Dt=gt/g,wt=u*Math.cos(Dt*Math.PI/2),oe=d*Math.sin(Dt*Math.PI/2)+p;for(let qt=0,de=z.length;qt<de;qt++){let me=k(z[qt],X[qt],oe);Ot(me.x,me.y,-wt),Dt===0&&st.push(me)}for(let qt=0,de=U;qt<de;qt++){let me=C[qt];dt=tt[qt];let Te=[];for(let O=0,qe=me.length;O<qe;O++){let fe=k(me[O],dt[O],oe);Ot(fe.x,fe.y,-wt),Dt===0&&Te.push(fe)}Dt===0&&yt.push(Te)}}kt=Ni.triangulateShape(st,yt)}let K=kt.length,Y=d+p;for(let st=0;st<B;st++){let yt=f?k(S[st],mt[st],Y):S[st];b?(v.copy(w.normals[0]).multiplyScalar(yt.x),y.copy(w.binormals[0]).multiplyScalar(yt.y),T.copy(M[0]).add(v).add(y),Ot(T.x,T.y,T.z)):Ot(yt.x,yt.y,0)}for(let st=1;st<=h;st++)for(let yt=0;yt<B;yt++){let gt=f?k(S[yt],mt[yt],Y):S[yt];b?(v.copy(w.normals[st]).multiplyScalar(gt.x),y.copy(w.binormals[st]).multiplyScalar(gt.y),T.copy(M[st]).add(v).add(y),Ot(T.x,T.y,T.z)):Ot(gt.x,gt.y,m/h*st)}for(let st=g-1;st>=0;st--){let yt=st/g,gt=u*Math.cos(yt*Math.PI/2),Dt=d*Math.sin(yt*Math.PI/2)+p;for(let wt=0,oe=z.length;wt<oe;wt++){let qt=k(z[wt],X[wt],Dt);Ot(qt.x,qt.y,m+gt)}for(let wt=0,oe=C.length;wt<oe;wt++){let qt=C[wt];dt=tt[wt];for(let de=0,me=qt.length;de<me;de++){let Te=k(qt[de],dt[de],Dt);b?Ot(Te.x,Te.y+M[h-1].y,M[h-1].x+gt):Ot(Te.x,Te.y,m+gt)}}}rt(),vt();function rt(){let st=i.length/3;if(f){let yt=0,gt=B*yt;for(let Dt=0;Dt<K;Dt++){let wt=kt[Dt];Ee(wt[2]+gt,wt[1]+gt,wt[0]+gt)}yt=h+g*2,gt=B*yt;for(let Dt=0;Dt<K;Dt++){let wt=kt[Dt];Ee(wt[0]+gt,wt[1]+gt,wt[2]+gt)}}else{for(let yt=0;yt<K;yt++){let gt=kt[yt];Ee(gt[2],gt[1],gt[0])}for(let yt=0;yt<K;yt++){let gt=kt[yt];Ee(gt[0]+B*h,gt[1]+B*h,gt[2]+B*h)}}n.addGroup(st,i.length/3-st,0)}function vt(){let st=i.length/3,yt=0;ft(z,yt),yt+=z.length;for(let gt=0,Dt=C.length;gt<Dt;gt++){let wt=C[gt];ft(wt,yt),yt+=wt.length}n.addGroup(st,i.length/3-st,1)}function ft(st,yt){let gt=st.length;for(;--gt>=0;){let Dt=gt,wt=gt-1;wt<0&&(wt=st.length-1);for(let oe=0,qt=h+g*2;oe<qt;oe++){let de=B*oe,me=B*(oe+1),Te=yt+Dt+de,O=yt+wt+de,qe=yt+wt+me,fe=yt+Dt+me;Xt(Te,O,qe,fe)}}}function Ot(st,yt,gt){l.push(st),l.push(yt),l.push(gt)}function Ee(st,yt,gt){ue(st),ue(yt),ue(gt);let Dt=i.length/3,wt=_.generateTopUV(n,i,Dt-3,Dt-2,Dt-1);ve(wt[0]),ve(wt[1]),ve(wt[2])}function Xt(st,yt,gt,Dt){ue(st),ue(yt),ue(Dt),ue(yt),ue(gt),ue(Dt);let wt=i.length/3,oe=_.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);ve(oe[0]),ve(oe[1]),ve(oe[3]),ve(oe[1]),ve(oe[2]),ve(oe[3])}function ue(st){i.push(l[st*3+0]),i.push(l[st*3+1]),i.push(l[st*3+2])}function ve(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return hm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sh[i.type]().fromJSON(i)),new s(n,t.options)}},cm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,o),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],m=t[n*3+2],f=t[i*3],u=t[i*3+1],d=t[i*3+2],p=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new at(o,1-l),new at(c,1-m),new at(f,1-d),new at(p,1-x)]:[new at(a,1-l),new at(h,1-m),new at(u,1-d),new at(g,1-x)]}};function hm(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class s extends rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ao=class s extends ne{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ce(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,m=new P,f=new at,u=new P,d=new P,p=new P,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,p.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),l.push(u.x,u.y,u.z),p.copy(d)}for(let _=0;_<=e;_++){let M=n+_*h*i,b=Math.sin(M),w=Math.cos(M);for(let y=0;y<=t.length-1;y++){m.x=t[y].x*b,m.y=t[y].y,m.z=t[y].x*w,o.push(m.x,m.y,m.z),f.x=_/e,f.y=y/(t.length-1),a.push(f.x,f.y);let v=l[3*y+0]*b,T=l[3*y+1],R=l[3*y+0]*w;c.push(v,T,R)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let b=M+_*t.length,w=b,y=b+t.length,v=b+t.length+1,T=b+1;r.push(w,y,T),r.push(v,T,y)}this.setIndex(r),this.setAttribute("position",new Ft(o,3)),this.setAttribute("uv",new Ft(a,2)),this.setAttribute("normal",new Ft(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var xn=class s extends ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,m=t/a,f=e/l,u=[],d=[],p=[],g=[];for(let x=0;x<h;x++){let _=x*f-o;for(let M=0;M<c;M++){let b=M*m-r;d.push(b,-_,0),p.push(0,0,1),g.push(M/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let M=_+c*x,b=_+c*(x+1),w=_+1+c*(x+1),y=_+1+c*x;u.push(M,b,y),u.push(b,w,y)}this.setIndex(u),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class s extends ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],m=new P,f=new P,u=[],d=[],p=[],g=[];for(let x=0;x<=n;x++){let _=[],M=x/n,b=o+M*a,w=t*Math.cos(b),y=Math.sqrt(t*t-w*w),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let R=T/e,S=i+R*r;m.x=-y*Math.cos(S),m.y=w,m.z=y*Math.sin(S),d.push(m.x,m.y,m.z),f.copy(m).normalize(),p.push(f.x,f.y,f.z),g.push(R+v,1-M),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let M=h[x][_+1],b=h[x][_],w=h[x+1][_],y=h[x+1][_+1];(x!==0||o>0)&&u.push(M,b,y),(x!==n-1||l<Math.PI)&&u.push(b,w,y)}this.setIndex(u),this.setAttribute("position",new Ft(d,3)),this.setAttribute("normal",new Ft(p,3)),this.setAttribute("uv",new Ft(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ri=class s extends ne{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],m=[],f=new P,u=new P,d=new P;for(let p=0;p<=n;p++){let g=o+p/n*a;for(let x=0;x<=i;x++){let _=x/i*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(u,f).normalize(),h.push(d.x,d.y,d.z),m.push(x/i),m.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,_=(i+1)*(p-1)+g-1,M=(i+1)*(p-1)+g,b=(i+1)*p+g;l.push(x,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Eo=class extends Yn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Jt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ds(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Ld(i))i.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Ld(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=Ds(s[e]);for(let i in n)t[i]=n[i]}return t}function Ld(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function um(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Cf={clone:Ds,merge:vn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new at().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ul=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fn=class extends ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Co=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},dl=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fl=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vh,endingEnd:vh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-n;break;case Mh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*n-e;break;case Mh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,u=this._weightNext,d=(n-e)/(i-e),p=d*d,g=p*d,x=-f*g+2*f*p-f*d,_=(1+f)*g+(-1.5-2*f)*p+(-.5+f)*d+1,M=(-1-u)*g+(1.5+u)*p+.5*d,b=u*g-u*p;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+_*o[c+w]+M*o[l+w]+b*o[m+w];return r}},ml=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),m=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*m+o[l+f]*h;return r}},gl=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends ss{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let d=(n-e)/(i-e),p=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*p+o[l+g]*d;return r}let f=a*2,u=t-1;for(let d=0;d!==a;++d){let p=o[c+d],g=o[l+d],x=u*f+d*2,_=m[x],M=m[x+1],b=t*f+d*2,w=h[b],y=h[b+1],v=mm(n,e,_,w,i);r[d]=Rf(v,p,M,y,g)}return r}};function Rf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function pm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function mm(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Rf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=pm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ba(t.settings)&&(n.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case io:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case _h:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return _h}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ba(this.settings)&&(Dd(this.settings.inTangents,t),Dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ba(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&gp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Va,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let m=a*n,f=m-n,u=m+n;for(let d=0;d!==n;++d){let p=e[m+d];if(p!==e[f+d]||p!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Dd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Nd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Qa;var rs=class extends On{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=io;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};_l.prototype.ValueTypeName="color";var vl=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};vl.prototype.ValueTypeName="number";var yl=class extends ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends On{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends On{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends On{constructor(t,e,n,i){super(t,e,n,i)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=c.length;m<f;m+=2){let u=c[m],d=c[m+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},If=new Sl,bl=class{constructor(t){this.manager=t!==void 0?t:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var gh=new Gt,Ud=new P,Fd=new P,Tr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=an,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ud.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ud),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===cr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new P,ka=new De,mi=new P,Cs=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,ka,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(za,ka,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,ka,mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ji=new P,Od=new at,Bd=new at,Ze=class extends Cs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Od,Bd),e.subVectors(Bd,Od)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ah=class extends Tr{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=lo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Io=class extends br{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ah}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Eh=class extends Tr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends br{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Po=class extends Cs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ch=class extends Tr{constructor(){super(new Po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wr=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Lo=class extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rr=-90,or=1,Ar=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(rr,or,t,e);i.layers=this.layers,this.add(i);let r=new Ze(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Ze(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Ze(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Ze(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Ze(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,f,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Tl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",gm=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",xm="[^"+nu.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",iu),vm=/(WCOD+)?/.source.replace("WCOD",xm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),Mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Sm=new RegExp("^"+_m+vm+ym+Mm+"$"),bm=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(t){let e=Sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(e.objectIndex)||Ga.includes(i)||Ga.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Rh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var cu=class cu{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};cu.prototype.isMatrix2=!0;var Ih=cu;function su(s,t,e,n){let i=Tm(n);switch(e){case Yh:return s*t;case Pr:return s*t/i.components*i.byteLength;case Dl:return s*t/i.components*i.byteLength;case cs:return s*t*2/i.components*i.byteLength;case Nl:return s*t*2/i.components*i.byteLength;case Zh:return s*t*3/i.components*i.byteLength;case Zn:return s*t*4/i.components*i.byteLength;case Ul:return s*t*4/i.components*i.byteLength;case Bo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(s,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(s,8)*Math.max(t,8)/2;case kl:case Gl:case Hl:case Wl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Vo:case ql:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case jl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ho:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tm(s){switch(s){case an:case Hh:return{byteLength:1,components:1};case Ir:case Wh:case wn:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case oi:case Il:case _n:return{byteLength:4,components:1};case qh:case Xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Im(s){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,f=h.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,h,m),l.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)d=s.HALF_FLOAT;else if(h instanceof Uint16Array)d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let m=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,m);else{f.sort(i);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];s.bufferSubData(h,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,eg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wg=`#if defined( USE_MORPHCOLORS )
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
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,n1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,s1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,r1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m1=`float getShadowMask() {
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
}`,g1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,_1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P1=`uniform sampler2D t2D;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform float backgroundBlurriness;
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
}`,N1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,B1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,W1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,$1=`#define NORMAL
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
}`,Q1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,tx=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,nx=`#define TOON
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
}`,ix=`#define TOON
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
}`,sx=`uniform float size;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 color;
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
}`,lx=`uniform float rotation;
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
}`,cx=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:zm,batching_vertex:km,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Km,color_pars_fragment:$m,color_pars_vertex:Qm,color_vertex:jm,common:tg,defaultnormal_vertex:eg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:vg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:Tg,lights_phong_fragment:wg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Eg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Rg,lights_fragment_maps:Ig,lights_fragment_end:Pg,lightprobes_pars_fragment:Lg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Fg,map_fragment:Og,map_pars_fragment:Bg,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Wg,morphnormal_vertex:qg,morphtarget_pars_vertex:Xg,morphtarget_vertex:Yg,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Kg,normal_pars_vertex:$g,normal_vertex:Qg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:n1,iridescence_pars_fragment:i1,opaque_fragment:s1,packing:r1,premultiplied_alpha_fragment:o1,project_vertex:a1,dithering_fragment:l1,dithering_pars_fragment:c1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:u1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:f1,shadowmap_vertex:p1,shadowmask_pars_fragment:m1,skinbase_vertex:g1,skinning_pars_vertex:x1,skinning_vertex:_1,skinnormal_vertex:v1,specularmap_fragment:y1,specularmap_pars_fragment:M1,tonemapping_fragment:S1,tonemapping_pars_fragment:b1,transmission_fragment:T1,transmission_pars_fragment:w1,uv_pars_fragment:A1,uv_pars_vertex:E1,uv_vertex:C1,worldpos_vertex:R1,background_vert:I1,background_frag:P1,backgroundCube_vert:L1,backgroundCube_frag:D1,cube_vert:N1,cube_frag:U1,depth_vert:F1,depth_frag:O1,distance_vert:B1,distance_frag:z1,equirect_vert:k1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:W1,meshbasic_frag:q1,meshlambert_vert:X1,meshlambert_frag:Y1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:K1,meshnormal_frag:$1,meshphong_vert:Q1,meshphong_frag:j1,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ox,shadow_frag:ax,sprite_vert:lx,sprite_frag:cx},Yo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new un(5,5,5),r=new Tn({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Rs});r.uniforms.tEquirect.value=e;let o=new lt(i,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=en),new Ar(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new lt(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(s,t,e){return new Yo(s,{minFilter:Wi,generateMipmaps:t,type:wn,colorSpace:so,depthBuffer:e})}function Nr(s,t,e){return new Tn({name:s,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:nn,blending:Rs,depthTest:!1,depthWrite:!1})}function Pf(s){return Nr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lf(s){return Nr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hx=256,Df=256,ux=512,du=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(dc(6/r),16),hx),a=Math.min(2*o,Df),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=xc(o,!1,!1),n.texture.minFilter=en);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=dx());let f=this._blurMaterial.uniforms;return f.envMap.value=m.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(m.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Hi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(i),Df),ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function dx(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},bi={basic:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:vn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:vn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:vn([Rt.points,Rt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:vn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:vn([Rt.common,Rt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:vn([Rt.sprite,Rt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:vn([Rt.common,Rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:vn([Rt.lights,Rt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};bi.physical={uniforms:vn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var pc={r:0,b:0,g:0},fx=new Gt,jf=new te;jf.set(-1,0,0,0,1,0,0,0,1);function px(s,t,e,n,i,r){let o=new Jt(0),a=i===!0?0:1,l,c,h=null,m=0,f=null,u=new WeakMap,d=null;function p(w){let y=w.isScene===!0?w.background:null;if(y&&y.isTexture){let v=y.mapping;(v===Hi||v===ls||v===Fo||v===Oo)&&w.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(w):y=t.get(y)}return y}function g(w){let y=w.background,v=u.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(w,v));let T=w.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==T){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new du(s)),v.renderTarget=d.fromTexture(y,T,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function x(w){let y=!1,v=p(w);v===null?M(o,a):v&&v.isColor&&(M(v,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(w,y){let v=p(y);v&&v.isCubeTexture?(c===void 0&&(c=new lt(new un(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(fx.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jf),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,(h!==v||m!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,f=s.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new lt(new xn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,y){w.getRGB(pc,eu(s)),e.buffers.color.setClear(pc.r,pc.g,pc.b,y,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(w,y=1){o.set(w),a=y,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:x,addToRenderList:_,dispose:b}}function mx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(C,D,L,U,z){let k=!1,B=m(C,U,L,D);r!==B&&(r=B,c(r.object)),k=u(C,U,L,z),k&&d(C,U,L,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(C,D,L,U),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function m(C,D,L,U){let z=U.wireframe===!0,k=n[D.id];k===void 0&&(k={},n[D.id]=k);let B=C.isInstancedMesh===!0?C.id:0,$=k[B];$===void 0&&($={},k[B]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let tt=X[z];return tt===void 0&&(tt=f(l()),X[z]=tt),tt}function f(C){let D=[],L=[],U=[];for(let z=0;z<e;z++)D[z]=0,L[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function u(C,D,L,U){let z=r.attributes,k=D.attributes,B=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let dt=z[X],mt=k[X];if(mt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),dt===void 0||dt.attribute!==mt||mt&&dt.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function d(C,D,L,U){let z={},k=D.attributes,B=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let dt=k[X];dt===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor));let mt={};mt.attribute=dt,dt&&dt.data&&(mt.data=dt.data),z[X]=mt,B++}r.attributes=z,r.attributesNum=B,r.index=U}function p(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function g(C){x(C,0)}function x(C,D){let L=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;L[C]=1,U[C]===0&&(s.enableVertexAttribArray(C),U[C]=1),z[C]!==D&&(s.vertexAttribDivisor(C,D),z[C]=D)}function _(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,U=D.length;L<U;L++)D[L]!==C[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function M(C,D,L,U,z,k,B){B===!0?s.vertexAttribIPointer(C,D,L,z,k):s.vertexAttribPointer(C,D,L,U,z,k)}function b(C,D,L,U){p();let z=U.attributes,k=L.getAttributes(),B=D.defaultAttributeValues;for(let $ in k){let X=k[$];if(X.location>=0){let tt=z[$];if(tt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){let dt=tt.normalized,mt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let K=kt.buffer,Y=kt.type,rt=kt.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||tt.gpuType===Il;if(tt.isInterleavedBufferAttribute){let ft=tt.data,Ot=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ee=tt.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Xt=0;Xt<X.locationSize;Xt++)x(X.location+Xt,ft.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Xt=0;Xt<X.locationSize;Xt++)g(X.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Xt=0;Xt<X.locationSize;Xt++)M(X.location+Xt,mt/X.locationSize,Y,dt,Ot*rt,(Ee+mt/X.locationSize*Xt)*rt,vt)}else{if(tt.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)x(X.location+ft,tt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ft=0;ft<X.locationSize;ft++)g(X.location+ft);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ft=0;ft<X.locationSize;ft++)M(X.location+ft,mt/X.locationSize,Y,dt,mt*rt,mt/X.locationSize*ft*rt,vt)}}else if(B!==void 0){let dt=B[$];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(X.location,dt);break;case 3:s.vertexAttrib3fv(X.location,dt);break;case 4:s.vertexAttrib4fv(X.location,dt);break;default:s.vertexAttrib1fv(X.location,dt)}}}}_()}function w(){R();for(let C in n){let D=n[C];for(let L in D){let U=D[L];for(let z in U){let k=U[z];for(let B in k)h(k[B].object),delete k[B];delete U[z]}}delete n[C]}}function y(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let L in D){let U=D[L];for(let z in U){let k=U[z];for(let B in k)h(k[B].object),delete k[B];delete U[z]}}delete n[C.id]}function v(C){for(let D in n){let L=n[D];for(let U in L){let z=L[U];if(z[C.id]===void 0)continue;let k=z[C.id];for(let B in k)h(k[B].object),delete k[B];delete z[C.id]}}}function T(C){for(let D in n){let L=n[D],U=C.isInstancedMesh===!0?C.id:0,z=L[U];if(z!==void 0){for(let k in z){let B=z[k];for(let $ in B)h(B[$].object),delete B[$];delete z[k]}delete L[U],Object.keys(L).length===0&&delete n[D]}}}function R(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:g,disableUnusedAttributes:_}}function gx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Zn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==an&&v!==_n&&!T&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:y}}function _x(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Rn,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let u=m.length!==0||f||n!==0||i;return i=f,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=h(m,f,0)},this.setState=function(m,f,u){let d=m.clippingPlanes,p=m.clipIntersection,g=m.clipShadows,x=s.get(m);if(!i||d===null||d.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,b=x.clippingState||null;l.value=b,b=h(d,f,M,u);for(let w=0;w!==M;++w)b[w]=e[w];x.clippingState=b,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,f,u,d){let p=m!==null?m.length:0,g=null;if(p!==0){if(g=l.value,d!==!0||g===null){let x=u+p*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let M=0,b=u;M!==p;++M,b+=4)o.copy(m[M]).applyMatrix4(_,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}var Nf=256,vx=3,yx=20,t0=256,e0=16,Mx=3,Sx=new P,bx=new Jt,Dr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Sx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(bx));let g=new Ar(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=d,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nf,dc(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===ls?this._setSize(t.image.length===0?Nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-vx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tx(),this._integrationMaterial=wx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/e0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Mx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(t0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ax());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Tx(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${t0}u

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
	`)}function wx(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e0}},`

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
	`)}function Ax(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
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
	`)}function Ex(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Fo||u===Oo)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let p=new Yo(d.height);return p.fromEquirectangularTexture(s,f),t.set(f,p),f.addEventListener("dispose",c),a(p.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,d=u===Fo||u===Oo,p=u===Hi||u===ls;if(d||p){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Dr(s)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let _=f.image;return d&&_&&_.height>0||p&&_&&l(_)?(n===null&&(n=new Dr(s)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,u){return u===Fo?f.mapping=Hi:u===Oo&&(f.mapping=ls),f}function l(f){let u=0,d=6;for(let p=0;p<d;p++)f[p]!==void 0&&u++;return u===d}function c(f){let u=f.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:m}}function Cx(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Wn("WebGLRenderer: "+n+" extension not supported."),i}}}function Rx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(d=>delete i[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id],o.unregister(d);let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,p){return i[p.id]!==void 0||(p.addEventListener("dispose",a),i[p.id]=new WeakRef(p),o.register(p,p.id,p),e.memory.geometries++),p}function h(d){let p=d.attributes;for(let g in p)t.update(p[g],s.ARRAY_BUFFER)}function m(d){let p=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let _=p!==null?p.count:g.count-1,M=g.count>=65535?As:ws,b=new M(Math.ceil(_/3)*6,1),w=b.array;if(p!==null){let v=p.array;x=p.version;for(let T=0,R=0;T<_;T+=3){let S=v[T+0],C=v[T+1],D=v[T+2];w[R++]=S,w[R++]=C,w[R++]=C,w[R++]=D,w[R++]=D,w[R++]=S}}else{x=g.version;for(let v=0,T=0;v<_;v+=3){let R=v+0,S=v+1,C=v+2;w[T++]=R,w[T++]=S,w[T++]=S,w[T++]=C,w[T++]=C,w[T++]=R}}b.version=x;let y=r.get(d);y&&t.remove(y),r.set(d,b)}function f(d){let p=r.get(d);if(p){let g=d.index;g!==null&&p.version<g.version&&m(d)}else m(d);return r.get(d)}function u(){for(let d in i){let p=i[d].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Ix(s,t,e){let n;function i(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,f){s.drawElements(n,f,r,m*o),e.update(f,n,1)}function c(m,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,m*o,u),e.update(f,n,u))}function h(m,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g];e.update(p,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Px(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Lx(s,t,e){let n=new WeakMap,i=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==m){let R=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;u===!0&&(M=1),d===!0&&(M=2),p===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*w*4*m),v=new co(y,b,w,m);v.type=_n,v.needsUpdate=!0;let T=M*4;for(let S=0;S<m;S++){let C=g[S],D=x[S],L=_[S],U=b*w*4*S;for(let z=0;z<C.count;z++){let k=z*T;u===!0&&(i.fromBufferAttribute(C,z),y[U+k+0]=i.x,y[U+k+1]=i.y,y[U+k+2]=i.z,y[U+k+3]=0),d===!0&&(i.fromBufferAttribute(D,z),y[U+k+4]=i.x,y[U+k+5]=i.y,y[U+k+6]=i.z,y[U+k+7]=0),p===!0&&(i.fromBufferAttribute(L,z),y[U+k+8]=i.x,y[U+k+9]=i.y,y[U+k+10]=i.z,y[U+k+11]=L.itemSize===4?i.w:1)}}f={count:m,texture:v,size:new at(b,w)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let p=0;p<c.length;p++)u+=c[p];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Dx(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Nx={[Uh]:"LINEAR_TONE_MAPPING",[Fh]:"REINHARD_TONE_MAPPING",[Oh]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Bh]:"CUSTOM_TONE_MAPPING"};function Ux(s,t,e,n,i,r){let o=new hn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ne;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let m=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lt(h,m),u=new Po(-1,1,1,-1,0,1),d=null,p=null,g=!1,x,_=null,M=[],b=!1,w=performance.now();this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),l!==null&&l.setSize(y,v);for(let T=0;T<M.length;T++){let R=M[T];R.setSize&&R.setSize(y,v)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let v=o.width,T=o.height;M.length>0&&a===null&&(a=new hn(v,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(v,T,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&M.some(S=>S.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Bi(v,T),r===!0&&(c.format=Mi,c.type=Ls)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(v,T),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,v){if(g||y.toneMapping===Bn&&M.length===0)return!1;if(_=v,v!==null){let T=v.width,R=v.height;(o.width!==T||o.height!==R)&&this.setSize(T,R)}return b===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=Bn,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=x,g=!0;let v=performance.now(),T=(v-w)/1e3;w=v;let R=o,S=a;for(let C=0;C<M.length;C++){let D=M[C];D.enabled!==!1&&(D.render(y,S,R,T),D.needsSwap!==!1&&(R=S,S=S===a?l:a))}if(d!==y.outputColorSpace||p!==y.toneMapping){d=y.outputColorSpace,p=y.toneMapping,m.defines={},xe.getTransfer(d)===Ae&&(m.defines.SRGB_TRANSFER="");let C=Nx[p];C&&(m.defines[C]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(_),y.render(f,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var n0=new bn,i0=new Bi(1,1),s0=new xo(1),r0=new co,o0=new dr,a0=new go,Uf=[],Ff=[],Of=new Float32Array(16),Bf=new Float32Array(9),zf=new Float32Array(4);function Ur(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Uf[i];if(r===void 0&&(r=new Float32Array(i),Uf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function sn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function rn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function vc(s,t){let e=Ff[t];e===void 0&&(e=new Int32Array(t),Ff[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Fx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2fv(this.addr,t),rn(e,t)}}function Bx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;s.uniform3fv(this.addr,t),rn(e,t)}}function zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4fv(this.addr,t),rn(e,t)}}function kx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;zf.set(n),s.uniformMatrix2fv(this.addr,!1,zf),rn(e,n)}}function Gx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Bf.set(n),s.uniformMatrix3fv(this.addr,!1,Bf),rn(e,n)}}function Vx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Of.set(n),s.uniformMatrix4fv(this.addr,!1,Of),rn(e,n)}}function Hx(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Wx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2iv(this.addr,t),rn(e,t)}}function qx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3iv(this.addr,t),rn(e,t)}}function Xx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4iv(this.addr,t),rn(e,t)}}function Yx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;s.uniform2uiv(this.addr,t),rn(e,t)}}function Jx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;s.uniform3uiv(this.addr,t),rn(e,t)}}function Kx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;s.uniform4uiv(this.addr,t),rn(e,t)}}function yc(s){return s.version===0&&(s.compareFunction=$h,s.needsUpdate=!0),s}function $x(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=yc(i0):r=n0,e.setTexture2D(t||r,i)}function Qx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||o0,i)}function jx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=yc(s0):r=a0,e.setTextureCube(t||r,i)}function t_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||r0,i)}function e_(s){switch(s){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return kx;case 35675:return Gx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return qx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return t_}}function n_(s,t){s.uniform1fv(this.addr,t)}function i_(s,t){let e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function s_(s,t){let e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function r_(s,t){let e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function o_(s,t){let e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function a_(s,t){let e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function l_(s,t){let e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function c_(s,t){s.uniform1iv(this.addr,t)}function h_(s,t){s.uniform2iv(this.addr,t)}function u_(s,t){s.uniform3iv(this.addr,t)}function d_(s,t){s.uniform4iv(this.addr,t)}function f_(s,t){s.uniform1uiv(this.addr,t)}function p_(s,t){s.uniform2uiv(this.addr,t)}function m_(s,t){s.uniform3uiv(this.addr,t)}function g_(s,t){s.uniform4uiv(this.addr,t)}function x_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=yc(i0):o=n0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function __(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||o0,r[o])}function v_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=yc(s0):o=a0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function y_(s,t,e){let n=this.cache,i=t.length,r=vc(e,i);sn(n,r)||(s.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||r0,r[o])}function M_(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}var fu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=e_(e.type)}},pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M_(e.type)}},mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},hu=/(\w+)(\])?(\[|\.)?/g;function kf(s,t){s.seq.push(t),s.map[t.id]=t}function S_(s,t,e){let n=s.name,i=n.length;for(hu.lastIndex=0;;){let r=hu.exec(n),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){kf(e,c===void 0?new fu(a,s,t):new pu(a,s,t));break}else{let m=e.map[a];m===void 0&&(m=new mu(a),kf(e,m)),e=m}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);S_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Gf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var b_=37297,T_=0;function w_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vf=new te;function A_(s){xe._getMatrix(Vf,xe.workingColorSpace,s);let t=`mat3( ${Vf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case ro:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+w_(s.getShaderSource(t),a)}else return r}function E_(s,t){let e=A_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C_={[Uh]:"Linear",[Fh]:"Reinhard",[Oh]:"Cineon",[Uo]:"ACESFilmic",[zh]:"AgX",[kh]:"Neutral",[Bh]:"Custom"};function R_(s,t){let e=C_[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new P;function I_(){xe.getLuminanceCoefficients(mc);let s=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function L_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xo(s){return s!==""}function Wf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N_=/^[ \t]*#include +<([\w\d./]+)>/gm;function gu(s){return s.replace(N_,U_)}function U_(s,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gu(e)}var F_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(s){return s.replace(F_,O_)}function O_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Yf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var B_={[Do]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function z_(s){return B_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var k_={[ls]:"ENVMAP_MODE_REFRACTION"};function G_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var V_={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};function H_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":V_[s.combine]||"ENVMAP_BLENDING_NONE"}function W_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),m=H_(e),f=P_(e),u=L_(r),d=i.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xo).join(`
`),g.length>0&&(g+=`
`)):(p=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),g=[Yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?he.tonemapping_pars_fragment:"",e.toneMapping!==Bn?R_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,E_("linearToOutputTexel",e.outputColorSpace),I_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=gu(o),o=Wf(o,e),o=qf(o,e),a=gu(a),a=Wf(a,e),a=qf(a,e),o=Xf(o),a=Xf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+p+o,M=x+g+a,b=Gf(i,i.VERTEX_SHADER,_),w=Gf(i,i.FRAGMENT_SHADER,M);i.attachShader(d,b),i.attachShader(d,w),e.index0AttributeName!==void 0?i.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d);function y(S){if(s.debug.checkShaderErrors){let C=i.getProgramInfoLog(d)||"",D=i.getShaderInfoLog(b)||"",L=i.getShaderInfoLog(w)||"",U=C.trim(),z=D.trim(),k=L.trim(),B=!0,$=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,b,w);else{let X=Hf(i,b,"vertex"),tt=Hf(i,w,"fragment");$t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+X+`
`+tt)}else U!==""?Zt("WebGLProgram: Program Info Log:",U):(z===""||k==="")&&($=!1);$&&(S.diagnostics={runnable:B,programLog:U,vertexShader:{log:z,prefix:p},fragmentShader:{log:k,prefix:g}})}i.deleteShader(b),i.deleteShader(w),v=new Lr(i,d),T=D_(i,d)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let T;this.getAttributes=function(){return T===void 0&&y(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(d,b_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=w,this}var q_=0,xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _u(t),e.set(t,n)),n}},_u=class{constructor(t){this.id=q_++,this.code=t,this.usedTimes=0}};function X_(s){return s===cs||s===Vo||s===Ho}function Y_(s,t,e,n,i,r){let o=new ho,a=new xu,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function d(v,T,R,S,C,D){let L=S.fog,U=C.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||z,k),$=f[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Zt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let tt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dt=tt!==void 0?tt.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let kt,K,Y,rt;if($){let Ct=bi[$];kt=Ct.vertexShader,K=Ct.fragmentShader}else{kt=v.vertexShader,K=v.fragmentShader;let Ct=a.getVertexShaderStage(v),le=a.getFragmentShaderStage(v);a.update(v,Ct,le),Y=Ct.id,rt=le.id}let vt=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,Ee=C.isBatchedMesh===!0,Xt=!!v.map,ue=!!v.matcap,ve=!!B,st=ve&&B.isPMREMTexture===!0,yt=!!v.aoMap,gt=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,oe=!!v.displacementMap,qt=!!v.emissiveMap,de=!!v.metalnessMap,me=!!v.roughnessMap,Te=v.anisotropy>0,O=v.clearcoat>0,qe=v.diffuseRoughness>0,fe=v.dispersion>0,Ce=v.retroreflectivity>0,xt=v.iridescence>0,Ve=v.sheen>0,Kt=v.transmission>0,ee=Te&&!!v.anisotropyMap,I=O&&!!v.clearcoatMap,A=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ct=qe&&!!v.diffuseRoughnessMap,it=xt&&!!v.iridescenceMap,_t=xt&&!!v.iridescenceThicknessMap,St=Ve&&!!v.sheenColorMap,et=Ve&&!!v.sheenRoughnessMap,nt=!!v.specularMap,Mt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,N=Kt&&!!v.transmissionMap,j=Kt&&!!v.thicknessMap,ht=!!v.gradientMap,pt=!!v.alphaMap,At=v.alphaTest>0,Et=!!v.alphaHash,Qt=!!v.extensions,ut=Bn;v.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let ae=st?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ht={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:K,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:rt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ee,batchingColor:Ee&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Xt,matcap:ue,envMap:ve,envMapMode:ve&&B.mapping,envMapPMREM:st,envMapMaxLod:st?ae.length-1:null,envMapSize:st?ae[0].width:null,aoMap:yt,lightMap:gt,bumpMap:Dt,normalMap:wt,displacementMap:oe,emissiveMap:qt,normalMapObjectSpace:wt&&v.normalMapType===cf,normalMapTangentSpace:wt&&v.normalMapType===Wo,packedNormalMap:wt&&v.normalMapType===Wo&&X_(v.normalMap.format),metalnessMap:de,roughnessMap:me,anisotropy:Te,anisotropyMap:ee,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:qe,diffuseRoughnessMap:ct,dispersion:fe,retroreflection:Ce,iridescence:xt,iridescenceMap:it,iridescenceThicknessMap:_t,sheen:Ve,sheenColorMap:St,sheenRoughnessMap:et,specularMap:nt,specularColorMap:Mt,specularIntensityMap:Ut,transmission:Kt,transmissionMap:N,thicknessMap:j,gradientMap:ht,opaque:v.transparent===!1&&v.blending===Cr&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:Et,combine:v.combine,mapUv:Xt&&u(v.map.channel),aoMapUv:yt&&u(v.aoMap.channel),lightMapUv:gt&&u(v.lightMap.channel),bumpMapUv:Dt&&u(v.bumpMap.channel),normalMapUv:wt&&u(v.normalMap.channel),displacementMapUv:oe&&u(v.displacementMap.channel),emissiveMapUv:qt&&u(v.emissiveMap.channel),metalnessMapUv:de&&u(v.metalnessMap.channel),roughnessMapUv:me&&u(v.roughnessMap.channel),anisotropyMapUv:ee&&u(v.anisotropyMap.channel),clearcoatMapUv:I&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(v.sheenRoughnessMap.channel),specularMapUv:nt&&u(v.specularMap.channel),specularColorMapUv:Mt&&u(v.specularColorMap.channel),specularIntensityMapUv:Ut&&u(v.specularIntensityMap.channel),transmissionMapUv:N&&u(v.transmissionMap.channel),thicknessMapUv:j&&u(v.thicknessMap.channel),alphaMapUv:pt&&u(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(wt||Te),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Xt||pt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Xt&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oe,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function p(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)T.push(R),T.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(T,v),x(T,v)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let T=f[v.type],R;if(T){let S=bi[T];R=Cf.clone(S.uniforms)}else R=v.uniforms;return R}function M(v,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new W_(s,T,v,i),c.push(R),h.set(T,R)),R}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:y}}function Z_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function J_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Zf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,d,p,g,x){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:u,material:d,materialVariant:o(f),groupOrder:p,renderOrder:f.renderOrder,z:g,group:x},s[t]=_):(_.id=f.id,_.object=f,_.geometry=u,_.material=d,_.materialVariant=o(f),_.groupOrder=p,_.renderOrder=f.renderOrder,_.z=g,_.group=x),t++,_}function l(f,u,d,p,g,x,_){_.reversedDepth===!0&&(g=-g);let M=a(f,u,d,p,g,x);d.transmission>0?n.push(M):d.transparent===!0?i.push(M):e.push(M)}function c(f,u,d,p,g,x){let _=a(f,u,d,p,g,x);d.transmission>0?n.unshift(_):d.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,u){e.length>1&&e.sort(f||J_),n.length>1&&n.sort(u||Zf),i.length>1&&i.sort(u||Zf)}function m(){for(let f=t,u=s.length;f<u;f++){let d=s[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:m,sort:h}}function K_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Jf,s.set(n,[o])):i>=r.length?(o=new Jf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function $_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Jt};break;case"SpotLight":e={position:new P,direction:new P,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var j_=0;function tv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ev(s){let t=new $_,e=Q_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new Gt,o=new Gt;function a(c){let h=0,m=0,f=0,u=0,d=0,p=0,g=0,x=0,_=0,M=0,b=0,w=0,y=0,v=0,T=0,R=0;c.sort(tv);for(let C=0,D=c.length;C<D;C++){let L=c[C],U=L.color,z=L.intensity,k=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===cs?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*z,m+=U.g*z,f+=U.b*z;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[d]=tt,n.sunShadowMap[d]=B;let dt=X.getViewportCount();for(let mt=0;mt<dt;mt++)n.sunShadowMatrix[p+mt]=X.getMatrix(mt),n.sunShadowCascade[p+mt]=X._cascadeData[mt];p+=dt,d++}n.sun[u]=$,u++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=L.shadow.matrix,w++}n.directional[g]=$,g++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(z),$.distance=k,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let X=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,X.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[_]=tt,n.spotShadowMap[_]=B,v++}_++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(U).multiplyScalar(z),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[M]=$,M++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,tt=e.get(L);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=L.shadow.matrix,y++}n.point[x]=$,x++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(z),$.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[b]=$,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;let S=n.hash;(S.sunLength!==u||S.directionalLength!==g||S.pointLength!==x||S.spotLength!==_||S.rectAreaLength!==M||S.hemiLength!==b||S.numSunShadows!==d||S.numDirectionalShadows!==w||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==T)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=x,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,S.sunLength=u,S.directionalLength=g,S.pointLength=x,S.spotLength=_,S.rectAreaLength=M,S.hemiLength=b,S.numSunShadows=d,S.numDirectionalShadows=w,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=T,n.version=j_++)}function l(c,h){let m=0,f=0,u=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let b=c[_];if(b.isSunLight){let w=n.sun[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),m++}else if(b.isDirectionalLight){let w=n.directional[f];w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),f++}else if(b.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let w=n.rectArea[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){let w=n.point[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),u++}else if(b.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Kf(s){let t=new ev(s),e=[],n=[],i=[];function r(m){h.camera=m,e.length=0,n.length=0,i.length=0}function o(m){m.isLightProbeGrid?i.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),i.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function nv(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Kf(s),t.set(i,[a])):r>=o.length?(a=new Kf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`,rv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],ov=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],$f=new Gt,qo=new P,uu=new P;function av(s,t,e){let n=new es,i=new at,r=new at,o=new Se,a=new dl,l=new fl,c={},h=e.maxTextureSize,m={[as]:nn,[nn]:as,[Oe]:Oe},f=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let d=new ne;d.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new lt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let x=this.type;this.render=function(y,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Al&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let R=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Rs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=x!==this.type;L&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(z=>z.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,z=y.length;U<z;U++){let k=y[U],B=k.shadow;if(B===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let $=B.getFrameExtents();i.multiply($),r.copy(B.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,B.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,B.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Er){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new hn(i.x,i.y,{format:cs,type:wn,minFilter:en,magFilter:en,generateMipmaps:!1}),B.map.texture.name=k.name+".shadowMap",B.map.depthTexture=new Bi(i.x,i.y,_n),B.map.depthTexture.name=k.name+".shadowMapDepth",B.map.depthTexture.format=xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke}else k.isPointLight?(B.map=new Yo(i.x),B.map.depthTexture=new xo(i.x,oi)):(B.map=new hn(i.x,i.y),B.map.depthTexture=new Bi(i.x,i.y,oi)),B.map.depthTexture.name=k.name+".shadowMap",B.map.depthTexture.format=xi,this.type===Do?(B.map.depthTexture.compareFunction=X?Kh:Jh,B.map.depthTexture.minFilter=en,B.map.depthTexture.magFilter=en):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ke,B.map.depthTexture.magFilter=ke);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();k.isPointLight!==!0&&B.updateMatrices(k,T);let dt=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let mt=0;mt<tt;mt++){let kt=B.getCamera(mt);if(k.isPointLight){let K=B.camera,Y=B.matrix,rt=k.distance||K.far;rt!==K.far&&(K.far=rt,K.updateProjectionMatrix()),qo.setFromMatrixPosition(k.matrixWorld),K.position.copy(qo),uu.copy(K.position),uu.add(rv[mt]),K.up.copy(ov[mt]),K.lookAt(uu),K.updateMatrixWorld(),Y.makeTranslation(-qo.x,-qo.y,-qo.z),$f.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix($f,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,mt),s.clear();else{mt===0&&(s.setRenderTarget(B.map),s.clear());let K=B.getViewport(mt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(o)}n=B.getFrustum(mt),b(v,T,kt,k,dt,this.type)}B.isPointLightShadow!==!0&&this.type===Er&&_(B,T),B.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(R,S,C)};function _(y,v){let T=t.update(p);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new hn(i.x,i.y,{format:cs,type:wn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(v,null,T,f,p,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(v,null,T,u,p,null)}function M(y,v,T,R){let S=null,C=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)S=C;else if(S=T.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let D=S.uuid,L=v.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let z=U[L];z===void 0&&(z=S.clone(),U[L]=z,v.addEventListener("dispose",w)),S=z}if(S.visible=v.visible,S.wireframe=v.wireframe,R===Er?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:m[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=s.properties.get(S);D.light=T}return S}function b(y,v,T,R,S,C){if(y.visible===!1)return;if(y.layers.test(S)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===Er)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let U=t.update(y),z=y.material;if(Array.isArray(z)){let k=U.groups;for(let B=0,$=k.length;B<$;B++){let X=k[B],tt=z[X.materialIndex];if(tt&&tt.visible){let dt=M(y,tt,R,C);y.onBeforeShadow(s,y,v,T,U,dt,X),s.renderBufferDirect(T,null,U,dt,y,X),y.onAfterShadow(s,y,v,T,U,dt,X)}}}else if(z.visible){let k=M(y,z,R,C);y.onBeforeShadow(s,y,v,T,U,k,null),s.renderBufferDirect(T,null,U,k,y,null),y.onAfterShadow(s,y,v,T,U,k,null)}}let L=y.children;for(let U=0,z=L.length;U<z;U++)b(L[U],v,T,R,S,C)}function w(y){y.target.removeEventListener("dispose",w);for(let T in c){let R=c[T],S=y.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function lv(s,t){function e(){let N=!1,j=new Se,ht=null,pt=new Se(0,0,0,0);return{setMask:function(At){ht!==At&&!N&&(s.colorMask(At,At,At,At),ht=At)},setLocked:function(At){N=At},setClear:function(At,Et,Qt,ut,ae){ae===!0&&(At*=ut,Et*=ut,Qt*=ut),j.set(At,Et,Qt,ut),pt.equals(j)===!1&&(s.clearColor(At,Et,Qt,ut),pt.copy(j))},reset:function(){N=!1,ht=null,pt.set(-1,0,0,0)}}}function n(){let N=!1,j=!1,ht=null,pt=null,At=null;return{setReversed:function(Et){if(j!==Et){let Qt=t.get("EXT_clip_control");Et?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),j=Et;let ut=At;At=null,this.setClear(ut)}},getReversed:function(){return j},setTest:function(Et){Et?ft(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(Et){ht!==Et&&!N&&(s.depthMask(Et),ht=Et)},setFunc:function(Et){if(j&&(Et=vf[Et]),pt!==Et){switch(Et){case Wa:s.depthFunc(s.NEVER);break;case qa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case lr:s.depthFunc(s.LEQUAL);break;case Ya:s.depthFunc(s.EQUAL);break;case Za:s.depthFunc(s.GEQUAL);break;case Ja:s.depthFunc(s.GREATER);break;case Ka:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Et}},setLocked:function(Et){N=Et},setClear:function(Et){At!==Et&&(At=Et,j&&(Et=1-Et),s.clearDepth(Et))},reset:function(){N=!1,ht=null,pt=null,At=null,j=!1}}}function i(){let N=!1,j=null,ht=null,pt=null,At=null,Et=null,Qt=null,ut=null,ae=null;return{setTest:function(Ht){N||(Ht?ft(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Ht){j!==Ht&&!N&&(s.stencilMask(Ht),j=Ht)},setFunc:function(Ht,Ct,le){(ht!==Ht||pt!==Ct||At!==le)&&(s.stencilFunc(Ht,Ct,le),ht=Ht,pt=Ct,At=le)},setOp:function(Ht,Ct,le){(Et!==Ht||Qt!==Ct||ut!==le)&&(s.stencilOp(Ht,Ct,le),Et=Ht,Qt=Ct,ut=le)},setLocked:function(Ht){N=Ht},setClear:function(Ht){ae!==Ht&&(s.clearStencil(Ht),ae=Ht)},reset:function(){N=!1,j=null,ht=null,pt=null,At=null,Et=null,Qt=null,ut=null,ae=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},m={},f={},u=new WeakMap,d=[],p=null,g=!1,x=null,_=null,M=null,b=null,w=null,y=null,v=null,T=new Jt(0,0,0),R=0,S=!1,C=null,D=null,L=null,U=null,z=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=$>=2);let tt=null,dt={},mt=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),K=new Se().fromArray(mt),Y=new Se().fromArray(kt);function rt(N,j,ht,pt){let At=new Uint8Array(4),Et=s.createTexture();s.bindTexture(N,Et),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qt=0;Qt<ht;Qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(j+Qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Et}let vt={};vt[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(s.DEPTH_TEST),o.setFunc(lr),wt(!1),oe(Ph),ft(s.CULL_FACE),gt(Rs);function ft(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function Ot(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ee(N,j){return N===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===j&&f[s.READ_FRAMEBUFFER]===j?!1:(s.bindFramebuffer(s.FRAMEBUFFER,j),f[s.DRAW_FRAMEBUFFER]=j,f[s.READ_FRAMEBUFFER]=j,!0):f[N]===j?!1:(s.bindFramebuffer(N,j),f[N]=j,!0)}function Xt(N){return N===s.FRAMEBUFFER&&(N=s.DRAW_FRAMEBUFFER),f[N]||null}function ue(N,j){let ht=d,pt=!1;if(N){ht=u.get(j),ht===void 0&&(ht=[],u.set(j,ht));let At=N.textures;if(ht.length!==At.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,Qt=At.length;Et<Qt;Et++)ht[Et]=s.COLOR_ATTACHMENT0+Et;ht.length=At.length,pt=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,pt=!0);pt&&s.drawBuffers(ht)}function ve(N){return p!==N?(s.useProgram(N),p=N,!0):!1}let st={[Ps]:s.FUNC_ADD,[Gd]:s.FUNC_SUBTRACT,[Vd]:s.FUNC_REVERSE_SUBTRACT};st[Hd]=s.MIN,st[Wd]=s.MAX;let yt={[qd]:s.ZERO,[No]:s.ONE,[Xd]:s.SRC_COLOR,[Nh]:s.SRC_ALPHA,[Qd]:s.SRC_ALPHA_SATURATE,[Kd]:s.DST_COLOR,[Zd]:s.DST_ALPHA,[Yd]:s.ONE_MINUS_SRC_COLOR,[Rr]:s.ONE_MINUS_SRC_ALPHA,[$d]:s.ONE_MINUS_DST_COLOR,[Jd]:s.ONE_MINUS_DST_ALPHA,[jd]:s.CONSTANT_COLOR,[tf]:s.ONE_MINUS_CONSTANT_COLOR,[ef]:s.CONSTANT_ALPHA,[nf]:s.ONE_MINUS_CONSTANT_ALPHA};function gt(N,j,ht,pt,At,Et,Qt,ut,ae,Ht){if(N===Rs){g===!0&&(Ot(s.BLEND),g=!1);return}if(g===!1&&(ft(s.BLEND),g=!0),N!==El){if(N!==x||Ht!==S){if((_!==Ps||w!==Ps)&&(s.blendEquation(s.FUNC_ADD),_=Ps,w=Ps),Ht)switch(N){case Cr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:$t("WebGLState: Invalid blending: ",N);break}else switch(N){case Cr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",N);break}M=null,b=null,y=null,v=null,T.set(0,0,0),R=0,x=N,S=Ht}return}At=At||j,Et=Et||ht,Qt=Qt||pt,(j!==_||At!==w)&&(s.blendEquationSeparate(st[j],st[At]),_=j,w=At),(ht!==M||pt!==b||Et!==y||Qt!==v)&&(s.blendFuncSeparate(yt[ht],yt[pt],yt[Et],yt[Qt]),M=ht,b=pt,y=Et,v=Qt),(ut.equals(T)===!1||ae!==R)&&(s.blendColor(ut.r,ut.g,ut.b,ae),T.copy(ut),R=ae),x=N,S=!1}function Dt(N,j){N.side===Oe?Ot(s.CULL_FACE):ft(s.CULL_FACE);let ht=N.side===nn;j&&(ht=!ht),wt(ht),N.blending===Cr&&N.transparent===!1?gt(Rs):gt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let pt=N.stencilWrite;a.setTest(pt),pt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ft(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){C!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),C=N)}function oe(N){N!==zd?(ft(s.CULL_FACE),N!==D&&(N===Ph?s.cullFace(s.BACK):N===kd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),D=N}function qt(N){N!==L&&(B&&s.lineWidth(N),L=N)}function de(N,j,ht){N?(ft(s.POLYGON_OFFSET_FILL),(U!==j||z!==ht)&&(U=j,z=ht,o.getReversed()&&(j=-j,ht=-ht),s.polygonOffset(j,ht))):Ot(s.POLYGON_OFFSET_FILL)}function me(N){N?ft(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function Te(N){N===void 0&&(N=s.TEXTURE0+k-1),tt!==N&&(s.activeTexture(N),tt=N)}function O(N,j,ht){ht===void 0&&(tt===null?ht=s.TEXTURE0+k-1:ht=tt);let pt=dt[ht];pt===void 0&&(pt={type:void 0,texture:void 0},dt[ht]=pt),(pt.type!==N||pt.texture!==j)&&(tt!==ht&&(s.activeTexture(ht),tt=ht),s.bindTexture(N,j||vt[N]),pt.type=N,pt.texture=j)}function qe(){let N=dt[tt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function fe(){try{s.compressedTexImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function xt(){try{s.texSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function Ve(){try{s.texSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function Kt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ee(){try{s.compressedTexSubImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function I(){try{s.texStorage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function A(){try{s.texStorage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function G(){try{s.texImage2D(...arguments)}catch(N){$t("WebGLState:",N)}}function ct(){try{s.texImage3D(...arguments)}catch(N){$t("WebGLState:",N)}}function it(N){return m[N]!==void 0?m[N]:s.getParameter(N)}function _t(N,j){m[N]!==j&&(s.pixelStorei(N,j),m[N]=j)}function St(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function et(N){Y.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function nt(N,j){let ht=c.get(j);ht===void 0&&(ht=new WeakMap,c.set(j,ht));let pt=ht.get(N);pt===void 0&&(pt=s.getUniformBlockIndex(j,N.name),s.uniformBlockBinding(j,pt,pt),ht.set(N,pt))}function Mt(N,j,ht){let At=c.get(j).get(N);l[At]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,ht),l[At]=ht)}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},m={},tt=null,dt={},f={},l={},u=new WeakMap,d=[],p=null,g=!1,x=null,_=null,M=null,b=null,w=null,y=null,v=null,T=new Jt(0,0,0),R=0,S=!1,C=null,D=null,L=null,U=null,z=null,K.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:Ot,bindFramebuffer:Ee,getBoundFramebuffer:Xt,drawBuffers:ue,useProgram:ve,setBlending:gt,setMaterial:Dt,setFlipSided:wt,setCullFace:oe,setLineWidth:qt,setPolygonOffset:de,setScissorTest:me,activeTexture:Te,bindTexture:O,unbindTexture:qe,compressedTexImage2D:fe,compressedTexImage3D:Ce,texImage2D:G,texImage3D:ct,pixelStorei:_t,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:A,texSubImage2D:xt,texSubImage3D:Ve,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ee,scissor:St,viewport:et,reset:Ut}}function cv(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,m=new Set,f,u=new WeakMap,d=new Set,p=new FinalizationRegistry(I=>d.delete(I)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return g?new OffscreenCanvas(I,A):oo("canvas")}function _(I,A,G){let ct=1,it=ee(I);if((it.width>G||it.height>G)&&(ct=G/Math.max(it.width,it.height)),ct<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let _t=Math.floor(ct*it.width),St=Math.floor(ct*it.height);f===void 0&&(f=x(_t,St));let et=A?x(_t,St):f;return et.width=_t,et.height=St,et.getContext("2d").drawImage(I,0,0,_t,St),Zt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+_t+"x"+St+")."),et}else return"data"in I&&Zt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function M(I){return I.type===_n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,A,G,ct,it,_t=!1){if(I!==null){if(s[I]!==void 0)return s[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St;ct&&(St=t.get("EXT_texture_norm16"),St||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===s.RED&&(G===s.FLOAT&&(et=s.R32F),G===s.HALF_FLOAT&&(et=s.R16F),G===s.UNSIGNED_BYTE&&(et=s.R8),G===s.UNSIGNED_SHORT&&St&&(et=St.R16_EXT),G===s.SHORT&&St&&(et=St.R16_SNORM_EXT)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.R8UI),G===s.UNSIGNED_SHORT&&(et=s.R16UI),G===s.UNSIGNED_INT&&(et=s.R32UI),G===s.BYTE&&(et=s.R8I),G===s.SHORT&&(et=s.R16I),G===s.INT&&(et=s.R32I)),A===s.RG&&(G===s.FLOAT&&(et=s.RG32F),G===s.HALF_FLOAT&&(et=s.RG16F),G===s.UNSIGNED_BYTE&&(et=s.RG8),G===s.UNSIGNED_SHORT&&St&&(et=St.RG16_EXT),G===s.SHORT&&St&&(et=St.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RG8UI),G===s.UNSIGNED_SHORT&&(et=s.RG16UI),G===s.UNSIGNED_INT&&(et=s.RG32UI),G===s.BYTE&&(et=s.RG8I),G===s.SHORT&&(et=s.RG16I),G===s.INT&&(et=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGB8UI),G===s.UNSIGNED_SHORT&&(et=s.RGB16UI),G===s.UNSIGNED_INT&&(et=s.RGB32UI),G===s.BYTE&&(et=s.RGB8I),G===s.SHORT&&(et=s.RGB16I),G===s.INT&&(et=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),G===s.UNSIGNED_INT&&(et=s.RGBA32UI),G===s.BYTE&&(et=s.RGBA8I),G===s.SHORT&&(et=s.RGBA16I),G===s.INT&&(et=s.RGBA32I)),A===s.RGB&&(G===s.UNSIGNED_SHORT&&St&&(et=St.RGB16_EXT),G===s.SHORT&&St&&(et=St.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),A===s.RGBA){let nt=_t?ro:xe.getTransfer(it);G===s.FLOAT&&(et=s.RGBA32F),G===s.HALF_FLOAT&&(et=s.RGBA16F),G===s.UNSIGNED_BYTE&&(et=nt===Ae?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&St&&(et=St.RGBA16_EXT),G===s.SHORT&&St&&(et=St.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(I,A){let G;return I?A===null||A===oi||A===Ls?G=s.DEPTH24_STENCIL8:A===_n?G=s.DEPTH32F_STENCIL8:A===Ir&&(G=s.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===oi||A===Ls?G=s.DEPTH_COMPONENT24:A===_n?G=s.DEPTH_COMPONENT32F:A===Ir&&(G=s.DEPTH_COMPONENT16),G}function T(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==ke&&I.minFilter!==en?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){let A=new WeakRef(I);n.get(I).__ref=A,d.add(A),p.register(I,A,A)}function S(I){let A=n.get(I).__ref;A!==void 0&&(d.delete(A),p.unregister(A))}function C(I){L(I.target)}function D(I){U(I.target)}function L(I){I.removeEventListener("dispose",C),S(I),k(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&m.delete(I)}function U(I){I.removeEventListener("dispose",D),S(I),$(I)}function z(){for(let I of d){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):L(A))}d.clear(),m.clear()}function k(I){let A=n.get(I);if(A.__webglInit===void 0)return;let G=I.source,ct=u.get(G);if(ct){let it=ct[A.__cacheKey];it.usedTimes--,it.usedTimes===0&&B(I),Object.keys(ct).length===0&&u.delete(G)}n.remove(I)}function B(I){let A=n.get(I);s.deleteTexture(A.__webglTexture);let G=I.source,ct=u.get(G);delete ct[A.__cacheKey],o.memory.textures--}function $(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(A.__webglFramebuffer[it]))for(let _t=0;_t<A.__webglFramebuffer[it].length;_t++)s.deleteFramebuffer(A.__webglFramebuffer[it][_t]);else s.deleteFramebuffer(A.__webglFramebuffer[it]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[it])}else{if(Array.isArray(A.__webglFramebuffer))for(let it=0;it<A.__webglFramebuffer.length;it++)s.deleteFramebuffer(A.__webglFramebuffer[it]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let it=0;it<A.__webglColorRenderbuffer.length;it++)A.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[it]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ct=I.textures;for(let it=0,_t=ct.length;it<_t;it++){let St=n.get(ct[it]);St.__webglTexture&&(s.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ct[it])}n.remove(I)}let X=0;function tt(){X=0}function dt(){return X}function mt(I){X=I}function kt(){let I=X;return I>=i.maxTextures&&Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,I}function K(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function Y(I,A){let G=n.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ct=I.image;if(ct===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(G,I,A);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function rt(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){gt(G,I,A);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function vt(I,A){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){gt(G,I,A);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function ft(I,A){let G=n.get(I);if(I.version>0&&G.__version!==I.version){Dt(G,I,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let Ot={[ii]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},Ee={[ke]:s.NEAREST,[Rl]:s.NEAREST_MIPMAP_NEAREST,[Vh]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[af]:s.LINEAR_MIPMAP_NEAREST,[Wi]:s.LINEAR_MIPMAP_LINEAR},Xt={[uf]:s.NEVER,[$h]:s.ALWAYS,[df]:s.LESS,[Jh]:s.LEQUAL,[ff]:s.EQUAL,[Kh]:s.GEQUAL,[pf]:s.GREATER,[mf]:s.NOTEQUAL};function ue(I,A){let G=A.magFilter,ct=A.minFilter;if(A.type===_n&&A.format!==xi&&A.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((G!==ke||ct!==ke&&ct!==Rl)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ke,ct=ct!==ke&&ct!==en&&A.mipmaps.length>0?Rl:ke),s.texParameteri(I,s.TEXTURE_WRAP_S,Ot[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ot[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ot[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ee[G]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ee[ct]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Xt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ke||A.minFilter!==Vh&&A.minFilter!==Wi||A.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ve(I,A){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",C),R(A));let ct=A.source,it=u.get(ct);it===void 0&&(it={},u.set(ct,it));let _t=K(A);if(_t!==I.__cacheKey){it[_t]===void 0&&(it[_t]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[_t].usedTimes++;let St=it[I.__cacheKey];St!==void 0&&(it[I.__cacheKey].usedTimes--,St.usedTimes===0&&B(A)),I.__cacheKey=_t,I.__webglTexture=it[_t].texture}return G}function st(I,A,G){return Math.floor(Math.floor(I/G)/A)}function yt(I,A,G,ct){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,G,ct,A.data);else{_t.sort((Ut,N)=>Ut.start-N.start);let St=0;for(let Ut=1;Ut<_t.length;Ut++){let N=_t[St],j=_t[Ut],ht=N.start+N.count,pt=st(j.start,A.width,4),At=st(N.start,A.width,4);j.start<=ht+1&&pt===At&&st(j.start+j.count-1,A.width,4)===pt?N.count=Math.max(N.count,j.start+j.count-N.start):(++St,_t[St]=j)}_t.length=St+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),Mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ut=0,N=_t.length;Ut<N;Ut++){let j=_t[Ut],ht=Math.floor(j.start/4),pt=Math.ceil(j.count/4),At=ht%A.width,Et=Math.floor(ht/A.width),Qt=pt,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,At,Et,Qt,ut,G,ct,A.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Mt)}}function gt(I,A,G){let ct=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ct=s.TEXTURE_3D);let it=ve(I,A),_t=A.source;e.bindTexture(ct,I.__webglTexture,s.TEXTURE0+G);let St=n.get(_t);if(_t.version!==St.__version||it===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ae=A.colorSpace===qi?null:xe.getPrimaries(A.colorSpace),Ht=A.colorSpace===qi||ut===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=_(A.image,!1,i.maxTextureSize);nt=Kt(A,nt);let Mt=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),N=y(A.internalFormat,Mt,Ut,A.normalized,A.colorSpace,A.isVideoTexture);ue(ct,A);let j,ht=A.mipmaps,pt=A.isVideoTexture!==!0,At=St.__version===void 0||it===!0,Et=_t.dataReady,Qt=T(A,nt);if(A.isDepthTexture)N=v(A.format===Mi,A.type),At&&(pt?e.texStorage2D(s.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,N,nt.width,nt.height,0,Mt,Ut,null));else if(A.isDataTexture)if(ht.length>0){pt&&At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(s.TEXTURE_2D,ut,N,j.width,j.height,0,Mt,Ut,j.data);A.generateMipmaps=!1}else pt?(At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,nt.width,nt.height),Et&&yt(A,nt,Mt,Ut)):e.texImage2D(s.TEXTURE_2D,0,N,nt.width,nt.height,0,Mt,Ut,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,N,ht[0].width,ht[0].height,nt.depth);for(let ut=0,ae=ht.length;ut<ae;ut++)if(j=ht[ut],A.format!==Zn)if(Mt!==null)if(pt){if(Et)if(A.layerUpdates.size>0){let Ht=su(j.width,j.height,A.format,A.type);for(let Ct of A.layerUpdates){let le=j.data.subarray(Ct*Ht/j.data.BYTES_PER_ELEMENT,(Ct+1)*Ht/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Ct,j.width,j.height,1,Mt,le)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,Mt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,N,j.width,j.height,nt.depth,0,j.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,nt.depth,Mt,Ut,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,N,j.width,j.height,nt.depth,0,Mt,Ut,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&At&&e.texStorage2D(s.TEXTURE_2D,Qt,N,ht[0].width,ht[0].height);for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],A.format!==Zn?Mt!==null?pt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,N,j.width,j.height,0,j.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(s.TEXTURE_2D,ut,N,j.width,j.height,0,Mt,Ut,j.data)}else if(A.isDataArrayTexture)if(pt){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Qt,N,nt.width,nt.height,nt.depth),Et)if(A.layerUpdates.size>0){let ut=su(nt.width,nt.height,A.format,A.type);for(let ae of A.layerUpdates){let Ht=nt.data.subarray(ae*ut/nt.data.BYTES_PER_ELEMENT,(ae+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,nt.width,nt.height,1,Mt,Ut,Ht)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(A.isData3DTexture)pt?(At&&e.texStorage3D(s.TEXTURE_3D,Qt,N,nt.width,nt.height,nt.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)):e.texImage3D(s.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(A.isFramebufferTexture){if(At)if(pt)e.texStorage2D(s.TEXTURE_2D,Qt,N,nt.width,nt.height);else{let ut=nt.width,ae=nt.height;for(let Ht=0;Ht<Qt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,N,ut,ae,0,Mt,Ut,null),ut>>=1,ae>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),m.add(A),ut.onpaint=le=>{let Xe=le.changedElements;for(let $n of m)Xe.includes($n.image)&&($n.needsUpdate=!0)},ut.requestPaint();return}let ae;try{ae=ut.getElementImageDefaultSize(nt)}catch(le){if(le.name!=="InvalidStateError")throw le;ut.requestPaint();return}let Ht=Math.ceil(ae.width),Ct=Math.ceil(ae.height);if(Ht===0||Ct===0)return;(At||I.__width!==Ht||I.__height!==Ct)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ht,Ct,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=Ht,I.__height=Ct),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,nt,{width:Ht,height:Ct}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(pt&&At){let ut=ee(ht[0]);e.texStorage2D(s.TEXTURE_2D,Qt,N,ut.width,ut.height)}for(let ut=0,ae=ht.length;ut<ae;ut++)j=ht[ut],pt?Et&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,Mt,Ut,j):e.texImage2D(s.TEXTURE_2D,ut,N,Mt,Ut,j);A.generateMipmaps=!1}else if(pt){if(At){let ut=ee(nt);e.texStorage2D(s.TEXTURE_2D,Qt,N,ut.width,ut.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Ut,nt)}else e.texImage2D(s.TEXTURE_2D,0,N,Mt,Ut,nt);M(A)&&A.mipmapsAutoUpdate===!0&&b(ct),St.__version=_t.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Dt(I,A,G){if(A.image.length!==6)return;let ct=ve(I,A),it=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+G);let _t=n.get(it);if(it.version!==_t.__version||ct===!0){e.activeTexture(s.TEXTURE0+G);let St=xe.getPrimaries(xe.workingColorSpace),et=A.colorSpace===qi?null:xe.getPrimaries(A.colorSpace),nt=A.colorSpace===qi||St===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ut=A.image[0]&&A.image[0].isDataTexture,N=[];for(let Ct=0;Ct<6;Ct++)!Mt&&!Ut?N[Ct]=_(A.image[Ct],!0,i.maxCubemapSize):N[Ct]=Ut?A.image[Ct].image:A.image[Ct],N[Ct]=Kt(A,N[Ct]);let j=N[0],ht=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),At=y(A.internalFormat,ht,pt,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,Qt=_t.__version===void 0||ct===!0,ut=it.dataReady,ae=T(A,j);ue(s.TEXTURE_CUBE_MAP,A);let Ht;if(A.isDepthTexture){if(At=v(A.format===Mi,A.type),Qt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,j.width,j.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,j.width,j.height,0,ht,pt,null)}else if(Mt){Et&&Qt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,At,j.width,j.height);for(let Ct=0;Ct<6;Ct++){Ht=N[Ct].mipmaps;for(let le=0;le<Ht.length;le++){let Xe=Ht[le];A.format!==Zn?ht!==null?Et?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,Xe.width,Xe.height,ht,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,At,Xe.width,Xe.height,0,Xe.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,0,0,Xe.width,Xe.height,ht,pt,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le,At,Xe.width,Xe.height,0,ht,pt,Xe.data)}}}else{if(Ht=A.mipmaps,Et&&Qt){Ht.length>0&&ae++;let Ct=ee(N[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ae,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Ut){Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,N[Ct].width,N[Ct].height,ht,pt,N[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,N[Ct].width,N[Ct].height,0,ht,pt,N[Ct].data);for(let le=0;le<Ht.length;le++){let $n=Ht[le].image[Ct].image;Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,$n.width,$n.height,ht,pt,$n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,At,$n.width,$n.height,0,ht,pt,$n.data)}}else{Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,pt,N[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,ht,pt,N[Ct]);for(let le=0;le<Ht.length;le++){let Xe=Ht[le];Et?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,0,0,ht,pt,Xe.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,le+1,At,ht,pt,Xe.image[Ct])}}}M(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),_t.__version=it.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function wt(I,A,G,ct,it,_t){let St=r.convert(G.format,G.colorSpace),et=r.convert(G.type),nt=y(G.internalFormat,St,et,G.normalized,G.colorSpace),Mt=n.get(A),Ut=n.get(G);if(Ut.__renderTarget=A,!Mt.__hasExternalTextures){let N=Math.max(1,A.width>>_t),j=Math.max(1,A.height>>_t);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,_t,nt,N,j,A.depth,0,St,et,null):e.texImage2D(it,_t,nt,N,j,0,St,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,it,Ut.__webglTexture,0,Ce(A)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,it,Ut.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(I,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){let ct=A.depthTexture,it=ct&&ct.isDepthTexture?ct.type:null,_t=v(A.stencilBuffer,it),St=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),_t,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),_t,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,_t,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,I)}else{let ct=A.textures;for(let it=0;it<ct.length;it++){let _t=ct[it],St=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),nt=y(_t.internalFormat,St,et,_t.normalized,_t.colorSpace);xt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),nt,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),nt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,nt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qt(I,A,G){let ct=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(A.depthTexture);it.__renderTarget=A;let _t=ct?A.depthTexture.image[0]:A.depthTexture.image;(!it.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ct?ft(A.depthTexture,0):Y(A.depthTexture,0);let St=it.__webglTexture,et=Ce(A),nt=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,Mt=A.depthTexture.format===Mi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===xi)xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,nt,St,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,nt,St,0);else if(A.depthTexture.format===Mi)xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Mt,nt,St,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,Mt,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function de(I){let A=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ct){let it=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ct.removeEventListener("dispose",it)};ct.addEventListener("dispose",it),A.__depthDisposeCallback=it}A.__boundDepthTexture=ct}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ct=0;ct<6;ct++)qt(A.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?qt(A.__webglFramebuffer[0],I,0):qt(A.__webglFramebuffer,I,0);else if(G){A.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ct]),A.__webglDepthbuffer[ct]===void 0)A.__webglDepthbuffer[ct]=s.createRenderbuffer(),oe(A.__webglDepthbuffer[ct],I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),oe(A.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function me(I,A,G){let ct=n.get(I);A!==void 0&&wt(ct.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&de(I)}function Te(I){let A=I.texture,G=n.get(I),ct=n.get(A);I.addEventListener("dispose",D),R(I);let it=I.textures,_t=I.isWebGLCubeRenderTarget===!0,St=it.length>1;if(St||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=A.version,o.memory.textures++),_t){G.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){G.__webglFramebuffer[et]=[];for(let nt=0;nt<A.mipmaps.length;nt++)G.__webglFramebuffer[et][nt]=s.createFramebuffer()}else G.__webglFramebuffer[et]=s.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)G.__webglFramebuffer[et]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(St)for(let et=0,nt=it.length;et<nt;et++){let Mt=n.get(it[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&xt(I)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];G.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[et]);let Mt=r.convert(nt.format,nt.colorSpace),Ut=r.convert(nt.type),N=y(nt.internalFormat,Mt,Ut,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),j=Ce(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,N,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,G.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),ue(s.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)wt(G.__webglFramebuffer[et][nt],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else wt(G.__webglFramebuffer[et],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let et=0,nt=it.length;et<nt;et++){let Mt=it[et],Ut=n.get(Mt),N=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(N,Ut.__webglTexture),ue(N,Mt),wt(G.__webglFramebuffer,I,Mt,s.COLOR_ATTACHMENT0+et,N,0),M(Mt)&&b(N)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ct.__webglTexture),ue(et,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)wt(G.__webglFramebuffer[nt],I,A,s.COLOR_ATTACHMENT0,et,nt);else wt(G.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,et,0);M(A)?b(et):A.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&de(I)}function O(I){let A=I.textures;for(let G=0,ct=A.length;G<ct;G++){let it=A[G];if(M(it)&&it.mipmapsAutoUpdate===!0){let _t=w(I),St=n.get(it).__webglTexture;e.bindTexture(_t,St),b(_t),e.unbindTexture()}}}let qe=[];function fe(I){if(I.samples>0){if(xt(I)===!1){let A=I.textures,G=I.width,ct=I.height,it=s.COLOR_BUFFER_BIT,_t=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(I),et=A.length>1;if(et)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=n.get(A[Mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ut,0)}s.blitFramebuffer(0,0,G,ct,0,0,G,ct,it,s.NEAREST),l===!0&&(qe.length=0,qe.push(s.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Mt,s.TEXTURE_2D,Ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ce(I){return Math.min(i.maxSamples,I.samples)}function xt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ve(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Kt(I,A){let G=I.colorSpace,ct=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==so&&G!==qi&&(xe.getTransfer(G)===Ae?(ct!==Zn||it!==an)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",G)),A}function ee(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=tt,this.getTextureUnits=dt,this.setTextureUnits=mt,this.setTexture2D=Y,this.setTexture2DArray=rt,this.setTexture3D=vt,this.setTextureCube=ft,this.rebindTextures=me,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xt,this.dispose=z}function hv(s,t){function e(n,i=qi){let r,o=xe.getTransfer(i);if(n===an)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return s.UNSIGNED_SHORT_5_5_5_1;if(n===qh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Xh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return s.BYTE;if(n===Wh)return s.SHORT;if(n===Ir)return s.UNSIGNED_SHORT;if(n===Il)return s.INT;if(n===oi)return s.UNSIGNED_INT;if(n===_n)return s.FLOAT;if(n===wn)return s.HALF_FLOAT;if(n===Yh)return s.ALPHA;if(n===Zh)return s.RGB;if(n===Zn)return s.RGBA;if(n===xi)return s.DEPTH_COMPONENT;if(n===Mi)return s.DEPTH_STENCIL;if(n===Pr)return s.RED;if(n===Dl)return s.RED_INTEGER;if(n===cs)return s.RG;if(n===Nl)return s.RG_INTEGER;if(n===Ul)return s.RGBA_INTEGER;if(n===Bo||n===zo||n===ko||n===Go)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===Vo||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Gl)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Ho||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Tn({vertexShader:uv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new lt(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends _i{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,f=null,u=null,d=null,p=typeof XRWebGLBinding!="undefined",g=new vu,x={},_=e.getContextAttributes(),M=null,b=null,w=[],y=[],v=new at,T=null,R=null,S=new Ze;S.viewport=new Se;let C=new Ze;C.viewport=new Se;let D=[S,C],L=new Tl,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=w[K];return Y===void 0&&(Y=new fr,w[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=w[K];return Y===void 0&&(Y=new fr,w[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=w[K];return Y===void 0&&(Y=new fr,w[K]=Y),Y.getHandSpace()};function k(K){let Y=y.indexOf(K.inputSource);if(Y===-1)return;let rt=w[Y];rt!==void 0&&(rt.update(K.inputSource,K.frame,c||o),rt.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",$);for(let K=0;K<w.length;K++){let Y=y[K];Y!==null&&(y[K]=null,w[K].disconnect(Y))}U=null,z=null,g.reset();for(let K in x)delete x[K];if(t.setRenderTarget(M),u=null,f=null,m=null,i=null,b=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&p&&(m=new XRWebGLBinding(i,e)),m},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,vt=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?Mi:xi,vt=_.stencil?Ls:oi);let Ot={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Ot),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new hn(f.textureWidth,f.textureHeight,{format:Zn,type:an,depthTexture:new Bi(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new hn(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:an,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),kt.setContext(i),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(K){for(let Y=0;Y<K.removed.length;Y++){let rt=K.removed[Y],vt=y.indexOf(rt);vt>=0&&(y[vt]=null,w[vt].disconnect(rt))}for(let Y=0;Y<K.added.length;Y++){let rt=K.added[Y],vt=y.indexOf(rt);if(vt===-1){for(let Ot=0;Ot<w.length;Ot++)if(Ot>=y.length){y.push(rt),vt=Ot;break}else if(y[Ot]===null){y[Ot]=rt,vt=Ot;break}if(vt===-1)break}let ft=w[vt];ft&&ft.connect(rt)}}function X(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let Y=K.near,rt=K.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),L.near=C.near=S.near=Y,L.far=C.far=S.far=rt,(U!==L.near||z!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,z=L.far),L.layers.mask=K.layers.mask|6,S.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let vt=K.parent,ft=L.cameras;X(L,vt);for(let Ot=0;Ot<ft.length;Ot++)X(ft[Ot],vt);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,L,vt)};function tt(K,Y,rt){rt===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(rt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=lo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return x[K]};let dt=null;function mt(K,Y){if(h=Y.getViewerPose(c||o),d=Y,h!==null){let rt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let vt=!1;rt.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let Xt=0;Xt<rt.length;Xt++){let ue=rt[Xt],ve=null;if(u!==null)ve=u.getViewport(ue);else{let yt=m.getViewSubImage(f,ue);ve=yt.viewport,Xt===0&&(t.setRenderTargetTextures(b,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(b))}let st=D[Xt];st===void 0&&(st=new Ze,st.layers.enable(Xt),st.viewport=new Se,D[Xt]=st),st.matrix.fromArray(ue.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ue.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ve.x,ve.y,ve.width,ve.height),Xt===0&&(L.matrix.copy(st.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(st)}let ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){m=n.getBinding();let Xt=m.getDepthInformation(rt[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,i.renderState)}if(ft&&ft.includes("camera-access")&&p){t.state.unbindTexture(),m=n.getBinding();for(let Xt=0;Xt<rt.length;Xt++){let ue=rt[Xt].camera;if(ue){let ve=x[ue];ve||(ve=new _o,x[ue]=ve);let st=m.getCameraImage(ue);ve.sourceTexture=st}}}}for(let rt=0;rt<w.length;rt++){let vt=y[rt],ft=w[rt];vt!==null&&ft!==void 0&&ft.update(vt,Y,c||o)}dt&&dt(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),d=null}let kt=new Qf;kt.setAnimationLoop(mt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}},fv=new Gt,l0=new te;l0.set(-1,0,0,0,1,0,0,0,1);function pv(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,eu(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,M,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),m(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&u(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),p(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,M):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===nn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===nn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),M=_.envMap,b=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(l0),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,M){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=M*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function m(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===nn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function p(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function mv(s,t,e,n){let i={},r={};function o(_,M){let b=M.program;n.uniformBlockBinding(_,b,i[_.id])}function a(_,M){let b=i[_.id];b===void 0&&(d(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(_,w);let y=t.render.frame;r[_.id]!==y&&(c(_),r[_.id]=y)}function l(_){let M=s.createBuffer(),b=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){let M=i[_.id],b=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,v=b.length;y<v;y++){let T=b[y];if(Array.isArray(T))for(let R=0,S=T.length;R<S;R++)h(T[R],y,R,w);else h(T,y,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,M,b,w){if(f(_,M,b,w)===!0){let y=_.__offset,v=_.value;if(Array.isArray(v)){let T=0;for(let R=0;R<v.length;R++){let S=v[R],C=p(S,!0);m(S,_.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,_.__data)}}function m(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function f(_,M,b,w){let y=_.value,v=M+"_"+b;if(Array.isArray(y)){w[v]===void 0&&(w[v]=[]);let T=w[v],R=!1;for(let S=0;S<y.length;S++)u(y[S],T,S)===!0&&(R=!0);return R}return u(y,w,v)}function u(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{let w=M[b];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function d(_){let M=_.uniforms,b=0,w=16;for(let v=0,T=M.length;v<T;v++){let R=Array.isArray(M[v])?M[v]:[M[v]];for(let S=0,C=R.length;S<C;S++){let D=R[S],L=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(M[v])||Array.isArray(D.value),z=b;for(let B=0,$=L.length;B<$;B++){let X=L[B],tt=p(X,U),dt=b%w,mt=dt%tt.boundary,kt=dt+mt;b+=mt,kt!==0&&w-kt<tt.storage&&(b+=w-kt),B===0&&(z=b),b+=tt.storage}let k=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new k((b-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let y=b%w;return y>0&&(b+=w-y),_.__size=b,_.__cache={},this}function p(_,M){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let M=_.target;M.removeEventListener("dispose",g),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:x}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function xv(){return Si===null&&(Si=new ts(gv,16,16,cs,wn),Si.name="DFG_LUT",Si.minFilter=en,Si.magFilter=en,Si.wrapS=gi,Si.wrapT=gi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var _c=class{constructor(t={}){let{canvas:e=gf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=an}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=u,g=new Set([Ul,Nl,Dl]),x=new Set([an,oi,Ir,Ls,Pl,Ll]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,y=null,v=[],T=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,C=!1,D=null,L=null,U=null,z=null;this._outputColorSpace=Fe;let k=0,B=0,$=null,X=-1,tt=null,dt=new Se,mt=new Se,kt=null,K=new Jt(0),Y=0,rt=e.width,vt=e.height,ft=1,Ot=null,Ee=null,Xt=new Se(0,0,rt,vt),ue=new Se(0,0,rt,vt),ve=!1,st=new es,yt=new el,gt=!1,Dt=!1,wt=new Gt,oe=new P,qt=new Se,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Te(){return $===null?ft:1}let O=n;function qe(E,F){return e.getContext(E,F)}let fe,Ce,xt,Ve,Kt,ee,I,A,G,ct,it,_t,St,et,nt,Mt,Ut,N,j,ht,pt,At,Et;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),O===null){let F="webgl2";if(O=qe(F,E),O===null)throw qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$t("WebGLRenderer: "+E.message),E}function Qt(){fe=new Cx(O),fe.init(),pt=new hv(O,fe),Ce=new xx(O,fe,t,pt),xt=new lv(O,fe),Ce.reversedDepthBuffer&&f&&xt.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),z=O.createFramebuffer(),Ve=new Px(O),Kt=new Z_,ee=new cv(O,fe,xt,Kt,Ce,pt,Ve),I=new Ex(S),A=new Im(O),At=new mx(O,A),G=new Rx(O,A,Ve,At),ct=new Dx(O,G,A,At,Ve),N=new Lx(O,Ce,ee),nt=new _x(Kt),it=new Y_(S,I,fe,Ce,At,nt),_t=new pv(S,Kt),St=new K_,et=new nv(fe),Ut=new px(S,I,xt,ct,d,l),Mt=new av(S,ct,Ce),Et=new mv(O,Ve,Ce,xt),j=new gx(O,fe,Ve),ht=new Ix(O,fe,Ve),Ve.programs=it.programs,S.capabilities=Ce,S.extensions=fe,S.properties=Kt,S.renderLists=St,S.shadowMap=Mt,S.state=xt,S.info=Ve}p!==an&&(R=new Ux(p,e.width,e.height,a,i,r));let ut=new yu(S,O);this.xr=ut,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(E){E===void 0||E===ft||(ft=E,this.setSize(rt,vt,!1))},this.getSize=function(E){return E.set(rt,vt)},this.setSize=function(E,F,J=!0){if(ut.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=E,vt=F,e.width=Math.floor(E*ft),e.height=Math.floor(F*ft),J===!0&&(e.style.width=E+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(rt*ft,vt*ft).floor()},this.setDrawingBufferSize=function(E,F,J){rt=E,vt=F,ft=J,e.width=Math.floor(E*J),e.height=Math.floor(F*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(p===an){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(dt)},this.getViewport=function(E){return E.copy(Xt)},this.setViewport=function(E,F,J,V){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,F,J,V),xt.viewport(dt.copy(Xt).multiplyScalar(Te()).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,F,J,V){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,F,J,V),xt.scissor(mt.copy(ue).multiplyScalar(Te()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(E){xt.setScissorTest(ve=E)},this.setOpaqueSort=function(E){Ot=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,J=!0){let V=0;if(E){let q=!1;if($!==null){let bt=$.texture.format;q=g.has(bt)}if(q){let bt=$.texture.type,Bt=x.has(bt),Tt=Ut.getClearColor(),It=Ut.getClearAlpha(),Yt=Tt.r,jt=Tt.g,ge=Tt.b;Bt?(_[0]=Yt,_[1]=jt,_[2]=ge,_[3]=It,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Yt,M[1]=jt,M[2]=ge,M[3]=It,O.clearBufferiv(O.COLOR,0,M))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),Ut.dispose(),St.dispose(),et.dispose(),ee.dispose(),Kt.dispose(),I.dispose(),ct.dispose(),G.dispose(),At.dispose(),Et.dispose(),it.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ou),ut.removeEventListener("sessionend",Bu),xs.stop()};function ae(E){E.preventDefault(),ao("WebGLRenderer: Context Lost."),C=!0}function Ht(){ao("WebGLRenderer: Context Restored."),C=!1;let E=Ve.autoReset,F=Mt.enabled,J=Mt.autoUpdate,V=Mt.needsUpdate,q=Mt.type;Qt(),Ve.autoReset=E,Mt.enabled=F,Mt.autoUpdate=J,Mt.needsUpdate=V,Mt.type=q}function Ct(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function le(E){let F=E.target;F.removeEventListener("dispose",le),Xe(F)}function Xe(E){$n(E),Kt.remove(E)}function $n(E){let F=Kt.get(E).programs;F!==void 0&&(F.forEach(function(J){it.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,J,V,q,bt){F===null&&(F=de);let Bt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Tt=up(E,F,J,V,q);xt.setMaterial(V,Bt);let It=J.index,Yt=1;if(V.wireframe===!0){if(It=G.getWireframeAttribute(J),It===void 0)return;Yt=2}let jt=J.drawRange,ge=J.attributes.position,Vt=jt.start*Yt,pe=(jt.start+jt.count)*Yt;bt!==null&&(Vt=Math.max(Vt,bt.start*Yt),pe=Math.min(pe,(bt.start+bt.count)*Yt)),It!==null?(Vt=Math.max(Vt,0),pe=Math.min(pe,It.count)):ge!=null&&(Vt=Math.max(Vt,0),pe=Math.min(pe,ge.count));let He=pe-Vt;if(He<0||He===1/0)return;At.setup(q,V,Tt,J,It);let Ie,Re=j;if(It!==null&&(Ie=A.get(It),Re=ht,Re.setIndex(Ie)),q.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Te()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(q.isLine){let fn=V.linewidth;fn===void 0&&(fn=1),xt.setLineWidth(fn*Te()),q.isLineSegments?Re.setMode(O.LINES):q.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else q.isPoints?Re.setMode(O.POINTS):q.isSprite&&Re.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let fn=q._multiDrawStarts,zt=q._multiDrawCounts,Mn=q._multiDrawCount,we=It?A.get(It).bytesPerElement:1,_s=Kt.get(V).currentProgram.getUniforms();for(let pn=0;pn<Mn;pn++)_s.setValue(O,"_gl_DrawID",pn),Re.render(fn[pn]/we,zt[pn])}else if(q.isInstancedMesh)Re.renderInstances(Vt,He,q.count);else if(J.isInstancedBufferGeometry){let fn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,zt=Math.min(J.instanceCount,fn);Re.renderInstances(Vt,He,zt)}else Re.render(Vt,He)};function Fu(E,F,J,V){D!==null&&E.isNodeMaterial&&D.setObject(V,E),gt===!0&&nt.setState(E,J,!1),E.transparent===!0&&E.side===Oe&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,Gr(E,F,V),E.side=as,E.needsUpdate=!0,Gr(E,F,V),E.side=Oe):Gr(E,F,V)}this.compile=function(E,F,J=null){J===null&&(J=E),D!==null&&D.renderStart(E,F,J),y=et.get(J),y.init(F),T.push(y),J.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),E!==J&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),D!==null&&D.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,gt=nt.init(this.clippingPlanes,Dt),gt===!0&&nt.setGlobalState(this.clippingPlanes,F),D!==null&&Mt.render(y.state.shadowsArray,J,F);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Bt=0;Bt<bt.length;Bt++){let Tt=bt[Bt];Fu(Tt,J,F,q),V.add(Tt)}else Fu(bt,J,F,q),V.add(bt)}),y=T.pop(),D!==null&&D.renderEnd(),V},this.compileAsync=function(E,F,J=null){let V=this.compile(E,F,J);return new Promise(q=>{function bt(){if(V.forEach(function(Bt){let It=Kt.get(Bt).currentProgram;(It===void 0||It.isReady())&&V.delete(Bt)}),V.size===0){q(E);return}setTimeout(bt,10)}fe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Bc=null;function cp(E){Bc&&Bc(E)}function Ou(){xs.stop()}function Bu(){xs.start()}let xs=new Qf;xs.setAnimationLoop(cp),typeof self!="undefined"&&xs.setContext(self),this.setAnimationLoop=function(E){Bc=E,ut.setAnimationLoop(E),E===null?xs.stop():xs.start()},ut.addEventListener("sessionstart",Ou),ut.addEventListener("sessionend",Bu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(E,F);let J=ut.enabled===!0&&ut.isPresenting===!0,V=R!==null&&($===null||J)&&R.begin(S,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(F),F=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,F,$),y=et.get(E,T.length),y.init(F),y.state.textureUnits=ee.getTextureUnits(),T.push(y),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?yt.setFromArrayCamera(F):st.setFromProjectionMatrix(wt,Hn,F.reversedDepth),Dt=this.localClippingEnabled,gt=nt.init(this.clippingPlanes,Dt),w=St.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Bt=S.xr.getDepthSensingMesh();Bt!==null&&zc(Bt,F,-1/0,S.sortObjects)}zc(E,F,0,S.sortObjects),w.finish(),D!==null&&D.updateLights(y.state.lightsArray),S.sortObjects===!0&&w.sort(Ot,Ee),me=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,me&&Ut.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),gt===!0&&nt.beginShadows();let q=y.state.shadowsArray;if(Mt.render(q,E,F),gt===!0&&nt.endShadows(),(V&&R.hasRenderPass())===!1){let Bt=w.opaque,Tt=w.transmissive;if(y.setupLights(),F.isArrayCamera){let It=F.cameras;if(Tt.length>0)for(let Yt=0,jt=It.length;Yt<jt;Yt++){let ge=It[Yt];ku(Bt,Tt,E,ge)}me&&Ut.render(E);for(let Yt=0,jt=It.length;Yt<jt;Yt++){let ge=It[Yt];zu(w,E,ge,ge.viewport)}}else Tt.length>0&&ku(Bt,Tt,E,F),me&&Ut.render(E),zu(w,E,F)}$!==null&&B===0&&(ee.updateMultisampleRenderTarget($),ee.updateRenderTargetMipmap($)),V&&R.end(S),E.isScene===!0&&E.onAfterRender(S,E,F),At.resetDefaultState(),X=-1,tt=null,T.pop(),T.length>0?(y=T[T.length-1],ee.setTextureUnits(y.state.textureUnits),gt===!0&&nt.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,D!==null&&D.renderEnd()};function zc(E,F,J,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Bt=F.isArrayCamera?yt:st;if(!E.frustumCulled||E.intersectsFrustum(Bt)){V&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let Tt=ct.update(E),It=E.material;It.visible&&w.push(E,Tt,It,J,qt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Bt=F.isArrayCamera?yt:st;if(!E.frustumCulled||E.intersectsFrustum(Bt)){let Tt=ct.update(E),It=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),qt.copy(Tt.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Yt=Tt.groups;for(let jt=0,ge=Yt.length;jt<ge;jt++){let Vt=Yt[jt],pe=It[Vt.materialIndex];pe&&pe.visible&&w.push(E,Tt,pe,J,qt.z,Vt,F)}}else It.visible&&w.push(E,Tt,It,J,qt.z,null,F)}}}let bt=E.children;for(let Bt=0,Tt=bt.length;Bt<Tt;Bt++)zc(bt[Bt],F,J,V)}function zu(E,F,J,V){let{opaque:q,transmissive:bt,transparent:Bt}=E;y.setupLightsView(J),gt===!0&&nt.setGlobalState(S.clippingPlanes,J),V&&xt.viewport(dt.copy(V)),q.length>0&&oa(q,F,J),bt.length>0&&oa(bt,F,J),Bt.length>0&&oa(Bt,F,J),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function ku(E,F,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Vt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new hn(1,1,{generateMipmaps:!0,type:Vt?wn:an,minFilter:Wi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let bt=y.state.transmissionRenderTarget[V.id],Bt=V.viewport||dt;bt.setSize(Bt.z*S.transmissionResolutionScale,Bt.w*S.transmissionResolutionScale);let Tt=S.getRenderTarget(),It=S.getActiveCubeFace(),Yt=S.getActiveMipmapLevel();S.setRenderTarget(bt),S.getClearColor(K),Y=S.getClearAlpha(),Y<1&&S.setClearColor(16777215,.5),S.clear(),me&&Ut.render(J);let jt=S.toneMapping;S.toneMapping=Bn;let ge=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),gt===!0&&nt.setGlobalState(S.clippingPlanes,V),oa(E,J,V),ee.updateMultisampleRenderTarget(bt),ee.updateRenderTargetMipmap(bt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let pe=0,He=F.length;pe<He;pe++){let Ie=F[pe],{object:Re,geometry:fn,material:zt,group:Mn}=Ie;if(zt.side===Oe&&Re.layers.test(V.layers)){let we=zt.side;zt.side=nn,zt.needsUpdate=!0,Gu(Re,J,V,fn,zt,Mn),zt.side=we,zt.needsUpdate=!0,Vt=!0}}Vt===!0&&(ee.updateMultisampleRenderTarget(bt),ee.updateRenderTargetMipmap(bt))}S.setRenderTarget(Tt,It,Yt),S.setClearColor(K,Y),ge!==void 0&&(V.viewport=ge),S.toneMapping=jt}function oa(E,F,J){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,bt=E.length;q<bt;q++){let Bt=E[q],{object:Tt,geometry:It,group:Yt}=Bt,jt=Bt.material;jt.allowOverride===!0&&V!==null&&(jt=V),Tt.layers.test(J.layers)&&Gu(Tt,F,J,It,jt,Yt)}}function Gu(E,F,J,V,q,bt){D!==null&&q.isNodeMaterial&&D.setObject(E,q),E.onBeforeRender(S,F,J,V,q,bt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(S,F,J,V,E,bt),q.transparent===!0&&q.side===Oe&&q.forceSinglePass===!1?(q.side=nn,q.needsUpdate=!0,S.renderBufferDirect(J,F,V,q,E,bt),q.side=as,q.needsUpdate=!0,S.renderBufferDirect(J,F,V,q,E,bt),q.side=Oe):S.renderBufferDirect(J,F,V,q,E,bt),E.onAfterRender(S,F,J,V,q,bt)}function Vu(E){let F=0;for(let J of E)J.texture!==null&&F++;return F}function Gr(E,F,J){F.isScene!==!0&&(F=de);let V=Kt.get(E),q=y.state.lights,bt=y.state.shadowsArray,Bt=q.state.version,Tt=it.getParameters(E,q.state,bt,F,J,y.state.lightProbeGridArray),It=it.getProgramCacheKey(Tt),Yt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=I.get(E.envMap||V.environment,jt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",le),Yt=new Map,V.programs=Yt,V.programVariants=new Map);let ge=Yt.get(It);if(ge!==void 0){if(V.currentProgram===ge&&V.lightsStateVersion===Bt)return Wu(E,Tt),ge}else Tt.uniforms=it.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,J,Tt),E.onBeforeCompile(Tt,S),ge=it.acquireProgram(Tt,It),Yt.set(It,ge),V.uniforms=Tt.uniforms;let Vt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),Wu(E,Tt),V.needsLights=fp(E),V.lightsStateVersion=Bt,V.needsLights&&(Vt.ambientLightColor.value=q.state.ambient,Vt.sunLights.value=q.state.sun,Vt.sunLightShadows.value=q.state.sunShadow,Vt.directionalLights.value=q.state.directional,Vt.directionalLightShadows.value=q.state.directionalShadow,Vt.spotLights.value=q.state.spot,Vt.spotLightShadows.value=q.state.spotShadow,Vt.rectAreaLights.value=q.state.rectArea,Vt.ltc_1.value=q.state.rectAreaLTC1,Vt.ltc_2.value=q.state.rectAreaLTC2,Vt.pointLights.value=q.state.point,Vt.pointLightShadows.value=q.state.pointShadow,Vt.hemisphereLights.value=q.state.hemi,Vt.sunShadowMatrix.value=q.state.sunShadowMatrix,Vt.sunShadowCascade.value=q.state.sunShadowCascade,Vt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Vt.spotLightMatrix.value=q.state.spotLightMatrix,Vt.spotLightMap.value=q.state.spotLightMap,Vt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Vu(y.state.lightProbeGridArray),V.currentProgram=ge,V.uniformsList=null,ge}function hp(E,F,J,V,q){let bt=Kt.get(E),Bt=bt.currentProgram.id+","+V+","+q,Tt=bt.programVariants.get(Bt);return Tt===void 0?(Tt=Gr(E,F,J),bt.programVariants.set(Bt,Tt)):(bt.currentProgram=Tt,bt.uniformsList=null,bt.outputColorSpace=V,bt.toneMapping=q),Tt}function Hu(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Lr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Wu(E,F){let J=Kt.get(E);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function up(E,F,J,V,q){F.isScene!==!0&&(F=de),ee.resetTextureUnits();let bt=F.fog,Bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,Tt=$===null?S.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:xe.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Yt=I.get(V.envMap||Bt,It),jt=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ge=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Vt=!!J.morphAttributes.position,pe=!!J.morphAttributes.normal,He=!!J.morphAttributes.color,Ie=Bn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ie=S.toneMapping);let Re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,fn=Re!==void 0?Re.length:0,zt=Kt.get(V),Mn=y.state.lights;if(gt===!0&&(Dt===!0||E!==tt)){let Pe=E===tt&&V.id===X;nt.setState(V,E,Pe)}let we=!1,_s=!1;V.version===zt.__version?zt.needsLights&&zt.lightsStateVersion!==Mn.state.version||q.isBatchedMesh&&zt.batching===!1||!q.isBatchedMesh&&zt.batching===!0||q.isBatchedMesh&&zt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&zt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&zt.instancing===!1||!q.isInstancedMesh&&zt.instancing===!0||q.isSkinnedMesh&&zt.skinning===!1||!q.isSkinnedMesh&&zt.skinning===!0||q.isInstancedMesh&&zt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&zt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&zt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&zt.instancingMorph===!1&&q.morphTexture!==null||zt.envMap!==Yt||V.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==nt.numPlanes||zt.numIntersection!==nt.numIntersection)||zt.vertexAlphas!==jt||zt.vertexTangents!==ge||zt.morphTargets!==Vt||zt.morphNormals!==pe||zt.morphColors!==He||zt.morphTargetsCount!==fn||zt.numLightProbeGrids!==Vu(y.state.lightProbeGridArray)?we=!0:(zt.outputColorSpace!==Tt||zt.toneMapping!==Ie)&&(_s=!0):(we=!0,zt.__version=V.version);let pn=zt.currentProgram;(we===!0||_s===!0)&&(pn=_s===!0?hp(V,F,q,Tt,Ie):Gr(V,F,q),D&&V.isNodeMaterial&&D.onUpdateProgram(V,pn,zt));let aa=!1,Ji=!1,vs=!1,Me=pn.getUniforms(),on=zt.uniforms;if(xt.useProgram(pn.program)&&(aa=!0,Ji=!0,vs=!0),V.id!==X&&(X=V.id,Ji=!0),aa||tt!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(O,"projectionMatrix",E.projectionMatrix),Me.setValue(O,"viewMatrix",E.matrixWorldInverse);let tn=Me.map.cameraPosition;tn!==void 0&&tn.setValue(O,oe.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&Me.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Me.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Ji=!0,vs=!0)}if(zt.needsLights&&(Mn.state.sunShadowMap.length>0&&Me.setValue(O,"sunShadowMap",Mn.state.sunShadowMap,ee),Mn.state.directionalShadowMap.length>0&&Me.setValue(O,"directionalShadowMap",Mn.state.directionalShadowMap,ee),Mn.state.spotShadowMap.length>0&&Me.setValue(O,"spotShadowMap",Mn.state.spotShadowMap,ee),Mn.state.pointShadowMap.length>0&&Me.setValue(O,"pointShadowMap",Mn.state.pointShadowMap,ee)),q.isSkinnedMesh){Me.setOptional(O,q,"bindMatrix"),Me.setOptional(O,q,"bindMatrixInverse");let Pe=q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),Me.setValue(O,"boneTexture",Pe.boneTexture,ee))}q.isBatchedMesh&&(Me.setOptional(O,q,"batchingTexture"),Me.setValue(O,"batchingTexture",q._matricesTexture,ee),Me.setOptional(O,q,"batchingIdTexture"),Me.setValue(O,"batchingIdTexture",q._indirectTexture,ee),Me.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&Me.setValue(O,"batchingColorTexture",q._colorsTexture,ee));let Qn=J.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&N.update(q,J,pn),(Ji||zt.receiveShadow!==q.receiveShadow)&&(zt.receiveShadow=q.receiveShadow,Me.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(on.envMapIntensity.value=F.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=xv()),Ji){if(Me.setValue(O,"toneMappingExposure",S.toneMappingExposure),zt.needsLights&&dp(on,vs),bt&&V.fog===!0&&_t.refreshFogUniforms(on,bt),_t.refreshMaterialUniforms(on,V,ft,vt,y.state.transmissionRenderTarget[E.id]),zt.needsLights&&zt.numLightProbeGrids>0){let Pe=b,tn=0;for(let fi of y.state.lightProbeGridArray)fi.texture!==null&&(Pe.textures[tn]=fi.texture,Pe.min[tn]=fi.boundingBox.min,Pe.max[tn]=fi.boundingBox.max,Pe.resolution[tn]=fi.resolution,Pe.intensity[tn]=fi.intensity,tn++);for(let fi in Pe)Pe[fi].length=tn;on.probesSH.value=Pe.textures,on.probesMin.value=Pe.min,on.probesMax.value=Pe.max,on.probesResolution.value=Pe.resolution,on.probesIntensity.value=Pe.intensity}Lr.upload(O,Hu(zt),on,ee)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Lr.upload(O,Hu(zt),on,ee),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Me.setValue(O,"center",q.center),Me.setValue(O,"modelViewMatrix",q.modelViewMatrix),Me.setValue(O,"normalMatrix",q.normalMatrix),Me.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Pe=V.uniformsGroups;for(let tn=0,fi=Pe.length;tn<fi;tn++){let Xu=Pe[tn];Et.update(Xu,pn),Et.bind(Xu,pn)}}return pn}function dp(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function fp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,F,J){let V=Kt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Kt.get(E.texture).__webglTexture=F,Kt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let J=Kt.get(E);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,J=0){$=E,k=F,B=J;let V=null,q=!1,bt=!1;if(E){let Tt=Kt.get(E);if(Tt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),dt.copy(E.viewport),mt.copy(E.scissor),kt=E.scissorTest,xt.viewport(dt),xt.scissor(mt),xt.setScissorTest(kt),X=-1;return}else if(Tt.__webglFramebuffer===void 0)ee.setupRenderTarget(E);else if(Tt.__hasExternalTextures)ee.rebindTextures(E,Kt.get(E.texture).__webglTexture,Kt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let jt=E.depthTexture;if(Tt.__boundDepthTexture!==jt){if(jt!==null&&Kt.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(bt=!0);let Yt=Kt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Yt[F])?V=Yt[F][J]:V=Yt[F],q=!0):E.samples>0&&ee.useMultisampledRTT(E)===!1?V=Kt.get(E).__webglMultisampledFramebuffer:Array.isArray(Yt)?V=Yt[J]:V=Yt,dt.copy(E.viewport),mt.copy(E.scissor),kt=E.scissorTest}else dt.copy(Xt).multiplyScalar(ft).round(),mt.copy(ue).multiplyScalar(ft).round(),kt=ve;if(J!==0&&(V=L),xt.bindFramebuffer(O.FRAMEBUFFER,V)&&xt.drawBuffers(E,V),xt.viewport(dt),xt.scissor(mt),xt.setScissorTest(kt),q){let Tt=Kt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,J)}else if(bt){let Tt=F;for(let It=0;It<E.textures.length;It++){let Yt=Kt.get(E.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,Yt.__webglTexture,J,Tt)}}else if(E!==null&&J!==0){let Tt=Kt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,J)}X=-1};function qu(E){let F=Kt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ce.textureFormatReadable(E.format),F.__typeReadable=Ce.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,J,V,q,bt,Bt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It){let Yt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let jt=E.textures[Tt],ge=jt.format,Vt=jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let pe=qu(jt);if(pe.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&J>=0&&J<=E.height-q&&O.readPixels(F,J,V,q,pt.convert(ge),pt.convert(Vt),bt)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,F,J,V,q,bt,Bt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Kt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Bt!==void 0&&(It=It[Bt]),Array.isArray(It)&&(It=It[0]),It)if(F>=0&&F<=E.width-V&&J>=0&&J<=E.height-q){let Yt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let jt=E.textures[Tt],ge=jt.format,Vt=jt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let pe=qu(jt);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.bufferData(O.PIXEL_PACK_BUFFER,bt.byteLength,O.STREAM_READ),O.readPixels(F,J,V,q,pt.convert(ge),pt.convert(Vt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,Yt);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await _f(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,He),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,bt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(He),O.deleteSync(Ie),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,J=0){let V=Math.pow(2,-J),q=Math.floor(E.image.width*V),bt=Math.floor(E.image.height*V),Bt=F!==null?F.x:0,Tt=F!==null?F.y:0;ee.setTexture2D(E,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Bt,Tt,q,bt),xt.unbindTexture()},this.copyTextureToTexture=function(E,F,J=null,V=null,q=0,bt=0){let Bt,Tt,It,Yt,jt,ge,Vt,pe,He,Ie=E.isCompressedTexture?E.mipmaps[bt]:E.image;if(J!==null)Bt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,It=J.isBox3?J.max.z-J.min.z:1,Yt=J.min.x,jt=J.min.y,ge=J.isBox3?J.min.z:0;else{let Me=Math.pow(2,-q);Bt=Math.floor(E.width*Me),Tt=Math.floor(E.height*Me),E.isDataArrayTexture?It=Ie.depth:E.isData3DTexture?It=Math.floor(Ie.depth*Me):It=1,Yt=0,jt=0,ge=0}V!==null?(Vt=V.x,pe=V.y,He=V.z):(Vt=0,pe=0,He=0);let Re=pt.convert(F.format),fn=pt.convert(F.type),zt;F.isData3DTexture?(ee.setTexture3D(F,0),zt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),zt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),zt=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Mn=xt.getParameter(O.UNPACK_ROW_LENGTH),we=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),_s=xt.getParameter(O.UNPACK_SKIP_PIXELS),pn=xt.getParameter(O.UNPACK_SKIP_ROWS),aa=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Yt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,jt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,ge);let Ji=E.isDataArrayTexture||E.isData3DTexture,vs=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Me=Kt.get(E),on=Kt.get(F),Qn=Kt.get(Me.__renderTarget),Pe=Kt.get(on.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Qn.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let tn=0;tn<It;tn++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(E).__webglTexture,q,ge+tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.get(F).__webglTexture,bt,He+tn)),O.blitFramebuffer(Yt,jt,Yt+Bt,jt+Tt,Vt,pe,Vt+Bt,pe+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Kt.has(E)){let Me=Kt.get(E),on=Kt.get(F);xt.bindFramebuffer(O.READ_FRAMEBUFFER,U),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Qn=0;Qn<It;Qn++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Me.__webglTexture,q,ge+Qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,q),vs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,on.__webglTexture,bt,He+Qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,on.__webglTexture,bt),q!==0?O.blitFramebuffer(Yt,jt,Yt+Bt,jt+Tt,Vt,pe,Vt+Bt,pe+Tt,O.COLOR_BUFFER_BIT,O.NEAREST):vs?O.copyTexSubImage3D(zt,bt,Vt,pe,He+Qn,Yt,jt,Bt,Tt):O.copyTexSubImage2D(zt,bt,Vt,pe,Yt,jt,Bt,Tt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else vs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(zt,bt,Vt,pe,He,Bt,Tt,It,Re,fn,Ie.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(zt,bt,Vt,pe,He,Ie.width,Ie.height,It,Re,Ie.data):O.texSubImage3D(zt,bt,Vt,pe,He,Bt,Tt,It,Re,fn,Ie):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Bt,Tt,Re,fn,Ie.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Ie.width,Ie.height,Re,Ie.data):O.texSubImage2D(O.TEXTURE_2D,bt,Vt,pe,Bt,Tt,Re,fn,Ie);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,_s),xt.pixelStorei(O.UNPACK_SKIP_ROWS,pn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,aa),bt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(zt),xt.unbindTexture()},this.initRenderTarget=function(E){Kt.get(E).__webglFramebuffer===void 0&&ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ee.setTextureCube(E,0):E.isData3DTexture?ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ee.setTexture2DArray(E,0):ee.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){k=0,B=0,$=null,xt.reset(),At.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Mc=class extends Xn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new un;t.deleteAttribute("uv");let e=new ye({side:nn}),n=new ye,i=new Vi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Nn(t,n,6),a=new Je;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new lt(t,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new lt(t,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new lt(t,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new lt(t,Fr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let f=new lt(t,Fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let u=new lt(t,Fr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(s){return new Co({color:0,emissive:16777215,emissiveIntensity:s})}function hs(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new ne;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let m=s[h],f=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in m.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(m.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in m.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[d].length!==s[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(m.morphAttributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=m.index.count;else if(m.attributes.position!==void 0)d=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,m=[];for(let f=0;f<s.length;++f){let u=s[f].index;for(let d=0;d<u.count;++d)m.push(u.getX(d)+h);h+=s[f].attributes.position.count}l.setIndex(m)}for(let h in r){let m=c0(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<m;++f){let u=[];for(let p=0;p<o[h].length;++p)u.push(o[h][p][f]);let d=c0(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function c0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=h.isInterleavedBufferAttribute?_n:h.gpuType;if(i===-1&&(i=m),i!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new se(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let m=l/e;for(let f=0,u=h.count;f<u;f++)for(let d=0;d<e;d++){let p=h.getComponent(f,d);a.setComponent(f+m,d,p)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var d0=new Float64Array(1),h0=new Int32Array(d0.buffer);function f0(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e=s.getIndex(),n=Object.values(s.attributes),i=0;for(let y of n)i+=y.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*i),m=0;for(let y of n){let v=y.itemSize;for(let T=0;T<r;T++)for(let R=0;R<v;R++){let S=Math.trunc(y.getComponent(T,R)*l+c)+0;h[T*i+m+R]=S===S?S:.5}m+=v}let f=1;for(;f<r*2;)f<<=1;let u=f-1,d=new Uint32Array(f).fill(4294967295),p=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(o),_=0;for(let y=0;y<o;y++){let v=e?e.getX(y):y,T=p[v];if(T===4294967295){let R=v*i,S=-2128831035;for(let D=0;D<i;D++)d0[0]=h[R+D],S^=h0[0]^h0[1],S=Math.imul(S,2654435761),S^=S>>>16;S=Math.imul(S,2246822507),S^=S>>>13,S=Math.imul(S,3266489909),S^=S>>>16;let C=S&u;for(;;){let D=d[C];if(D===4294967295){g[_]=v,T=_++,d[C]=v;break}let L=D*i,U=!0;for(let z=0;z<i;z++)if(h[L+z]!==h[R+z]){U=!1;break}if(U){T=p[D];break}C=C+1&u}p[v]=T}x[y]=T}let M=g.subarray(0,_),b=new Map,w=s.clone();for(let y in s.attributes)w.setAttribute(y,u0(s.attributes[y],M,b));for(let y in s.morphAttributes)w.morphAttributes[y]=s.morphAttributes[y].map(v=>u0(v,M,b));return w.setIndex(_>65535?new As(x.buffer,1):new ws(x,1)),w}function p0(s,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=s.index?s.toNonIndexed():s,i=n.attributes.position,r=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(r*3);for(let w=0;w<r;w++)o[3*w+0]=i.getX(w),o[3*w+1]=i.getY(w),o[3*w+2]=i.getZ(w)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let w=0;w<c;w++){let y=9*w,v=o[y+0],T=o[y+1],R=o[y+2],S=o[y+3],C=o[y+4],D=o[y+5],L=o[y+6],U=o[y+7],z=o[y+8],k=L-S,B=U-C,$=z-D,X=v-S,tt=T-C,dt=R-D,mt=B*dt-$*tt,kt=$*X-k*dt,K=k*tt-B*X,Y=1/(Math.sqrt(mt*mt+kt*kt+K*K)||1);h[3*w+0]=mt*Y,h[3*w+1]=kt*Y,h[3*w+2]=K*Y}let m=new Int32Array(r),f=new Float64Array(r*3),u=1;for(;u<r*2;)u<<=1;let d=u-1,p=new Int32Array(u),g=0;for(let w=0;w<r;w++){let y=3*w,v=Math.trunc(o[y+0]*l),T=Math.trunc(o[y+1]*l),R=Math.trunc(o[y+2]*l),S=(Math.imul(v,73856093)^Math.imul(T,19349663)^Math.imul(R,83492791))&d;for(;;){let C=p[S];if(C===0){let L=3*g;f[L+0]=v,f[L+1]=T,f[L+2]=R,p[S]=g+1,m[w]=g++;break}let D=3*(C-1);if(f[D+0]===v&&f[D+1]===T&&f[D+2]===R){m[w]=C-1;break}S=S+1&d}}let x=new Int32Array(g+1);for(let w=0;w<r;w++)x[m[w]+1]++;for(let w=0;w<g;w++)x[w+1]+=x[w];let _=new Int32Array(r),M=x.slice(0,g);for(let w=0;w<c;w++){let y=3*w;_[M[m[y+0]]++]=w,_[M[m[y+1]]++]=w,_[M[m[y+2]]++]=w}let b=new Float32Array(r*3);for(let w=0;w<c;w++){let y=3*w,v=h[y+0],T=h[y+1],R=h[y+2];for(let S=0;S<3;S++){let C=y+S,D=m[C],L=0,U=0,z=0;for(let B=x[D],$=x[D+1];B<$;B++){let X=3*_[B],tt=h[X+0],dt=h[X+1],mt=h[X+2];v*tt+T*dt+R*mt>a&&(L+=tt,U+=dt,z+=mt)}let k=1/(Math.sqrt(L*L+U*U+z*z)||1);b[3*C+0]=L*k,b[3*C+1]=U*k,b[3*C+2]=z*k}}return n.setAttribute("normal",new se(b,3,!1)),n}function u0(s,t,e=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,o=n?e.get(i):void 0;if(o===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&e.set(i,o)}let a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}function Nt(s,t,e,n,i=.1){let[r,o,a,l]=Array.isArray(i)?i:[i,i,i,i];return[[s+r,e],[t-o,e],[t,e+o],[t,n-a],[t-a,n],[s+l,n],[s,n-l],[s,e+r]]}var Ue=(s,t=24,e=0,n=0,i=1)=>Array.from({length:t},(r,o)=>{let a=o/t*Math.PI*2;return[e+Math.cos(a)*s,n+Math.sin(a)*s*i]}),_v=(s,t)=>{let e=0,n=0;s.forEach(o=>{e+=o[0]/s.length,n+=o[1]/s.length});let i=Math.max(...s.map(o=>Math.abs(o[0]-e))),r=Math.max(...s.map(o=>Math.abs(o[1]-n)));return s.map(([o,a])=>[e+(o-e)*(1-t/i),n+(a-n)*(1-t/r)])};function ie(s,t=!0){let e=[],n=(a,l,c)=>e.push(...a,...l,...c),i=s.map(([a,l])=>l.map(([c,h])=>[c,h,a])),r=i[0].length;for(let a=0;a+1<i.length;a++)for(let l=0;l<r;l++){let c=(l+1)%r,h=i[a][l],m=i[a][c],f=i[a+1][c],u=i[a+1][l];n(h,m,f),n(h,f,u)}if(t){let a=(l,c)=>{Ni.triangulateShape(l.map(m=>new at(m[0],m[1])),[]).forEach(([m,f,u])=>c?n(l[m],l[u],l[f]):n(l[m],l[f],l[u]))};a(i[0],!0),a(i[i.length-1],!1)}let o=new ne;return o.setAttribute("position",new Ft(e,3)),o}function Ti(s,t,e,n=.1){let i=_v(e,n);return ie([[s,i],[s+n,e],[t-n,e],[t,i]])}var ot=(s,t,e,n,i,r,o=.06)=>Ti(i,r,Nt(s,t,e,n,o),Math.min(o,(r-i)/3)),Z=(s,t=32,e=0,n=0,i=!0)=>ie(s.map(([r,o])=>[r,Ue(Math.max(o,.001),t,e,n)]),i);function Q(s,t,e=.12,n=[],i=0,r=2){let o=new yi;typeof s=="function"?s(o):o.setFromPoints(s.map(l=>new at(l[0],l[1]))),n.forEach(l=>{let c=new zi;typeof l=="function"?l(c):c.setFromPoints(l.map(h=>new at(h[0],h[1]))),o.holes.push(c)});let a=new ki(o,{depth:Math.max(.01,t-2*e),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:r,curveSegments:10});return a.translate(0,0,-(t-2*e)/2),a.rotateY(Math.PI/2),a.translate(i,0,0),a}function _e(s,t,e,n,i,r=18){let o=Z([[-i,e*.8],[-i+e*.2,e],[-n-e*.2,e],[-n,e*.8]],r);return o.rotateY(-Math.PI/2),o.translate(0,t,s),o}var ds=(s,t,e,n)=>i=>{let r=(n-e)/2,o=(e+n)/2;i.moveTo(s+r,e),i.lineTo(t-r,e),i.absarc(t-r,o,r,-Math.PI/2,Math.PI/2,!1),i.lineTo(s+r,n),i.absarc(s+r,o,r,Math.PI/2,Math.PI*1.5,!1)},re=(s,t=0,e=0,n=0,i=0,r=0,o=0)=>(i&&s.rotateX(i),r&&s.rotateY(r),o&&s.rotateZ(o),s.translate(t,e,n),s);function vv(s,t){s=s.index?s.toNonIndexed():s;for(let f of Object.keys(s.attributes))f!=="position"&&s.deleteAttribute(f);s=p0(s,t.crease||.55);let e=s.attributes.position,n=e.count,i=new Float32Array(n*2),r=new Float32Array(n*3),o=new P,a=new P,l=new P,c=new P,h=new P,m=new P;for(let f=0;f<n;f+=3){o.fromBufferAttribute(e,f),a.fromBufferAttribute(e,f+1),l.fromBufferAttribute(e,f+2),c.subVectors(a,o),h.subVectors(l,o),m.crossVectors(c,h);let u=m.length(),d=Math.max(c.length(),h.length(),a.distanceTo(l)),p=d>0?u/d:0;m.divideScalar(u||1);let g=Math.abs(m.x),x=Math.abs(m.y),_=Math.abs(m.z),M=t.wear&&p<.17?t.wear:0,b=t.off||0;[o,a,l].forEach((w,y)=>{let v=g>=x&&g>=_?[w.z,w.y]:x>=_?[w.x+3.3,w.z]:[w.x,w.y+5.1];i[(f+y)*2]=v[0]+b,i[(f+y)*2+1]=v[1]+b*.7;let T=Math.sin(w.z*1.7+w.y*2.3)*Math.sin(w.z*.63-w.x*1.9),R=1+M*Math.max(0,.55+T);for(let S=0;S<3;S++)r[(f+y)*3+S]=R})}return s.setAttribute("uv",new se(i,2)),s.setAttribute("color",new se(r,3)),s}var Lt=class{constructor(t){this.m=t,this.l={},this.g=new Pt,this.n=0}add(t,e,n={}){let i={steel:1.5,alu:.6,poly:.3,bright:.4,gold:.5,blue:1.2,olive:1}[t]||0;return(this.l[t]=this.l[t]||[]).push(vv(e,{wear:n.wear===void 0?i:n.wear,crease:n.crease,off:this.n++*1.37})),this}both(t,e,n){this.add(t,e(1),n);let i=e(1);i.scale(-1,1,1);let r=i.index?i.toNonIndexed():i,o=r.attributes.position;for(let a=0;a<o.count;a+=3){let l=o.getX(a+1),c=o.getY(a+1),h=o.getZ(a+1);o.setXYZ(a+1,o.getX(a+2),o.getY(a+2),o.getZ(a+2)),o.setXYZ(a+2,l,c,h)}return this.add(t,r,n)}done(){for(let t of Object.keys(this.l)){let e=new lt(hs(this.l[t]),this.m[t]);e.frustumCulled=!1,this.g.add(e)}return this.l=null,this.g}};function g0(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}function Ns(s,t,e,n,i=1,r=1){let o=new Float32Array(s*s),a=1,l=0,c=g0(n);for(let h=0;h<e;h++,t*=2,a*=.5){let m=Math.max(1,Math.round(t*i)),f=Math.max(1,Math.round(t*r)),u=new Float32Array(m*f).map(()=>c());l+=a;for(let d=0;d<s;d++){let p=d/s*f,g=p|0,x=p-g,_=x*x*(3-2*x),M=g%f*m,b=(g+1)%f*m;for(let w=0;w<s;w++){let y=w/s*m,v=y|0,T=y-v,R=T*T*(3-2*T),S=v%m,C=(v+1)%m;o[d*s+w]+=a*((u[M+S]*(1-R)+u[M+C]*R)*(1-_)+(u[b+S]*(1-R)+u[b+C]*R)*_)}}}for(let h=0;h<o.length;h++)o[h]/=l;return o}function m0(s,t,e,n,i=0,r=3.2){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d",{willReadFrequently:!0}),l=g0(e);a.lineCap="round";for(let m=0;m<t;m++){let f=i+(l()-.5)*r,u=n*(.2+l()),d=l()*s,p=l()*s,g=.5+l()*.9;a.strokeStyle=`rgba(255,255,255,${.12+l()*.6})`,a.lineWidth=g;for(let x of[-s,0,s])for(let _ of[-s,0,s])a.beginPath(),a.moveTo(d+x,p+_),a.quadraticCurveTo(d+x+Math.cos(f)*u*.5+(l()-.5)*6,p+_+Math.sin(f)*u*.5,d+x+Math.cos(f)*u,p+_+Math.sin(f)*u),a.stroke()}let c=a.getImageData(0,0,s,s).data,h=new Float32Array(s*s);for(let m=0;m<h.length;m++)h[m]=c[m*4+3]/255;return h}function Mu(s,t,e,n){let i=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let l=(o*s+a)*4,c=t(o*s+a,a,o);i[l]=c[0],i[l+1]=c[1],i[l+2]=c[2],i[l+3]=255}let r=new ts(i,s,s);return r.wrapS=r.wrapT=ii,r.repeat.set(1/n,1/n),r.magFilter=en,r.minFilter=Wi,r.generateMipmaps=!0,r.anisotropy=4,e&&(r.colorSpace=Fe),r.needsUpdate=!0,r}var us=s=>Math.max(0,Math.min(255,s*255)),zn=(s,t,e)=>s+(t-s)*e,Zo=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},yv=(s,t,e,n)=>(e*=s/512*.8,Mu(s,(i,r,o)=>{let a=(t[o*s+(r+1)%s]-t[o*s+(r+s-1)%s])*e,l=(t[(o+1)%s*s+r]-t[(o+s-1)%s*s+r])*e,c=1/Math.sqrt(a*a+l*l+1);return[us(-a*c/2+.5),us(-l*c/2+.5),us(c/2+.5)]},!1,n));function ai(s,t,e,n,i,r={}){let o=Array.from({length:s*s},(c,h)=>e(h)),a=Mu(s,c=>[us(o[c].c[0]),us(o[c].c[1]),us(o[c].c[2])],!0,t),l=Mu(s,c=>[255,us(o[c].r),us(o[c].m)],!1,t);return new ye({map:a,roughnessMap:l,metalnessMap:l,roughness:1,metalness:1,normalMap:yv(s,n,i,t),vertexColors:!0,envMapIntensity:1,...r})}function x0(s=512){let t=Ns(s,3,5,11),e=Ns(s,24,3,12),n=Ns(s,128,2,13),i=m0(s,260,5,s*.16),r=m0(s,46,9,s*.3),o=Ns(s,200,2,21,.03,1),a=Ns(s,90,2,31),l=f=>Float32Array.from({length:s*s},(u,d)=>f(d,d%s,d/s|0)),c={};c.steel=ai(s,9,f=>{let u=Math.min(1,Zo(.62,.8,t[f])*Zo(.45,.7,e[f])*.55+r[f]*.55),d=.29+(t[f]-.5)*.09+(n[f]-.5)*.05;return{c:[zn(d,.56,u),zn(d*1.02,.555,u),zn(d*1.08,.55,u)],r:Math.min(.9,.36+(e[f]-.5)*.3+t[f]*.12+i[f]*.1-u*.08),m:.94}},l(f=>n[f]*.35+e[f]*.2-i[f]*.55-r[f]*.7),.9),c.alu=ai(s,7,f=>{let u=r[f]*.4,d=.25+(t[f]-.5)*.07+(a[f]-.5)*.05;return{c:[zn(d,.5,u),zn(d*1.01,.5,u),zn(d*1.04,.51,u)],r:.5+(n[f]-.5)*.24+(t[f]-.5)*.18,m:.82}},l(f=>n[f]*.7-r[f]*.8),.45),c.poly=ai(s,5,f=>{let u=.17+(t[f]-.5)*.03+(n[f]-.5)*.04+i[f]*.05;return{c:[u,u,u*1.03],r:.66+(a[f]-.5)*.25-t[f]*.08,m:0}},l(f=>n[f]*.8+a[f]*.25),1.5),c.grip=ai(s,4,f=>{let u=f%s,d=f/s|0,p=s/16,g=Math.abs((u+d)%p/p-.5)*2,x=Math.abs((u-d+s*4)%p/p-.5)*2,_=1-Math.max(g,x),M=.095+_*.09+(n[f]-.5)*.03;return{c:[M,M,M*1.02],r:.78-_*.12,m:0}},l((f,u,d)=>{let p=s/16,g=Math.abs((u+d)%p/p-.5)*2,x=Math.abs((u-d+s*4)%p/p-.5)*2;return(1-Math.max(g,x))*3+n[f]*.2}),1.6),c.bright=ai(s,6,f=>{let u=.56+(o[f]-.5)*.18+(t[f]-.5)*.1;return{c:[u,u*.985,u*.96],r:.24+o[f]*.2+i[f]*.1,m:1}},l(f=>o[f]+i[f]*.4),.7);let h=Ns(s,70,3,41,.05,1),m=Ns(s,190,2,43,.04,1);return c.wood=ai(s,11,f=>{let u=f/s|0,d=.5+.5*Math.sin((u/s*9+t[f]*5)*6.283),p=d*.4+h[f]*.45+(m[f]-.5)*.5;return{c:[.17+p*.24,.085+p*.15,.04+p*.075],r:.36+m[f]*.22+i[f]*.06,m:0}},l(f=>m[f]*.8+h[f]*.4+r[f]*-.2),.8),c.grip2=ai(s,3,f=>{let u=f%s,d=f/s|0,p=s/12,g=Math.abs((u+d)%p/p-.5)*2,x=Math.abs((u-d+s*4)%p/p-.5)*2,_=1-Math.max(g,x);return{c:[.17+_*.2,.075+_*.1,.032+_*.04],r:.6-_*.1,m:0}},l((f,u,d)=>{let p=s/12,g=Math.abs((u+d)%p/p-.5)*2,x=Math.abs((u-d+s*4)%p/p-.5)*2;return(1-Math.max(g,x))*3}),1.4),c.gold=ai(s,6,f=>{let u=Zo(.4,.75,t[f])*.6+e[f]*.25;return{c:[.8-u*.32,.6-u*.3,.27-u*.14],r:.26+u*.35+i[f]*.12,m:1}},l(f=>e[f]*.4-i[f]*.5),.5),c.blue=ai(s,8,f=>{let u=r[f]*.5+Zo(.6,.85,t[f])*.35;return{c:[zn(.15,.45,u),zn(.165,.43,u),zn(.205,.41,u)],r:.3+(e[f]-.5)*.25+i[f]*.1,m:.95}},l(f=>e[f]*.3-i[f]*.4),.5),c.olive=ai(s,7,f=>{let u=Zo(.66,.74,t[f]*.5+e[f]*.5)+r[f]*.4,d=.9+(e[f]-.5)*.3;return{c:[zn(.17*d,.33,u),zn(.19*d,.32,u),zn(.1*d,.3,u)],r:zn(.62,.42,u)+(n[f]-.5)*.2,m:Math.min(1,u)*.8}},l(f=>n[f]*.9+e[f]*.5-r[f]*.6),1.2),c.lens=new Fn({color:1773624,roughness:.05,metalness:.4,envMapIntensity:2,iridescence:1,iridescenceIOR:1.8,side:Oe}),c.brass=ai(256,3,f=>{let u=(f/256|0)*2*s+f%256*2,d=t[u%(s*s)];return{c:[.88-d*.12,.68-d*.14,.33-d*.08],r:.34+d*.2,m:1}},new Float32Array(65536),0),c.dark=new ye({color:328965,roughness:.95,metalness:0,vertexColors:!0}),c.glow=new ye({color:731664,emissive:5767018,emissiveIntensity:1.1,roughness:.4,vertexColors:!0}),c.red=new ye({color:7998730,emissive:16722456,emissiveIntensity:.35,roughness:.5,vertexColors:!0}),c.glass=new Fn({color:10470655,roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.6,side:Oe,depthWrite:!1}),c}var wi=Math.PI;function kn(s,t,e,n){let i=new Lt(s);return i.add("brass",Z([[-e/2,t*.86],[-e/2+.03,t*(n?.9:.86)],[e/2-.22,t],[e/2-.2,t*.86],[e/2-.12,t*.86],[e/2-.1,t],[e/2,t]],14),{crease:.9}),n&&i.add("bright",Z([[-e/2-n,.02],[-e/2-n*.8,t*.36],[-e/2-n*.4,t*.7],[-e/2,t*.85]],14),{crease:1.2}),i.done()}function _0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s);e.add("poly",Q(p=>{p.moveTo(-9.4,-.98),p.lineTo(-10.1,-1.25),p.quadraticCurveTo(-10.3,-1.75,-9.2,-1.95),p.quadraticCurveTo(-7.7,-2.35,-7.75,-3.5),p.quadraticCurveTo(-8,-6,-9.4,-8.4),p.quadraticCurveTo(-10.3,-10.2,-10.55,-11.5),p.lineTo(-10.3,-11.9),p.lineTo(-5.3,-12.7),p.quadraticCurveTo(-4.5,-9.6,-3.7,-8.1),p.quadraticCurveTo(-3.55,-7.6,-3.2,-7.2),p.quadraticCurveTo(-2.7,-5.6,-2.45,-4.75),p.lineTo(1.7,-4.75),p.quadraticCurveTo(2.95,-4.7,3.1,-3.5),p.lineTo(3.2,-2.75),p.lineTo(8.7,-2.6),p.lineTo(9,-2.2),p.lineTo(9,-.98)},2.5,.3,[p=>{p.moveTo(-2.2,-2.3),p.quadraticCurveTo(-2.45,-3.4,-2,-4.1),p.lineTo(1.5,-4.15),p.quadraticCurveTo(2.45,-4.05,2.5,-3.2),p.lineTo(2.4,-2.3)}],0,4),{crease:.7}),e.both("grip",()=>Q(p=>{p.moveTo(-8,-4.3),p.quadraticCurveTo(-8.4,-6.4,-9.5,-8.5),p.quadraticCurveTo(-10.1,-9.9,-10.25,-11.1),p.lineTo(-5.7,-11.8),p.quadraticCurveTo(-5,-9.4,-4.3,-8.2),p.quadraticCurveTo(-3.6,-6.6,-3.3,-5.4),p.quadraticCurveTo(-4.4,-4.5,-5.4,-4.4)},.3,.13,[],1.2,3));for(let p=0;p<9;p++)e.add("poly",ot(-.95,.95,-.09,.09,-.16,.16,.06).applyMatrix4(new Gt().makeRotationX(.32).setPosition(0,-4-p*.82,7.86+Math.max(0,p-1)*.31)),{wear:0});for(let p=0;p<4;p++)e.add("dark",ot(-1.28,1.28,-2.72,-2.45,-8.1+p*1.15,-7.6+p*1.15,.03));e.both("alu",()=>ot(1.2,1.34,-2.05,-1.75,-8.6,-3.4,.05)),e.add("steel",ot(-.75,.75,-1.05,-.7,-8.6,8.6,.05),{wear:0}),e.add("steel",Q([[-3.3,-1.25],[-2.8,-1.05],[.9,-1.1],[1.3,-1.35],[1.1,-1.65],[-1.6,-1.6],[-2.4,-1.75],[-3.3,-1.65]],.26,.07,[],-1.34));for(let p=0;p<4;p++)e.add("steel",ot(-1.54,-1.42,-1.62,-1.28,2.5+p*.2,2.6+p*.2,.03));e.add("steel",Q([[1.9,-1.35],[3.1,-1.35],[3.1,-1.75],[1.9,-1.75]],2.86,.08)),e.add("steel",_e(-1.3,-1.9,.17,-1.29,1.29)),e.add("steel",_e(6.3,-2.3,.15,-1.29,1.29)),e.add("steel",_e(3.4,-4.35,.42,-1.5,-1.1)),e.add("poly",Q(p=>{p.moveTo(-.75,-1.9),p.lineTo(.35,-1.9),p.quadraticCurveTo(.05,-2.9,.65,-3.75),p.lineTo(.35,-3.95),p.quadraticCurveTo(-.55,-3.4,-.75,-1.9)},.75,.13,[],0,3)),e.add("steel",Q(p=>{p.moveTo(.1,-2.2),p.lineTo(.36,-2.2),p.quadraticCurveTo(.12,-2.95,.6,-3.6),p.lineTo(.4,-3.6),p.quadraticCurveTo(-.15,-3,.1,-2.2)},.24,.04));let r=Z([[-9.75,.44],[-9.45,.44]],28,0,.1);e.add("bright",ie([[-9.7,Ue(.72,28,0,.1)],[-9.62,Ue(.78,28,0,.1)],[-4.3,Ue(.78,28,0,.1)]]),{wear:0}),e.add("dark",re(r,0,0,-.02)),e.add("bright",ot(-.93,.93,-.75,1.13,-4.3,-.6,.12),{wear:0}),e.add("bright",Z([[-9.5,.3],[-9.45,.36],[-9,.36]],18,0,-1.05),{wear:0});let o=(p,g)=>Nt(-p,p,-.95,g,[.06,.06,.5,.5]),a=o(1.27,1.32),l=o(1.2,1.22);n.add("steel",ie([[-9.35,o(1.02,1.04)],[-9.2,o(1.14,1.16)],[-8.2,l],[-7.9,a],[-4.35,a]]),{crease:.4});let c=[[-1.21,-.95],[1.21,-.95],[1.27,-.89],[1.27,-.15],[.98,-.12],[.95,1.05],[.1,1.32],[-.77,1.32],[-1.27,.82],[-1.27,-.89]];n.add("steel",ie([[-4.35,c],[-.6,c]])),n.add("steel",ie([[-.6,a],[9.05,a],[9.2,o(1.14,1.16)]]),{crease:.4}),n.add("bright",ot(.75,1.3,.05,.42,-.62,1.7,.05),{wear:0});for(let p=0;p<8;p++)n.both("steel",()=>Q([[-8.7+p*.5,-.8],[-8.48+p*.5,-.8],[-8.18+p*.5,.72],[-8.4+p*.5,.72]],.13,.045,[],1.3,1));for(let p=0;p<5;p++)n.both("steel",()=>Q([[5+p*.5,-.7],[5.22+p*.5,-.7],[5.52+p*.5,.65],[5.3+p*.5,.65]],.13,.045,[],1.3,1));for(let p=0;p<26;p++)n.add("steel",ot(-.62,.62,1.29,1.35,.3+p*.24,.42+p*.24,.025),{wear:.6});n.add("poly",Ti(9.12,9.3,Nt(-.82,.82,-.8,.92,.22),.05)),n.add("dark",Z([[9.3,.3],[9.31,.3]],20,0,-.1)),n.add("steel",Z([[9.28,.2],[9.34,.17]],18,0,-.1)),n.add("steel",Q([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],-.78)),n.add("steel",Q([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],.78)),n.add("steel",ot(-1.13,1.13,1.26,1.5,6.95,8.58,.05));for(let p of[-.78,.78])n.add("glow",Z([[8.6,.13],[8.63,.12]],14,p,1.76));n.add("steel",Q([[8.5,1.2],[6.9,1.28],[7,1.95],[7.5,1.98]],.36,.05)),n.add("glow",Z([[-6.98,.13],[-6.95,.12]],14,0,1.76));let h=new Gt().makeRotationX(-.245).setPosition(0,-1.6,5.35),m=p=>p.applyMatrix4(h);i.add("steel",m(Q([[-1.65,-10.6],[1.55,-10.6],[1.55,0],[-1.65,0]],1.75,.2))),i.add("poly",m(Q([[-2.45,-11.45],[2.2,-11.45],[2.35,-10.75],[-2.35,-10.75]],2.7,.18)));for(let p=0;p<5;p++)i.both("dark",()=>m(_e(1.1,-2-p*1.7,.14,.85,.89)));let f=new Pt;f.add(i.done());let u=kn(s,.48,1.9,.9);u.position.set(0,-1.35,5.2),f.add(u);let d=n.done();return t.add(e.done(),d,f),t.userData={slide:d,mag:f,magDir:new P(0,-Math.cos(.245),Math.sin(.245)),travel:4.2,muzzle:-10,port:new P(1.2,.7,-2.4),sight:1.98,brass:[.48,1.9]},t}function v0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=Nt(-1.55,1.55,-1.5,1.95,[.15,.15,.75,.75]);e.add("alu",ie([[-12.2,o],[-4.6,o]]));let a=[[-1.4,-1.5],[1.4,-1.5],[1.55,-1.35],[1.55,-.75],[1.05,-.7],[1.05,.75],[1.55,.8],[1.55,1.2],[.8,1.95],[-.8,1.95],[-1.55,1.2],[-1.55,-1.35]];e.add("alu",ie([[-4.6,a],[1.4,a]])),e.add("alu",ie([[1.4,o],[6.85,o],[7,Nt(-1.4,1.4,-1.35,1.8,[.15,.15,.7,.7])]])),e.add("dark",ot(.2,1.04,-.7,.75,-4.6,1.4,.01)),e.add("alu",Q([[-6.4,1.1],[-1.5,1.1],[-1.9,.6],[-3.6,-.2],[-6,-.2]],.7,.2,[],1.7)),e.add("steel",re(Z([[0,.62],[1.5,.62],[1.62,.52]],20),1.75,-.1,4.4,0,.5)),e.add("steel",Q([[-1.4,-1],[4.6,-1],[4.6,-.75],[-1.4,-.75]],.16,.05,[],1.62)),e.add("steel",ot(-2.15,2.15,1.3,1.72,6.2,7.25,.12)),e.add("steel",ot(-.6,.6,1.25,1.7,3,6.4,.08)),e.add("steel",Q([[-7.3,1.25],[-5.7,1.25],[-5.4,1.72],[-7.2,1.72]],.45,.1,[],-2.2)),e.add("steel",Z([[6.9,1.5],[7.3,1.62],[7.6,1.62],[7.7,1.5]],32),{wear:0}),e.add("poly",Z([[7.6,1.3],[7.9,1.25],[7.95,1.1]],32)),e.add("dark",Z([[7.9,.45],[7.97,.42]],20)),e.add("steel",Q([[-7,-1.4],[-7.35,-1.4],[-7.35,-2.7],[-7,-2.7]],2.2,.08)),e.add("alu",ie([[-35.6,Nt(-.8,.8,1.9,2.3,.02)],[6.8,Nt(-.8,.8,1.9,2.3,.02)]]));for(let S=0;S<42;S++)e.add("alu",ie([[-35.5+S,Nt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])],[-35.45+S,Nt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35.05+S,Nt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35+S,Nt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])]]));let l=23.4,c=(S,C)=>{let D=[];if(C)for(let L=0;L<4;L++)D.push(ds(1.5+L*5.4,5.7+L*5.4,-.36,.36));return Q([[0,-S/2],[l,-S/2],[l,S/2],[0,S/2]],.3,.07,D,1.98,2)};for(let S=0;S<8;S++)S!==2&&e.add("alu",re(c(1.72,!0),0,0,-12.2,0,0,S*wi/4));e.add("alu",ie([[-12.6,Ue(2.16,8).map(([S,C])=>[S*Math.cos(wi/8)-C*Math.sin(wi/8),S*Math.sin(wi/8)+C*Math.cos(wi/8)])],[-11.9,Ue(2.16,8).map(([S,C])=>[S*Math.cos(wi/8)-C*Math.sin(wi/8),S*Math.sin(wi/8)+C*Math.cos(wi/8)])]])),e.add("steel",Z([[-41.5,.78],[-37,.78],[-36.8,.92],[-28,.92],[-27.8,1.1],[-12,1.15]],28),{wear:0}),e.add("steel",ot(-.95,.95,-.95,1.55,-33,-30.8,.15)),e.add("steel",Z([[-31,.24],[-12,.24]],12,0,1.25),{wear:0}),e.add("steel",Z([[-41.9,1.15],[-41.6,1.25],[-41,1.25],[-40.8,1.1]],28),{wear:0});for(let S=0;S<4;S++)e.add("steel",Z([[-46.9+S*1.25,1.02],[-46.8+S*1.25,1.16],[-46.35+S*1.25,1.16],[-46.25+S*1.25,1.02]],28),{wear:0});for(let S of[0,wi])e.add("steel",re(ot(-.45,.45,.72,1.08,-46.6,-41.8,.08),0,0,0,0,0,S));e.add("dark",Z([[-46.7,.72],[-41.8,.72]],20)),e.add("dark",Z([[-46.92,.4],[-46.9,.4]],18)),e.add("alu",Q(S=>{S.moveTo(11.6,-1.5),S.lineTo(11.6,-2.6),S.lineTo(11,-5.9),S.lineTo(4,-5.2),S.lineTo(3.4,-3.9),S.lineTo(-3.4,-3.3),S.lineTo(-7,-2.6),S.lineTo(-7,-1.5)},2.7,.22,[],0,3)),e.add("alu",Q(S=>{S.moveTo(3.9,-4.6),S.lineTo(3.4,-6.1),S.lineTo(-2.2,-6),S.lineTo(-3.2,-5.1),S.lineTo(-3.2,-3.2),S.lineTo(3.9,-3.6)},1.3,.15,[S=>{S.moveTo(3.1,-4),S.lineTo(2.9,-5.6),S.lineTo(-1.9,-5.5),S.lineTo(-2.6,-4.8),S.lineTo(-2.6,-3.4)}])),e.add("steel",Q(S=>{S.moveTo(-.2,-3.4),S.lineTo(.8,-3.6),S.quadraticCurveTo(.35,-4.5,1,-5.3),S.lineTo(.7,-5.45),S.quadraticCurveTo(-.3,-4.7,-.2,-3.4)},.6,.1)),e.add("poly",Q(S=>{S.moveTo(-2.4,-3.2),S.quadraticCurveTo(-3,-5.6,-4,-8),S.quadraticCurveTo(-4.9,-10.4,-5.3,-12.2),S.lineTo(-8.7,-11.6),S.quadraticCurveTo(-8.2,-8.6,-7.1,-6),S.quadraticCurveTo(-6.6,-4.6,-7.4,-3.1),S.lineTo(-6.6,-2.7)},2.5,.5,[],0,5),{crease:.8}),e.both("grip",()=>Q(S=>{S.moveTo(-3.3,-5.2),S.quadraticCurveTo(-4.6,-8.4,-5.5,-11.3),S.lineTo(-8.1,-10.9),S.quadraticCurveTo(-7.6,-8.2,-6.6,-5.6)},.24,.1,[],1.27,3));for(let[S,C]of[[-9.9,-2.1],[5.6,-2.1],[-.4,-2.7],[2,-2.9]])e.add("steel",_e(S,C,.26,-1.42,1.42));e.add("steel",Q(S=>{S.moveTo(-3.2,-2.5),S.lineTo(-1.6,-2.3),S.lineTo(-1.5,-2.65),S.lineTo(-3.1,-3)},.3,.08,[],-1.55)),e.add("steel",_e(2.4,-2.7,.42,-1.6,-1.2)),e.add("steel",Q([[4.4,-2.2],[6.1,-2.2],[6.2,-3.5],[5.4,-3.6],[5.3,-2.7],[4.4,-2.7]],.3,.08,[],-1.5)),e.add("steel",Q([[4.6,-3.2],[5.6,-3.2],[5.6,-3.9],[4.6,-3.9]],.35,.1,[],1.5));let h=new Lt(s),m=-1.5;h.add("alu",ot(-1.35,1.35,2.75,3.35,m-2.6,m+2.6,.15)),h.add("alu",ot(-1.7,1.7,2.2,2.95,m-1.6,m+1.6,.15)),h.add("steel",_e(m,2.55,.36,-2.1,-1.6)),h.add("steel",_e(m,2.55,.36,1.6,2.1));let f=new yi,u=(S,C,D,L,U)=>{S.moveTo(-C+U,D),S.lineTo(C-U,D),S.quadraticCurveTo(C,D,C,D+U),S.lineTo(C,L-U),S.quadraticCurveTo(C,L,C-U,L),S.lineTo(-C+U,L),S.quadraticCurveTo(-C,L,-C,L-U),S.lineTo(-C,D+U),S.quadraticCurveTo(-C,D,-C+U,D)};u(f,1.72,3.2,6.5,.45);let d=new zi;u(d,1.46,3.5,6.24,.35),f.holes.push(d);let p=new ki(f,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});p.translate(0,0,m-2.1),h.add("alu",p);for(let S of[-1,1])h.add("alu",Q([[3.5,3.2],[-1,3.2],[-.8,3.6],[1.4,4],[2.7,5.9],[3.5,6.1]],.24,.06,[],S*1.58));let g=new lt(new xn(2.92,2.74),s.glass);g.position.set(0,4.87,m-1.8),g.rotation.x=-.06;let x=new Pt;x.add(h.done(),g),t.add(x),n.add("bright",Z([[-4.4,.86],[-4.2,.98],[2.6,.98],[2.8,.86]],26),{wear:0}),n.add("steel",ot(.7,1.02,-.2,.25,-3.6,-1.6,.05),{wear:0});let _=[],M=S=>{let C=.06+S*.42;return[new P(0,-4.6-Math.sin(C)*36+Math.sin(.06)*36,-7.55-(Math.cos(.06)-Math.cos(C))*36),C]},b=(S,C,D,L)=>{let[U,z]=M(S);return Nt(-C,C,-D,D,L).map(([k,B])=>[k,U.y+B*Math.sin(z)*1,U.z+B*Math.cos(z)])},w=S=>{let C=[],D=(...k)=>k.forEach(B=>C.push(...B)),L=S[0].length;for(let k=0;k+1<S.length;k++)for(let B=0;B<L;B++){let $=(B+1)%L;D(S[k][B],S[k][$],S[k+1][$]),D(S[k][B],S[k+1][$],S[k+1][B])}let U=(k,B)=>{for(let $=1;$+1<L;$++)B?D(k[0],k[$+1],k[$]):D(k[0],k[$],k[$+1])};U(S[0],!0),U(S[S.length-1],!1);let z=new ne;return z.setAttribute("position",new Ft(C,3)),z};for(let S=0;S<=10;S++)_.push(b(S/10,1.12,3,.3));i.add("poly",w(_),{crease:.4});for(let S=0;S<7;S++)i.add("poly",w([b(.2+S*.1,1.14,3.02,.3),b(.212+S*.1,1.25,3.12,.3),b(.238+S*.1,1.25,3.12,.3),b(.25+S*.1,1.14,3.02,.3)]));i.add("poly",w([b(.955,1.3,3.2,.3),b(.965,1.42,3.35,.35),b(1.03,1.42,3.35,.35),b(1.045,1.3,3.2,.3)])),i.add("steel",Q([[4.7,-4.7],[10.4,-4.7],[10.4,-2.2],[4.7,-2.2]],2,.2));let y=new Pt;y.add(i.done());let v=kn(s,.47,4.2,1.4);v.position.set(.2,-1.95,-6.9),y.add(v),r.add("steel",Z([[6.9,1.45],[7.4,1.5],[17.5,1.5]],28),{wear:0}),r.add("poly",Q(S=>{S.moveTo(-11.5,1.75),S.lineTo(-23.6,2),S.lineTo(-24.2,1.6),S.lineTo(-24.2,-9.6),S.lineTo(-23.4,-10.2),S.lineTo(-21.6,-9.9),S.quadraticCurveTo(-18.6,-4.4,-12.4,-3.2),S.lineTo(-11.2,-2.4)},3.3,.45,[S=>{S.moveTo(-17.5,-2.6),S.lineTo(-22.4,-2.4),S.lineTo(-22.4,-7.6),S.quadraticCurveTo(-20.6,-4.2,-17.5,-3.4)}],0,4),{crease:.7}),r.add("grip",ot(-1.6,1.6,-10,1.9,24.1,25,.3));let T=n.done(),R=r.done();return t.add(e.done(),T,y,R),t.userData={frame:x,slide:T,mag:y,stock:R,magDir:new P(0,-.97,-.12),travel:5.2,muzzle:-47.4,port:new P(1.9,.2,-1.6),sight:4.87,brass:[.47,4.2]},t}var dn=Math.PI,Or=(s,t,e)=>new P(s,t,e);function y0(s,t,e,n){s.add("alu",ie([[t,Nt(-.8,.8,n-.5,n,.03)],[e,Nt(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",Ti(i,i+.52,Nt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function M0(s,t,e,n,i,r=1){let o=i-n,a=n+o*.3,l=i-o*.26,c=1.5*r,h=2.5*r,m=2.05*r,f=(n+i)/2;s.add("alu",Z([[n,h-.12],[n+.2,h],[n+o*.17,h],[a,c],[l,c],[i-o*.16,m],[i-.3,m],[i,m-.15]],40,0,e,!1),{crease:.5,wear:.3}),s.add("dark",Z([[n+.5,h-.25],[n+.52,h-.25]],36,0,e)),s.add("dark",Z([[i-.5,m-.2],[i-.48,m-.2]],36,0,e));for(let d=0;d<18;d++){let p=d/18*dn*2;s.add("poly",re(ot(-.12,.12,m-.03,m+.1,i-o*.12,i-.6,.03),0,0,0,0,0,p).translate(0,e,0))}s.add("alu",ot(-1.45*r,1.45*r,e-1.5*r,e+1.5*r,f-1.7,f+1.7,.35)),s.add("alu",re(Z([[0,1.15*r],[1.5*r,1.15*r],[1.65*r,1*r]],24),0,e+1.4*r,f,-dn/2).translate(0,0,0)),s.add("alu",re(Z([[0,1.1*r],[1.4*r,1.1*r],[1.55*r,.95*r]],24),1.4*r,e,f,0,dn/2));for(let d=0;d<16;d++){let p=d/16*dn*2;s.add("alu",re(ot(-.07,.07,0,1.1*r,1.12*r,1.22*r,.03),0,0,0,0,p,0).translate(0,e+1.65*r,f))}for(let d of[a+.6,l-1.7])s.add("alu",Z([[d,c+.28],[d+.15,c+.36],[d+1.05,c+.36],[d+1.2,c+.28]],32,0,e)),s.add("alu",ot(-1.25,1.25,2.9,e-c+.1,d,d+1.2,.12)),s.add("steel",_e(d+.6,e-c-.35,.28,-1.75,1.75));let u=new Pt;for(let[d,p,g]of[[n+.4,h-.28,-1],[i-.4,m-.24,1]]){let x=new lt(new vi(p,32),t.lens);x.position.set(0,e,d),g<0&&(x.rotation.y=dn),u.add(x)}return u}function S0(s,t,e,n){s.add("steel",ot(-1.7,1.7,e-.8,e,t-1,t+1,.2)),s.both("steel",()=>re(Z([[-n,.5],[-n+.5,.62],[-n+2.6,.62],[-n+2.7,.42],[-n*.45,.42],[-n*.44,.62],[0,.62]],16),1.35,e-.95,t,.03,.02)),s.both("grip",()=>re(Z([[-n-.7,.55],[-n-.5,.75],[-n+.5,.75],[-n+.6,.6]],16),1.35,e-.95,t,.03,.02))}function b0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=Ue(1.6,36),a=o.map(([d,p])=>d>.35&&p>-.35?[.35+(d-.35)*.25,p>.9?p:p*.6]:[d,p]);e.add("steel",ie([[-14,o],[-7.5,o]])),e.add("steel",ie([[-7.5,a],[.5,a]])),e.add("steel",ie([[.5,o],[7.6,o],[8,Ue(1.35,36)]]));let l=d=>Array.from({length:48},(p,g)=>{let x=g/48*dn*2,_=Math.max(0,Math.cos(x*6))**2*.2;return[Math.cos(x)*(d-_),Math.sin(x)*(d-_)]});e.add("steel",Z([[-26,1.32],[-14,1.5]],32),{wear:0}),e.add("steel",ie([[-66,l(1.12)],[-27,l(1.3)],[-26,Ue(1.32,48)]]),{wear:.2,crease:.3}),e.add("steel",Z([[-70,1.02],[-66,1.12]],32),{wear:0}),e.add("steel",Z([[-70.6,1.25],[-70.3,1.4],[-69.4,1.4],[-69.2,1.2]],30));for(let d=0;d<3;d++)e.add("steel",ot(-1.75,1.75,-1.15,1.15,-78+d*2.4,-76.6+d*2.4,.3));e.add("steel",ot(-1.7,1.7,.85,1.12,-77.6,-70.4,.1)),e.add("steel",ot(-1.7,1.7,-1.12,-.85,-77.6,-70.4,.1)),e.add("dark",Z([[-77.4,.6],[-70.4,.6]],20)),e.add("dark",Z([[-78.03,.45],[-78.01,.45]],20)),e.add("poly",Q(d=>{d.moveTo(48,-.9),d.lineTo(48.6,-1.6),d.lineTo(47,-3.4),d.lineTo(14,-4.3),d.lineTo(12.4,-5.2),d.lineTo(3.2,-4.8),d.lineTo(-3,-4.1),d.lineTo(-8.5,-3.6),d.lineTo(-8.5,-.7)},4.4,.7,[d=>ds(17,24,-2.9,-1.9)(d),d=>ds(27,34,-2.8,-1.9)(d),d=>ds(37,44,-2.7,-1.9)(d)],0,5),{crease:.7}),e.add("poly",Q(d=>{d.moveTo(-2.2,-3.6),d.quadraticCurveTo(-3,-6.2,-4.2,-8.6),d.quadraticCurveTo(-5,-10.6,-5.2,-12.6),d.lineTo(-9.2,-12),d.quadraticCurveTo(-8.8,-9,-7.6,-6.4),d.quadraticCurveTo(-7,-4.6,-8,-3)},3,.8,[],0,5),{crease:.8}),e.both("grip",()=>Q(d=>{d.moveTo(-3.4,-5.6),d.quadraticCurveTo(-4.8,-8.6,-5.6,-11.6),d.lineTo(-8.6,-11.2),d.quadraticCurveTo(-8,-8.6,-7,-6)},.26,.1,[],1.5,3)),e.add("steel",Q(d=>{d.moveTo(3.6,-4.5),d.lineTo(3,-7),d.lineTo(-1.6,-6.9),d.lineTo(-3,-5.6),d.lineTo(-3,-4)},1.1,.12,[d=>{d.moveTo(2.9,-4.7),d.lineTo(2.5,-6.5),d.lineTo(-1.4,-6.4),d.lineTo(-2.4,-5.4),d.lineTo(-2.4,-4.2)}])),e.add("steel",Q(d=>{d.moveTo(-.3,-4.4),d.lineTo(.7,-4.5),d.quadraticCurveTo(.2,-5.4,.9,-6.2),d.lineTo(.6,-6.35),d.quadraticCurveTo(-.5,-5.6,-.3,-4.4)},.6,.1));for(let[d,p]of[[-11,-2.6],[-3.5,-3.2],[5.2,-2.6]])e.add("steel",_e(d,p,.34,-2.24,2.24));e.both("dark",()=>Mv(-46,-15)),y0(e,-13.6,7.2,2.35),S0(e,-44,-3.1,20),n.add("bright",Z([[-7.4,.95],[5.6,.95]],26),{wear:0});for(let d=0;d<6;d++)n.add("bright",re(ot(-.12,.12,.9,1.05,-7,5,.05),0,0,0,0,0,d*dn/3),{wear:0});n.add("steel",Z([[5.4,1.2],[8.6,1.2],[9.4,.8]],26),{wear:0}),n.add("steel",re(Z([[0,.5],[3.4,.42],[3.6,.42]],16),1.2,-.3,6.6,0,-dn/2-.1,-.75).translate(0,0,0)),n.add("poly",new Ne(1,20,14).translate(4.1,-2.9,6.3),{crease:1.2}),i.add("steel",Q([[4.2,-4.4],[12.2,-4.4],[12.2,-9.2],[4.4,-8.8]],2.5,.25)),i.add("poly",Q([[4,-8.6],[12.5,-9],[12.5,-9.9],[4,-9.4]],2.8,.2)),i.both("dark",()=>Q([[5.2,-5.6],[11.4,-5.6],[11.4,-5.9],[5.2,-5.9]],.1,.02,[],1.24));let c=new Pt;c.add(i.done());let h=kn(s,.6,5.1,2);h.position.set(0,-4.1,-8),c.add(h),r.add("poly",Q(d=>{d.moveTo(-8,-.9),d.lineTo(-28,-.7),d.lineTo(-33,-.7),d.lineTo(-33.6,-1.4),d.lineTo(-33.6,-12.6),d.lineTo(-32.6,-13.2),d.lineTo(-30,-12.6),d.quadraticCurveTo(-22,-7.2,-12,-6),d.lineTo(-8,-4.6)},3.6,.7,[d=>{d.moveTo(-17,-3.4),d.lineTo(-29.6,-3.4),d.lineTo(-30,-9.4),d.quadraticCurveTo(-25,-6.4,-17,-5)}],0,5),{crease:.7}),r.add("poly",ot(-1.5,1.5,-.5,1.5,13,26,.6)),r.add("grip",ot(-1.9,1.9,-13.4,-.4,33.6,35,.4)),r.both("steel",()=>_e(16,-.5,.9,1.7,2.3));let m=M0(e,s,5.6,-17,9,1),f=n.done(),u=r.done();return t.add(e.done(),f,c,u,m),t.userData={slide:f,mag:c,stock:u,magDir:Or(0,-.97,-.1),travel:8,muzzle:-78,port:Or(1.9,.4,-4),sight:5.6,brass:[.6,5.1]},t}var Mv=(s,t)=>ot(2.14,2.24,-1.3,-1.15,s,t,.02);function T0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=d=>Nt(-2.5,2.5,-1.9,d,[.3,.3,1.2,1.2]),a=o(2.7);e.add("steel",ie([[-30.4,Nt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])],[-30,a],[-6.5,a]]));let l=a.map(([d,p])=>d>1&&p>-.9&&p<2?[1.35,p]:[d,p]);e.add("steel",ie([[-6.5,l],[4,l]])),e.add("steel",ie([[4,a],[11.8,a],[12.2,Nt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])]]));for(let d=0;d<5;d++)e.both("dark",()=>Q(p=>{let g=9.6+d*4.1;p.moveTo(g,-.9),p.lineTo(g+2.4,-.9),p.lineTo(g+3.1,.9),p.lineTo(g+.7,.9)},.12,.04,[],2.47)),e.both("steel",()=>Q(p=>{let g=9.45+d*4.1;p.moveTo(g,-1.1),p.lineTo(g+2.65,-1.1),p.lineTo(g+3.45,1.1),p.lineTo(g+.6,1.1)},.24,.07,[p=>{let g=9.7+d*4.1;p.moveTo(g,-.85),p.lineTo(g+2.25,-.85),p.lineTo(g+2.9,.85),p.lineTo(g+.75,.85)}],2.52));e.add("alu",Q(d=>{d.moveTo(30,-1.8),d.lineTo(29,-4.4),d.lineTo(18,-5),d.lineTo(15.5,-6.6),d.lineTo(4,-6.2),d.lineTo(2.4,-5),d.lineTo(-4,-4.5),d.lineTo(-12,-3.8),d.lineTo(-12,-1.8)},4.3,.4,[],0,3));for(let[d,p]of[[-27,-3],[-20,-3.4],[-3,-3.4],[3,-3.2],[10,-2.6]])e.add("steel",_e(d,p,.5,-2.3,2.3)),e.both("dark",()=>_e(d,p,.2,2.28,2.33));e.add("steel",Z([[-84,1.5],[-50,1.75],[-49.8,2],[-30,2.1]],36),{wear:0});for(let d=0;d<12;d++)e.add("steel",Z([[-48.4+d*1.4,2.05],[-48.2+d*1.4,2.45],[-47.7+d*1.4,2.45],[-47.5+d*1.4,2.05]],32),{wear:.4});for(let d=0;d<4;d++)e.add("steel",Ti(-97+d*3.7,-95.4+d*3.7,Nt(-3.1+d*.25,3.1-d*.25,-1.7,1.7,.5),.15));e.add("steel",ot(-2.6,2.6,1.25,1.68,-96.6,-84.4,.12)),e.add("steel",ot(-2.6,2.6,-1.68,-1.25,-96.6,-84.4,.12)),e.add("dark",Z([[-96.8,.95],[-84.2,.95]],22)),e.add("dark",Z([[-97.04,.75],[-97.02,.75]],24)),e.add("poly",Q(d=>{d.moveTo(-3.6,-4.4),d.quadraticCurveTo(-4.4,-7,-5.6,-9.4),d.quadraticCurveTo(-6.4,-11.6,-6.6,-13.8),d.lineTo(-10.8,-13.2),d.quadraticCurveTo(-10.2,-10,-9,-7.2),d.quadraticCurveTo(-8.6,-5.4,-9.4,-4)},3.2,.8,[],0,5),{crease:.8}),e.both("grip",()=>Q(d=>{d.moveTo(-4.9,-6.4),d.quadraticCurveTo(-6.2,-9.6,-7,-12.8),d.lineTo(-10.2,-12.3),d.quadraticCurveTo(-9.6,-9.6,-8.5,-6.8)},.26,.1,[],1.6,3)),e.add("steel",Q(d=>{d.moveTo(2.8,-5),d.lineTo(2.2,-8.2),d.lineTo(-2.8,-8),d.lineTo(-4.4,-6.4),d.lineTo(-4.4,-4.6)},1.3,.14,[d=>{d.moveTo(2,-5.2),d.lineTo(1.6,-7.6),d.lineTo(-2.6,-7.4),d.lineTo(-3.7,-6.2),d.lineTo(-3.7,-4.8)}])),e.add("steel",Q(d=>{d.moveTo(-1.4,-4.9),d.lineTo(-.3,-5),d.quadraticCurveTo(-.8,-6,-.1,-6.9),d.lineTo(-.5,-7.1),d.quadraticCurveTo(-1.6,-6.2,-1.4,-4.9)},.7,.1)),y0(e,-29.6,11.4,3.1),S0(e,-28,-4.4,26),n.add("bright",Z([[-6.4,1.5],[3.9,1.5]],30),{wear:0}),n.add("steel",ot(1.2,4,.5,1.3,-1.6,-.4,.2)),n.add("steel",_e(-1,.9,.75,3.4,5)),i.add("steel",Q([[5.2,-5.6],[15.6,-6],[15,-15.4],[5,-14.6]],3.3,.3)),i.add("poly",Q([[4.6,-14.2],[15.4,-15],[15.4,-16.2],[4.6,-15.4]],3.7,.25));for(let d=0;d<3;d++)i.both("steel",()=>Q([[6+d*3,-7.2],[7.2+d*3,-7.2],[7+d*3,-13.6],[5.8+d*3,-13.6]],.2,.08,[],1.68));let c=new Pt;c.add(i.done());let h=kn(s,1,9.4,4.4);h.position.set(0,-5.4,-9.2),c.add(h),r.add("alu",ie([[12.2,Nt(-1.9,1.9,-1.5,1.6,.6)],[32,Nt(-1.7,1.7,-1.4,1.5,.6)]])),r.add("poly",ot(-1.7,1.7,1.4,3,16,28,.7)),r.add("alu",Q([[-31,2.4],[-33.6,2.4],[-33.6,-11.4],[-31,-10.6]],3.8,.4)),r.add("alu",Q([[-14,-1.2],[-17,-1.2],[-31.6,-9.6],[-31.6,-7.4]],1.6,.2)),r.add("grip",ot(-2.1,2.1,-12,2.8,33.6,36,.6));let m=M0(e,s,6.9,-27,7,1.15),f=n.done(),u=r.done();return t.add(e.done(),f,c,u,m),t.userData={slide:f,mag:c,stock:u,magDir:Or(0,-.98,-.05),travel:7.5,muzzle:-97,port:Or(2.8,.6,-1.5),sight:6.9,brass:[1,9.4]},t}function w0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("wood",Q(h=>{h.moveTo(21,-.1),h.quadraticCurveTo(21.8,-.9,20.6,-1.7),h.lineTo(4,-2.5),h.quadraticCurveTo(.5,-2.8,-2,-3.1),h.quadraticCurveTo(-6.4,-3.9,-8.6,-7.2),h.quadraticCurveTo(-10.4,-10.2,-11.2,-13.2),h.quadraticCurveTo(-13.4,-14.4,-15.2,-12.6),h.quadraticCurveTo(-14.8,-8,-12.2,-4),h.quadraticCurveTo(-10.4,-1.1,-7.2,.1),h.quadraticCurveTo(-5.6,.8,-4.2,.85),h.lineTo(-3.6,.1)},2.9,1.05,[],0,7),{crease:1}),e.both("grip2",()=>Q(h=>{h.moveTo(-8.4,-4.4),h.quadraticCurveTo(-10.6,-7.4,-11.7,-11),h.lineTo(-13.6,-10.6),h.quadraticCurveTo(-12.9,-7,-10.6,-3.6)},.2,.08,[],1.38,3)),e.add("gold",new Ne(1,28,18).scale(1.55,1.35,2.3).rotateX(.35).translate(0,-13.4,13.3),{crease:1.4}),e.add("gold",Ti(-21.6,-20.2,Ue(1.62,32,0,-.75,.68),.25),{crease:.9});for(let h of[-16.4,-9])e.add("gold",Z([[h-.8,.5],[h-.7,.62],[h+.7,.62],[h+.8,.5]],20,0,-2.45));e.add("gold",Q(h=>{h.moveTo(4.6,-2.3),h.quadraticCurveTo(4.6,-5.4,1,-5.7),h.quadraticCurveTo(-3.2,-5.9,-4.6,-3.7),h.lineTo(-7.6,-5.6),h.lineTo(-7.9,-5.1),h.lineTo(-4.4,-2.9),h.lineTo(-3.9,-3.4),h.quadraticCurveTo(-2.8,-5.3,.9,-5.2),h.quadraticCurveTo(4,-4.9,4,-2.3)},.95,.14,[],0,3),{crease:.8}),e.add("steel",Q(h=>{h.moveTo(-.8,-2.6),h.lineTo(.2,-2.6),h.quadraticCurveTo(-.6,-3.7,.4,-4.8),h.lineTo(0,-4.9),h.quadraticCurveTo(-1.4,-3.9,-.8,-2.6)},.4,.08));let o=h=>Ue(h,8).map(([m,f])=>[m*Math.cos(dn/8)-f*Math.sin(dn/8),m*Math.sin(dn/8)+f*Math.cos(dn/8)]);e.add("blue",ie([[-25,o(1.02)],[-24.8,o(1.1)],[-3,o(1.34)],[3.2,o(1.4)],[3.6,o(1.2)]])),e.add("dark",Z([[-25.03,.68],[-25.01,.68]],28)),e.add("bright",Z([[-25.02,.86],[-25.005,.86]],28),{wear:0});for(let h of[-19,-1.6,.4])e.add("gold",ie([[h,o(1.33+(h>-10?.08:-.12))],[h+.35,o(1.33+(h>-10?.08:-.12))]]));e.add("gold",Q([[23.4,.95],[22.2,.95],[22.4,1.5],[23,1.6]],.22,.05)),e.add("blue",ot(-.55,.55,1.1,1.75,1.8,2.3,.05)),e.add("blue",ot(-.45,.45,.3,.95,3.2,7.4,.15)),e.add("steel",re(Z([[0,.3],[.12,.26]],14),0,1,6,-dn/2)),e.add("steel",Q(h=>{h.moveTo(4.8,-.5),h.quadraticCurveTo(5.6,-1.2,4.6,-1.9),h.lineTo(-2.4,-2.3),h.quadraticCurveTo(-6,-2.3,-7.4,-1.3),h.quadraticCurveTo(-5.6,-.5,-3,-.3)},.36,.1,[],1.6,3)),e.add("steel",Q(h=>{h.moveTo(1.9,.15),h.lineTo(-.5,.15),h.quadraticCurveTo(-.3,-.7,.7,-.7),h.quadraticCurveTo(1.7,-.7,1.9,.15)},1.1,.14,[],2.1)),e.add("steel",Q(h=>{h.moveTo(4.5,-.9),h.lineTo(1.6,-.75),h.lineTo(1.6,-.95),h.lineTo(4.1,-1.35)},.3,.06,[],1.95));for(let[h,m]of[[-4.2,-1.2],[5.6,-1.3],[1.6,-1.5]])e.add("bright",_e(h,m,.24,1.74,1.86),{wear:0});r.add("steel",Q(h=>{h.moveTo(.35,0),h.lineTo(-1.9,0),h.lineTo(-1.9,.3),h.lineTo(-.7,.4),h.quadraticCurveTo(-.5,1.6,-.1,2.6),h.lineTo(.3,2.5),h.quadraticCurveTo(.1,1.2,.5,.3)},.9,.1));let a=r.done();a.position.set(2.1,.15,-2.1),n.add("steel",Q(h=>{h.moveTo(.5,-.4),h.quadraticCurveTo(.9,.6,.1,1.5),h.quadraticCurveTo(-.5,2.4,.4,3),h.lineTo(1.7,3),h.lineTo(1.7,3.4),h.lineTo(.2,3.5),h.quadraticCurveTo(-1.5,2.8,-.9,1.3),h.quadraticCurveTo(-.5,.4,-.7,-.4),h.quadraticCurveTo(-.1,-.8,.5,-.4)},.5,.12,[],0,3),{crease:.8}),n.add("steel",Q([[.1,4],[1.7,4],[1.7,4.35],[.1,4.35]],.6,.08)),n.add("steel",re(Z([[0,.2],[1.35,.2],[1.4,.36],[2.1,.36]],14),0,3,-.7,-dn/2)),n.add("dark",Q([[.4,3.42],[2.1,3.55],[2.5,3.7],[2.1,3.9],[.4,4]],.55,.08)),n.add("bright",_e(0,0,.36,.25,.42),{wear:0});let l=n.done();l.position.set(2.05,-.9,2.3),i.add("wood",Z([[-23,.3],[-3,.26]],14,0,0),{crease:1}),i.add("gold",Z([[-24.6,.3],[-24.4,.42],[-23.2,.42],[-22.8,.3]],16));let c=i.done();return c.position.set(0,-2.45,0),t.add(e.done(),a,l,c),t.userData={slide:l,mag:c,friz:a,flint:!0,magDir:Or(0,0,-1),travel:0,muzzle:-26,port:Or(2.1,.6,-1.3),sight:1.72,brass:null},t}function Su(s){let t=new Lt(s),e=c=>2.95*Math.sqrt(Math.max(.02,1-(c/4.15)**2)),n=[],i=64,r=40;for(let c=0;c<=r;c++){let h=-3.95+c/r*7.7,m=Math.abs((h+4)/1.28%1-.5)*2;n.push([h,Array.from({length:i},(f,u)=>{let d=u/i*dn*2,p=Math.abs(u/i*8%1-.5)*2,g=Math.max(0,(Math.max(m,p)-.74)/.26),x=e(h)-(Math.abs(h)<3.5?g*.34:0);return[Math.cos(d)*x,Math.sin(d)*x]})])}t.add("olive",ie(n),{crease:.55}),t.add("steel",Z([[3.5,1.35],[3.9,1.35],[4,1.15],[5.4,1.15],[5.6,.95]],24)),t.add("steel",ot(-.62,.62,-.9,1.5,5.3,6.3,.12));let o=t.done();o.children.forEach(c=>c.geometry.rotateX(-dn/2));let a=new Lt(s);a.add("olive",Q(c=>{c.moveTo(-1.5,6.3),c.lineTo(1.4,6.3),c.quadraticCurveTo(2.4,6.1,2.7,4.8),c.lineTo(3.55,1.2),c.quadraticCurveTo(3.75,-.6,3.3,-2.2),c.lineTo(3.05,-2.2),c.quadraticCurveTo(3.45,-.6,3.25,1.1),c.lineTo(2.4,4.6),c.quadraticCurveTo(2.1,5.8,1.3,5.95),c.lineTo(-1.5,5.95)},1.1,.08),{crease:.7}),a.add("steel",_e(.5,5.5,.14,-1.6,1.4)),a.add("bright",new ri(1.25,.13,10,36).rotateY(dn/2-.5).translate(-2.3,4.6,.6),{crease:1.4,wear:0});let l=new Pt;return l.add(o,a.done()),l}var Us=Math.PI,fs=(s,t,e)=>new P(s,t,e);function A0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("blue",Z([[-22,.72],[-21.8,.8],[-1.2,.95],[-.9,1.05]],30,0,.75)),e.add("dark",Z([[-22.04,.5],[-22.02,.5]],22,0,.75)),e.add("blue",Z([[-19.5,.5],[-19.3,.56],[-1,.56]],18,.35,-.62)),e.add("blue",Q([[21.4,1.5],[18.6,1.5],[19.2,2.3],[20.6,2.5]],.28,.06)),e.add("steel",Q(m=>{m.moveTo(1.4,2.15),m.lineTo(-7.2,2.3),m.lineTo(-8.4,1.3),m.lineTo(-8.2,-1.2),m.lineTo(-6.6,-2.6),m.lineTo(1.4,-2.2)},1.7,.22,[m=>{m.moveTo(.4,1.5),m.lineTo(-5.4,1.5),m.lineTo(-5.4,-1.75),m.lineTo(.4,-1.75)}],0,3)),e.add("steel",ot(-.22,.22,2.2,2.42,0,7.4,.04)),e.add("gold",Q(m=>{m.moveTo(.6,-2),m.quadraticCurveTo(.8,-5,-2.4,-5.2),m.quadraticCurveTo(-5.4,-5.2,-5.8,-2.6),m.lineTo(-5.2,-2.6),m.quadraticCurveTo(-5,-4.7,-2.4,-4.7),m.quadraticCurveTo(.2,-4.6,.1,-2)},.8,.1,[],0,3),{crease:.8}),e.add("steel",Q(m=>{m.moveTo(-2.4,-2.2),m.lineTo(-1.4,-2.2),m.quadraticCurveTo(-2.1,-3.2,-1.3,-4.2),m.lineTo(-1.7,-4.3),m.quadraticCurveTo(-3,-3.3,-2.4,-2.2)},.45,.08)),e.add("wood",Q(m=>{m.moveTo(-6,-2.1),m.quadraticCurveTo(-6.6,-4.6,-8.2,-7),m.quadraticCurveTo(-9.4,-9,-9.6,-11.2),m.quadraticCurveTo(-12.2,-12.2,-14,-10.6),m.quadraticCurveTo(-13,-7,-11,-4.2),m.quadraticCurveTo(-9.4,-2,-9,.2),m.lineTo(-7.6,.6)},2.7,.85,[],0,6),{crease:1}),e.add("gold",Q(m=>{m.moveTo(-8.6,.9),m.quadraticCurveTo(-9.6,-1.6,-11.4,-4),m.quadraticCurveTo(-13.4,-7,-14.4,-10.8),m.lineTo(-13.8,-10.8),m.quadraticCurveTo(-12.8,-7,-10.8,-4),m.quadraticCurveTo(-8.8,-1.4,-8,.8)},1.3,.14,[],0,3),{crease:.8}),e.both("gold",()=>_e(9.6,-5.6,.55,1.3,1.48));let o=2.05,a=Array.from({length:72},(m,f)=>{let u=f/72*Us*2,d=Math.max(0,Math.cos(u*6))**6*.42;return[Math.cos(u)*(o-d),Math.sin(u)*(o-d)]});n.add("blue",ie([[-.2,Ue(o-.2,72)],[.1,a],[3.2,a],[3.4,Ue(o,72)],[5.2,Ue(o,72)],[5.3,Ue(o-.15,72)]]),{crease:.4,wear:.5});for(let m=0;m<6;m++){let f=(m+.5)/6*Us*2;n.add("dark",Z([[-.25,.5],[-.22,.5]],16,Math.cos(f)*1.32,Math.sin(f)*1.32)),n.add("brass",Z([[5.25,.56],[5.42,.56]],16,Math.cos(f)*1.32,Math.sin(f)*1.32))}let l=n.done();l.position.y=-.1,i.add("steel",Q(m=>{m.moveTo(-.3,-.6),m.lineTo(.5,-.2),m.quadraticCurveTo(.2,1.4,.7,2.2),m.lineTo(.2,2.5),m.quadraticCurveTo(-1.4,2.6,-2.2,3.3),m.lineTo(-2.4,2.8),m.quadraticCurveTo(-1.4,1.8,-.8,1.4),m.quadraticCurveTo(-.7,.3,-.9,-.4)},.6,.12,[],0,3));let c=i.done();c.position.set(0,.9,8.1),r.add("dark",ot(-.01,.01,-.01,.01,0,.02,.001));let h=r.done();return t.add(e.done(),l,c,h),t.userData={slide:c,mag:h,cyl:l,revolver:!0,magDir:fs(0,0,0),travel:0,muzzle:-23,port:fs(1,0,2),sight:2.5,brass:null},t}function E0(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("alu",ie([[-34,Nt(-1,1,-1.4,.2,.3)],[6,Nt(-1.3,1.3,-1.8,.2,.3)]])),e.both("alu",()=>ot(.25,.75,.1,.55,-33,2,.08)),e.add("poly",Q(p=>{p.moveTo(28,-1.2),p.lineTo(26,-4.4),p.lineTo(10,-4.8),p.lineTo(7,-3.4),p.lineTo(-2,-3.6),p.lineTo(-10,-3),p.lineTo(-10,-.4),p.lineTo(0,-.6)},3.4,.6,[p=>{p.moveTo(23,-2.2),p.lineTo(12,-2.4),p.lineTo(12.6,-3.6),p.lineTo(22,-3.5)}],0,4),{crease:.7}),e.add("poly",Q(p=>{p.moveTo(-2,-3.2),p.quadraticCurveTo(-3,-6,-4.2,-8.4),p.lineTo(-4.8,-12),p.lineTo(-8.6,-11.4),p.quadraticCurveTo(-8,-8,-7,-5.6),p.lineTo(-7.6,-3)},2.8,.75,[],0,5),{crease:.8}),e.add("steel",Q(p=>{p.moveTo(3,-3.6),p.lineTo(2.6,-6.4),p.lineTo(-1.6,-6.4),p.lineTo(-3,-5),p.lineTo(-3,-3.4)},1,.12,[p=>{p.moveTo(2.4,-3.7),p.lineTo(2.1,-5.9),p.lineTo(-1.4,-5.9),p.lineTo(-2.4,-4.8),p.lineTo(-2.4,-3.6)}])),e.add("steel",Q(p=>{p.moveTo(0,-3.6),p.lineTo(.8,-3.7),p.quadraticCurveTo(.3,-4.7,1,-5.6),p.lineTo(.7,-5.7),p.quadraticCurveTo(-.4,-4.9,0,-3.6)},.5,.09)),n.add("alu",ot(-3.2,3.2,-1.6,.6,-36.5,-33.2,.4));let o=p=>{let g=[];for(let _=0;_<=10;_++){let M=_/10;g.push([3+M*21,-35+M*M*13])}let x=[];for(let _=0;_<10;_++){let[M,b]=g[_],[w,y]=g[_+1];x.push(re(ot(-Math.hypot(w-M,y-b)/2-.1,Math.hypot(w-M,y-b)/2+.1,p,p+.55-_*.012,-.95+_*.03,.95-_*.03,.12),(M+w)/2,0,(b+y)/2,0,-Math.atan2(y-b,w-M)))}return x};for(let p of[-1.35,-.2])for(let g=0;g<10;g++)n.both("poly",()=>o(p)[g]);n.both("steel",()=>re(Z([[-.8,2.3],[-.7,2.6],[-.35,2.6],[-.2,2.1],[.2,2.1],[.35,2.6],[.7,2.6],[.8,2.3]],34),24,-.4,-21.8,Us/2)),n.both("dark",()=>re(Z([[-.9,.7],[.9,.7]],16),24,-.4,-21.8,Us/2));let a=new Pt,l=new ye({color:1315086,roughness:.7}),c=p=>{let g=new lt(new $e(.11,.11,1,6),l);g.userData.x=p,g.frustumCulled=!1,a.add(g)};c(-1),c(1),i.add("dark",Z([[-32,.28],[-3,.28]],10,0,.62),{crease:1}),i.add("bright",Z([[-36,.02],[-33.4,.42],[-32,.3]],8,0,.62));for(let p=0;p<3;p++)i.add("red",re(ot(-.04,.04,.25,1.35,-7,-3.6,.02),0,0,0,0,0,p*Us*2/3).translate(0,.62,0));let h=i.done();Sv(e,-16,4,2.7),e.add("alu",ot(-.6,.6,.1,2.3,-15,-13,.1)),e.add("alu",ot(-.6,.6,.1,2.3,1,3,.1)),r.add("alu",Z([[-12,2],[-11.8,2.2],[-6,2.2],[-5.8,1.7],[-2.5,1.7],[-2.3,1.9],[0,1.9],[.2,1.75]],36,0,5.6,!1)),r.add("alu",ot(-1.3,1.3,2.9,4.2,-8.5,-3.5,.2)),r.add("dark",Z([[-11.4,1.9],[-11.38,1.9]],30,0,5.6));let m=new lt(new vi(1.6,30),s.lens);m.position.set(0,5.6,-.3);let f=new Lt(s);f.add("poly",Q(p=>{p.moveTo(-9,-.6),p.lineTo(-29,-.4),p.lineTo(-30,-1.2),p.lineTo(-30,-11),p.lineTo(-28,-11.4),p.quadraticCurveTo(-20,-5.4,-9,-4.2)},3.2,.7,[],0,4),{crease:.7});let u=f.done(),d=new Pt;return t.add(e.done(),n.done(),r.done(),m,h,a,u,d),t.userData={slide:d,mag:h,stock:u,str:a,bow:!0,magDir:fs(0,.3,1),travel:0,muzzle:-36,port:fs(0,0,0),sight:5.6,brass:null},t}function Sv(s,t,e,n){s.add("alu",ie([[t,Nt(-.8,.8,n-.5,n,.03)],[e,Nt(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",Ti(i,i+.52,Nt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function bu(s){let t=new Lt(s);t.add("olive",Z([[-20,.3],[-18.5,1.6],[-14,3.4],[-8,3.7],[-3,3.4],[2,1.9],[3,1.8]],28)),t.add("steel",Z([[3,1.8],[16,1.8],[16.4,1.5]],24)),t.add("gold",Z([[-3.1,3.46],[-2.5,3.4]],28));for(let e=0;e<4;e++)t.add("steel",re(Q([[-9,1.6],[-16,1.6],[-17.5,4.6],[-15,4.8]],.2,.04),0,0,0,0,0,e*Us/2+Us/4));return t.add("dark",Z([[16.42,1.2],[16.44,1.2]],18)),t.done()}function C0(s){let t=new Pt,e=new Lt(s),n=new Lt(s);e.add("olive",Z([[-42,3.3],[-41.6,3.7],[-39,3.7],[-38.6,3.2],[-10,3.2],[22,3.2],[22.4,3.7],[27,4.6],[30,5.4],[30.3,5.2]],44,0,0,!1),{crease:.5}),e.add("dark",Z([[-41,3.05],[-40.9,3.05]],34)),e.add("steel",Z([[-34,3.3],[-33.8,3.45],[-32.6,3.45],[-32.4,3.3]],40)),e.add("wood",Z([[-18,3.3],[-17.6,3.9],[0,3.9],[.4,3.3]],40),{crease:.9}),e.add("gold",Z([[2.2,3.28],[2.9,3.28]],40));for(let[l,c]of[[-14,0],[2,1]])e.add("alu",ot(-1.1,1.1,-4.4,-2.9,l-1.5,l+3.2,.2)),e.add("poly",re(Q(h=>{h.moveTo(1.6,0),h.quadraticCurveTo(.6,-3.4,-.3,-6.4),h.lineTo(-.7,-8.6),h.lineTo(-3.9,-8.2),h.quadraticCurveTo(-3.4,-4.4,-2.4,0)},2.7,.7,[],0,5),0,-4.2,l),{crease:.8}),c&&(e.add("steel",re(Q(h=>{h.moveTo(6,0),h.lineTo(5.4,-3),h.lineTo(1.6,-3),h.lineTo(1.4,0)},.8,.1,[h=>{h.moveTo(5.4,-.2),h.lineTo(5,-2.5),h.lineTo(2,-2.5),h.lineTo(1.9,-.2)}]),0,-4.3,l)),e.add("steel",re(Q([[3.8,0],[3.2,0],[3.4,-1.8],[3.8,-1.9]],.5,.08),0,-4.3,l)));n.add("alu",ot(-4.9,-3,-.4,.8,-9,-4,.15)),n.add("alu",Z([[-11,1.35],[-10.8,1.55],[-7.6,1.55],[-7.4,1.2],[0,1.2],[.2,1.45],[2.4,1.45],[2.6,1.3]],32,-4.6,2.2,!1)),n.add("dark",Z([[-10.6,1.3],[-10.58,1.3]],26,-4.6,2.2)),n.add("alu",ot(-5.2,-3.9,.6,1.4,-8,-3,.15));let i=new lt(new vi(1.2,26),s.lens);i.position.set(-4.6,2.2,2.2);let r=new Pt,o=bu(s);o.position.z=-36,r.add(o);let a=new Pt;return t.add(e.done(),n.done(),i,a,r),t.userData={slide:a,mag:r,rocket:!0,magDir:fs(0,0,-1),travel:0,muzzle:-44,port:fs(0,0,0),sight:2.2,brass:null},t}function R0(s){let t=new Pt,e=new Lt(s);e.add("bright",Q(r=>{r.moveTo(0,1.55),r.lineTo(9.5,1.6),r.quadraticCurveTo(14.6,1.1,18.4,-.5),r.quadraticCurveTo(14,-1.6,9,-1.7),r.lineTo(0,-1.6)},.44,.2,[],0,2),{wear:.5}),e.add("steel",Q([[.4,1.62],[9.6,1.62],[13.4,1.05],[12.4,.7],[.4,.75]],.5,.06)),e.both("dark",()=>Q([[1,.4],[10,.4],[10.6,.1],[1,-.05]],.06,.02,[],.23));for(let r=0;r<9;r++)e.add("steel",Q([[.8+r*.75,1.5],[1.3+r*.75,2],[1.45+r*.75,1.5]],.36,.04));e.add("steel",Ti(0,.75,Nt(-.6,.6,-2.8,2.5,.35),.12)),e.add("grip",ie([[.7,Ue(1.25,26,0,0,1.3)],[3,Ue(1.42,26,0,0,1.3)],[6,Ue(1.25,26,0,0,1.28)],[9,Ue(1.4,26,0,0,1.3)],[11.6,Ue(1.3,26,0,0,1.3)]]),{crease:.9}),e.add("steel",Z([[11.6,1.5],[12.6,1.6],[13.2,1.1]],24));let n=new Pt,i=new Pt;return t.add(e.done(),n,i),t.userData={slide:n,mag:i,knife:!0,magDir:fs(0,0,0),travel:0,muzzle:-18,port:fs(0,0,0),sight:0,brass:null},t}function I0(s){let t=new Lt(s);t.add("alu",Z([[-31,2],[-30.7,2.25],[-14.5,2.25],[-14,2.5],[-9.6,2.5],[-9.2,2.2]],36,0,-4.6,!1)),t.add("dark",Z([[-30,1.85],[-29.9,1.85]],28,0,-4.6)),t.add("gold",Z([[-29.6,.2],[-28,1.4],[-26,1.8]],24,0,-4.6));for(let e=0;e<5;e++)t.add("poly",Z([[-28+e*2.4,2.25],[-27.8+e*2.4,2.55],[-26.4+e*2.4,2.55],[-26.2+e*2.4,2.25]],34,0,-4.6));return t.add("alu",ot(-1.2,1.2,-3,-1.9,-29,-10,.2)),t.add("steel",Q(e=>{e.moveTo(11.5,-6.4),e.lineTo(11,-9),e.lineTo(7.6,-8.8),e.lineTo(7.4,-6)},.8,.1,[e=>{e.moveTo(10.9,-6.6),e.lineTo(10.5,-8.5),e.lineTo(8.1,-8.4),e.lineTo(8,-6.3)}])),t.done()}function Tu(s){let t=new Lt(s);return t.add("gold",Z([[-4.4,.3],[-3.4,1.5],[-1.2,1.95],[-.8,2]],26)),t.add("steel",Z([[-.8,2],[3.4,2],[3.6,1.7]],26)),t.done()}var be=Math.random,Qe=(s,t)=>s+be()*(t-s),En=(...s)=>new P(...s),Jo=(s,t,e)=>Math.max(t,Math.min(e,s)),Sc={transparent:!0,depthWrite:!1,blending:El,blendSrc:No,blendDst:Rr,blendSrcAlpha:No,blendDstAlpha:Rr},N0=(s,t)=>{let e=document.createElement("canvas");return e.width=e.height=s,t(e.getContext("2d"),s),e};function bv(s,t){let e=new Gi(1,1),n=e.attributes.position,i=new Float32Array(n.count*2);for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=.72+.42*Math.abs(Math.sin(o*5.1+s)*Math.cos(a*4.3-s*2)+.5*Math.sin(l*6.7+s*3));o*=c,a*=c*.86,l*=t?.2:c*.7,n.setXYZ(r,o,a,l),i[r*2]=o*.6+.5,i[r*2+1]=a*.6+l*.3+.5}return e.setAttribute("uv",new se(i,2)),e.computeVertexNormals(),e}function P0(s,t){let e=o=>{let a=new In(N0(128,o));return a.wrapS=a.wrapT=ii,a},n=[];for(let o=0;o<1500;o++)n.push([be()*128,be()*128,.5+be()*2.4,be()]);let i=e(o=>{o.fillStyle=`rgb(${s})`,o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,250,.16)":`rgba(${t},.24)`,o.fillRect(a,l,c,c)});i.colorSpace=Fe;let r=e(o=>{o.fillStyle="#808080",o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,255,.35)":"rgba(0,0,0,.4)",o.beginPath(),o.arc(a,l,c,0,7),o.fill()});return new ye({map:i,bumpMap:r,bumpScale:2.5,roughnessMap:r,roughness:1,metalness:0})}function Tv(s){let t=s*7919+13,e=()=>(t=t*16807%2147483647)/2147483647;return new In(N0(128,n=>{n.fillStyle="#fff",n.beginPath();let i=30,r=e()*7;for(let o=0;o<=i*4;o++){let a=o/i/4*Math.PI*2,l=22+6*Math.sin(a*3+r)+5*Math.sin(a*7+r*2)+9*Math.pow(Math.abs(Math.sin(a*5.5+r*3)),9);n.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l)}n.fill();for(let o=0;o<34;o++){let a=e()*7,l=26+e()*34,c=(1-l/66)*7*e()+.8;n.save(),n.translate(64+Math.cos(a)*l,64+Math.sin(a)*l),n.rotate(a),n.scale(1+e()*1.6,1),n.beginPath(),n.arc(0,0,c,0,7),n.fill(),n.restore()}}))}var wv="varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",Av=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uC, uSmoke, uAmb; uniform float uR, uT, uHeat, uDens, uSeed; varying vec3 vP;
float fbm(vec3 p){ return texture(uN, p).r * 0.55 + texture(uN, p * 2.13 + 0.31).r * 0.28 + texture(uN, p * 4.6 + 0.7).r * 0.17; }
vec3 fire(float h){ return vec3(5.2, 1.9, 0.42) * h * h + vec3(3.0, 2.6, 1.7) * pow(h, 6.0) * 2.4; }
void main(){ vec3 rd = normalize(vP - cameraPosition), oc = cameraPosition - uC; float b = dot(oc, rd), h = b * b - dot(oc, oc) + uR * uR; if (h < 0.0) discard; h = sqrt(h); float a = max(0.0, -b - h), z = -b + h; if (z <= 0.0) discard;
  float st = (z - a) / 18.0, s = a + st * (0.2 + 0.6 * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uT) * 43758.5453)); vec3 c = vec3(0.0); float al = 0.0;
  for (int i = 0; i < 18; i++) { vec3 p = cameraPosition + rd * s, q = (p - uC) / uR; s += st; if (p.z < 0.0) continue; float r = length(q), n = fbm(q * 0.42 + uSeed + vec3(0.0, 0.0, -uT * 0.09)), big = texture(uN, q * 0.19 + uSeed * 1.7 - vec3(0.0, 0.0, uT * 0.03)).r, d = smoothstep(0.78, 0.42, r + (0.5 - big) * 1.15 + (0.52 - n) * 1.1) * smoothstep(1.0, 0.8, r) * uDens; if (d < 0.004) continue;
    float heat = clamp(uHeat * (1.5 - r * 1.15 + (n - 0.5) * 3.2), 0.0, 1.0), up = texture(uN, q * 0.42 + uSeed + vec3(0.0, 0.0, 0.07 - uT * 0.09)).r; vec3 sm = uSmoke * (0.5 + 0.75 * smoothstep(0.75, 0.3, up)) * uAmb; float k = 1.0 - exp(-d * st * 5.5 * (0.62 + 2.6 * heat)); c += (1.0 - al) * k * (sm + fire(heat)); al += (1.0 - al) * k; if (al > 0.98) break; }
  gl_FragColor = vec4(c, al); }`,Ev=`attribute vec4 aK, aV; uniform vec3 uC; uniform float uT, uCeil, uZ; varying vec2 vU; varying float vA, vS; varying vec4 vK;
vec3 at(float t){ if (aK.x < 0.5) { vec3 p = uC + aV.xyz * uZ * (1.0 - exp(-2.2 * t)) / 2.2; p.z -= 4.9 * t * t; return vec3(p.xy, max(p.z, 0.015)); }
  if (aK.x < 1.5) { float vt = 2.2 + aV.w * 3.2, z = uCeil - vt * (t - vt / 9.8 * (1.0 - exp(-9.8 * t / vt))); vec2 w = vec2(sin(t * 5.0 + aV.w * 40.0), cos(t * 4.3 + aV.w * 31.0)) * 0.05 * (1.0 - aV.w); return vec3(uC.xy + aV.xy + aV.xy * aV.z * min(t, 1.0) + (z > 0.012 ? w : vec2(0.0)), max(z, 0.012)); }
  if (aK.x < 2.5) return vec3(uC.xy + aV.xy * (1.0 + 0.16 * t), uCeil - 0.12 - (0.24 + aV.w * 0.5) * t); vec3 q = uC + aV.xyz * (1.0 - exp(-1.6 * t)); q.xy += 0.12 * vec2(sin(t * 3.0 + aV.w * 20.0), cos(t * 2.6 + aV.w * 17.0)); q.z += 0.5 * t - 0.22 * t * t; return vec3(q.xy, max(q.z, 0.02)); }
void main(){ float t = uT - aK.w, u = t / aK.z; vK = aK; vU = position.xy * 2.0; vS = aV.w; if (t < 0.0 || u > 1.0) { gl_Position = vec4(0.0, 0.0, 9.0, 1.0); return; } vec4 m = viewMatrix * vec4(at(t), 1.0); float s = aK.y;
  if (aK.x < 0.5) { vec4 o = viewMatrix * vec4(at(max(0.0, t - 0.028)), 1.0); vec2 d = m.xy - o.xy; float l = length(d); d = l > 1e-4 ? d / l : vec2(1.0, 0.0); m.xy += d * position.x * (l + s) + vec2(-d.y, d.x) * position.y * s; vA = pow(1.0 - u, 0.7); }
  else if (aK.x < 1.5) { float a = aV.w * 50.0 + t * (6.0 + aV.w * 9.0) * step(0.02, at(t).z); vec2 q = position.xy * vec2(1.0, 0.45 + 0.55 * abs(sin(a * 0.7))); m.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * q * s; vA = 1.0 - smoothstep(0.86, 1.0, u); }
  else if (aK.x < 2.5) { m.xy += position.xy * s * (0.5 + 1.3 * sqrt(u)); vA = smoothstep(0.0, 0.1, u) * pow(1.0 - u, 1.4); } else { m.xy += position.xy * s; vA = (1.0 - u) * (0.6 + 0.4 * sin(t * 30.0 + aV.w * 60.0)); }
  gl_Position = projectionMatrix * m; }`,Cv=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uAmb; uniform float uFlash, uDust, uLdr; varying vec2 vU; varying float vA, vS; varying vec4 vK; void main(){ float r = length(vU);
  if (vK.x < 0.5) { float k = exp(-3.5 * vU.y * vU.y) * smoothstep(1.0, 0.6, abs(vU.x)) * vA; gl_FragColor = vec4(mix(vec3(4.5, 1.1, 0.16), vec3(7.0, 5.4, 2.8), vA) * k, 0.0); }
  else if (vK.x < 1.5) { if (abs(vU.x) + abs(vU.y) * 0.8 > 0.95 + 0.25 * sin(vS * 90.0 + vU.x * 5.0)) discard; vec3 c = mix(vec3(0.62, 0.59, 0.54), vec3(0.95, 0.94, 0.9), fract(vS * 13.0)) * (uAmb * (0.75 + 0.25 * vU.y) + vec3(1.6, 0.9, 0.4) * uFlash); gl_FragColor = vec4(c * vA, vA); }
  else if (vK.x < 2.5) { float n = texture(uN, vec3(vU * 0.3 + vS * 7.0, vS)).r, a = smoothstep(1.0, 0.1, r + (0.5 - n) * 1.3) * vA * uDust; gl_FragColor = vec4((vec3(0.86, 0.84, 0.79) * uAmb + vec3(1.2, 0.6, 0.25) * uFlash) * a, a); }
  else { float k = exp(-4.0 * r * r) * vA; gl_FragColor = vec4(vec3(3.4, 0.9, 0.14) * k, 0.0); } if (uLdr > 0.5) gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb * 1.25); }`,Br=4,L0=Br*Br,D0=3.9,Rv=1.9,Iv="uniform vec3 uC; uniform float uR, uFlip; varying vec2 vU; void main(){ vU = vec2(position.x * uFlip, position.y); vec4 m = viewMatrix * vec4(uC, 1.0); m.z = min(m.z, -uR * 0.85); m.xy += position.xy * uR * 1.02; gl_Position = projectionMatrix * m; }",Pv=`uniform sampler2D uAt; uniform float uT, uLdr; uniform vec3 uAmb; varying vec2 vU;
vec4 cell(float i){ vec2 c = vec2(mod(i, 4.0), floor(i / 4.0)); return texture2D(uAt, (c + 0.5 + clamp(vU, -0.985, 0.985) * 0.5) / 4.0); }
void main(){ float f = pow(clamp(uT / 3.9, 0.0, 1.0), 1.0 / 1.9) * 15.0, i = floor(f); vec4 c = mix(cell(i), cell(min(i + 1.0, 15.0)), f - i); if (c.a < 0.004) discard; float hot = smoothstep(0.75, 1.5, max(c.r, c.g) / max(c.a, 0.02)); c.rgb *= mix(uAmb, vec3(1.0), hot); c *= 1.0 - smoothstep(3.3, 3.9, uT); if (uLdr > 0.5) c.rgb = 1.0 - exp(-c.rgb * 1.25); gl_FragColor = c; }`,Lv="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",bc=class{constructor(t,e){this.div0=(navigator.deviceMemory||4)<=4||(navigator.hardwareConcurrency||8)<=6?3:2,this.r=t,this.w3=e;let n=32,i=new Uint8Array(n*n*n);{let h=new Float32Array(n*n*n).map(be),m=(f,u,d)=>h[(d+n)%n*n*n+(u+n)%n*n+(f+n)%n];for(let f=0,u=0;f<n;f++)for(let d=0;d<n;d++)for(let p=0;p<n;p++,u++)i[u]=Jo(((m(p,d,f)*2+m(p+1,d,f)+m(p,d+1,f)+m(p,d,f+1)+m(p-1,d,f))/6-.5)*2.1+.5,0,1)*255}let r=this.n3=new dr(i,n,n,n);r.format=Pr,r.minFilter=r.magFilter=en,r.wrapS=r.wrapT=r.wrapR=ii,r.unpackAlignment=1,r.needsUpdate=!0,this.amb={value:En(.8,.8,.8)},this.ldr={value:1},this.at={value:null},this.scene=new Xn,this.pool=[],this.seen=new WeakSet,this.live=0;let o=this.half=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),a=()=>new hn(4,4,{type:o?wn:an,depthBuffer:!1});this.a=new hn(4,4,{type:o?wn:an}),this.b=a(),this.c=a(),this.qs=new Xn,this.qc=new Cs,this.quad=new lt(new xn(2,2)),this.quad.frustumCulled=!1,this.qs.add(this.quad);let l=(h,m={})=>new Tn({uniforms:{t:{value:null},g:{value:null},p:{value:new at}},vertexShader:Lv,fragmentShader:"uniform sampler2D t, g; uniform vec2 p; varying vec2 vU; "+h,depthTest:!1,depthWrite:!1,toneMapped:!1,...m});this.mb=l("void main(){ vec3 c = vec3(0.0); for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 9.0); c += max(texture2D(t, vU + p * float(i)).rgb - p.x * 0.0, 0.0) * w; } gl_FragColor = vec4(c / 5.2, 1.0); }"),this.mt=l("void main(){ vec3 c = texture2D(t, vU).rgb; gl_FragColor = vec4(max(c - 0.95, 0.0), 1.0); }"),this.mo=l("void main(){ vec3 b = texture2D(g, vU).rgb; gl_FragColor = vec4(1.0 - exp(-b * 1.1), 0.0); }",Sc),this.light=new Vi(16753226,0,14,1.3),e.add(this.light),this.spot=new Io(16773586,0,16,.5,.55,.9),e.add(this.spot,this.spot.target),this.mats=[P0("112,108,100","40,36,32"),P0("226,223,214","150,142,128")],this.sets=[0,1].map(h=>[0,1].map(f=>{let u=new Nn(bv(f*3.7+h,h),this.mats[h],64);return u.frustumCulled=!1,u.count=0,e.add(u),u})),this.junk=[],this.drops=new Nn(new Ne(1,8,6),new ye({roughness:.12,metalness:0,envMapIntensity:.8}),170),this.drops.frustumCulled=!1,this.drops.count=0,this.drops.setColorAt(0,new Jt),e.add(this.drops);let c=[1,2,3,4].map(Tv);this.pools=Array.from({length:40},(h,m)=>{let f=c[m%4],u=new lt(new xn(1,1),new ye({alphaMap:f,bumpMap:f,bumpScale:3,transparent:!0,depthWrite:!1,roughness:.2,metalness:0,envMapIntensity:.35}));return u.visible=!1,u.renderOrder=-1,e.add(u),u})}boom(t,e,n){let i=this.pool.find(p=>!p.o),r=i?i.u:{uC:{value:En()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:be()*9},uSmoke:{value:En(.3,.28,.26)},uAmb:this.amb,uN:{value:this.n3},uCeil:{value:0},uZ:{value:1},uFlash:{value:0},uDust:{value:.2},uLdr:this.ldr,uAt:this.at,uFlip:{value:1}};r.uFlip.value=be()<.5?-1:1,r.uC.value.set(...t.at),r.uSeed.value=be()*9,r.uCeil.value=n||0,r.uZ.value=t.z;let o={b:t,u:r,Z:t.z,ceil:n};if(!i){let p=new lt(new xn(2,2),new Tn({vertexShader:Iv,fragmentShader:Pv,uniforms:r,toneMapped:!1,...Sc}));p.frustumCulled=!1;let g=new Lo,x=new xn(1,1);g.index=x.index,g.setAttribute("position",x.attributes.position);let _=1900,M=new Float32Array(_*4),b=new Float32Array(_*4);g.setAttribute("aK",new Fi(M,4)),g.setAttribute("aV",new Fi(b,4));let w=new lt(g,new Tn({vertexShader:Ev,fragmentShader:Cv,side:Oe,uniforms:r,...Sc}));w.frustumCulled=!1,w.renderOrder=1,this.scene.add(p,w),i={fog:p,pts:w,K:M,W:b,M:_,u:r},this.pool.push(i)}i.o=o;let{K:a,W:l,M:c}=i,h=Math.sqrt(t.z),m=(p,g,x,_,M,b,w,y,v)=>{a.set([g,x,_,M],p*4),l.set([b,w,y,v],p*4)},f=0,u=()=>{let p=be()*6.283,g=be(),x=Math.sqrt(1-g*g);return[Math.cos(p)*x,Math.sin(p)*x,g]};for(;f<460;f++){let p=u(),g=5+be()*16;m(f,0,Qe(.006,.016),Qe(.25,1.1),be()*.02,p[0]*g,p[1]*g,p[2]*g,be())}for(;f<580;f++){let p=u(),g=Qe(.4,2)*h;m(f,3,Qe(.014,.034),Qe(.8,2.4),be()*.1,p[0]*g,p[1]*g,p[2]*g,be())}for(;f<c;f++){if(!n){m(f,9,0,.001,-9,0,0,0,0);continue}let p=3.3*h*Math.sqrt(be()),g=be()*6.283,x=Math.cos(g)*p,_=Math.sin(g)*p;if(f<1820){let M=be()<.6?be()*.35:.3+be()*be()*3.4;m(f,1,.006+.034*be()**2.4,Qe(4,7.5),.02+p/30+M,x,_,Qe(-.03,.12),be())}else m(f,2,Qe(.6,1.5),Qe(2,4.6),.05+p/20+be()*.8,x,_,0,be())}let d=this.q();i.pts.geometry.instanceCount=1/0,d<.7&&(i.pts.geometry.instanceCount=Math.round(460+(c-460)*d*.6)),i.pts.geometry.attributes.aK.needsUpdate=i.pts.geometry.attributes.aV.needsUpdate=!0;for(let p=0;p<34*d;p++){let g=u(),x=Qe(2,8.5)*h;this.toss({k:0,g:p%2,s:.012+.036*be()**2,p:[t.at[0],t.at[1],Math.max(.05,t.at[2])],v:[g[0]*x,g[1]*x,1+g[2]*x*.8],at:e})}if(n)for(let p=0;p<54*d;p++){let g=2.6*h*Math.sqrt(be()),x=be()*6.283;this.toss({k:1,g:p%2,s:.022+.085*be()**2.2,p:[t.at[0]+Math.cos(x)*g,t.at[1]+Math.sin(x)*g,n-.02],v:[Qe(-.5,.5),Qe(-.5,.5),Qe(-1.4,0)],at:e+60+g*40+(be()<.6?be()*300:be()*1900)})}}toss(t){t.q=new De().random(),t.w=En(Qe(-1,1),Qe(-1,1),Qe(-1,1)).normalize(),t.o=Qe(4,17),t.life=Qe(5.5,7.5),this.junk.push(t),this.junk.length>40+100*this.q()&&this.junk.shift()}q(){let t=window.ARSENAL;return t&&t.q?t.q:1}step(t,e,n,i,r){this.amb.value.setScalar(r);for(let u of n.booms||[])this.seen.has(u)||(this.seen.add(u),this.cheap||this.boom(u,t,n.ceil));let o=0,a=null;this.live=0;for(let u of this.pool){let d=u.o;if(!d){u.fog.visible=u.pts.visible=!1;continue}let p=(t-d.b.t)/1e3/(d.Z>1.5?1.25:1),g=d.u;if(p>7.5){u.o=null,u.fog.visible=u.pts.visible=!1;continue}this.live++,g.uT.value=p,this.puff(g,p,d.b.at,d.Z,d.ceil),g.uFlash.value=2.2*Math.exp(-p*6),u.fog.visible=p<3.9,u.pts.visible=!0;let x=90*d.Z*Math.exp(-p*6.5)*(.85+.15*Math.sin(t/17));x>o&&(o=x,a=g.uC.value)}this.light.intensity=o,a&&this.light.position.set(a.x,a.y,a.z+.25);let l=[[0,0],[0,0]],c=this.M4=this.M4||new Gt,h=En(),m=En(),f=new De;this.junk=this.junk.filter(u=>t-u.at<u.life*1e3);for(let u of this.junk){if(t<u.at)continue;let d=(t-u.at)/1e3;if(!u.rest){u.v[2]-=9.8*e;for(let _=0;_<3;_++)u.p[_]+=u.v[_]*e;let x=u.s*(u.k?.25:.6);if(u.p[2]<x)if(u.p[2]=x,u.v[2]<-.9)u.v[2]*=-(u.k?.18:.36),u.v[0]=u.v[0]*.6+Qe(-.5,.5),u.v[1]=u.v[1]*.6+Qe(-.5,.5),u.o*=.7;else{u.v[2]=0;let _=Math.exp(-e*7);u.v[0]*=_,u.v[1]*=_,u.o*=_,u.o<.25&&(u.rest=!0)}u.q.premultiply(f.setFromAxisAngle(u.w,u.o*e))}let p=this.sets[u.k][u.g],g=l[u.k][u.g];g>=64||(l[u.k][u.g]++,h.setScalar(u.s*Jo((u.life-d)*2,0,1)),p.setMatrixAt(g,c.compose(m.set(...u.p),u.q,h)))}for(let u of[0,1])for(let d of[0,1]){let p=this.sets[u][d];p.count=l[u][d],p.instanceMatrix.needsUpdate=!0}return this.junk.length&&this.live++,this.blood(i),this.live>0}blood(t){let e=this.drops,n=this.M4,i=new De,r=En(0,0,1),o=En(),a=En(),l=En(),c=this.col=this.col||{blood:new Jt(.15,.002,.003),goo:new Jt(.1,.003,.012),ich:new Jt(.12,.26,.012)},h=0;for(let f of t&&t.on?t.fx():[]){if(!c[f.k]||h>=170)continue;let u=t.T-f.t;if(u<0)continue;o.set(f.v[0],f.v[1],f.v[2]-9.8*u);let d=o.length();a.set(f.p[0]+f.v[0]*u,f.p[1]+f.v[1]*u,f.p[2]+f.v[2]*u-4.9*u*u),i.setFromUnitVectors(r,o.normalize());let p=f.s*(.55+.1*Math.sin(u*40+f.s*900));l.set(p,p,p*(1+Math.min(3.2,d*.5))),e.setMatrixAt(h,n.compose(a,i,l)),e.setColorAt(h++,c[f.k])}e.count=h,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);let m=t&&t.on?t.pools:[];this.pools.forEach((f,u)=>{let d=u<(this.most||40)?m[u+Math.max(0,m.length-(this.most||40))]:null;if(!d){f.visible=!1;return}let p=t.T-d.t;f.visible=!0,f.position.set(d.x,d.y,.007+u*25e-5),f.rotation.z=d.a,f.scale.set(d.r*d.w*Math.min(1,.45+p*4),d.r*Math.min(1,.45+p*4),1),f.material.color.copy(c[d.k]),f.material.roughness=.2+Math.min(.5,p*.035),f.material.opacity=Jo((d.l-p)/3,0,1)*.95})}puff(t,e,n,i,r){t.uR.value=i*(.45+1.4*(1-Math.exp(-e*8))+.2*Math.min(e,4)),t.uC.value.set(n[0],n[1],Math.max(.15,n[2])+i*(.35+.3*(1-Math.exp(-e*1.4)))),t.uHeat.value=1.25*Math.exp(-e*3.4),t.uDens.value=Math.min(1,e*30)*Math.pow(Jo(1-e/D0,0,1),1.7);let o=Jo(e/1.2,0,1),a=r?1:.35;t.uSmoke.value.set(.17+.5*o*a,.155+.49*o*a,.145+.46*o*a)}sheet(t){let e=this.r,n=new hn(t*Br,t*Br,{type:this.half?wn:an,depthBuffer:!1}),i={uC:{value:En()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:3.7},uSmoke:{value:En()},uAmb:{value:En(1,1,1)},uN:{value:this.n3}},r=new lt(new un(2,2,2),new Tn({vertexShader:wv,fragmentShader:Av,side:nn,uniforms:i,depthTest:!1,...Sc})),o=new Xn,a=new Ze(10,1,.1,100),l=e.toneMapping,c=e.autoClear;r.frustumCulled=!1,o.add(r),e.toneMapping=Bn,e.setRenderTarget(n),e.autoClear=!1,e.clear();for(let h=0;h<L0;h++){let m=D0*Math.pow(h/(L0-1),Rv);this.puff(i,Math.max(.012,m),[0,0,.1],1,1),i.uDens.value=Math.max(i.uDens.value,.02),i.uT.value=m;let f=i.uR.value,u=f*9;r.scale.setScalar(f*1.01),r.position.copy(i.uC.value),a.fov=2*Math.atan(1.02*f/u)*180/Math.PI,a.updateProjectionMatrix(),a.up.set(0,0,1),a.position.copy(i.uC.value).add(En(0,-u,0)),a.lookAt(i.uC.value),n.viewport.set(h%Br*t,Math.floor(h/Br)*t,t,t),n.scissor.copy(n.viewport),n.scissorTest=!0,e.setRenderTarget(n),e.render(o,a)}n.scissorTest=!1,e.setRenderTarget(null),e.toneMapping=l,e.autoClear=c,r.geometry.dispose(),r.material.dispose(),this.at.value=n.texture,this.atlas=n}warm(t){this.at.value||this.sheet((navigator.deviceMemory||4)<=3?128:192);let e=this.r,n=performance.now(),i=[],r={at:[0,3,.1],t:n-200,z:1},o={at:[.4,3,.1],t:n-200,z:1};this.boom(r,n,2.6),this.boom(o,n,2.6);for(let c of this.pool)c.fog.visible=c.pts.visible=!0,c.u.uT.value=.2,c.u.uC.value.set(0,3,.5);let a=new Gt().makeTranslation(0,3,1).scale(En(.01,.01,.01));this.drops.count=1,this.drops.setMatrixAt(0,a),this.drops.setColorAt(0,new Jt(.1,0,0));for(let c of this.sets)for(let h of c)h.count=1,h.setMatrixAt(0,a),h.instanceMatrix.needsUpdate=!0;for(let c of this.pools)c.visible=!0,c.position.set(0,3,.01);let l=[];this.w3.traverse(c=>{c.isInstancedMesh&&!c.count&&(c.count=1,l.push(c)),c.frustumCulled&&(c.frustumCulled=!1,i.push(c))}),e.render(this.w3,t),this.render(t,64,64),this.ldr.value=1,e.setRenderTarget(null),e.clear();for(let c of i)c.frustumCulled=!0;for(let c of l)c.count=0;this.drops.count=0;for(let c of this.sets)for(let h of c)h.count=0;for(let c of this.pools)c.visible=!1;for(let c of this.pool)c.o=null,c.fog.visible=c.pts.visible=!1;this.junk.length=0}usable(){if(this.ok===void 0){let t=this.r,e=t.getContext();t.setRenderTarget(this.b),this.ok=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null)}return this.ok}size(t,e){let n=Math.max(2,Math.round(t/6)),i=Math.max(2,Math.round(e/6));if(!(this.b.width===n&&this.b.height===i))for(let r of[this.a,this.b,this.c])r.setSize(n,i)}pass(t,e,n,i,r=0,o=0){t.uniforms.t.value=n,t.uniforms.g.value=i,t.uniforms.p.value.set(r,o),this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}render(t,e,n){if(!this.pool.some(a=>a.o))return;let i=this.r,r=i.toneMapping;i.toneMapping=Bn,i.setRenderTarget(null),i.render(this.scene,t);let o=!1;for(let a of this.pool)a.o&&a.u.uT.value<1.1&&(o=!0);if(o&&this.bloom!==!1&&this.usable()){this.size(e,n),this.ldr.value=0,i.setRenderTarget(this.a),i.clear(),i.render(this.scene,t),this.ldr.value=1;let{b:a,c:l}=this;this.pass(this.mt,a,this.a.texture);for(let c of[1,2.4])this.pass(this.mb,l,a.texture,null,c/a.width,0),this.pass(this.mb,a,l.texture,null,0,c/a.height);this.pass(this.mo,null,null,a.texture)}i.toneMapping=r}};var wc=null,U0=null,O0=()=>U0=U0||fetch("hands.bin").then(s=>s.arrayBuffer()).then(s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i={},r=[[.07,.054,.034],[.016,.017,.018],[.026,.026,.027],[.04,.031,.02]];for(let o in e){let a=e[o],l=new ne,c=new Int16Array(s,n+a.p,a.n*3),h=new Float32Array(a.n*3),m=new Float32Array(a.n*4),f=new Uint8Array(s,n+a.m,a.n);for(let u=0;u<h.length;u++)h[u]=c[u]/1e3;for(let u=0;u<a.n;u++)m.set([...r[f[u]],f[u]===0||f[u]===3?1:.3],u*4);l.setAttribute("position",new se(h,3)),l.setAttribute("normal",new se(new Int8Array(s,n+a.q,a.n*3),3,!0)),l.setAttribute("color",new se(m.map((u,d)=>d%4===3?1:u),4)),l.setIndex(new se(new Uint16Array(s,n+a.x,a.i),1)),i[o]=l}return wc=i}),F0=s=>{let t=new ye({vertexColors:!0,roughness:.86,metalness:0,...s});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; float hN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(0.0, 57.0, 113.0, 170.0) + dot(i, vec3(1.0, 57.0, 113.0)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 1.0) * 43758.5453), w = mix(u, v, f.x); return mix(mix(w.x, w.y, f.y), mix(w.z, w.w, f.y), f.z); }
float hW(vec3 p){ return sin(p.x * 17.0 + p.y * 9.0) * sin(p.z * 17.0 - p.y * 9.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
float cloth = smoothstep(0.027, 0.04, diffuseColor.r); diffuseColor.rgb *= 0.72 + 0.5 * hN(vO * 1.7) + 0.06 * cloth * hW(vO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.42 + 0.2 * hN(vO * 5.0), roughnessFactor, cloth);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a = hW(vO) * cloth * 0.05 + hN(vO * 2.6) * 0.16; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (dFdx(a) * r1 + dFdy(a) * r2); normal = normalize(abs(det) * normal - gr * 0.45); }`)},t};function Dv(){let e=[],n=[],i=[];for(let o=0;o<=34;o++)for(let a=0;a<=30;a++){let l=o/34,c=a/30*Math.PI*2,h=2.3+46*l*l*.7+46*l*.3,m=.22*Math.sin(h*1.15+1.6*Math.sin(c+.6))*Math.min(1,l*5)*(1-l*.4)+.1*Math.sin(c*5+h*.7),f=(o===0?2.55:2.95+3*l+(o<3?.16:0))+m;e.push(Math.cos(c)*f*1.18,Math.sin(c)*f,o===0?3.2:h);let u=o<3?.6:1;n.push(.04*u,.049*u,.03*u,1)}for(let o=0;o<34;o++)for(let a=0;a<30;a++){let l=o*31+a,c=l+30+1;i.push(l,l+1,c+1,l,c+1,c)}let r=new ne;return r.setAttribute("position",new Ft(e,3)),r.setAttribute("color",new Ft(n,4)),r.setIndex(i),r.computeVertexNormals(),r}var Tc=null,wu=null,Ko=class extends Pt{constructor(t=1,e="open"){super(),Tc=Tc||[F0({}),F0({side:Oe,roughness:.95})],wu=wu||Dv(),this.name="hand",this.pose=e,this.box=new Pt,this.box.scale.x=t,this.mesh=new lt(wc[e],Tc[0]),this.arm=new lt(wu,Tc[1]),this.box.add(this.mesh,this.arm),this.add(this.box),this.side=t}as(t){return t!==this.pose&&wc[t]&&(this.pose=t,this.mesh.geometry=wc[t]),this}},B0=(s,t)=>{let e=new P(...s).normalize().negate(),n=new P(...t).normalize().negate();n.addScaledVector(e,-n.dot(e)).normalize();let i=new P().crossVectors(n,e);return new De().setFromRotationMatrix(new Gt().makeBasis(i,n,e))};var Wt=(...s)=>new P(...s),li=s=>s<=0?0:s>=1?1:s*s*(3-2*s),Nv=Wt(1,1,1),Uv={fist:Wt(0,-2.7,-6.9),trig:Wt(0,-2.7,-6.9),mag:Wt(0,-3,-7.6),cup:Wt(0,-3.5,-7.4),pinch:Wt(-3.4,-6,-9.6),ball:Wt(-.6,-5.5,-8.2),open:Wt(0,-2,-8)},hi=B0,Gn=(s,t,e,n)=>({at:Wt(s,t,e),q:hi([.12,-Math.sin(n),-Math.cos(n)],[-1,0,.1]),pose:"trig"}),ci=hi([.82,.28,-.5],[.1,1,.12]),Yi=hi([.28,.06,-1],[1,.1,.24]),ps=hi([.42,.74,-.52],[.78,-.6,-.12]),Ac=hi([.72,.12,-.68],[-.05,1,.1]),Fv=hi([-.45,.1,-.9],[-.55,-.8,-.1]),Ov={pistol:{r:Gn(0,-5.6,6.2,.3),m:{at:Wt(0,-11.6,8.6),q:Yi,pose:"mag"},k:{left:Wt(.2,.6,1.6)}},rifle:{r:Gn(0,-7.4,6.2,.34),l:{at:Wt(0,-1,-26),q:ci,pose:"cup"},lgl:{at:Wt(0,-5.4,-21),q:ci,pose:"cup"},m:{at:Wt(0,-14.5,-10.4),q:Yi,pose:"mag"},k:{left:Wt(.2,.6,-5)}},sniper:{r:Gn(0,-7.6,6.6,.34),l:{at:Wt(0,-2.2,-27),q:ci,pose:"cup"},m:{at:Wt(0,-9.2,-8.4),q:Ac,pose:"cup"},k:{knob:1}},heavy:{r:Gn(0,-8.6,7.4,.34),l:{at:Wt(0,-2.6,-29),q:ci,pose:"cup"},m:{at:Wt(0,-12.6,-11.4),q:Yi,pose:"mag"},k:{knob:1}},flint:{r:Gn(0,-6.4,9.4,.62)},revolver:{r:Gn(0,-6.2,8.4,.5)},bow:{r:Gn(0,-7.2,6.4,.34),l:{at:Wt(0,-2.6,-17),q:ci,pose:"cup"}},ppsh:{r:Gn(0,-5.6,9.4,.42),l:{at:Wt(0,-1.6,-20.5),q:ci,pose:"cup"},m:{at:Wt(0,-14.2,-7.6),q:Ac,pose:"cup"},k:{knob:1}},pkm:{r:Gn(0,-7.6,5.6,.34),l:{at:Wt(0,-2.2,-26),q:ci,pose:"cup"},m:{at:Wt(.8,-13.4,-11.4),q:Ac,pose:"cup"},k:{knob:1}},ak:{r:Gn(0,-7.6,6.4,.36),l:{at:Wt(0,-1.6,-23.5),q:ci,pose:"cup"},lgl:{at:Wt(0,-6.2,-25),q:ci,pose:"cup"},m:{at:Wt(0,-13.6,-11.4),q:Yi,pose:"mag"},k:{knob:1}},flame:{r:Gn(0,-7.2,5.4,.3),l:{at:Wt(0,-7,-30.4),q:Yi,pose:"mag"},m:{at:Wt(0,-12.4,-17),q:Ac,pose:"cup"},k:{knob:1}},paint:{r:Gn(0,-8,6.4,.34),l:{at:Wt(0,-7.4,-11.6),q:Yi,pose:"mag"},m:{at:Wt(5.95,8.5,-7.4),q:ps,pose:"cup"},k:{knob:1}},rocket:{r:Gn(0,-9.4,4.6,.2),l:{at:Wt(0,-4.4,-12),q:ci,pose:"cup"}},knife:{r:{at:Wt(0,-.2,6.6),q:hi([-.86,.3,-.42],[.18,.9,-.3]),pose:"fist"}}},Bv=hi([-.05,.4,-.9],[-1,0,.1]),zv={1:Wt(19,-30,6),[-1]:Wt(-21,-46,-12)},kv={at:Wt(-17,-33,-18),q:hi([.45,.4,-.8],[.7,.6,.1]),pose:"open"},Ec=class{constructor(t,e){this.v=t,this.scene=e,this.props={},this.on=!1,O0().then(()=>{this.R=new Ko(1,"trig"),this.L=new Ko(-1,"cup");for(let n of[this.R,this.L])n.matrixAutoUpdate=!1,n.visible=!1,e.add(n)}).catch(n=>console.warn("\u0440\u0443\u043A\u0438: "+n))}prop(t,e){let n=this.props[t];return n||(n=this.props[t]=e(),n.visible=!1,this.scene.add(n)),n}spot(t,e,n){let i=t.q.clone(),r=t.at.clone();if(e){r.applyMatrix4(e);let a=new De;e.decompose(Wt(),a,Wt()),i.premultiply(a)}let o=Uv[t.pose].clone();return o.x*=n,{p:r.sub(o.applyQuaternion(i)),q:i,pose:t.pose}}put(t,e){t.as(e.pose),t.matrix.compose(e.p,e.q,Nv),t.matrixWorldNeedsUpdate=!0,t.visible=!0;let n=zv[t.side].clone().add(t.side>0?Wt(-9,-16,-16).multiplyScalar(this.drop||0):Wt()).sub(e.p).applyQuaternion(e.q.clone().invert());n.x*=t.side,n.normalize();let i=Wt(0,0,1),r=i.angleTo(n);r>.62&&n.lerpVectors(i,n,.62/r).normalize(),t.arm.quaternion.setFromUnitVectors(i,n)}mixed(t,e,n){return n<=0?t:n>=1?e:{p:t.p.clone().lerp(e.p,n),q:t.q.clone().slerp(e.q,n),pose:n<.5?t.pose:e.pose}}knob(t,e){let n=this.knobs=this.knobs||{};if(n[t])return n[t];let i=Wt(),r=Wt(),o=0,a=-1e9;e.updateMatrixWorld(!0);let l=e.matrixWorld.clone().invert(),c=h=>e.traverse(m=>{let f=m.geometry&&m.geometry.attributes.position;if(f)for(let u=0;u<f.count;u++)h(r.fromBufferAttribute(f,u).applyMatrix4(m.matrixWorld).applyMatrix4(l))});return c(h=>{a=Math.max(a,h.x)}),c(h=>{h.x>a-1&&(i.add(h),o++)}),n[t]=i.divideScalar(o||1)}walk(t,e){for(let n=0;n<t.length;n++){let[i,r,o]=t[n];if(e<i){if(!n)return o();let a=t[n-1],l=li((e-a[1])/(i-a[1])),c=this.mixed(a[2](),o(),l);return c.seg=l<.5?n-1:n,c}if(e<=r){let a=o();return a.seg=n,a}}return t[t.length-1][2]()}frame(t,e,n,i,r,o,a){if(this.nk=i.nade==="pnade"?"pnade":"",!this.R)return;let l=Ov[t],c=i.scoped;for(let C in this.props)this.props[C].visible=!1;if(!l||c){this.R.visible=this.L.visible=!1,this.now=null;return}let h=window.ARSENAL||{},m=-1,f=e.matrixWorld,u=()=>this.spot(kv,null,m),d=n.mag;d.updateMatrixWorld(!0);let p=t==="pistol"||t==="revolver"||t==="flint"?li(this.v.aim):0,g=l.r.pose==="trig"?this.mixed({p:l.r.at,q:l.r.q,pose:"trig"},{p:l.r.at,q:Bv,pose:"trig"},p):null,x=this.spot(g?{at:l.r.at,q:g.q,pose:"trig"}:l.r,f,1);this.drop=p;let _=x;if(l.k&&l.k.knob){let C=r>=0?(r-.72)*5e3:o-330,D=n.bolt?li((C+230)/200)*(1-li((C-800)/190)):r>=0?li((r-.755)/.05)*(1-li((r-.925)/.05)):0;D>0&&(_=this.mixed(x,this.spot({at:this.knob(t,n.slide),q:Fv,pose:"pinch"},n.slide.matrixWorld,1),D))}this.put(this.R,_);let M=(t==="rifle"||t==="ak")&&i.arms&&i.arms.gl,b=t==="ak"?[-.8,-5]:[0,0],w=()=>l.l?this.spot(M?l.lgl:l.l,f,m):u(),y=(C,D=f)=>()=>this.spot(C,D,m),v=C=>(C.visible=!0,C),T,R=i.now-(i.nadeAt===void 0?-1e9:i.nadeAt),S=(i.now-(i.glAt===void 0?-1e9:i.glAt))/1e3;if(R>=0&&R<660)T=this.toss(R,u);else if(M&&S>=0&&S<1.45&&r<0){let C=this.prop("shell",()=>this.v.shell()),D=S<.62?0:1-li((S-.62)/.36),L=Wt(0,-4.6+b[0]-D*5,-34+b[1]-D*13+(S>.98?8:0));T=this.walk([[0,.14,w],[.4,.5,u],[.7,1.02,y({at:Wt(0,0,1.2),q:Yi,pose:"pinch"},new Gt().multiplyMatrices(f,new Gt().setPosition(L)))],[1.34,1.45,w]],S),S>.5&&S<1&&(v(C),C.position.copy(L).applyMatrix4(f),C.quaternion.setFromRotationMatrix(f),T.seg===1&&C.position.add(T.p).sub(y({at:Wt(0,0,1.2),q:Yi,pose:"pinch"},new Gt().multiplyMatrices(f,new Gt().setPosition(L)))().p))}else if(r<0)T=w();else if(n.bow){let C=li((r-.25)/.45),D=-21+18.4*C;T=this.walk([[0,.05,w],[.2,.7,y({at:Wt(-.6,.6,D),q:ps,pose:"cup"})],[.745,.75,y({at:Wt(-9,-13,2),q:ps,pose:"pinch"})],[.79,.965,y({at:Wt(0,.9,-11),q:ps,pose:"pinch"},d.matrixWorld)],[1,1,w]],r)}else if(n.rocket)T=this.walk([[0,.06,w],[.3,.4,u],[.44,.66,y({at:Wt(0,-.4,-36),q:ci,pose:"cup"},d.matrixWorld)],[.76,.86,y({at:Wt(-3,1,2),q:ps,pose:"pinch"})],[1,1,w]],r);else if(n.revolver){let C=(r-.14)/.112,D=Math.floor(C),L=C-D,U=C>=0&&C<6?Math.sin(Math.min(1,L*1.15)*Math.PI):0,z=this.prop("round",()=>this.v.brass44()),k={at:Wt(-1.4-6*(1-U),-.9-9*(1-U),8.4+3*(1-U)),q:hi([.5,.35,-.8],[.8,.1,.5]),pose:"pinch"};T=this.walk([[0,.02,u],[.13,.83,y(k)],[1,1,u]],r),C>0&&C<6&&L<.5&&(v(z).position.copy(k.at).add(Wt(.4,.3,-1)).applyMatrix4(f),z.quaternion.setFromRotationMatrix(f))}else if(n.flint){let C=this.prop("horn",()=>this.v.horn()),D=li((r-.05)/.03)*(1-li((r-.27)/.03)),L={at:Wt(-1.6,5.4+1.4*Math.sin(i.now/160),-23.5),q:ps,pose:"cup"};T=this.walk([[0,.02,u],[.08,.27,y(L)],[.315,.86,y({at:Wt(0,0,-20.5),q:Yi,pose:"pinch"},d.matrixWorld)],[.91,.955,y({at:Wt(1.6,3.4,3.2),q:ps,pose:"pinch"})],[1,1,u]],r),D>.01&&(v(C).position.copy(L.at).applyMatrix4(f),C.quaternion.setFromRotationMatrix(f),C.rotateX(-.9),C.scale.setScalar(D))}else{let C={at:l.m.at,q:l.m.q,pose:l.m.pose},D=n.slide.position.z,L=[[0,.03,w],[.12,.735,y(C,d.matrixWorld)]];l.k.left&&L.push([.79,.9,y({at:l.k.left.clone().add(Wt(0,0,D)),q:ps,pose:"cup"})]),L.push([1,1,w]),T=this.walk(L,r)}this.put(this.L,T),this.now=T}toss(t,e){let n=this.prop("nade"+(this.nk||""),()=>this.v.nadeModel(this.nk)),i=[[0,-17,-28,-26,.5],[110,-13,-8.5,-27,1.35],[180,-10.5,-3.4,-31,1.2],[262,-4.2,1.4,-42,.45],[360,-2.6,-5,-46,0],[660,-12,-38,-36,.1]],r=0;for(;r<i.length-2&&t>i[r+1][0];)r++;let o=i[r],a=i[r+1],l=(t-o[0])/(a[0]-o[0]),c=r===0?li(l):r===2?l:r===4?l*l:l,h=d=>o[d]+(a[d]-o[d])*c,m=h(4),f=hi([.2,Math.sin(m),-Math.cos(m)],[.3,-Math.cos(m),-Math.sin(m)]),u=this.spot({at:Wt(h(1),h(2),h(3)),q:f,pose:t<255?"ball":"open"},null,-1);return t<255&&(n.visible=!0,n.position.set(h(1),h(2),h(3)),n.quaternion.copy(f),n.rotateX(.5),n.scale.setScalar(1)),u}};var Ei={k:1.6},Fs=(s,t,e)=>new P(s,t,e),yn=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},ms=(s,t)=>Math.exp(-(s/t)*(s/t)),Ai=(s,t,e)=>{let n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function G0(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=Math.floor(e),o=m=>m*m*(3-2*m),a=o(s-n),l=o(t-i),c=o(e-r),h=(m,f,u)=>m+(f-m)*u;return h(h(h(Ai(n,i,r),Ai(n+1,i,r),a),h(Ai(n,i+1,r),Ai(n+1,i+1,r),a),l),h(h(Ai(n,i,r+1),Ai(n+1,i,r+1),a),h(Ai(n,i+1,r+1),Ai(n+1,i+1,r+1),a),l),c)}var Jn=(s,t,e,n=4)=>{let i=0,r=.5,o=0;for(let a=0;a<n;a++)i+=r*G0(s,t,e),o+=r,s=s*2.03+3.1,t=t*2.03+1.7,e=e*2.03+5.3,r*=.5;return i/o};function Be(s,t,e,n,i=[.62,.55,.38],r=[.8,.76,.6],o=[0,0,0],a=7,l=0){let c=[],h=[],m=[],u=Fs(...t).normalize(),d=Fs(...o),p=Fs(0,0,1).cross(u);p.lengthSq()<.001&&p.set(1,0,0),p.normalize();let g=u.clone().cross(p);for(let _=0;_<=6;_++){let M=_/6,b=Fs(...s).addScaledVector(u,e*M).addScaledVector(d,e*M*M),w=_===6?4e-4:n*(1-M)**.8*(1+(l&&_%2?l:0));for(let y=0;y<a;y++){let v=y/a*6.2832;c.push(b.x+(p.x*Math.cos(v)+g.x*Math.sin(v))*w,b.y+(p.y*Math.cos(v)+g.y*Math.sin(v))*w,b.z+(p.z*Math.cos(v)+g.z*Math.sin(v))*w);let T=yn(0,.55,M)*(.85+.3*Ai(_,y,1));h.push(...i.map((R,S)=>R+(r[S]-R)*T))}if(_)for(let y=0;y<a;y++){let v=(y+1)%a,T=_*a;m.push(T-a+y,T-a+v,T+v,T-a+y,T+v,T+y)}}let x=new ne;return x.setAttribute("position",new Ft(c,3)),x.setAttribute("color",new Ft(h,3)),x.setIndex(m),x.computeVertexNormals(),x}var Os=(s,t,e,n,i,r,o,a,l,c=.15)=>Array.from({length:s},(h,m)=>{let f=(m/(s-1)-.5)*2*t,u=Ai(m,s,l+2),d=o*(.6+.75*u)*(Math.abs(Math.abs(f)-t*.45)<t*.14?1.7:1);return Be([Math.sin(f)*i,e+Math.cos(f)*r,n],[Math.sin(f)*c+(u-.5)*.3,Math.cos(f)*c,l],d,a*(.85+.4*u),[.42,.24,.13],[.78,.71,.5],[0,-.12,0],6)}),Gv=s=>hs(s.map(t=>{let e=t.index?t.toNonIndexed():t;for(let n of Object.keys(e.attributes))["position","normal","color"].includes(n)||e.deleteAttribute(n);return e}));function V0(s,t){let e=new Gi(1,Math.round(s)),n=e.attributes.position,i=n.count,r=new Map,o=[],a=[],l=[];for(let h=0;h<i;h++){let m=n.getX(h),f=n.getY(h),u=n.getZ(h),d=Math.round(m*1e4)+"|"+Math.round(f*1e4)+"|"+Math.round(u*1e4),p=r.get(d);if(p===void 0){p=o.length/3,r.set(d,p);let g=t(m,f,u);o.push(g[0],g[1],g[2]),a.push(g[3],g[4],g[5])}l.push(p)}let c=new ne;return c.setAttribute("position",new Ft(o,3)),c.setAttribute("color",new Ft(a,3)),c.setIndex(l),c.computeVertexNormals(),c}function H0(s=1,t=0){return V0(Math.max(9,11*Ei.k),(e,n,i)=>{let r=Math.abs(e),o=yn(.05,.4,n),a=o*yn(.3,.15,Math.hypot((r-.4)*1.05,(i-0)*1.18+(r-.4)*.22)),l=o*yn(.02,-.03,Math.max(r-.035-Math.max(0,-i-.13)*.36,-i-.45,i+.13)),c=o*ms(i-.27+r*.08,.1)*yn(.75,.5,r),h=o*ms(r-.66,.16)*ms(i+.27,.13),m=ms(r-.9,.2)*ms(n-.35,.25)*ms(i-.12,.26),f=o*ms(i+.56,.16)*yn(.5,.25,r),u=yn(-.45,-.8,i)*yn(.6,.1,n),d=yn(-.1,-.8,n)*ms(i-.1,.5),p=Math.abs(Jn(e*2.6+4,n*2.6,i*2.6,4)-.5),g=yn(.022,.004,p)*yn(-.15,.25,i)*(1-a),x=Jn(e*7,n*7,i*7,3),_=1+.085*c+.13*h-.1*m+.12*f-.24*u+.07*d-.4*a-.22*l-.03*g+(x-.5)*.035,M=1-.24*o*yn(-.25,-.75,i),b=(.4+.28*x)*(1-.55*yn(.55,.35,Jn(e*3+9,n*3,i*3,3)))*(1-.35*m)*(1-.5*u),w=Math.max(a,l),y=[b,b*.84,b*.58].map(T=>T*(1-.975*yn(.15,.8,w)));y=y.map((T,R)=>T*(1-g)+g*(t?[2.6,.62,.05][R]:.02));let v=yn(.02,.2,w)*yn(.5,.25,w);return t&&(y=y.map((T,R)=>T+v*[.5,.1,0][R])),[e*.1*_*M*s,n*.13*_*s,(i*.122*_+.02)*s,...y]})}function z0(s,t,e=7){let n=new is(s.map(h=>Fs(...h))),i=s.length*4,r=[],o=[],a=[],l=null;for(let h=0;h<=i;h++){let m=h/i,f=n.getPoint(m),u=n.getTangent(m),d=m*(s.length-1),p=Math.min(s.length-2,d|0),g=s[p][3]+(s[p+1][3]-s[p][3])*(d-p),x=(l||Fs(.3,.5,.8)).clone().addScaledVector(u,-u.dot(l||Fs(.3,.5,.8))).normalize(),_=u.clone().cross(x);l=x;for(let M=0;M<e;M++){let b=M/e*6.2832;r.push(f.x+(x.x*Math.cos(b)+_.x*Math.sin(b))*g,f.y+(x.y*Math.cos(b)+_.y*Math.sin(b))*g,f.z+(x.z*Math.cos(b)+_.z*Math.sin(b))*g);let w=.75+.5*G0(f.x*60+M,f.y*60,f.z*60);o.push(...t.map(y=>y*w))}if(h)for(let M=0;M<e;M++){let b=(M+1)%e,w=h*e;a.push(w-e+M,w-e+b,w+b,w-e+M,w+b,w+M)}}let c=new ne;return c.setAttribute("position",new Ft(r,3)),c.setAttribute("color",new Ft(o,3)),c.setIndex(a),c.computeVertexNormals(),c}var k0=[.55,.47,.32],$o=[.05,.035,.028],Qo=[.34,.27,.2],Vv=[.17,.012,.012],Au={};function Hv(s,t){let e=s+t;if(Au[e])return Au[e];let n={},i=(r,...o)=>{(n[r]=n[r]||[]).push(...o)};if(s==="zombie"){let r=t%2?1:-1;i(2,V0(8,(o,a,l)=>{let c=Jn(o*5,a*5,l*5,3);return[r*.078+o*.08,.066+a*.05*(.85+c*.3)*Math.sqrt(Math.max(.1,1-o*o*.3)),.045+l*.125,...Vv.map(h=>h*(.35+1.5*c))]}));for(let o=0;o<6;o++){let a=.135-o*.041,l=1-.05*o;i(2,z0([[r*.008,.118,a+.012,.0075],[r*.06,.126*l,a,.007],[r*.118,.106*l,a-.016,.0065],[r*.16,.04,a-.03,.005]],k0))}i(2,z0([[0,.1,.165,.01],[0,.117,.05,.01],[0,.118,-.075,.007]],k0))}else if(s==="monster"){for(let r of[-1,1])i(4,Be([r*.058,.01,.128],[r*.85,-.3,.7],.23,.027,$o,Qo,[-r*.25,.45,.45],9,.13),Be([r*.088,-.02,.11],[r,-.35,.15],.1,.016,$o,Qo,[0,.2,.4],7,.1));for(let r=0;r<4;r++)i(2,Be([0,-.118+r*.004,.17-r*.07],[0,-1,.55-r*.12],.14-r*.012,.02,$o,Qo,[0,0,.35],7,.1));for(let r=0;r<2;r++)i(1,Be([0,-.105,.08-r*.07],[0,-1,.15],.085-r*.015,.016,$o,Qo,[0,0,.3],7));for(let[r,o]of[[6,1],[9,-1]])for(let a=0;a<3;a++)i(r,Be([0,-.02+a*.03,.045],[0,-.5+a*.5,1],.09-Math.abs(a-1)*.025,.014,$o,Qo,[0,0,.2],6))}for(let r in n)n[r]=Gv(n[r]);return Au[e]=n}function W0(s,t,e=0){let n=Hv(t,e%2),i=new ye({vertexColors:!0,roughness:.55,metalness:0});s.dread=[];for(let r in n){let o=new lt(n[r],i);o.frustumCulled=!1,s.b[r].add(o),s.dread.push(o)}return i}var Ci=Math.random,ui=(...s)=>new P(...s),ta=(s,t,e)=>Math.sin(s*21+t*7)*Math.sin(t*23-e*9)*Math.sin(e*19+s*5);function ln(s,t,e,n,i,r,o=.05,a=4){let l=Ei.k,c=new Gi(1,Math.round(a*l));c.deleteAttribute("uv"),c.deleteAttribute("normal");let h=f0(c,1e-4),m=h.attributes.position,f=new Float32Array(m.count*3);for(let u=0;u<m.count;u++){let d=m.getX(u),p=m.getY(u),g=m.getZ(u),x=l>1.2?Jn(d*6+s*90,p*6,g*6,l>2?4:3):.5,_=l>1.2?1-Math.abs(Jn(d*3.1+7,p*4.3,g*3.1+e*50,3)*2-1):.7,M=1+o*ta(d,p,g)+o*.6*ta(d*2.3,p*2.3,g*2.3)+(x-.5)*o*1.7-(_>.86?(_-.86)*o*4:0),b=r(d,p,g).map(w=>w*(l>1.2?(.55+x*.9)*(_>.86?1-(_-.86)*4:1):1));m.setXYZ(u,d*s*M,p*t*M+n,g*e*M+i),f.set(b,u*3)}return h.setAttribute("color",new se(f,3)),h.computeVertexNormals(),h}var q0=(s,t,e)=>{let n=.018+.02*Math.abs(ta(s*1.7,t,e));return[n*1.5,n,n*.75]},Wv=(s,t,e)=>{let n=Math.max(0,Math.sin(t*9+Math.abs(s)*5))*Math.max(0,e),i=e<-.2&&Math.abs(s)<.2+.24*Math.abs(t)&&Math.abs(t)<.62?1:0,r=.02+.02*Math.abs(ta(s,t*2,e));return[r*1.6+n*.12+i*.42,r+n*.05+i*.012,r*.7+n*.015]},Cn=(s,t=9,e=[.03,.02,.014])=>{let n=[],i=[],r=[];s.forEach(([a,l,c,h],m)=>{let f=s[Math.max(0,m-1)],u=s[Math.min(s.length-1,m+1)],d=ui(u[0]-f[0],u[1]-f[1],u[2]-f[2]).normalize(),p=ui(1,0,0).cross(d).normalize(),g=d.clone().cross(p);for(let x=0;x<t;x++){let _=x/t*6.2832,M=1+.12*ta(m*.7,x*.9,a*9);n.push(a+(p.x*Math.cos(_)+g.x*Math.sin(_))*h*M,l+(p.y*Math.cos(_)+g.y*Math.sin(_))*h*M,c+(p.z*Math.cos(_)+g.z*Math.sin(_))*h*M),i.push(...e)}if(m)for(let x=0;x<t;x++){let _=(x+1)%t,M=m*t;r.push(M-t+x,M-t+_,M+_,M-t+x,M+_,M+x)}});let o=new ne;return o.setAttribute("position",new Ft(n,3)),o.setAttribute("color",new Ft(i,3)),o.setIndex(r),o.computeVertexNormals(),o},jo=()=>new Fn({vertexColors:!0,roughness:.62,metalness:0,clearcoat:.12,clearcoatRoughness:.35,envMapIntensity:.55});function ea(s,t,e,n){let i=s.attributes.position,r=s.attributes.normal,o=[];for(let l=0;l<t;l++){let c=Ci()*i.count|0,h=e*(.5+Ci()),m=[i.getX(c),i.getY(c),i.getZ(c)];o.push(...m,m[0]+(r.getX(c)+(Ci()-.5)*.7)*h,m[1]+(r.getY(c)-.4*Ci())*h,m[2]+(r.getZ(c)+(Ci()-.5)*.7)*h)}let a=new ne;return a.setAttribute("position",new Ft(o,3)),new ns(a,new Oi({color:n,transparent:!0,opacity:.75}))}var na=class{constructor(t=1,e=0){this.k=t;let n=this.root=new Pt,i=this.body=new Pt,r=ln(.2,.27,.185,-.33,.05,Wv,.05,e?3:5),o=ln(.135,.165,.085,.03,0,q0,.07,e?3:4),a=ln(.05,.08,.05,-.12,.02,q0,.03,2),l=[-1,1].map(p=>Cn([[.035*p,.13,0,.02],[.035*p,.15,0,.034],[.04*p,.2,-.025,.04],[.04*p,.215,-.07,.03],[.036*p,.2,-.1,.014],[.036*p,.198,-.105,5e-4]],10)),c=[-1,1].map(p=>Cn([[.038*p,.205,-.09,.012],[.034*p,.215,-.125,.009],[.024*p,.2,-.16,.005],[.014*p,.175,-.18,.001]],8,[.1,.03,.008])),h=e?[]:[-1,1].flatMap(p=>[Be([.07*p,.1,.07],[.5*p,.35,1],.1,.014,[.03,.02,.015],[.25,.08,.03],[0,-.5,.2],7,.1),Be([.1*p,.02,.06],[.9*p,0,1],.075,.012,[.03,.02,.015],[.25,.08,.03],[0,-.4,.2],7)]),m=[-1,1].map(p=>Cn([[.08*p,.14,0,.018],[.13*p,.23,.05,.016],[.12*p,.31,.01,.014],[.1*p,.35,-.07,.017],[.1*p,.355,-.085,5e-4]],8));this.ab=new lt(r,jo()),i.add(this.ab,new lt(hs([o,a,...l,...c,...m,...h].map(p=>p.index?p.toNonIndexed():p)),jo())),this.ab.add(ea(r,e?260:1300,.045,5913122)),i.add(ea(o,e?90:500,.03,5913122));let f=new Ke({color:16722448,toneMapped:!1});for(let[p,g,x]of[[.028,.045,.017],[.068,.04,.011],[.05,.072,.01],[.085,.062,.008]])for(let _ of[-1,1]){let M=new lt(new Ne(x,10,8),f);M.position.set(p*_,.17-Math.abs(p)*.5,g),i.add(M)}n.add(i);let u=(p,g,x,_)=>{let M=Cn([[0,0,-.02,5e-4],[0,0,0,p*.8],[0,0,.04,p],[0,0,.35,g],[0,0,.93,x],[0,0,1,x*.8],[0,0,1.02,5e-4]].map(([y,v,T,R])=>[y,v,T,R]),9),b=M.attributes.color,w=M.attributes.position;for(let y=0;y<b.count;y++){let v=w.getZ(y)>.75||w.getZ(y)<.12?_:1;b.setXYZ(y,.034*v,.02*v,.013*v)}return M};this.legs=[u(.03,.036,.023,2.6),u(.024,.024,.016,2.8),u(.016,.012,.004,1.5)].map(p=>{let g=new Nn(p,jo(),8);return g.frustumCulled=!1,n.add(g),g}),this.down=[];for(let p=0;p<(e?0:700);p++)this.down.push([Ci()*8|0,Ci()*3|0,Ci(),Ci()*6.283,.018+Ci()*.03]);let d=new ne;d.setAttribute("position",new se(new Float32Array(e?6:4200),3)),this.lh=new ns(d,new Oi({color:6964519,transparent:!0,opacity:.7})),this.lh.frustumCulled=!1,n.add(this.lh),n.visible=!1,n.traverse(p=>{p.frustumCulled=!1})}set(t,e){let{r:n,f:i,u:r,c:o,legs:a}=t;this.root.visible=!0,this.body.position.set(...o),this.body.quaternion.setFromRotationMatrix(new Gt().makeBasis(ui(...n),ui(...i),ui(...r))),this.body.scale.setScalar(this.k),this.ab.scale.setScalar(1+.03*Math.sin(t.t*3));let l=new Gt,c=new De,h=ui(0,0,1),m=[];a.forEach((p,g)=>{m[g]=[];for(let x=0;x<3;x++){let _=ui(...p[x]),M=ui(...p[x+1]).sub(_),b=M.length();M.divideScalar(b||1),c.setFromUnitVectors(h,M),this.legs[x].setMatrixAt(g,l.compose(_,c,ui(this.k,this.k,b))),m[g][x]=[_,M,b]}});for(let p of this.legs)p.instanceMatrix.needsUpdate=!0,p.material.emissive.setRGB(.25*e,0,0);this.ab.material.emissive.setRGB(.25*e,0,0);let f=this.lh.geometry.attributes.position,u=ui(),d=ui();this.down.forEach(([p,g,x,_,M],b)=>{let[w,y,v]=m[p][g];d.set(Math.cos(_),Math.sin(_),.4).normalize(),d.addScaledVector(y,-d.dot(y)).normalize(),u.copy(w).addScaledVector(y,v*x),f.setXYZ(b*2,u.x,u.y,u.z),u.addScaledVector(d,M+.02).addScaledVector(y,M*.5),f.setXYZ(b*2+1,u.x,u.y,u.z)}),f.needsUpdate=!0}};var X0=()=>window.FOES,Y0={};function qv(s){let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i=(p,g)=>{let x=new p(s,n,g);return n+=Math.ceil(x.byteLength/4)*4,x},r=i(Uint16Array,e.nv*3),o=i(Int8Array,e.nv*3),a=i(Uint8Array,e.nv*4),l=i(Uint8Array,e.nv*4),c=i(Uint8Array,e.nv*4),h=i(Uint16Array,e.ni),m=new Float32Array(e.nv*3),f=new Float32Array(e.nv*3),u=new Float32Array(e.nv*2);for(let p=0;p<e.nv;p++){for(let g=0;g<3;g++)m[p*3+g]=r[p*3+g]/65535*e.sz+e.lo[g],f[p*3+g]=(a[p*4+g]/255)**3.5;u[p*2]=a[p*4+3]/255}let d=new ne;return d.setAttribute("position",new se(m,3)),d.setAttribute("normal",new se(o,3,!0)),d.setAttribute("color",new se(f,3)),d.setAttribute("uv",new se(u,2)),d.setAttribute("skinIndex",new se(l,4)),d.setAttribute("skinWeight",new se(c,4,!0)),d.setIndex(new se(h,1)),d.addGroup(0,e.main,0),d.addGroup(e.main,e.ni-e.main,1),d.boundingSphere=new Dn(new P(0,0,1),3),d}var Z0=s=>Y0[s]=Y0[s]||fetch("foe-"+s+".bin").then(t=>t.arrayBuffer()).then(qv),zr=class{constructor(t,e){this.k=t;let n=X0().KIND[t],i=n.off.map((h,m)=>{let f=new _r;return f.position.set(...h),f});X0().P.forEach((h,m)=>{h>=0&&i[h].add(i[m])});let r=this.mat=new ye({vertexColors:!0,metalness:0,roughness:1}),o=this.tone={value:new Jt(1,1,1)},a=this.hurt={value:0};r.userData.lite?(r.onBeforeCompile=h=>{h.uniforms.tone=o,h.uniforms.hurt=a,h.fragmentShader=`uniform vec3 tone; uniform float hurt;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb * tone, vec3(0.35, 0.02, 0.015), hurt);`)},r.customProgramCacheKey=()=>"foe0"):r.onBeforeCompile=h=>{h.uniforms.tone=o,h.uniforms.hurt=a,h.vertexShader=`varying vec3 vRest; varying float vRough;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRough = uv.x;`),h.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;
float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0);")};let l=new Ke({vertexColors:!0,toneMapped:!1}),c=this.o=new po(e,[r,l]);c.frustumCulled=!1,c.add(i[0]),c.updateMatrixWorld(!0),c.bind(new mo(i)),this.b=i,this.root=new Pt,this.root.add(c),this.root.visible=!1}arm(t,e){this.gun!==t&&(this.gun&&this.root.remove(this.gun),this.gun=t,this.grip=e,t&&(t.scale.setScalar(.0105),t.rotation.set(Math.PI/2,0,0),this.root.add(t)))}set(t,e,n,i,r){if(t.q.forEach((o,a)=>this.b[a].quaternion.set(...o)),this.b[0].position.set(...t.root),this.root.position.set(e,n,i),this.root.rotation.set(0,0,r),this.gun){let o=t.pos[11],a=.0105,[l,c,h]=this.grip;this.gun.position.set(o[0]-l*a,o[1]+.03+h*a,o[2]-c*a),this.gun.rotation.x=Math.PI/2+(this.tilt||0)}}},J0={pistol:[0,-6,6],rifle:[0,-7.5,5.8],sniper:[0,-8,6],heavy:[0,-9,7],flint:[0,-6,9],revolver:[0,-6,7],bow:[0,-7,6],rocket:[0,-9,4],ppsh:[0,-6,7],pkm:[0,-7.5,5],ak:[0,-7.5,5.8]};function K0(){let s=new yi([[-.32,0],[.32,0],[.3,.1],[.17,.32],[.12,.86],[-.12,.86],[-.17,.32],[-.3,.1]].map(a=>new at(...a))),t=new ki(s,{depth:1.24,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});t.rotateX(Math.PI/2),t.rotateZ(Math.PI/2),t.translate(-.62,0,0),t.computeBoundingBox();let e=t.boundingBox;t.translate(-(e.min.x+e.max.x)/2,-(e.min.y+e.max.y)/2,-e.min.z);let n=256,i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d");r.fillStyle="#8f8b82",r.fillRect(0,0,n,n);for(let a=0;a<5200;a++){let l=90+Math.random()*90;r.fillStyle=`rgba(${l},${l*.98},${l*.92},.35)`,r.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*2,1+Math.random()*2)}for(let a=0;a<26;a++){r.fillStyle=`rgba(40,36,30,${.05+Math.random()*.1})`;let l=6+Math.random()*40;r.fillRect(Math.random()*n,Math.random()*n,l*.3,l*2)}let o=new In(i);return o.wrapS=o.wrapT=ii,o.colorSpace=Fe,new lt(t,new ye({map:o,bumpMap:o,bumpScale:1.5,roughness:.95}))}var Kn=s=>new P(...s),Q0=new P(0,0,1),Zi=(s,t,e)=>Math.sin(s*17+t*5)*Math.sin(t*19-e*7)*Math.sin(e*13+s*3),je=s=>hs(s.map(t=>{let e=t.index?t.toNonIndexed():t;return e.deleteAttribute("uv"),e})),Xv=(s,t,e,n)=>Cn([[0,0,-s*.6,5e-4],[0,0,0,s*.92],[0,0,.3,t],[0,0,.8,e],[0,0,1,e*.95],[0,0,1+e*.4,5e-4]],9,n),di=(s,t,e,n,i=0,r=0,o=0,a=1)=>(s.scale(a,a,a),s.rotateX(i),s.rotateY(r),s.rotateZ(o),s.translate(t,e,n),s),Ge=(s,t)=>{let e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++)n.set(typeof t=="function"?t(e.getX(i),e.getY(i),e.getZ(i)):t,i*3);return s.setAttribute("color",new se(n,3)),s},Eu=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},kr=new Gt,$0=new De,gs=class{constructor(t){this.root=new Pt,this.body=new Pt,this.root.add(this.body),this.s=t,this.mats=[],this.limbs=[]}mat(t={}){let e=Object.assign(jo(),t);return this.mats.push(e),e}bone(t,e,n,i,r,o){let a=new Nn(Xv(e,n,i,r),this.mat(o),t);return this.root.add(a),this.limbs.push(a),a}put(t,e,n,i,r=this.s){let o=Kn(n),a=Kn(i).sub(o),l=a.length()||.001;a.divideScalar(l),$0.setFromUnitVectors(Q0,a),t.setMatrixAt(e,kr.compose(o,$0,new P(r,r,l))),t.instanceMatrix.needsUpdate=!0}end(){this.root.visible=!1,this.root.traverse(t=>{t.frustumCulled=!1})}basis(t){this.root.visible=!0,this.s=t.s,this.body.position.set(...t.c),this.body.scale.setScalar(t.s),this.body.quaternion.setFromRotationMatrix(kr.makeBasis(Kn(t.r),Kn(t.f),Kn(t.u)))}red(t){for(let e of this.mats)e.emissive&&e.emissive.setRGB(.3*t,0,0)}cut(t){for(let e of this.mats)e.clippingPlanes=t;this.cuts=t}},Ru=(s,t,e)=>{let n=new Pt,i=new lt(new Ne(s,16,12),new Fn({color:t,roughness:.12,clearcoat:1,emissive:t,emissiveIntensity:.35})),r=new lt(new Ne(s*.55,12,8),new Ke({color:328450}));return r.position.y=s*.62,r.scale.set(e?1.35:.8,.8,e?.42:.8),n.add(i,r),n},Cc=class extends gs{constructor(){super(1);let t=(d,p,g)=>Math.max(0,Math.sin(d*14+1)*Math.sin(p*13)*Math.sin(g*11+2)),e=(d,p,g)=>{let x=g>-.15?1:0,_=t(d,p,g),M=.028+.045*Math.abs(Zi(d*1.6,p*1.6,g));return x?[M*1+_*.34,M*1.05+_*.05,M*.5+_*.02]:[.2+M,.17+M*.7,.075]},n=(d,p)=>{let g=d.attributes.position,x=d.attributes.normal;for(let _=0;_<g.count;_++){let M=g.getZ(_)>-.02?t(g.getX(_)*5,g.getY(_)*4,g.getZ(_)*6)*p:0;g.setXYZ(_,g.getX(_)+x.getX(_)*M,g.getY(_)+x.getY(_)*M,g.getZ(_)+x.getZ(_)*M)}return d.computeVertexNormals(),d},i=this.mat({roughness:.5,clearcoat:.35,clearcoatRoughness:.35}),r=n(ln(.205,.25,.155,-.03,-.01,e,.05,5),.022),o=n(ln(.165,.16,.085,.2,.075,e,.04,4),.012);this.trunk=new lt(r,i),this.body.add(this.trunk,new lt(o,i)),this.jaw=new Pt,this.jaw.position.set(0,.1,.03),this.jaw.add(new lt(ln(.158,.155,.05,.1,-.02,(d,p,g)=>g>.3?[.32,.03,.035]:[.2+.03*Zi(d,p,g),.165,.075],.03,4),i));let a=new lt(Cn([[0,.02,.012,.02],[0,.12,.02,.034],[0,.22,.016,.03],[0,.25,.01,5e-4]],10,[.5,.05,.07]),i);this.jaw.add(a),this.body.add(this.jaw);let l=[.035,.03,.018],c=[.42,.33,.2],h=[];for(let d=0;d<7;d++)for(let p of d%2?[-.05,.05]:[-.1,0,.1]){let g=.16-d*.068;h.push(Be([p,g,.135-p*p*3-Math.max(0,-g)**2*1.2-(g>.08?.01:0)],[p*3,-.45,1],.075-Math.abs(p)*.25-Math.abs(d-3)*.006,.014,l,c,[0,-.35,0],6,.1))}this.body.add(new lt(je([...h,...Os(19,1.45,.2,.045,.152,.146,.034,.0062,-1)]),i)),this.jaw.add(new lt(je(Os(17,1.4,.1,-.005,.14,.138,.032,.006,1)),i));let m=new lt(ln(.14,.13,.05,.2,.045,()=>[.16,.012,.015],.02,3),i);this.body.add(m);for(let d of[-1,1]){let p=Ru(.042,11545606,1);{let x=Ru(.02,11545606,1);x.position.set(.128*d,.16,.128),x.rotation.z=-.95*d,this.body.add(x)}p.position.set(.095*d,.215,.15),p.rotation.z=-.55*d,this.body.add(p);let g=new lt(ln(.05,.05,.034,0,0,e,.05,2),i);g.position.set(.09*d,.195,.158),this.body.add(g)}let f=[.04,.047,.017],u=[.06,.064,.024];this.arm=this.bone(4,.044,.04,.026,f,{roughness:.45,clearcoat:.5}),this.leg=this.bone(6,.07,.062,.03,f,{roughness:.45,clearcoat:.5}),this.toe=this.bone(12,.013,.01,.012,u,{roughness:.45,clearcoat:.5}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.75*t.mouth,this.trunk.scale.setScalar(1+.025*Math.sin(t.t*5));let n=t.J;[4,7].forEach((i,r)=>{this.put(this.arm,r*2,n[i],n[i+1]),this.put(this.arm,r*2+1,n[i+1],n[i+2]),this.fan(r*3,n[i+2],t,r?1:-1,.09,0)}),[10,14].forEach((i,r)=>{for(let o=0;o<3;o++)this.put(this.leg,r*3+o,n[i+o],n[i+o+1]);this.fan(6+r*3,n[i+3],t,r?1:-1,.12,t.leap)}),this.red(e)}fan(t,e,n,i,r,o){for(let a=0;a<3;a++){let l=(a-1)*.5+i*.35,c=Math.cos(l)*r*n.s*(1-2*o),h=Math.sin(l)*r*n.s;this.put(this.toe,t+a,e,[e[0]+n.f[0]*c+n.r[0]*h,e[1]+n.f[1]*c+n.r[1]*h,e[2]+n.f[2]*c+n.r[2]*h])}}};function Yv(s,t){let e=new ne,n=5,i=t.length*7*n*n;return e.setAttribute("position",new se(new Float32Array(i*9*2),3)),e.setAttribute("color",new se(new Float32Array(i*9*2),3)),e.setAttribute("normal",new se(new Float32Array(i*9*2),3)),new lt(e,s)}var Rc=class extends gs{constructor(t){super(1),this.kind=t;let e=this.pt=t==="ptero",n=window.BEASTS.WING[t],i=(c,h,m)=>{let f=.028+.03*Math.abs(Zi(c*2,h*2,m*2));return e?m<-.25?[f*5,f*3.6,f*2.2]:[f*2.1+.02,f*1.45,f*.95]:[f*1.7,f*1.1,f*.8]},r=this.mat({roughness:e?.6:.85,clearcoat:e?.2:0}),o=ln(n.body*(e?.42:.62),n.body*1.15,n.body*(e?.44:.6),0,0,i,e?.05:.07,4);if(this.body.add(new lt(o,r)),e||this.body.add(ea(o,900,.015,4861986)),this.head=new Pt,this.root.add(this.head),this.jaw=new Pt,e){let c=(g,x,_,M,b)=>{let w=[];for(let v=0;v<=7;v++){let T=v/7;w.push([0,.04+T*x,(b?.02:-.02)+(b?-.03:.02)*T*T,Math.max(.002,_*(1-T)**.8)])}let y=Cn(w,10,[.32,.17,.05]);return y.scale(.62,1,M),Ge(y,(v,T,R)=>{let S=T/x;return[.34-.2*S,.16-.09*S,.045+.02*Zi(v*9,T*9,R*9)]})},h=ln(.075,.13,.085,0,.01,i,.04,3),m=Cn([[0,.05,.05,.03],[0,-.06,.1,.045],[0,-.2,.19,.036],[0,-.33,.28,.018],[0,-.38,.31,5e-4]],9);m.scale(.35,1,1),Ge(m,(g,x,_)=>[.42+.12*Zi(g,x*3,_),.075,.03]),this.head.add(new lt(je([h,m,c(1,n.beak,.062,.8,1)]),r)),this.jaw.add(new lt(c(1,n.beak*.92,.05,.55,0),r));let f=[],u=[],d=n.beak;for(let g=0;g<15;g++)for(let x of[-1,1]){let _=.1+g/15*.82,M=.062*(1-_)**.8*.55;f.push(Be([M*x,.04+_*d,.005-.02*_*_],[.25*x,.1,-1],.032*(1.1-.5*_),.006,[.4,.22,.12],[.8,.74,.55],[0,-.3,0],5)),g%2&&u.push(Be([M*x,.04+_*d*.92,-.005+.015*_*_],[.25*x,.1,1],.026*(1.1-.5*_),.005,[.4,.22,.12],[.8,.74,.55],[0,-.3,0],5))}this.head.add(new lt(je(f),r)),this.jaw.add(new lt(je(u),r));{let g=[];for(let x=0;x<9;x++)g.push(Be([0,n.body*(.95-x*.24),n.body*.4*Math.sqrt(Math.max(.1,1-(.83-x*.21)**2))],[0,-.8,1],.1-Math.abs(x-3)*.008,.017,[.06,.03,.02],[.5,.2,.09],[0,-.3,0],6,.1));this.body.add(new lt(je(g),r))}let p=new lt(Cn([[0,.05,0,.014],[0,.2,.012,.016],[0,.34,.01,5e-4]],7,[.45,.05,.05]),r);this.jaw.add(p);for(let g of[-1,1]){let x=Ru(.024,16726536,0);x.position.set(.064*g,.05,.045),x.rotation.z=-1.1*g,this.head.add(x)}this.neck=this.bone(1,.1,.07,.066,[.07,.045,.03])}else{let c=ln(.052,.058,.05,0,0,i,.06,3),h=ln(.026,.028,.022,.055,-.012,()=>[.09,.05,.04],.08,2),m=p=>{let g=new yr(.032,.105,9,3,!0);return g.scale(1,1,.4),g.rotateX(Math.PI/2),g.rotateY(.28*p),g.translate(.036*p,-.012,.08),Ge(g,(x,_)=>_>-.012?[.2,.08,.07]:[.045,.03,.022])},f=p=>Be([.013*p,.072,-.02],[.1*p,.15,-1],.044,.0058,[.45,.25,.15],[.85,.8,.62],[0,-.25,0],6),u=this.mat({roughness:.8,clearcoat:0,side:Oe});this.head.add(new lt(je([c,h,m(-1),m(1),f(-1),f(1),...Os(9,1.1,.045,-.02,.024,.032,.014,.0026,-1),...[-1,1].map(p=>Be([.03*p,-.01,.045],[.6*p,-.5,1],.045,.007,[.05,.03,.02],[.3,.12,.06],[0,-.3,.2],6))]),u),ea(c,360,.011,4861986)),this.jaw.add(new lt(je([ln(.022,.034,.01,.045,0,()=>[.3,.04,.04],.03,2),...Os(9,1.1,.045,.003,.02,.031,.016,.0026,1)]),u)),this.jaw.position.z=-.026;let d=new Ke({color:16720912,toneMapped:!1});for(let p of[-1,1]){let g=new lt(new Ne(.0095,9,7),d);g.position.set(.026*p,.045,.014),this.head.add(g)}}this.head.add(this.jaw);let a=e?[.075,.045,.028]:[.05,.028,.022],l=e?1:.42;this.up=this.bone(4,.05*l,.042*l,.03*l,a),this.fin=this.bone(6,.022*l,.016*l,.006*l,a),this.foot=this.bone(2,.03*l,.024*l,.012*l,a),this.mem=Yv(this.mat({roughness:.55,side:Oe,clearcoat:.15,transparent:!1}),window.BEASTS.MEM[t](3)),this.root.add(this.mem),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.s,r=this.pt;this.head.position.set(...n[1]),this.head.scale.setScalar(i);let o=this.body.quaternion.clone();r&&o.multiply(new De().setFromEuler(new qn(-.14,0,-t.look))),this.head.quaternion.copy(o),this.jaw.rotation.x=-.55*t.mouth,r&&this.put(this.neck,0,t.w(0,.2,.05),n[1]),[3,9].forEach((a,l)=>{this.put(this.up,l*2,n[a],n[a+1]),this.put(this.up,l*2+1,n[a+1],n[a+2]);for(let c=0;c<3;c++)this.put(this.fin,l*3+c,n[a+2],n[a+3+c],r&&c?i*.02:i);this.put(this.foot,l,t.w((l?1:-1)*.02,-.1,-.02),n[15+l])}),this.sheet(t),this.red(e)}sheet(t){let e=t.J,n=this.mem.geometry,i=n.attributes.position,r=n.attributes.color,o=n.attributes.normal,a=5,l=a+1,c=this.wm||(this.wm={G:new Float64Array(l*l*3),Z:[0,l,l+1,0,l+1,1]}),h=c.G,m=i.array,f=o.array,u=r.array,d=-(this.pt?.07:.025)*t.s,p=t.u[0]*d,g=t.u[1]*d,x=t.u[2]*d,_=0;for(let M=0;M<10;M++){let b=M<5?3:9,w=M%5,y=w===0||w===2?e[b+1]:e[b+2],v=w===0?e[b]:w===1?e[b+1]:w===2?e[2]:w===3?e[b+5]:e[b+4],T=w===0?e[2]:w===1||w===2?e[b+5]:w===3?e[b+4]:e[b+3],R=y[0],S=y[1],C=y[2],D=v[0]-R,L=v[1]-S,U=v[2]-C,z=T[0]-R,k=T[1]-S,B=T[2]-C,$=L*B-U*k,X=U*z-D*B,tt=D*k-L*z,dt=1/(Math.sqrt($*$+X*X+tt*tt)||1);$*=dt,X*=dt,tt*=dt;for(let mt=0,kt=0;mt<=a;mt++)for(let K=0;K<=a;K++,kt+=3){let Y=mt/a,rt=K/a,vt=4*rt*(1-rt)*Y,ft=1-vt*.13;h[kt]=R+((D+(z-D)*rt)*Y+p*vt)*ft,h[kt+1]=S+((L+(k-L)*rt)*Y+g*vt)*ft,h[kt+2]=C+((U+(B-U)*rt)*Y+x*vt)*ft}for(let mt=0;mt<a;mt++)for(let kt=0;kt<a;kt++)for(let K=0;K<6;K++){let Y=mt*l+kt+c.Z[K],rt=Y*3;if(m[_]=h[rt],m[_+1]=h[rt+1],m[_+2]=h[rt+2],f[_]=$,f[_+1]=X,f[_+2]=tt,!c.ok){let vt=Math.floor(Y/l)/a,ft=Y%l/a,Ot=.75+.35*Math.sin(ft*19+vt*5)*Math.sin(vt*11);this.pt?(u[_]=(.17+.09*vt)*Ot,u[_+1]=(.075+.02*vt)*Ot,u[_+2]=.04*Ot):(u[_]=(.075+.05*vt)*Ot,u[_+1]=.026*Ot,u[_+2]=.024*Ot)}_+=3}}n.setDrawRange(0,_/3),i.needsUpdate=o.needsUpdate=!0,c.ok||(c.ok=!0,r.needsUpdate=!0)}},j0=()=>new Fn({vertexColors:!0,roughness:.46,metalness:.85,clearcoat:.12,side:Oe}),zs=(s,t,e)=>{let n=.1+.07*Math.abs(Zi(s*2.1,t*2.3,e*1.9)),i=Math.max(0,Zi(s*3+1,t*2,e*4))*.3;return[n+i*.75,n+i*.22,n*1.04]};function Bs(s,t,e,n=.02,i=0,r=0){let o=new $e(s*(1-i),s,t,18,5,!0,Math.PI-e/2,e),a=o.attributes.position;o.rotateX(Math.PI/2);for(let m=0;m<a.count;m++){let f=a.getZ(m)/t*2,u=1+r*(1-f*f);a.setX(m,a.getX(m)*u),a.setY(m,a.getY(m)*u)}o.computeVertexNormals();let l=o.clone(),c=l.attributes.position,h=o.attributes.normal;for(let m=0;m<c.count;m++)c.setXYZ(m,c.getX(m)+h.getX(m)*n,c.getY(m)+h.getY(m)*n,c.getZ(m));return[Ge(o,zs),Ge(l,zs)]}var Cu=(s,t=.011)=>s.map(([e,n,i])=>Ge(di(new Ne(t,7,5),e,n,i),[.42,.4,.37])),Ic=class extends zr{constructor(t){super("zombie",t);let e=this.st=j0(),n=(d,p)=>{let g=new lt(je(p),e);return g.frustumCulled=!1,this.b[d].add(g),g},i=d=>d,r=window.FOES.KIND.zombie,o=i(Bs(.215,.36,2.9,.02,.06,.12)).map(d=>(d.scale(1.02,.86,1),d.translate(0,0,.07),d)),a=[];for(let d=-4;d<=4;d++)for(let p of[-.08,.22])a.push([Math.sin(d*.3)*.235,Math.cos(d*.3)*.205,p]);n(2,[...o,...Cu(a),Ge(di(new un(.1,.03,.2),0,.225,.08),zs)]),n(1,i(Bs(.185,.17,2.7,.016,-.05)).map(d=>(d.scale(1,.86,1),d))),n(0,[...i(Bs(.2,.16,2.5,.016,.1)).map(d=>(d.scale(1,.85,1),d.translate(0,0,-.02),d))]);let l=(d,p,g)=>i(Bs(.145,p,g,.014,.04,.05)).map(x=>(x.translate(0,.005,d),x)),c=new Ne(.16,20,8,0,Math.PI*2,0,1.15);c.rotateX(Math.PI/2),c.translate(0,.005,.105),n(4,[...l(.155,.08,3.5),...l(.02,.115,3.4),Ge(c,zs),...Cu([-1,-.6,.6,1].map(d=>[Math.sin(d)*.17,Math.cos(d)*.17,.15])),Ge(di(new un(.018,.02,.12),0,.168,.09),zs)]);let h=(d,p,g)=>{let x=new P(...r.off[p]),_=x.length();x.normalize();let M=new De().setFromUnitVectors(new P(0,0,-1),x);g.forEach(b=>{b.translate(0,0,-_*.5),b.applyQuaternion(M)}),n(d,g)};for(let[d,p]of[[6,7],[9,10]]){let g=new Ne(.15,16,8,0,Math.PI*2,0,1.45);g.rotateX(Math.PI/2),g.scale(1,1,.9);let x=new lt(je([Ge(g,zs),...Cu([0,1,2,3,4,5].map(_=>[Math.cos(_)*.14,Math.sin(_)*.14,.03]))]),e);x.position.set(d===6?-.03:.03,0,-.01),x.rotation.y=d===6?-.7:.7,this.b[d].add(x)}for(let[d,p]of[[7,8],[10,11]])h(d,p,Bs(.078,.2,4.6,.012,-.1));for(let[d,p]of[[12,13],[15,16]])h(d,p,Bs(.118,.27,3.2,.014,-.12));for(let[d,p]of[[13,14],[16,17]])h(d,p,Bs(.092,.28,3.4,.014,-.08));let m=new Pt;this.glow=new Fn({color:9047816,emissive:16722440,emissiveIntensity:1.4,roughness:.15,clearcoat:1});let f=new lt(new vr(.085,.2,6,16).rotateX(Math.PI/2),this.glow);f.position.set(0,-.23,.06);let u=d=>Ge(di(new $e(.093,.093,.035,18).rotateX(Math.PI/2),0,-.23,d),zs);m.add(f,new lt(je([u(-.08),u(.2),u(.06),Cn([[.06,-.22,.2,.014],[.15,-.2,.26,.014],[.16,-.05,.24,.014]],8,[.05,.05,.055]),Cn([[-.06,-.22,.2,.014],[-.15,-.2,.26,.014],[-.16,-.05,.24,.014]],8,[.05,.05,.055])]),e)),m.traverse(d=>{d.frustumCulled=!1}),this.b[2].add(m)}look(t,e){this.glow.emissiveIntensity=(e?2.2:1)+(e?1.4:.35)*Math.sin(t*(e?14:4))}};function tp(){let s=new Pt,t=j0(),e=x=>(_,M,b)=>{let w=.9+.25*Zi(_*3,M*3,b*3);return x.map(y=>y*w)},n=e([.42,.045,.02]),i=e([.025,.026,.03]),r=e([.2,.2,.21]),o=(x,_,M,b,w,y,v)=>Ge(di(new un(x,_,M,2,2,2),b,w,y),v),a=(x,_,M=.016)=>{let b=Kn(x),w=Kn(_).sub(b),y=w.length(),v=new $e(M,M,y,9);return v.rotateX(Math.PI/2),v.translate(0,0,y/2),v.applyQuaternion(new De().setFromUnitVectors(Q0,w.normalize())),v.translate(...x),Ge(v,i)},l=.34,c=.22,h=.56,m=[];for(let x of[-c,c])m.push(a([-l,x,.03],[l,x,.03]),a([-l,x,h],[l,x,h]),a([-l,x,.03],[-l,x,h]),a([l,x,.03],[l,x,h]));for(let x of[-l,l])for(let _ of[.03,h])m.push(a([x,-c,_],[x,c,_]));for(let x of[-l,l])for(let _ of[-c,c])m.push(Ge(di(new Ne(.02,8,6),x,_,h),i),Ge(di(new $e(.03,.036,.035,10).rotateX(Math.PI/2),x,_,.017),i));let f=new vr(.1,.36,5,14);f.rotateZ(Math.PI/2),f.scale(1,1.55,.72),m.push(Ge(di(f,0,0,.485),n),Ge(di(new $e(.034,.034,.03,14).rotateX(Math.PI/2),.05,0,.565),i)),m.push(o(.3,.3,.26,.13,0,.2,r));for(let x=0;x<9;x++)m.push(o(.31,.32,.007,.13,0,.1+x*.026,i));let u=new $e(.135,.135,.26,22);u.rotateZ(Math.PI/2),m.push(Ge(di(u,-.17,0,.21),n));for(let x=0;x<6;x++){let _=new ri(.137,.006,6,22);_.rotateY(Math.PI/2),_.translate(-.28+x*.044,0,.21),m.push(Ge(_,i))}m.push(o(.22,.02,.16,-.16,.225,.36,i));let d=new $e(.045,.045,.26,14);d.rotateZ(Math.PI/2),m.push(Ge(di(d,.12,-.17,.36),r));let p=new lt(je(m),t);s.add(p),s.lamp=new lt(new Ne(.026,12,9),new Ke({color:4259680,toneMapped:!1})),s.lamp.position.set(-.22,.245,.39);let g=new lt(new vi(.038,20).rotateX(-Math.PI/2).rotateY(Math.PI),new Ke({color:15262412}));return g.position.set(-.13,.237,.37),s.add(s.lamp,g),s.body=p,s.mats=[t],s.traverse(x=>{x.frustumCulled=!1}),s}function Iu(s){let t=new Pt,e=document.createElement("canvas");e.width=256,e.height=192;let n=e.getContext("2d"),i=s==="med";n.fillStyle=i?"#e9e6df":"#4a5232",n.fillRect(0,0,256,192);for(let d=0;d<700;d++)n.fillStyle=`rgba(${i?"90,80,70":"15,18,8"},${Math.random()*.16})`,n.fillRect(Math.random()*256,Math.random()*192,1+Math.random()*9,1+Math.random()*2);if(i)n.fillStyle="#c4161c",n.fillRect(108,40,40,112),n.fillRect(72,76,112,40);else{n.fillStyle="#e3c44a",n.font="800 46px sans-serif",n.textAlign="center",n.fillText("\u041F\u0410\u0422\u0420\u041E\u041D\u042B",128,92,220);for(let d=0;d<5;d++){let p=68+d*30;n.fillStyle="#c99a35",n.fillRect(p-6,122,12,34),n.fillStyle="#b06a3a",n.beginPath(),n.moveTo(p-6,122),n.quadraticCurveTo(p,98,p+6,122),n.fill()}}n.strokeStyle="#0005",n.lineWidth=10,n.strokeRect(0,0,256,192);let r=new In(e);r.colorSpace=Fe;let o=new Fn({map:r,roughness:i?.42:.6,metalness:i?0:.35,clearcoat:i?.4:0}),a=new un(.3,i?.13:.17,.215);a.computeBoundingBox();let l=a.attributes.uv,c=a.attributes.normal,h=a.attributes.position;for(let d=0;d<l.count;d++)Math.abs(c.getY(d))>.5?l.setXY(d,h.getX(d)/.3*Math.sign(-c.getY(d))+.5,h.getZ(d)/.215+.5):l.setXY(d,.12,.12+l.getY(d)*.1);let m=new ye({color:3356475,metalness:.8,roughness:.4}),f=new lt(new ri(.05,.009,8,16,Math.PI).rotateX(Math.PI/2),m);f.position.z=.107;let u=[-.09,.09].map(d=>{let p=new lt(new un(.03,i?.14:.18,.04),m);return p.position.set(d,0,.06),p});return t.add(new lt(a,o),f,...u),t.traverse(d=>{d.frustumCulled=!1}),t}var Pc=class extends gs{constructor(){super(1);let t=this.NA=Ei.k>2?30:Ei.k>1.2?24:18,e=this.NL=Ei.k>2?130:Ei.k>1.2?84:48,n=(t+1)*(e+1),i=new ne,r=[],o=new Float32Array(n*3);for(let h=0;h<e;h++)for(let m=0;m<t;m++){let f=h*(t+1)+m,u=f+t+1;r.push(f,f+1,u+1,f,u+1,u)}for(let h=0;h<=e;h++)for(let m=0;m<=t;m++){let f=m/t*6.2832,u=Math.max(0,Math.sin(f)),d=.28+.72*Math.abs(Math.sin(h/e*43.2))**.7,p=.45+.95*Jn(Math.cos(f)*2.2,Math.sin(f)*2.2,h/e*22,4);o.set([(.2+.2*u)*d*p,(.055+.1*u)*d*p,(.045+.06*u)*d*p],(h*(t+1)+m)*3)}i.setAttribute("position",new se(new Float32Array(n*3),3)),i.setAttribute("normal",new se(new Float32Array(n*3),3)),i.setAttribute("color",new se(o,3)),i.setIndex(r),this.tube=new lt(i,this.mat({roughness:.32,clearcoat:.8,clearcoatRoughness:.25,side:Oe})),this.root.add(this.tube);let a=this.mat({roughness:.4,clearcoat:.6,side:Oe}),l=new lt(Ge(new Ne(.115,20,12).scale(1,.55,1),()=>[.05,.002,.004]),a);l.position.y=-.02,this.body.add(l);let c=(h,m,f,u,d)=>Array.from({length:f},(p,g)=>{let x=g/f*6.2832,_=new yr(d,u,6);_.rotateX(.5),_.rotateY(0),_.translate(0,u*.3,0),_.rotateZ(0);let M=new Gt().makeRotationY(x);return _.translate(0,m,h),_.applyMatrix4(M),Ge(_,()=>[.72,.62,.42])});this.body.add(new lt(je([...c(.112,.03,20,.12,.014),...c(.078,0,13,.07,.011),...c(.048,-.01,8,.05,.009)]),a)),this.petal=Array.from({length:5},(h,m)=>{let f=new Pt,u=new Pt;f.rotation.y=m/5*6.2832,u.position.z=.125;let d=ln(.082,.1,.03,.07,0,(g,x,_)=>_<0?[.34,.05,.05]:[.24,.075,.055],.05,2),p=[-.045,-.015,.015,.045].map(g=>Be([g,.125-Math.abs(g)*.5,-.02],[g*4,.55,-1],.075,.0095,[.45,.22,.14],[.82,.74,.52],[0,-.35,0],6));for(let g=0;g<4;g++)for(let x of[-1,1])p.push(Be([x*.055,.03+g*.024,-.018],[x*.2,.1,-1],.04,.006,[.45,.22,.14],[.82,.74,.52],[0,-.2,0],5));for(let g=0;g<3;g++)p.push(Be([0,.02+g*.045,.026],[0,-.25,1],.05,.011,[.12,.03,.02],[.4,.2,.12],[0,-.4,0],6));return u.add(new lt(je([d,...p]),a)),f.add(u),this.body.add(f),u}),this.end()}set(t,e){this.basis(t);let n=t.J,i=this.tube.geometry,r=i.attributes.position,o=i.attributes.normal,a=this.NA,l=this.NL,c=new is(n.map(Kn)),h=t.WR,m=new P(...t.r),f=new P,u=new P,d=new P,p=new P,g=null;for(let x=0;x<=l;x++){let _=x/l;c.getPoint(_,f),c.getTangent(_,u),d.copy(g||m).addScaledVector(u,-u.dot(g||m)).normalize(),g=d.clone(),p.copy(u).cross(d);let M=_*8,b=Math.min(7,M|0),w=(h[b]+(h[b+1]-h[b])*(M-b))*t.s*(.94+.17*Math.abs(Math.sin(_*43.2))**.6+.04*Math.sin(t.t*5-_*24));for(let y=0;y<=a;y++){let v=y/a*6.2832,T=Math.cos(v),R=Math.sin(v),S=x*(a+1)+y,C=d.x*T+p.x*R,D=d.y*T+p.y*R,L=d.z*T+p.z*R,U=w*(1+.07*Math.sin(v*7+x*1.3)*Math.sin(x*.77));r.setXYZ(S,f.x+C*U,f.y+D*U,f.z+L*U),o.setXYZ(S,C,D,L)}}if(r.needsUpdate=o.needsUpdate=!0,Ei.k>1.2){i.computeVertexNormals();for(let x=0;x<=l;x++){let _=x*(a+1);o.setXYZ(_+a,o.getX(_),o.getY(_),o.getZ(_))}}for(let x of this.petal)x.rotation.x=-.6+1.6*Math.max(.05,t.mouth);this.red(e)}},Lc=class extends gs{constructor(){super(1);let t=(a,l,c)=>{let h=.6+.5*Math.abs(Zi(a,l,c)),m=Math.abs(l)>.75?.45:1;return c>-.1?[.1*h*m,.026*h*m,.012*h*m]:[.3*h,.14*h,.045*h]},e=je([ln(.082,.078,.036,0,0,t,.05,3),...[-1,1].flatMap(a=>[Be([.066*a,-.02,.016],[a,-.55,.45],.055,.011,[.06,.016,.008],[.6,.24,.05],[0,-.25,0],6),Be([.022*a,-.045,.03],[.15*a,-.8,.7],.035,.008,[.06,.016,.008],[.6,.24,.05],[0,-.2,0],5)])]),n=this.mat({roughness:.28,clearcoat:1,clearcoatRoughness:.15});this.seg=new Nn(e,n,13),this.root.add(this.seg),this.l1=this.bone(22,.016,.013,.01,[.42,.17,.03],{roughness:.3,clearcoat:.9}),this.l2=this.bone(22,.01,.008,.003,[.55,.26,.05],{roughness:.3,clearcoat:.9});let i=a=>je([Cn([[.03*a,.04,-.012,.024],[.095*a,.1,-.02,.021],[.088*a,.18,-.028,.013],[.02*a,.235,-.03,.001]],10,[.05,.012,.006]),...[0,1,2].map(l=>Be([(.082-l*.012)*a,.11+l*.032,-.022],[-a,.25,0],.034-l*.006,.006,[.08,.02,.01],[.55,.3,.1],[0,0,0],5))]),r=a=>Cn([[.03*a,.05,.02,.007],[.1*a,.16,.07,.005],[.2*a,.24,.05,.004],[.27*a,.34,-.01,.001]],6,[.4,.16,.03]);this.body.add(new lt(je([ln(.078,.075,.042,.01,0,t,.05,3),i(-1),i(1),r(-1),r(1)]),n));let o=new Ke({color:16752656,toneMapped:!1});for(let a of[-1,1])for(let l of[0,1]){let c=new lt(new Ne(.01-l*.003,8,6),o);c.position.set((.045+l*.014)*a,.055-l*.012,.024),this.body.add(c)}this.end()}set(t,e){this.basis(t),this.s=t.s;let n=t.J;for(let i=0;i<13;i++){let r=Kn(n[Math.max(0,i-1)]),o=Kn(n[Math.min(12,i+1)]),a=r.sub(o).normalize(),l=new P(0,0,t.up*(t.dead?-1:1)),c=a.clone().cross(l).normalize();l.copy(c).cross(a);let h=t.s*(i?1-i*.022:.001);kr.makeBasis(c,a,l),kr.scale(new P(h,h,h)),kr.setPosition(...n[i]),this.seg.setMatrixAt(i,kr)}this.seg.instanceMatrix.needsUpdate=!0,t.legs.forEach((i,r)=>{this.put(this.l1,r,i[0],i[1]),this.put(this.l2,r,i[1],i[2])}),this.red(e)}},Dc=class extends gs{constructor(){super(1);let t=this.NA=28,e=this.NL=22,n=(t+1)*(e+1),i=new ne,r=[];for(let p=0;p<e;p++)for(let g=0;g<t;g++){let x=p*(t+1)+g,_=x+t+1;p>e*.62&&(g*7+p*3)%11<(p-e*.62)*.9||r.push(x,x+1,_+1,x,_+1,_)}i.setAttribute("position",new se(new Float32Array(n*3),3)),i.setAttribute("color",new se(new Float32Array(n*4),4)),i.setIndex(r),i.computeVertexNormals(),this.cloth=new lt(i,this.mat({roughness:.95,clearcoat:0,side:Oe,transparent:!0,depthWrite:!0})),this.root.add(this.cloth);let o=this.mat({roughness:.75,clearcoat:.1,transparent:!0}),a=(p,g,x)=>{let _=Math.min(Math.hypot((Math.abs(p)-.38)/.26,(x-.12)/.24),2),M=Math.hypot(p/.27,(x+.5)/.4),b=g>.2&&x<.1&&x>-.75?Eu(.09,.03,Math.abs(Math.abs(p)-.38-.05*Math.sin(x*14))):0,w=(.2+.3*Jn(p*3,g*3,x*3,4))*(1-.85*b);return g>.2&&(_<1||M<1)?[.004,.003,.004]:[w*.95,w,w*.93]},l=ln(.082,.098,.13,0,0,a,.03,5),c=l.attributes.position;for(let p=0;p<c.count;p++){let g=c.getX(p)/.082,x=c.getY(p),_=c.getZ(p)/.13;if(x>.02){let M=Math.hypot((Math.abs(g)-.38)/.28,(_-.12)/.26),b=Math.hypot(g/.3,(_+.5)/.43),w=Math.exp(-(((Math.abs(g)-.62)/.2)**2)-((_+.38)/.2)**2);c.setY(p,x-.05*Math.max(0,1-M)-.075*Math.max(0,1-b)-.022*w)}}l.computeVertexNormals(),this.face=new Pt,this.face.add(new lt(l,o),new lt(je([...Os(9,.42,.005,-.022,.05,.072,.024,.0042,-1,.05),...Os(8,.38,0,-.112,.048,.064,.022,.004,1,.05)]),o));let h=new Ke({color:12577023,toneMapped:!1,transparent:!0});this.em=h;for(let p of[-1,1]){let g=new lt(new Ne(.0085,8,6),h);g.position.set(.031*p,.062,.016),this.face.add(g)}let m=[],f=Math.random;for(let p=0;p<(Ei.k>1.2?1500:500);p++){let g=f()*6.2832,x=Math.abs(Math.sin(g))*.3+.7;if(Math.sin(g)>.15)continue;let _=Math.cos(g)*.084*x,M=Math.sin(g)*.09-.005,b=.015+f()*.085,w=.4+f()*.6;for(let y=0;y<5;y++){let v=_*(1+.12*f())+(f()-.5)*.02,T=M*1.05-.008+(f()-.5)*.02,R=b-w/5;m.push(_,M,b,v,T,R),_=v,M=T,b=R}}let u=new ne;u.setAttribute("position",new Ft(m,3)),this.face.add(new ns(u,new Oi({color:723468,transparent:!0,opacity:.9}))),this.root.add(this.face);let d=[.24,.26,.25];this.arm=this.bone(4,.034,.026,.018,d,{roughness:.8,transparent:!0}),this.fin=this.bone(10,.009,.007,.002,d,{roughness:.8,transparent:!0}),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.w,r=t.s,o=this.NA,a=this.NL,l=this.cloth.geometry,c=l.attributes.position,h=l.attributes.color,m=t.t;this.face.position.set(...n[0]),this.face.scale.set(r,r,r*(1+.25*t.wail)),this.face.quaternion.copy(this.body.quaternion);for(let f=0;f<=a;f++){let u=f/a,d=1.5-1.32*u,p=.07+.13*Math.min(1,u*5)+.13*u*u,g=-.24*u*u;for(let x=0;x<=o;x++){let _=x/o*6.2832,M=1+(.1+.24*u)*Math.sin(_*7+1.3*Math.sin(u*4+m))+.1*u*Math.sin(_*3-m*2.4+u*6),b=i(Math.cos(_)*p*1.15*M+.06*u*Math.sin(m*1.5),Math.sin(_)*p*.8*M+g-.05*u*Math.sin(m*2.1+u*3),d+.02*Math.sin(_*5+m)),w=f*(o+1)+x,y=.2+.13*Math.sin(_*7+1.3*Math.sin(u*4+m))-.08*u;c.setXYZ(w,...b);let v=Eu(.42,.6,Jn(Math.cos(_)*2+3,Math.sin(_)*2,u*5,3))*Eu(.1,.9,u)*.85;h.setXYZW(w,y*(.92-.25*v),y*(1-.93*v),y*(.97-.9*v),(u>.6?1-(u-.6)*2.1:1)*.92*t.fade)}}c.needsUpdate=h.needsUpdate=!0,l.computeVertexNormals(),[4,7].forEach((f,u)=>{this.put(this.arm,u*2,n[f],n[f+1]),this.put(this.arm,u*2+1,n[f+1],n[f+2]);let d=Kn(n[f+2]).sub(Kn(n[f+1])).normalize();for(let p=0;p<5;p++){let g=(p-2)*.034,x=[0,1,2].map(_=>n[f+2][_]+d.getComponent(_)*.21*r+t.r[_]*g*r*1.5-t.u[_]*.03*r);this.put(this.fin,u*5+p,n[f+2],x)}});for(let f of this.mats)f.opacity=t.fade;this.em.opacity=t.fade,this.red(e)}},Nc=class extends gs{constructor(){super(1);let t=H0(1.08,1),e=this.mat({roughness:.6,clearcoat:.1}),n=(h,m)=>Array.from({length:11},(f,u)=>{let d=(u-5)*.165,p=new un(.0125,.012,.027-Math.abs(u-5)*.0012,1,1,2),g=p.attributes.position;for(let x=0;x<g.count;x++)g.getZ(x)*(m<0?-1:1)<-.01&&g.setX(x,g.getX(x)*.62);return p.rotateZ(-d),p.translate(Math.sin(d)*.066,Math.cos(d)*.088+.022,h),Ge(p,(x,_,M)=>{let b=.34+.25*Jn(x*90,_*90,M*90,2);return[b*1.1,b*.86,b*.45]})});this.body.add(new lt(je([t,...n(-.098,1).map(h=>h.translate(0,.01,0)),...[-1,1].flatMap(h=>[Be([.07*h,.01,.1],[.8*h,-.2,.7],.2,.024,[.05,.03,.022],[.38,.12,.04],[-.35*h,.25,.55],10,.16),Be([.03*h,.075,.125],[.25*h,.35,1],.05,.011,[.05,.03,.022],[.38,.12,.04],[0,-.3,.2],7)])]),e)),this.jaw=new Pt,this.jaw.position.set(0,-.02,-.075);let i=Cn([[-.075,-.02,.03,.014],[-.075,.02,-.02,.016],[-.045,.085,-.045,.018],[0,.108,-.05,.019],[.045,.085,-.045,.018],[.075,.02,-.02,.016],[.075,-.02,.03,.014]],9,[.36,.27,.16]);this.jaw.add(new lt(je([i,...n(-.012,-1).map(h=>h.translate(0,.006,-.012))]),e)),this.body.add(this.jaw);let r=new Ke({color:16752672,toneMapped:!1});for(let h of[-1,1]){let m=new lt(new Ne(.0135,10,8),r);m.position.set(.043*h,.078,.02),this.body.add(m)}let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,36,0,32,32,32);l.addColorStop(0,"rgba(255,220,130,.9)"),l.addColorStop(.35,"rgba(255,130,30,.55)"),l.addColorStop(1,"rgba(180,20,0,0)"),a.fillStyle=l,a.fillRect(0,0,64,64);let c=new In(o);this.fl=Array.from({length:16},()=>{let h=new fo(new gr({map:c,blending:Is,depthWrite:!1,toneMapped:!1,transparent:!0}));return this.root.add(h),h}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.7*t.mouth,this.fl.forEach((n,i)=>{let r=(t.t*1.6+i/16)%1,o=i*2.4+t.t*2,a=.09*(1-r*.6)*t.s;n.visible=!t.dead,n.position.set(t.c[0]+Math.cos(o)*a-t.f[0]*(.06+r*.16)*t.s,t.c[1]+Math.sin(o)*a-t.f[1]*(.06+r*.16)*t.s,t.c[2]+(.02+r*.42)*t.s);let l=(.24-.17*r)*t.s;n.scale.set(l,l*1.5,1),n.material.opacity=(1-r)*.85}),this.red(e)}};var ks=Math.PI,Uc=(s,t,e)=>new P(s,t,e),ia={wear:0};function ep(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s),o=new Lt(s),a=27.5,l=(p,g)=>Q([[0,-p/2],[a,-p/2],[a,p/2],[0,p/2]],.22,.06,g?[0,1,2,3,4].map(x=>ds(1.6+x*5.1,5.4+x*5.1,-.42,.42)):[],1.86,2);for(let p=0;p<8;p++)e.add("steel",re(l(1.6,p!==6&&p!==2),0,0,-13.5,0,0,p*ks/4),{wear:1.2});e.add("steel",Q([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],1.75)),e.add("steel",Q([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],-1.75)),e.add("steel",ot(-1.86,1.86,1.72,1.96,-44.2,-41,.05)),e.add("steel",re(ot(-1.86,1.86,-.12,.12,-2.4,2.4,.05),0,0,0,.98).translate(0,0,-42.9)),e.add("steel",ot(-1.86,1.86,-1.96,-1.74,-41.8,-41,.05)),e.add("steel",Z([[-43.4,.72],[-43.2,.8],[-14,.95]],26),ia),e.add("dark",Z([[-43.44,.4],[-43.42,.4]],18));let c=(p,g)=>{let x=[[-p,-1.7],[p,-1.7]];for(let _=0;_<=12;_++){let M=_/12*ks;x.push([Math.cos(M)*p,g+Math.sin(M)*p])}return x};e.add("steel",ie([[-13.8,c(1.9,.1)],[9.4,c(1.9,.1)],[10.2,c(1.6,0)]]),{wear:1.3}),e.add("dark",ot(-.85,.95,1.9,2.02,-9.4,-3.9,.02));for(let p of[-1,1])e.add("steel",ot(p<0?-1.15:.95,p<0?-.95:1.15,1.8,2.08,-9.7,-3.6,.05));e.add("steel",_e(-13.4,-1.2,.42,-2.25,2.25)),e.add("steel",ot(-1,1,1.2,2.35,8.6,10.4,.25));for(let p=0;p<3;p++)e.add("steel",ot(-1.94,1.94,-1.2,-1.05,.5+p*2.6,1.6+p*2.6,.04));e.add("steel",ot(-1,1,1.9,2.3,-1.6,1.4,.12)),e.add("steel",Q([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],-.52)),e.add("steel",Q([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],.52)),e.add("steel",ot(-.8,.8,2.2,2.9,-.5,-.2,.05)),e.add("steel",ot(-.7,.7,1.9,2.4,-39.6,-37.6,.1)),e.add("steel",Z([[-38.8,.13],[-38.4,.13]],10,0,3.1)),e.add("steel",ot(-.13,.13,2.3,3.22,-38.8,-38.5,.03));{let p=Z([[-39.3,1],[-38,1]],26,0,3,!1),g=Z([[-39.3,.84],[-38,.84]],26,0,3,!1);g.index||g.scale(1,1,1),e.add("steel",p,ia),e.add("dark",g,ia)}r.add("wood",ie([[-10.6,Nt(-1.9,1.9,-4.6,-1.3,.55)],[-9.6,Nt(-2.2,2.2,-5,-1.2,.7)],[3,Nt(-2.2,2.2,-5,-1.2,.8)],[7,Nt(-2,2,-5.4,-1.3,1)]]),{crease:.9}),o.add("wood",Q(p=>{p.moveTo(-6,-1.2),p.quadraticCurveTo(-11,-1.5,-13.6,-3.1),p.lineTo(-37.5,-5.4),p.lineTo(-38.4,-17.2),p.quadraticCurveTo(-24,-11.2,-13.6,-8.9),p.quadraticCurveTo(-9.6,-8.2,-6,-5.3)},4,1.2,[],0,6),{crease:1}),o.add("steel",Q([[-37.4,-5.2],[-38.5,-5.2],[-39.4,-17.4],[-38.2,-17.4]],3.6,.15)),e.add("steel",Q(p=>{p.moveTo(6,-4.8),p.quadraticCurveTo(5.4,-7.9,1.6,-7.9),p.quadraticCurveTo(-3.4,-7.8,-5,-5.2),p.lineTo(-4.2,-4.9),p.quadraticCurveTo(-2.8,-7.3,1.5,-7.4),p.quadraticCurveTo(4.8,-7.4,5.3,-4.8)},1.3,.1)),e.add("steel",Q(p=>{p.moveTo(.4,-4.8),p.lineTo(1.3,-4.8),p.quadraticCurveTo(.7,-5.9,1.4,-6.9),p.lineTo(1,-7),p.quadraticCurveTo(0,-5.9,.4,-4.8)},.6,.1)),e.add("steel",Q([[9.8,-4.6],[4.4,-4.6],[4.4,-5.3],[9.8,-5.3]],4.2,.15)),n.add("bright",ot(-.8,.9,1.6,1.95,-9.2,-4.2,.08),ia),n.add("steel",_e(-8.6,.1,.36,1.6,3.4)),n.add("steel",_e(-8.6,.1,.62,3.3,4.3),{crease:.8});let h=-9.6;i.add("steel",Z([[-9.9,6.9],[-9.6,7.35],[-4.9,7.35],[-4.6,6.9]],56,0,h),{crease:.4,wear:1.4}),i.add("steel",Z([[-10.35,5.6],[-10.2,5.9],[-9.7,5.9]],48,0,h)),i.add("steel",Z([[-10.9,1.1],[-10.7,1.4],[-10.2,1.4]],28,0,h)),i.add("bright",Z([[-11.1,.5],[-10.8,.6]],20,0,h));for(let p=0;p<6;p++)i.add("steel",re(ot(-.35,.35,1.9,5.3,-10.42,-10.1,.1),0,0,0,0,0,p*ks/3).translate(0,h,0));i.add("steel",Z([[-4.7,4.4],[-4.35,4.4],[-4.2,4]],44,0,h)),i.add("steel",Q([[9,-3.4],[5.4,-3.4],[5.4,-1.2],[9,-1.2]],2.6,.15)),i.add("steel",re(ot(-.5,.5,-.12,.12,-2.6,2.6,.05),0,h-7.4,-7.2));let m=new Pt;m.add(i.done());let f=kn(s,.49,2.5,.9);f.position.set(0,-.95,-7.2),m.add(f);let u=n.done(),d=o.done();return t.add(e.done(),r.done(),u,m,d),t.userData={slide:u,mag:m,stock:d,magDir:Uc(0,-1,0),travel:5.6,muzzle:-45,port:Uc(.2,2.2,-6.6),sight:3.22,brass:[.49,2.5]},t}function np(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Z([[-60,.82],[-34,.95],[-33.6,1.25],[-20,1.4]],30),ia),e.add("steel",Z([[-68.4,1.45],[-68,1.55],[-62,1.15],[-60.6,1.1],[-60.2,1.3],[-59,1.3],[-58.8,.9]],30));for(let c=0;c<5;c++)e.add("dark",re(ot(-.16,.16,1.18,1.48,-67.2,-62.8,.02),0,0,0,0,0,c*ks*.4));e.add("dark",Z([[-68.45,1],[-68.42,1]],22)),e.add("steel",Z([[-50,.95],[-49.6,1.1],[-21,1.1]],26,0,-2.6)),e.add("steel",Q([[51,1.1],[47.6,1.1],[47.2,-3.8],[51,-3.8]],2,.25)),e.add("steel",Z([[-52.4,.55],[-50.6,.75],[-50.2,.75]],20,0,-2.6));for(let c=0;c<7;c++)e.add("dark",ot(-1.13,1.13,-2.75,-2.45,-44+c*3.2,-42.4+c*3.2,.05));for(let c of[-1,1])e.add("steel",re(Z([[0,.5],[2,.62],[17,.45],[17.4,.62],[21.5,.55]],14),c*1.75,-3.6,-45.8,.03,-c*.012)),e.add("steel",re(ot(-.8,.8,-.18,.18,21,23.4,.08),c*1.6,-4.3,-45.8,.03));e.add("steel",ot(-2.2,2.2,-4.2,-2.6,-46.6,-44.8,.25)),e.add("steel",ot(-.75,.75,.6,2.4,-57.6,-55.6,.15)),e.add("steel",ot(-.14,.14,2.3,4.2,-56.8,-56.4,.04));for(let c of[-1,1])e.add("steel",Q([[57.4,2.3],[55.8,2.3],[55.9,4.3],[56.6,4.75],[57.3,4.3]],.2,.05,[],c*.72));e.add("steel",ot(-1.1,1.1,2.6,3.2,-9.4,-3.4,.15)),e.add("steel",Q([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],-.52)),e.add("steel",Q([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],.52)),e.add("steel",ot(-.88,.88,3.1,3.9,-4.7,-4.3,.05)),e.add("steel",ie([[-21,Nt(-2,2,-3.6,1.2,.35)],[8.6,Nt(-2,2,-3.6,1.2,.35)],[9.2,Nt(-1.8,1.8,-3.3,1,.35)]]),{wear:1.4}),e.add("steel",ie([[-20,Nt(-1.9,1.9,1.2,2,[0,0,.5,.5])],[-16.5,Nt(-2,2,1.2,2.75,[0,0,.6,.6])],[2.6,Nt(-2,2,1.2,2.7,[0,0,.6,.6])],[8.4,Nt(-1.8,1.8,1.1,2,[0,0,.6,.6])]]));for(let c of[-1.1,0,1.1])e.add("steel",ot(c-.16,c+.16,2.68,2.9,-15.6,-10.4,.06));e.both("steel",()=>Q([[14.8,-1.9],[-5.4,-1.9],[-5.4,-2.5],[14.8,-2.5]],.16,.06,[],2.02));for(let c of[-18.6,-11,-2.4,5.8])for(let h of[-.6,-3])e.add("steel",_e(c,h,.24,-2.1,2.1));e.add("steel",ot(-3.4,3.4,0,1.25,-14.4,-9.4,.2)),e.add("dark",ot(-3.45,3.45,.3,1,-13.9,-9.9,.03)),e.add("steel",re(Z([[-.2,.34],[5.2,.34]],14),-2,1.4,-24.2,-ks/2,0,.35)),e.add("poly",re(Z([[-6,.7],[-5.6,.95],[5.6,.95],[6,.7]],22),-3.9,6.4,-24.6),{crease:.8}),e.add("steel",Z([[-26,1.5],[-25.6,1.75],[-22.6,1.75],[-22.2,1.5]],30)),e.add("poly",Q(c=>{c.moveTo(-2.2,-3.4),c.quadraticCurveTo(-3,-6.6,-4.4,-11.6),c.lineTo(-7.9,-10.9),c.quadraticCurveTo(-6.6,-6.4,-6.8,-3.4)},2.5,.6,[],0,5),{crease:.8}),e.add("steel",Q(c=>{c.moveTo(4.2,-3.5),c.lineTo(3.8,-6.4),c.lineTo(-2.4,-6.4),c.lineTo(-2.9,-3.5)},1.2,.12,[c=>{c.moveTo(3.6,-3.7),c.lineTo(3.3,-5.9),c.lineTo(-2,-5.9),c.lineTo(-2.3,-3.7)}])),e.add("steel",Q(c=>{c.moveTo(.1,-3.4),c.lineTo(1,-3.4),c.quadraticCurveTo(.5,-4.5,1.1,-5.5),c.lineTo(.7,-5.6),c.quadraticCurveTo(-.3,-4.5,.1,-3.4)},.6,.1)),r.add("wood",Q(c=>{c.moveTo(-8.8,.8),c.lineTo(-33,-.2),c.lineTo(-34,-1),c.lineTo(-34.4,-12.6),c.lineTo(-32.6,-13.2),c.quadraticCurveTo(-22,-7.6,-8.8,-3.4)},3.4,.7,[c=>{c.moveTo(-15.6,-1.7),c.lineTo(-28.6,-2.2),c.lineTo(-28.8,-7.8),c.quadraticCurveTo(-22,-5,-15.6,-3.8)}],0,5),{crease:.8}),r.add("steel",Q([[-33.8,-.6],[-34.8,-.6],[-35.2,-12.8],[-34.2,-12.8]],3.2,.12)),n.add("steel",ot(1.95,2.5,-1.5,-.7,-9.6,-7.2,.12)),n.add("steel",_e(-8.4,-1.1,.42,2.3,4.6)),n.add("steel",_e(-8.4,-1.1,.62,4.4,5)),i.add("olive",ot(-3.6,3.4,-15.6,-4.4,-18.6,-4.2,.45),{wear:1.4});for(let c of[-15.2,-11.4,-7.6])i.both("olive",()=>Q([[-c-1.2,-14.4],[-c+1.2,-14.4],[-c+1.2,-6],[-c-1.2,-6]],.26,.1,[],3.52));for(let c of[-7.4,-10,-12.6])i.add("olive",ot(-2.8,2.6,c-.5,c+.5,-4.35,-4,.12));i.add("olive",ot(-3.8,3.6,-5.1,-4,-18.9,-3.9,.25)),i.add("steel",ot(-.7,.7,-6.4,-4.6,-4.1,-3.7,.1)),i.add("steel",ot(-1.2,1.2,-4.2,-3.4,-17,-6,.1));let o=new Pt;o.add(i.done());for(let c=0;c<9;c++){let h=c/8,m=kn(s,.62,5.2,1.5);m.position.set(3+1.55*Math.sin(h*ks*.92),-4.6+h*5.2,-9.3),m.rotation.z=h,o.add(m);let f=new lt(new $e(.7,.7,1.5,14,1,!0),s.steel);f.rotation.x=ks/2,f.position.copy(m.position),f.position.z-=2.6,o.add(f)}let a=n.done(),l=r.done();return t.add(e.done(),a,o,l),t.userData={slide:a,mag:o,stock:l,magDir:Uc(.12,-1,0),travel:7.5,muzzle:-68.6,port:Uc(-2.2,.2,-11),sight:4.3,brass:[.62,5.2]},t}var Gs=Math.PI,Fc=(s,t,e)=>new P(s,t,e),sa={wear:0},Pu=s=>{let t=[],e=(...r)=>r.forEach(o=>t.push(...o)),n=s[0].length;for(let r=0;r+1<s.length;r++)for(let o=0;o<n;o++){let a=(o+1)%n;e(s[r][o],s[r][a],s[r+1][a]),e(s[r][o],s[r+1][a],s[r+1][o])}for(let[r,o]of[[s[0],0],[s[s.length-1],1]])for(let a=1;a+1<n;a++)o?e(r[0],r[a],r[a+1]):e(r[0],r[a+1],r[a]);let i=new ne;return i.setAttribute("position",new Ft(t,3)),i.computeVertexNormals(),i};function Lu(s,t,e,n,i=27){let r=l=>{let c=l*e;return[0,-3.4-Math.sin(c)*i,-9.4-(1-Math.cos(c))*i,c]},o=(l,c,h)=>{let[,m,f,u]=r(l);return Nt(-c,c,-h,h,.35).map(([d,p])=>[d,m-p*Math.sin(u),f+p*Math.cos(u)])};s.add(t,Pu(Array.from({length:13},(l,c)=>o(c/12,n,3.2))),{crease:.4,wear:1.5});let a=Math.round(e*14);for(let l=0;l<a;l++){let c=.16+l*.74/a,h=.5/(e*i);s.add(t,Pu([o(c,n+.02,3),o(c+h*.4,n+.16,2.8),o(c+h*1.1,n+.16,2.8),o(c+h*1.5,n+.02,3)]))}s.add(t,Pu([o(.955,n+.1,3.3),o(.965,n+.24,3.5),o(1,n+.24,3.5),o(1.004,n+.1,3.3)]))}function ip(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Z([[-52,.74],[-37,.78],[-36.8,.88],[-13,1.05]],28),sa),e.add("steel",Z([[-55.6,.98],[-55.3,1.08],[-52.2,1.08],[-51.9,.9]],28)),e.add("steel",re(ot(-.9,.9,-.25,.25,-1.2,1.2,.1),0,-.85,-55.2,.42)),e.add("dark",Z([[-55.66,.5],[-55.62,.5]],20)),e.add("steel",Z([[-52.8,.22],[-14,.22]],10,0,-1.5),sa),e.add("steel",ot(-.85,.85,-1.1,1.25,-50.4,-47.2,.18)),e.add("steel",Q([[49.9,1.1],[47.7,1.1],[48.1,3.1],[49.5,3.1]],1,.12)),e.add("steel",Z([[-48.95,.13],[-48.55,.13]],10,0,4)),e.add("steel",ot(-.12,.12,3,4.15,-48.9,-48.6,.03));for(let u of[-1,1])e.add("steel",Q([[49.4,3],[48.2,3],[48.3,4.4],[48.8,4.75],[49.3,4.4]],.18,.05,[],u*.62));e.add("steel",Q([[37.6,2.9],[35.2,3.1],[33.6,-1],[36.6,-1]],1.7,.25)),e.add("steel",Z([[-34.6,.95],[-34.2,1.05],[-31.4,1.05]],24,0,2.15));for(let u=0;u<4;u++)for(let d of[-1,1])e.add("dark",_e(-34+u*.75,2.4,.16,d<0?-1.08:1,d<0?-1:1.08,10));e.add("steel",ot(-1.35,1.35,-1.2,2.9,-13.4,-8.2,.25)),e.add("steel",Q([[13,2.7],[6.6,3],[6.6,3.45],[12.6,3.35]],1.5,.08)),e.add("steel",ot(-1,1,3,3.4,-10.6,-9.4,.12));for(let u of[-1,1])e.add("steel",ot(u<0?-.8:.28,u<0?-.28:.8,3.3,4.2,-7,-6.65,.04));i.add("wood",ie([[-31.4,Nt(-1.25,1.25,1.35,3,[.2,.2,.7,.7])],[-29,Nt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-16,Nt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-13.6,Nt(-1.3,1.3,1.3,3,[.2,.2,.7,.7])]]),{crease:.9}),i.add("wood",ie([[-32.6,Nt(-1.5,1.5,-2.2,1,[.7,.7,.2,.2])],[-31,Nt(-1.95,1.95,-2.7,1.1,[.9,.9,.25,.25])],[-24,Nt(-2.3,2.3,-3,1.1,[1.1,1.1,.3,.3])],[-16,Nt(-2.05,2.05,-2.8,1.1,[1,1,.3,.3])],[-13.2,Nt(-1.8,1.8,-2.5,1,[.8,.8,.3,.3])]]),{crease:.9}),e.add("steel",ot(-1.75,1.75,-2.5,1.2,-33.5,-32.5,.3)),e.add("steel",ie([[-13.4,Nt(-1.65,1.65,-3.3,1.25,.2)],[9.6,Nt(-1.65,1.65,-3.3,1.25,.2)],[10.4,Nt(-1.5,1.5,-3,1,.2)]]),{wear:1.5});let o=(u,d)=>{let p=[[-u,1],[u,1]];for(let g=0;g<=12;g++){let x=g/12*Gs;p.push([Math.cos(x)*u,1.15+Math.sin(x)*d])}return p};e.add("steel",ie([[-8.2,o(1.55,1.45)],[8.2,o(1.55,1.45)],[9.6,o(1.4,.9)]]),{crease:.5,wear:1.3});for(let u=0;u<6;u++)e.add("steel",ie([[-1.4+u*1.6,o(1.56,1.46)],[-1.2+u*1.6,o(1.66,1.58)],[-.9+u*1.6,o(1.66,1.58)],[-.7+u*1.6,o(1.56,1.46)]]),{crease:.5});e.add("dark",Q([[7.6,.55],[.6,.55],[.6,1.65],[7.6,1.65]],.12,.04,[],1.6));for(let[u,d]of[[-12,-2.2],[-11,-.6],[8.4,-1.2],[8.6,-2.6],[-3.4,-2.8],[5.4,-2.9]])e.add("steel",_e(u,d,.28,-1.78,1.78));e.both("steel",()=>Q([[11.6,-2],[6.6,-2],[6.6,-3],[11.6,-3]],.12,.05,[],1.68)),e.add("steel",Q([[7.4,.42],[7.4,-.02],[-2.4,-.55],[-3.8,-.75],[-4.2,.1],[-2.8,.5]],.2,.06,[],1.78)),e.add("steel",_e(3.6,-.1,.55,1.7,2.02)),e.add("steel",ot(1.7,2.5,-.2,.15,-7.6,-6.7,.06)),e.add("steel",Q(u=>{u.moveTo(4.6,-3.2),u.lineTo(4.2,-5.9),u.quadraticCurveTo(3.9,-6.5,3.2,-6.5),u.lineTo(-2.2,-6.5),u.lineTo(-2.7,-3.2)},1.25,.1,[u=>{u.moveTo(4.1,-3.4),u.lineTo(3.8,-5.7),u.quadraticCurveTo(3.6,-6.1,3.1,-6.1),u.lineTo(-1.8,-6.1),u.lineTo(-2.2,-3.4)}])),e.add("steel",Q(u=>{u.moveTo(.2,-3.2),u.lineTo(1.1,-3.2),u.quadraticCurveTo(.6,-4.4,1.3,-5.5),u.lineTo(.9,-5.6),u.quadraticCurveTo(-.3,-4.4,.2,-3.2)},.6,.1)),e.add("steel",Q([[5.6,-3.2],[4.9,-3.2],[4.7,-5.4],[5.2,-5.5]],1.1,.08)),e.add("poly",Q(u=>{u.moveTo(-2.4,-3.2),u.quadraticCurveTo(-3.1,-5.8,-4.6,-8.6),u.lineTo(-6,-12.2),u.lineTo(-9,-11.2),u.quadraticCurveTo(-7.6,-8.4,-7,-6.2),u.lineTo(-6.9,-3.2)},2.7,.75,[],0,5),{crease:.8}),r.add("wood",Q(u=>{u.moveTo(-9.6,.9),u.lineTo(-14,.4),u.lineTo(-34.4,-1.6),u.lineTo(-35.4,-13),u.lineTo(-33.6,-13.4),u.quadraticCurveTo(-22,-7.4,-13.4,-4),u.lineTo(-9.6,-3.2)},3.4,1,[],0,6),{crease:1}),r.add("steel",Q([[-34.2,-1.4],[-35.2,-1.4],[-36.2,-13.2],[-35.2,-13.4]],3.2,.12)),n.add("bright",Z([[-7.4,.95],[-7.2,1.1],[-.8,1.1],[-.6,.95]],24,.35,1),sa),n.add("steel",_e(-6.4,.95,.36,1.4,3.6)),n.add("steel",re(Z([[0,.4],[1.8,.5],[2,.3]],16),3.5,.95,-6.4,0,Gs/2+.35),{crease:.8});let a=new Pt,l={},c=(u,d)=>{let p=new Lt(s);d(p),l[u]=p.done(),l[u].visible=u==="30",a.add(l[u])};c("30",u=>Lu(u,"steel",.66,1.22)),c("45",u=>Lu(u,"steel",.96,1.22)),c("60",u=>{Lu(u,"poly",.74,1.95),u.add("poly",Q([[12.4,-3.2],[6.4,-3.2],[6.4,-5.6],[12.4,-6.2]],2.6,.2))}),c("75",u=>{u.add("steel",Q([[12.4,-3.2],[6.4,-3.2],[6.4,-6],[12.4,-6]],2.5,.2)),u.add("steel",Z([[-13.6,7],[-13.2,7.5],[-6,7.5],[-5.6,7]],56,0,-10.6),{crease:.4,wear:1.4}),u.add("steel",Z([[-14,5.4],[-13.5,5.8]],44,0,-10.6)),u.add("steel",Z([[-14.8,1.3],[-14.6,1.6],[-13.9,1.6]],26,0,-10.6));for(let p=0;p<8;p++)u.add("steel",re(ot(-.35,.35,2,5.2,-14.2,-13.8,.1),0,0,0,0,0,p*Gs/4).translate(0,-10.6,0));u.add("bright",re(ot(-.35,.35,-2.2,2.2,-15.1,-14.7,.08),0,0,0,0,0,.6).translate(0,-10.6,0))});let h=kn(s,.56,3.9,1.4);h.position.set(.2,-2.6,-8.6),a.add(h);let m=n.done(),f=r.done();return t.add(e.done(),i.done(),m,a,f),t.userData={slide:m,mag:a,mags:l,stock:f,magDir:Fc(0,-.95,-.3),travel:5.6,muzzle:-55.7,port:Fc(1.9,1,-4),sight:4.15,brass:[.56,3.9]},t}function sp(s){let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("steel",Z([[-50,1.15],[-49.6,1.25],[-22,1.25],[-21.6,1.7],[6.4,1.7],[7,1.4]],30),{wear:1.3}),e.add("steel",Z([[-54.4,1.95],[-54.1,2.1],[-52,1.7],[-50.4,1.5],[-49.8,1.2]],30)),e.add("dark",Z([[-54.46,1.5],[-54.42,1.5]],24));for(let m=0;m<10;m++)e.add("steel",re(Q([[25,-.42],[48,-.42],[48,.42],[25,.42]],.16,.05,[],2.35),0,0,0,0,0,m*Gs/5),{wear:1.4});for(let m of[-48,-40.4,-32.8,-25])e.add("steel",Z([[m-.7,2.35],[m-.6,2.52],[m+.6,2.52],[m+.7,2.35]],34),{wear:1.4});for(let m of[-1,1])e.add("steel",Z([[-53.4,.3],[-20,.3]],12,m*.8,-2.9),sa);e.add("steel",Z([[-56.2,1],[-55.8,1.1],[-53.6,.8],[-52.6,.5]],22,0,-2.9)),e.add("bright",Z([[-56.3,.5],[-55.4,.5]],16,0,-2.9)),e.add("steel",ot(-1.3,1.3,-3.5,-2.2,-46.6,-45.4,.15)),e.add("steel",ot(-1.3,1.3,-3.5,-1.8,-25.6,-24.2,.15)),e.add("olive",ie([[-21,Nt(-1.9,1.9,-2.9,1.7,.6)],[-19.6,Nt(-2.2,2.2,-3.2,2,.7)],[5.4,Nt(-2.2,2.2,-3.2,2,.7)],[7.6,Nt(-1.7,1.7,-2.6,1.6,.6)]]),{wear:1.5}),e.add("steel",Z([[-.2,1.75],[0,1.9],[1.3,1.9],[1.5,1.7]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("bright",Z([[1.45,1.55],[1.52,1.5]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5),sa),e.add("dark",re(ot(-.08,.08,-.1,1.2,1.5,1.6,.02),0,0,0,0,0,.7).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("steel",Z([[-.8,.5],[.8,.5]],14).rotateX(Gs/2).translate(0,2,-5));for(let m=0;m<9;m++){let f=m/9*Gs*.95;e.add("dark",Z([[-.7,.62],[-.5,.75],[.5,.75],[.7,.62]],16).rotateX(-f+.2).translate(-2.7,-1-Math.sin(f)*3.2,-6-Math.cos(f)*3))}e.add("steel",ot(-.14,.14,2.4,4.3,-47.8,-47.4,.04));for(let m of[-1,1])e.add("steel",ot(m<0?-.95:.4,m<0?-.4:.95,1.9,4.3,-10.4,-10,.05));e.add("steel",ot(-.95,.95,1.9,3.5,-10.4,-10,.05));let o=m=>Q(f=>{f.moveTo(m+2,-3),f.quadraticCurveTo(m+1.2,-6,m+.2,-11.6),f.lineTo(m-3.4,-11),f.quadraticCurveTo(m-2.4,-6.4,m-2.4,-3)},2.8,.7,[],0,5);e.add("poly",o(-4.6),{crease:.8}),e.add("steel",Q(m=>{m.moveTo(4.6,-3),m.lineTo(4.2,-6.4),m.lineTo(-2.4,-6.4),m.lineTo(-2.9,-3)},1.2,.12,[m=>{m.moveTo(4,-3.2),m.lineTo(3.7,-5.9),m.lineTo(-2,-5.9),m.lineTo(-2.3,-3.2)}])),e.add("steel",Q(m=>{m.moveTo(.1,-3),m.lineTo(1,-3),m.quadraticCurveTo(.5,-4.2,1.1,-5.4),m.lineTo(.7,-5.5),m.quadraticCurveTo(-.3,-4.2,.1,-3)},.6,.1)),e.add("poly",re(o(0),0,.6,-30.5),{crease:.8}),e.add("steel",ot(-1.6,1.6,-3.4,-2,-33.4,-27.6,.3));let a=-8.4;i.add("olive",Z([[-27.6,1.4],[-27.2,2.6],[-26,3.6],[-24.4,4.1],[-9.6,4.1],[-8,3.6],[-6.8,2.6],[-6.4,1.4]],40,0,a),{crease:.7,wear:1.5});for(let m of[-22.6,-11.4])i.add("steel",Z([[m-.7,4.12],[m-.6,4.28],[m+.6,4.28],[m+.7,4.12]],40,0,a));i.add("bright",Z([[-17.8,4.12],[-17.7,4.2],[-16.3,4.2],[-16.2,4.12]],40,0,a)),i.add("steel",Z([[-6.6,1.2],[-5.4,1.2],[-5.2,.8]],20,0,a));for(let m of[-22.6,-11.4])i.add("steel",ot(-.9,.9,-4.8,-3,m-.6,m+.6,.12));n.add("steel",_e(-14,-.6,.4,2,3.6)),n.add("bright",re(Z([[-.25,1.35],[-.15,1.5],[.15,1.5],[.25,1.35]],24),3.8,-.6,-14,0,Gs/2)),r.add("steel",Z([[7,1.1],[24,1.1]],20)),r.add("poly",Q([[-23.6,2.2],[-25,2.2],[-25.6,-9],[-24,-9]],3.2,.4));let l=new Pt;l.add(i.done());let c=n.done(),h=r.done();return t.add(e.done(),c,l,h),t.userData={slide:c,mag:l,stock:h,magDir:Fc(0,-1,.1),travel:0,muzzle:-54.6,port:Fc(2,0,-8),sight:4},t}var Vs=Math.PI,rp=(s,t,e)=>new P(s,t,e),ra={wear:0};var Zv=s=>{let t=(e,n)=>{s[e]||(s[e]=new ye({vertexColors:!0,...n}))};return t("orange",{color:14833164,roughness:.32,metalness:.45}),t("hop",{color:1382685,roughness:.16,metalness:.1}),t("ball",{color:16742932,roughness:.25}),t("ball2",{color:2275560,roughness:.25}),t("shellp",{color:15921900,roughness:.42}),s};function op(s){Zv(s);let t=new Pt,e=new Lt(s),n=new Lt(s),i=new Lt(s),r=new Lt(s);e.add("alu",Z([[-46,1.02],[-45.7,1.16],[-30,1.16],[-29.6,1.36],[-28.6,1.36],[-28.2,1.2],[-17,1.3],[-16.5,1.55],[-14,1.55]],32)),e.add("dark",Z([[-46.05,.86],[-46,.86]],24));for(let u=0;u<5;u++)for(let d=0;d<4;d++){let p=d*Vs/2+u*.5;e.add("dark",Z([[-44+u*2.6-.75,.24],[-44+u*2.6+.75,.24]],10,Math.cos(p)*.98,Math.sin(p)*.98))}e.add("orange",Z([[-29.5,1.38],[-29.3,1.46],[-28.9,1.46],[-28.7,1.38]],32),ra),e.add("orange",ie([[-14.4,Nt(-1.6,1.6,-4.3,1.8,.6)],[-13.4,Nt(-1.85,1.85,-4.6,2.05,.75)],[-2,Nt(-1.85,1.85,-4.6,2.05,.75)],[4.6,Nt(-1.75,1.75,-4.2,2,.75)],[6.2,Nt(-1.4,1.4,-3.4,1.7,.6)]]),{crease:.7});for(let u of[-12.2,-9.8,-7.4,-5])e.both("dark",()=>ot(1.78,1.9,-1.8,.7,u-.42,u+.42,.05));e.add("alu",Z([[6,1.15],[6.4,1.3],[8.2,1.3],[8.7,1]],28)),e.add("alu",Z([[6,.8],[7.4,.95],[7.8,.7]],24,0,-2.6)),e.add("steel",ot(-.75,.75,1.95,2.45,-13,4,.12));for(let u=0;u<8;u++)e.add("steel",ot(-.95,.95,2.4,2.72,-12.6+u*2.1,-11.6+u*2.1,.08));e.add("alu",Z([[-3.2,1.05],[-2.9,1.3],[2.6,1.3],[2.9,1.5],[4.4,1.5],[4.8,1.2]],28).rotateX(Vs/2).translate(0,-7.4,-11.6));for(let u=0;u<5;u++)e.add("dark",Z([[-.16,1.36],[.16,1.36]],28).rotateX(Vs/2).translate(0,-5.6-u*.95,-11.6));e.add("steel",Q(u=>{u.moveTo(-.2,-4.2),u.lineTo(.8,-4.4),u.quadraticCurveTo(.35,-5.2,1,-6.4),u.lineTo(.7,-6.6),u.quadraticCurveTo(-.3,-5.6,-.2,-4.2)},.7,.1)),e.add("orange",Q(u=>{u.moveTo(4.2,-4.2),u.lineTo(3.8,-7.6),u.lineTo(-2.6,-7.6),u.lineTo(-3,-4.2)},1.3,.14,[[[3.4,-4.7],[3.1,-7],[-2.2,-7],[-2.5,-4.7]]]),ra),e.add("poly",Q(u=>{u.moveTo(-2.4,-3.8),u.quadraticCurveTo(-3,-6,-4,-8.4),u.quadraticCurveTo(-4.9,-10.8,-5.3,-12.8),u.lineTo(-8.9,-12.2),u.quadraticCurveTo(-8.2,-8.4,-6.6,-3.8)},3,.75,[],0,5),{crease:.8}),e.add("alu",ot(-1.3,1.3,-14,-12.2,4.6,9.4,.3)),e.add("dark",Z([[-8.4,.42],[8.4,.42]],14).rotateX(.16).translate(0,-11.7,-3.2)),e.add("steel",Z([[-.6,.66],[.6,.66]],6).rotateX(.16).translate(0,-10.5,-10.4));let o=u=>u.rotateZ(-.62).translate(.7,.9,-7.6);e.add("alu",o(Z([[-3.4,1.5],[-.2,1.5],[0,1.75],[.9,1.75],[1.1,1.5]],26).rotateX(Vs/2).translate(0,2.4,0))),e.add("steel",ot(-.12,.12,2.4,3.55,-13,-12.6,.04));for(let u of[-1,1])e.add("steel",ot(u<0?-.8:.35,u<0?-.35:.8,2.6,3.6,2.6,3,.05));let a=u=>u.translate(0,-3.2,0).scale(.7,.7,.7).translate(0,3.2,0).rotateZ(-.62).translate(.7,.9,-7.6),l=(u,d,p,g=0)=>Ue(1,28).map(([x,_])=>[x*d,_*p+g,u]),c=[[3.2,1.45,1.45,0],[4.4,1.9,2.2,.3],[6,3.5,5.2,1.4],[8.2,4.3,7.4,2],[10.6,4.4,7.8,2.1],[12,3.9,7,2],[12.9,2.6,5.2,1.8]].map(([u,d,p,g])=>[u,l(u,d,p,g).map(([x,_])=>[x,-_])]);i.add("hop",a(ie(c).rotateX(-Vs/2)),{crease:.9,wear:0}),i.add("dark",a(ie([[10.9,l(0,4.5,7.95,2.1).map(([u,d])=>[u,-d])],[11.4,l(0,4.5,7.95,2.1).map(([u,d])=>[u,-d])]]).rotateX(-Vs/2)),ra);for(let u=0;u<14;u++){let d=u*2.4,p=.5+u%5*.62,g=new Ne(.86,12,9);i.add(u%2?"ball":"ball2",a(g.translate(Math.cos(d)*p,12.6+u%3*.2,1.8+Math.sin(d)*p*1.9)),ra)}n.add("steel",_e(3.2,.2,.36,1.6,3.2)),n.add("bright",re(Z([[-.3,.55],[-.2,.68],[.2,.68],[.3,.55]],18),3.4,.2,3.2,0,Vs/2)),r.add("blue",Z([[9.6,1],[10.4,1.4],[11.4,3],[12.8,4],[27,4],[29.2,3.2],[30.2,1.4]],36,0,-13),{crease:.8}),r.add("orange",Z([[15,4.05],[15.1,4.12],[16.6,4.12],[16.7,4.05]],36,0,-13),ra);let h=new Pt;h.add(i.done());let m=n.done(),f=r.done();return t.add(e.done(),m,h,f),t.userData={slide:m,mag:h,stock:f,magDir:rp(.62,1,0),travel:2.2,muzzle:-46.2,port:rp(2,0,-8),sight:3.45},t}var ap={pistol:{hip:[6.2,-7,-27.5,.15,.165,.03],aim:[0,0,-29]},rifle:{hip:[8.6,-9.6,-25,.1,.125,.05],aim:[0,0,-19.5]},sniper:{hip:[9.4,-11.6,-27,.1,.11,.05],aim:[0,0,-20]},heavy:{hip:[11.4,-13.6,-31,.1,.11,.05],aim:[0,0,-22]},flint:{hip:[7.4,-7.6,-34,.13,.17,.04],aim:[0,0,-34]},revolver:{hip:[6.6,-7.2,-30,.14,.17,.03],aim:[0,0,-31]},bow:{hip:[8.6,-10.4,-29,.1,.12,.04],aim:[0,0,-18]},ppsh:{hip:[8.8,-9.4,-26,.1,.125,.05],aim:[0,0,-21]},pkm:{hip:[10.4,-11.4,-29,.1,.115,.04],aim:[0,0,-22]},ak:{hip:[8.8,-9.4,-25,.1,.125,.05],aim:[0,0,-20]},flame:{hip:[10.8,-13.2,-36,.1,.12,.04],aim:[0,0,-22]},paint:{hip:[10.6,-14.6,-30,.1,.125,.04],aim:[0,0,-21]},rocket:{hip:[9.6,-6.4,-34,.05,.11,.02],aim:[4.6,0,-24]},knife:{hip:[8.2,-8.4,-27,.55,.5,-.35],aim:[6,-7,-26]}},Du={pistol:10.8,rifle:7.5,sniper:7,heavy:7.5,revolver:7,flint:3.5,bow:4,ppsh:7,pkm:7.5,rocket:2.2,ak:7.5,flame:7,paint:-2},lp={pistol:[1,85,10,1700],rifle:[.5,55,13,1700],sniper:[1.7,130,20,3e3],heavy:[2.8,190,32,5200],flint:[1.9,170,17,2400],revolver:[1.6,120,15,2300],bow:[.35,90,0,0],ppsh:[.42,40,12,1700],ak:[.7,55,15,2200],flame:[.12,60,0,0],pkm:[.8,60,18,2900],paint:[.3,70,0,0],rocket:[1.8,260,24,5200],knife:[0,90,0,0]},Oc={pistol:_0,rifle:v0,sniper:b0,heavy:T0,flint:w0,revolver:A0,bow:E0,rocket:C0,knife:R0,ppsh:ep,pkm:np,ak:ip,flame:sp,paint:op};var We=s=>s<=0?0:s>=1?1:s*s*(3-2*s),cn=(s,t,e)=>s+(t-s)*e,Nu=class{constructor(t){this.r=new _c({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!window.GUNS3D_SOFT});let e=this.r;e.toneMapping=Uo,e.setClearColor(0,0);let n=this.s=new Xn,i=new Dr(e);n.environment=i.fromScene(new Mc,.03).texture,i.dispose(),this.sun=new wr(16774374,2),this.sun.position.set(-18,40,22),n.add(this.sun),this.fire=new Vi(16757850,0,140,1.4),n.add(this.fire),this.c=new Ze(42,2,1,400);let r=this.m=x0((window.ARSENAL&&ARSENAL.level?ARSENAL.level()<2:(navigator.deviceMemory||4)<4)?256:512);this.g={},this.home={},this.shells=[],e.debug.onShaderError=(o,a,l,c)=>{this.broken="\u0448\u0435\u0439\u0434\u0435\u0440: "+String(o.getProgramInfoLog(a)||o.getShaderInfoLog(c)||o.getShaderInfoLog(l)||"").slice(0,160)},this.flash=this.spark(),n.add(this.flash),this.arms=new Ec(this,n),this.w3=new Xn,this.w3.environment=n.environment,this.wl=new wr(16774374,2.2),this.wl.position.set(1,2,6),this.w3.add(this.wl),this.fx=new bc(e,this.w3),this.wc=new Ze(50,2,.05,120),this.nades={hand:[],gl:[],rocket:[]},e.autoClear=!1,e.localClippingEnabled=!0,this.floor=new Rn(new P(0,0,1),0),this.foes={},this.covers=[],this.holes=[],this.byId=new Map,this.aim=0,this.roll=0,this.last=0,this.shot=-1e9,this.ammo=-1,this.px=0,this.slow=0,this.n=0}gun(t){if(this.g[t])return this.g[t];let e=Oc[t](this.m),n=e.userData;if(n.stock&&(n.stock.visible=!1),e.rotation.order="YXZ",this.g[t]=e,this.home[t]=n.mag.position.clone(),this.s.add(e),["pistol","rifle","sniper","ppsh","ak"].includes(t)){let i=t==="sniper"?17:13,r=t==="sniper"?2:1.75,o=n.sil=new lt(new $e(r,r,i,24).rotateX(Math.PI/2),new ye({color:1513756,roughness:.55,metalness:.7})),a=new lt(new $e(r*.36,r*.36,.2,16).rotateX(Math.PI/2),new Ke({color:0}));a.position.z=-i/2-.02,o.add(a);for(let l of[-.36,.36]){let c=new lt(new ri(r,.14,6,24),o.material);c.position.z=l*i,o.add(c)}o.position.set(0,0,n.muzzle-i/2+1.5),o.visible=!1,e.add(o),n.silL=i-1.5}if((t==="rifle"||t==="ak")&&(n.gl=I0(this.m),t==="ak"&&n.gl.position.set(0,-.8,-5),n.gl.visible=!1,e.add(n.gl)),n.brass)for(let i=0;i<(t==="rifle"?6:t==="ppsh"||t==="pkm"||t==="ak"?8:t==="sniper"?3:2);i++){let r=kn(this.m,...n.brass);r.visible=!1,r.userData={k:t,t:9},this.s.add(r),this.shells.push(r)}return this.r.compile(this.s,this.c),e.visible=!1,e}shell(){return Tu(this.m)}nadeModel(){return Su(this.m)}brass44(){return kn(this.m,.55,3.2)}horn(){let t=new Pt,e=new ye({color:5978652,roughness:.55}),n=new lt(new Ao([[0,-5],[1.6,-4.8],[2.1,-3],[1.9,0],[1.2,3],[.45,5.4],[.45,6.2],[0,6.2]].map(([o,a])=>new at(o,a)),22),e),i=new lt(new $e(.62,.62,.5,18),new ye({color:11570492,metalness:.9,roughness:.35}));i.position.y=5.2,t.add(n,i),t.rotation.x=Math.PI;let r=new Pt;return r.add(t),r}worldGun(t){let e=this.wg=this.wg||{};if(!e[t]){let r=this.gun(t),o=r.userData,a=new Gt,l=[],c=[],h=[],m=new P,f=new te,u=new Gt;r.updateMatrixWorld(!0),a.copy(r.matrixWorld).invert();let d=_=>{if(_.userData.avg)return _.userData.avg;let M=_.map&&_.map.image&&_.map.image.data,b=_.color.clone();if(M){let w=0,y=0,v=0,T=0;for(let R=0;R<M.length;R+=388)w+=M[R],y+=M[R+1],v+=M[R+2],T++;b.multiply(new Jt().setRGB(w/T/255,y/T/255,v/T/255,Fe))}return _.userData.avg=b},p=new Set([o.sil,o.gl]),g=_=>{if(p.has(_)||_.name==="hand")return;let M=_.geometry&&_.geometry.attributes,b=_.material;if(M&&M.position&&!b.transparent){let w=d(b),y=_.geometry.index,v=y?y.count:M.position.count;u.multiplyMatrices(a,_.matrixWorld),f.getNormalMatrix(u);for(let T=0;T<v;T++){let R=y?y.getX(T):T;m.fromBufferAttribute(M.position,R).applyMatrix4(u),l.push(m.x,m.y,m.z),m.fromBufferAttribute(M.normal,R).applyMatrix3(f).normalize(),c.push(m.x,m.y,m.z),h.push(w.r*(M.color?M.color.getX(R):1),w.g*(M.color?M.color.getY(R):1),w.b*(M.color?M.color.getZ(R):1))}}_.children.forEach(g)};g(r);let x=new ne;x.setAttribute("position",new Ft(l,3)),x.setAttribute("normal",new Ft(c,3)),x.setAttribute("color",new Ft(h,3)),e[t]=x}let n=new lt(e[t],this.wgm=this.wgm||new ye({vertexColors:!0,roughness:.48,metalness:.55}));n.frustumCulled=!1;let i=new Pt;return i.add(n),i}prep(t){let e=t.filter(i=>Oc[i]),n=()=>{e.length?(this.gun(e.shift()),setTimeout(n,30)):this.nade(0)};n()}nade(t,e="hand"){let n=this.nades[e];for(;n.length<=t;){let i=n.length?n[0].clone():(e==="hand"?Su:e==="gl"?Tu:bu)(this.m);i.scale.setScalar(e==="rocket"?.013:.019),i.visible=!1,this.w3.add(i),n.push(i),n.length===1&&this.r.compile(this.w3,this.wc)}return n[t]}async prepFoes(){if(this.foesOk)return;let t=(i,r)=>{let o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);r.forEach(([h,m])=>l.addColorStop(h,m)),a.fillStyle=l,a.beginPath();for(let h=0;h<=40;h++){let m=h/40*Math.PI*2,f=i?52+Math.sin(m*5)*5+Math.sin(m*9+1)*6:64;a.lineTo(64+Math.cos(m)*f,64+Math.sin(m)*f)}a.fill();let c=new In(o);return c.colorSpace=Fe,new Ke({map:c,transparent:!0,depthWrite:!1,toneMapped:!1})},e=t(1,[[0,"#050302"],[.7,"#080504"],[.86,"#2a1e14"],[1,"#3a2c1c"]]),n=t(0,[[0,"rgba(0,0,0,.62)"],[.5,"rgba(0,0,0,.4)"],[1,"rgba(0,0,0,0)"]]);for(let i=0;i<12;i++){let r=new lt(new xn(1.3,1.3),i<6?e.clone():n.clone());r.position.z=i<6?.004:.006,r.material.clippingPlanes=r.cut=this.cuts(),r.renderOrder=-1,r.visible=!1,this.w3.add(r),this.holes.push(r)}for(let i of["zombie","monster","soldier"]){let r=await Z0(i);this.bodies=this.bodies||{},this.bodies[i]=r,this.foes[i]=[];for(let o=0;o<2;o++)this.body(i);await new Promise(o=>setTimeout(o,20))}for(let i=0;i<4;i++){let r=K0();r.material.clippingPlanes=r.cut=this.cuts(),r.visible=!1,this.w3.add(r),this.covers.push(r)}this.bodies.brute=this.bodies.zombie,this.foes.brute=[],this.body("brute"),this.wild={toad:[],crawl:[],bat:[],ptero:[],worm:[],centi:[],ghost:[],skull:[]};for(let i in this.wild)this.beast(i),await new Promise(r=>setTimeout(r,10));this.gen=tp(),this.w3.add(this.gen),this.loot={med:[Iu("med")],ammo:[Iu("ammo")]};for(let i in this.loot)this.loot[i][0].visible=!1,this.w3.add(this.loot[i][0]);this.spider=new na,this.w3.add(this.casts(this.spider.root)),this.w3.environmentRotation.x=Math.PI/2,this.spider.root.visible=!0;for(let i in this.foes)this.foes[i][0].root.visible=!0;for(let i in this.wild)this.wild[i][0].root.visible=!0;for(let i of["toad","bat","crawl","centi","worm","skull","ghost"])this.beast(i).root.visible=!0,await new Promise(r=>setTimeout(r,10));for(let i in this.nades)this.nade(0,i).visible=!0;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!0;this.gen.visible=!0;for(let i in this.loot)this.loot[i][0].visible=!0;try{this.warm()}catch(i){console.warn("\u043F\u0440\u043E\u0433\u0440\u0435\u0432: "+i)}for(let i in this.nades)for(let r of this.nades[i])r.visible=!1;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!1;for(let i in this.loot)this.loot[i][0].visible=!1;for(let i in this.wild)for(let r of this.wild[i])r.root.visible=!1;this.gen.visible=!1,this.props=!0;for(let i in this.foes)this.foes[i][0].root.visible=!1;this.spider.root.visible=!1,this.foesOk=!0}warm(){let t=this.wc;t.aspect=1,t.position.set(0,0,1.4),t.up.set(0,0,1),t.lookAt(0,3,1),t.updateProjectionMatrix(),this.fx.warm(t),this.r.clear();let e=this.flash,n=e.visible,i=this.shells.map(a=>a.visible);e.visible=!0;let r=[],o=this.arms&&this.arms.R?[this.arms.R,this.arms.L]:[];for(let a of o)a.visible=!0,a.traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of window.ARSENAL&&ARSENAL.kit||[])Oc[a]&&this.gun(a);for(let a in this.g)this.g[a].visible=!0,this.g[a].traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of this.shells)a.visible=!0,a.frustumCulled=!1;this.r.render(this.s,this.c);for(let a of r)a.frustumCulled=!0;for(let a in this.g)this.g[a].visible=!1;e.visible=n,this.shells.forEach((a,l)=>{a.visible=i[l]}),this.r.clear()}body(t){let e=t==="brute"?new Ic(this.bodies[t]):new zr(t,this.bodies[t]);return(t==="zombie"||t==="monster")&&(e.dm=W0(e,t,this.foes[t].length)),e.mat.clippingPlanes=e.o.material[1].clippingPlanes=e.cut=this.cuts(),e.dm&&(e.dm.clippingPlanes=e.cut),e.st&&(e.st.clippingPlanes=e.glow.clippingPlanes=e.cut),this.w3.add(this.casts(e.root)),this.foes[t].push(e),e}beast(t){let e=t==="toad"?new Cc:t==="crawl"?new na(.42,1):t==="worm"?new Pc:t==="centi"?new Lc:t==="ghost"?new Dc:t==="skull"?new Nc:new Rc(t);return e.cut&&(e.pl=this.cuts(),e.cut(e.pl)),this.w3.add(this.casts(e.root)),this.wild[t].push(e),e}drawProps(t){let e=t.on&&t.gen?t.gen():null;if(this.gen.visible=!!e,e){this.gen.position.set(e.x,e.y,0),this.gen.rotation.z=Math.atan2(e.y,e.x)+Math.PI/2+.35;let i=e.hp>0,r=i?.0025:0;this.gen.body.position.set((Math.random()-.5)*r,0,(Math.random()-.5)*r),this.gen.lamp.material.color.setHex(i?e.hp>e.max*.3?4259680:16724e3:2101264),this.gen.body.material.color.setScalar(i?1:.35)}let n={med:0,ammo:0};for(let i of t.on&&t.loot?t.loot:[]){let r=this.loot[i.k],o=n[i.k]++;if(!r[o]){if(o>5)continue;r.push(r[0].clone()),this.w3.add(r[o])}let a=r[o],l=14-(t.T-i.t);a.visible=l>3||t.T*5%1>.4,a.position.set(i.x,i.y,.2+.03*Math.sin(t.T*3+i.id)),a.rotation.z=Math.atan2(i.y,i.x)+Math.PI/2+.5*Math.sin(t.T*1.2+i.id)}for(let i in n)for(let r=n[i];r<this.loot[i].length;r++)this.loot[i][r].visible=!1}cuts(){return Array.from({length:5},()=>new Rn(new P(0,0,1),1e3))}cutBy(t,e,n){t[0].normal.set(0,0,1),t[0].constant=-e;for(let i=0;i<4;i++){let r=t[i+1];n?(r.normal.set(...n.pl[i]),r.constant=-1.4*n.pl[i][2]):(r.normal.set(0,0,1),r.constant=1e3)}}drawFoes(t){this.drawProps(t);let e=new Set,n={toad:0,crawl:0,bat:0,ptero:0,worm:0,centi:0,ghost:0,skull:0},i=0,r=0,o=6;for(let a of this.holes)a.visible=!1;for(let a of this.covers)a.visible=!1;this.spider.root.visible=!1;for(let a of t.on?t.foes:[]){if(a.kind==="spider"){a.Q&&this.spider.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2));continue}if(this.wild[a.kind]){if(!a.Q)continue;let u=this.wild[a.kind],d=u[n[a.kind]]||(u.length<8?this.beast(a.kind):null);if(!d)continue;n[a.kind]++,d.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2)),d.pl&&this.cutBy(d.pl,a.far||a.kind==="worm"||a.s==="rise"&&!a.roof?a.base||0:-9,a.far?t.win:null);let p=this.holes[o];if(o<12&&!a.roof){o++;let g=Math.max(0,a.z),x=a.kind==="ptero"?1.6:.62;p.visible=!0,p.position.set(a.x,a.y,(a.base||0)+.006),this.cutBy(p.cut,-9,a.far?t.win:null),p.material.opacity=(this.shadowNow?.35:.75)*Math.max(.12,1-g/3.2)*Math.max(0,1-(a.sink||0)*3),p.scale.setScalar(x*(a.k||1))}continue}if(!a.P)continue;let l=this.byId.get(a.id);if(!l||!l.root){if(l=this.foes[a.kind].find(u=>!e.has(u)&&![...this.byId.entries()].some(([d,p])=>p===u&&t.foes.some(g=>g.id===d))),!l&&this.foes[a.kind].length<6&&(l=this.body(a.kind)),!l)continue;this.byId.set(a.id,l),l.tone.value.setScalar(a.tone),a.kind==="soldier"&&l.arm(this.worldGun(a.gun),J0[a.gun])}e.add(l),l.root.visible=!0,l.hurt.value=a.kind==="brute"?Math.max(0,1-(t.T-a.flinch)/.2)*(t.WD.open(a)?.6:0):Math.max(0,1-(t.T-a.t0)/.2)*(a.s==="hurt"?.55:0),l.tilt=a.s==="die"?-1.2*Math.min(1,t.T-a.t0):-.05*a.kick;let c=a.k||1,h=a.base||0,m=a.far?t.win:null;if(l.set(a.P,a.x,a.y,h-(a.sink||0),a.yaw),l.root.scale.setScalar(c),this.cutBy(l.cut,h,m),l.look&&l.look(t.T,t.WD.open(a)),a.kind==="soldier"){let u=this.covers[i++];if(u){let d=[-a.x/(a.r||1),-a.y/(a.r||1)],p=a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur):a.s==="die"?Math.max(0,1-(a.sink||0)*3):1;u.visible=!0,u.position.set(a.x+d[0]*.62*c,a.y+d[1]*.62*c,h-.9*c*(1-p*p*(3-2*p))),u.scale.setScalar(c),this.cutBy(u.cut,h,m),u.rotation.z=Math.atan2(d[1],d[0])-Math.PI/2}}else{a.s==="rise"&&(a.hole=[a.x,a.y,t.T,h]);let u=a.hole?a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur*4):Math.max(0,1-(t.T-a.hole[2])/2.5):0,d=this.holes[r];u>0&&r<6&&(r++,d.visible=!0,d.position.x=a.hole[0],d.position.y=a.hole[1],d.rotation.z=a.id,d.material.opacity=u,d.scale.setScalar((.5+.5*u)*c),d.position.z=a.hole[3]+.004,this.cutBy(d.cut,-9,m))}let f=this.holes[o];o<12&&a.s!=="rise"&&(o++,f.visible=!0,f.position.x=a.x,f.position.y=a.y,f.position.z=h+.006,this.cutBy(f.cut,-9,m),f.material.opacity=(this.shadowNow?.45:.9)*Math.max(0,1-(a.sink||0)*3),f.scale.setScalar((a.kind==="monster"||a.s==="die"?1.25:.8)*c))}for(let a in n)for(let l=n[a];l<this.wild[a].length;l++)this.wild[a][l].root.visible=!1;for(let a in this.foes)for(let l of this.foes[a])e.has(l)||(l.root.visible=!1);for(let a of[...this.byId.keys()])t.foes.some(l=>l.id===a)||this.byId.delete(a)}spark(){let e=document.createElement("canvas");e.width=e.height=192;let n=e.getContext("2d"),i=192/2;n.globalCompositeOperation="lighter";let r=(a,l)=>{let c=n.createRadialGradient(0,0,0,0,0,a);l.forEach(([h,m])=>c.addColorStop(h,m)),n.fillStyle=c,n.fillRect(-a,-a,2*a,2*a)};[[0,.95,.2],[.9,.62,.26],[1.75,.85,.17],[2.7,.55,.3],[3.5,.9,.2],[4.3,.5,.28],[5.3,.75,.22]].forEach(([a,l,c])=>{n.save(),n.translate(i+Math.cos(a)*i*l*.4,i+Math.sin(a)*i*l*.4),n.rotate(a),n.scale(1,c),r(i*l*.58,[[0,"rgba(255,214,130,.75)"],[.35,"rgba(255,150,50,.42)"],[1,"rgba(255,70,0,0)"]]),n.restore()}),n.translate(i,i),r(i*.95,[[0,"rgba(255,170,80,.4)"],[.4,"rgba(255,120,40,.13)"],[1,"rgba(255,80,0,0)"]]),r(i*.36,[[0,"rgba(255,255,245,1)"],[.45,"rgba(255,240,190,.85)"],[1,"rgba(255,190,90,0)"]]);let o=new lt(new xn(1,1),new Ke({map:new In(e),transparent:!0,blending:Is,depthWrite:!1,toneMapped:!1}));return o.visible=!1,o}level(t){if(this.lv===t)return;this.lv=t,this.fx.bloom=t>=2,this.fx.cheap=!1,this.fx.most=[8,10,24,40][t];let e=t>=3;if(!this.floorS){this.shadowOn=e;let n=this.wl;e&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=Al,n.castShadow=!0,n.position.set(2.4,3.4,9),n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:16}),n.shadow.bias=-8e-4,n.shadow.normalBias=.02,n.shadow.radius=5),this.floorS=new lt(new xn(13,13),new Eo({opacity:.46})),this.floorS.position.z=.003,this.floorS.receiveShadow=!0,this.floorS.visible=e,this.floorS.renderOrder=-2,this.w3.add(this.floorS)}this.shadowOn&&(this.shadowNow=e,this.floorS.visible=e,this.r.shadowMap.autoUpdate=e)}casts(t){return this.lv<2&&t.traverse(e=>{if(e.isMesh)for(let n of[].concat(e.material))n.clearcoat&&(n.clearcoat=0)}),this.shadowOn&&t.traverse(e=>{e.isMesh&&e.geometry.attributes.position.count>120&&(e.castShadow=!0)}),t}timer(t){let e=this.r.getContext();this.tq===void 0&&(this.tq=e.getExtension("EXT_disjoint_timer_query_webgl2")||null,this.ql=[],this.qn=0);let n=this.tq;if(!n)return;if(t){if(this.qn++%4||this.ql.length>3)return;let r=e.createQuery();e.beginQuery(n.TIME_ELAPSED_EXT,r),this.qo=r;return}this.qo&&(e.endQuery(n.TIME_ELAPSED_EXT),this.ql.push(this.qo),this.qo=null);let i=this.ql[0];if(i&&e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)){if(this.ql.shift(),!e.getParameter(n.GPU_DISJOINT_EXT)){let r=e.getQueryParameter(i,e.QUERY_RESULT)/1e6;r>0&&r<400&&(this.gpu=this.gpu?this.gpu+(r-this.gpu)*.15:r)}e.deleteQuery(i)}}size(t,e,n){this.w===t&&this.h===e&&this.d===n||(Object.assign(this,{w:t,h:e,d:n}),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.c.aspect=t/e,this.c.updateProjectionMatrix())}room(t){let e=this.rc||(this.rc=Object.assign(document.createElement("canvas"),{width:8,height:8})),n=e.getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,8,8);let i=n.getImageData(0,0,8,8).data,r=0,o=0,a=0;for(let h=0;h<256;h+=4)r+=i[h],o+=i[h+1],a+=i[h+2];let l=(r+o+a)/3/64/255;if(l<.004)return;let c=1/(16320*l);this.want={l:cn(.55,1.75,Math.min(1,l*1.35)),c:[cn(1,r*c,.35),cn(1,o*c,.35),cn(1,a*c,.35)]}}catch{}}eject(t,e){let n=this.shells.find(r=>r.userData.k===t&&r.userData.t>.7);if(!n)return;n.userData.t=0,n.visible=!0,n.position.copy(e.localToWorld(e.userData.port.clone())),n.quaternion.copy(e.quaternion);let i=()=>Math.random();n.userData.v=new P(70+i()*35,62+i()*30,14+i()*22),n.userData.w=new P(i()*20,14+i()*22,i()*12)}frame(t){if(this.broken)throw new Error(this.broken);let e=performance.now();this.r.info.autoReset=!1,this.r.info.reset(),this.timer(!0);let n=Math.max(.001,Math.min(.05,(t.now-this.last)/1e3||.016));this.last=t.now;let i=t.shown,r=this.gun(i),o=r.userData,a=ap[i],[l,c,h,m]=lp[i];for(let Y in this.g)this.g[Y].visible=Y===i;this.aim=cn(this.aim,t.aiming&&t.reload<0&&t.drop<.05?1:0,1-Math.exp(-n*16));let f=We(this.aim);t.shotAt!==this.shot&&t.shotAt>0&&(this.shot=t.shotAt,this.at=t.now,this.roll=Math.random()-.5,o.brass&&!o.bolt&&this.eject(i,r),this.late=o.bolt,this.flash.rotation.z=Math.random()*6,this.flash.userData.s=.8+Math.random()*.5);let u=t.now-(this.at||-1e9),d=u<30?u/30:Math.exp(-(u-30)/c),p=t.reload,g=(p<0?0:We(p/.14)*(1-We((p-.86)/.14)))+((i==="rifle"||i==="ak")&&p<0?We(((t.now-t.glAt)/1e3-.12)/.3)*(1-We(((t.now-t.glAt)/1e3-1.1)/.3))*.8:0),x=1-f*.85,_=t.now/1e3;this.dipTo!==void 0&&(g=this.dipTo);let M=a.hip,b=[a.aim[0],a.aim[1]-o.sight,a.aim[2]],w=Math.sin(_*1.1)*.12*x,y=Math.sin(_*2.2)*.1*x,v=Math.min(1,this.w/this.h/1.75);r.position.set(cn(M[0]*v,b[0],f)+w-g*2.4+d*this.roll*.4,cn(M[1],b[1],f)+y+g*(Du[i]===void 0?5:Du[i])-t.drop*24+d*.35*l,cn(M[2],b[2],f)+d*2.6*l-g*2),r.rotation.set(cn(M[3],0,f)+d*cn(.15,.06,f)*l+g*.34-t.drop*.9,cn(M[4],0,f)+d*this.roll*.03+g*.25,cn(M[5],0,f)+d*this.roll*.06-g*.55+t.drop*.25);let T=u<28?u/28:u<95?1-(u-28)/67:0,R=i==="pistol"&&(t.ammo===0||p>=0&&this.dry);if(p<0&&(this.dry=t.ammo===0),o.bolt&&(T=0),R&&u>28&&p<.88&&(T=1),p>=0&&!R&&(T=Math.max(T,p>.76&&p<.92?Math.sin((p-.76)/.16*Math.PI):0)),o.bolt){let Y=p>=0?(p-.72)*5e3:u-330,rt=We(Y/110)*(1-We((Y-760)/110));o.slide.rotation.z=rt*1.05,T=We((Y-100)/200)*(1-We((Y-480)/240)),p<0&&this.late&&Y>260&&Y<700&&(this.late=!1,this.eject(i,r))}if(o.mags){let Y=(GUNS[i]||{}).mag||30,rt=Y>74?"75":Y>59?"60":Y>44?"45":"30";if(this.magId!==rt){this.magId=rt;for(let vt in o.mags)o.mags[vt].visible=vt===rt}}o.gl&&(o.gl.visible=!!(t.arms&&t.arms.gl));let S=o.sil&&GUNS[i]&&GUNS[i].sil;if(o.sil&&(o.sil.visible=!!S),o.revolver){let Y=6-t.ammo;this.cyl=cn(this.cyl||0,Y*Math.PI/3+(p>=0?p*Math.PI*4:0),1-Math.exp(-n*22)),o.cyl.rotation.z=this.cyl,o.slide.rotation.x=u<40?.1:u<260?cn(.1,.62,We((u-60)/200)):.62}else if(o.bow){let Y=p<0?t.ammo>0?1:0:We((p-.25)/.45),rt=cn(-21,-2.6,Y);o.str.children.forEach(vt=>{let ft=vt.userData.x*22.4,Ot=-ft,Ee=rt+21.8,Xt=Math.hypot(Ot,Ee,1);vt.position.set(ft/2,.1,(rt-21.8)/2),vt.scale.set(1,Xt,1),vt.quaternion.setFromUnitVectors(new P(0,1,0),new P(Ot/Xt,1/Xt,Ee/Xt))})}else if(o.knife){let Y=(t.now-(t.swing||-1e9))/400,rt=Y>=0&&Y<1,vt=rt?We(Y/.2)*(1-We((Y-.2)/.16)):0,ft=rt?We((Y-.2)/.26)*(1-We((Y-.6)/.4)):0;r.position.x+=vt*3.5-ft*13,r.position.y+=vt*5+ft*4.6,r.position.z+=vt*1.5-ft*10,r.rotation.x+=vt*.35-ft*.62,r.rotation.y+=ft*.5-vt*.35,r.rotation.z+=ft*1.15-vt*.3}else o.flint||(o.slide.position.z=T*o.travel);let C=o.mag,D=0;if(C.visible=!0,o.flint)this.ram(o,p,u,t.ammo);else if(o.bow||o.rocket)C.visible=p<0?t.ammo>0:p>(o.rocket?.4:.74),C.position.copy(this.home[i]),p>=0&&(C.position.z+=(1-We((p-(o.rocket?.4:.74))/.22))*(o.rocket?-46:-20));else if(!(o.revolver||o.knife)){if(C.rotation.set(0,0,0),p>.12&&p<.42){let Y=(p-.12)/.3;D=Y*Y*(i==="pistol"?24:46),C.rotation.set(Y*.5,0,Y*.4),C.visible=Y<.97}else p>=.42&&p<.72&&(D=(1-We((p-.42)/.28))*26);C.position.copy(this.home[i]).addScaledVector(o.magDir,D)}r.updateMatrixWorld(!0);let L=r.localToWorld(new P(0,0,o.muzzle-1)),U=this.flash,z=u<48&&h>0&&!S;U.visible=z,this.fire.intensity=z?m*(1-u/60):0,z&&(U.position.copy(L),U.scale.setScalar(h*U.userData.s*(.7+u/90)*cn(1,.6,f)),U.quaternion.copy(this.c.quaternion),U.rotateZ(this.roll*6),this.fire.position.copy(L).add(new P(0,2.5,3)));for(let Y of this.shells){let rt=Y.userData;if(rt.t>.7){Y.visible=!1;continue}rt.t+=n,rt.v.y-=380*n,Y.position.addScaledVector(rt.v,n),Y.rotation.x+=rt.w.x*n,Y.rotation.y+=rt.w.y*n,Y.rotation.z+=rt.w.z*n}if(t.video&&(!this.want||t.now-this.roomAt>1500&&!this.fx.live)&&(this.roomAt=t.now,this.room(t.video)),this.want){let Y=this.want,rt=1-Math.exp(-n*3);this.lit=cn(this.lit||1,Y.l,rt),this.s.environmentIntensity=this.lit*1.25,this.sun.intensity=this.lit*2,this.sun.color.setRGB(...Y.c)}r.visible=!0,this.arms.frame(i,r,o,t,p,u,n),this.r.clear();let k=t.arms,B=0,$={hand:0,gl:0,rocket:0},X=k&&k.cam&&k.camp&&this.foesOk&&k.camp.on;if(k&&k.cam)for(let Y of k.nades){B++;let rt=this.nade($[Y.k||"hand"]++,Y.k||"hand");rt.position.set(...Y.at),rt.quaternion.set(...Y.q),rt.visible=!0}for(let Y in $)for(let rt=$[Y];rt<this.nades[Y].length;rt++)this.nades[Y][rt].visible=!1;X?this.drawFoes(k.camp):this.foesOk&&this.drawFoes({foes:[],on:!1});let tt=k&&k.light||{dark:0,torch:0},dt=1-.93*tt.dark,mt=k&&k.cam&&this.fx.step(t.now,n,k,X?k.camp:null,Math.min(1,.3+.45*(this.lit||1))*dt);if(B||X||mt){let Y=k.cam,rt=this.wc;rt.fov=Math.atan(this.h/2/Y.f)*360/Math.PI,rt.aspect=this.w/this.h,rt.updateProjectionMatrix(),rt.position.set(0,0,Y.eye),rt.quaternion.setFromRotationMatrix(new Gt().makeBasis(new P(...Y.right),new P(...Y.up),new P(...Y.fwd).negate())),this.w3.environmentIntensity=(this.lit||1)*1.3*dt,this.wl.intensity=2.2*dt;let vt=this.fx.spot;vt.intensity=tt.torch?26:0,tt.torch&&(vt.position.set(0,0,Y.eye-.12),vt.target.position.set(Y.fwd[0]*5,Y.fwd[1]*5,Y.eye+Y.fwd[2]*5)),this.r.render(this.w3,rt),mt&&this.fx.render(rt,this.w*this.d,this.h*this.d),this.r.clearDepth()}dt<1?(this.s.environmentIntensity*=dt+.12,this.sun.intensity*=dt):this.dimmed&&(this.s.environmentIntensity=(this.lit||1)*1.25,this.sun.intensity=(this.lit||1)*2),this.dimmed=dt<1,r.visible=!t.scoped,this.r.render(this.s,this.c);let kt=L.project(this.c);this.muz=[(kt.x+1)/2*this.w,(1-kt.y)/2*this.h],this.timer(!1),this.calls=this.r.info.render.calls,this.tris=this.r.info.render.triangles;let K=performance.now()-e;this.cpu=this.cpu?this.cpu+(K-this.cpu)*.1:K}ram(t,e,n,i){let r=t.mag,o=this.home.flint;r.rotation.set(0,0,0),r.position.copy(o);let a=.95,l=i>0?0:1;if(n<60&&(l=Math.min(1,n/35)),e>=0){l=1-We((e-.92)/.05);let c=We((e-.3)/.08)*(1-We((e-.84)/.07));if(c>0){let h=(e-.4)/.42,m=h>0&&h<1?Math.abs(Math.sin(h*Math.PI*4))*(.55+.45*Math.min(1,h*1.5)):0;r.position.set(0,cn(o.y,0,We(c*1.6-.6)),o.z-c*27+m*21)}}t.slide.rotation.x=-l*a+.12,t.friz.rotation.x=-(e>=0&&e<.9||n<5e3&&i===0?1:0)*.9}};function Uu(){let s=window.drawGun,t=document.createElement("canvas"),e=window.ARSENAL&&ARSENAL.camp,n=!e&&document.getElementById("boom")||document.getElementById("cam");t.id="gun3d",t.style.cssText="pointer-events:none;display:none",n.after(t);let i,r=0,o=0,a=()=>window.ARSENAL&&ARSENAL.level?ARSENAL.level():2,l=()=>Math.min(window.devicePixelRatio||1,[1,1,1.5,2][a()]),c=1,h=l(),m=16.7,f=0,u=0,d=0,p=_=>{let M=window.ARSENAL||{},b=_-o;if(o&&b>0&&b<250&&(m+=(b-m)*.08),o=_,window.GUNS3D_SOFT||_-f<500)return;f=_;let w=16.7*(M.every||1),y=i.gpu||0,v=(M.heat||0)>=2,T=v?.8:1;if(m>w*1.17||y>14.5*(M.every||1)){if(u=0,c>.61)c=Math.max(.6,c-(m>w*1.5?.2:.1)),m=w;else if(++d>6&&(d=0,M.lower&&M.lower())){if(!i)return;c=1,m=w}}else d=0,c>T?c=T:m<w*1.06&&(!y||y<10.5)&&c<T?++u>7&&(u=0,c=Math.min(T,c+.1)):u=0;let S=Math.round(l()*c*100)/100;S!==h&&(h=S),i.scale=c},g=_=>{console.warn("3D-\u043E\u0440\u0443\u0436\u0438\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E: "+_),window.guns3d="off: "+_,drawGun=s,t.remove(),window.guns3dStop=null;try{i&&i.r.dispose()}catch{}i=null};try{i=new Nu(t)}catch(_){g(_.message||_);return}t.addEventListener("webglcontextlost",_=>{_.preventDefault(),g("\u0433\u0440\u0430\u0444\u0438\u043A\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430")}),i.level(a()),window.guns3d="on",window.guns3dView=i,window.guns3dStop=g;let x=window.ARSENAL;x?i.prep(x.kit):i.prep(["pistol","rifle"]),drawGun=_=>{let M=switchPose(_),b=reloadUntil?Math.max(0,Math.min(1,1-(reloadUntil-_)/GUNS[reloadGun].reload)):-1;r=_,t.style.display&&(t.style.display="",o=0),i.level(a()),i.size(W,H,h);try{i.frame({now:_,gun,shown:M.gun||gun,drop:M.drop,reload:b,aiming,ammo:ammo[M.gun||gun],shotAt:lastShot,arms:window.ARSENAL,swing:window.ARSENAL&&ARSENAL.swing?ARSENAL.swing():0,nadeAt:window.ARSENAL&&ARSENAL.nadeAt?ARSENAL.nadeAt():-1e9,glAt:window.ARSENAL&&ARSENAL.glAt?ARSENAL.glAt():-1e9,scoped:window.ARSENAL&&ARSENAL.scoped,video:window.EYE?window.CAMERA_STILL||null:video.readyState>1?video:null})}catch(w){g(w.message||w);return}p(_)},(function _(M){i&&(M-r>150&&!t.style.display&&(t.style.display="none"),requestAnimationFrame(_))})(0)}/[?&]soft/.test(location.search)&&(window.GUNS3D_SOFT=1);window.guns3dAgain=()=>{window.guns3d==="on"&&(guns3dStop("\u0434\u0440\u0443\u0433\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C"),Uu())};window.guns3dStart=()=>{window.guns3d!=="on"&&Uu()};typeof drawGun=="function"&&setTimeout(()=>{window.ARSENAL&&ARSENAL.lite?window.guns3d="off: \u043B\u0451\u0433\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430":Uu()},250);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
