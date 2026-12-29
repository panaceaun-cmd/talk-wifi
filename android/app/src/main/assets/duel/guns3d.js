(()=>{var _d=0,ph=1,vd=2;var bo=1,dl=2,mr=3,ji=0,tn=1,Ue=2,ys=0,gr=1,Ms=2,mh=3,gh=4,fl=5;var Ss=100,yd=101,Md=102,Sd=103,bd=104,Td=200,To=201,wd=202,Ad=203,xh=204,xr=205,Ed=206,Cd=207,Rd=208,Id=209,Pd=210,Ld=211,Dd=212,Nd=213,Ud=214,Ia=0,Pa=1,La=2,Ks=3,Da=4,Na=5,Ua=6,Fa=7,pl=0,Fd=1,Od=2,Nn=0,_h=1,vh=2,yh=3,wo=4,Mh=5,Sh=6,bh=7,th="attached",Bd="detached",Th=300,Oi=301,ts=302,Ao=303,Eo=304,Qn=1e3,ui=1001,Oa=1002,Be=1003,ml=1004;var wh=1005;var je=1006,zd=1007;var Bi=1008;var on=1009,Ah=1010,Eh=1011,_r=1012,gl=1013,ti=1014,gn=1015,bn=1016,xl=1017,_l=1018,bs=1020,Ch=35902,Rh=35899,Ih=1021,Ph=1022,Vn=1023,di=1026,xi=1027,vr=1028,vl=1029,es=1030,yl=1031;var Ml=1033,Co=33776,Ro=33777,Io=33778,Po=33779,Sl=35840,bl=35841,Tl=35842,wl=35843,Al=36196,El=37492,Cl=37496,Rl=37488,Il=37489,Lo=37490,Pl=37491,Ll=37808,Dl=37809,Nl=37810,Ul=37811,Fl=37812,Ol=37813,Bl=37814,zl=37815,kl=37816,Gl=37817,Vl=37818,Hl=37819,Wl=37820,ql=37821,Xl=36492,Yl=36494,Zl=36495,Jl=36283,Kl=36284,Do=36285,$l=36286;var Yr=2300,Ba=2301,Ca=2302,eh=2303,nh=2400,ih=2401,sh=2402;var kd=3200;var No=0,Gd=1,zi="",Ne="srgb",Zr="srgb-linear",Jr="linear",Te="srgb";var Ra=7680;var Vd=519,Hd=512,Wd=513,qd=514,Lh=515,Xd=516,Yd=517,Dh=518,Nh=519,Uh=35044;var Fh="300 es",On=2e3,$s=2001;function Op(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Bp.Float16Array=Float16Array);function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Zd(){let s=Kr("canvas");return s.style.display="block",s}var Au={},Qs=null;function $r(...s){let t="THREE."+s.shift();Qs?Qs("log",t,...s):console.log(t,...s)}function Jd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function qt(...s){s=Jd(s);let t="THREE."+s.shift();if(Qs)Qs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Jt(...s){s=Jd(s);let t="THREE."+s.shift();if(Qs)Qs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Bn(...s){let t=s.join(" ");t in Au||(Au[t]=!0,qt(...s))}function Kd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var $d={[Ia]:Ia,[La]:Ua,[Da]:Da,[Ks]:Na,[Pa]:Pa,[Ua]:La,[Fa]:Fa,[Na]:Ks},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,Qr=180/Math.PI;function ki(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[s&255]+fn[s>>8&255]+fn[s>>16&255]+fn[s>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function kp(s,t){return(s%t+t)%t}function Tc(s,t,e){return(1-e)*s+e*t}function Ql(s){return Math.pow(2,Math.floor(Math.log2(s)))}function jl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qd(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function jd(s,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return s;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Vh=class Vh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vh.prototype.isVector2=!0;var rt=Vh,De=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],m=n[i+3],d=r[o+0],f=r[o+1],u=r[o+2],p=r[o+3];if(m!==p||l!==d||c!==f||h!==u){let g=l*d+c*f+h*u+m*p;g<0&&(d=-d,f=-f,u=-u,p=-p,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);x=Math.sin(x*_)/b,a=Math.sin(a*_)/b,l=l*x+d*a,c=c*x+f*a,h=h*x+u*a,m=m*x+p*a}else{l=l*x+d*a,c=c*x+f*a,h=h*x+u*a,m=m*x+p*a;let _=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=_,c*=_,h*=_,m*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],m=r[o],d=r[o+1],f=r[o+2],u=r[o+3];return t[e]=a*u+h*m+l*f-c*d,t[e+1]=l*u+h*d+c*m-a*f,t[e+2]=c*u+h*f+a*d-l*m,t[e+3]=h*u-a*m-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),m=a(r/2),d=l(n/2),f=l(i/2),u=l(r/2);switch(o){case"XYZ":this._x=d*h*m+c*f*u,this._y=c*f*m-d*h*u,this._z=c*h*u+d*f*m,this._w=c*h*m-d*f*u;break;case"YXZ":this._x=d*h*m+c*f*u,this._y=c*f*m-d*h*u,this._z=c*h*u-d*f*m,this._w=c*h*m+d*f*u;break;case"ZXY":this._x=d*h*m-c*f*u,this._y=c*f*m+d*h*u,this._z=c*h*u+d*f*m,this._w=c*h*m-d*f*u;break;case"ZYX":this._x=d*h*m-c*f*u,this._y=c*f*m+d*h*u,this._z=c*h*u-d*f*m,this._w=c*h*m+d*f*u;break;case"YZX":this._x=d*h*m+c*f*u,this._y=c*f*m+d*h*u,this._z=c*h*u-d*f*m,this._w=c*h*m-d*f*u;break;case"XZY":this._x=d*h*m-c*f*u,this._y=c*f*m-d*h*u,this._z=c*h*u+d*f*m,this._w=c*h*m+d*f*u;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],m=e[10],d=n+a+m;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>m){let f=2*Math.sqrt(1+n-a-m);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>m){let f=2*Math.sqrt(1+a-n-m);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+m-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hh=class Hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),m=2*(r*n-o*e);return this.x=e+l*c+o*m-a*h,this.y=n+l*h+a*c-r*m,this.z=i+l*m+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hh.prototype.isVector3=!0;var P=Hh,wc=new P,Eu=new De,Wh=class Wh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],m=n[7],d=n[2],f=n[5],u=n[8],p=i[0],g=i[3],x=i[6],_=i[1],b=i[4],M=i[7],T=i[2],S=i[5],v=i[8];return r[0]=o*p+a*_+l*T,r[3]=o*g+a*b+l*S,r[6]=o*x+a*M+l*v,r[1]=c*p+h*_+m*T,r[4]=c*g+h*b+m*S,r[7]=c*x+h*M+m*v,r[2]=d*p+f*_+u*T,r[5]=d*g+f*b+u*S,r[8]=d*x+f*M+u*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=h*o-a*c,d=a*l-h*r,f=c*r-o*l,u=e*m+n*d+i*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/u;return t[0]=m*p,t[1]=(i*c-h*n)*p,t[2]=(a*n-i*o)*p,t[3]=d*p,t[4]=(h*e-i*l)*p,t[5]=(i*r-a*e)*p,t[6]=f*p,t[7]=(n*l-c*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Wh.prototype.isMatrix3=!0;var jt=Wh,Ac=new jt,Cu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gp(){let s={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?Jr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),s}var me=Gp();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ps,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Kr("canvas")),Ps.width=t.width,Ps.height=t.height;let i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ec(i[o].image)):r.push(Ec(i[o]))}else r=Ec(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ec(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var Hp=0,Cc=new P,Mn=class s extends fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ui,i=ui,r=je,o=Bi,a=Vn,l=on,c=s.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ki(),this.name="",this.source=new js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Th;Mn.DEFAULT_ANISOTROPY=1;var qh=class qh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],m=l[8],d=l[1],f=l[5],u=l[9],p=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(m-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(m+p)<.1&&Math.abs(u+g)<.1&&Math.abs(c+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(f+1)/2,T=(x+1)/2,S=(h+d)/4,v=(m+p)/4,y=(u+g)/4;return b>M&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=S/n,r=v/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=S/i,r=y/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=y/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-u)*(g-u)+(m-p)*(m-p)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-u)/_,this.y=(m-p)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qh.prototype.isVector4=!0;var ye=qh,ka=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new js(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tr=class extends Mn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ul=class ul{constructor(t,e,n,i,r,o,a,l,c,h,m,d,f,u,p,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,m,d,f,u,p,g)}set(t,e,n,i,r,o,a,l,c,h,m,d,f,u,p,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=m,x[14]=d,x[3]=f,x[7]=u,x[11]=p,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ul().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*m,u=a*h,p=a*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=f+u*c,e[5]=d-p*c,e[9]=-a*l,e[2]=p-d*c,e[6]=u+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*m,u=c*h,p=c*m;e[0]=d+p*a,e[4]=u*a-f,e[8]=o*c,e[1]=o*m,e[5]=o*h,e[9]=-a,e[2]=f*a-u,e[6]=p+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*m,u=c*h,p=c*m;e[0]=d-p*a,e[4]=-o*m,e[8]=u+f*a,e[1]=f+u*a,e[5]=o*h,e[9]=p-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*m,u=a*h,p=a*m;e[0]=l*h,e[4]=u*c-f,e[8]=d*c+p,e[1]=l*m,e[5]=p*c+d,e[9]=f*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,u=a*l,p=a*c;e[0]=l*h,e[4]=p-d*m,e[8]=u*m+f,e[1]=m,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*m+u,e[10]=d-p*m}else if(t.order==="XZY"){let d=o*l,f=o*c,u=a*l,p=a*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=d*m+p,e[5]=o*h,e[9]=f*m-u,e[2]=u*m-f,e[6]=a*h,e[10]=p*m+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,qp)}lookAt(t,e,n){let i=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Hi.crossVectors(n,En),Hi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Hi.crossVectors(n,En)),Hi.normalize(),Zo.crossVectors(En,Hi),i[0]=Hi.x,i[4]=Zo.x,i[8]=En.x,i[1]=Hi.y,i[5]=Zo.y,i[9]=En.y,i[2]=Hi.z,i[6]=Zo.z,i[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],m=n[5],d=n[9],f=n[13],u=n[2],p=n[6],g=n[10],x=n[14],_=n[3],b=n[7],M=n[11],T=n[15],S=i[0],v=i[4],y=i[8],C=i[12],w=i[1],I=i[5],N=i[9],L=i[13],U=i[2],B=i[6],k=i[10],z=i[14],$=i[3],X=i[7],Q=i[11],ht=i[15];return r[0]=o*S+a*w+l*U+c*$,r[4]=o*v+a*I+l*B+c*X,r[8]=o*y+a*N+l*k+c*Q,r[12]=o*C+a*L+l*z+c*ht,r[1]=h*S+m*w+d*U+f*$,r[5]=h*v+m*I+d*B+f*X,r[9]=h*y+m*N+d*k+f*Q,r[13]=h*C+m*L+d*z+f*ht,r[2]=u*S+p*w+g*U+x*$,r[6]=u*v+p*I+g*B+x*X,r[10]=u*y+p*N+g*k+x*Q,r[14]=u*C+p*L+g*z+x*ht,r[3]=_*S+b*w+M*U+T*$,r[7]=_*v+b*I+M*B+T*X,r[11]=_*y+b*N+M*k+T*Q,r[15]=_*C+b*L+M*z+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],m=t[6],d=t[10],f=t[14],u=t[3],p=t[7],g=t[11],x=t[15],_=l*f-c*d,b=a*f-c*m,M=a*d-l*m,T=o*f-c*h,S=o*d-l*h,v=o*m-a*h;return e*(p*_-g*b+x*M)-n*(u*_-g*T+x*S)+i*(u*b-p*T+x*v)-r*(u*M-p*S+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],m=t[9],d=t[10],f=t[11],u=t[12],p=t[13],g=t[14],x=t[15],_=e*a-n*o,b=e*l-i*o,M=e*c-r*o,T=n*l-i*a,S=n*c-r*a,v=i*c-r*l,y=h*p-m*u,C=h*g-d*u,w=h*x-f*u,I=m*g-d*p,N=m*x-f*p,L=d*x-f*g,U=_*L-b*N+M*I+T*w-S*C+v*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(a*L-l*N+c*I)*B,t[1]=(i*N-n*L-r*I)*B,t[2]=(p*v-g*S+x*T)*B,t[3]=(d*S-m*v-f*T)*B,t[4]=(l*w-o*L-c*C)*B,t[5]=(e*L-i*w+r*C)*B,t[6]=(g*M-u*v-x*b)*B,t[7]=(h*v-d*M+f*b)*B,t[8]=(o*N-a*w+c*y)*B,t[9]=(n*w-e*N-r*y)*B,t[10]=(u*S-p*M+x*_)*B,t[11]=(m*M-h*S-f*_)*B,t[12]=(a*C-o*I-l*y)*B,t[13]=(e*I-n*C+i*y)*B,t[14]=(p*b-u*T-g*_)*B,t[15]=(h*T-m*b+d*_)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,m=a+a,d=r*c,f=r*h,u=r*m,p=o*h,g=o*m,x=a*m,_=l*c,b=l*h,M=l*m,T=n.x,S=n.y,v=n.z;return i[0]=(1-(p+x))*T,i[1]=(f+M)*T,i[2]=(u-b)*T,i[3]=0,i[4]=(f-M)*S,i[5]=(1-(d+x))*S,i[6]=(g+_)*S,i[7]=0,i[8]=(u+b)*v,i[9]=(g-_)*v,i[10]=(1-(d+p))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ls.set(i[0],i[1],i[2]).length(),a=Ls.set(i[4],i[5],i[6]).length(),l=Ls.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,h=1/a,m=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=m,Zn.elements[9]*=m,Zn.elements[10]*=m,e.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=On,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),u,p;if(l)u=r/(o-r),p=o*r/(o-r);else if(a===On)u=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===$s)u=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=On,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),u,p;if(l)u=1/(o-r),p=o/(o-r);else if(a===On)u=-2/(o-r),p=-(o+r)/(o-r);else if(a===$s)u=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ul.prototype.isMatrix4=!0;var Bt=ul,Ls=new P,Zn=new Bt,Wp=new P(0,0,0),qp=new P(1,1,1),Hi=new P,Zo=new P,En=new P,Iu=new Bt,Pu=new De,zn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],m=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Lu=new P,Ds=new De,Ti=new Bt,Jo=new P,Lr=new P,Yp=new P,Zp=new De,Du=new P(1,0,0),Nu=new P(0,1,0),Uu=new P(0,0,1),Fu={type:"added"},Jp={type:"removed"},Ns={type:"childadded",child:null},Rc={type:"childremoved",child:null},Ic=!0,Pc=!0,Ze=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new zn,n=new De,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Bt},normalMatrix:{value:new jt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Pc,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jo.copy(t):Jo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Lr,Jo,this.up):Ti.lookAt(Jo,Lr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Rc.child=t,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Yp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),m=o(t.shapes),d=o(t.skeletons),f=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Pc=t}};Ze.DEFAULT_UP=new P(0,1,0);var Dt=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let p of t.hand.values()){let g=e.getJointPose(p,n),x=this._getHandJoint(c,p);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],d=h.position.distanceTo(m.position),f=.02,u=.005;c.inputState.pinching&&d>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function Lc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=me.workingColorSpace){if(t=kp(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lc(o,r,t+1/3),this.g=Lc(o,r,t),this.b=Lc(o,r,t-1/3)}return me.colorSpaceToWorking(this,i),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return me.workingToColorSpace(pn.copy(this),t),Math.round(ae(pn.r*255,0,255))*65536+Math.round(ae(pn.g*255,0,255))*256+Math.round(ae(pn.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(pn.copy(this),e);let n=pn.r,i=pn.g,r=pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=h<=.5?m/(o+a):m/(2-o-a),o){case n:l=(i-r)/m+(i<r?6:0);break;case i:l=(r-n)/m+2;break;case r:l=(n-i)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ne){me.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,i=pn.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(cs),Jn.s===0&&(Jn.h=cs.h),cs.s===0&&(cs.h=Jn.h);let n=Tc(Jn.h,cs.h,e),i=Tc(Jn.s,cs.s,e),r=Tc(Jn.l,cs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Xt;Xt.NAMES=tf;var kn=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new P,wi=new P,Dc=new P,Ai=new P,Us=new P,Fs=new P,Ou=new P,Nc=new P,Uc=new P,Fc=new P,Oc=new ye,Bc=new ye,zc=new ye,nr=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),wi.subVectors(n,e),Dc.subVectors(t,e);let o=Kn.dot(Kn),a=Kn.dot(wi),l=Kn.dot(Dc),c=wi.dot(wi),h=wi.dot(Dc),m=o*c-a*a;if(m===0)return r.set(0,0,0),null;let d=1/m,f=(c*l-a*h)*d,u=(o*h-a*l)*d;return r.set(1-f-u,u,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Oc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Oc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),wi.subVectors(t,e),Kn.cross(wi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Kn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Us.subVectors(i,n),Fs.subVectors(r,n),Nc.subVectors(t,n);let l=Us.dot(Nc),c=Fs.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,i);let h=Us.dot(Uc),m=Fs.dot(Uc);if(h>=0&&m<=h)return e.copy(i);let d=l*m-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Us,o);Fc.subVectors(t,r);let f=Us.dot(Fc),u=Fs.dot(Fc);if(u>=0&&f<=u)return e.copy(r);let p=f*c-l*u;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Fs,a);let g=h*u-f*m;if(g<=0&&m-h>=0&&f-u>=0)return Ou.subVectors(r,i),a=(m-h)/(m-h+(f-u)),e.copy(i).addScaledVector(Ou,a);let x=1/(g+p+d);return o=p*x,a=d*x,e.copy(n).addScaledVector(Us,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(t.matrixWorld),this.union(Ko)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),$o.subVectors(this.max,Dr),Os.subVectors(t.a,Dr),Bs.subVectors(t.b,Dr),zs.subVectors(t.c,Dr),!kc($p,Os,Bs,zs,$o)))return!1;Wi.subVectors(Bs,Os),qi.subVectors(zs,Bs),hs.subVectors(Os,zs);let e=[0,-Wi.z,Wi.y,0,-qi.z,qi.y,0,-hs.z,hs.y,Wi.z,0,-Wi.x,qi.z,0,-qi.x,hs.z,0,-hs.x,-Wi.y,Wi.x,0,-qi.y,qi.x,0,-hs.y,hs.x,0];return kc(e,Os,Bs,zs,$o)?(Qo.crossVectors(Wi,qi),e=[Qo.x,Qo.y,Qo.z],kc(e,Os,Bs,zs,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ei=[new P,new P,new P,new P,new P,new P,new P,new P],$n=new P,Ko=new jn,Os=new P,Bs=new P,zs=new P,Wi=new P,qi=new P,hs=new P,Dr=new P,$o=new P,Qo=new P,us=new P,$p=[1,0,0,0,1,0,0,0,1];function kc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){us.fromArray(s,r);let a=i.x*Math.abs(us.x)+i.y*Math.abs(us.y)+i.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new P,jo=new rt,Qp=0,ee=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uh,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jd(t,this.array)}};var ps=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ms=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},jp=new jn,Nr=new P,Gc=new P,Rn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Gc)),this.expandByPoint(Nr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t0=0,Fn=new Bt,Vc=new Ze,ks=new P,Cn=new jn,Ur=new jn,ci=new P,ta=new P,ea=new P,re=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Op(t)?ms:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ta.addVectors(this.boundingBox.min,Cn.min),ea.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ta),this.boundingBox.expandByPoint(ea)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(ta.addVectors(Cn.min,Ur.min),ea.addVectors(Cn.max,Ur.max),Cn.expandByPoint(ta),Cn.expandByPoint(ea)):(Cn.expandByPoint(Ur.min),Cn.expandByPoint(Ur.max))}Cn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ci.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ci.fromBufferAttribute(a,c),l&&(ks.fromBufferAttribute(t,c),ci.add(ks)),i=Math.max(i,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let h=new P,m=new P,d=new P,f=new rt,u=new rt,p=new rt,g=new P,x=new P;function _(C,w,I){c[C]=c[w]=c[I]=1,h.fromBufferAttribute(n,C),m.fromBufferAttribute(n,w),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,C),u.fromBufferAttribute(r,w),p.fromBufferAttribute(r,I),m.sub(h),d.sub(h),u.sub(f),p.sub(f);let N=1/(u.x*p.y-p.x*u.y);isFinite(N)&&(g.copy(m).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(N),x.copy(d).multiplyScalar(u.x).addScaledVector(m,-p.x).multiplyScalar(N),a[C].add(g),a[w].add(g),a[I].add(g),l[C].add(x),l[w].add(x),l[I].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,w=b.length;C<w;++C){let I=b[C],N=I.start,L=I.count;for(let U=N,B=Math.min(t.count,N+L);U<B;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new P,T=new P,S=new P,v=new P;function y(C){S.fromBufferAttribute(i,C),v.copy(S);let w=a[C];M.copy(w),M.sub(S.multiplyScalar(S.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,w);let N=T.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,w=n.count;C<w;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,m=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let u=t.getX(d+0),p=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,u),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,g),h.subVectors(o,r),m.subVectors(i,r),h.cross(m),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,p),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),m.subVectors(i,r),h.cross(m),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,m=a.normalized,d=new c.constructor(l.length*h),f=0,u=0;for(let p=0,g=l.length;p<g;p++){a.isInterleavedBufferAttribute?f=l[p]*a.data.stride+a.offset:f=l[p]*h;for(let x=0;x<h;x++)d[u++]=c[f++]}return new ee(d,h,m)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,m=c.length;h<m;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,d=c.length;m<d;m++){let f=c[m];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let d=0,f=m.length;d<f;d++)h.push(m[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},eo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uh,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ki()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var yn=new P,ir=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jd(t,this.data.array)}},Hc=new P,e0=new P,n0=new jt,wn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hc.subVectors(n,e).cross(e0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n0.getNormalMatrix(t),i=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i0=0,Gn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=gr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=xr,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},sr=class extends Gn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gs,Fr=new P,Vs=new P,Hs=new P,Ws=new rt,Or=new rt,ef=new Bt,na=new P,Br=new P,ia=new P,zu=new rt,Wc=new rt,ku=new rt,no=class extends Ze{constructor(t=new sr){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new eo(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new ir(n,3,0,!1)),Gs.setAttribute("uv",new ir(n,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;sa(na.set(-.5,-.5,0),Hs,o,Vs,i,r),sa(Br.set(.5,-.5,0),Hs,o,Vs,i,r),sa(ia.set(.5,.5,0),Hs,o,Vs,i,r),zu.set(0,0),Wc.set(1,0),ku.set(1,1);let a=t.ray.intersectTriangle(na,Br,ia,!1,Fr);if(a===null&&(sa(Br.set(-.5,.5,0),Hs,o,Vs,i,r),Wc.set(0,1),a=t.ray.intersectTriangle(na,ia,Br,!1,Fr),a===null))return;let l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:nr.getInterpolation(Fr,na,Br,ia,zu,Wc,ku,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function sa(s,t,e,n,i,r){Ws.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*Ws.x-i*Ws.y,Or.y=i*Ws.x+r*Ws.y):Or.copy(Ws),s.copy(t),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(ef)}var Ci=new P,qc=new P,ra=new P,oa=new P,rr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qc.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),oa.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),h=Math.abs(1-o*o),m,d,f,u;if(h>0)if(m=o*l-a,d=o*a-l,u=r*h,m>=0)if(d>=-u)if(d<=u){let p=1/h;m*=p,d*=p,f=m*(m+o*d+2*a)+d*(o*m+d+2*l)+c}else d=r,m=Math.max(0,-(o*d+a)),f=-m*m+d*(d+2*l)+c;else d=-r,m=Math.max(0,-(o*d+a)),f=-m*m+d*(d+2*l)+c;else d<=-u?(m=Math.max(0,-(-o*r+a)),d=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c):d<=u?(m=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(m=Math.max(0,-(o*r+a)),d=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+d*(d+2*l)+c);else d=o>0?-r:r,m=Math.max(0,-(o*d+a)),f=-m*m+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),i&&i.copy(qc).addScaledVector(ra,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),m>=0?(a=(t.min.z-d.z)*m,l=(t.max.z-d.z)*m):(a=(t.max.z-d.z)*m,l=(t.min.z-d.z)*m),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,m=t.x-o.x,d=t.y-o.y,f=t.z-o.z,u=e.x-o.x,p=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,b=n.z-o.z,M=Math.abs(l),T=Math.abs(c),S=Math.abs(h),v,y,C,w,I,N,L,U,B,k,z,$;if(M>=T&&M>=S?(C=l,N=m,B=u,$=x,l>=0?(v=c,y=h,w=d,I=f,L=p,U=g,k=_,z=b):(v=h,y=c,w=f,I=d,L=g,U=p,k=b,z=_)):T>=S?(C=c,N=d,B=p,$=_,c>=0?(v=h,y=l,w=f,I=m,L=g,U=u,k=b,z=x):(v=l,y=h,w=m,I=f,L=u,U=g,k=x,z=b)):(C=h,N=f,B=g,$=b,h>=0?(v=l,y=c,w=m,I=d,L=u,U=p,k=x,z=_):(v=c,y=l,w=d,I=m,L=p,U=u,k=_,z=x)),C===0)return null;let X=v/C,Q=y/C,ht=1/C,pt=w-X*N,Ot=I-Q*N,J=L-X*B,Y=U-Q*B,st=k-X*$,Tt=z-Q*$,dt=st*Y-Tt*J,Nt=pt*Tt-Ot*st,Ae=J*Ot-Y*pt;if(i){if(dt<0||Nt<0||Ae<0)return null}else if((dt<0||Nt<0||Ae<0)&&(dt>0||Nt>0||Ae>0))return null;let Vt=dt+Nt+Ae;if(Vt===0)return null;let ce=ht*(dt*N+Nt*B+Ae*$);return(Vt>0?ce<0:ce>0)?null:this.at(ce/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gu=new Bt,ds=new rr,aa=new Rn,Vu=new P,la=new P,ca=new P,ha=new P,Hu=new P,Wu=new P,qu=new P,ua=new rt,da=new rt,fa=new rt,Xc=new ye,pa=new ye,Xu=new P,ma=new P,ut=class extends Ze{constructor(t=new re,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){pa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let m=l[c];m!==0&&(Xc.fromBufferAttribute(o[c],e),a?pa.addScaledVector(Xc,m):pa.addScaledVector(Xc.sub(n),m))}n.add(pa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(aa.containsPoint(ds.origin)===!1&&(ds.intersectSphere(aa,Vu)===null||ds.origin.distanceToSquared(Vu)>(t.far-t.near)**2))&&(Gu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,p=d.length;u<p;u++){let g=d[u],x=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,T=b;M<T;M+=3){let S=a.getX(M),v=a.getX(M+1),y=a.getX(M+2);i=ga(this,x,t,n,c,h,m,S,v,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let g=u,x=p;g<x;g+=3){let _=a.getX(g),b=a.getX(g+1),M=a.getX(g+2);i=ga(this,o,t,n,c,h,m,_,b,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,p=d.length;u<p;u++){let g=d[u],x=o[g.materialIndex],_=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,T=b;M<T;M+=3){let S=M,v=M+1,y=M+2;i=ga(this,x,t,n,c,h,m,S,v,y),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let u=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let g=u,x=p;g<x;g+=3){let _=g,b=g+1,M=g+2;i=ga(this,o,t,n,c,h,m,_,b,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function s0(s,t,e,n,i,r,o,a){let l;if(t.side===tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===ji,a),l===null)return null;ma.copy(a),ma.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ma);return c<e.near||c>e.far?null:{distance:c,point:ma.clone(),object:s}}function ga(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,la),s.getVertexAttribute("position",l,ca),s.getVertexAttribute("position",c,ha);let h=s0(s,t,e,n,la,ca,ha,Xu);if(h){let m=new P;nr.getBarycoord(Xu,la,ca,ha,m),i&&(s.getVertexAttribute("uv",a,ua),s.getVertexAttribute("uv",l,da),s.getVertexAttribute("uv",c,fa),h.uv=new rt().addScaledVector(ua,m.x).addScaledVector(da,m.y).addScaledVector(fa,m.z)),r&&(s.getVertexAttribute("uv1",a,ua),s.getVertexAttribute("uv1",l,da),s.getVertexAttribute("uv1",c,fa),h.uv1=new rt().addScaledVector(ua,m.x).addScaledVector(da,m.y).addScaledVector(fa,m.z)),o&&(s.getVertexAttribute("normal",a,Hu),s.getVertexAttribute("normal",l,Wu),s.getVertexAttribute("normal",c,qu),h.normal=new P().addScaledVector(Hu,m.x).addScaledVector(Wu,m.y).addScaledVector(qu,m.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};nr.getNormal(la,ca,ha,d.normal),h.face=d,h.barycoord=m}return h}var zr=new ye,Yu=new ye,Zu=new ye,Ju=new ye,kr=new ye,xa=new P,Yc=new Rn,Ku=new Bt,Zc=new rr,io=class extends ut{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xa),this.boundingSphere.expandByPoint(xa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(i),t.ray.intersectsSphere(Yc)!==!1&&(Ku.copy(i).invert(),Zc.copy(t.ray).applyMatrix4(Ku),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zc)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(kr.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,kr),n.x=kr.x,n.y=kr.y,n.z=kr.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ye,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bd?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Yu.fromBufferAttribute(i.attributes.skinIndex,t),Zu.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(zr.copy(e),e.set(0,0,0,0)):(zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Zu.getComponent(r);if(o!==0){let a=Yu.getComponent(r);Ju.copy(zr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(Ju,o)}}return e.isVector4&&(e.w=zr.w),e.applyMatrix4(this.bindMatrixInverse)}},or=class extends Ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},Yi=class extends Mn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=Be,h=Be,m,d){super(null,o,a,l,c,h,i,r,m,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new Bt,r0=new Bt,so=class s{constructor(t=[],e=[]){this.uuid=ki(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:r0;$u.multiplyMatrices(a,e[r]),$u.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Yi(e,t,t,Vn,gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let r=t.bones[n],o=e[r];o===void 0&&(qt("Skeleton: No bone found with UUID:",r),o=new or),this.bones.push(o),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},Pi=class extends ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Bt,Qu=new Bt,_a=[],ju=new jn,o0=new Bt,Gr=new ut,Vr=new Rn,In=class extends ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,o0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),ju.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Vr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),Qu.multiplyMatrices(n,qs),Gr.matrixWorld=Qu,Gr.raycast(t,_a);for(let o=0,a=_a.length;o<a;o++){let l=_a[o];l.instanceId=r,l.object=this,e.push(l)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yi(new Float32Array(i*this.count),i,this.count,vr,gn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},fs=new Rn,a0=new rt(.5,.5),va=new P,Zi=class{constructor(t=new wn,e=new wn,n=new wn,i=new wn,r=new wn,o=new wn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],m=r[5],d=r[6],f=r[7],u=r[8],p=r[9],g=r[10],x=r[11],_=r[12],b=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-o,f-h,x-u,T-_).normalize(),i[1].setComponents(c+o,f+h,x+u,T+_).normalize(),i[2].setComponents(c+a,f+m,x+p,T+b).normalize(),i[3].setComponents(c-a,f-m,x-p,T-b).normalize(),n)i[4].setComponents(l,d,g,M).normalize(),i[5].setComponents(c-l,f-d,x-g,T-M).normalize();else if(i[4].setComponents(c-l,f-d,x-g,T-M).normalize(),e===On)i[5].setComponents(c+l,f+d,x+g,T+M).normalize();else if(e===$s)i[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=a0.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(va.x=i.normal.x>0?t.max.x:t.min.x,va.y=i.normal.y>0?t.max.y:t.min.y,va.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(va)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Bt,Ga=class s{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Li=class extends Gn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Va=new P,Ha=new P,ed=new Bt,Hr=new rr,ya=new Rn,Jc=new P,nd=new P,Wa=class extends Ze{constructor(t=new re,e=new Li){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Va.fromBufferAttribute(e,i-1),Ha.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Va.distanceTo(Ha);t.setAttribute("lineDistance",new Ht(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(i),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;ed.copy(i).invert(),Hr.copy(t.ray).applyMatrix4(ed);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let p=f,g=u-1;p<g;p+=c){let x=h.getX(p),_=h.getX(p+1),b=Ma(this,t,Hr,l,x,_,p);b&&e.push(b)}if(this.isLineLoop){let p=h.getX(u-1),g=h.getX(f),x=Ma(this,t,Hr,l,p,g,u-1);x&&e.push(x)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,g=u-1;p<g;p+=c){let x=Ma(this,t,Hr,l,p,p+1,p);x&&e.push(x)}if(this.isLineLoop){let p=Ma(this,t,Hr,l,u-1,f,u-1);p&&e.push(p)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Va.fromBufferAttribute(a,i),Ha.fromBufferAttribute(a,r),e.distanceSqToSegment(Va,Ha,Jc,nd)>n)return;Jc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Jc);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var id=new P,sd=new P,Ji=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)id.fromBufferAttribute(e,i),sd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+id.distanceTo(sd);t.setAttribute("lineDistance",new Ht(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ro=class extends Mn{constructor(t=[],e=Oi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},An=class extends Mn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends Mn{constructor(t,e,n=ti,i,r,o,a=Be,l=Be,c,h=di,m=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:m};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Di{constructor(t,e=ti,n=Oi,i,r,o=Be,a=Be,l,c=di){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class s extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],m=[],d=0,f=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,i,o,2),u("x","z","y",1,-1,t,n,-e,i,o,3),u("x","y","z",1,-1,t,e,n,i,r,4),u("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(m,2));function u(p,g,x,_,b,M,T,S,v,y,C){let w=M/v,I=T/y,N=M/2,L=T/2,U=S/2,B=v+1,k=y+1,z=0,$=0,X=new P;for(let Q=0;Q<k;Q++){let ht=Q*I-L;for(let pt=0;pt<B;pt++){let Ot=pt*w-N;X[p]=Ot*_,X[g]=ht*b,X[x]=U,c.push(X.x,X.y,X.z),X[p]=0,X[g]=0,X[x]=S>0?1:-1,h.push(X.x,X.y,X.z),m.push(pt/v),m.push(1-Q/y),z+=1}}for(let Q=0;Q<y;Q++)for(let ht=0;ht<v;ht++){let pt=d+ht+B*Q,Ot=d+ht+B*(Q+1),J=d+(ht+1)+B*(Q+1),Y=d+(ht+1)+B*Q;l.push(pt,Ot,Y),l.push(Ot,J,Y),$+=6}a.addGroup(f,$,C),f+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ar=class s extends re{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,m=Math.PI/2*t,d=e,f=2*m+d,u=n*2+r,p=i+1,g=new P,x=new P;for(let _=0;_<=u;_++){let b=0,M=0,T=0,S=0;if(_<=n){let C=_/n,w=C*Math.PI/2;M=-h-t*Math.cos(w),T=t*Math.sin(w),S=-t*Math.cos(w),b=C*m}else if(_<=n+r){let C=(_-n)/r;M=-h+C*e,T=t,S=0,b=m+C*d}else{let C=(_-n-r)/n,w=C*Math.PI/2;M=h+t*Math.sin(w),T=t*Math.cos(w),S=t*Math.sin(w),b=m+d+C*m}let v=Math.max(0,Math.min(1,b/f)),y=0;_===0?y=-.5/i:_===u&&(y=.5/i);for(let C=0;C<=i;C++){let w=C/i,I=w*Math.PI*2,N=Math.sin(I),L=Math.cos(I);x.x=-T*L,x.y=M,x.z=T*N,a.push(x.x,x.y,x.z),g.set(-T*L,S,T*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(w+y,v)}if(_>0){let C=(_-1)*p;for(let w=0;w<i;w++){let I=C+w,N=C+w+1,L=_*p+w,U=_*p+w+1;o.push(I,N,L),o.push(N,U,L)}}}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},pi=class s extends re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,h=new rt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=e;m++,d+=3){let f=n+m/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class s extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],m=[],d=[],f=[],u=0,p=[],g=n/2,x=0;_(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(f,2));function _(){let M=new P,T=new P,S=0,v=(e-t)/n;for(let y=0;y<=r;y++){let C=[],w=y/r,I=w*(e-t)+t;for(let N=0;N<=i;N++){let L=N/i,U=L*l+a,B=Math.sin(U),k=Math.cos(U);T.x=I*B,T.y=-w*n+g,T.z=I*k,m.push(T.x,T.y,T.z),M.set(B,v,k).normalize(),d.push(M.x,M.y,M.z),f.push(L,1-w),C.push(u++)}p.push(C)}for(let y=0;y<i;y++)for(let C=0;C<r;C++){let w=p[C][y],I=p[C+1][y],N=p[C+1][y+1],L=p[C][y+1];(t>0||C!==0)&&(h.push(w,I,L),S+=3),(e>0||C!==r-1)&&(h.push(I,N,L),S+=3)}c.addGroup(x,S,0),x+=S}function b(M){let T=u,S=new rt,v=new P,y=0,C=M===!0?t:e,w=M===!0?1:-1;for(let N=1;N<=i;N++)m.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),u++;let I=u;for(let N=0;N<=i;N++){let U=N/i*l+a,B=Math.cos(U),k=Math.sin(U);v.x=C*k,v.y=g*w,v.z=C*B,m.push(v.x,v.y,v.z),d.push(0,w,0),S.x=B*.5+.5,S.y=k*.5*w+.5,f.push(S.x,S.y),u++}for(let N=0;N<i;N++){let L=T+N,U=I+N;M===!0?h.push(U,U+1,L):h.push(U+1,U,L),y+=3}c.addGroup(x,y,M===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gs=class s extends Ke{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class s extends re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new P,M=new P,T=new P;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],M),f(e[S+2],T),l(b,M,T,_)}function l(_,b,M,T){let S=T+1,v=[];for(let y=0;y<=S;y++){v[y]=[];let C=_.clone().lerp(M,y/S),w=b.clone().lerp(M,y/S),I=S-y;for(let N=0;N<=I;N++)N===0&&y===S?v[y][N]=C:v[y][N]=C.clone().lerp(w,N/I)}for(let y=0;y<S;y++)for(let C=0;C<2*(S-y)-1;C++){let w=Math.floor(C/2);C%2===0?(d(v[y][w+1]),d(v[y+1][w]),d(v[y][w])):(d(v[y][w+1]),d(v[y+1][w+1]),d(v[y+1][w]))}}function c(_){let b=new P;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(_),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let _=new P;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let M=g(_)/2/Math.PI+.5,T=x(_)/Math.PI+.5;o.push(M,1-T)}u(),m()}function m(){for(let _=0;_<o.length;_+=6){let b=o[_+0],M=o[_+2],T=o[_+4],S=Math.max(b,M,T),v=Math.min(b,M,T);S>.9&&v<.1&&(b<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,b){let M=_*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function u(){let _=new P,b=new P,M=new P,T=new P,S=new rt,v=new rt,y=new rt;for(let C=0,w=0;C<r.length;C+=9,w+=6){_.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),S.set(o[w+0],o[w+1]),v.set(o[w+2],o[w+3]),y.set(o[w+4],o[w+5]),T.copy(_).add(b).add(M).divideScalar(3);let I=g(T);p(S,w+0,_,I),p(v,w+2,b,I),p(y,w+4,M,I)}}function p(_,b,M,T){T<0&&_.x===1&&(o[b]=_.x-1),M.x===0&&M.z===0&&(o[b]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new rt:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Bt;for(let f=0;f<=t;f++){let u=f/t;i[f]=this.getTangentAt(u,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),m=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ae(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,u))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(i[u],f*u)),o[u].crossVectors(i[u],r[u])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Pn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new rt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*m+this.aX,c=d*m+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xa=class extends lr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Oh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,m){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+m)+(l-a)/m;d*=h,f*=h,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var rd=new P,od=new P,Kc=new Oh,$c=new Oh,Qc=new Oh,cr=class extends Pn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(od.subVectors(i[0],i[1]).add(i[0]),c=od);let m=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(rd.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);p<1e-4&&(p=1),u<1e-4&&(u=p),g<1e-4&&(g=p),Kc.initNonuniformCatmullRom(c.x,m.x,d.x,h.x,u,p,g),$c.initNonuniformCatmullRom(c.y,m.y,d.y,h.y,u,p,g),Qc.initNonuniformCatmullRom(c.z,m.z,d.z,h.z,u,p,g)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,m.x,d.x,h.x,this.tension),$c.initCatmullRom(c.y,m.y,d.y,h.y,this.tension),Qc.initCatmullRom(c.z,m.z,d.z,h.z,this.tension));return n.set(Kc.calc(l),$c.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ad(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function l0(s,t){let e=1-s;return e*e*t}function c0(s,t){return 2*(1-s)*s*t}function h0(s,t){return s*s*t}function qr(s,t,e,n){return l0(s,t)+c0(s,e)+h0(s,n)}function u0(s,t){let e=1-s;return e*e*e*t}function d0(s,t){let e=1-s;return 3*e*e*s*t}function f0(s,t){return 3*(1-s)*s*s*t}function p0(s,t){return s*s*s*t}function Xr(s,t,e,n,i){return u0(s,t)+d0(s,e)+f0(s,n)+p0(s,i)}var lo=class extends Pn{constructor(t=new rt,e=new rt,n=new rt,i=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,i.x,r.x,o.x,a.x),Xr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Pn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,i.x,r.x,o.x,a.x),Xr(t,i.y,r.y,o.y,a.y),Xr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Pn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Pn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(t,i.x,r.x,o.x),qr(t,i.y,r.y,o.y),qr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],m=i[o>i.length-3?i.length-1:o+2];return n.set(ad(a,l.x,c.x,h.x,m.x),ad(a,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new rt().fromArray(i))}return this}},rh=Object.freeze({__proto__:null,ArcCurve:Xa,CatmullRomCurve3:cr,CubicBezierCurve:lo,CubicBezierCurve3:Ya,EllipseCurve:lr,LineCurve:co,LineCurve3:Za,QuadraticBezierCurve:ho,QuadraticBezierCurve3:Ja,SplineCurve:uo}),Ka=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new rh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ni=class extends Ka{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new co(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ho(this.currentPoint.clone(),new rt(t,e),new rt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new lo(this.currentPoint.clone(),new rt(t,e),new rt(n,i),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new lr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},mi=class extends Ni{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ni().fromJSON(i))}return this}};function m0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=nf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=y0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,m=l;for(let d=e;d<i;d+=e){let f=s[d],u=s[d+1];f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>m&&(m=u)}c=Math.max(h-a,m-l),c=c!==0?32767/c:0}return fo(r,o,e,a,l,c,0),o}function nf(s,t,e,n,i){let r;if(i===P0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ld(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ld(o/n|0,s[o],s[o+1],r);return r&&hr(r,r.next)&&(mo(r),r=r.next),r}function xs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(hr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&w0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?x0(s,n,i,r):g0(s)){t.push(l.i,s.i,c.i),mo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=_0(xs(s),t),fo(s,t,e,n,i,r,2)):o===2&&v0(s,t,e,n,i,r):fo(xs(s),t,e,n,i,r,1);break}}}function g0(s){let t=s.prev,e=s,n=s.next;if(Oe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),m=Math.min(a,l,c),d=Math.max(i,r,o),f=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=m&&u.y<=f&&Wr(i,a,r,l,o,c,u.x,u.y)&&Oe(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function x0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Oe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,m=r.y,d=o.y,f=Math.min(a,l,c),u=Math.min(h,m,d),p=Math.max(a,l,c),g=Math.max(h,m,d),x=oh(f,u,t,e,n),_=oh(p,g,t,e,n),b=s.prevZ,M=s.nextZ;for(;b&&b.z>=x&&M&&M.z<=_;){if(b.x>=f&&b.x<=p&&b.y>=u&&b.y<=g&&b!==i&&b!==o&&Wr(a,h,l,m,c,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=f&&M.x<=p&&M.y>=u&&M.y<=g&&M!==i&&M!==o&&Wr(a,h,l,m,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=p&&b.y>=u&&b.y<=g&&b!==i&&b!==o&&Wr(a,h,l,m,c,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=p&&M.y>=u&&M.y<=g&&M!==i&&M!==o&&Wr(a,h,l,m,c,d,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function _0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!hr(n,i)&&rf(n,e,e.next,i)&&po(n,i)&&po(i,n)&&(t.push(n.i,e.i,i.i),mo(e),mo(e.next),e=s=i),e=e.next}while(e!==s);return xs(e)}function v0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C0(o,a)){let l=of(o,a);o=xs(o,o.next),l=xs(l,l.next),fo(o,t,e,n,i,r,0),fo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function y0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=nf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(E0(c))}i.sort(M0);for(let r=0;r<i.length;r++)e=S0(i[r],e);return e}function M0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function S0(s,t){let e=b0(s,t);if(!e)return t;let n=of(e,s);return xs(n,n.next),xs(e,e.next)}function b0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(hr(s,e))return e;do{if(hr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let m=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let m=Math.abs(i-e.y)/(n-e.x);po(e,s)&&(m<h||m===h&&(e.x>o.x||e.x===o.x&&T0(o,e)))&&(o=e,h=m)}e=e.next}while(e!==a);return o}function T0(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function w0(s,t,e,n){let i=s;do i.z===0&&(i.z=oh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,A0(i)}function A0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function oh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function E0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function sf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Wr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&sf(s,t,e,n,i,r,o,a)}function C0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!R0(s,t)&&(po(s,t)&&po(t,s)&&I0(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||hr(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function hr(s,t){return s.x===t.x&&s.y===t.y}function rf(s,t,e,n){let i=ba(Oe(s,t,e)),r=ba(Oe(s,t,n)),o=ba(Oe(e,n,s)),a=ba(Oe(e,n,t));return!!(i!==r&&o!==a||i===0&&Sa(s,e,t)||r===0&&Sa(s,n,t)||o===0&&Sa(e,s,n)||a===0&&Sa(e,t,n))}function Sa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ba(s){return s>0?1:s<0?-1:0}function R0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function po(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function I0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function of(s,t){let e=ah(s.i,s.x,s.y),n=ah(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ld(s,t,e,n){let i=ah(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ah(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function P0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var lh=class{static triangulate(t,e,n=2){return m0(t,e,n)}},Ri=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];cd(t),hd(n,t);let o=t.length;e.forEach(cd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,hd(n,e[l]);let a=lh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function hd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ui=class s extends re{constructor(t=new mi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,p=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:L0,b,M=!1,T,S,v,y;if(x){b=x.getSpacedPoints(h),M=!0,d=!1;let nt=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,nt),S=new P,v=new P,y=new P}d||(g=0,f=0,u=0,p=0);let C=a.extractPoints(c),w=C.shape,I=C.holes;!Ri.isClockWise(w)&&(w=w.reverse());for(let nt=0,vt=I.length;nt<vt;nt++){let mt=I[nt];Ri.isClockWise(mt)&&(I[nt]=mt.reverse())}function L(nt){let mt=10000000000000001e-36,Pt=nt[0];for(let wt=1;wt<=nt.length;wt++){let ne=wt%nt.length,Gt=nt[ne],he=Gt.x-Pt.x,fe=Gt.y-Pt.y,Se=he*he+fe*fe,O=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Pt.x),Math.abs(Pt.y)),We=mt*O*O;if(Se<=We){nt.splice(ne,1),wt--;continue}Pt=Gt}}L(w),I.forEach(L);let U=I.length,B=w;for(let nt=0;nt<U;nt++){let vt=I[nt];w=w.concat(vt)}function k(nt,vt,mt){return vt||Jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(vt,mt)}let z=w.length;function $(nt,vt,mt){let Pt,wt,ne,Gt=nt.x-vt.x,he=nt.y-vt.y,fe=mt.x-nt.x,Se=mt.y-nt.y,O=Gt*Gt+he*he,We=Gt*Se-he*fe;if(Math.abs(We)>Number.EPSILON){let ue=Math.sqrt(O),Ce=Math.sqrt(fe*fe+Se*Se),xt=vt.x-he/ue,Ge=vt.y+Gt/ue,Zt=mt.x-Se/Ce,te=mt.y+fe/Ce,R=((Zt-xt)*Se-(te-Ge)*fe)/(Gt*Se-he*fe);Pt=xt+Gt*R-nt.x,wt=Ge+he*R-nt.y;let A=Pt*Pt+wt*wt;if(A<=2)return new rt(Pt,wt);ne=Math.sqrt(A/2)}else{let ue=!1;Gt>Number.EPSILON?fe>Number.EPSILON&&(ue=!0):Gt<-Number.EPSILON?fe<-Number.EPSILON&&(ue=!0):Math.sign(he)===Math.sign(Se)&&(ue=!0),ue?(Pt=-he,wt=Gt,ne=Math.sqrt(O)):(Pt=Gt,wt=he,ne=Math.sqrt(O/2))}return new rt(Pt/ne,wt/ne)}let X=[];for(let nt=0,vt=B.length,mt=vt-1,Pt=nt+1;nt<vt;nt++,mt++,Pt++)mt===vt&&(mt=0),Pt===vt&&(Pt=0),X[nt]=$(B[nt],B[mt],B[Pt]);let Q=[],ht,pt=X.concat();for(let nt=0,vt=U;nt<vt;nt++){let mt=I[nt];ht=[];for(let Pt=0,wt=mt.length,ne=wt-1,Gt=Pt+1;Pt<wt;Pt++,ne++,Gt++)ne===wt&&(ne=0),Gt===wt&&(Gt=0),ht[Pt]=$(mt[Pt],mt[ne],mt[Gt]);Q.push(ht),pt=pt.concat(ht)}let Ot;if(g===0)Ot=Ri.triangulateShape(B,I);else{let nt=[],vt=[];for(let mt=0;mt<g;mt++){let Pt=mt/g,wt=f*Math.cos(Pt*Math.PI/2),ne=u*Math.sin(Pt*Math.PI/2)+p;for(let Gt=0,he=B.length;Gt<he;Gt++){let fe=k(B[Gt],X[Gt],ne);Nt(fe.x,fe.y,-wt),Pt===0&&nt.push(fe)}for(let Gt=0,he=U;Gt<he;Gt++){let fe=I[Gt];ht=Q[Gt];let Se=[];for(let O=0,We=fe.length;O<We;O++){let ue=k(fe[O],ht[O],ne);Nt(ue.x,ue.y,-wt),Pt===0&&Se.push(ue)}Pt===0&&vt.push(Se)}}Ot=Ri.triangulateShape(nt,vt)}let J=Ot.length,Y=u+p;for(let nt=0;nt<z;nt++){let vt=d?k(w[nt],pt[nt],Y):w[nt];M?(v.copy(T.normals[0]).multiplyScalar(vt.x),S.copy(T.binormals[0]).multiplyScalar(vt.y),y.copy(b[0]).add(v).add(S),Nt(y.x,y.y,y.z)):Nt(vt.x,vt.y,0)}for(let nt=1;nt<=h;nt++)for(let vt=0;vt<z;vt++){let mt=d?k(w[vt],pt[vt],Y):w[vt];M?(v.copy(T.normals[nt]).multiplyScalar(mt.x),S.copy(T.binormals[nt]).multiplyScalar(mt.y),y.copy(b[nt]).add(v).add(S),Nt(y.x,y.y,y.z)):Nt(mt.x,mt.y,m/h*nt)}for(let nt=g-1;nt>=0;nt--){let vt=nt/g,mt=f*Math.cos(vt*Math.PI/2),Pt=u*Math.sin(vt*Math.PI/2)+p;for(let wt=0,ne=B.length;wt<ne;wt++){let Gt=k(B[wt],X[wt],Pt);Nt(Gt.x,Gt.y,m+mt)}for(let wt=0,ne=I.length;wt<ne;wt++){let Gt=I[wt];ht=Q[wt];for(let he=0,fe=Gt.length;he<fe;he++){let Se=k(Gt[he],ht[he],Pt);M?Nt(Se.x,Se.y+b[h-1].y,b[h-1].x+mt):Nt(Se.x,Se.y,m+mt)}}}st(),Tt();function st(){let nt=i.length/3;if(d){let vt=0,mt=z*vt;for(let Pt=0;Pt<J;Pt++){let wt=Ot[Pt];Ae(wt[2]+mt,wt[1]+mt,wt[0]+mt)}vt=h+g*2,mt=z*vt;for(let Pt=0;Pt<J;Pt++){let wt=Ot[Pt];Ae(wt[0]+mt,wt[1]+mt,wt[2]+mt)}}else{for(let vt=0;vt<J;vt++){let mt=Ot[vt];Ae(mt[2],mt[1],mt[0])}for(let vt=0;vt<J;vt++){let mt=Ot[vt];Ae(mt[0]+z*h,mt[1]+z*h,mt[2]+z*h)}}n.addGroup(nt,i.length/3-nt,0)}function Tt(){let nt=i.length/3,vt=0;dt(B,vt),vt+=B.length;for(let mt=0,Pt=I.length;mt<Pt;mt++){let wt=I[mt];dt(wt,vt),vt+=wt.length}n.addGroup(nt,i.length/3-nt,1)}function dt(nt,vt){let mt=nt.length;for(;--mt>=0;){let Pt=mt,wt=mt-1;wt<0&&(wt=nt.length-1);for(let ne=0,Gt=h+g*2;ne<Gt;ne++){let he=z*ne,fe=z*(ne+1),Se=vt+Pt+he,O=vt+wt+he,We=vt+wt+fe,ue=vt+Pt+fe;Vt(Se,O,We,ue)}}}function Nt(nt,vt,mt){l.push(nt),l.push(vt),l.push(mt)}function Ae(nt,vt,mt){ce(nt),ce(vt),ce(mt);let Pt=i.length/3,wt=_.generateTopUV(n,i,Pt-3,Pt-2,Pt-1);_e(wt[0]),_e(wt[1]),_e(wt[2])}function Vt(nt,vt,mt,Pt){ce(nt),ce(vt),ce(Pt),ce(vt),ce(mt),ce(Pt);let wt=i.length/3,ne=_.generateSideWallUV(n,i,wt-6,wt-3,wt-2,wt-1);_e(ne[0]),_e(ne[1]),_e(ne[3]),_e(ne[1]),_e(ne[2]),_e(ne[3])}function ce(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function _e(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rh[i.type]().fromJSON(i)),new s(n,t.options)}},L0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new rt(r,o),new rt(a,l),new rt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],m=t[n*3+2],d=t[i*3],f=t[i*3+1],u=t[i*3+2],p=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new rt(o,1-l),new rt(c,1-m),new rt(d,1-u),new rt(p,1-x)]:[new rt(a,1-l),new rt(h,1-m),new rt(f,1-u),new rt(g,1-x)]}};function D0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _s=class s extends qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},go=class s extends re{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,m=new P,d=new rt,f=new P,u=new P,p=new P,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,p.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:p.normalize(),l.push(p.x,p.y,p.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,f.x=x*1,f.y=-g,f.z=x*0,u.copy(f),f.x+=p.x,f.y+=p.y,f.z+=p.z,f.normalize(),l.push(f.x,f.y,f.z),p.copy(u)}for(let _=0;_<=e;_++){let b=n+_*h*i,M=Math.sin(b),T=Math.cos(b);for(let S=0;S<=t.length-1;S++){m.x=t[S].x*M,m.y=t[S].y,m.z=t[S].x*T,o.push(m.x,m.y,m.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let v=l[3*S+0]*M,y=l[3*S+1],C=l[3*S+0]*T;c.push(v,y,C)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let M=b+_*t.length,T=M,S=M+t.length,v=M+t.length+1,y=M+1;r.push(T,S,y),r.push(v,y,S)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var mn=class s extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,m=t/a,d=e/l,f=[],u=[],p=[],g=[];for(let x=0;x<h;x++){let _=x*d-o;for(let b=0;b<c;b++){let M=b*m-r;u.push(M,-_,0),p.push(0,0,1),g.push(b/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let b=_+c*x,M=_+c*(x+1),T=_+1+c*(x+1),S=_+1+c*x;f.push(b,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(p,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ze=class s extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],m=new P,d=new P,f=[],u=[],p=[],g=[];for(let x=0;x<=n;x++){let _=[],b=x/n,M=o+b*a,T=t*Math.cos(M),S=Math.sqrt(t*t-T*T),v=0;x===0&&o===0?v=.5/e:x===n&&l===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let C=y/e,w=i+C*r;m.x=-S*Math.cos(w),m.y=T,m.z=S*Math.sin(w),u.push(m.x,m.y,m.z),d.copy(m).normalize(),p.push(d.x,d.y,d.z),g.push(C+v,1-b),_.push(c++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let b=h[x][_+1],M=h[x][_],T=h[x+1][_],S=h[x+1][_+1];(x!==0||o>0)&&f.push(b,M,S),(x!==n-1||l<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(p,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class s extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],m=[],d=new P,f=new P,u=new P;for(let p=0;p<=n;p++){let g=o+p/n*a;for(let x=0;x<=i;x++){let _=x/i*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(f,d).normalize(),h.push(u.x,u.y,u.z),m.push(x/i),m.push(p/n)}}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,_=(i+1)*(p-1)+g-1,b=(i+1)*(p-1)+g,M=(i+1)*p+g;l.push(x,_,M),l.push(_,b,M)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xo=class extends Gn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ts(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(ud(i))i.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(ud(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function xn(s){let t={};for(let e=0;e<s.length;e++){let n=Ts(s[e]);for(let i in n)t[i]=n[i]}return t}function ud(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function N0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Bh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var af={clone:Ts,merge:xn},U0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U0,this.fragmentShader=F0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(i.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends Gn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ln=class extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _o=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qa=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ki=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends Ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-n;break;case sh:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*n-e;break;case sh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,m=this._offsetNext,d=this._weightPrev,f=this._weightNext,u=(n-e)/(i-e),p=u*u,g=p*u,x=-d*g+2*d*p-d*u,_=(1+d)*g+(-1.5-2*d)*p+(-.5+d)*u+1,b=(-1-f)*g+(1.5+f)*p+.5*u,M=f*g-f*p;for(let T=0;T!==a;++T)r[T]=x*o[h+T]+_*o[c+T]+b*o[l+T]+M*o[m+T];return r}},el=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),m=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*m+o[l+d]*h;return r}},nl=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends Ki{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,m=this.outTangents;if(!h||!m){let u=(n-e)/(i-e),p=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*p+o[l+g]*u;return r}let d=a*2,f=t-1;for(let u=0;u!==a;++u){let p=o[c+u],g=o[l+u],x=f*d+u*2,_=m[x],b=m[x+1],M=t*d+u*2,T=h[M],S=h[M+1],v=B0(n,e,_,T,i);r[u]=lf(v,p,b,S,g)}return r}};function lf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function O0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function B0(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=lf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=O0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Dn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ta(t.settings)&&(n.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case eh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ta(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ta(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&zp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let m=a*n,d=m-n,f=m+n;for(let u=0;u!==n;++u){let p=e[m+u];if(p!==e[d+u]||p!==e[f+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[m+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function dd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function fd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Ba;var $i=class extends Dn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Yr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};sl.prototype.ValueTypeName="color";var rl=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};rl.prototype.ValueTypeName="number";var ol=class extends Ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)De.slerpFlat(r,0,o,c-a,o,c,l);return r}},vo=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};vo.prototype.ValueTypeName="quaternion";vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Yr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Dn{constructor(t,e,n,i){super(t,e,n,i)}};al.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,d=c.length;m<d;m+=2){let f=c[m],u=c[m+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var jc=new Bt,pd=new P,md=new P,dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===$s||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new P,Aa=new De,hi=new P,vs=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Aa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wa,Aa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Aa,hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Xi=new P,gd=new rt,xd=new rt,Ye=class extends vs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ch=class extends dr{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Qr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},yo=class extends ur{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},hh=class extends dr{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},Fi=class extends ur{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Mo=class extends vs{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends dr{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var So=class extends re{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ys=-90,Zs=1,pr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ye(Ys,Zs,t,e);i.layers=this.layers,this.add(i);let r=new Ye(Ys,Zs,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Ys,Zs,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Ys,Zs,t,e);a.layers=this.layers,this.add(a);let l=new Ye(Ys,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Ys,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,m=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,d,f),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},hl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",z0=new RegExp("["+zh+"]","g"),kh="[^"+zh+"]",k0="[^"+zh.replace("\\.","")+"]",G0=/((?:WC+[\/:])*)/.source.replace("WC",kh),V0=/(WCOD+)?/.source.replace("WCOD",k0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),q0=new RegExp("^"+G0+V0+H0+W0+"$"),X0=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],dh=class{constructor(t,e,n){let i=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(t){let e=q0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);X0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(i)||Ea.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=dh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);var Xh=class Xh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Xh.prototype.isMatrix2=!0;var fh=Xh;function Gh(s,t,e,n){let i=Y0(n);switch(e){case Ih:return s*t;case vr:return s*t/i.components*i.byteLength;case vl:return s*t/i.components*i.byteLength;case es:return s*t*2/i.components*i.byteLength;case yl:return s*t*2/i.components*i.byteLength;case Ph:return s*t*3/i.components*i.byteLength;case Vn:return s*t*4/i.components*i.byteLength;case Ml:return s*t*4/i.components*i.byteLength;case Co:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(s,16)*Math.max(t,8)/4;case Sl:case Tl:return Math.max(s,8)*Math.max(t,8)/2;case Al:case El:case Rl:case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Lo:case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xl:case Yl:case Zl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jl:case Kl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Do:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y0(s){switch(s){case on:case Ah:return{byteLength:1,components:1};case _r:case Eh:case bn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case ti:case gl:case gn:return{byteLength:4,components:1};case Ch:case Rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Pf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function j0(s){let t=new WeakMap;function e(l,c){let h=l.array,m=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,m),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let m=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,m);else{d.sort(i);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];s.bufferSubData(h,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ANISOTROPY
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Km=`PhysicalMaterial material;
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
#endif`,$m=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nx=`uniform float backgroundBlurriness;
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,lx=`#define DISTANCE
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define LAMBERT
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
}`,xx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,vx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define PHONG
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
}`,bx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,wx=`#define TOON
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
}`,Ax=`#define TOON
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
}`,Ex=`uniform float size;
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Ix=`uniform vec3 color;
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
}`,Px=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:om,aomap_pars_fragment:am,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:_m,color_fragment:vm,color_pars_fragment:ym,color_pars_vertex:Mm,color_vertex:Sm,common:bm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:wm,displacementmap_vertex:Am,emissivemap_fragment:Em,emissivemap_pars_fragment:Cm,colorspace_fragment:Rm,colorspace_pars_fragment:Im,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Dm,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:qm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Wm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:Km,lights_physical_pars_fragment:$m,lights_fragment_begin:Qm,lights_fragment_maps:jm,lights_fragment_end:tg,lightprobes_pars_fragment:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:og,map_pars_fragment:ag,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:xg,normal_fragment_maps:_g,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Mg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Ag,opaque_fragment:Eg,packing:Cg,premultiplied_alpha_fragment:Rg,project_vertex:Ig,dithering_fragment:Pg,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Hg,specularmap_pars_fragment:Wg,tonemapping_fragment:qg,tonemapping_pars_fragment:Xg,transmission_fragment:Yg,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:Kg,uv_vertex:$g,worldpos_vertex:Qg,background_vert:jg,background_frag:tx,backgroundCube_vert:ex,backgroundCube_frag:nx,cube_vert:ix,cube_frag:sx,depth_vert:rx,depth_frag:ox,distance_vert:ax,distance_frag:lx,equirect_vert:cx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:fx,meshbasic_frag:px,meshlambert_vert:mx,meshlambert_frag:gx,meshmatcap_vert:xx,meshmatcap_frag:_x,meshnormal_vert:vx,meshnormal_frag:yx,meshphong_vert:Mx,meshphong_frag:Sx,meshphysical_vert:bx,meshphysical_frag:Tx,meshtoon_vert:wx,meshtoon_frag:Ax,points_vert:Ex,points_frag:Cx,shadow_vert:Rx,shadow_frag:Ix,sprite_vert:Px,sprite_frag:Lx},Oo=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ro(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new cn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:ys});r.uniforms.tEquirect.value=e;let o=new ut(i,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=je),new pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},nc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new pr(1,10,null),this._boxMesh=new ut(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(s,t,e){return new Oo(s,{minFilter:Bi,generateMipmaps:t,type:bn,colorSpace:Zr,depthBuffer:e})}function Sr(s,t,e){return new Sn({name:s,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:tn,blending:ys,depthTest:!1,depthWrite:!1})}function hf(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uf(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dx=256,df=256,Nx=512,Jh=class{constructor(t){this._cubeMapGenerator=new nc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Ql(6/r),16),Dx),a=Math.min(2*o,df),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ic(o,!1,!1),n.texture.minFilter=je);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ux());let d=this._blurMaterial.uniforms;return d.envMap.value=m.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(m.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Oi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ql(i),df),Nx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ux(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},vi={basic:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:xn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:xn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:xn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:xn([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:xn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:xn([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:xn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:xn([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:xn([Rt.common,Rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:xn([Rt.lights,Rt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};vi.physical={uniforms:xn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var tc={r:0,b:0,g:0},Fx=new Bt,Lf=new jt;Lf.set(-1,0,0,0,1,0,0,0,1);function Ox(s,t,e,n,i,r){let o=new Xt(0),a=i===!0?0:1,l,c,h=null,m=0,d=null,f=new WeakMap,u=null;function p(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Oi||v===ts||v===Ao||v===Eo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==y){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;u===null&&(u=new Jh(s)),v.renderTarget=u.fromTexture(S,y,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function x(T){let S=!1,v=p(T);v===null?b(o,a):v&&v.isColor&&(b(v,1),S=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,S){let v=p(S);v&&v.isCubeTexture?(c===void 0&&(c=new ut(new cn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Ts(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=me.getTransfer(v.colorSpace)!==Te,(h!==v||m!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,d=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ut(new mn(2,2),new Sn({name:"BackgroundMaterial",uniforms:Ts(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=me.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,d=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function b(T,S){T.getRGB(tc,Bh(s)),e.buffers.color.setClear(tc.r,tc.g,tc.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,b(o,a)},render:x,addToRenderList:_,dispose:M}}function Bx(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(I,N,L,U,B){let k=!1,z=m(I,U,L,N);r!==z&&(r=z,c(r.object)),k=f(I,U,L,B),k&&u(I,U,L,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(I,N,L,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function m(I,N,L,U){let B=U.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let z=I.isInstancedMesh===!0?I.id:0,$=k[z];$===void 0&&($={},k[z]=$);let X=$[L.id];X===void 0&&(X={},$[L.id]=X);let Q=X[B];return Q===void 0&&(Q=d(l()),X[B]=Q),Q}function d(I){let N=[],L=[],U=[];for(let B=0;B<e;B++)N[B]=0,L[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:U,object:I,attributes:{},index:null}}function f(I,N,L,U){let B=r.attributes,k=N.attributes,z=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let ht=B[X],pt=k[X];if(pt===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(pt=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(pt=I.instanceColor)),ht===void 0||ht.attribute!==pt||pt&&ht.data!==pt.data)return!0;z++}return r.attributesNum!==z||r.index!==U}function u(I,N,L,U){let B={},k=N.attributes,z=0,$=L.getAttributes();for(let X in $)if($[X].location>=0){let ht=k[X];ht===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor));let pt={};pt.attribute=ht,ht&&ht.data&&(pt.data=ht.data),B[X]=pt,z++}r.attributes=B,r.attributesNum=z,r.index=U}function p(){let I=r.newAttributes;for(let N=0,L=I.length;N<L;N++)I[N]=0}function g(I){x(I,0)}function x(I,N){let L=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;L[I]=1,U[I]===0&&(s.enableVertexAttribArray(I),U[I]=1),B[I]!==N&&(s.vertexAttribDivisor(I,N),B[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let L=0,U=N.length;L<U;L++)N[L]!==I[L]&&(s.disableVertexAttribArray(L),N[L]=0)}function b(I,N,L,U,B,k,z){z===!0?s.vertexAttribIPointer(I,N,L,B,k):s.vertexAttribPointer(I,N,L,U,B,k)}function M(I,N,L,U){p();let B=U.attributes,k=L.getAttributes(),z=N.defaultAttributeValues;for(let $ in k){let X=k[$];if(X.location>=0){let Q=B[$];if(Q===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor)),Q!==void 0){let ht=Q.normalized,pt=Q.itemSize,Ot=t.get(Q);if(Ot===void 0)continue;let J=Ot.buffer,Y=Ot.type,st=Ot.bytesPerElement,Tt=Y===s.INT||Y===s.UNSIGNED_INT||Q.gpuType===gl;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Nt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Ae=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Vt=0;Vt<X.locationSize;Vt++)x(X.location+Vt,dt.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Vt=0;Vt<X.locationSize;Vt++)g(X.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Vt=0;Vt<X.locationSize;Vt++)b(X.location+Vt,pt/X.locationSize,Y,ht,Nt*st,(Ae+pt/X.locationSize*Vt)*st,Tt)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<X.locationSize;dt++)x(X.location+dt,Q.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<X.locationSize;dt++)g(X.location+dt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let dt=0;dt<X.locationSize;dt++)b(X.location+dt,pt/X.locationSize,Y,ht,pt*st,pt/X.locationSize*dt*st,Tt)}}else if(z!==void 0){let ht=z[$];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(X.location,ht);break;case 3:s.vertexAttrib3fv(X.location,ht);break;case 4:s.vertexAttrib4fv(X.location,ht);break;default:s.vertexAttrib1fv(X.location,ht)}}}}_()}function T(){C();for(let I in n){let N=n[I];for(let L in N){let U=N[L];for(let B in U){let k=U[B];for(let z in k)h(k[z].object),delete k[z];delete U[B]}}delete n[I]}}function S(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let L in N){let U=N[L];for(let B in U){let k=U[B];for(let z in k)h(k[z].object),delete k[z];delete U[B]}}delete n[I.id]}function v(I){for(let N in n){let L=n[N];for(let U in L){let B=L[U];if(B[I.id]===void 0)continue;let k=B[I.id];for(let z in k)h(k[z].object),delete k[z];delete B[I.id]}}}function y(I){for(let N in n){let L=n[N],U=I.isInstancedMesh===!0?I.id:0,B=L[U];if(B!==void 0){for(let k in B){let z=B[k];for(let $ in z)h(z[$].object),delete z[$];delete B[k]}delete L[U],Object.keys(L).length===0&&delete n[N]}}}function C(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:g,disableUnusedAttributes:_}}function zx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Vn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let y=v===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==on&&v!==gn&&!y&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,maxSamples:T,samples:S}}function Gx(s){let t=this,e=null,n=0,i=!1,r=!1,o=new wn,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){let f=m.length!==0||d||n!==0||i;return i=d,n=m.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,d){e=h(m,d,0)},this.setState=function(m,d,f){let u=m.clippingPlanes,p=m.clipIntersection,g=m.clipShadows,x=s.get(m);if(!i||u===null||u.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,b=_*4,M=x.clippingState||null;l.value=M,M=h(u,d,b,f);for(let T=0;T!==b;++T)M[T]=e[T];x.clippingState=M,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,d,f,u){let p=m!==null?m.length:0,g=null;if(p!==0){if(g=l.value,u!==!0||g===null){let x=f+p*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let b=0,M=f;b!==p;++b,M+=4)o.copy(m[b]).applyMatrix4(_,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,g}}var ff=256,Vx=3,Hx=20,Df=256,Nf=16,Wx=3,qx=new P,Xx=new Xt,Mr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=qx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(Xx));let g=new pr(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=u,t.background=p,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,Ql(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===ts?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ic(t,!1,!1),n=Math.log2(t)-Vx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ic(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Wx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Yx(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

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
	`)}function Zx(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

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
	`)}function Jx(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hx}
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
	`)}function Kx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ao||f===Eo)if(t.has(d)){let u=t.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let p=new Oo(u.height);return p.fromEquirectangularTexture(s,d),t.set(d,p),d.addEventListener("dispose",c),a(p.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,u=f===Ao||f===Eo,p=f===Oi||f===ts;if(u||p){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Mr(s)),g=u?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return u&&_&&_.height>0||p&&_&&l(_)?(n===null&&(n=new Mr(s)),g=u?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===Ao?d.mapping=Oi:f===Eo&&(d.mapping=ts),d}function l(d){let f=0,u=6;for(let p=0;p<u;p++)d[p]!==void 0&&f++;return f===u}function c(d){let f=d.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:m}}function $x(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Bn("WebGLRenderer: "+n+" extension not supported."),i}}}function Qx(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(u=>delete i[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id],o.unregister(u);let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,p){return i[p.id]!==void 0||(p.addEventListener("dispose",a),i[p.id]=new WeakRef(p),o.register(p,p.id,p),e.memory.geometries++),p}function h(u){let p=u.attributes;for(let g in p)t.update(p[g],s.ARRAY_BUFFER)}function m(u){let p=u.index,g=u.attributes.position,x=0;if(g===void 0)return;let _=p!==null?p.count:g.count-1,b=g.count>=65535?ms:ps,M=new b(Math.ceil(_/3)*6,1),T=M.array;if(p!==null){let v=p.array;x=p.version;for(let y=0,C=0;y<_;y+=3){let w=v[y+0],I=v[y+1],N=v[y+2];T[C++]=w,T[C++]=I,T[C++]=I,T[C++]=N,T[C++]=N,T[C++]=w}}else{x=g.version;for(let v=0,y=0;v<_;v+=3){let C=v+0,w=v+1,I=v+2;T[y++]=C,T[y++]=w,T[y++]=w,T[y++]=I,T[y++]=I,T[y++]=C}}M.version=x;let S=r.get(u);S&&t.remove(S),r.set(u,M)}function d(u){let p=r.get(u);if(p){let g=u.index;g!==null&&p.version<g.version&&m(u)}else m(u);return r.get(u)}function f(){for(let u in i){let p=i[u].deref();p!==void 0&&l(p)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function jx(s,t,e){let n;function i(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){s.drawElements(n,d,r,m*o),e.update(d,n,1)}function c(m,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,m*o,f),e.update(d,n,f))}function h(m,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,f);let p=0;for(let g=0;g<f;g++)p+=d[g];e.update(p,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function t1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function e1(s,t,e){let n=new WeakMap,i=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==m){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;f===!0&&(b=1),u===!0&&(b=2),p===!0&&(b=3);let M=a.attributes.position.count*b,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*T*4*m),v=new jr(S,M,T,m);v.type=gn,v.needsUpdate=!0;let y=b*4;for(let w=0;w<m;w++){let I=g[w],N=x[w],L=_[w],U=M*T*4*w;for(let B=0;B<I.count;B++){let k=B*y;f===!0&&(i.fromBufferAttribute(I,B),S[U+k+0]=i.x,S[U+k+1]=i.y,S[U+k+2]=i.z,S[U+k+3]=0),u===!0&&(i.fromBufferAttribute(N,B),S[U+k+4]=i.x,S[U+k+5]=i.y,S[U+k+6]=i.z,S[U+k+7]=0),p===!0&&(i.fromBufferAttribute(L,B),S[U+k+8]=i.x,S[U+k+9]=i.y,S[U+k+10]=i.z,S[U+k+11]=L.itemSize===4?i.w:1)}}d={count:m,texture:v,size:new rt(M,T)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let p=0;p<c.length;p++)f+=c[p];let u=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function n1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,m=c.geometry,d=t.get(c,m);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var i1={[_h]:"LINEAR_TONE_MAPPING",[vh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[wo]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function s1(s,t,e,n,i,r){let o=new ln(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new re;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let m=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,m),f=new Mo(-1,1,1,-1,0,1),u=null,p=null,g=!1,x,_=null,b=[],M=!1,T=performance.now();this.setSize=function(S,v){o.setSize(S,v),a!==null&&a.setSize(S,v),l!==null&&l.setSize(S,v);for(let y=0;y<b.length;y++){let C=b[y];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,y=o.height;b.length>0&&a===null&&(a=new ln(v,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(v,y,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&b.some(w=>w.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Di(v,y),r===!0&&(c.format=xi,c.type=bs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let w=0;w<b.length;w++){let I=b[w];I.setSize&&I.setSize(v,y),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(S,v){if(g||S.toneMapping===Nn&&b.length===0)return!1;if(_=v,v!==null){let y=v.width,C=v.height;(o.width!==y||o.height!==C)&&this.setSize(y,C)}return M===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=Nn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,g=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let C=o,w=a;for(let I=0;I<b.length;I++){let N=b[I];N.enabled!==!1&&(N.render(S,w,C,y),N.needsSwap!==!1&&(C=w,w=w===a?l:a))}if(u!==S.outputColorSpace||p!==S.toneMapping){u=S.outputColorSpace,p=S.toneMapping,m.defines={},me.getTransfer(u)===Te&&(m.defines.SRGB_TRANSFER="");let I=i1[p];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),m.dispose()}}var Uf=new Mn,Ff=new Di(1,1),Of=new oo(1),Bf=new jr,zf=new tr,kf=new ro,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function br(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=pf[i];if(r===void 0&&(r=new Float32Array(i),pf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function en(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function rc(s,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function r1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2fv(this.addr,t),nn(e,t)}}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;s.uniform3fv(this.addr,t),nn(e,t)}}function l1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4fv(this.addr,t),nn(e,t)}}function c1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;_f.set(n),s.uniformMatrix2fv(this.addr,!1,_f),nn(e,n)}}function h1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;xf.set(n),s.uniformMatrix3fv(this.addr,!1,xf),nn(e,n)}}function u1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;gf.set(n),s.uniformMatrix4fv(this.addr,!1,gf),nn(e,n)}}function d1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function f1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2iv(this.addr,t),nn(e,t)}}function p1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3iv(this.addr,t),nn(e,t)}}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4iv(this.addr,t),nn(e,t)}}function g1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2uiv(this.addr,t),nn(e,t)}}function _1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3uiv(this.addr,t),nn(e,t)}}function v1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4uiv(this.addr,t),nn(e,t)}}function oc(s){return s.version===0&&(s.compareFunction=Nh,s.needsUpdate=!0),s}function y1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=oc(Ff):r=Uf,e.setTexture2D(t||r,i)}function M1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||zf,i)}function S1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=oc(Of):r=kf,e.setTextureCube(t||r,i)}function b1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Bf,i)}function T1(s){switch(s){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return d1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(s,t){s.uniform1fv(this.addr,t)}function A1(s,t){let e=br(t,this.size,2);s.uniform2fv(this.addr,e)}function E1(s,t){let e=br(t,this.size,3);s.uniform3fv(this.addr,e)}function C1(s,t){let e=br(t,this.size,4);s.uniform4fv(this.addr,e)}function R1(s,t){let e=br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function I1(s,t){let e=br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function P1(s,t){let e=br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function L1(s,t){s.uniform1iv(this.addr,t)}function D1(s,t){s.uniform2iv(this.addr,t)}function N1(s,t){s.uniform3iv(this.addr,t)}function U1(s,t){s.uniform4iv(this.addr,t)}function F1(s,t){s.uniform1uiv(this.addr,t)}function O1(s,t){s.uniform2uiv(this.addr,t)}function B1(s,t){s.uniform3uiv(this.addr,t)}function z1(s,t){s.uniform4uiv(this.addr,t)}function k1(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=oc(Ff):o=Uf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function G1(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||zf,r[o])}function V1(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=oc(Of):o=kf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function H1(s,t,e){let n=this.cache,i=t.length,r=rc(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Bf,r[o])}function W1(s){switch(s){case 5126:return w1;case 35664:return A1;case 35665:return E1;case 35666:return C1;case 35674:return R1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return N1;case 35669:case 35673:return U1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return H1}}var Kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=T1(e.type)}},$h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},Qh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function vf(s,t){s.seq.push(t),s.map[t.id]=t}function q1(s,t,e){let n=s.name,i=n.length;for(Yh.lastIndex=0;;){let r=Yh.exec(n),o=Yh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){vf(e,c===void 0?new Kh(a,s,t):new $h(a,s,t));break}else{let m=e.map[a];m===void 0&&(m=new Qh(a),vf(e,m)),e=m}}}var yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);q1(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function yf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var X1=37297,Y1=0;function Z1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mf=new jt;function J1(s){me._getMatrix(Mf,me.workingColorSpace,s);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(s)){case Jr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Sf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Z1(s.getShaderSource(t),a)}else return r}function K1(s,t){let e=J1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $1={[_h]:"Linear",[vh]:"Reinhard",[yh]:"Cineon",[wo]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function Q1(s,t){let e=$1[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ec=new P;function j1(){me.getLuminanceCoefficients(ec);let s=ec.x.toFixed(4),t=ec.y.toFixed(4),e=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function e_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Fo(s){return s!==""}function bf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(s){return s.replace(i_,s_)}function s_(s,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jh(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wf(s){return s.replace(r_,o_)}function o_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Af(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var a_={[bo]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function l_(s){return a_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[ts]:"ENVMAP_MODE_REFRACTION"};function h_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":c_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var u_={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Od]:"ENVMAP_BLENDING_ADD"};function d_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":u_[s.combine]||"ENVMAP_BLENDING_NONE"}function f_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=h_(e),m=d_(e),d=t_(e),f=e_(r),u=i.createProgram(),p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(p=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?le.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Q1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fo).join(`
`)),o=jh(o),o=bf(o,e),o=Tf(o,e),a=jh(a),a=bf(a,e),a=Tf(a,e),o=wf(o),a=wf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+p+o,b=x+g+a,M=yf(i,i.VERTEX_SHADER,_),T=yf(i,i.FRAGMENT_SHADER,b);i.attachShader(u,M),i.attachShader(u,T),e.index0AttributeName!==void 0?i.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(u,0,"position"),i.linkProgram(u);function S(w){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(u)||"",N=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(T)||"",U=I.trim(),B=N.trim(),k=L.trim(),z=!0,$=!0;if(i.getProgramParameter(u,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,u,M,T);else{let X=Sf(i,M,"vertex"),Q=Sf(i,T,"fragment");Jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(u,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+X+`
`+Q)}else U!==""?qt("WebGLProgram: Program Info Log:",U):(B===""||k==="")&&($=!1);$&&(w.diagnostics={runnable:z,programLog:U,vertexShader:{log:B,prefix:p},fragmentShader:{log:k,prefix:g}})}i.deleteShader(M),i.deleteShader(T),v=new yr(i,u),y=n_(i,u)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(u,X1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=T,this}var p_=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eu(t),e.set(t,n)),n}},eu=class{constructor(t){this.id=p_++,this.code=t,this.usedTimes=0}};function m_(s){return s===es||s===Lo||s===Do}function g_(s,t,e,n,i,r){let o=new to,a=new tu,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function u(v,y,C,w,I,N){let L=w.fog,U=I.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,k),$=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ht=Q!==void 0?Q.length:0,pt=0;U.morphAttributes.position!==void 0&&(pt=1),U.morphAttributes.normal!==void 0&&(pt=2),U.morphAttributes.color!==void 0&&(pt=3);let Ot,J,Y,st;if($){let Ct=vi[$];Ot=Ct.vertexShader,J=Ct.fragmentShader}else{Ot=v.vertexShader,J=v.fragmentShader;let Ct=a.getVertexShaderStage(v),oe=a.getFragmentShaderStage(v);a.update(v,Ct,oe),Y=Ct.id,st=oe.id}let Tt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Nt=I.isInstancedMesh===!0,Ae=I.isBatchedMesh===!0,Vt=!!v.map,ce=!!v.matcap,_e=!!z,nt=_e&&z.isPMREMTexture===!0,vt=!!v.aoMap,mt=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,wt=!!v.normalMap,ne=!!v.displacementMap,Gt=!!v.emissiveMap,he=!!v.metalnessMap,fe=!!v.roughnessMap,Se=v.anisotropy>0,O=v.clearcoat>0,We=v.diffuseRoughness>0,ue=v.dispersion>0,Ce=v.retroreflectivity>0,xt=v.iridescence>0,Ge=v.sheen>0,Zt=v.transmission>0,te=Se&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,A=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,ot=We&&!!v.diffuseRoughnessMap,et=xt&&!!v.iridescenceMap,_t=xt&&!!v.iridescenceThicknessMap,Mt=Ge&&!!v.sheenColorMap,j=Ge&&!!v.sheenRoughnessMap,tt=!!v.specularMap,yt=!!v.specularColorMap,Lt=!!v.specularIntensityMap,D=Zt&&!!v.transmissionMap,K=Zt&&!!v.thicknessMap,at=!!v.gradientMap,ft=!!v.alphaMap,At=v.alphaTest>0,Et=!!v.alphaHash,$t=!!v.extensions,lt=Nn;v.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(lt=s.toneMapping);let se=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,kt={shaderID:$,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:J,defines:v.defines,customVertexShaderID:Y,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ae,batchingColor:Ae&&I._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&I.instanceColor!==null,instancingMorph:Nt&&I.morphTexture!==null,outputColorSpace:Tt===null?s.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Vt,matcap:ce,envMap:_e,envMapMode:_e&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?se.length-1:null,envMapSize:nt?se[0].width:null,aoMap:vt,lightMap:mt,bumpMap:Pt,normalMap:wt,displacementMap:ne,emissiveMap:Gt,normalMapObjectSpace:wt&&v.normalMapType===Gd,normalMapTangentSpace:wt&&v.normalMapType===No,packedNormalMap:wt&&v.normalMapType===No&&m_(v.normalMap.format),metalnessMap:he,roughnessMap:fe,anisotropy:Se,anisotropyMap:te,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:G,diffuseRoughness:We,diffuseRoughnessMap:ot,dispersion:ue,retroreflection:Ce,iridescence:xt,iridescenceMap:et,iridescenceThicknessMap:_t,sheen:Ge,sheenColorMap:Mt,sheenRoughnessMap:j,specularMap:tt,specularColorMap:yt,specularIntensityMap:Lt,transmission:Zt,transmissionMap:D,thicknessMap:K,gradientMap:at,opaque:v.transparent===!1&&v.blending===gr&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:At,alphaHash:Et,combine:v.combine,mapUv:Vt&&f(v.map.channel),aoMapUv:vt&&f(v.aoMap.channel),lightMapUv:mt&&f(v.lightMap.channel),bumpMapUv:Pt&&f(v.bumpMap.channel),normalMapUv:wt&&f(v.normalMap.channel),displacementMapUv:ne&&f(v.displacementMap.channel),emissiveMapUv:Gt&&f(v.emissiveMap.channel),metalnessMapUv:he&&f(v.metalnessMap.channel),roughnessMapUv:fe&&f(v.roughnessMap.channel),anisotropyMapUv:te&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(v.sheenRoughnessMap.channel),specularMapUv:tt&&f(v.specularMap.channel),specularColorMapUv:yt&&f(v.specularColorMap.channel),specularIntensityMapUv:Lt&&f(v.specularIntensityMap.channel),transmissionMapUv:D&&f(v.transmissionMap.channel),thicknessMapUv:K&&f(v.thicknessMap.channel),alphaMapUv:ft&&f(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(wt||Se),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Vt||ft),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&wt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:pt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:Vt&&v.map.isVideoTexture===!0&&me.getTransfer(v.map.colorSpace)===Te,decodeVideoTextureEmissive:Gt&&v.emissiveMap.isVideoTexture===!0&&me.getTransfer(v.emissiveMap.colorSpace)===Te,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ue,flipSided:v.side===tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:$t&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&v.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(y,v),x(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function x(v,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let y=d[v.type],C;if(y){let w=vi[y];C=af.clone(w.uniforms)}else C=v.uniforms;return C}function b(v,y){let C=h.get(y);return C!==void 0?++C.usedTimes:(C=new f_(s,y,v,i),c.push(C),h.set(y,C)),C}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:S}}function x_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function __(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ef(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Cf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,u,p,g,x){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:u,materialVariant:o(d),groupOrder:p,renderOrder:d.renderOrder,z:g,group:x},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=u,_.materialVariant=o(d),_.groupOrder=p,_.renderOrder=d.renderOrder,_.z=g,_.group=x),t++,_}function l(d,f,u,p,g,x,_){_.reversedDepth===!0&&(g=-g);let b=a(d,f,u,p,g,x);u.transmission>0?n.push(b):u.transparent===!0?i.push(b):e.push(b)}function c(d,f,u,p,g,x){let _=a(d,f,u,p,g,x);u.transmission>0?n.unshift(_):u.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||__),n.length>1&&n.sort(f||Ef),i.length>1&&i.sort(f||Ef)}function m(){for(let d=t,f=s.length;d<f;d++){let u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:m,sort:h}}function v_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Cf,s.set(n,[o])):i>=r.length?(o=new Cf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Xt};break;case"SpotLight":e={position:new P,direction:new P,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function M_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var S_=0;function b_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function T_(s){let t=new y_,e=M_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new P,r=new Bt,o=new Bt;function a(c){let h=0,m=0,d=0,f=0,u=0,p=0,g=0,x=0,_=0,b=0,M=0,T=0,S=0,v=0,y=0,C=0;c.sort(b_);for(let I=0,N=c.length;I<N;I++){let L=c[I],U=L.color,B=L.intensity,k=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===es?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*B,m+=U.g*B,d+=U.b*B;else if(L.isSunLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[u]=Q,n.sunShadowMap[u]=z;let ht=X.getViewportCount();for(let pt=0;pt<ht;pt++)n.sunShadowMatrix[p+pt]=X.getMatrix(pt),n.sunShadowCascade[p+pt]=X._cascadeData[pt];p+=ht,u++}n.sun[f]=$,f++}else if(L.isDirectionalLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=L.shadow.matrix,T++}n.directional[g]=$,g++}else if(L.isSpotLight){let $=t.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(U).multiplyScalar(B),$.distance=k,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,n.spot[_]=$;let X=L.shadow;if(L.map&&(n.spotLightMap[y]=L.map,y++,X.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=z,v++}_++}else if(L.isRectAreaLight){let $=t.get(L);$.color.copy(U).multiplyScalar(B),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=$,b++}else if(L.isPointLight){let $=t.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){let X=L.shadow,Q=e.get(L);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=L.shadow.matrix,S++}n.point[x]=$,x++}else if(L.isHemisphereLight){let $=t.get(L);$.skyColor.copy(L.color).multiplyScalar(B),$.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[M]=$,M++}}b>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==x||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==M||w.numSunShadows!==u||w.numDirectionalShadows!==T||w.numPointShadows!==S||w.numSpotShadows!==v||w.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-C,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=g,w.pointLength=x,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=M,w.numSunShadows=u,w.numDirectionalShadows=T,w.numPointShadows=S,w.numSpotShadows=v,w.numSpotMaps=y,n.version=S_++)}function l(c,h){let m=0,d=0,f=0,u=0,p=0,g=0,x=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let M=c[_];if(M.isSunLight){let T=n.sun[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),m++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),d++}else if(M.isSpotLight){let T=n.spot[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(x),u++}else if(M.isRectAreaLight){let T=n.rectArea[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function Rf(s){let t=new T_(s),e=[],n=[],i=[];function r(m){h.camera=m,e.length=0,n.length=0,i.length=0}function o(m){m.isLightProbeGrid?i.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),i.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function w_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Rf(s),t.set(i,[a])):r>=o.length?(a=new Rf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,C_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],R_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],If=new Bt,Uo=new P,Zh=new P;function I_(s,t,e){let n=new Zi,i=new rt,r=new rt,o=new ye,a=new Qa,l=new ja,c={},h=e.maxTextureSize,m={[ji]:tn,[tn]:ji,[Ue]:Ue},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:A_,fragmentShader:E_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let u=new re;u.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new ut(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bo;let x=this.type;this.render=function(S,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===dl&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bo);let C=s.getRenderTarget(),w=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ys),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=x!==this.type;L&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=S.length;U<B;U++){let k=S[U],z=k.shadow;if(z===void 0){qt("WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let $=z.getFrameExtents();i.multiply($),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mr){if(k.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ln(i.x,i.y,{format:es,type:bn,minFilter:je,magFilter:je,generateMipmaps:!1}),z.map.texture.name=k.name+".shadowMap",z.map.depthTexture=new Di(i.x,i.y,gn),z.map.depthTexture.name=k.name+".shadowMapDepth",z.map.depthTexture.format=di,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be}else k.isPointLight?(z.map=new Oo(i.x),z.map.depthTexture=new oo(i.x,ti)):(z.map=new ln(i.x,i.y),z.map.depthTexture=new Di(i.x,i.y,ti)),z.map.depthTexture.name=k.name+".shadowMap",z.map.depthTexture.format=di,this.type===bo?(z.map.depthTexture.compareFunction=X?Dh:Lh,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Be,z.map.depthTexture.magFilter=Be);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();k.isPointLight!==!0&&z.updateMatrices(k,y);let ht=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:y.layers;for(let pt=0;pt<Q;pt++){let Ot=z.getCamera(pt);if(k.isPointLight){let J=z.camera,Y=z.matrix,st=k.distance||J.far;st!==J.far&&(J.far=st,J.updateProjectionMatrix()),Uo.setFromMatrixPosition(k.matrixWorld),J.position.copy(Uo),Zh.copy(J.position),Zh.add(C_[pt]),J.up.copy(R_[pt]),J.lookAt(Zh),J.updateMatrixWorld(),Y.makeTranslation(-Uo.x,-Uo.y,-Uo.z),If.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(If,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,pt),s.clear();else{pt===0&&(s.setRenderTarget(z.map),s.clear());let J=z.getViewport(pt);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o)}n=z.getFrustum(pt),M(v,y,Ot,k,ht,this.type)}z.isPointLightShadow!==!0&&this.type===mr&&_(z,y),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,s.setRenderTarget(C,w,I)};function _(S,v){let y=t.update(p);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(i.x,i.y,{format:es,type:bn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,y,d,p,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,y,f,p,null)}function b(S,v,y,C){let w=null,I=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)w=I;else if(w=y.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=w.uuid,L=v.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let B=U[L];B===void 0&&(B=w.clone(),U[L]=B,v.addEventListener("dispose",T)),w=B}if(w.visible=v.visible,w.wireframe=v.wireframe,C===mr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:m[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let N=s.properties.get(w);N.light=y}return w}function M(S,v,y,C,w,I){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===mr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let U=t.update(S),B=S.material;if(Array.isArray(B)){let k=U.groups;for(let z=0,$=k.length;z<$;z++){let X=k[z],Q=B[X.materialIndex];if(Q&&Q.visible){let ht=b(S,Q,C,I);S.onBeforeShadow(s,S,v,y,U,ht,X),s.renderBufferDirect(y,null,U,ht,S,X),S.onAfterShadow(s,S,v,y,U,ht,X)}}}else if(B.visible){let k=b(S,B,C,I);S.onBeforeShadow(s,S,v,y,U,k,null),s.renderBufferDirect(y,null,U,k,S,null),S.onAfterShadow(s,S,v,y,U,k,null)}}let L=S.children;for(let U=0,B=L.length;U<B;U++)M(L[U],v,y,C,w,I)}function T(S){S.target.removeEventListener("dispose",T);for(let y in c){let C=c[y],w=S.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function P_(s,t){function e(){let D=!1,K=new ye,at=null,ft=new ye(0,0,0,0);return{setMask:function(At){at!==At&&!D&&(s.colorMask(At,At,At,At),at=At)},setLocked:function(At){D=At},setClear:function(At,Et,$t,lt,se){se===!0&&(At*=lt,Et*=lt,$t*=lt),K.set(At,Et,$t,lt),ft.equals(K)===!1&&(s.clearColor(At,Et,$t,lt),ft.copy(K))},reset:function(){D=!1,at=null,ft.set(-1,0,0,0)}}}function n(){let D=!1,K=!1,at=null,ft=null,At=null;return{setReversed:function(Et){if(K!==Et){let $t=t.get("EXT_clip_control");Et?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),K=Et;let lt=At;At=null,this.setClear(lt)}},getReversed:function(){return K},setTest:function(Et){Et?dt(s.DEPTH_TEST):Nt(s.DEPTH_TEST)},setMask:function(Et){at!==Et&&!D&&(s.depthMask(Et),at=Et)},setFunc:function(Et){if(K&&(Et=$d[Et]),ft!==Et){switch(Et){case Ia:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Ks:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case Na:s.depthFunc(s.GEQUAL);break;case Ua:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Et}},setLocked:function(Et){D=Et},setClear:function(Et){At!==Et&&(At=Et,K&&(Et=1-Et),s.clearDepth(Et))},reset:function(){D=!1,at=null,ft=null,At=null,K=!1}}}function i(){let D=!1,K=null,at=null,ft=null,At=null,Et=null,$t=null,lt=null,se=null;return{setTest:function(kt){D||(kt?dt(s.STENCIL_TEST):Nt(s.STENCIL_TEST))},setMask:function(kt){K!==kt&&!D&&(s.stencilMask(kt),K=kt)},setFunc:function(kt,Ct,oe){(at!==kt||ft!==Ct||At!==oe)&&(s.stencilFunc(kt,Ct,oe),at=kt,ft=Ct,At=oe)},setOp:function(kt,Ct,oe){(Et!==kt||$t!==Ct||lt!==oe)&&(s.stencilOp(kt,Ct,oe),Et=kt,$t=Ct,lt=oe)},setLocked:function(kt){D=kt},setClear:function(kt){se!==kt&&(s.clearStencil(kt),se=kt)},reset:function(){D=!1,K=null,at=null,ft=null,At=null,Et=null,$t=null,lt=null,se=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},m={},d={},f=new WeakMap,u=[],p=null,g=!1,x=null,_=null,b=null,M=null,T=null,S=null,v=null,y=new Xt(0,0,0),C=0,w=!1,I=null,N=null,L=null,U=null,B=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=$>=2);let Q=null,ht={},pt=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),J=new ye().fromArray(pt),Y=new ye().fromArray(Ot);function st(D,K,at,ft){let At=new Uint8Array(4),Et=s.createTexture();s.bindTexture(D,Et),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<at;$t++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,At):s.texImage2D(K+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,At);return Et}let Tt={};Tt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Tt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Tt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(s.DEPTH_TEST),o.setFunc(Ks),wt(!1),ne(ph),dt(s.CULL_FACE),mt(ys);function dt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Nt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ae(D,K){return D===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===K&&d[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),d[s.DRAW_FRAMEBUFFER]=K,d[s.READ_FRAMEBUFFER]=K,!0):d[D]===K?!1:(s.bindFramebuffer(D,K),d[D]=K,!0)}function Vt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),d[D]||null}function ce(D,K){let at=u,ft=!1;if(D){at=f.get(K),at===void 0&&(at=[],f.set(K,at));let At=D.textures;if(at.length!==At.length||at[0]!==s.COLOR_ATTACHMENT0){for(let Et=0,$t=At.length;Et<$t;Et++)at[Et]=s.COLOR_ATTACHMENT0+Et;at.length=At.length,ft=!0}}else at[0]!==s.BACK&&(at[0]=s.BACK,ft=!0);ft&&s.drawBuffers(at)}function _e(D){return p!==D?(s.useProgram(D),p=D,!0):!1}let nt={[Ss]:s.FUNC_ADD,[yd]:s.FUNC_SUBTRACT,[Md]:s.FUNC_REVERSE_SUBTRACT};nt[Sd]=s.MIN,nt[bd]=s.MAX;let vt={[Td]:s.ZERO,[To]:s.ONE,[wd]:s.SRC_COLOR,[xh]:s.SRC_ALPHA,[Pd]:s.SRC_ALPHA_SATURATE,[Rd]:s.DST_COLOR,[Ed]:s.DST_ALPHA,[Ad]:s.ONE_MINUS_SRC_COLOR,[xr]:s.ONE_MINUS_SRC_ALPHA,[Id]:s.ONE_MINUS_DST_COLOR,[Cd]:s.ONE_MINUS_DST_ALPHA,[Ld]:s.CONSTANT_COLOR,[Dd]:s.ONE_MINUS_CONSTANT_COLOR,[Nd]:s.CONSTANT_ALPHA,[Ud]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(D,K,at,ft,At,Et,$t,lt,se,kt){if(D===ys){g===!0&&(Nt(s.BLEND),g=!1);return}if(g===!1&&(dt(s.BLEND),g=!0),D!==fl){if(D!==x||kt!==w){if((_!==Ss||T!==Ss)&&(s.blendEquation(s.FUNC_ADD),_=Ss,T=Ss),kt)switch(D){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ms:s.blendFunc(s.ONE,s.ONE);break;case mh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Jt("WebGLState: Invalid blending: ",D);break}else switch(D){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",D);break}b=null,M=null,S=null,v=null,y.set(0,0,0),C=0,x=D,w=kt}return}At=At||K,Et=Et||at,$t=$t||ft,(K!==_||At!==T)&&(s.blendEquationSeparate(nt[K],nt[At]),_=K,T=At),(at!==b||ft!==M||Et!==S||$t!==v)&&(s.blendFuncSeparate(vt[at],vt[ft],vt[Et],vt[$t]),b=at,M=ft,S=Et,v=$t),(lt.equals(y)===!1||se!==C)&&(s.blendColor(lt.r,lt.g,lt.b,se),y.copy(lt),C=se),x=D,w=!1}function Pt(D,K){D.side===Ue?Nt(s.CULL_FACE):dt(s.CULL_FACE);let at=D.side===tn;K&&(at=!at),wt(at),D.blending===gr&&D.transparent===!1?mt(ys):mt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ft=D.stencilWrite;a.setTest(ft),ft&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function wt(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function ne(D){D!==_d?(dt(s.CULL_FACE),D!==N&&(D===ph?s.cullFace(s.BACK):D===vd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Nt(s.CULL_FACE),N=D}function Gt(D){D!==L&&(z&&s.lineWidth(D),L=D)}function he(D,K,at){D?(dt(s.POLYGON_OFFSET_FILL),(U!==K||B!==at)&&(U=K,B=at,o.getReversed()&&(K=-K,at=-at),s.polygonOffset(K,at))):Nt(s.POLYGON_OFFSET_FILL)}function fe(D){D?dt(s.SCISSOR_TEST):Nt(s.SCISSOR_TEST)}function Se(D){D===void 0&&(D=s.TEXTURE0+k-1),Q!==D&&(s.activeTexture(D),Q=D)}function O(D,K,at){at===void 0&&(Q===null?at=s.TEXTURE0+k-1:at=Q);let ft=ht[at];ft===void 0&&(ft={type:void 0,texture:void 0},ht[at]=ft),(ft.type!==D||ft.texture!==K)&&(Q!==at&&(s.activeTexture(at),Q=at),s.bindTexture(D,K||Tt[D]),ft.type=D,ft.texture=K)}function We(){let D=ht[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ue(){try{s.compressedTexImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ce(){try{s.compressedTexImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function xt(){try{s.texSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Ge(){try{s.texSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function te(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function R(){try{s.texStorage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function A(){try{s.texStorage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function G(){try{s.texImage2D(...arguments)}catch(D){Jt("WebGLState:",D)}}function ot(){try{s.texImage3D(...arguments)}catch(D){Jt("WebGLState:",D)}}function et(D){return m[D]!==void 0?m[D]:s.getParameter(D)}function _t(D,K){m[D]!==K&&(s.pixelStorei(D,K),m[D]=K)}function Mt(D){J.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function j(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function tt(D,K){let at=c.get(K);at===void 0&&(at=new WeakMap,c.set(K,at));let ft=at.get(D);ft===void 0&&(ft=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,ft,ft),at.set(D,ft))}function yt(D,K,at){let At=c.get(K).get(D);l[At]!==at&&(s.bindBufferBase(s.UNIFORM_BUFFER,At,at),l[At]=at)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},m={},Q=null,ht={},d={},l={},f=new WeakMap,u=[],p=null,g=!1,x=null,_=null,b=null,M=null,T=null,S=null,v=null,y=new Xt(0,0,0),C=0,w=!1,I=null,N=null,L=null,U=null,B=null,J.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Nt,bindFramebuffer:Ae,getBoundFramebuffer:Vt,drawBuffers:ce,useProgram:_e,setBlending:mt,setMaterial:Pt,setFlipSided:wt,setCullFace:ne,setLineWidth:Gt,setPolygonOffset:he,setScissorTest:fe,activeTexture:Se,bindTexture:O,unbindTexture:We,compressedTexImage2D:ue,compressedTexImage3D:Ce,texImage2D:G,texImage3D:ot,pixelStorei:_t,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:yt,texStorage2D:R,texStorage3D:A,texSubImage2D:xt,texSubImage3D:Ge,compressedTexSubImage2D:Zt,compressedTexSubImage3D:te,scissor:Mt,viewport:j,reset:Lt}}function L_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,m=new Set,d,f=new WeakMap,u=new Set,p=new FinalizationRegistry(R=>u.delete(R)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,A){return g?new OffscreenCanvas(R,A):Kr("canvas")}function _(R,A,G){let ot=1,et=te(R);if((et.width>G||et.height>G)&&(ot=G/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let _t=Math.floor(ot*et.width),Mt=Math.floor(ot*et.height);d===void 0&&(d=x(_t,Mt));let j=A?x(_t,Mt):d;return j.width=_t,j.height=Mt,j.getContext("2d").drawImage(R,0,0,_t,Mt),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+_t+"x"+Mt+")."),j}else return"data"in R&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function b(R){return R.type===gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(R,A,G,ot,et,_t=!1){if(R!==null){if(s[R]!==void 0)return s[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Mt;ot&&(Mt=t.get("EXT_texture_norm16"),Mt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8),G===s.UNSIGNED_SHORT&&Mt&&(j=Mt.R16_EXT),G===s.SHORT&&Mt&&(j=Mt.R16_SNORM_EXT)),A===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),A===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8),G===s.UNSIGNED_SHORT&&Mt&&(j=Mt.RG16_EXT),G===s.SHORT&&Mt&&(j=Mt.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),A===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),A===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),A===s.RGB&&(G===s.UNSIGNED_SHORT&&Mt&&(j=Mt.RGB16_EXT),G===s.SHORT&&Mt&&(j=Mt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),A===s.RGBA){let tt=_t?Jr:me.getTransfer(et);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=tt===Te?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&Mt&&(j=Mt.RGBA16_EXT),G===s.SHORT&&Mt&&(j=Mt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,A){let G;return R?A===null||A===ti||A===bs?G=s.DEPTH24_STENCIL8:A===gn?G=s.DEPTH32F_STENCIL8:A===_r&&(G=s.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ti||A===bs?G=s.DEPTH_COMPONENT24:A===gn?G=s.DEPTH_COMPONENT32F:A===_r&&(G=s.DEPTH_COMPONENT16),G}function y(R,A){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Be&&R.minFilter!==je?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function C(R){let A=new WeakRef(R);n.get(R).__ref=A,u.add(A),p.register(R,A,A)}function w(R){let A=n.get(R).__ref;A!==void 0&&(u.delete(A),p.unregister(A))}function I(R){L(R.target)}function N(R){U(R.target)}function L(R){R.removeEventListener("dispose",I),w(R),k(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&m.delete(R)}function U(R){R.removeEventListener("dispose",N),w(R),$(R)}function B(){for(let R of u){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):L(A))}u.clear(),m.clear()}function k(R){let A=n.get(R);if(A.__webglInit===void 0)return;let G=R.source,ot=f.get(G);if(ot){let et=ot[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&z(R),Object.keys(ot).length===0&&f.delete(G)}n.remove(R)}function z(R){let A=n.get(R);s.deleteTexture(A.__webglTexture);let G=R.source,ot=f.get(G);delete ot[A.__cacheKey],o.memory.textures--}function $(R){let A=n.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&L(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let _t=0;_t<A.__webglFramebuffer[et].length;_t++)s.deleteFramebuffer(A.__webglFramebuffer[et][_t]);else s.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)s.deleteFramebuffer(A.__webglFramebuffer[et]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=R.textures;for(let et=0,_t=ot.length;et<_t;et++){let Mt=n.get(ot[et]);Mt.__webglTexture&&(s.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(ot[et])}n.remove(R)}let X=0;function Q(){X=0}function ht(){return X}function pt(R){X=R}function Ot(){let R=X;return R>=i.maxTextures&&qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function J(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function Y(R,A){let G=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let ot=R.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(G,R,A);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+A)}function st(R,A){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){mt(G,R,A);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+A)}function Tt(R,A){let G=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){mt(G,R,A);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+A)}function dt(R,A){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Pt(G,R,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+A)}let Nt={[Qn]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},Ae={[Be]:s.NEAREST,[ml]:s.NEAREST_MIPMAP_NEAREST,[wh]:s.NEAREST_MIPMAP_LINEAR,[je]:s.LINEAR,[zd]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},Vt={[Hd]:s.NEVER,[Nh]:s.ALWAYS,[Wd]:s.LESS,[Lh]:s.LEQUAL,[qd]:s.EQUAL,[Dh]:s.GEQUAL,[Xd]:s.GREATER,[Yd]:s.NOTEQUAL};function ce(R,A){let G=A.magFilter,ot=A.minFilter;if(A.type===gn&&A.format!==di&&A.format!==xi&&t.has("OES_texture_float_linear")===!1&&((G!==Be||ot!==Be&&ot!==ml)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Be,ot=ot!==Be&&ot!==je&&A.mipmaps.length>0?ml:Be),s.texParameteri(R,s.TEXTURE_WRAP_S,Nt[A.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Nt[A.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Nt[A.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ae[G]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ae[ot]),A.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Be||A.minFilter!==wh&&A.minFilter!==Bi||A.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function _e(R,A){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",I),C(A));let ot=A.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let _t=J(A);if(_t!==R.__cacheKey){et[_t]===void 0&&(et[_t]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[_t].usedTimes++;let Mt=et[R.__cacheKey];Mt!==void 0&&(et[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&z(A)),R.__cacheKey=_t,R.__webglTexture=et[_t].texture}return G}function nt(R,A,G){return Math.floor(Math.floor(R/G)/A)}function vt(R,A,G,ot){let _t=R.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,G,ot,A.data);else{_t.sort((Lt,D)=>Lt.start-D.start);let Mt=0;for(let Lt=1;Lt<_t.length;Lt++){let D=_t[Mt],K=_t[Lt],at=D.start+D.count,ft=nt(K.start,A.width,4),At=nt(D.start,A.width,4);K.start<=at+1&&ft===At&&nt(K.start+K.count-1,A.width,4)===ft?D.count=Math.max(D.count,K.start+K.count-D.start):(++Mt,_t[Mt]=K)}_t.length=Mt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),yt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Lt=0,D=_t.length;Lt<D;Lt++){let K=_t[Lt],at=Math.floor(K.start/4),ft=Math.ceil(K.count/4),At=at%A.width,Et=Math.floor(at/A.width),$t=ft,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,At),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,At,Et,$t,lt,G,ot,A.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,yt)}}function mt(R,A,G){let ot=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=s.TEXTURE_3D);let et=_e(R,A),_t=A.source;e.bindTexture(ot,R.__webglTexture,s.TEXTURE0+G);let Mt=n.get(_t);if(_t.version!==Mt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let lt=me.getPrimaries(me.workingColorSpace),se=A.colorSpace===zi?null:me.getPrimaries(A.colorSpace),kt=A.colorSpace===zi||lt===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=_(A.image,!1,i.maxTextureSize);tt=Zt(A,tt);let yt=r.convert(A.format,A.colorSpace),Lt=r.convert(A.type),D=S(A.internalFormat,yt,Lt,A.normalized,A.colorSpace,A.isVideoTexture);ce(ot,A);let K,at=A.mipmaps,ft=A.isVideoTexture!==!0,At=Mt.__version===void 0||et===!0,Et=_t.dataReady,$t=y(A,tt);if(A.isDepthTexture)D=v(A.format===xi,A.type),At&&(ft?e.texStorage2D(s.TEXTURE_2D,1,D,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,D,tt.width,tt.height,0,yt,Lt,null));else if(A.isDataTexture)if(at.length>0){ft&&At&&e.texStorage2D(s.TEXTURE_2D,$t,D,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],ft?Et&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,yt,Lt,K.data):e.texImage2D(s.TEXTURE_2D,lt,D,K.width,K.height,0,yt,Lt,K.data);A.generateMipmaps=!1}else ft?(At&&e.texStorage2D(s.TEXTURE_2D,$t,D,tt.width,tt.height),Et&&vt(A,tt,yt,Lt)):e.texImage2D(s.TEXTURE_2D,0,D,tt.width,tt.height,0,yt,Lt,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,at[0].width,at[0].height,tt.depth);for(let lt=0,se=at.length;lt<se;lt++)if(K=at[lt],A.format!==Vn)if(yt!==null)if(ft){if(Et)if(A.layerUpdates.size>0){let kt=Gh(K.width,K.height,A.format,A.type);for(let Ct of A.layerUpdates){let oe=K.data.subarray(Ct*kt/K.data.BYTES_PER_ELEMENT,(Ct+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,Ct,K.width,K.height,1,yt,oe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,yt,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,D,K.width,K.height,tt.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,K.width,K.height,tt.depth,yt,Lt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,D,K.width,K.height,tt.depth,0,yt,Lt,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ft&&At&&e.texStorage2D(s.TEXTURE_2D,$t,D,at[0].width,at[0].height);for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],A.format!==Vn?yt!==null?ft?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,yt,K.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,D,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,K.width,K.height,yt,Lt,K.data):e.texImage2D(s.TEXTURE_2D,lt,D,K.width,K.height,0,yt,Lt,K.data)}else if(A.isDataArrayTexture)if(ft){if(At&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,D,tt.width,tt.height,tt.depth),Et)if(A.layerUpdates.size>0){let lt=Gh(tt.width,tt.height,A.format,A.type);for(let se of A.layerUpdates){let kt=tt.data.subarray(se*lt/tt.data.BYTES_PER_ELEMENT,(se+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,tt.width,tt.height,1,yt,Lt,kt)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(A.isData3DTexture)ft?(At&&e.texStorage3D(s.TEXTURE_3D,$t,D,tt.width,tt.height,tt.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,yt,Lt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,D,tt.width,tt.height,tt.depth,0,yt,Lt,tt.data);else if(A.isFramebufferTexture){if(At)if(ft)e.texStorage2D(s.TEXTURE_2D,$t,D,tt.width,tt.height);else{let lt=tt.width,se=tt.height;for(let kt=0;kt<$t;kt++)e.texImage2D(s.TEXTURE_2D,kt,D,lt,se,0,yt,Lt,null),lt>>=1,se>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let lt=s.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),m.add(A),lt.onpaint=oe=>{let qe=oe.changedElements;for(let Xn of m)qe.includes(Xn.image)&&(Xn.needsUpdate=!0)},lt.requestPaint();return}let se;try{se=lt.getElementImageDefaultSize(tt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;lt.requestPaint();return}let kt=Math.ceil(se.width),Ct=Math.ceil(se.height);if(kt===0||Ct===0)return;(At||R.__width!==kt||R.__height!==Ct)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,kt,Ct,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=kt,R.__height=Ct),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,tt,{width:kt,height:Ct}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(at.length>0){if(ft&&At){let lt=te(at[0]);e.texStorage2D(s.TEXTURE_2D,$t,D,lt.width,lt.height)}for(let lt=0,se=at.length;lt<se;lt++)K=at[lt],ft?Et&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,yt,Lt,K):e.texImage2D(s.TEXTURE_2D,lt,D,yt,Lt,K);A.generateMipmaps=!1}else if(ft){if(At){let lt=te(tt);e.texStorage2D(s.TEXTURE_2D,$t,D,lt.width,lt.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,Lt,tt)}else e.texImage2D(s.TEXTURE_2D,0,D,yt,Lt,tt);b(A)&&A.mipmapsAutoUpdate===!0&&M(ot),Mt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Pt(R,A,G){if(A.image.length!==6)return;let ot=_e(R,A),et=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+G);let _t=n.get(et);if(et.version!==_t.__version||ot===!0){e.activeTexture(s.TEXTURE0+G);let Mt=me.getPrimaries(me.workingColorSpace),j=A.colorSpace===zi?null:me.getPrimaries(A.colorSpace),tt=A.colorSpace===zi||Mt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let yt=A.isCompressedTexture||A.image[0].isCompressedTexture,Lt=A.image[0]&&A.image[0].isDataTexture,D=[];for(let Ct=0;Ct<6;Ct++)!yt&&!Lt?D[Ct]=_(A.image[Ct],!0,i.maxCubemapSize):D[Ct]=Lt?A.image[Ct].image:A.image[Ct],D[Ct]=Zt(A,D[Ct]);let K=D[0],at=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),At=S(A.internalFormat,at,ft,A.normalized,A.colorSpace),Et=A.isVideoTexture!==!0,$t=_t.__version===void 0||ot===!0,lt=et.dataReady,se=y(A,K);ce(s.TEXTURE_CUBE_MAP,A);let kt;if(A.isDepthTexture){if(At=v(A.format===xi,A.type),$t)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,K.width,K.height,0,at,ft,null)}else if(yt){Et&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,At,K.width,K.height);for(let Ct=0;Ct<6;Ct++){kt=D[Ct].mipmaps;for(let oe=0;oe<kt.length;oe++){let qe=kt[oe];A.format!==Vn?at!==null?Et?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,qe.width,qe.height,at,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,At,qe.width,qe.height,0,qe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,0,0,qe.width,qe.height,at,ft,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe,At,qe.width,qe.height,0,at,ft,qe.data)}}}else{if(kt=A.mipmaps,Et&&$t){kt.length>0&&se++;let Ct=te(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,At,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(Lt){Et?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,D[Ct].width,D[Ct].height,at,ft,D[Ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,D[Ct].width,D[Ct].height,0,at,ft,D[Ct].data);for(let oe=0;oe<kt.length;oe++){let Xn=kt[oe].image[Ct].image;Et?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,Xn.width,Xn.height,at,ft,Xn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,At,Xn.width,Xn.height,0,at,ft,Xn.data)}}else{Et?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,at,ft,D[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,At,at,ft,D[Ct]);for(let oe=0;oe<kt.length;oe++){let qe=kt[oe];Et?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,0,0,at,ft,qe.image[Ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,oe+1,At,at,ft,qe.image[Ct])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),_t.__version=et.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function wt(R,A,G,ot,et,_t){let Mt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),tt=S(G.internalFormat,Mt,j,G.normalized,G.colorSpace),yt=n.get(A),Lt=n.get(G);if(Lt.__renderTarget=A,!yt.__hasExternalTextures){let D=Math.max(1,A.width>>_t),K=Math.max(1,A.height>>_t);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,_t,tt,D,K,A.depth,0,Mt,j,null):e.texImage2D(et,_t,tt,D,K,0,Mt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,et,Lt.__webglTexture,0,Ce(A)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,et,Lt.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(R,A,G){if(s.bindRenderbuffer(s.RENDERBUFFER,R),A.depthBuffer){let ot=A.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,_t=v(A.stencilBuffer,et),Mt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),_t,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),_t,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,_t,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Mt,s.RENDERBUFFER,R)}else{let ot=A.textures;for(let et=0;et<ot.length;et++){let _t=ot[et],Mt=r.convert(_t.format,_t.colorSpace),j=r.convert(_t.type),tt=S(_t.internalFormat,Mt,j,_t.normalized,_t.colorSpace);xt(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ce(A),tt,A.width,A.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ce(A),tt,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,tt,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Gt(R,A,G){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(A.depthTexture);et.__renderTarget=A;let _t=ot?A.depthTexture.image[0]:A.depthTexture.image;(!et.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ot?dt(A.depthTexture,0):Y(A.depthTexture,0);let Mt=et.__webglTexture,j=Ce(A),tt=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,yt=A.depthTexture.format===xi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===di)xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,tt,Mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,yt,tt,Mt,0);else if(A.depthTexture.format===xi)xt(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,yt,tt,Mt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,yt,tt,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(R){let A=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=ot}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let ot=0;ot<6;ot++)Gt(A.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Gt(A.__webglFramebuffer[0],R,0):Gt(A.__webglFramebuffer,R,0);else if(G){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=s.createRenderbuffer(),ne(A.__webglDepthbuffer[ot],R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,_t)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ne(A.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(R,A,G){let ot=n.get(R);A!==void 0&&wt(ot.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&he(R)}function Se(R){let A=R.texture,G=n.get(R),ot=n.get(A);R.addEventListener("dispose",N),C(R);let et=R.textures,_t=R.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=A.version,o.memory.textures++),_t){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let tt=0;tt<A.mipmaps.length;tt++)G.__webglFramebuffer[j][tt]=s.createFramebuffer()}else G.__webglFramebuffer[j]=s.createFramebuffer()}else{if(A.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)G.__webglFramebuffer[j]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Mt)for(let j=0,tt=et.length;j<tt;j++){let yt=n.get(et[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&xt(R)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let tt=et[j];G.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let yt=r.convert(tt.format,tt.colorSpace),Lt=r.convert(tt.type),D=S(tt.internalFormat,yt,Lt,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),K=Ce(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,D,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,G.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),ce(s.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)wt(G.__webglFramebuffer[j][tt],R,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else wt(G.__webglFramebuffer[j],R,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(A)?M(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let j=0,tt=et.length;j<tt;j++){let yt=et[j],Lt=n.get(yt),D=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Lt.__webglTexture),ce(D,yt),wt(G.__webglFramebuffer,R,yt,s.COLOR_ATTACHMENT0+j,D,0),b(yt)&&M(D)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),ce(j,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)wt(G.__webglFramebuffer[tt],R,A,s.COLOR_ATTACHMENT0,j,tt);else wt(G.__webglFramebuffer,R,A,s.COLOR_ATTACHMENT0,j,0);b(A)?M(j):A.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&he(R)}function O(R){let A=R.textures;for(let G=0,ot=A.length;G<ot;G++){let et=A[G];if(b(et)&&et.mipmapsAutoUpdate===!0){let _t=T(R),Mt=n.get(et).__webglTexture;e.bindTexture(_t,Mt),M(_t),e.unbindTexture()}}}let We=[];function ue(R){if(R.samples>0){if(xt(R)===!1){let A=R.textures,G=R.width,ot=R.height,et=s.COLOR_BUFFER_BIT,_t=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=n.get(R),j=A.length>1;if(j)for(let yt=0;yt<A.length;yt++)e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let yt=0;yt<A.length;yt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Lt=n.get(A[yt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,G,ot,0,0,G,ot,et,s.NEAREST),l===!0&&(We.length=0,We.push(s.COLOR_ATTACHMENT0+yt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&We.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<A.length;yt++){e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.RENDERBUFFER,Mt.__webglColorRenderbuffer[yt]);let Lt=n.get(A[yt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Mt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+yt,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ce(R){return Math.min(i.maxSamples,R.samples)}function xt(R){let A=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ge(R){let A=o.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function Zt(R,A){let G=R.colorSpace,ot=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Zr&&G!==zi&&(me.getTransfer(G)===Te?(ot!==Vn||et!==on)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",G)),A}function te(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=Q,this.getTextureUnits=ht,this.setTextureUnits=pt,this.setTexture2D=Y,this.setTexture2DArray=st,this.setTexture3D=Tt,this.setTextureCube=dt,this.rebindTextures=fe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=xt,this.dispose=B}function D_(s,t){function e(n,i=zi){let r,o=me.getTransfer(i);if(n===on)return s.UNSIGNED_BYTE;if(n===xl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return s.BYTE;if(n===Eh)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===gl)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===bn)return s.HALF_FLOAT;if(n===Ih)return s.ALPHA;if(n===Ph)return s.RGB;if(n===Vn)return s.RGBA;if(n===di)return s.DEPTH_COMPONENT;if(n===xi)return s.DEPTH_STENCIL;if(n===vr)return s.RED;if(n===vl)return s.RED_INTEGER;if(n===es)return s.RG;if(n===yl)return s.RG_INTEGER;if(n===Ml)return s.RGBA_INTEGER;if(n===Co||n===Ro||n===Io||n===Po)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sl||n===bl||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===El||n===Cl||n===Rl||n===Il||n===Lo||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===El)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===Yl||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Do||n===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Do)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var N_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:N_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ut(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends fi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,m=null,d=null,f=null,u=null,p=typeof XRWebGLBinding!="undefined",g=new nu,x={},_=e.getContextAttributes(),b=null,M=null,T=[],S=[],v=new rt,y=null,C=null,w=new Ye;w.viewport=new ye;let I=new Ye;I.viewport=new ye;let N=[w,I],L=new hl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Y=T[J];return Y===void 0&&(Y=new er,T[J]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(J){let Y=T[J];return Y===void 0&&(Y=new er,T[J]=Y),Y.getGripSpace()},this.getHand=function(J){let Y=T[J];return Y===void 0&&(Y=new er,T[J]=Y),Y.getHandSpace()};function k(J){let Y=S.indexOf(J.inputSource);if(Y===-1)return;let st=T[Y];st!==void 0&&(st.update(J.inputSource,J.frame,c||o),st.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",$);for(let J=0;J<T.length;J++){let Y=S[J];Y!==null&&(S[J]=null,T[J].disconnect(Y))}U=null,B=null,g.reset();for(let J in x)delete x[J];if(t.setRenderTarget(b),f=null,d=null,m=null,i=null,M=null,Ot.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return m===null&&p&&(m=new XRWebGLBinding(i,e)),m},this.getFrame=function(){return u},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Tt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=_.stencil?xi:di,Tt=_.stencil?bs:ti);let Nt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};m=this.getBinding(),d=m.createProjectionLayer(Nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ln(d.textureWidth,d.textureHeight,{format:Vn,type:on,depthTexture:new Di(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ln(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ot.setContext(i),Ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(J){for(let Y=0;Y<J.removed.length;Y++){let st=J.removed[Y],Tt=S.indexOf(st);Tt>=0&&(S[Tt]=null,T[Tt].disconnect(st))}for(let Y=0;Y<J.added.length;Y++){let st=J.added[Y],Tt=S.indexOf(st);if(Tt===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=S.length){S.push(st),Tt=Nt;break}else if(S[Nt]===null){S[Nt]=st,Tt=Nt;break}if(Tt===-1)break}let dt=T[Tt];dt&&dt.connect(st)}}function X(J,Y){Y===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Y.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let Y=J.near,st=J.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(st=g.depthFar)),L.near=I.near=w.near=Y,L.far=I.far=w.far=st,(U!==L.near||B!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,B=L.far),L.layers.mask=J.layers.mask|6,w.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let Tt=J.parent,dt=L.cameras;X(L,Tt);for(let Nt=0;Nt<dt.length;Nt++)X(dt[Nt],Tt);L.projectionMatrix.copy(w.projectionMatrix),L.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,L,Tt)};function Q(J,Y,st){st===null?J.matrix.copy(Y.matrixWorld):(J.matrix.copy(st.matrixWorld),J.matrix.invert(),J.matrix.multiply(Y.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return x[J]};let ht=null;function pt(J,Y){if(h=Y.getViewerPose(c||o),u=Y,h!==null){let st=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Tt=!1;st.length!==L.cameras.length&&(L.cameras.length=0,Tt=!0);for(let Vt=0;Vt<st.length;Vt++){let ce=st[Vt],_e=null;if(f!==null)_e=f.getViewport(ce);else{let vt=m.getViewSubImage(d,ce);_e=vt.viewport,Vt===0&&(t.setRenderTargetTextures(M,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(M))}let nt=N[Vt];nt===void 0&&(nt=new Ye,nt.layers.enable(Vt),nt.viewport=new ye,N[Vt]=nt),nt.matrix.fromArray(ce.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ce.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(_e.x,_e.y,_e.width,_e.height),Vt===0&&(L.matrix.copy(nt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Tt===!0&&L.cameras.push(nt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){m=n.getBinding();let Vt=m.getDepthInformation(st[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,i.renderState)}if(dt&&dt.includes("camera-access")&&p){t.state.unbindTexture(),m=n.getBinding();for(let Vt=0;Vt<st.length;Vt++){let ce=st[Vt].camera;if(ce){let _e=x[ce];_e||(_e=new ao,x[ce]=_e);let nt=m.getCameraImage(ce);_e.sourceTexture=nt}}}}for(let st=0;st<T.length;st++){let Tt=S[st],dt=T[st];Tt!==null&&dt!==void 0&&dt.update(Tt,Y,c||o)}ht&&ht(J,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),u=null}let Ot=new Pf;Ot.setAnimationLoop(pt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}},F_=new Bt,Gf=new jt;Gf.set(-1,0,0,0,1,0,0,0,1);function O_(s,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Bh(s)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),m(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&f(g,x,M)):x.isMeshMatcapMaterial?(r(g,x),u(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),p(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,b):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===tn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===tn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),b=_.envMap,M=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Gf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,b){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=b*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function m(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===tn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,x){x.matcap&&(g.matcap.value=x.matcap)}function p(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function B_(s,t,e,n){let i={},r={};function o(_,b){let M=b.program;n.uniformBlockBinding(_,M,i[_.id])}function a(_,b){let M=i[_.id];M===void 0&&(u(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",g));let T=b.program;n.updateUBOMapping(_,T);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=i[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let y=M[S];if(Array.isArray(y))for(let C=0,w=y.length;C<w;C++)h(y[C],S,C,T);else h(y,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,M,T){if(d(_,b,M,T)===!0){let S=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let w=v[C],I=p(w,!0);m(w,_.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else m(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function m(_,b,M){typeof _=="number"||typeof _=="boolean"?b[M]=_:_.isMatrix3?(b[M]=_.elements[0],b[M+1]=_.elements[1],b[M+2]=_.elements[2],b[M+3]=0,b[M+4]=_.elements[3],b[M+5]=_.elements[4],b[M+6]=_.elements[5],b[M+7]=0,b[M+8]=_.elements[6],b[M+9]=_.elements[7],b[M+10]=_.elements[8],b[M+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-M),M):_.toArray(b,M)}function d(_,b,M,T){let S=_.value,v=b+"_"+M;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let y=T[v],C=!1;for(let w=0;w<S.length;w++)f(S[w],y,w)===!0&&(C=!0);return C}return f(S,T,v)}function f(_,b,M){if(b[M]===void 0)return typeof _=="number"||typeof _=="boolean"?b[M]=_:ArrayBuffer.isView(_)?b[M]=_.slice():b[M]=_.clone(),!0;{let T=b[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return b[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function u(_){let b=_.uniforms,M=0,T=16;for(let v=0,y=b.length;v<y;v++){let C=Array.isArray(b[v])?b[v]:[b[v]];for(let w=0,I=C.length;w<I;w++){let N=C[w],L=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(b[v])||Array.isArray(N.value),B=M;for(let z=0,$=L.length;z<$;z++){let X=L[z],Q=p(X,U),ht=M%T,pt=ht%Q.boundary,Ot=ht+pt;M+=pt,Ot!==0&&T-Ot<Q.storage&&(M+=T-Ot),z===0&&(B=M),M+=Q.storage}let k=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new k((M-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let S=M%T;return S>0&&(M+=T-S),_.__size=M,_.__cache={},this}function p(_,b){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let b=_.target;b.removeEventListener("dispose",g),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function x(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:o,update:a,dispose:x}}var z_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;function k_(){return _i===null&&(_i=new Yi(z_,16,16,es,bn),_i.name="DFG_LUT",_i.minFilter=je,_i.magFilter=je,_i.wrapS=ui,_i.wrapT=ui,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var sc=class{constructor(t={}){let{canvas:e=Zd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:f=on}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let p=f,g=new Set([Ml,yl,vl]),x=new Set([on,ti,_r,bs,xl,_l]),_=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],y=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,N=null,L=null,U=null,B=null;this._outputColorSpace=Ne;let k=0,z=0,$=null,X=-1,Q=null,ht=new ye,pt=new ye,Ot=null,J=new Xt(0),Y=0,st=e.width,Tt=e.height,dt=1,Nt=null,Ae=null,Vt=new ye(0,0,st,Tt),ce=new ye(0,0,st,Tt),_e=!1,nt=new Zi,vt=new Ga,mt=!1,Pt=!1,wt=new Bt,ne=new P,Gt=new ye,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function Se(){return $===null?dt:1}let O=n;function We(E,F){return e.getContext(E,F)}let ue,Ce,xt,Ge,Zt,te,R,A,G,ot,et,_t,Mt,j,tt,yt,Lt,D,K,at,ft,At,Et;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),O===null){let F="webgl2";if(O=We(F,E),O===null)throw We(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(E){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Jt("WebGLRenderer: "+E.message),E}function $t(){ue=new $x(O),ue.init(),ft=new D_(O,ue),Ce=new kx(O,ue,t,ft),xt=new P_(O,ue),Ce.reversedDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),L=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),Ge=new t1(O),Zt=new x_,te=new L_(O,ue,xt,Zt,Ce,ft,Ge),R=new Kx(w),A=new j0(O),At=new Bx(O,A),G=new Qx(O,A,Ge,At),ot=new n1(O,G,A,At,Ge),D=new e1(O,Ce,te),tt=new Gx(Zt),et=new g_(w,R,ue,Ce,At,tt),_t=new O_(w,Zt),Mt=new v_,j=new w_(ue),Lt=new Ox(w,R,xt,ot,u,l),yt=new I_(w,ot,Ce),Et=new B_(O,Ge,Ce,xt),K=new zx(O,ue,Ge),at=new jx(O,ue,Ge),Ge.programs=et.programs,w.capabilities=Ce,w.extensions=ue,w.properties=Zt,w.renderLists=Mt,w.shadowMap=yt,w.state=xt,w.info=Ge}p!==on&&(C=new s1(p,e.width,e.height,a,i,r));let lt=new iu(w,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(st,Tt,!1))},this.getSize=function(E){return E.set(st,Tt)},this.setSize=function(E,F,Z=!0){if(lt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,Tt=F,e.width=Math.floor(E*dt),e.height=Math.floor(F*dt),Z===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(st*dt,Tt*dt).floor()},this.setDrawingBufferSize=function(E,F,Z){st=E,Tt=F,dt=Z,e.width=Math.floor(E*Z),e.height=Math.floor(F*Z),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(p===on){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ht)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,F,Z,V){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,F,Z,V),xt.viewport(ht.copy(Vt).multiplyScalar(Se()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,F,Z,V){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,F,Z,V),xt.scissor(pt.copy(ce).multiplyScalar(Se()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){xt.setScissorTest(_e=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){Ae=E},this.getClearColor=function(E){return E.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Z=!0){let V=0;if(E){let q=!1;if($!==null){let St=$.texture.format;q=g.has(St)}if(q){let St=$.texture.type,Ut=x.has(St),bt=Lt.getClearColor(),It=Lt.getClearAlpha(),Wt=bt.r,Qt=bt.g,pe=bt.b;Ut?(_[0]=Wt,_[1]=Qt,_[2]=pe,_[3]=It,O.clearBufferuiv(O.COLOR,0,_)):(b[0]=Wt,b[1]=Qt,b[2]=pe,b[3]=It,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),C!==null&&C.dispose(),Lt.dispose(),Mt.dispose(),j.dispose(),te.dispose(),Zt.dispose(),R.dispose(),ot.dispose(),G.dispose(),At.dispose(),Et.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",gu),lt.removeEventListener("sessionend",xu),os.stop()};function se(E){E.preventDefault(),$r("WebGLRenderer: Context Lost."),I=!0}function kt(){$r("WebGLRenderer: Context Restored."),I=!1;let E=Ge.autoReset,F=yt.enabled,Z=yt.autoUpdate,V=yt.needsUpdate,q=yt.type;$t(),Ge.autoReset=E,yt.enabled=F,yt.autoUpdate=Z,yt.needsUpdate=V,yt.type=q}function Ct(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function oe(E){let F=E.target;F.removeEventListener("dispose",oe),qe(F)}function qe(E){Xn(E),Zt.remove(E)}function Xn(E){let F=Zt.get(E).programs;F!==void 0&&(F.forEach(function(Z){et.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&et.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Z,V,q,St){F===null&&(F=he);let Ut=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=Np(E,F,Z,V,q);xt.setMaterial(V,Ut);let It=Z.index,Wt=1;if(V.wireframe===!0){if(It=G.getWireframeAttribute(Z),It===void 0)return;Wt=2}let Qt=Z.drawRange,pe=Z.attributes.position,zt=Qt.start*Wt,de=(Qt.start+Qt.count)*Wt;St!==null&&(zt=Math.max(zt,St.start*Wt),de=Math.min(de,(St.start+St.count)*Wt)),It!==null?(zt=Math.max(zt,0),de=Math.min(de,It.count)):pe!=null&&(zt=Math.max(zt,0),de=Math.min(de,pe.count));let Ve=de-zt;if(Ve<0||Ve===1/0)return;At.setup(q,V,bt,Z,It);let Ie,Re=K;if(It!==null&&(Ie=A.get(It),Re=at,Re.setIndex(Ie)),q.isMesh)V.wireframe===!0?(xt.setLineWidth(V.wireframeLinewidth*Se()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(q.isLine){let un=V.linewidth;un===void 0&&(un=1),xt.setLineWidth(un*Se()),q.isLineSegments?Re.setMode(O.LINES):q.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else q.isPoints?Re.setMode(O.POINTS):q.isSprite&&Re.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Re.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let un=q._multiDrawStarts,Ft=q._multiDrawCounts,vn=q._multiDrawCount,be=It?A.get(It).bytesPerElement:1,as=Zt.get(V).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)as.setValue(O,"_gl_DrawID",dn),Re.render(un[dn]/be,Ft[dn])}else if(q.isInstancedMesh)Re.renderInstances(zt,Ve,q.count);else if(Z.isInstancedBufferGeometry){let un=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,un);Re.renderInstances(zt,Ve,Ft)}else Re.render(zt,Ve)};function mu(E,F,Z,V){N!==null&&E.isNodeMaterial&&N.setObject(V,E),mt===!0&&tt.setState(E,Z,!1),E.transparent===!0&&E.side===Ue&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Pr(E,F,V),E.side=ji,E.needsUpdate=!0,Pr(E,F,V),E.side=Ue):Pr(E,F,V)}this.compile=function(E,F,Z=null){Z===null&&(Z=E),N!==null&&N.renderStart(E,F,Z),S=j.get(Z),S.init(F),y.push(S),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),E!==Z&&E.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Pt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Pt),mt===!0&&tt.setGlobalState(this.clippingPlanes,F),N!==null&&yt.render(S.state.shadowsArray,Z,F);let V=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let St=q.material;if(St)if(Array.isArray(St))for(let Ut=0;Ut<St.length;Ut++){let bt=St[Ut];mu(bt,Z,F,q),V.add(bt)}else mu(St,Z,F,q),V.add(St)}),S=y.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(E,F,Z=null){let V=this.compile(E,F,Z);return new Promise(q=>{function St(){if(V.forEach(function(Ut){let It=Zt.get(Ut).currentProgram;(It===void 0||It.isReady())&&V.delete(Ut)}),V.size===0){q(E);return}setTimeout(St,10)}ue.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Mc=null;function Lp(E){Mc&&Mc(E)}function gu(){os.stop()}function xu(){os.start()}let os=new Pf;os.setAnimationLoop(Lp),typeof self!="undefined"&&os.setContext(self),this.setAnimationLoop=function(E){Mc=E,lt.setAnimationLoop(E),E===null?os.stop():os.start()},lt.addEventListener("sessionstart",gu),lt.addEventListener("sessionend",xu),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,F);let Z=lt.enabled===!0&&lt.isPresenting===!0,V=C!==null&&($===null||Z)&&C.begin(w,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,F,$),S=j.get(E,y.length),S.init(F),S.state.textureUnits=te.getTextureUnits(),y.push(S),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?vt.setFromArrayCamera(F):nt.setFromProjectionMatrix(wt,On,F.reversedDepth),Pt=this.localClippingEnabled,mt=tt.init(this.clippingPlanes,Pt),T=Mt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ut=w.xr.getDepthSensingMesh();Ut!==null&&Sc(Ut,F,-1/0,w.sortObjects)}Sc(E,F,0,w.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),w.sortObjects===!0&&T.sort(Nt,Ae),fe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,fe&&Lt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&tt.beginShadows();let q=S.state.shadowsArray;if(yt.render(q,E,F),mt===!0&&tt.endShadows(),(V&&C.hasRenderPass())===!1){let Ut=T.opaque,bt=T.transmissive;if(S.setupLights(),F.isArrayCamera){let It=F.cameras;if(bt.length>0)for(let Wt=0,Qt=It.length;Wt<Qt;Wt++){let pe=It[Wt];vu(Ut,bt,E,pe)}fe&&Lt.render(E);for(let Wt=0,Qt=It.length;Wt<Qt;Wt++){let pe=It[Wt];_u(T,E,pe,pe.viewport)}}else bt.length>0&&vu(Ut,bt,E,F),fe&&Lt.render(E),_u(T,E,F)}$!==null&&z===0&&(te.updateMultisampleRenderTarget($),te.updateRenderTargetMipmap($)),V&&C.end(w),E.isScene===!0&&E.onAfterRender(w,E,F),At.resetDefaultState(),X=-1,Q=null,y.pop(),y.length>0?(S=y[y.length-1],te.setTextureUnits(S.state.textureUnits),mt===!0&&tt.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function Sc(E,F,Z,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ut=F.isArrayCamera?vt:nt;if(!E.frustumCulled||E.intersectsFrustum(Ut)){V&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);let bt=ot.update(E),It=E.material;It.visible&&T.push(E,bt,It,Z,Gt.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let Ut=F.isArrayCamera?vt:nt;if(!E.frustumCulled||E.intersectsFrustum(Ut)){let bt=ot.update(E),It=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Gt.copy(bt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(It)){let Wt=bt.groups;for(let Qt=0,pe=Wt.length;Qt<pe;Qt++){let zt=Wt[Qt],de=It[zt.materialIndex];de&&de.visible&&T.push(E,bt,de,Z,Gt.z,zt,F)}}else It.visible&&T.push(E,bt,It,Z,Gt.z,null,F)}}}let St=E.children;for(let Ut=0,bt=St.length;Ut<bt;Ut++)Sc(St[Ut],F,Z,V)}function _u(E,F,Z,V){let{opaque:q,transmissive:St,transparent:Ut}=E;S.setupLightsView(Z),mt===!0&&tt.setGlobalState(w.clippingPlanes,Z),V&&xt.viewport(ht.copy(V)),q.length>0&&Xo(q,F,Z),St.length>0&&Xo(St,F,Z),Ut.length>0&&Xo(Ut,F,Z),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function vu(E,F,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let zt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new ln(1,1,{generateMipmaps:!0,type:zt?bn:on,minFilter:Bi,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let St=S.state.transmissionRenderTarget[V.id],Ut=V.viewport||ht;St.setSize(Ut.z*w.transmissionResolutionScale,Ut.w*w.transmissionResolutionScale);let bt=w.getRenderTarget(),It=w.getActiveCubeFace(),Wt=w.getActiveMipmapLevel();w.setRenderTarget(St),w.getClearColor(J),Y=w.getClearAlpha(),Y<1&&w.setClearColor(16777215,.5),w.clear(),fe&&Lt.render(Z);let Qt=w.toneMapping;w.toneMapping=Nn;let pe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),mt===!0&&tt.setGlobalState(w.clippingPlanes,V),Xo(E,Z,V),te.updateMultisampleRenderTarget(St),te.updateRenderTargetMipmap(St),ue.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ve=F.length;de<Ve;de++){let Ie=F[de],{object:Re,geometry:un,material:Ft,group:vn}=Ie;if(Ft.side===Ue&&Re.layers.test(V.layers)){let be=Ft.side;Ft.side=tn,Ft.needsUpdate=!0,yu(Re,Z,V,un,Ft,vn),Ft.side=be,Ft.needsUpdate=!0,zt=!0}}zt===!0&&(te.updateMultisampleRenderTarget(St),te.updateRenderTargetMipmap(St))}w.setRenderTarget(bt,It,Wt),w.setClearColor(J,Y),pe!==void 0&&(V.viewport=pe),w.toneMapping=Qt}function Xo(E,F,Z){let V=F.isScene===!0?F.overrideMaterial:null;for(let q=0,St=E.length;q<St;q++){let Ut=E[q],{object:bt,geometry:It,group:Wt}=Ut,Qt=Ut.material;Qt.allowOverride===!0&&V!==null&&(Qt=V),bt.layers.test(Z.layers)&&yu(bt,F,Z,It,Qt,Wt)}}function yu(E,F,Z,V,q,St){N!==null&&q.isNodeMaterial&&N.setObject(E,q),E.onBeforeRender(w,F,Z,V,q,St),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(w,F,Z,V,E,St),q.transparent===!0&&q.side===Ue&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,w.renderBufferDirect(Z,F,V,q,E,St),q.side=ji,q.needsUpdate=!0,w.renderBufferDirect(Z,F,V,q,E,St),q.side=Ue):w.renderBufferDirect(Z,F,V,q,E,St),E.onAfterRender(w,F,Z,V,q,St)}function Mu(E){let F=0;for(let Z of E)Z.texture!==null&&F++;return F}function Pr(E,F,Z){F.isScene!==!0&&(F=he);let V=Zt.get(E),q=S.state.lights,St=S.state.shadowsArray,Ut=q.state.version,bt=et.getParameters(E,q.state,St,F,Z,S.state.lightProbeGridArray),It=et.getProgramCacheKey(bt),Wt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",oe),Wt=new Map,V.programs=Wt,V.programVariants=new Map);let pe=Wt.get(It);if(pe!==void 0){if(V.currentProgram===pe&&V.lightsStateVersion===Ut)return bu(E,bt),pe}else bt.uniforms=et.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Z,bt),E.onBeforeCompile(bt,w),pe=et.acquireProgram(bt,It),Wt.set(It,pe),V.uniforms=bt.uniforms;let zt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=tt.uniform),bu(E,bt),V.needsLights=Fp(E),V.lightsStateVersion=Ut,V.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Mu(S.state.lightProbeGridArray),V.currentProgram=pe,V.uniformsList=null,pe}function Dp(E,F,Z,V,q){let St=Zt.get(E),Ut=St.currentProgram.id+","+V+","+q,bt=St.programVariants.get(Ut);return bt===void 0?(bt=Pr(E,F,Z),St.programVariants.set(Ut,bt)):(St.currentProgram=bt,St.uniformsList=null,St.outputColorSpace=V,St.toneMapping=q),bt}function Su(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function bu(E,F){let Z=Zt.get(E);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Np(E,F,Z,V,q){F.isScene!==!0&&(F=he),te.resetTextureUnits();let St=F.fog,Ut=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,bt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:me.workingColorSpace,It=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Wt=R.get(V.envMap||Ut,It),Qt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pe=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!Z.morphAttributes.position,de=!!Z.morphAttributes.normal,Ve=!!Z.morphAttributes.color,Ie=Nn;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Re=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,un=Re!==void 0?Re.length:0,Ft=Zt.get(V),vn=S.state.lights;if(mt===!0&&(Pt===!0||E!==Q)){let Pe=E===Q&&V.id===X;tt.setState(V,E,Pe)}let be=!1,as=!1;V.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==vn.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Wt||V.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==tt.numPlanes||Ft.numIntersection!==tt.numIntersection)||Ft.vertexAlphas!==Qt||Ft.vertexTangents!==pe||Ft.morphTargets!==zt||Ft.morphNormals!==de||Ft.morphColors!==Ve||Ft.morphTargetsCount!==un||Ft.numLightProbeGrids!==Mu(S.state.lightProbeGridArray)?be=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Ie)&&(as=!0):(be=!0,Ft.__version=V.version);let dn=Ft.currentProgram;(be===!0||as===!0)&&(dn=as===!0?Dp(V,F,q,bt,Ie):Pr(V,F,q),N&&V.isNodeMaterial&&N.onUpdateProgram(V,dn,Ft));let Yo=!1,Vi=!1,ls=!1,ve=dn.getUniforms(),rn=Ft.uniforms;if(xt.useProgram(dn.program)&&(Yo=!0,Vi=!0,ls=!0),V.id!==X&&(X=V.id,Vi=!0),Yo||Q!==E){xt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",E.projectionMatrix),ve.setValue(O,"viewMatrix",E.matrixWorldInverse);let Qe=ve.map.cameraPosition;Qe!==void 0&&Qe.setValue(O,ne.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ve.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Vi=!0,ls=!0)}if(Ft.needsLights&&(vn.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",vn.state.sunShadowMap,te),vn.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",vn.state.directionalShadowMap,te),vn.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",vn.state.spotShadowMap,te),vn.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",vn.state.pointShadowMap,te)),q.isSkinnedMesh){ve.setOptional(O,q,"bindMatrix"),ve.setOptional(O,q,"bindMatrixInverse");let Pe=q.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(O,"boneTexture",Pe.boneTexture,te))}q.isBatchedMesh&&(ve.setOptional(O,q,"batchingTexture"),ve.setValue(O,"batchingTexture",q._matricesTexture,te),ve.setOptional(O,q,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",q._indirectTexture,te),ve.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",q._colorsTexture,te));let Yn=Z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&D.update(q,Z,dn),(Vi||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,ve.setValue(O,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(rn.envMapIntensity.value=F.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=k_()),Vi){if(ve.setValue(O,"toneMappingExposure",w.toneMappingExposure),Ft.needsLights&&Up(rn,ls),St&&V.fog===!0&&_t.refreshFogUniforms(rn,St),_t.refreshMaterialUniforms(rn,V,dt,Tt,S.state.transmissionRenderTarget[E.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Pe=M,Qe=0;for(let li of S.state.lightProbeGridArray)li.texture!==null&&(Pe.textures[Qe]=li.texture,Pe.min[Qe]=li.boundingBox.min,Pe.max[Qe]=li.boundingBox.max,Pe.resolution[Qe]=li.resolution,Pe.intensity[Qe]=li.intensity,Qe++);for(let li in Pe)Pe[li].length=Qe;rn.probesSH.value=Pe.textures,rn.probesMin.value=Pe.min,rn.probesMax.value=Pe.max,rn.probesResolution.value=Pe.resolution,rn.probesIntensity.value=Pe.intensity}yr.upload(O,Su(Ft),rn,te)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(O,Su(Ft),rn,te),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ve.setValue(O,"center",q.center),ve.setValue(O,"modelViewMatrix",q.modelViewMatrix),ve.setValue(O,"normalMatrix",q.normalMatrix),ve.setValue(O,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Pe=V.uniformsGroups;for(let Qe=0,li=Pe.length;Qe<li;Qe++){let wu=Pe[Qe];Et.update(wu,dn),Et.bind(wu,dn)}}return dn}function Up(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Fp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,F,Z){let V=Zt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Zt.get(E.texture).__webglTexture=F,Zt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Z=Zt.get(E);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Z=0){$=E,k=F,z=Z;let V=null,q=!1,St=!1;if(E){let bt=Zt.get(E);if(bt.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(O.FRAMEBUFFER,bt.__webglFramebuffer),ht.copy(E.viewport),pt.copy(E.scissor),Ot=E.scissorTest,xt.viewport(ht),xt.scissor(pt),xt.setScissorTest(Ot),X=-1;return}else if(bt.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(bt.__hasExternalTextures)te.rebindTextures(E,Zt.get(E.texture).__webglTexture,Zt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(bt.__boundDepthTexture!==Qt){if(Qt!==null&&Zt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(St=!0);let Wt=Zt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?V=Wt[F][Z]:V=Wt[F],q=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?V=Zt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[Z]:V=Wt,ht.copy(E.viewport),pt.copy(E.scissor),Ot=E.scissorTest}else ht.copy(Vt).multiplyScalar(dt).round(),pt.copy(ce).multiplyScalar(dt).round(),Ot=_e;if(Z!==0&&(V=L),xt.bindFramebuffer(O.FRAMEBUFFER,V)&&xt.drawBuffers(E,V),xt.viewport(ht),xt.scissor(pt),xt.setScissorTest(Ot),q){let bt=Zt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,Z)}else if(St){let bt=F;for(let It=0;It<E.textures.length;It++){let Wt=Zt.get(E.textures[It]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+It,Wt.__webglTexture,Z,bt)}}else if(E!==null&&Z!==0){let bt=Zt.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,bt.__webglTexture,Z)}X=-1};function Tu(E){let F=Zt.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=Ce.textureFormatReadable(E.format),F.__typeReadable=Ce.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Z,V,q,St,Ut,bt=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It){let Wt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);try{let Qt=E.textures[bt],pe=Qt.format,zt=Qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let de=Tu(Qt);if(de.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q&&O.readPixels(F,Z,V,q,ft.convert(pe),ft.convert(zt),St)}finally{xt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,F,Z,V,q,St,Ut,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Zt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(It=It[Ut]),Array.isArray(It)&&(It=It[0]),It)if(F>=0&&F<=E.width-V&&Z>=0&&Z<=E.height-q){let Wt=xt.getBoundFramebuffer(O.READ_FRAMEBUFFER);xt.bindFramebuffer(O.READ_FRAMEBUFFER,It);let Qt=E.textures[bt],pe=Qt.format,zt=Qt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+bt);let de=Tu(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.bufferData(O.PIXEL_PACK_BUFFER,St.byteLength,O.STREAM_READ),O.readPixels(F,Z,V,q,ft.convert(pe),ft.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt);let Ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kd(O,Ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ve),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,St),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ve),O.deleteSync(Ie),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Z=0){let V=Math.pow(2,-Z),q=Math.floor(E.image.width*V),St=Math.floor(E.image.height*V),Ut=F!==null?F.x:0,bt=F!==null?F.y:0;te.setTexture2D(E,0),xt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ut,bt,q,St),xt.unbindTexture()},this.copyTextureToTexture=function(E,F,Z=null,V=null,q=0,St=0){let Ut,bt,It,Wt,Qt,pe,zt,de,Ve,Ie=E.isCompressedTexture?E.mipmaps[St]:E.image;if(Z!==null)Ut=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,It=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,Qt=Z.min.y,pe=Z.isBox3?Z.min.z:0;else{let ve=Math.pow(2,-q);Ut=Math.floor(E.width*ve),bt=Math.floor(E.height*ve),E.isDataArrayTexture?It=Ie.depth:E.isData3DTexture?It=Math.floor(Ie.depth*ve):It=1,Wt=0,Qt=0,pe=0}V!==null?(zt=V.x,de=V.y,Ve=V.z):(zt=0,de=0,Ve=0);let Re=ft.convert(F.format),un=ft.convert(F.type),Ft;F.isData3DTexture?(te.setTexture3D(F,0),Ft=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(te.setTexture2DArray(F,0),Ft=O.TEXTURE_2D_ARRAY):(te.setTexture2D(F,0),Ft=O.TEXTURE_2D),xt.activeTexture(O.TEXTURE0),xt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),xt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let vn=xt.getParameter(O.UNPACK_ROW_LENGTH),be=xt.getParameter(O.UNPACK_IMAGE_HEIGHT),as=xt.getParameter(O.UNPACK_SKIP_PIXELS),dn=xt.getParameter(O.UNPACK_SKIP_ROWS),Yo=xt.getParameter(O.UNPACK_SKIP_IMAGES);xt.pixelStorei(O.UNPACK_ROW_LENGTH,Ie.width),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie.height),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),xt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,pe);let Vi=E.isDataArrayTexture||E.isData3DTexture,ls=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ve=Zt.get(E),rn=Zt.get(F),Yn=Zt.get(ve.__renderTarget),Pe=Zt.get(rn.__renderTarget);xt.bindFramebuffer(O.READ_FRAMEBUFFER,Yn.__webglFramebuffer),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Qe=0;Qe<It;Qe++)Vi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(E).__webglTexture,q,pe+Qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.get(F).__webglTexture,St,Ve+Qe)),O.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+bt,zt,de,zt+Ut,de+bt,O.DEPTH_BUFFER_BIT,O.NEAREST);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||Zt.has(E)){let ve=Zt.get(E),rn=Zt.get(F);xt.bindFramebuffer(O.READ_FRAMEBUFFER,U),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Yn=0;Yn<It;Yn++)Vi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,q,pe+Yn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q),ls?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,rn.__webglTexture,St,Ve+Yn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,rn.__webglTexture,St),q!==0?O.blitFramebuffer(Wt,Qt,Wt+Ut,Qt+bt,zt,de,zt+Ut,de+bt,O.COLOR_BUFFER_BIT,O.NEAREST):ls?O.copyTexSubImage3D(Ft,St,zt,de,Ve+Yn,Wt,Qt,Ut,bt):O.copyTexSubImage2D(Ft,St,zt,de,Wt,Qt,Ut,bt);xt.bindFramebuffer(O.READ_FRAMEBUFFER,null),xt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ls?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Ft,St,zt,de,Ve,Ut,bt,It,Re,un,Ie.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,St,zt,de,Ve,Ie.width,Ie.height,It,Re,Ie.data):O.texSubImage3D(Ft,St,zt,de,Ve,Ut,bt,It,Re,un,Ie):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,St,zt,de,Ut,bt,Re,un,Ie.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,St,zt,de,Ie.width,Ie.height,Re,Ie.data):O.texSubImage2D(O.TEXTURE_2D,St,zt,de,Ut,bt,Re,un,Ie);xt.pixelStorei(O.UNPACK_ROW_LENGTH,vn),xt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,be),xt.pixelStorei(O.UNPACK_SKIP_PIXELS,as),xt.pixelStorei(O.UNPACK_SKIP_ROWS,dn),xt.pixelStorei(O.UNPACK_SKIP_IMAGES,Yo),St===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ft),xt.unbindTexture()},this.initRenderTarget=function(E){Zt.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),xt.unbindTexture()},this.resetState=function(){k=0,z=0,$=null,xt.reset(),At.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var ac=class extends kn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new cn;t.deleteAttribute("uv");let e=new we({side:tn}),n=new we,i=new Fi(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new ut(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new In(t,n,6),a=new Ze;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ut(t,Tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ut(t,Tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ut(t,Tr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let m=new ut(t,Tr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let d=new ut(t,Tr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ut(t,Tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Tr(s){return new _o({color:0,emissive:16777215,emissiveIntensity:s})}function wr(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new re;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let m=s[h],d=0,f=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in m.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(m.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in m.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[u].length!==s[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(m.morphAttributes[u]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=m.index.count;else if(m.attributes.position!==void 0)u=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,m=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let u=0;u<f.count;++u)m.push(f.getX(u)+h);h+=s[d].attributes.position.count}l.setIndex(m)}for(let h in r){let m=Vf(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(let h in o){let m=o[h][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<m;++d){let f=[];for(let p=0;p<o[h].length;++p)f.push(o[h][p][d]);let u=Vf(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Vf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=h.isInterleavedBufferAttribute?gn:h.gpuType;if(i===-1&&(i=m),i!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ee(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let m=l/e;for(let d=0,f=h.count;d<f;d++)for(let u=0;u<e;u++){let p=h.getComponent(d,u);a.setComponent(d+m,u,p)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var qf=new Float64Array(1),Hf=new Int32Array(qf.buffer);function Xf(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e=s.getIndex(),n=Object.values(s.attributes),i=0;for(let S of n)i+=S.itemSize;let r=n.length>0?n[0].count:0,o=e?e.count:r,a=t*.5,l=Math.pow(10,Math.log10(1/t)),c=a*l,h=new Float64Array(r*i),m=0;for(let S of n){let v=S.itemSize;for(let y=0;y<r;y++)for(let C=0;C<v;C++){let w=Math.trunc(S.getComponent(y,C)*l+c)+0;h[y*i+m+C]=w===w?w:.5}m+=v}let d=1;for(;d<r*2;)d<<=1;let f=d-1,u=new Uint32Array(d).fill(4294967295),p=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(o),_=0;for(let S=0;S<o;S++){let v=e?e.getX(S):S,y=p[v];if(y===4294967295){let C=v*i,w=-2128831035;for(let N=0;N<i;N++)qf[0]=h[C+N],w^=Hf[0]^Hf[1],w=Math.imul(w,2654435761),w^=w>>>16;w=Math.imul(w,2246822507),w^=w>>>13,w=Math.imul(w,3266489909),w^=w>>>16;let I=w&f;for(;;){let N=u[I];if(N===4294967295){g[_]=v,y=_++,u[I]=v;break}let L=N*i,U=!0;for(let B=0;B<i;B++)if(h[L+B]!==h[C+B]){U=!1;break}if(U){y=p[N];break}I=I+1&f}p[v]=y}x[S]=y}let b=g.subarray(0,_),M=new Map,T=s.clone();for(let S in s.attributes)T.setAttribute(S,Wf(s.attributes[S],b,M));for(let S in s.morphAttributes)T.morphAttributes[S]=s.morphAttributes[S].map(v=>Wf(v,b,M));return T.setIndex(_>65535?new ms(x.buffer,1):new ps(x,1)),T}function Yf(s,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=s.index?s.toNonIndexed():s,i=n.attributes.position,r=i.count,o;if(i.isBufferAttribute===!0&&i.itemSize===3&&i.normalized===!1)o=i.array;else{o=new Float64Array(r*3);for(let T=0;T<r;T++)o[3*T+0]=i.getX(T),o[3*T+1]=i.getY(T),o[3*T+2]=i.getZ(T)}let a=Math.cos(t),l=(1+1e-10)/e,c=r/3,h=new Float64Array(c*3);for(let T=0;T<c;T++){let S=9*T,v=o[S+0],y=o[S+1],C=o[S+2],w=o[S+3],I=o[S+4],N=o[S+5],L=o[S+6],U=o[S+7],B=o[S+8],k=L-w,z=U-I,$=B-N,X=v-w,Q=y-I,ht=C-N,pt=z*ht-$*Q,Ot=$*X-k*ht,J=k*Q-z*X,Y=1/(Math.sqrt(pt*pt+Ot*Ot+J*J)||1);h[3*T+0]=pt*Y,h[3*T+1]=Ot*Y,h[3*T+2]=J*Y}let m=new Int32Array(r),d=new Float64Array(r*3),f=1;for(;f<r*2;)f<<=1;let u=f-1,p=new Int32Array(f),g=0;for(let T=0;T<r;T++){let S=3*T,v=Math.trunc(o[S+0]*l),y=Math.trunc(o[S+1]*l),C=Math.trunc(o[S+2]*l),w=(Math.imul(v,73856093)^Math.imul(y,19349663)^Math.imul(C,83492791))&u;for(;;){let I=p[w];if(I===0){let L=3*g;d[L+0]=v,d[L+1]=y,d[L+2]=C,p[w]=g+1,m[T]=g++;break}let N=3*(I-1);if(d[N+0]===v&&d[N+1]===y&&d[N+2]===C){m[T]=I-1;break}w=w+1&u}}let x=new Int32Array(g+1);for(let T=0;T<r;T++)x[m[T]+1]++;for(let T=0;T<g;T++)x[T+1]+=x[T];let _=new Int32Array(r),b=x.slice(0,g);for(let T=0;T<c;T++){let S=3*T;_[b[m[S+0]]++]=T,_[b[m[S+1]]++]=T,_[b[m[S+2]]++]=T}let M=new Float32Array(r*3);for(let T=0;T<c;T++){let S=3*T,v=h[S+0],y=h[S+1],C=h[S+2];for(let w=0;w<3;w++){let I=S+w,N=m[I],L=0,U=0,B=0;for(let z=x[N],$=x[N+1];z<$;z++){let X=3*_[z],Q=h[X+0],ht=h[X+1],pt=h[X+2];v*Q+y*ht+C*pt>a&&(L+=Q,U+=ht,B+=pt)}let k=1/(Math.sqrt(L*L+U*U+B*B)||1);M[3*I+0]=L*k,M[3*I+1]=U*k,M[3*I+2]=B*k}}return n.setAttribute("normal",new ee(M,3,!1)),n}function Wf(s,t,e=new Map){let n=s.isInterleavedBufferAttribute,i=n?s.data:s,r=n?i.stride:s.itemSize,o=n?e.get(i):void 0;if(o===void 0){let l=new i.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=i.array[t[c]*r+h];o=n?new i.constructor(l,r,i.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(i.usage),n&&e.set(i,o)}let a=n?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,n||(a.gpuType=s.gpuType),a}function ie(s,t,e,n,i=.1){let[r,o,a,l]=Array.isArray(i)?i:[i,i,i,i];return[[s+r,e],[t-o,e],[t,e+o],[t,n-a],[t-a,n],[s+l,n],[s,n-l],[s,e+r]]}var ke=(s,t=24,e=0,n=0,i=1)=>Array.from({length:t},(r,o)=>{let a=o/t*Math.PI*2;return[e+Math.cos(a)*s,n+Math.sin(a)*s*i]}),G_=(s,t)=>{let e=0,n=0;s.forEach(o=>{e+=o[0]/s.length,n+=o[1]/s.length});let i=Math.max(...s.map(o=>Math.abs(o[0]-e))),r=Math.max(...s.map(o=>Math.abs(o[1]-n)));return s.map(([o,a])=>[e+(o-e)*(1-t/i),n+(a-n)*(1-t/r)])};function ge(s,t=!0){let e=[],n=(a,l,c)=>e.push(...a,...l,...c),i=s.map(([a,l])=>l.map(([c,h])=>[c,h,a])),r=i[0].length;for(let a=0;a+1<i.length;a++)for(let l=0;l<r;l++){let c=(l+1)%r,h=i[a][l],m=i[a][c],d=i[a+1][c],f=i[a+1][l];n(h,m,d),n(h,d,f)}if(t){let a=(l,c)=>{Ri.triangulateShape(l.map(m=>new rt(m[0],m[1])),[]).forEach(([m,d,f])=>c?n(l[m],l[f],l[d]):n(l[m],l[d],l[f]))};a(i[0],!0),a(i[i.length-1],!1)}let o=new re;return o.setAttribute("position",new Ht(e,3)),o}function yi(s,t,e,n=.1){let i=G_(e,n);return ge([[s,i],[s+n,e],[t-n,e],[t,i]])}var gt=(s,t,e,n,i,r,o=.06)=>yi(i,r,ie(s,t,e,n,o),Math.min(o,(r-i)/3)),ct=(s,t=32,e=0,n=0,i=!0)=>ge(s.map(([r,o])=>[r,ke(Math.max(o,.001),t,e,n)]),i);function it(s,t,e=.12,n=[],i=0,r=2){let o=new mi;typeof s=="function"?s(o):o.setFromPoints(s.map(l=>new rt(l[0],l[1]))),n.forEach(l=>{let c=new Ni;typeof l=="function"?l(c):c.setFromPoints(l.map(h=>new rt(h[0],h[1]))),o.holes.push(c)});let a=new Ui(o,{depth:Math.max(.01,t-2*e),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:r,curveSegments:10});return a.translate(0,0,-(t-2*e)/2),a.rotateY(Math.PI/2),a.translate(i,0,0),a}function Ee(s,t,e,n,i,r=18){let o=ct([[-i,e*.8],[-i+e*.2,e],[-n-e*.2,e],[-n,e*.8]],r);return o.rotateY(-Math.PI/2),o.translate(0,t,s),o}var is=(s,t,e,n)=>i=>{let r=(n-e)/2,o=(e+n)/2;i.moveTo(s+r,e),i.lineTo(t-r,e),i.absarc(t-r,o,r,-Math.PI/2,Math.PI/2,!1),i.lineTo(s+r,n),i.absarc(s+r,o,r,Math.PI/2,Math.PI*1.5,!1)},xe=(s,t=0,e=0,n=0,i=0,r=0,o=0)=>(i&&s.rotateX(i),r&&s.rotateY(r),o&&s.rotateZ(o),s.translate(t,e,n),s);function V_(s,t){s=s.index?s.toNonIndexed():s;for(let d of Object.keys(s.attributes))d!=="position"&&s.deleteAttribute(d);s=Yf(s,t.crease||.55);let e=s.attributes.position,n=e.count,i=new Float32Array(n*2),r=new Float32Array(n*3),o=new P,a=new P,l=new P,c=new P,h=new P,m=new P;for(let d=0;d<n;d+=3){o.fromBufferAttribute(e,d),a.fromBufferAttribute(e,d+1),l.fromBufferAttribute(e,d+2),c.subVectors(a,o),h.subVectors(l,o),m.crossVectors(c,h);let f=m.length(),u=Math.max(c.length(),h.length(),a.distanceTo(l)),p=u>0?f/u:0;m.divideScalar(f||1);let g=Math.abs(m.x),x=Math.abs(m.y),_=Math.abs(m.z),b=t.wear&&p<.17?t.wear:0,M=t.off||0;[o,a,l].forEach((T,S)=>{let v=g>=x&&g>=_?[T.z,T.y]:x>=_?[T.x+3.3,T.z]:[T.x,T.y+5.1];i[(d+S)*2]=v[0]+M,i[(d+S)*2+1]=v[1]+M*.7;let y=Math.sin(T.z*1.7+T.y*2.3)*Math.sin(T.z*.63-T.x*1.9),C=1+b*Math.max(0,.55+y);for(let w=0;w<3;w++)r[(d+S)*3+w]=C})}return s.setAttribute("uv",new ee(i,2)),s.setAttribute("color",new ee(r,3)),s}var Yt=class{constructor(t){this.m=t,this.l={},this.g=new Dt,this.n=0}add(t,e,n={}){let i={steel:1.5,alu:.6,poly:.3,bright:.4,gold:.5,blue:1.2,olive:1}[t]||0;return(this.l[t]=this.l[t]||[]).push(V_(e,{wear:n.wear===void 0?i:n.wear,crease:n.crease,off:this.n++*1.37})),this}both(t,e,n){this.add(t,e(1),n);let i=e(1);i.scale(-1,1,1);let r=i.index?i.toNonIndexed():i,o=r.attributes.position;for(let a=0;a<o.count;a+=3){let l=o.getX(a+1),c=o.getY(a+1),h=o.getZ(a+1);o.setXYZ(a+1,o.getX(a+2),o.getY(a+2),o.getZ(a+2)),o.setXYZ(a+2,l,c,h)}return this.add(t,r,n)}done(){for(let t of Object.keys(this.l)){let e=new ut(wr(this.l[t]),this.m[t]);e.frustumCulled=!1,this.g.add(e)}return this.l=null,this.g}};function Jf(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}function ws(s,t,e,n,i=1,r=1){let o=new Float32Array(s*s),a=1,l=0,c=Jf(n);for(let h=0;h<e;h++,t*=2,a*=.5){let m=Math.max(1,Math.round(t*i)),d=Math.max(1,Math.round(t*r)),f=new Float32Array(m*d).map(()=>c());l+=a;for(let u=0;u<s;u++){let p=u/s*d,g=p|0,x=p-g,_=x*x*(3-2*x),b=g%d*m,M=(g+1)%d*m;for(let T=0;T<s;T++){let S=T/s*m,v=S|0,y=S-v,C=y*y*(3-2*y),w=v%m,I=(v+1)%m;o[u*s+T]+=a*((f[b+w]*(1-C)+f[b+I]*C)*(1-_)+(f[M+w]*(1-C)+f[M+I]*C)*_)}}}for(let h=0;h<o.length;h++)o[h]/=l;return o}function Zf(s,t,e,n,i=0,r=3.2){let o=document.createElement("canvas");o.width=o.height=s;let a=o.getContext("2d",{willReadFrequently:!0}),l=Jf(e);a.lineCap="round";for(let m=0;m<t;m++){let d=i+(l()-.5)*r,f=n*(.2+l()),u=l()*s,p=l()*s,g=.5+l()*.9;a.strokeStyle=`rgba(255,255,255,${.12+l()*.6})`,a.lineWidth=g;for(let x of[-s,0,s])for(let _ of[-s,0,s])a.beginPath(),a.moveTo(u+x,p+_),a.quadraticCurveTo(u+x+Math.cos(d)*f*.5+(l()-.5)*6,p+_+Math.sin(d)*f*.5,u+x+Math.cos(d)*f,p+_+Math.sin(d)*f),a.stroke()}let c=a.getImageData(0,0,s,s).data,h=new Float32Array(s*s);for(let m=0;m<h.length;m++)h[m]=c[m*4+3]/255;return h}function su(s,t,e,n){let i=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let l=(o*s+a)*4,c=t(o*s+a,a,o);i[l]=c[0],i[l+1]=c[1],i[l+2]=c[2],i[l+3]=255}let r=new Yi(i,s,s);return r.wrapS=r.wrapT=Qn,r.repeat.set(1/n,1/n),r.magFilter=je,r.minFilter=Bi,r.generateMipmaps=!0,r.anisotropy=4,e&&(r.colorSpace=Ne),r.needsUpdate=!0,r}var ns=s=>Math.max(0,Math.min(255,s*255)),Un=(s,t,e)=>s+(t-s)*e,Bo=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},H_=(s,t,e,n)=>(e*=s/512*.8,su(s,(i,r,o)=>{let a=(t[o*s+(r+1)%s]-t[o*s+(r+s-1)%s])*e,l=(t[(o+1)%s*s+r]-t[(o+s-1)%s*s+r])*e,c=1/Math.sqrt(a*a+l*l+1);return[ns(-a*c/2+.5),ns(-l*c/2+.5),ns(c/2+.5)]},!1,n));function ei(s,t,e,n,i,r={}){let o=Array.from({length:s*s},(c,h)=>e(h)),a=su(s,c=>[ns(o[c].c[0]),ns(o[c].c[1]),ns(o[c].c[2])],!0,t),l=su(s,c=>[255,ns(o[c].r),ns(o[c].m)],!1,t);return new we({map:a,roughnessMap:l,metalnessMap:l,roughness:1,metalness:1,normalMap:H_(s,n,i,t),vertexColors:!0,envMapIntensity:1,...r})}function Kf(s=512){let t=ws(s,3,5,11),e=ws(s,24,3,12),n=ws(s,128,2,13),i=Zf(s,260,5,s*.16),r=Zf(s,46,9,s*.3),o=ws(s,200,2,21,.03,1),a=ws(s,90,2,31),l=d=>Float32Array.from({length:s*s},(f,u)=>d(u,u%s,u/s|0)),c={};c.steel=ei(s,9,d=>{let f=Math.min(1,Bo(.62,.8,t[d])*Bo(.45,.7,e[d])*.55+r[d]*.55),u=.29+(t[d]-.5)*.09+(n[d]-.5)*.05;return{c:[Un(u,.56,f),Un(u*1.02,.555,f),Un(u*1.08,.55,f)],r:Math.min(.9,.36+(e[d]-.5)*.3+t[d]*.12+i[d]*.1-f*.08),m:.94}},l(d=>n[d]*.35+e[d]*.2-i[d]*.55-r[d]*.7),.9),c.alu=ei(s,7,d=>{let f=r[d]*.4,u=.25+(t[d]-.5)*.07+(a[d]-.5)*.05;return{c:[Un(u,.5,f),Un(u*1.01,.5,f),Un(u*1.04,.51,f)],r:.5+(n[d]-.5)*.24+(t[d]-.5)*.18,m:.82}},l(d=>n[d]*.7-r[d]*.8),.45),c.poly=ei(s,5,d=>{let f=.17+(t[d]-.5)*.03+(n[d]-.5)*.04+i[d]*.05;return{c:[f,f,f*1.03],r:.66+(a[d]-.5)*.25-t[d]*.08,m:0}},l(d=>n[d]*.8+a[d]*.25),1.5),c.grip=ei(s,4,d=>{let f=d%s,u=d/s|0,p=s/16,g=Math.abs((f+u)%p/p-.5)*2,x=Math.abs((f-u+s*4)%p/p-.5)*2,_=1-Math.max(g,x),b=.095+_*.09+(n[d]-.5)*.03;return{c:[b,b,b*1.02],r:.78-_*.12,m:0}},l((d,f,u)=>{let p=s/16,g=Math.abs((f+u)%p/p-.5)*2,x=Math.abs((f-u+s*4)%p/p-.5)*2;return(1-Math.max(g,x))*3+n[d]*.2}),1.6),c.bright=ei(s,6,d=>{let f=.56+(o[d]-.5)*.18+(t[d]-.5)*.1;return{c:[f,f*.985,f*.96],r:.24+o[d]*.2+i[d]*.1,m:1}},l(d=>o[d]+i[d]*.4),.7);let h=ws(s,70,3,41,.05,1),m=ws(s,190,2,43,.04,1);return c.wood=ei(s,11,d=>{let f=d/s|0,u=.5+.5*Math.sin((f/s*9+t[d]*5)*6.283),p=u*.4+h[d]*.45+(m[d]-.5)*.5;return{c:[.17+p*.24,.085+p*.15,.04+p*.075],r:.36+m[d]*.22+i[d]*.06,m:0}},l(d=>m[d]*.8+h[d]*.4+r[d]*-.2),.8),c.grip2=ei(s,3,d=>{let f=d%s,u=d/s|0,p=s/12,g=Math.abs((f+u)%p/p-.5)*2,x=Math.abs((f-u+s*4)%p/p-.5)*2,_=1-Math.max(g,x);return{c:[.17+_*.2,.075+_*.1,.032+_*.04],r:.6-_*.1,m:0}},l((d,f,u)=>{let p=s/12,g=Math.abs((f+u)%p/p-.5)*2,x=Math.abs((f-u+s*4)%p/p-.5)*2;return(1-Math.max(g,x))*3}),1.4),c.gold=ei(s,6,d=>{let f=Bo(.4,.75,t[d])*.6+e[d]*.25;return{c:[.8-f*.32,.6-f*.3,.27-f*.14],r:.26+f*.35+i[d]*.12,m:1}},l(d=>e[d]*.4-i[d]*.5),.5),c.blue=ei(s,8,d=>{let f=r[d]*.5+Bo(.6,.85,t[d])*.35;return{c:[Un(.15,.45,f),Un(.165,.43,f),Un(.205,.41,f)],r:.3+(e[d]-.5)*.25+i[d]*.1,m:.95}},l(d=>e[d]*.3-i[d]*.4),.5),c.olive=ei(s,7,d=>{let f=Bo(.66,.74,t[d]*.5+e[d]*.5)+r[d]*.4,u=.9+(e[d]-.5)*.3;return{c:[Un(.17*u,.33,f),Un(.19*u,.32,f),Un(.1*u,.3,f)],r:Un(.62,.42,f)+(n[d]-.5)*.2,m:Math.min(1,f)*.8}},l(d=>n[d]*.9+e[d]*.5-r[d]*.6),1.2),c.lens=new Ln({color:1773624,roughness:.05,metalness:.4,envMapIntensity:2,iridescence:1,iridescenceIOR:1.8,side:Ue}),c.brass=ei(256,3,d=>{let f=(d/256|0)*2*s+d%256*2,u=t[f%(s*s)];return{c:[.88-u*.12,.68-u*.14,.33-u*.08],r:.34+u*.2,m:1}},new Float32Array(65536),0),c.dark=new we({color:328965,roughness:.95,metalness:0,vertexColors:!0}),c.glow=new we({color:731664,emissive:5767018,emissiveIntensity:1.1,roughness:.4,vertexColors:!0}),c.red=new we({color:7998730,emissive:16722456,emissiveIntensity:.35,roughness:.5,vertexColors:!0}),c.glass=new Ln({color:10470655,roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.6,side:Ue,depthWrite:!1}),c}var Mi=Math.PI;function ni(s,t,e,n){let i=new Yt(s);return i.add("brass",ct([[-e/2,t*.86],[-e/2+.03,t*(n?.9:.86)],[e/2-.22,t],[e/2-.2,t*.86],[e/2-.12,t*.86],[e/2-.1,t],[e/2,t]],14),{crease:.9}),n&&i.add("bright",ct([[-e/2-n,.02],[-e/2-n*.8,t*.36],[-e/2-n*.4,t*.7],[-e/2,t*.85]],14),{crease:1.2}),i.done()}function $f(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s);e.add("poly",it(p=>{p.moveTo(-9.4,-.98),p.lineTo(-10.1,-1.25),p.quadraticCurveTo(-10.3,-1.75,-9.2,-1.95),p.quadraticCurveTo(-7.7,-2.35,-7.75,-3.5),p.quadraticCurveTo(-8,-6,-9.4,-8.4),p.quadraticCurveTo(-10.3,-10.2,-10.55,-11.5),p.lineTo(-10.3,-11.9),p.lineTo(-5.3,-12.7),p.quadraticCurveTo(-4.5,-9.6,-3.7,-8.1),p.quadraticCurveTo(-3.55,-7.6,-3.2,-7.2),p.quadraticCurveTo(-2.7,-5.6,-2.45,-4.75),p.lineTo(1.7,-4.75),p.quadraticCurveTo(2.95,-4.7,3.1,-3.5),p.lineTo(3.2,-2.75),p.lineTo(8.7,-2.6),p.lineTo(9,-2.2),p.lineTo(9,-.98)},2.5,.3,[p=>{p.moveTo(-2.2,-2.3),p.quadraticCurveTo(-2.45,-3.4,-2,-4.1),p.lineTo(1.5,-4.15),p.quadraticCurveTo(2.45,-4.05,2.5,-3.2),p.lineTo(2.4,-2.3)}],0,4),{crease:.7}),e.both("grip",()=>it(p=>{p.moveTo(-8,-4.3),p.quadraticCurveTo(-8.4,-6.4,-9.5,-8.5),p.quadraticCurveTo(-10.1,-9.9,-10.25,-11.1),p.lineTo(-5.7,-11.8),p.quadraticCurveTo(-5,-9.4,-4.3,-8.2),p.quadraticCurveTo(-3.6,-6.6,-3.3,-5.4),p.quadraticCurveTo(-4.4,-4.5,-5.4,-4.4)},.3,.13,[],1.2,3));for(let p=0;p<9;p++)e.add("poly",gt(-.95,.95,-.09,.09,-.16,.16,.06).applyMatrix4(new Bt().makeRotationX(.32).setPosition(0,-4-p*.82,7.86+Math.max(0,p-1)*.31)),{wear:0});for(let p=0;p<4;p++)e.add("dark",gt(-1.28,1.28,-2.72,-2.45,-8.1+p*1.15,-7.6+p*1.15,.03));e.both("alu",()=>gt(1.2,1.34,-2.05,-1.75,-8.6,-3.4,.05)),e.add("steel",gt(-.75,.75,-1.05,-.7,-8.6,8.6,.05),{wear:0}),e.add("steel",it([[-3.3,-1.25],[-2.8,-1.05],[.9,-1.1],[1.3,-1.35],[1.1,-1.65],[-1.6,-1.6],[-2.4,-1.75],[-3.3,-1.65]],.26,.07,[],-1.34));for(let p=0;p<4;p++)e.add("steel",gt(-1.54,-1.42,-1.62,-1.28,2.5+p*.2,2.6+p*.2,.03));e.add("steel",it([[1.9,-1.35],[3.1,-1.35],[3.1,-1.75],[1.9,-1.75]],2.86,.08)),e.add("steel",Ee(-1.3,-1.9,.17,-1.29,1.29)),e.add("steel",Ee(6.3,-2.3,.15,-1.29,1.29)),e.add("steel",Ee(3.4,-4.35,.42,-1.5,-1.1)),e.add("poly",it(p=>{p.moveTo(-.75,-1.9),p.lineTo(.35,-1.9),p.quadraticCurveTo(.05,-2.9,.65,-3.75),p.lineTo(.35,-3.95),p.quadraticCurveTo(-.55,-3.4,-.75,-1.9)},.75,.13,[],0,3)),e.add("steel",it(p=>{p.moveTo(.1,-2.2),p.lineTo(.36,-2.2),p.quadraticCurveTo(.12,-2.95,.6,-3.6),p.lineTo(.4,-3.6),p.quadraticCurveTo(-.15,-3,.1,-2.2)},.24,.04));let r=ct([[-9.75,.44],[-9.45,.44]],28,0,.1);e.add("bright",ge([[-9.7,ke(.72,28,0,.1)],[-9.62,ke(.78,28,0,.1)],[-4.3,ke(.78,28,0,.1)]]),{wear:0}),e.add("dark",xe(r,0,0,-.02)),e.add("bright",gt(-.93,.93,-.75,1.13,-4.3,-.6,.12),{wear:0}),e.add("bright",ct([[-9.5,.3],[-9.45,.36],[-9,.36]],18,0,-1.05),{wear:0});let o=(p,g)=>ie(-p,p,-.95,g,[.06,.06,.5,.5]),a=o(1.27,1.32),l=o(1.2,1.22);n.add("steel",ge([[-9.35,o(1.02,1.04)],[-9.2,o(1.14,1.16)],[-8.2,l],[-7.9,a],[-4.35,a]]),{crease:.4});let c=[[-1.21,-.95],[1.21,-.95],[1.27,-.89],[1.27,-.15],[.98,-.12],[.95,1.05],[.1,1.32],[-.77,1.32],[-1.27,.82],[-1.27,-.89]];n.add("steel",ge([[-4.35,c],[-.6,c]])),n.add("steel",ge([[-.6,a],[9.05,a],[9.2,o(1.14,1.16)]]),{crease:.4}),n.add("bright",gt(.75,1.3,.05,.42,-.62,1.7,.05),{wear:0});for(let p=0;p<8;p++)n.both("steel",()=>it([[-8.7+p*.5,-.8],[-8.48+p*.5,-.8],[-8.18+p*.5,.72],[-8.4+p*.5,.72]],.13,.045,[],1.3,1));for(let p=0;p<5;p++)n.both("steel",()=>it([[5+p*.5,-.7],[5.22+p*.5,-.7],[5.52+p*.5,.65],[5.3+p*.5,.65]],.13,.045,[],1.3,1));for(let p=0;p<26;p++)n.add("steel",gt(-.62,.62,1.29,1.35,.3+p*.24,.42+p*.24,.025),{wear:.6});n.add("poly",yi(9.12,9.3,ie(-.82,.82,-.8,.92,.22),.05)),n.add("dark",ct([[9.3,.3],[9.31,.3]],20,0,-.1)),n.add("steel",ct([[9.28,.2],[9.34,.17]],18,0,-.1)),n.add("steel",it([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],-.78)),n.add("steel",it([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],.78)),n.add("steel",gt(-1.13,1.13,1.26,1.5,6.95,8.58,.05));for(let p of[-.78,.78])n.add("glow",ct([[8.6,.13],[8.63,.12]],14,p,1.76));n.add("steel",it([[8.5,1.2],[6.9,1.28],[7,1.95],[7.5,1.98]],.36,.05)),n.add("glow",ct([[-6.98,.13],[-6.95,.12]],14,0,1.76));let h=new Bt().makeRotationX(-.245).setPosition(0,-1.6,5.35),m=p=>p.applyMatrix4(h);i.add("steel",m(it([[-1.65,-10.6],[1.55,-10.6],[1.55,0],[-1.65,0]],1.75,.2))),i.add("poly",m(it([[-2.45,-11.45],[2.2,-11.45],[2.35,-10.75],[-2.35,-10.75]],2.7,.18)));for(let p=0;p<5;p++)i.both("dark",()=>m(Ee(1.1,-2-p*1.7,.14,.85,.89)));let d=new Dt;d.add(i.done());let f=ni(s,.48,1.9,.9);f.position.set(0,-1.35,5.2),d.add(f);let u=n.done();return t.add(e.done(),u,d),t.userData={slide:u,mag:d,magDir:new P(0,-Math.cos(.245),Math.sin(.245)),travel:4.2,muzzle:-10,port:new P(1.2,.7,-2.4),sight:1.98,brass:[.48,1.9]},t}function Qf(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s),o=ie(-1.55,1.55,-1.5,1.95,[.15,.15,.75,.75]);e.add("alu",ge([[-12.2,o],[-4.6,o]]));let a=[[-1.4,-1.5],[1.4,-1.5],[1.55,-1.35],[1.55,-.75],[1.05,-.7],[1.05,.75],[1.55,.8],[1.55,1.2],[.8,1.95],[-.8,1.95],[-1.55,1.2],[-1.55,-1.35]];e.add("alu",ge([[-4.6,a],[1.4,a]])),e.add("alu",ge([[1.4,o],[6.85,o],[7,ie(-1.4,1.4,-1.35,1.8,[.15,.15,.7,.7])]])),e.add("dark",gt(.2,1.04,-.7,.75,-4.6,1.4,.01)),e.add("alu",it([[-6.4,1.1],[-1.5,1.1],[-1.9,.6],[-3.6,-.2],[-6,-.2]],.7,.2,[],1.7)),e.add("steel",xe(ct([[0,.62],[1.5,.62],[1.62,.52]],20),1.75,-.1,4.4,0,.5)),e.add("steel",it([[-1.4,-1],[4.6,-1],[4.6,-.75],[-1.4,-.75]],.16,.05,[],1.62)),e.add("steel",gt(-2.15,2.15,1.3,1.72,6.2,7.25,.12)),e.add("steel",gt(-.6,.6,1.25,1.7,3,6.4,.08)),e.add("steel",it([[-7.3,1.25],[-5.7,1.25],[-5.4,1.72],[-7.2,1.72]],.45,.1,[],-2.2)),e.add("steel",ct([[6.9,1.5],[7.3,1.62],[7.6,1.62],[7.7,1.5]],32),{wear:0}),e.add("poly",ct([[7.6,1.3],[7.9,1.25],[7.95,1.1]],32)),e.add("dark",ct([[7.9,.45],[7.97,.42]],20)),e.add("steel",it([[-7,-1.4],[-7.35,-1.4],[-7.35,-2.7],[-7,-2.7]],2.2,.08)),e.add("alu",ge([[-35.6,ie(-.8,.8,1.9,2.3,.02)],[6.8,ie(-.8,.8,1.9,2.3,.02)]]));for(let y=0;y<42;y++)e.add("alu",ge([[-35.5+y,ie(-.85,.85,2.3,2.72,[.02,.02,.16,.16])],[-35.45+y,ie(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35.05+y,ie(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35+y,ie(-.85,.85,2.3,2.72,[.02,.02,.16,.16])]]));let l=23.4,c=(y,C)=>{let w=[];if(C)for(let I=0;I<4;I++)w.push(is(1.5+I*5.4,5.7+I*5.4,-.36,.36));return it([[0,-y/2],[l,-y/2],[l,y/2],[0,y/2]],.3,.07,w,1.98,2)};for(let y=0;y<8;y++)y!==2&&e.add("alu",xe(c(1.72,!0),0,0,-12.2,0,0,y*Mi/4));e.add("alu",ge([[-12.6,ke(2.16,8).map(([y,C])=>[y*Math.cos(Mi/8)-C*Math.sin(Mi/8),y*Math.sin(Mi/8)+C*Math.cos(Mi/8)])],[-11.9,ke(2.16,8).map(([y,C])=>[y*Math.cos(Mi/8)-C*Math.sin(Mi/8),y*Math.sin(Mi/8)+C*Math.cos(Mi/8)])]])),e.add("steel",ct([[-41.5,.78],[-37,.78],[-36.8,.92],[-28,.92],[-27.8,1.1],[-12,1.15]],28),{wear:0}),e.add("steel",gt(-.95,.95,-.95,1.55,-33,-30.8,.15)),e.add("steel",ct([[-31,.24],[-12,.24]],12,0,1.25),{wear:0}),e.add("steel",ct([[-41.9,1.15],[-41.6,1.25],[-41,1.25],[-40.8,1.1]],28),{wear:0});for(let y=0;y<4;y++)e.add("steel",ct([[-46.9+y*1.25,1.02],[-46.8+y*1.25,1.16],[-46.35+y*1.25,1.16],[-46.25+y*1.25,1.02]],28),{wear:0});for(let y of[0,Mi])e.add("steel",xe(gt(-.45,.45,.72,1.08,-46.6,-41.8,.08),0,0,0,0,0,y));e.add("dark",ct([[-46.7,.72],[-41.8,.72]],20)),e.add("dark",ct([[-46.92,.4],[-46.9,.4]],18)),e.add("alu",it(y=>{y.moveTo(11.6,-1.5),y.lineTo(11.6,-2.6),y.lineTo(11,-5.9),y.lineTo(4,-5.2),y.lineTo(3.4,-3.9),y.lineTo(-3.4,-3.3),y.lineTo(-7,-2.6),y.lineTo(-7,-1.5)},2.7,.22,[],0,3)),e.add("alu",it(y=>{y.moveTo(3.9,-4.6),y.lineTo(3.4,-6.1),y.lineTo(-2.2,-6),y.lineTo(-3.2,-5.1),y.lineTo(-3.2,-3.2),y.lineTo(3.9,-3.6)},1.3,.15,[y=>{y.moveTo(3.1,-4),y.lineTo(2.9,-5.6),y.lineTo(-1.9,-5.5),y.lineTo(-2.6,-4.8),y.lineTo(-2.6,-3.4)}])),e.add("steel",it(y=>{y.moveTo(-.2,-3.4),y.lineTo(.8,-3.6),y.quadraticCurveTo(.35,-4.5,1,-5.3),y.lineTo(.7,-5.45),y.quadraticCurveTo(-.3,-4.7,-.2,-3.4)},.6,.1)),e.add("poly",it(y=>{y.moveTo(-2.4,-3.2),y.quadraticCurveTo(-3,-5.6,-4,-8),y.quadraticCurveTo(-4.9,-10.4,-5.3,-12.2),y.lineTo(-8.7,-11.6),y.quadraticCurveTo(-8.2,-8.6,-7.1,-6),y.quadraticCurveTo(-6.6,-4.6,-7.4,-3.1),y.lineTo(-6.6,-2.7)},2.5,.5,[],0,5),{crease:.8}),e.both("grip",()=>it(y=>{y.moveTo(-3.3,-5.2),y.quadraticCurveTo(-4.6,-8.4,-5.5,-11.3),y.lineTo(-8.1,-10.9),y.quadraticCurveTo(-7.6,-8.2,-6.6,-5.6)},.24,.1,[],1.27,3));for(let[y,C]of[[-9.9,-2.1],[5.6,-2.1],[-.4,-2.7],[2,-2.9]])e.add("steel",Ee(y,C,.26,-1.42,1.42));e.add("steel",it(y=>{y.moveTo(-3.2,-2.5),y.lineTo(-1.6,-2.3),y.lineTo(-1.5,-2.65),y.lineTo(-3.1,-3)},.3,.08,[],-1.55)),e.add("steel",Ee(2.4,-2.7,.42,-1.6,-1.2)),e.add("steel",it([[4.4,-2.2],[6.1,-2.2],[6.2,-3.5],[5.4,-3.6],[5.3,-2.7],[4.4,-2.7]],.3,.08,[],-1.5)),e.add("steel",it([[4.6,-3.2],[5.6,-3.2],[5.6,-3.9],[4.6,-3.9]],.35,.1,[],1.5));let h=-1.5;e.add("alu",gt(-1.35,1.35,2.75,3.35,h-2.6,h+2.6,.15)),e.add("alu",gt(-1.7,1.7,2.2,2.95,h-1.6,h+1.6,.15)),e.add("steel",Ee(h,2.55,.36,-2.1,-1.6)),e.add("steel",Ee(h,2.55,.36,1.6,2.1));let m=new mi,d=(y,C,w,I,N)=>{y.moveTo(-C+N,w),y.lineTo(C-N,w),y.quadraticCurveTo(C,w,C,w+N),y.lineTo(C,I-N),y.quadraticCurveTo(C,I,C-N,I),y.lineTo(-C+N,I),y.quadraticCurveTo(-C,I,-C,I-N),y.lineTo(-C,w+N),y.quadraticCurveTo(-C,w,-C+N,w)};d(m,1.72,3.2,6.5,.45);let f=new Ni;d(f,1.46,3.5,6.24,.35),m.holes.push(f);let u=new Ui(m,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});u.translate(0,0,h-2.1),e.add("alu",u);for(let y of[-1,1])e.add("alu",it([[3.5,3.2],[-1,3.2],[-.8,3.6],[1.4,4],[2.7,5.9],[3.5,6.1]],.24,.06,[],y*1.58));let p=new ut(new mn(2.92,2.74),s.glass);p.position.set(0,4.87,h-1.8),p.rotation.x=-.06,t.add(p),n.add("bright",ct([[-4.4,.86],[-4.2,.98],[2.6,.98],[2.8,.86]],26),{wear:0}),n.add("steel",gt(.7,1.02,-.2,.25,-3.6,-1.6,.05),{wear:0});let g=[],x=y=>{let C=.06+y*.42;return[new P(0,-4.6-Math.sin(C)*36+Math.sin(.06)*36,-7.55-(Math.cos(.06)-Math.cos(C))*36),C]},_=(y,C,w,I)=>{let[N,L]=x(y);return ie(-C,C,-w,w,I).map(([U,B])=>[U,N.y+B*Math.sin(L)*1,N.z+B*Math.cos(L)])},b=y=>{let C=[],w=(...U)=>U.forEach(B=>C.push(...B)),I=y[0].length;for(let U=0;U+1<y.length;U++)for(let B=0;B<I;B++){let k=(B+1)%I;w(y[U][B],y[U][k],y[U+1][k]),w(y[U][B],y[U+1][k],y[U+1][B])}let N=(U,B)=>{for(let k=1;k+1<I;k++)B?w(U[0],U[k+1],U[k]):w(U[0],U[k],U[k+1])};N(y[0],!0),N(y[y.length-1],!1);let L=new re;return L.setAttribute("position",new Ht(C,3)),L};for(let y=0;y<=10;y++)g.push(_(y/10,1.12,3,.3));i.add("poly",b(g),{crease:.4});for(let y=0;y<7;y++)i.add("poly",b([_(.2+y*.1,1.14,3.02,.3),_(.212+y*.1,1.25,3.12,.3),_(.238+y*.1,1.25,3.12,.3),_(.25+y*.1,1.14,3.02,.3)]));i.add("poly",b([_(.955,1.3,3.2,.3),_(.965,1.42,3.35,.35),_(1.03,1.42,3.35,.35),_(1.045,1.3,3.2,.3)])),i.add("steel",it([[4.7,-4.7],[10.4,-4.7],[10.4,-2.2],[4.7,-2.2]],2,.2));let M=new Dt;M.add(i.done());let T=ni(s,.47,4.2,1.4);T.position.set(.2,-1.95,-6.9),M.add(T),r.add("steel",ct([[6.9,1.45],[7.4,1.5],[17.5,1.5]],28),{wear:0}),r.add("poly",it(y=>{y.moveTo(-11.5,1.75),y.lineTo(-23.6,2),y.lineTo(-24.2,1.6),y.lineTo(-24.2,-9.6),y.lineTo(-23.4,-10.2),y.lineTo(-21.6,-9.9),y.quadraticCurveTo(-18.6,-4.4,-12.4,-3.2),y.lineTo(-11.2,-2.4)},3.3,.45,[y=>{y.moveTo(-17.5,-2.6),y.lineTo(-22.4,-2.4),y.lineTo(-22.4,-7.6),y.quadraticCurveTo(-20.6,-4.2,-17.5,-3.4)}],0,4),{crease:.7}),r.add("grip",gt(-1.6,1.6,-10,1.9,24.1,25,.3));let S=n.done(),v=r.done();return t.add(e.done(),S,M,v),t.userData={slide:S,mag:M,stock:v,magDir:new P(0,-.97,-.12),travel:5.2,muzzle:-47.4,port:new P(1.9,.2,-1.6),sight:4.87,brass:[.47,4.2]},t}var hn=Math.PI,Ar=(s,t,e)=>new P(s,t,e);function jf(s,t,e,n){s.add("alu",ge([[t,ie(-.8,.8,n-.5,n,.03)],[e,ie(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",yi(i,i+.52,ie(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function tp(s,t,e,n,i,r=1){let o=i-n,a=n+o*.3,l=i-o*.26,c=1.5*r,h=2.5*r,m=2.05*r,d=(n+i)/2;s.add("alu",ct([[n,h-.12],[n+.2,h],[n+o*.17,h],[a,c],[l,c],[i-o*.16,m],[i-.3,m],[i,m-.15]],40,0,e,!1),{crease:.5,wear:.3}),s.add("dark",ct([[n+.5,h-.25],[n+.52,h-.25]],36,0,e)),s.add("dark",ct([[i-.5,m-.2],[i-.48,m-.2]],36,0,e));for(let u=0;u<18;u++){let p=u/18*hn*2;s.add("poly",xe(gt(-.12,.12,m-.03,m+.1,i-o*.12,i-.6,.03),0,0,0,0,0,p).translate(0,e,0))}s.add("alu",gt(-1.45*r,1.45*r,e-1.5*r,e+1.5*r,d-1.7,d+1.7,.35)),s.add("alu",xe(ct([[0,1.15*r],[1.5*r,1.15*r],[1.65*r,1*r]],24),0,e+1.4*r,d,-hn/2).translate(0,0,0)),s.add("alu",xe(ct([[0,1.1*r],[1.4*r,1.1*r],[1.55*r,.95*r]],24),1.4*r,e,d,0,hn/2));for(let u=0;u<16;u++){let p=u/16*hn*2;s.add("alu",xe(gt(-.07,.07,0,1.1*r,1.12*r,1.22*r,.03),0,0,0,0,p,0).translate(0,e+1.65*r,d))}for(let u of[a+.6,l-1.7])s.add("alu",ct([[u,c+.28],[u+.15,c+.36],[u+1.05,c+.36],[u+1.2,c+.28]],32,0,e)),s.add("alu",gt(-1.25,1.25,2.9,e-c+.1,u,u+1.2,.12)),s.add("steel",Ee(u+.6,e-c-.35,.28,-1.75,1.75));let f=new Dt;for(let[u,p,g]of[[n+.4,h-.28,-1],[i-.4,m-.24,1]]){let x=new ut(new pi(p,32),t.lens);x.position.set(0,e,u),g<0&&(x.rotation.y=hn),f.add(x)}return f}function ep(s,t,e,n){s.add("steel",gt(-1.7,1.7,e-.8,e,t-1,t+1,.2)),s.both("steel",()=>xe(ct([[-n,.5],[-n+.5,.62],[-n+2.6,.62],[-n+2.7,.42],[-n*.45,.42],[-n*.44,.62],[0,.62]],16),1.35,e-.95,t,.03,.02)),s.both("grip",()=>xe(ct([[-n-.7,.55],[-n-.5,.75],[-n+.5,.75],[-n+.6,.6]],16),1.35,e-.95,t,.03,.02))}function np(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s),o=ke(1.6,36),a=o.map(([u,p])=>u>.35&&p>-.35?[.35+(u-.35)*.25,p>.9?p:p*.6]:[u,p]);e.add("steel",ge([[-14,o],[-7.5,o]])),e.add("steel",ge([[-7.5,a],[.5,a]])),e.add("steel",ge([[.5,o],[7.6,o],[8,ke(1.35,36)]]));let l=u=>Array.from({length:48},(p,g)=>{let x=g/48*hn*2,_=Math.max(0,Math.cos(x*6))**2*.2;return[Math.cos(x)*(u-_),Math.sin(x)*(u-_)]});e.add("steel",ct([[-26,1.32],[-14,1.5]],32),{wear:0}),e.add("steel",ge([[-66,l(1.12)],[-27,l(1.3)],[-26,ke(1.32,48)]]),{wear:.2,crease:.3}),e.add("steel",ct([[-70,1.02],[-66,1.12]],32),{wear:0}),e.add("steel",ct([[-70.6,1.25],[-70.3,1.4],[-69.4,1.4],[-69.2,1.2]],30));for(let u=0;u<3;u++)e.add("steel",gt(-1.75,1.75,-1.15,1.15,-78+u*2.4,-76.6+u*2.4,.3));e.add("steel",gt(-1.7,1.7,.85,1.12,-77.6,-70.4,.1)),e.add("steel",gt(-1.7,1.7,-1.12,-.85,-77.6,-70.4,.1)),e.add("dark",ct([[-77.4,.6],[-70.4,.6]],20)),e.add("dark",ct([[-78.03,.45],[-78.01,.45]],20)),e.add("poly",it(u=>{u.moveTo(48,-.9),u.lineTo(48.6,-1.6),u.lineTo(47,-3.4),u.lineTo(14,-4.3),u.lineTo(12.4,-5.2),u.lineTo(3.2,-4.8),u.lineTo(-3,-4.1),u.lineTo(-8.5,-3.6),u.lineTo(-8.5,-.7)},4.4,.7,[u=>is(17,24,-2.9,-1.9)(u),u=>is(27,34,-2.8,-1.9)(u),u=>is(37,44,-2.7,-1.9)(u)],0,5),{crease:.7}),e.add("poly",it(u=>{u.moveTo(-2.2,-3.6),u.quadraticCurveTo(-3,-6.2,-4.2,-8.6),u.quadraticCurveTo(-5,-10.6,-5.2,-12.6),u.lineTo(-9.2,-12),u.quadraticCurveTo(-8.8,-9,-7.6,-6.4),u.quadraticCurveTo(-7,-4.6,-8,-3)},3,.8,[],0,5),{crease:.8}),e.both("grip",()=>it(u=>{u.moveTo(-3.4,-5.6),u.quadraticCurveTo(-4.8,-8.6,-5.6,-11.6),u.lineTo(-8.6,-11.2),u.quadraticCurveTo(-8,-8.6,-7,-6)},.26,.1,[],1.5,3)),e.add("steel",it(u=>{u.moveTo(3.6,-4.5),u.lineTo(3,-7),u.lineTo(-1.6,-6.9),u.lineTo(-3,-5.6),u.lineTo(-3,-4)},1.1,.12,[u=>{u.moveTo(2.9,-4.7),u.lineTo(2.5,-6.5),u.lineTo(-1.4,-6.4),u.lineTo(-2.4,-5.4),u.lineTo(-2.4,-4.2)}])),e.add("steel",it(u=>{u.moveTo(-.3,-4.4),u.lineTo(.7,-4.5),u.quadraticCurveTo(.2,-5.4,.9,-6.2),u.lineTo(.6,-6.35),u.quadraticCurveTo(-.5,-5.6,-.3,-4.4)},.6,.1));for(let[u,p]of[[-11,-2.6],[-3.5,-3.2],[5.2,-2.6]])e.add("steel",Ee(u,p,.34,-2.24,2.24));e.both("dark",()=>W_(-46,-15)),jf(e,-13.6,7.2,2.35),ep(e,-44,-3.1,20),n.add("bright",ct([[-7.4,.95],[5.6,.95]],26),{wear:0});for(let u=0;u<6;u++)n.add("bright",xe(gt(-.12,.12,.9,1.05,-7,5,.05),0,0,0,0,0,u*hn/3),{wear:0});n.add("steel",ct([[5.4,1.2],[8.6,1.2],[9.4,.8]],26),{wear:0}),n.add("steel",xe(ct([[0,.5],[3.4,.42],[3.6,.42]],16),1.2,-.3,6.6,0,-hn/2-.1,-.75).translate(0,0,0)),n.add("poly",new ze(1,20,14).translate(4.1,-2.9,6.3),{crease:1.2}),i.add("steel",it([[4.2,-4.4],[12.2,-4.4],[12.2,-9.2],[4.4,-8.8]],2.5,.25)),i.add("poly",it([[4,-8.6],[12.5,-9],[12.5,-9.9],[4,-9.4]],2.8,.2)),i.both("dark",()=>it([[5.2,-5.6],[11.4,-5.6],[11.4,-5.9],[5.2,-5.9]],.1,.02,[],1.24));let c=new Dt;c.add(i.done());let h=ni(s,.6,5.1,2);h.position.set(0,-4.1,-8),c.add(h),r.add("poly",it(u=>{u.moveTo(-8,-.9),u.lineTo(-28,-.7),u.lineTo(-33,-.7),u.lineTo(-33.6,-1.4),u.lineTo(-33.6,-12.6),u.lineTo(-32.6,-13.2),u.lineTo(-30,-12.6),u.quadraticCurveTo(-22,-7.2,-12,-6),u.lineTo(-8,-4.6)},3.6,.7,[u=>{u.moveTo(-17,-3.4),u.lineTo(-29.6,-3.4),u.lineTo(-30,-9.4),u.quadraticCurveTo(-25,-6.4,-17,-5)}],0,5),{crease:.7}),r.add("poly",gt(-1.5,1.5,-.5,1.5,13,26,.6)),r.add("grip",gt(-1.9,1.9,-13.4,-.4,33.6,35,.4)),r.both("steel",()=>Ee(16,-.5,.9,1.7,2.3));let m=tp(e,s,5.6,-17,9,1),d=n.done(),f=r.done();return t.add(e.done(),d,c,f,m),t.userData={slide:d,mag:c,stock:f,bolt:!0,magDir:Ar(0,-.97,-.1),travel:8,muzzle:-78,port:Ar(1.9,.4,-4),sight:5.6,brass:[.6,5.1]},t}var W_=(s,t)=>gt(2.14,2.24,-1.3,-1.15,s,t,.02);function ip(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s),o=u=>ie(-2.5,2.5,-1.9,u,[.3,.3,1.2,1.2]),a=o(2.7);e.add("steel",ge([[-30.4,ie(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])],[-30,a],[-6.5,a]]));let l=a.map(([u,p])=>u>1&&p>-.9&&p<2?[1.35,p]:[u,p]);e.add("steel",ge([[-6.5,l],[4,l]])),e.add("steel",ge([[4,a],[11.8,a],[12.2,ie(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])]]));for(let u=0;u<5;u++)e.both("dark",()=>it(p=>{let g=9.6+u*4.1;p.moveTo(g,-.9),p.lineTo(g+2.4,-.9),p.lineTo(g+3.1,.9),p.lineTo(g+.7,.9)},.12,.04,[],2.47)),e.both("steel",()=>it(p=>{let g=9.45+u*4.1;p.moveTo(g,-1.1),p.lineTo(g+2.65,-1.1),p.lineTo(g+3.45,1.1),p.lineTo(g+.6,1.1)},.24,.07,[p=>{let g=9.7+u*4.1;p.moveTo(g,-.85),p.lineTo(g+2.25,-.85),p.lineTo(g+2.9,.85),p.lineTo(g+.75,.85)}],2.52));e.add("alu",it(u=>{u.moveTo(30,-1.8),u.lineTo(29,-4.4),u.lineTo(18,-5),u.lineTo(15.5,-6.6),u.lineTo(4,-6.2),u.lineTo(2.4,-5),u.lineTo(-4,-4.5),u.lineTo(-12,-3.8),u.lineTo(-12,-1.8)},4.3,.4,[],0,3));for(let[u,p]of[[-27,-3],[-20,-3.4],[-3,-3.4],[3,-3.2],[10,-2.6]])e.add("steel",Ee(u,p,.5,-2.3,2.3)),e.both("dark",()=>Ee(u,p,.2,2.28,2.33));e.add("steel",ct([[-84,1.5],[-50,1.75],[-49.8,2],[-30,2.1]],36),{wear:0});for(let u=0;u<12;u++)e.add("steel",ct([[-48.4+u*1.4,2.05],[-48.2+u*1.4,2.45],[-47.7+u*1.4,2.45],[-47.5+u*1.4,2.05]],32),{wear:.4});for(let u=0;u<4;u++)e.add("steel",yi(-97+u*3.7,-95.4+u*3.7,ie(-3.1+u*.25,3.1-u*.25,-1.7,1.7,.5),.15));e.add("steel",gt(-2.6,2.6,1.25,1.68,-96.6,-84.4,.12)),e.add("steel",gt(-2.6,2.6,-1.68,-1.25,-96.6,-84.4,.12)),e.add("dark",ct([[-96.8,.95],[-84.2,.95]],22)),e.add("dark",ct([[-97.04,.75],[-97.02,.75]],24)),e.add("poly",it(u=>{u.moveTo(-3.6,-4.4),u.quadraticCurveTo(-4.4,-7,-5.6,-9.4),u.quadraticCurveTo(-6.4,-11.6,-6.6,-13.8),u.lineTo(-10.8,-13.2),u.quadraticCurveTo(-10.2,-10,-9,-7.2),u.quadraticCurveTo(-8.6,-5.4,-9.4,-4)},3.2,.8,[],0,5),{crease:.8}),e.both("grip",()=>it(u=>{u.moveTo(-4.9,-6.4),u.quadraticCurveTo(-6.2,-9.6,-7,-12.8),u.lineTo(-10.2,-12.3),u.quadraticCurveTo(-9.6,-9.6,-8.5,-6.8)},.26,.1,[],1.6,3)),e.add("steel",it(u=>{u.moveTo(2.8,-5),u.lineTo(2.2,-8.2),u.lineTo(-2.8,-8),u.lineTo(-4.4,-6.4),u.lineTo(-4.4,-4.6)},1.3,.14,[u=>{u.moveTo(2,-5.2),u.lineTo(1.6,-7.6),u.lineTo(-2.6,-7.4),u.lineTo(-3.7,-6.2),u.lineTo(-3.7,-4.8)}])),e.add("steel",it(u=>{u.moveTo(-1.4,-4.9),u.lineTo(-.3,-5),u.quadraticCurveTo(-.8,-6,-.1,-6.9),u.lineTo(-.5,-7.1),u.quadraticCurveTo(-1.6,-6.2,-1.4,-4.9)},.7,.1)),jf(e,-29.6,11.4,3.1),ep(e,-28,-4.4,26),n.add("bright",ct([[-6.4,1.5],[3.9,1.5]],30),{wear:0}),n.add("steel",gt(1.2,4,.5,1.3,-1.6,-.4,.2)),n.add("steel",Ee(-1,.9,.75,3.4,5)),i.add("steel",it([[5.2,-5.6],[15.6,-6],[15,-15.4],[5,-14.6]],3.3,.3)),i.add("poly",it([[4.6,-14.2],[15.4,-15],[15.4,-16.2],[4.6,-15.4]],3.7,.25));for(let u=0;u<3;u++)i.both("steel",()=>it([[6+u*3,-7.2],[7.2+u*3,-7.2],[7+u*3,-13.6],[5.8+u*3,-13.6]],.2,.08,[],1.68));let c=new Dt;c.add(i.done());let h=ni(s,1,9.4,4.4);h.position.set(0,-5.4,-9.2),c.add(h),r.add("alu",ge([[12.2,ie(-1.9,1.9,-1.5,1.6,.6)],[32,ie(-1.7,1.7,-1.4,1.5,.6)]])),r.add("poly",gt(-1.7,1.7,1.4,3,16,28,.7)),r.add("alu",it([[-31,2.4],[-33.6,2.4],[-33.6,-11.4],[-31,-10.6]],3.8,.4)),r.add("alu",it([[-14,-1.2],[-17,-1.2],[-31.6,-9.6],[-31.6,-7.4]],1.6,.2)),r.add("grip",gt(-2.1,2.1,-12,2.8,33.6,36,.6));let m=tp(e,s,6.9,-27,7,1.15),d=n.done(),f=r.done();return t.add(e.done(),d,c,f,m),t.userData={slide:d,mag:c,stock:f,magDir:Ar(0,-.98,-.05),travel:7.5,muzzle:-97,port:Ar(2.8,.6,-1.5),sight:6.9,brass:[1,9.4]},t}function sp(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s);e.add("wood",it(h=>{h.moveTo(21,-.1),h.quadraticCurveTo(21.8,-.9,20.6,-1.7),h.lineTo(4,-2.5),h.quadraticCurveTo(.5,-2.8,-2,-3.1),h.quadraticCurveTo(-6.4,-3.9,-8.6,-7.2),h.quadraticCurveTo(-10.4,-10.2,-11.2,-13.2),h.quadraticCurveTo(-13.4,-14.4,-15.2,-12.6),h.quadraticCurveTo(-14.8,-8,-12.2,-4),h.quadraticCurveTo(-10.4,-1.1,-7.2,.1),h.quadraticCurveTo(-5.6,.8,-4.2,.85),h.lineTo(-3.6,.1)},2.9,1.05,[],0,7),{crease:1}),e.both("grip2",()=>it(h=>{h.moveTo(-8.4,-4.4),h.quadraticCurveTo(-10.6,-7.4,-11.7,-11),h.lineTo(-13.6,-10.6),h.quadraticCurveTo(-12.9,-7,-10.6,-3.6)},.2,.08,[],1.38,3)),e.add("gold",new ze(1,28,18).scale(1.55,1.35,2.3).rotateX(.35).translate(0,-13.4,13.3),{crease:1.4}),e.add("gold",yi(-21.6,-20.2,ke(1.62,32,0,-.75,.68),.25),{crease:.9});for(let h of[-16.4,-9])e.add("gold",ct([[h-.8,.5],[h-.7,.62],[h+.7,.62],[h+.8,.5]],20,0,-2.45));e.add("gold",it(h=>{h.moveTo(4.6,-2.3),h.quadraticCurveTo(4.6,-5.4,1,-5.7),h.quadraticCurveTo(-3.2,-5.9,-4.6,-3.7),h.lineTo(-7.6,-5.6),h.lineTo(-7.9,-5.1),h.lineTo(-4.4,-2.9),h.lineTo(-3.9,-3.4),h.quadraticCurveTo(-2.8,-5.3,.9,-5.2),h.quadraticCurveTo(4,-4.9,4,-2.3)},.95,.14,[],0,3),{crease:.8}),e.add("steel",it(h=>{h.moveTo(-.8,-2.6),h.lineTo(.2,-2.6),h.quadraticCurveTo(-.6,-3.7,.4,-4.8),h.lineTo(0,-4.9),h.quadraticCurveTo(-1.4,-3.9,-.8,-2.6)},.4,.08));let o=h=>ke(h,8).map(([m,d])=>[m*Math.cos(hn/8)-d*Math.sin(hn/8),m*Math.sin(hn/8)+d*Math.cos(hn/8)]);e.add("blue",ge([[-25,o(1.02)],[-24.8,o(1.1)],[-3,o(1.34)],[3.2,o(1.4)],[3.6,o(1.2)]])),e.add("dark",ct([[-25.03,.68],[-25.01,.68]],28)),e.add("bright",ct([[-25.02,.86],[-25.005,.86]],28),{wear:0});for(let h of[-19,-1.6,.4])e.add("gold",ge([[h,o(1.33+(h>-10?.08:-.12))],[h+.35,o(1.33+(h>-10?.08:-.12))]]));e.add("gold",it([[23.4,.95],[22.2,.95],[22.4,1.5],[23,1.6]],.22,.05)),e.add("blue",gt(-.55,.55,1.1,1.75,1.8,2.3,.05)),e.add("blue",gt(-.45,.45,.3,.95,3.2,7.4,.15)),e.add("steel",xe(ct([[0,.3],[.12,.26]],14),0,1,6,-hn/2)),e.add("steel",it(h=>{h.moveTo(4.8,-.5),h.quadraticCurveTo(5.6,-1.2,4.6,-1.9),h.lineTo(-2.4,-2.3),h.quadraticCurveTo(-6,-2.3,-7.4,-1.3),h.quadraticCurveTo(-5.6,-.5,-3,-.3)},.36,.1,[],1.6,3)),e.add("steel",it(h=>{h.moveTo(1.9,.15),h.lineTo(-.5,.15),h.quadraticCurveTo(-.3,-.7,.7,-.7),h.quadraticCurveTo(1.7,-.7,1.9,.15)},1.1,.14,[],2.1)),e.add("steel",it(h=>{h.moveTo(4.5,-.9),h.lineTo(1.6,-.75),h.lineTo(1.6,-.95),h.lineTo(4.1,-1.35)},.3,.06,[],1.95));for(let[h,m]of[[-4.2,-1.2],[5.6,-1.3],[1.6,-1.5]])e.add("bright",Ee(h,m,.24,1.74,1.86),{wear:0});r.add("steel",it(h=>{h.moveTo(.35,0),h.lineTo(-1.9,0),h.lineTo(-1.9,.3),h.lineTo(-.7,.4),h.quadraticCurveTo(-.5,1.6,-.1,2.6),h.lineTo(.3,2.5),h.quadraticCurveTo(.1,1.2,.5,.3)},.9,.1));let a=r.done();a.position.set(2.1,.15,-2.1),n.add("steel",it(h=>{h.moveTo(.5,-.4),h.quadraticCurveTo(.9,.6,.1,1.5),h.quadraticCurveTo(-.5,2.4,.4,3),h.lineTo(1.7,3),h.lineTo(1.7,3.4),h.lineTo(.2,3.5),h.quadraticCurveTo(-1.5,2.8,-.9,1.3),h.quadraticCurveTo(-.5,.4,-.7,-.4),h.quadraticCurveTo(-.1,-.8,.5,-.4)},.5,.12,[],0,3),{crease:.8}),n.add("steel",it([[.1,4],[1.7,4],[1.7,4.35],[.1,4.35]],.6,.08)),n.add("steel",xe(ct([[0,.2],[1.35,.2],[1.4,.36],[2.1,.36]],14),0,3,-.7,-hn/2)),n.add("dark",it([[.4,3.42],[2.1,3.55],[2.5,3.7],[2.1,3.9],[.4,4]],.55,.08)),n.add("bright",Ee(0,0,.36,.25,.42),{wear:0});let l=n.done();l.position.set(2.05,-.9,2.3),i.add("wood",ct([[-23,.3],[-3,.26]],14,0,0),{crease:1}),i.add("gold",ct([[-24.6,.3],[-24.4,.42],[-23.2,.42],[-22.8,.3]],16));let c=i.done();return c.position.set(0,-2.45,0),t.add(e.done(),a,l,c),t.userData={slide:l,mag:c,friz:a,flint:!0,magDir:Ar(0,0,-1),travel:0,muzzle:-26,port:Ar(2.1,.6,-1.3),sight:1.72,brass:null},t}function ru(s){let t=new Yt(s),e=c=>2.95*Math.sqrt(Math.max(.02,1-(c/4.15)**2)),n=[],i=64,r=40;for(let c=0;c<=r;c++){let h=-3.95+c/r*7.7,m=Math.abs((h+4)/1.28%1-.5)*2;n.push([h,Array.from({length:i},(d,f)=>{let u=f/i*hn*2,p=Math.abs(f/i*8%1-.5)*2,g=Math.max(0,(Math.max(m,p)-.74)/.26),x=e(h)-(Math.abs(h)<3.5?g*.34:0);return[Math.cos(u)*x,Math.sin(u)*x]})])}t.add("olive",ge(n),{crease:.55}),t.add("steel",ct([[3.5,1.35],[3.9,1.35],[4,1.15],[5.4,1.15],[5.6,.95]],24)),t.add("steel",gt(-.62,.62,-.9,1.5,5.3,6.3,.12));let o=t.done();o.children.forEach(c=>c.geometry.rotateX(-hn/2));let a=new Yt(s);a.add("olive",it(c=>{c.moveTo(-1.5,6.3),c.lineTo(1.4,6.3),c.quadraticCurveTo(2.4,6.1,2.7,4.8),c.lineTo(3.55,1.2),c.quadraticCurveTo(3.75,-.6,3.3,-2.2),c.lineTo(3.05,-2.2),c.quadraticCurveTo(3.45,-.6,3.25,1.1),c.lineTo(2.4,4.6),c.quadraticCurveTo(2.1,5.8,1.3,5.95),c.lineTo(-1.5,5.95)},1.1,.08),{crease:.7}),a.add("steel",Ee(.5,5.5,.14,-1.6,1.4)),a.add("bright",new gi(1.25,.13,10,36).rotateY(hn/2-.5).translate(-2.3,4.6,.6),{crease:1.4,wear:0});let l=new Dt;return l.add(o,a.done()),l}var As=Math.PI,ss=(s,t,e)=>new P(s,t,e);function rp(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s);e.add("blue",ct([[-22,.72],[-21.8,.8],[-1.2,.95],[-.9,1.05]],30,0,.75)),e.add("dark",ct([[-22.04,.5],[-22.02,.5]],22,0,.75)),e.add("blue",ct([[-19.5,.5],[-19.3,.56],[-1,.56]],18,.35,-.62)),e.add("blue",it([[21.4,1.5],[18.6,1.5],[19.2,2.3],[20.6,2.5]],.28,.06)),e.add("steel",it(m=>{m.moveTo(1.4,2.15),m.lineTo(-7.2,2.3),m.lineTo(-8.4,1.3),m.lineTo(-8.2,-1.2),m.lineTo(-6.6,-2.6),m.lineTo(1.4,-2.2)},1.7,.22,[m=>{m.moveTo(.4,1.5),m.lineTo(-5.4,1.5),m.lineTo(-5.4,-1.75),m.lineTo(.4,-1.75)}],0,3)),e.add("steel",gt(-.22,.22,2.2,2.42,0,7.4,.04)),e.add("gold",it(m=>{m.moveTo(.6,-2),m.quadraticCurveTo(.8,-5,-2.4,-5.2),m.quadraticCurveTo(-5.4,-5.2,-5.8,-2.6),m.lineTo(-5.2,-2.6),m.quadraticCurveTo(-5,-4.7,-2.4,-4.7),m.quadraticCurveTo(.2,-4.6,.1,-2)},.8,.1,[],0,3),{crease:.8}),e.add("steel",it(m=>{m.moveTo(-2.4,-2.2),m.lineTo(-1.4,-2.2),m.quadraticCurveTo(-2.1,-3.2,-1.3,-4.2),m.lineTo(-1.7,-4.3),m.quadraticCurveTo(-3,-3.3,-2.4,-2.2)},.45,.08)),e.add("wood",it(m=>{m.moveTo(-6,-2.1),m.quadraticCurveTo(-6.6,-4.6,-8.2,-7),m.quadraticCurveTo(-9.4,-9,-9.6,-11.2),m.quadraticCurveTo(-12.2,-12.2,-14,-10.6),m.quadraticCurveTo(-13,-7,-11,-4.2),m.quadraticCurveTo(-9.4,-2,-9,.2),m.lineTo(-7.6,.6)},2.7,.85,[],0,6),{crease:1}),e.add("gold",it(m=>{m.moveTo(-8.6,.9),m.quadraticCurveTo(-9.6,-1.6,-11.4,-4),m.quadraticCurveTo(-13.4,-7,-14.4,-10.8),m.lineTo(-13.8,-10.8),m.quadraticCurveTo(-12.8,-7,-10.8,-4),m.quadraticCurveTo(-8.8,-1.4,-8,.8)},1.3,.14,[],0,3),{crease:.8}),e.both("gold",()=>Ee(9.6,-5.6,.55,1.3,1.48));let o=2.05,a=Array.from({length:72},(m,d)=>{let f=d/72*As*2,u=Math.max(0,Math.cos(f*6))**6*.42;return[Math.cos(f)*(o-u),Math.sin(f)*(o-u)]});n.add("blue",ge([[-.2,ke(o-.2,72)],[.1,a],[3.2,a],[3.4,ke(o,72)],[5.2,ke(o,72)],[5.3,ke(o-.15,72)]]),{crease:.4,wear:.5});for(let m=0;m<6;m++){let d=(m+.5)/6*As*2;n.add("dark",ct([[-.25,.5],[-.22,.5]],16,Math.cos(d)*1.32,Math.sin(d)*1.32)),n.add("brass",ct([[5.25,.56],[5.42,.56]],16,Math.cos(d)*1.32,Math.sin(d)*1.32))}let l=n.done();l.position.y=-.1,i.add("steel",it(m=>{m.moveTo(-.3,-.6),m.lineTo(.5,-.2),m.quadraticCurveTo(.2,1.4,.7,2.2),m.lineTo(.2,2.5),m.quadraticCurveTo(-1.4,2.6,-2.2,3.3),m.lineTo(-2.4,2.8),m.quadraticCurveTo(-1.4,1.8,-.8,1.4),m.quadraticCurveTo(-.7,.3,-.9,-.4)},.6,.12,[],0,3));let c=i.done();c.position.set(0,.9,8.1),r.add("dark",gt(-.01,.01,-.01,.01,0,.02,.001));let h=r.done();return t.add(e.done(),l,c,h),t.userData={slide:c,mag:h,cyl:l,revolver:!0,magDir:ss(0,0,0),travel:0,muzzle:-23,port:ss(1,0,2),sight:2.5,brass:null},t}function op(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s);e.add("alu",ge([[-34,ie(-1,1,-1.4,.2,.3)],[6,ie(-1.3,1.3,-1.8,.2,.3)]])),e.both("alu",()=>gt(.25,.75,.1,.55,-33,2,.08)),e.add("poly",it(p=>{p.moveTo(28,-1.2),p.lineTo(26,-4.4),p.lineTo(10,-4.8),p.lineTo(7,-3.4),p.lineTo(-2,-3.6),p.lineTo(-10,-3),p.lineTo(-10,-.4),p.lineTo(0,-.6)},3.4,.6,[p=>{p.moveTo(23,-2.2),p.lineTo(12,-2.4),p.lineTo(12.6,-3.6),p.lineTo(22,-3.5)}],0,4),{crease:.7}),e.add("poly",it(p=>{p.moveTo(-2,-3.2),p.quadraticCurveTo(-3,-6,-4.2,-8.4),p.lineTo(-4.8,-12),p.lineTo(-8.6,-11.4),p.quadraticCurveTo(-8,-8,-7,-5.6),p.lineTo(-7.6,-3)},2.8,.75,[],0,5),{crease:.8}),e.add("steel",it(p=>{p.moveTo(3,-3.6),p.lineTo(2.6,-6.4),p.lineTo(-1.6,-6.4),p.lineTo(-3,-5),p.lineTo(-3,-3.4)},1,.12,[p=>{p.moveTo(2.4,-3.7),p.lineTo(2.1,-5.9),p.lineTo(-1.4,-5.9),p.lineTo(-2.4,-4.8),p.lineTo(-2.4,-3.6)}])),e.add("steel",it(p=>{p.moveTo(0,-3.6),p.lineTo(.8,-3.7),p.quadraticCurveTo(.3,-4.7,1,-5.6),p.lineTo(.7,-5.7),p.quadraticCurveTo(-.4,-4.9,0,-3.6)},.5,.09)),n.add("alu",gt(-3.2,3.2,-1.6,.6,-36.5,-33.2,.4));let o=p=>{let g=[];for(let _=0;_<=10;_++){let b=_/10;g.push([3+b*21,-35+b*b*13])}let x=[];for(let _=0;_<10;_++){let[b,M]=g[_],[T,S]=g[_+1];x.push(xe(gt(-Math.hypot(T-b,S-M)/2-.1,Math.hypot(T-b,S-M)/2+.1,p,p+.55-_*.012,-.95+_*.03,.95-_*.03,.12),(b+T)/2,0,(M+S)/2,0,-Math.atan2(S-M,T-b)))}return x};for(let p of[-1.35,-.2])for(let g=0;g<10;g++)n.both("poly",()=>o(p)[g]);n.both("steel",()=>xe(ct([[-.8,2.3],[-.7,2.6],[-.35,2.6],[-.2,2.1],[.2,2.1],[.35,2.6],[.7,2.6],[.8,2.3]],34),24,-.4,-21.8,As/2)),n.both("dark",()=>xe(ct([[-.9,.7],[.9,.7]],16),24,-.4,-21.8,As/2));let a=new Dt,l=new we({color:1315086,roughness:.7}),c=p=>{let g=new ut(new Ke(.11,.11,1,6),l);g.userData.x=p,g.frustumCulled=!1,a.add(g)};c(-1),c(1),i.add("dark",ct([[-32,.28],[-3,.28]],10,0,.62),{crease:1}),i.add("bright",ct([[-36,.02],[-33.4,.42],[-32,.3]],8,0,.62));for(let p=0;p<3;p++)i.add("red",xe(gt(-.04,.04,.25,1.35,-7,-3.6,.02),0,0,0,0,0,p*As*2/3).translate(0,.62,0));let h=i.done();q_(e,-16,4,2.7),e.add("alu",gt(-.6,.6,.1,2.3,-15,-13,.1)),e.add("alu",gt(-.6,.6,.1,2.3,1,3,.1)),r.add("alu",ct([[-12,2],[-11.8,2.2],[-6,2.2],[-5.8,1.7],[-2.5,1.7],[-2.3,1.9],[0,1.9],[.2,1.75]],36,0,5.6,!1)),r.add("alu",gt(-1.3,1.3,2.9,4.2,-8.5,-3.5,.2)),r.add("dark",ct([[-11.4,1.9],[-11.38,1.9]],30,0,5.6));let m=new ut(new pi(1.6,30),s.lens);m.position.set(0,5.6,-.3);let d=new Yt(s);d.add("poly",it(p=>{p.moveTo(-9,-.6),p.lineTo(-29,-.4),p.lineTo(-30,-1.2),p.lineTo(-30,-11),p.lineTo(-28,-11.4),p.quadraticCurveTo(-20,-5.4,-9,-4.2)},3.2,.7,[],0,4),{crease:.7});let f=d.done(),u=new Dt;return t.add(e.done(),n.done(),r.done(),m,h,a,f,u),t.userData={slide:u,mag:h,stock:f,str:a,bow:!0,magDir:ss(0,.3,1),travel:0,muzzle:-36,port:ss(0,0,0),sight:5.6,brass:null},t}function q_(s,t,e,n){s.add("alu",ge([[t,ie(-.8,.8,n-.5,n,.03)],[e,ie(-.8,.8,n-.5,n,.03)]]));for(let i=t+.1;i<e-.6;i+=1)s.add("alu",yi(i,i+.52,ie(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function ou(s){let t=new Yt(s);t.add("olive",ct([[-20,.3],[-18.5,1.6],[-14,3.4],[-8,3.7],[-3,3.4],[2,1.9],[3,1.8]],28)),t.add("steel",ct([[3,1.8],[16,1.8],[16.4,1.5]],24)),t.add("gold",ct([[-3.1,3.46],[-2.5,3.4]],28));for(let e=0;e<4;e++)t.add("steel",xe(it([[-9,1.6],[-16,1.6],[-17.5,4.6],[-15,4.8]],.2,.04),0,0,0,0,0,e*As/2+As/4));return t.add("dark",ct([[16.42,1.2],[16.44,1.2]],18)),t.done()}function ap(s){let t=new Dt,e=new Yt(s),n=new Yt(s);e.add("olive",ct([[-42,3.3],[-41.6,3.7],[-39,3.7],[-38.6,3.2],[-10,3.2],[22,3.2],[22.4,3.7],[27,4.6],[30,5.4],[30.3,5.2]],44,0,0,!1),{crease:.5}),e.add("dark",ct([[-41,3.05],[-40.9,3.05]],34)),e.add("steel",ct([[-34,3.3],[-33.8,3.45],[-32.6,3.45],[-32.4,3.3]],40)),e.add("wood",ct([[-18,3.3],[-17.6,3.9],[0,3.9],[.4,3.3]],40),{crease:.9}),e.add("gold",ct([[2.2,3.28],[2.9,3.28]],40));for(let[l,c]of[[-14,0],[2,1]])e.add("alu",gt(-1.1,1.1,-4.4,-2.9,l-1.5,l+3.2,.2)),e.add("poly",xe(it(h=>{h.moveTo(1.6,0),h.quadraticCurveTo(.6,-3.4,-.3,-6.4),h.lineTo(-.7,-8.6),h.lineTo(-3.9,-8.2),h.quadraticCurveTo(-3.4,-4.4,-2.4,0)},2.7,.7,[],0,5),0,-4.2,l),{crease:.8}),c&&(e.add("steel",xe(it(h=>{h.moveTo(6,0),h.lineTo(5.4,-3),h.lineTo(1.6,-3),h.lineTo(1.4,0)},.8,.1,[h=>{h.moveTo(5.4,-.2),h.lineTo(5,-2.5),h.lineTo(2,-2.5),h.lineTo(1.9,-.2)}]),0,-4.3,l)),e.add("steel",xe(it([[3.8,0],[3.2,0],[3.4,-1.8],[3.8,-1.9]],.5,.08),0,-4.3,l)));n.add("alu",gt(-4.9,-3,-.4,.8,-9,-4,.15)),n.add("alu",ct([[-11,1.35],[-10.8,1.55],[-7.6,1.55],[-7.4,1.2],[0,1.2],[.2,1.45],[2.4,1.45],[2.6,1.3]],32,-4.6,2.2,!1)),n.add("dark",ct([[-10.6,1.3],[-10.58,1.3]],26,-4.6,2.2)),n.add("alu",gt(-5.2,-3.9,.6,1.4,-8,-3,.15));let i=new ut(new pi(1.2,26),s.lens);i.position.set(-4.6,2.2,2.2);let r=new Dt,o=ou(s);o.position.z=-36,r.add(o);let a=new Dt;return t.add(e.done(),n.done(),i,a,r),t.userData={slide:a,mag:r,rocket:!0,magDir:ss(0,0,-1),travel:0,muzzle:-44,port:ss(0,0,0),sight:2.2,brass:null},t}function lp(s){let t=new Dt,e=new Yt(s);e.add("bright",it(r=>{r.moveTo(0,1.55),r.lineTo(9.5,1.6),r.quadraticCurveTo(14.6,1.1,18.4,-.5),r.quadraticCurveTo(14,-1.6,9,-1.7),r.lineTo(0,-1.6)},.44,.2,[],0,2),{wear:.5}),e.add("steel",it([[.4,1.62],[9.6,1.62],[13.4,1.05],[12.4,.7],[.4,.75]],.5,.06)),e.both("dark",()=>it([[1,.4],[10,.4],[10.6,.1],[1,-.05]],.06,.02,[],.23));for(let r=0;r<9;r++)e.add("steel",it([[.8+r*.75,1.5],[1.3+r*.75,2],[1.45+r*.75,1.5]],.36,.04));e.add("steel",yi(0,.75,ie(-.6,.6,-2.8,2.5,.35),.12)),e.add("grip",ge([[.7,ke(1.25,26,0,0,1.3)],[3,ke(1.42,26,0,0,1.3)],[6,ke(1.25,26,0,0,1.28)],[9,ke(1.4,26,0,0,1.3)],[11.6,ke(1.3,26,0,0,1.3)]]),{crease:.9}),e.add("steel",ct([[11.6,1.5],[12.6,1.6],[13.2,1.1]],24));let n=new Dt,i=new Dt;return t.add(e.done(),n,i),t.userData={slide:n,mag:i,knife:!0,magDir:ss(0,0,0),travel:0,muzzle:-18,port:ss(0,0,0),sight:0,brass:null},t}function cp(s){let t=new Yt(s);t.add("alu",ct([[-31,2],[-30.7,2.25],[-14.5,2.25],[-14,2.5],[-9.6,2.5],[-9.2,2.2]],36,0,-4.6,!1)),t.add("dark",ct([[-30,1.85],[-29.9,1.85]],28,0,-4.6)),t.add("gold",ct([[-29.6,.2],[-28,1.4],[-26,1.8]],24,0,-4.6));for(let e=0;e<5;e++)t.add("poly",ct([[-28+e*2.4,2.25],[-27.8+e*2.4,2.55],[-26.4+e*2.4,2.55],[-26.2+e*2.4,2.25]],34,0,-4.6));return t.add("alu",gt(-1.2,1.2,-3,-1.9,-29,-10,.2)),t.add("steel",it(e=>{e.moveTo(11.5,-6.4),e.lineTo(11,-9),e.lineTo(7.6,-8.8),e.lineTo(7.4,-6)},.8,.1,[e=>{e.moveTo(10.9,-6.6),e.lineTo(10.5,-8.5),e.lineTo(8.1,-8.4),e.lineTo(8,-6.3)}])),t.done()}function au(s){let t=new Yt(s);return t.add("gold",ct([[-4.4,.3],[-3.4,1.5],[-1.2,1.95],[-.8,2]],26)),t.add("steel",ct([[-.8,2],[3.4,2],[3.6,1.7]],26)),t.done()}var Me=Math.random,$e=(s,t)=>s+Me()*(t-s),Tn=(...s)=>new P(...s),zo=(s,t,e)=>Math.max(t,Math.min(e,s)),lc={transparent:!0,depthWrite:!1,blending:fl,blendSrc:To,blendDst:xr,blendSrcAlpha:To,blendDstAlpha:xr},fp=(s,t)=>{let e=document.createElement("canvas");return e.width=e.height=s,t(e.getContext("2d"),s),e};function X_(s,t){let e=new _s(1,1),n=e.attributes.position,i=new Float32Array(n.count*2);for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),c=.72+.42*Math.abs(Math.sin(o*5.1+s)*Math.cos(a*4.3-s*2)+.5*Math.sin(l*6.7+s*3));o*=c,a*=c*.86,l*=t?.2:c*.7,n.setXYZ(r,o,a,l),i[r*2]=o*.6+.5,i[r*2+1]=a*.6+l*.3+.5}return e.setAttribute("uv",new ee(i,2)),e.computeVertexNormals(),e}function hp(s,t){let e=o=>{let a=new An(fp(128,o));return a.wrapS=a.wrapT=Qn,a},n=[];for(let o=0;o<1500;o++)n.push([Me()*128,Me()*128,.5+Me()*2.4,Me()]);let i=e(o=>{o.fillStyle=`rgb(${s})`,o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,250,.16)":`rgba(${t},.24)`,o.fillRect(a,l,c,c)});i.colorSpace=Ne;let r=e(o=>{o.fillStyle="#808080",o.fillRect(0,0,128,128);for(let[a,l,c,h]of n)o.fillStyle=h>.5?"rgba(255,255,255,.35)":"rgba(0,0,0,.4)",o.beginPath(),o.arc(a,l,c,0,7),o.fill()});return new we({map:i,bumpMap:r,bumpScale:2.5,roughnessMap:r,roughness:1,metalness:0})}function Y_(s){let t=s*7919+13,e=()=>(t=t*16807%2147483647)/2147483647;return new An(fp(128,n=>{n.fillStyle="#fff",n.beginPath();let i=30,r=e()*7;for(let o=0;o<=i*4;o++){let a=o/i/4*Math.PI*2,l=22+6*Math.sin(a*3+r)+5*Math.sin(a*7+r*2)+9*Math.pow(Math.abs(Math.sin(a*5.5+r*3)),9);n.lineTo(64+Math.cos(a)*l,64+Math.sin(a)*l)}n.fill();for(let o=0;o<34;o++){let a=e()*7,l=26+e()*34,c=(1-l/66)*7*e()+.8;n.save(),n.translate(64+Math.cos(a)*l,64+Math.sin(a)*l),n.rotate(a),n.scale(1+e()*1.6,1),n.beginPath(),n.arc(0,0,c,0,7),n.fill(),n.restore()}}))}var Z_="varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",J_=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uC, uSmoke, uAmb; uniform float uR, uT, uHeat, uDens, uSeed; varying vec3 vP;
float fbm(vec3 p){ return texture(uN, p).r * 0.55 + texture(uN, p * 2.13 + 0.31).r * 0.28 + texture(uN, p * 4.6 + 0.7).r * 0.17; }
vec3 fire(float h){ return vec3(5.2, 1.9, 0.42) * h * h + vec3(3.0, 2.6, 1.7) * pow(h, 6.0) * 2.4; }
void main(){ vec3 rd = normalize(vP - cameraPosition), oc = cameraPosition - uC; float b = dot(oc, rd), h = b * b - dot(oc, oc) + uR * uR; if (h < 0.0) discard; h = sqrt(h); float a = max(0.0, -b - h), z = -b + h; if (z <= 0.0) discard;
  float st = (z - a) / 18.0, s = a + st * (0.2 + 0.6 * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + uT) * 43758.5453)); vec3 c = vec3(0.0); float al = 0.0;
  for (int i = 0; i < 18; i++) { vec3 p = cameraPosition + rd * s, q = (p - uC) / uR; s += st; if (p.z < 0.0) continue; float r = length(q), n = fbm(q * 0.42 + uSeed + vec3(0.0, 0.0, -uT * 0.09)), big = texture(uN, q * 0.19 + uSeed * 1.7 - vec3(0.0, 0.0, uT * 0.03)).r, d = smoothstep(0.78, 0.42, r + (0.5 - big) * 1.15 + (0.52 - n) * 1.1) * smoothstep(1.0, 0.8, r) * uDens; if (d < 0.004) continue;
    float heat = clamp(uHeat * (1.5 - r * 1.15 + (n - 0.5) * 3.2), 0.0, 1.0), up = texture(uN, q * 0.42 + uSeed + vec3(0.0, 0.0, 0.07 - uT * 0.09)).r; vec3 sm = uSmoke * (0.5 + 0.75 * smoothstep(0.75, 0.3, up)) * uAmb; float k = 1.0 - exp(-d * st * 5.5 * (0.62 + 2.6 * heat)); c += (1.0 - al) * k * (sm + fire(heat)); al += (1.0 - al) * k; if (al > 0.98) break; }
  gl_FragColor = vec4(c, al); }`,K_=`attribute vec4 aK, aV; uniform vec3 uC; uniform float uT, uCeil, uZ; varying vec2 vU; varying float vA, vS; varying vec4 vK;
vec3 at(float t){ if (aK.x < 0.5) { vec3 p = uC + aV.xyz * uZ * (1.0 - exp(-2.2 * t)) / 2.2; p.z -= 4.9 * t * t; return vec3(p.xy, max(p.z, 0.015)); }
  if (aK.x < 1.5) { float vt = 2.2 + aV.w * 3.2, z = uCeil - vt * (t - vt / 9.8 * (1.0 - exp(-9.8 * t / vt))); vec2 w = vec2(sin(t * 5.0 + aV.w * 40.0), cos(t * 4.3 + aV.w * 31.0)) * 0.05 * (1.0 - aV.w); return vec3(uC.xy + aV.xy + aV.xy * aV.z * min(t, 1.0) + (z > 0.012 ? w : vec2(0.0)), max(z, 0.012)); }
  if (aK.x < 2.5) return vec3(uC.xy + aV.xy * (1.0 + 0.16 * t), uCeil - 0.12 - (0.24 + aV.w * 0.5) * t); vec3 q = uC + aV.xyz * (1.0 - exp(-1.6 * t)); q.xy += 0.12 * vec2(sin(t * 3.0 + aV.w * 20.0), cos(t * 2.6 + aV.w * 17.0)); q.z += 0.5 * t - 0.22 * t * t; return vec3(q.xy, max(q.z, 0.02)); }
void main(){ float t = uT - aK.w, u = t / aK.z; vK = aK; vU = position.xy * 2.0; vS = aV.w; if (t < 0.0 || u > 1.0) { gl_Position = vec4(0.0, 0.0, 9.0, 1.0); return; } vec4 m = viewMatrix * vec4(at(t), 1.0); float s = aK.y;
  if (aK.x < 0.5) { vec4 o = viewMatrix * vec4(at(max(0.0, t - 0.028)), 1.0); vec2 d = m.xy - o.xy; float l = length(d); d = l > 1e-4 ? d / l : vec2(1.0, 0.0); m.xy += d * position.x * (l + s) + vec2(-d.y, d.x) * position.y * s; vA = pow(1.0 - u, 0.7); }
  else if (aK.x < 1.5) { float a = aV.w * 50.0 + t * (6.0 + aV.w * 9.0) * step(0.02, at(t).z); vec2 q = position.xy * vec2(1.0, 0.45 + 0.55 * abs(sin(a * 0.7))); m.xy += mat2(cos(a), sin(a), -sin(a), cos(a)) * q * s; vA = 1.0 - smoothstep(0.86, 1.0, u); }
  else if (aK.x < 2.5) { m.xy += position.xy * s * (0.5 + 1.3 * sqrt(u)); vA = smoothstep(0.0, 0.1, u) * pow(1.0 - u, 1.4); } else { m.xy += position.xy * s; vA = (1.0 - u) * (0.6 + 0.4 * sin(t * 30.0 + aV.w * 60.0)); }
  gl_Position = projectionMatrix * m; }`,$_=`precision highp sampler3D; uniform sampler3D uN; uniform vec3 uAmb; uniform float uFlash, uDust, uLdr; varying vec2 vU; varying float vA, vS; varying vec4 vK; void main(){ float r = length(vU);
  if (vK.x < 0.5) { float k = exp(-3.5 * vU.y * vU.y) * smoothstep(1.0, 0.6, abs(vU.x)) * vA; gl_FragColor = vec4(mix(vec3(4.5, 1.1, 0.16), vec3(7.0, 5.4, 2.8), vA) * k, 0.0); }
  else if (vK.x < 1.5) { if (abs(vU.x) + abs(vU.y) * 0.8 > 0.95 + 0.25 * sin(vS * 90.0 + vU.x * 5.0)) discard; vec3 c = mix(vec3(0.62, 0.59, 0.54), vec3(0.95, 0.94, 0.9), fract(vS * 13.0)) * (uAmb * (0.75 + 0.25 * vU.y) + vec3(1.6, 0.9, 0.4) * uFlash); gl_FragColor = vec4(c * vA, vA); }
  else if (vK.x < 2.5) { float n = texture(uN, vec3(vU * 0.3 + vS * 7.0, vS)).r, a = smoothstep(1.0, 0.1, r + (0.5 - n) * 1.3) * vA * uDust; gl_FragColor = vec4((vec3(0.86, 0.84, 0.79) * uAmb + vec3(1.2, 0.6, 0.25) * uFlash) * a, a); }
  else { float k = exp(-4.0 * r * r) * vA; gl_FragColor = vec4(vec3(3.4, 0.9, 0.14) * k, 0.0); } if (uLdr > 0.5) gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb * 1.25); }`,Er=4,up=Er*Er,dp=3.9,Q_=1.9,j_="uniform vec3 uC; uniform float uR, uFlip; varying vec2 vU; void main(){ vU = vec2(position.x * uFlip, position.y); vec4 m = viewMatrix * vec4(uC, 1.0); m.z = min(m.z, -uR * 0.85); m.xy += position.xy * uR * 1.02; gl_Position = projectionMatrix * m; }",tv=`uniform sampler2D uAt; uniform float uT, uLdr; uniform vec3 uAmb; varying vec2 vU;
vec4 cell(float i){ vec2 c = vec2(mod(i, 4.0), floor(i / 4.0)); return texture2D(uAt, (c + 0.5 + clamp(vU, -0.985, 0.985) * 0.5) / 4.0); }
void main(){ float f = pow(clamp(uT / 3.9, 0.0, 1.0), 1.0 / 1.9) * 15.0, i = floor(f); vec4 c = mix(cell(i), cell(min(i + 1.0, 15.0)), f - i); if (c.a < 0.004) discard; float hot = smoothstep(0.75, 1.5, max(c.r, c.g) / max(c.a, 0.02)); c.rgb *= mix(uAmb, vec3(1.0), hot); c *= 1.0 - smoothstep(3.3, 3.9, uT); if (uLdr > 0.5) c.rgb = 1.0 - exp(-c.rgb * 1.25); gl_FragColor = c; }`,ev="varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",cc=class{constructor(t,e){this.div0=(navigator.deviceMemory||4)<=4||(navigator.hardwareConcurrency||8)<=6?3:2,this.r=t,this.w3=e;let n=32,i=new Uint8Array(n*n*n);{let h=new Float32Array(n*n*n).map(Me),m=(d,f,u)=>h[(u+n)%n*n*n+(f+n)%n*n+(d+n)%n];for(let d=0,f=0;d<n;d++)for(let u=0;u<n;u++)for(let p=0;p<n;p++,f++)i[f]=zo(((m(p,u,d)*2+m(p+1,u,d)+m(p,u+1,d)+m(p,u,d+1)+m(p-1,u,d))/6-.5)*2.1+.5,0,1)*255}let r=this.n3=new tr(i,n,n,n);r.format=vr,r.minFilter=r.magFilter=je,r.wrapS=r.wrapT=r.wrapR=Qn,r.unpackAlignment=1,r.needsUpdate=!0,this.amb={value:Tn(.8,.8,.8)},this.ldr={value:1},this.at={value:null},this.scene=new kn,this.pool=[],this.seen=new WeakSet,this.live=0;let o=this.half=t.extensions.has("EXT_color_buffer_float")||t.extensions.has("EXT_color_buffer_half_float"),a=()=>new ln(4,4,{type:o?bn:on,depthBuffer:!1});this.a=new ln(4,4,{type:o?bn:on}),this.b=a(),this.c=a(),this.qs=new kn,this.qc=new vs,this.quad=new ut(new mn(2,2)),this.quad.frustumCulled=!1,this.qs.add(this.quad);let l=(h,m={})=>new Sn({uniforms:{t:{value:null},g:{value:null},p:{value:new rt}},vertexShader:ev,fragmentShader:"uniform sampler2D t, g; uniform vec2 p; varying vec2 vU; "+h,depthTest:!1,depthWrite:!1,toneMapped:!1,...m});this.mb=l("void main(){ vec3 c = vec3(0.0); for (int i = -5; i <= 5; i++) { float w = exp(-float(i * i) / 9.0); c += max(texture2D(t, vU + p * float(i)).rgb - p.x * 0.0, 0.0) * w; } gl_FragColor = vec4(c / 5.2, 1.0); }"),this.mt=l("void main(){ vec3 c = texture2D(t, vU).rgb; gl_FragColor = vec4(max(c - 0.95, 0.0), 1.0); }"),this.mo=l("void main(){ vec3 b = texture2D(g, vU).rgb; gl_FragColor = vec4(1.0 - exp(-b * 1.1), 0.0); }",lc),this.light=new Fi(16753226,0,14,1.3),e.add(this.light),this.spot=new yo(16773586,0,16,.5,.55,.9),e.add(this.spot,this.spot.target),this.mats=[hp("112,108,100","40,36,32"),hp("226,223,214","150,142,128")],this.sets=[0,1].map(h=>[0,1].map(d=>{let f=new In(X_(d*3.7+h,h),this.mats[h],64);return f.frustumCulled=!1,f.count=0,e.add(f),f})),this.junk=[],this.drops=new In(new ze(1,8,6),new we({roughness:.12,metalness:0,envMapIntensity:.8}),170),this.drops.frustumCulled=!1,this.drops.count=0,this.drops.setColorAt(0,new Xt),e.add(this.drops);let c=[1,2,3,4].map(Y_);this.pools=Array.from({length:40},(h,m)=>{let d=c[m%4],f=new ut(new mn(1,1),new we({alphaMap:d,bumpMap:d,bumpScale:3,transparent:!0,depthWrite:!1,roughness:.2,metalness:0,envMapIntensity:.35}));return f.visible=!1,f.renderOrder=-1,e.add(f),f})}boom(t,e,n){let i=this.pool.find(p=>!p.o),r=i?i.u:{uC:{value:Tn()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:Me()*9},uSmoke:{value:Tn(.3,.28,.26)},uAmb:this.amb,uN:{value:this.n3},uCeil:{value:0},uZ:{value:1},uFlash:{value:0},uDust:{value:.2},uLdr:this.ldr,uAt:this.at,uFlip:{value:1}};r.uFlip.value=Me()<.5?-1:1,r.uC.value.set(...t.at),r.uSeed.value=Me()*9,r.uCeil.value=n||0,r.uZ.value=t.z;let o={b:t,u:r,Z:t.z,ceil:n};if(!i){let p=new ut(new mn(2,2),new Sn({vertexShader:j_,fragmentShader:tv,uniforms:r,toneMapped:!1,...lc}));p.frustumCulled=!1;let g=new So,x=new mn(1,1);g.index=x.index,g.setAttribute("position",x.attributes.position);let _=1900,b=new Float32Array(_*4),M=new Float32Array(_*4);g.setAttribute("aK",new Pi(b,4)),g.setAttribute("aV",new Pi(M,4));let T=new ut(g,new Sn({vertexShader:K_,fragmentShader:$_,side:Ue,uniforms:r,...lc}));T.frustumCulled=!1,T.renderOrder=1,this.scene.add(p,T),i={fog:p,pts:T,K:b,W:M,M:_,u:r},this.pool.push(i)}i.o=o;let{K:a,W:l,M:c}=i,h=Math.sqrt(t.z),m=(p,g,x,_,b,M,T,S,v)=>{a.set([g,x,_,b],p*4),l.set([M,T,S,v],p*4)},d=0,f=()=>{let p=Me()*6.283,g=Me(),x=Math.sqrt(1-g*g);return[Math.cos(p)*x,Math.sin(p)*x,g]};for(;d<460;d++){let p=f(),g=5+Me()*16;m(d,0,$e(.006,.016),$e(.25,1.1),Me()*.02,p[0]*g,p[1]*g,p[2]*g,Me())}for(;d<580;d++){let p=f(),g=$e(.4,2)*h;m(d,3,$e(.014,.034),$e(.8,2.4),Me()*.1,p[0]*g,p[1]*g,p[2]*g,Me())}for(;d<c;d++){if(!n){m(d,9,0,.001,-9,0,0,0,0);continue}let p=3.3*h*Math.sqrt(Me()),g=Me()*6.283,x=Math.cos(g)*p,_=Math.sin(g)*p;if(d<1820){let b=Me()<.6?Me()*.35:.3+Me()*Me()*3.4;m(d,1,.006+.034*Me()**2.4,$e(4,7.5),.02+p/30+b,x,_,$e(-.03,.12),Me())}else m(d,2,$e(.6,1.5),$e(2,4.6),.05+p/20+Me()*.8,x,_,0,Me())}let u=this.q();i.pts.geometry.instanceCount=1/0,u<.7&&(i.pts.geometry.instanceCount=Math.round(460+(c-460)*u*.6)),i.pts.geometry.attributes.aK.needsUpdate=i.pts.geometry.attributes.aV.needsUpdate=!0;for(let p=0;p<34*u;p++){let g=f(),x=$e(2,8.5)*h;this.toss({k:0,g:p%2,s:.012+.036*Me()**2,p:[t.at[0],t.at[1],Math.max(.05,t.at[2])],v:[g[0]*x,g[1]*x,1+g[2]*x*.8],at:e})}if(n)for(let p=0;p<54*u;p++){let g=2.6*h*Math.sqrt(Me()),x=Me()*6.283;this.toss({k:1,g:p%2,s:.022+.085*Me()**2.2,p:[t.at[0]+Math.cos(x)*g,t.at[1]+Math.sin(x)*g,n-.02],v:[$e(-.5,.5),$e(-.5,.5),$e(-1.4,0)],at:e+60+g*40+(Me()<.6?Me()*300:Me()*1900)})}}toss(t){t.q=new De().random(),t.w=Tn($e(-1,1),$e(-1,1),$e(-1,1)).normalize(),t.o=$e(4,17),t.life=$e(5.5,7.5),this.junk.push(t),this.junk.length>40+100*this.q()&&this.junk.shift()}q(){let t=window.ARSENAL;return t&&t.q?t.q:1}step(t,e,n,i,r){this.amb.value.setScalar(r);for(let f of n.booms||[])this.seen.has(f)||(this.seen.add(f),this.cheap||this.boom(f,t,n.ceil));let o=0,a=null;this.live=0;for(let f of this.pool){let u=f.o;if(!u){f.fog.visible=f.pts.visible=!1;continue}let p=(t-u.b.t)/1e3/(u.Z>1.5?1.25:1),g=u.u;if(p>7.5){f.o=null,f.fog.visible=f.pts.visible=!1;continue}this.live++,g.uT.value=p,this.puff(g,p,u.b.at,u.Z,u.ceil),g.uFlash.value=2.2*Math.exp(-p*6),f.fog.visible=p<3.9,f.pts.visible=!0;let x=90*u.Z*Math.exp(-p*6.5)*(.85+.15*Math.sin(t/17));x>o&&(o=x,a=g.uC.value)}this.light.intensity=o,a&&this.light.position.set(a.x,a.y,a.z+.25);let l=[[0,0],[0,0]],c=this.M4=this.M4||new Bt,h=Tn(),m=Tn(),d=new De;this.junk=this.junk.filter(f=>t-f.at<f.life*1e3);for(let f of this.junk){if(t<f.at)continue;let u=(t-f.at)/1e3;if(!f.rest){f.v[2]-=9.8*e;for(let _=0;_<3;_++)f.p[_]+=f.v[_]*e;let x=f.s*(f.k?.25:.6);if(f.p[2]<x)if(f.p[2]=x,f.v[2]<-.9)f.v[2]*=-(f.k?.18:.36),f.v[0]=f.v[0]*.6+$e(-.5,.5),f.v[1]=f.v[1]*.6+$e(-.5,.5),f.o*=.7;else{f.v[2]=0;let _=Math.exp(-e*7);f.v[0]*=_,f.v[1]*=_,f.o*=_,f.o<.25&&(f.rest=!0)}f.q.premultiply(d.setFromAxisAngle(f.w,f.o*e))}let p=this.sets[f.k][f.g],g=l[f.k][f.g];g>=64||(l[f.k][f.g]++,h.setScalar(f.s*zo((f.life-u)*2,0,1)),p.setMatrixAt(g,c.compose(m.set(...f.p),f.q,h)))}for(let f of[0,1])for(let u of[0,1]){let p=this.sets[f][u];p.count=l[f][u],p.instanceMatrix.needsUpdate=!0}return this.junk.length&&this.live++,this.blood(i),this.live>0}blood(t){let e=this.drops,n=this.M4,i=new De,r=Tn(0,0,1),o=Tn(),a=Tn(),l=Tn(),c=this.col=this.col||{blood:new Xt(.15,.002,.003),goo:new Xt(.1,.003,.012),ich:new Xt(.12,.26,.012)},h=0;for(let d of t&&t.on?t.fx():[]){if(!c[d.k]||h>=170)continue;let f=t.T-d.t;if(f<0)continue;o.set(d.v[0],d.v[1],d.v[2]-9.8*f);let u=o.length();a.set(d.p[0]+d.v[0]*f,d.p[1]+d.v[1]*f,d.p[2]+d.v[2]*f-4.9*f*f),i.setFromUnitVectors(r,o.normalize());let p=d.s*(.55+.1*Math.sin(f*40+d.s*900));l.set(p,p,p*(1+Math.min(3.2,u*.5))),e.setMatrixAt(h,n.compose(a,i,l)),e.setColorAt(h++,c[d.k])}e.count=h,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);let m=t&&t.on?t.pools:[];this.pools.forEach((d,f)=>{let u=f<(this.most||40)?m[f+Math.max(0,m.length-(this.most||40))]:null;if(!u){d.visible=!1;return}let p=t.T-u.t;d.visible=!0,d.position.set(u.x,u.y,.007+f*25e-5),d.rotation.z=u.a,d.scale.set(u.r*u.w*Math.min(1,.45+p*4),u.r*Math.min(1,.45+p*4),1),d.material.color.copy(c[u.k]),d.material.roughness=.2+Math.min(.5,p*.035),d.material.opacity=zo((u.l-p)/3,0,1)*.95})}puff(t,e,n,i,r){t.uR.value=i*(.45+1.4*(1-Math.exp(-e*8))+.2*Math.min(e,4)),t.uC.value.set(n[0],n[1],Math.max(.15,n[2])+i*(.35+.3*(1-Math.exp(-e*1.4)))),t.uHeat.value=1.25*Math.exp(-e*3.4),t.uDens.value=Math.min(1,e*30)*Math.pow(zo(1-e/dp,0,1),1.7);let o=zo(e/1.2,0,1),a=r?1:.35;t.uSmoke.value.set(.17+.5*o*a,.155+.49*o*a,.145+.46*o*a)}sheet(t){let e=this.r,n=new ln(t*Er,t*Er,{type:this.half?bn:on,depthBuffer:!1}),i={uC:{value:Tn()},uT:{value:0},uR:{value:1},uHeat:{value:1},uDens:{value:1},uSeed:{value:3.7},uSmoke:{value:Tn()},uAmb:{value:Tn(1,1,1)},uN:{value:this.n3}},r=new ut(new cn(2,2,2),new Sn({vertexShader:Z_,fragmentShader:J_,side:tn,uniforms:i,depthTest:!1,...lc})),o=new kn,a=new Ye(10,1,.1,100),l=e.toneMapping,c=e.autoClear;r.frustumCulled=!1,o.add(r),e.toneMapping=Nn,e.setRenderTarget(n),e.autoClear=!1,e.clear();for(let h=0;h<up;h++){let m=dp*Math.pow(h/(up-1),Q_);this.puff(i,Math.max(.012,m),[0,0,.1],1,1),i.uDens.value=Math.max(i.uDens.value,.02),i.uT.value=m;let d=i.uR.value,f=d*9;r.scale.setScalar(d*1.01),r.position.copy(i.uC.value),a.fov=2*Math.atan(1.02*d/f)*180/Math.PI,a.updateProjectionMatrix(),a.up.set(0,0,1),a.position.copy(i.uC.value).add(Tn(0,-f,0)),a.lookAt(i.uC.value),n.viewport.set(h%Er*t,Math.floor(h/Er)*t,t,t),n.scissor.copy(n.viewport),n.scissorTest=!0,e.setRenderTarget(n),e.render(o,a)}n.scissorTest=!1,e.setRenderTarget(null),e.toneMapping=l,e.autoClear=c,r.geometry.dispose(),r.material.dispose(),this.at.value=n.texture,this.atlas=n}warm(t){this.at.value||this.sheet((navigator.deviceMemory||4)<=3?128:192);let e=this.r,n=performance.now(),i=[],r={at:[0,3,.1],t:n-200,z:1},o={at:[.4,3,.1],t:n-200,z:1};this.boom(r,n,2.6),this.boom(o,n,2.6);for(let c of this.pool)c.fog.visible=c.pts.visible=!0,c.u.uT.value=.2,c.u.uC.value.set(0,3,.5);let a=new Bt().makeTranslation(0,3,1).scale(Tn(.01,.01,.01));this.drops.count=1,this.drops.setMatrixAt(0,a),this.drops.setColorAt(0,new Xt(.1,0,0));for(let c of this.sets)for(let h of c)h.count=1,h.setMatrixAt(0,a),h.instanceMatrix.needsUpdate=!0;for(let c of this.pools)c.visible=!0,c.position.set(0,3,.01);let l=[];this.w3.traverse(c=>{c.isInstancedMesh&&!c.count&&(c.count=1,l.push(c)),c.frustumCulled&&(c.frustumCulled=!1,i.push(c))}),e.render(this.w3,t),this.render(t,64,64),this.ldr.value=1,e.setRenderTarget(null),e.clear();for(let c of i)c.frustumCulled=!0;for(let c of l)c.count=0;this.drops.count=0;for(let c of this.sets)for(let h of c)h.count=0;for(let c of this.pools)c.visible=!1;for(let c of this.pool)c.o=null,c.fog.visible=c.pts.visible=!1;this.junk.length=0}usable(){if(this.ok===void 0){let t=this.r,e=t.getContext();t.setRenderTarget(this.b),this.ok=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,t.setRenderTarget(null)}return this.ok}size(t,e){let n=Math.max(2,Math.round(t/6)),i=Math.max(2,Math.round(e/6));if(!(this.b.width===n&&this.b.height===i))for(let r of[this.a,this.b,this.c])r.setSize(n,i)}pass(t,e,n,i,r=0,o=0){t.uniforms.t.value=n,t.uniforms.g.value=i,t.uniforms.p.value.set(r,o),this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.qs,this.qc)}render(t,e,n){if(!this.pool.some(a=>a.o))return;let i=this.r,r=i.toneMapping;i.toneMapping=Nn,i.setRenderTarget(null),i.render(this.scene,t);let o=!1;for(let a of this.pool)a.o&&a.u.uT.value<1.1&&(o=!0);if(o&&this.bloom!==!1&&this.usable()){this.size(e,n),this.ldr.value=0,i.setRenderTarget(this.a),i.clear(),i.render(this.scene,t),this.ldr.value=1;let{b:a,c:l}=this;this.pass(this.mt,a,this.a.texture);for(let c of[1,2.4])this.pass(this.mb,l,a.texture,null,c/a.width,0),this.pass(this.mb,a,l.texture,null,0,c/a.height);this.pass(this.mo,null,null,a.texture)}i.toneMapping=r}};var uc=null,pp=null,gp=()=>pp=pp||fetch("hands.bin").then(s=>s.arrayBuffer()).then(s=>{let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i={},r=[[.07,.054,.034],[.016,.017,.018],[.026,.026,.027],[.04,.031,.02]];for(let o in e){let a=e[o],l=new re,c=new Int16Array(s,n+a.p,a.n*3),h=new Float32Array(a.n*3),m=new Float32Array(a.n*4),d=new Uint8Array(s,n+a.m,a.n);for(let f=0;f<h.length;f++)h[f]=c[f]/1e3;for(let f=0;f<a.n;f++)m.set([...r[d[f]],d[f]===0||d[f]===3?1:.3],f*4);l.setAttribute("position",new ee(h,3)),l.setAttribute("normal",new ee(new Int8Array(s,n+a.q,a.n*3),3,!0)),l.setAttribute("color",new ee(m.map((f,u)=>u%4===3?1:f),4)),l.setIndex(new ee(new Uint16Array(s,n+a.x,a.i),1)),i[o]=l}return uc=i}),mp=s=>{let t=new we({vertexColors:!0,roughness:.86,metalness:0,...s});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; float hN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(0.0, 57.0, 113.0, 170.0) + dot(i, vec3(1.0, 57.0, 113.0)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 1.0) * 43758.5453), w = mix(u, v, f.x); return mix(mix(w.x, w.y, f.y), mix(w.z, w.w, f.y), f.z); }
float hW(vec3 p){ return sin(p.x * 17.0 + p.y * 9.0) * sin(p.z * 17.0 - p.y * 9.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
float cloth = smoothstep(0.027, 0.04, diffuseColor.r); diffuseColor.rgb *= 0.72 + 0.5 * hN(vO * 1.7) + 0.06 * cloth * hW(vO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.42 + 0.2 * hN(vO * 5.0), roughnessFactor, cloth);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a = hW(vO) * cloth * 0.05 + hN(vO * 2.6) * 0.16; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (dFdx(a) * r1 + dFdy(a) * r2); normal = normalize(abs(det) * normal - gr * 0.45); }`)},t};function nv(){let e=[],n=[],i=[];for(let o=0;o<=34;o++)for(let a=0;a<=30;a++){let l=o/34,c=a/30*Math.PI*2,h=2.3+46*l*l*.7+46*l*.3,m=.22*Math.sin(h*1.15+1.6*Math.sin(c+.6))*Math.min(1,l*5)*(1-l*.4)+.1*Math.sin(c*5+h*.7),d=(o===0?2.55:2.95+3*l+(o<3?.16:0))+m;e.push(Math.cos(c)*d*1.18,Math.sin(c)*d,o===0?3.2:h);let f=o<3?.6:1;n.push(.04*f,.049*f,.03*f,1)}for(let o=0;o<34;o++)for(let a=0;a<30;a++){let l=o*31+a,c=l+30+1;i.push(l,l+1,c+1,l,c+1,c)}let r=new re;return r.setAttribute("position",new Ht(e,3)),r.setAttribute("color",new Ht(n,4)),r.setIndex(i),r.computeVertexNormals(),r}var hc=null,lu=null,ko=class extends Dt{constructor(t=1,e="open"){super(),hc=hc||[mp({}),mp({side:Ue,roughness:.95})],lu=lu||nv(),this.name="hand",this.pose=e,this.box=new Dt,this.box.scale.x=t,this.mesh=new ut(uc[e],hc[0]),this.arm=new ut(lu,hc[1]),this.box.add(this.mesh,this.arm),this.add(this.box),this.side=t}as(t){return t!==this.pose&&uc[t]&&(this.pose=t,this.mesh.geometry=uc[t]),this}},xp=(s,t)=>{let e=new P(...s).normalize().negate(),n=new P(...t).normalize().negate();n.addScaledVector(e,-n.dot(e)).normalize();let i=new P().crossVectors(n,e);return new De().setFromRotationMatrix(new Bt().makeBasis(i,n,e))};var Kt=(...s)=>new P(...s),ii=s=>s<=0?0:s>=1?1:s*s*(3-2*s),iv=Kt(1,1,1),sv={fist:Kt(0,-2.7,-6.9),trig:Kt(0,-2.7,-6.9),mag:Kt(0,-3,-7.6),cup:Kt(0,-3.5,-7.4),pinch:Kt(-3.4,-6,-9.6),ball:Kt(-.6,-5.5,-8.2),open:Kt(0,-2,-8)},si=xp,Si=(s,t,e,n)=>({at:Kt(s,t,e),q:si([.12,-Math.sin(n),-Math.cos(n)],[-1,0,.1]),pose:"trig"}),Gi=si([.82,.28,-.5],[.1,1,.12]),Cr=si([.28,.06,-1],[1,.1,.24]),Es=si([.42,.74,-.52],[.78,-.6,-.12]),cu=si([.72,.12,-.68],[-.05,1,.1]),rv=si([-.45,.1,-.9],[-.55,-.8,-.1]),ov={pistol:{r:Si(0,-5.6,6.2,.3),m:{at:Kt(0,-11.6,8.6),q:Cr,pose:"mag"},k:{left:Kt(.2,.6,1.6)}},rifle:{r:Si(0,-7.4,6.2,.34),l:{at:Kt(0,-1,-26),q:Gi,pose:"cup"},lgl:{at:Kt(0,-5.4,-21),q:Gi,pose:"cup"},m:{at:Kt(0,-14.5,-10.4),q:Cr,pose:"mag"},k:{left:Kt(.2,.6,-5)}},sniper:{r:Si(0,-7.6,6.6,.34),l:{at:Kt(0,-2.2,-27),q:Gi,pose:"cup"},m:{at:Kt(0,-9.2,-8.4),q:cu,pose:"cup"},k:{knob:1}},heavy:{r:Si(0,-8.6,7.4,.34),l:{at:Kt(0,-2.6,-29),q:Gi,pose:"cup"},m:{at:Kt(0,-12.6,-11.4),q:Cr,pose:"mag"},k:{knob:1}},flint:{r:Si(0,-6.4,9.4,.62)},revolver:{r:Si(0,-6.2,8.4,.5)},bow:{r:Si(0,-7.2,6.4,.34),l:{at:Kt(0,-2.6,-17),q:Gi,pose:"cup"}},ppsh:{r:Si(0,-5.6,9.4,.42),l:{at:Kt(0,-1.6,-20.5),q:Gi,pose:"cup"},m:{at:Kt(0,-14.2,-7.6),q:cu,pose:"cup"},k:{knob:1}},pkm:{r:Si(0,-7.6,5.6,.34),l:{at:Kt(0,-2.2,-26),q:Gi,pose:"cup"},m:{at:Kt(.8,-13.4,-11.4),q:cu,pose:"cup"},k:{knob:1}},rocket:{r:Si(0,-9.4,4.6,.2),l:{at:Kt(0,-4.4,-12),q:Gi,pose:"cup"}},knife:{r:{at:Kt(0,-.2,6.6),q:si([-.86,.3,-.42],[.18,.9,-.3]),pose:"fist"}}},av=si([-.05,.4,-.9],[-1,0,.1]),lv={1:Kt(19,-30,6),[-1]:Kt(-21,-46,-12)},cv={at:Kt(-17,-33,-18),q:si([.45,.4,-.8],[.7,.6,.1]),pose:"open"},dc=class{constructor(t,e){this.v=t,this.scene=e,this.props={},this.on=!1,gp().then(()=>{this.R=new ko(1,"trig"),this.L=new ko(-1,"cup");for(let n of[this.R,this.L])n.matrixAutoUpdate=!1,n.visible=!1,e.add(n)}).catch(n=>console.warn("\u0440\u0443\u043A\u0438: "+n))}prop(t,e){let n=this.props[t];return n||(n=this.props[t]=e(),n.visible=!1,this.scene.add(n)),n}spot(t,e,n){let i=t.q.clone(),r=t.at.clone();if(e){r.applyMatrix4(e);let a=new De;e.decompose(Kt(),a,Kt()),i.premultiply(a)}let o=sv[t.pose].clone();return o.x*=n,{p:r.sub(o.applyQuaternion(i)),q:i,pose:t.pose}}put(t,e){t.as(e.pose),t.matrix.compose(e.p,e.q,iv),t.matrixWorldNeedsUpdate=!0,t.visible=!0;let n=lv[t.side].clone().add(t.side>0?Kt(-9,-16,-16).multiplyScalar(this.drop||0):Kt()).sub(e.p).applyQuaternion(e.q.clone().invert());n.x*=t.side,n.normalize();let i=Kt(0,0,1),r=i.angleTo(n);r>.62&&n.lerpVectors(i,n,.62/r).normalize(),t.arm.quaternion.setFromUnitVectors(i,n)}mixed(t,e,n){return n<=0?t:n>=1?e:{p:t.p.clone().lerp(e.p,n),q:t.q.clone().slerp(e.q,n),pose:n<.5?t.pose:e.pose}}knob(t,e){let n=this.knobs=this.knobs||{};if(n[t])return n[t];let i=Kt(),r=Kt(),o=0,a=-1e9;e.updateMatrixWorld(!0);let l=e.matrixWorld.clone().invert(),c=h=>e.traverse(m=>{let d=m.geometry&&m.geometry.attributes.position;if(d)for(let f=0;f<d.count;f++)h(r.fromBufferAttribute(d,f).applyMatrix4(m.matrixWorld).applyMatrix4(l))});return c(h=>{a=Math.max(a,h.x)}),c(h=>{h.x>a-1&&(i.add(h),o++)}),n[t]=i.divideScalar(o||1)}walk(t,e){for(let n=0;n<t.length;n++){let[i,r,o]=t[n];if(e<i){if(!n)return o();let a=t[n-1],l=ii((e-a[1])/(i-a[1])),c=this.mixed(a[2](),o(),l);return c.seg=l<.5?n-1:n,c}if(e<=r){let a=o();return a.seg=n,a}}return t[t.length-1][2]()}frame(t,e,n,i,r,o,a){if(!this.R)return;let l=ov[t],c=i.scoped;for(let w in this.props)this.props[w].visible=!1;if(!l||c){this.R.visible=this.L.visible=!1,this.now=null;return}let h=window.ARSENAL||{},m=-1,d=e.matrixWorld,f=()=>this.spot(cv,null,m),u=n.mag;u.updateMatrixWorld(!0);let p=t==="pistol"||t==="revolver"||t==="flint"?ii(this.v.aim):0,g=l.r.pose==="trig"?this.mixed({p:l.r.at,q:l.r.q,pose:"trig"},{p:l.r.at,q:av,pose:"trig"},p):null,x=this.spot(g?{at:l.r.at,q:g.q,pose:"trig"}:l.r,d,1);this.drop=p;let _=x;if(l.k&&l.k.knob){let w=r>=0?(r-.72)*5e3:o-330,I=n.bolt?ii((w+230)/200)*(1-ii((w-800)/190)):r>=0?ii((r-.755)/.05)*(1-ii((r-.925)/.05)):0;I>0&&(_=this.mixed(x,this.spot({at:this.knob(t,n.slide),q:rv,pose:"pinch"},n.slide.matrixWorld,1),I))}this.put(this.R,_);let b=t==="rifle"&&i.arms&&i.arms.gl,M=()=>l.l?this.spot(b?l.lgl:l.l,d,m):f(),T=(w,I=d)=>()=>this.spot(w,I,m),S=w=>(w.visible=!0,w),v,y=i.now-(i.nadeAt===void 0?-1e9:i.nadeAt),C=(i.now-(i.glAt===void 0?-1e9:i.glAt))/1e3;if(y>=0&&y<660)v=this.toss(y,f);else if(b&&C>=0&&C<1.45&&r<0){let w=this.prop("shell",()=>this.v.shell()),I=C<.62?0:1-ii((C-.62)/.36),N=Kt(0,-4.6-I*5,-34-I*13+(C>.98?8:0));v=this.walk([[0,.14,M],[.4,.5,f],[.7,1.02,T({at:Kt(0,0,1.2),q:Cr,pose:"pinch"},new Bt().multiplyMatrices(d,new Bt().setPosition(N)))],[1.34,1.45,M]],C),C>.5&&C<1&&(S(w),w.position.copy(N).applyMatrix4(d),w.quaternion.setFromRotationMatrix(d),v.seg===1&&w.position.add(v.p).sub(T({at:Kt(0,0,1.2),q:Cr,pose:"pinch"},new Bt().multiplyMatrices(d,new Bt().setPosition(N)))().p))}else if(r<0)v=M();else if(n.bow){let w=ii((r-.25)/.45),I=-21+18.4*w;v=this.walk([[0,.05,M],[.2,.7,T({at:Kt(-.6,.6,I),q:Es,pose:"cup"})],[.745,.75,T({at:Kt(-9,-13,2),q:Es,pose:"pinch"})],[.79,.965,T({at:Kt(0,.9,-11),q:Es,pose:"pinch"},u.matrixWorld)],[1,1,M]],r)}else if(n.rocket)v=this.walk([[0,.06,M],[.3,.4,f],[.44,.66,T({at:Kt(0,-.4,-36),q:Gi,pose:"cup"},u.matrixWorld)],[.76,.86,T({at:Kt(-3,1,2),q:Es,pose:"pinch"})],[1,1,M]],r);else if(n.revolver){let w=(r-.14)/.112,I=Math.floor(w),N=w-I,L=w>=0&&w<6?Math.sin(Math.min(1,N*1.15)*Math.PI):0,U=this.prop("round",()=>this.v.brass44()),B={at:Kt(-1.4-6*(1-L),-.9-9*(1-L),8.4+3*(1-L)),q:si([.5,.35,-.8],[.8,.1,.5]),pose:"pinch"};v=this.walk([[0,.02,f],[.13,.83,T(B)],[1,1,f]],r),w>0&&w<6&&N<.5&&(S(U).position.copy(B.at).add(Kt(.4,.3,-1)).applyMatrix4(d),U.quaternion.setFromRotationMatrix(d))}else if(n.flint){let w=this.prop("horn",()=>this.v.horn()),I=ii((r-.05)/.03)*(1-ii((r-.27)/.03)),N={at:Kt(-1.6,5.4+1.4*Math.sin(i.now/160),-23.5),q:Es,pose:"cup"};v=this.walk([[0,.02,f],[.08,.27,T(N)],[.315,.86,T({at:Kt(0,0,-20.5),q:Cr,pose:"pinch"},u.matrixWorld)],[.91,.955,T({at:Kt(1.6,3.4,3.2),q:Es,pose:"pinch"})],[1,1,f]],r),I>.01&&(S(w).position.copy(N.at).applyMatrix4(d),w.quaternion.setFromRotationMatrix(d),w.rotateX(-.9),w.scale.setScalar(I))}else{let w={at:l.m.at,q:l.m.q,pose:l.m.pose},I=n.slide.position.z,N=[[0,.03,M],[.12,.735,T(w,u.matrixWorld)]];l.k.left&&N.push([.79,.9,T({at:l.k.left.clone().add(Kt(0,0,I)),q:Es,pose:"cup"})]),N.push([1,1,M]),v=this.walk(N,r)}this.put(this.L,v),this.now=v}toss(t,e){let n=this.prop("nade",()=>this.v.nadeModel()),i=[[0,-17,-28,-26,.5],[110,-13,-8.5,-27,1.35],[180,-10.5,-3.4,-31,1.2],[262,-4.2,1.4,-42,.45],[360,-2.6,-5,-46,0],[660,-12,-38,-36,.1]],r=0;for(;r<i.length-2&&t>i[r+1][0];)r++;let o=i[r],a=i[r+1],l=(t-o[0])/(a[0]-o[0]),c=r===0?ii(l):r===2?l:r===4?l*l:l,h=u=>o[u]+(a[u]-o[u])*c,m=h(4),d=si([.2,Math.sin(m),-Math.cos(m)],[.3,-Math.cos(m),-Math.sin(m)]),f=this.spot({at:Kt(h(1),h(2),h(3)),q:d,pose:t<255?"ball":"open"},null,-1);return t<255&&(n.visible=!0,n.position.set(h(1),h(2),h(3)),n.quaternion.copy(d),n.rotateX(.5),n.scale.setScalar(1)),f}};var bi=Math.random,ri=(...s)=>new P(...s),Vo=(s,t,e)=>Math.sin(s*21+t*7)*Math.sin(t*23-e*9)*Math.sin(e*19+s*5);function sn(s,t,e,n,i,r,o=.05,a=4){let l=new _s(1,a);l.deleteAttribute("uv"),l.deleteAttribute("normal");let c=Xf(l,1e-4),h=c.attributes.position,m=new Float32Array(h.count*3);for(let d=0;d<h.count;d++){let f=h.getX(d),u=h.getY(d),p=h.getZ(d),g=1+o*Vo(f,u,p)+o*.6*Vo(f*2.3,u*2.3,p*2.3),x=r(f,u,p);h.setXYZ(d,f*s*g,u*t*g+n,p*e*g+i),m.set(x,d*3)}return c.setAttribute("color",new ee(m,3)),c.computeVertexNormals(),c}var _p=(s,t,e)=>{let n=.018+.02*Math.abs(Vo(s*1.7,t,e));return[n*1.5,n,n*.75]},hv=(s,t,e)=>{let n=Math.max(0,Math.sin(t*9+Math.abs(s)*5))*Math.max(0,e),i=e<-.2&&Math.abs(s)<.2+.24*Math.abs(t)&&Math.abs(t)<.62?1:0,r=.02+.02*Math.abs(Vo(s,t*2,e));return[r*1.6+n*.12+i*.42,r+n*.05+i*.012,r*.7+n*.015]},_n=(s,t=9,e=[.03,.02,.014])=>{let n=[],i=[],r=[];s.forEach(([a,l,c,h],m)=>{let d=s[Math.max(0,m-1)],f=s[Math.min(s.length-1,m+1)],u=ri(f[0]-d[0],f[1]-d[1],f[2]-d[2]).normalize(),p=ri(1,0,0).cross(u).normalize(),g=u.clone().cross(p);for(let x=0;x<t;x++){let _=x/t*6.2832,b=1+.12*Vo(m*.7,x*.9,a*9);n.push(a+(p.x*Math.cos(_)+g.x*Math.sin(_))*h*b,l+(p.y*Math.cos(_)+g.y*Math.sin(_))*h*b,c+(p.z*Math.cos(_)+g.z*Math.sin(_))*h*b),i.push(...e)}if(m)for(let x=0;x<t;x++){let _=(x+1)%t,b=m*t;r.push(b-t+x,b-t+_,b+_,b-t+x,b+_,b+x)}});let o=new re;return o.setAttribute("position",new Ht(n,3)),o.setAttribute("color",new Ht(i,3)),o.setIndex(r),o.computeVertexNormals(),o},Go=()=>new Ln({vertexColors:!0,roughness:.62,metalness:0,clearcoat:.12,clearcoatRoughness:.35,envMapIntensity:.55});function Ho(s,t,e,n){let i=s.attributes.position,r=s.attributes.normal,o=[];for(let l=0;l<t;l++){let c=bi()*i.count|0,h=e*(.5+bi()),m=[i.getX(c),i.getY(c),i.getZ(c)];o.push(...m,m[0]+(r.getX(c)+(bi()-.5)*.7)*h,m[1]+(r.getY(c)-.4*bi())*h,m[2]+(r.getZ(c)+(bi()-.5)*.7)*h)}let a=new re;return a.setAttribute("position",new Ht(o,3)),new Ji(a,new Li({color:n,transparent:!0,opacity:.75}))}var Wo=class{constructor(t=1,e=0){this.k=t;let n=this.root=new Dt,i=this.body=new Dt,r=sn(.2,.27,.185,-.33,.05,hv,.05,e?3:5),o=sn(.135,.165,.085,.03,0,_p,.07,e?3:4),a=sn(.05,.08,.05,-.12,.02,_p,.03,2),l=[-1,1].map(u=>_n([[.035*u,.13,0,.02],[.035*u,.15,0,.034],[.04*u,.2,-.025,.04],[.04*u,.215,-.07,.03],[.036*u,.2,-.1,.014],[.036*u,.198,-.105,5e-4]],10)),c=[-1,1].map(u=>_n([[.038*u,.205,-.09,.012],[.034*u,.215,-.125,.009],[.024*u,.2,-.16,.005],[.014*u,.175,-.18,.001]],8,[.1,.03,.008])),h=[-1,1].map(u=>_n([[.08*u,.14,0,.018],[.13*u,.23,.05,.016],[.12*u,.31,.01,.014],[.1*u,.35,-.07,.017],[.1*u,.355,-.085,5e-4]],8));this.ab=new ut(r,Go()),i.add(this.ab,new ut(wr([o,a,...l,...c,...h].map(u=>u.index?u.toNonIndexed():u)),Go())),this.ab.add(Ho(r,e?260:1300,.045,5913122)),i.add(Ho(o,e?90:500,.03,5913122));let m=new Je({color:16722448,toneMapped:!1});for(let[u,p,g]of[[.028,.045,.017],[.068,.04,.011],[.05,.072,.01],[.085,.062,.008]])for(let x of[-1,1]){let _=new ut(new ze(g,10,8),m);_.position.set(u*x,.17-Math.abs(u)*.5,p),i.add(_)}n.add(i);let d=(u,p,g,x)=>{let _=_n([[0,0,-.02,5e-4],[0,0,0,u*.8],[0,0,.04,u],[0,0,.35,p],[0,0,.93,g],[0,0,1,g*.8],[0,0,1.02,5e-4]].map(([T,S,v,y])=>[T,S,v,y]),9),b=_.attributes.color,M=_.attributes.position;for(let T=0;T<b.count;T++){let S=M.getZ(T)>.75||M.getZ(T)<.12?x:1;b.setXYZ(T,.034*S,.02*S,.013*S)}return _};this.legs=[d(.03,.036,.023,2.6),d(.024,.024,.016,2.8),d(.016,.012,.004,1.5)].map(u=>{let p=new In(u,Go(),8);return p.frustumCulled=!1,n.add(p),p}),this.down=[];for(let u=0;u<(e?0:700);u++)this.down.push([bi()*8|0,bi()*3|0,bi(),bi()*6.283,.018+bi()*.03]);let f=new re;f.setAttribute("position",new ee(new Float32Array(e?6:4200),3)),this.lh=new Ji(f,new Li({color:6964519,transparent:!0,opacity:.7})),this.lh.frustumCulled=!1,n.add(this.lh),n.visible=!1,n.traverse(u=>{u.frustumCulled=!1})}set(t,e){let{r:n,f:i,u:r,c:o,legs:a}=t;this.root.visible=!0,this.body.position.set(...o),this.body.quaternion.setFromRotationMatrix(new Bt().makeBasis(ri(...n),ri(...i),ri(...r))),this.body.scale.setScalar(this.k),this.ab.scale.setScalar(1+.03*Math.sin(t.t*3));let l=new Bt,c=new De,h=ri(0,0,1),m=[];a.forEach((p,g)=>{m[g]=[];for(let x=0;x<3;x++){let _=ri(...p[x]),b=ri(...p[x+1]).sub(_),M=b.length();b.divideScalar(M||1),c.setFromUnitVectors(h,b),this.legs[x].setMatrixAt(g,l.compose(_,c,ri(this.k,this.k,M))),m[g][x]=[_,b,M]}});for(let p of this.legs)p.instanceMatrix.needsUpdate=!0,p.material.emissive.setRGB(.25*e,0,0);this.ab.material.emissive.setRGB(.25*e,0,0);let d=this.lh.geometry.attributes.position,f=ri(),u=ri();this.down.forEach(([p,g,x,_,b],M)=>{let[T,S,v]=m[p][g];u.set(Math.cos(_),Math.sin(_),.4).normalize(),u.addScaledVector(S,-u.dot(S)).normalize(),f.copy(T).addScaledVector(S,v*x),d.setXYZ(M*2,f.x,f.y,f.z),f.addScaledVector(u,b+.02).addScaledVector(S,b*.5),d.setXYZ(M*2+1,f.x,f.y,f.z)}),d.needsUpdate=!0}};var vp=()=>window.FOES,yp={};function uv(s){let t=new DataView(s).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(s,4,t))),n=4+t,i=(p,g)=>{let x=new p(s,n,g);return n+=Math.ceil(x.byteLength/4)*4,x},r=i(Uint16Array,e.nv*3),o=i(Int8Array,e.nv*3),a=i(Uint8Array,e.nv*4),l=i(Uint8Array,e.nv*4),c=i(Uint8Array,e.nv*4),h=i(Uint16Array,e.ni),m=new Float32Array(e.nv*3),d=new Float32Array(e.nv*3),f=new Float32Array(e.nv*2);for(let p=0;p<e.nv;p++){for(let g=0;g<3;g++)m[p*3+g]=r[p*3+g]/65535*e.sz+e.lo[g],d[p*3+g]=(a[p*4+g]/255)**3.5;f[p*2]=a[p*4+3]/255}let u=new re;return u.setAttribute("position",new ee(m,3)),u.setAttribute("normal",new ee(o,3,!0)),u.setAttribute("color",new ee(d,3)),u.setAttribute("uv",new ee(f,2)),u.setAttribute("skinIndex",new ee(l,4)),u.setAttribute("skinWeight",new ee(c,4,!0)),u.setIndex(new ee(h,1)),u.addGroup(0,e.main,0),u.addGroup(e.main,e.ni-e.main,1),u.boundingSphere=new Rn(new P(0,0,1),3),u}var Mp=s=>yp[s]=yp[s]||fetch("foe-"+s+".bin").then(t=>t.arrayBuffer()).then(uv),Rr=class{constructor(t,e){this.k=t;let n=vp().KIND[t],i=n.off.map((h,m)=>{let d=new or;return d.position.set(...h),d});vp().P.forEach((h,m)=>{h>=0&&i[h].add(i[m])});let r=this.mat=new we({vertexColors:!0,metalness:0,roughness:1}),o=this.tone={value:new Xt(1,1,1)},a=this.hurt={value:0};r.onBeforeCompile=h=>{h.uniforms.tone=o,h.uniforms.hurt=a,h.vertexShader=`varying vec3 vRest; varying float vRough;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRough = uv.x;`),h.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;
float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0);")};let l=new Je({vertexColors:!0,toneMapped:!1}),c=this.o=new io(e,[r,l]);c.frustumCulled=!1,c.add(i[0]),c.updateMatrixWorld(!0),c.bind(new so(i)),this.b=i,this.root=new Dt,this.root.add(c),this.root.visible=!1}arm(t,e){this.gun!==t&&(this.gun&&this.root.remove(this.gun),this.gun=t,this.grip=e,t&&(t.scale.setScalar(.0105),t.rotation.set(Math.PI/2,0,0),this.root.add(t)))}set(t,e,n,i,r){if(t.q.forEach((o,a)=>this.b[a].quaternion.set(...o)),this.b[0].position.set(...t.root),this.root.position.set(e,n,i),this.root.rotation.set(0,0,r),this.gun){let o=t.pos[11],a=.0105,[l,c,h]=this.grip;this.gun.position.set(o[0]-l*a,o[1]+.03+h*a,o[2]-c*a),this.gun.rotation.x=Math.PI/2+(this.tilt||0)}}},Sp={pistol:[0,-6,6],rifle:[0,-7.5,5.8],sniper:[0,-8,6],heavy:[0,-9,7],flint:[0,-6,9],revolver:[0,-6,7],bow:[0,-7,6],rocket:[0,-9,4],ppsh:[0,-6,7],pkm:[0,-7.5,5]};function bp(){let s=new mi([[-.32,0],[.32,0],[.3,.1],[.17,.32],[.12,.86],[-.12,.86],[-.17,.32],[-.3,.1]].map(a=>new rt(...a))),t=new Ui(s,{depth:1.24,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2});t.rotateX(Math.PI/2),t.rotateZ(Math.PI/2),t.translate(-.62,0,0),t.computeBoundingBox();let e=t.boundingBox;t.translate(-(e.min.x+e.max.x)/2,-(e.min.y+e.max.y)/2,-e.min.z);let n=256,i=document.createElement("canvas");i.width=i.height=n;let r=i.getContext("2d");r.fillStyle="#8f8b82",r.fillRect(0,0,n,n);for(let a=0;a<5200;a++){let l=90+Math.random()*90;r.fillStyle=`rgba(${l},${l*.98},${l*.92},.35)`,r.fillRect(Math.random()*n,Math.random()*n,1+Math.random()*2,1+Math.random()*2)}for(let a=0;a<26;a++){r.fillStyle=`rgba(40,36,30,${.05+Math.random()*.1})`;let l=6+Math.random()*40;r.fillRect(Math.random()*n,Math.random()*n,l*.3,l*2)}let o=new An(i);return o.wrapS=o.wrapT=Qn,o.colorSpace=Ne,new ut(t,new we({map:o,bumpMap:o,bumpScale:1.5,roughness:.95}))}var Wn=s=>new P(...s),wp=new P(0,0,1),qn=(s,t,e)=>Math.sin(s*17+t*5)*Math.sin(t*19-e*7)*Math.sin(e*13+s*3),ai=s=>wr(s.map(t=>{let e=t.index?t.toNonIndexed():t;return e.deleteAttribute("uv"),e})),dv=(s,t,e,n)=>_n([[0,0,-s*.6,5e-4],[0,0,0,s*.92],[0,0,.3,t],[0,0,.8,e],[0,0,1,e*.95],[0,0,1+e*.4,5e-4]],9,n),oi=(s,t,e,n,i=0,r=0,o=0,a=1)=>(s.scale(a,a,a),s.rotateX(i),s.rotateY(r),s.rotateZ(o),s.translate(t,e,n),s),Fe=(s,t)=>{let e=s.attributes.position,n=new Float32Array(e.count*3);for(let i=0;i<e.count;i++)n.set(typeof t=="function"?t(e.getX(i),e.getY(i),e.getZ(i)):t,i*3);return s.setAttribute("color",new ee(n,3)),s},Ir=new Bt,Tp=new De,rs=class{constructor(t){this.root=new Dt,this.body=new Dt,this.root.add(this.body),this.s=t,this.mats=[],this.limbs=[]}mat(t={}){let e=Object.assign(Go(),t);return this.mats.push(e),e}bone(t,e,n,i,r,o){let a=new In(dv(e,n,i,r),this.mat(o),t);return this.root.add(a),this.limbs.push(a),a}put(t,e,n,i,r=this.s){let o=Wn(n),a=Wn(i).sub(o),l=a.length()||.001;a.divideScalar(l),Tp.setFromUnitVectors(wp,a),t.setMatrixAt(e,Ir.compose(o,Tp,new P(r,r,l))),t.instanceMatrix.needsUpdate=!0}end(){this.root.visible=!1,this.root.traverse(t=>{t.frustumCulled=!1})}basis(t){this.root.visible=!0,this.s=t.s,this.body.position.set(...t.c),this.body.scale.setScalar(t.s),this.body.quaternion.setFromRotationMatrix(Ir.makeBasis(Wn(t.r),Wn(t.f),Wn(t.u)))}red(t){for(let e of this.mats)e.emissive&&e.emissive.setRGB(.3*t,0,0)}cut(t){for(let e of this.mats)e.clippingPlanes=t;this.cuts=t}},Ap=(s,t,e)=>{let n=new Dt,i=new ut(new ze(s,16,12),new Ln({color:t,roughness:.12,clearcoat:1,emissive:t,emissiveIntensity:.35})),r=new ut(new ze(s*.55,12,8),new Je({color:328450}));return r.position.y=s*.62,r.scale.set(e?1.35:.8,.8,e?.42:.8),n.add(i,r),n},fc=class extends rs{constructor(){super(1);let t=(m,d,f)=>Math.max(0,Math.sin(m*14+1)*Math.sin(d*13)*Math.sin(f*11+2)),e=(m,d,f)=>{let u=f>-.15?1:0,p=t(m,d,f),g=.028+.045*Math.abs(qn(m*1.6,d*1.6,f));return u?[g*1.15+p*.16,g*1.35+p*.09,g*.5]:[.2+g,.17+g*.7,.075]},n=(m,d)=>{let f=m.attributes.position,u=m.attributes.normal;for(let p=0;p<f.count;p++){let g=f.getZ(p)>-.02?t(f.getX(p)*5,f.getY(p)*4,f.getZ(p)*6)*d:0;f.setXYZ(p,f.getX(p)+u.getX(p)*g,f.getY(p)+u.getY(p)*g,f.getZ(p)+u.getZ(p)*g)}return m.computeVertexNormals(),m},i=this.mat({roughness:.5,clearcoat:.35,clearcoatRoughness:.35}),r=n(sn(.205,.25,.155,-.03,-.01,e,.05,5),.022),o=n(sn(.165,.16,.085,.2,.075,e,.04,4),.012);this.trunk=new ut(r,i),this.body.add(this.trunk,new ut(o,i)),this.jaw=new Dt,this.jaw.position.set(0,.1,.03),this.jaw.add(new ut(sn(.158,.155,.05,.1,-.02,(m,d,f)=>f>.3?[.32,.03,.035]:[.2+.03*qn(m,d,f),.165,.075],.03,4),i));let a=new ut(_n([[0,.02,.012,.02],[0,.12,.02,.034],[0,.22,.016,.03],[0,.25,.01,5e-4]],10,[.5,.05,.07]),i);this.jaw.add(a),this.body.add(this.jaw);let l=new ut(sn(.14,.13,.05,.2,.045,()=>[.16,.012,.015],.02,3),i);this.body.add(l);for(let m of[-1,1]){let d=Ap(.042,14195224,1);d.position.set(.095*m,.215,.15),d.rotation.z=-.55*m,this.body.add(d);let f=new ut(sn(.05,.05,.034,0,0,e,.05,2),i);f.position.set(.09*m,.195,.158),this.body.add(f)}let c=[.04,.047,.017],h=[.06,.064,.024];this.arm=this.bone(4,.044,.04,.026,c,{roughness:.45,clearcoat:.5}),this.leg=this.bone(6,.07,.062,.03,c,{roughness:.45,clearcoat:.5}),this.toe=this.bone(12,.013,.01,.012,h,{roughness:.45,clearcoat:.5}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.75*t.mouth,this.trunk.scale.setScalar(1+.025*Math.sin(t.t*5));let n=t.J;[4,7].forEach((i,r)=>{this.put(this.arm,r*2,n[i],n[i+1]),this.put(this.arm,r*2+1,n[i+1],n[i+2]),this.fan(r*3,n[i+2],t,r?1:-1,.09,0)}),[10,14].forEach((i,r)=>{for(let o=0;o<3;o++)this.put(this.leg,r*3+o,n[i+o],n[i+o+1]);this.fan(6+r*3,n[i+3],t,r?1:-1,.12,t.leap)}),this.red(e)}fan(t,e,n,i,r,o){for(let a=0;a<3;a++){let l=(a-1)*.5+i*.35,c=Math.cos(l)*r*n.s*(1-2*o),h=Math.sin(l)*r*n.s;this.put(this.toe,t+a,e,[e[0]+n.f[0]*c+n.r[0]*h,e[1]+n.f[1]*c+n.r[1]*h,e[2]+n.f[2]*c+n.r[2]*h])}}};function fv(s,t){let e=new re,n=5,i=t.length*7*n*n;return e.setAttribute("position",new ee(new Float32Array(i*9*2),3)),e.setAttribute("color",new ee(new Float32Array(i*9*2),3)),e.setAttribute("normal",new ee(new Float32Array(i*9*2),3)),new ut(e,s)}var pc=class extends rs{constructor(t){super(1),this.kind=t;let e=this.pt=t==="ptero",n=window.BEASTS.WING[t],i=(c,h,m)=>{let d=.028+.03*Math.abs(qn(c*2,h*2,m*2));return e?m<-.25?[d*5,d*3.6,d*2.2]:[d*2.1+.02,d*1.45,d*.95]:[d*1.7,d*1.1,d*.8]},r=this.mat({roughness:e?.6:.85,clearcoat:e?.2:0}),o=sn(n.body*(e?.42:.62),n.body*1.15,n.body*(e?.44:.6),0,0,i,e?.05:.07,4);if(this.body.add(new ut(o,r)),e||this.body.add(Ho(o,900,.015,4861986)),this.head=new Dt,this.root.add(this.head),this.jaw=new Dt,e){let c=(f,u,p,g,x)=>{let _=[];for(let M=0;M<=7;M++){let T=M/7;_.push([0,.04+T*u,(x?.02:-.02)+(x?-.03:.02)*T*T,Math.max(.002,p*(1-T)**.8)])}let b=_n(_,10,[.32,.17,.05]);return b.scale(.62,1,g),Fe(b,(M,T,S)=>{let v=T/u;return[.34-.2*v,.16-.09*v,.045+.02*qn(M*9,T*9,S*9)]})},h=sn(.075,.13,.085,0,.01,i,.04,3),m=_n([[0,.05,.05,.03],[0,-.06,.1,.045],[0,-.2,.19,.036],[0,-.33,.28,.018],[0,-.38,.31,5e-4]],9);m.scale(.35,1,1),Fe(m,(f,u,p)=>[.42+.12*qn(f,u*3,p),.075,.03]),this.head.add(new ut(ai([h,m,c(1,n.beak,.062,.8,1)]),r)),this.jaw.add(new ut(c(1,n.beak*.92,.05,.55,0),r));let d=new ut(_n([[0,.05,0,.014],[0,.2,.012,.016],[0,.34,.01,5e-4]],7,[.45,.05,.05]),r);this.jaw.add(d);for(let f of[-1,1]){let u=Ap(.022,16756768,0);u.position.set(.064*f,.05,.045),u.rotation.z=-1.1*f,this.head.add(u)}this.neck=this.bone(1,.1,.07,.066,[.07,.045,.03])}else{let c=sn(.052,.058,.05,0,0,i,.06,3),h=sn(.026,.028,.022,.055,-.012,()=>[.09,.05,.04],.08,2),m=p=>{let g=new gs(.032,.105,9,3,!0);return g.scale(1,1,.4),g.rotateX(Math.PI/2),g.rotateY(.28*p),g.translate(.036*p,-.012,.08),Fe(g,(x,_)=>_>-.012?[.2,.08,.07]:[.045,.03,.022])},d=p=>_n([[.012*p,.07,-.024,.0045],[.012*p,.073,-.044,5e-4]],6,[.8,.76,.6]),f=this.mat({roughness:.8,clearcoat:0,side:Ue});this.head.add(new ut(ai([c,h,m(-1),m(1),d(-1),d(1)]),f),Ho(c,360,.011,4861986)),this.jaw.add(new ut(sn(.022,.034,.01,.045,0,()=>[.3,.04,.04],.03,2),f)),this.jaw.position.z=-.026;let u=new Je({color:16720912,toneMapped:!1});for(let p of[-1,1]){let g=new ut(new ze(.0095,9,7),u);g.position.set(.026*p,.045,.014),this.head.add(g)}}this.head.add(this.jaw);let a=e?[.075,.045,.028]:[.05,.028,.022],l=e?1:.42;this.up=this.bone(4,.05*l,.042*l,.03*l,a),this.fin=this.bone(6,.022*l,.016*l,.006*l,a),this.foot=this.bone(2,.03*l,.024*l,.012*l,a),this.mem=fv(this.mat({roughness:.55,side:Ue,clearcoat:.15,transparent:!1}),window.BEASTS.MEM[t](3)),this.root.add(this.mem),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.s,r=this.pt;this.head.position.set(...n[1]),this.head.scale.setScalar(i);let o=this.body.quaternion.clone();r&&o.multiply(new De().setFromEuler(new zn(-.14,0,-t.look))),this.head.quaternion.copy(o),this.jaw.rotation.x=-.55*t.mouth,r&&this.put(this.neck,0,t.w(0,.2,.05),n[1]),[3,9].forEach((a,l)=>{this.put(this.up,l*2,n[a],n[a+1]),this.put(this.up,l*2+1,n[a+1],n[a+2]);for(let c=0;c<3;c++)this.put(this.fin,l*3+c,n[a+2],n[a+3+c],r&&c?i*.02:i);this.put(this.foot,l,t.w((l?1:-1)*.02,-.1,-.02),n[15+l])}),this.sheet(t),this.red(e)}sheet(t){let e=t.J,n=this.mem.geometry,i=n.attributes.position,r=n.attributes.color,o=n.attributes.normal,a=5,l=a+1,c=this.wm||(this.wm={G:new Float64Array(l*l*3),Z:[0,l,l+1,0,l+1,1]}),h=c.G,m=i.array,d=o.array,f=r.array,u=-(this.pt?.07:.025)*t.s,p=t.u[0]*u,g=t.u[1]*u,x=t.u[2]*u,_=0;for(let b=0;b<10;b++){let M=b<5?3:9,T=b%5,S=T===0||T===2?e[M+1]:e[M+2],v=T===0?e[M]:T===1?e[M+1]:T===2?e[2]:T===3?e[M+5]:e[M+4],y=T===0?e[2]:T===1||T===2?e[M+5]:T===3?e[M+4]:e[M+3],C=S[0],w=S[1],I=S[2],N=v[0]-C,L=v[1]-w,U=v[2]-I,B=y[0]-C,k=y[1]-w,z=y[2]-I,$=L*z-U*k,X=U*B-N*z,Q=N*k-L*B,ht=1/(Math.sqrt($*$+X*X+Q*Q)||1);$*=ht,X*=ht,Q*=ht;for(let pt=0,Ot=0;pt<=a;pt++)for(let J=0;J<=a;J++,Ot+=3){let Y=pt/a,st=J/a,Tt=4*st*(1-st)*Y,dt=1-Tt*.13;h[Ot]=C+((N+(B-N)*st)*Y+p*Tt)*dt,h[Ot+1]=w+((L+(k-L)*st)*Y+g*Tt)*dt,h[Ot+2]=I+((U+(z-U)*st)*Y+x*Tt)*dt}for(let pt=0;pt<a;pt++)for(let Ot=0;Ot<a;Ot++)for(let J=0;J<6;J++){let Y=pt*l+Ot+c.Z[J],st=Y*3;if(m[_]=h[st],m[_+1]=h[st+1],m[_+2]=h[st+2],d[_]=$,d[_+1]=X,d[_+2]=Q,!c.ok){let Tt=Math.floor(Y/l)/a,dt=Y%l/a,Nt=.75+.35*Math.sin(dt*19+Tt*5)*Math.sin(Tt*11);this.pt?(f[_]=(.17+.09*Tt)*Nt,f[_+1]=(.075+.02*Tt)*Nt,f[_+2]=.04*Nt):(f[_]=(.075+.05*Tt)*Nt,f[_+1]=.026*Nt,f[_+2]=.024*Nt)}_+=3}}n.setDrawRange(0,_/3),i.needsUpdate=o.needsUpdate=!0,c.ok||(c.ok=!0,r.needsUpdate=!0)}},Ep=()=>new Ln({vertexColors:!0,roughness:.46,metalness:.85,clearcoat:.12,side:Ue}),Rs=(s,t,e)=>{let n=.1+.07*Math.abs(qn(s*2.1,t*2.3,e*1.9)),i=Math.max(0,qn(s*3+1,t*2,e*4))*.3;return[n+i*.75,n+i*.22,n*1.04]};function Cs(s,t,e,n=.02,i=0,r=0){let o=new Ke(s*(1-i),s,t,18,5,!0,Math.PI-e/2,e),a=o.attributes.position;o.rotateX(Math.PI/2);for(let m=0;m<a.count;m++){let d=a.getZ(m)/t*2,f=1+r*(1-d*d);a.setX(m,a.getX(m)*f),a.setY(m,a.getY(m)*f)}o.computeVertexNormals();let l=o.clone(),c=l.attributes.position,h=o.attributes.normal;for(let m=0;m<c.count;m++)c.setXYZ(m,c.getX(m)+h.getX(m)*n,c.getY(m)+h.getY(m)*n,c.getZ(m));return[Fe(o,Rs),Fe(l,Rs)]}var hu=(s,t=.011)=>s.map(([e,n,i])=>Fe(oi(new ze(t,7,5),e,n,i),[.42,.4,.37])),mc=class extends Rr{constructor(t){super("zombie",t);let e=this.st=Ep(),n=(u,p)=>{let g=new ut(ai(p),e);return g.frustumCulled=!1,this.b[u].add(g),g},i=u=>u,r=window.FOES.KIND.zombie,o=i(Cs(.215,.36,2.9,.02,.06,.12)).map(u=>(u.scale(1.02,.86,1),u.translate(0,0,.07),u)),a=[];for(let u=-4;u<=4;u++)for(let p of[-.08,.22])a.push([Math.sin(u*.3)*.235,Math.cos(u*.3)*.205,p]);n(2,[...o,...hu(a),Fe(oi(new cn(.1,.03,.2),0,.225,.08),Rs)]),n(1,i(Cs(.185,.17,2.7,.016,-.05)).map(u=>(u.scale(1,.86,1),u))),n(0,[...i(Cs(.2,.16,2.5,.016,.1)).map(u=>(u.scale(1,.85,1),u.translate(0,0,-.02),u))]);let l=(u,p,g)=>i(Cs(.145,p,g,.014,.04,.05)).map(x=>(x.translate(0,.005,u),x)),c=new ze(.16,20,8,0,Math.PI*2,0,1.15);c.rotateX(Math.PI/2),c.translate(0,.005,.105),n(4,[...l(.155,.08,3.5),...l(.02,.115,3.4),Fe(c,Rs),...hu([-1,-.6,.6,1].map(u=>[Math.sin(u)*.17,Math.cos(u)*.17,.15])),Fe(oi(new cn(.018,.02,.12),0,.168,.09),Rs)]);let h=(u,p,g)=>{let x=new P(...r.off[p]),_=x.length();x.normalize();let b=new De().setFromUnitVectors(new P(0,0,-1),x);g.forEach(M=>{M.translate(0,0,-_*.5),M.applyQuaternion(b)}),n(u,g)};for(let[u,p]of[[6,7],[9,10]]){let g=new ze(.15,16,8,0,Math.PI*2,0,1.45);g.rotateX(Math.PI/2),g.scale(1,1,.9);let x=new ut(ai([Fe(g,Rs),...hu([0,1,2,3,4,5].map(_=>[Math.cos(_)*.14,Math.sin(_)*.14,.03]))]),e);x.position.set(u===6?-.03:.03,0,-.01),x.rotation.y=u===6?-.7:.7,this.b[u].add(x)}for(let[u,p]of[[7,8],[10,11]])h(u,p,Cs(.078,.2,4.6,.012,-.1));for(let[u,p]of[[12,13],[15,16]])h(u,p,Cs(.118,.27,3.2,.014,-.12));for(let[u,p]of[[13,14],[16,17]])h(u,p,Cs(.092,.28,3.4,.014,-.08));let m=new Dt;this.glow=new Ln({color:9047816,emissive:16722440,emissiveIntensity:1.4,roughness:.15,clearcoat:1});let d=new ut(new ar(.085,.2,6,16).rotateX(Math.PI/2),this.glow);d.position.set(0,-.23,.06);let f=u=>Fe(oi(new Ke(.093,.093,.035,18).rotateX(Math.PI/2),0,-.23,u),Rs);m.add(d,new ut(ai([f(-.08),f(.2),f(.06),_n([[.06,-.22,.2,.014],[.15,-.2,.26,.014],[.16,-.05,.24,.014]],8,[.05,.05,.055]),_n([[-.06,-.22,.2,.014],[-.15,-.2,.26,.014],[-.16,-.05,.24,.014]],8,[.05,.05,.055])]),e)),m.traverse(u=>{u.frustumCulled=!1}),this.b[2].add(m)}look(t,e){this.glow.emissiveIntensity=(e?2.2:1)+(e?1.4:.35)*Math.sin(t*(e?14:4))}};function Cp(){let s=new Dt,t=Ep(),e=x=>(_,b,M)=>{let T=.9+.25*qn(_*3,b*3,M*3);return x.map(S=>S*T)},n=e([.42,.045,.02]),i=e([.025,.026,.03]),r=e([.2,.2,.21]),o=(x,_,b,M,T,S,v)=>Fe(oi(new cn(x,_,b,2,2,2),M,T,S),v),a=(x,_,b=.016)=>{let M=Wn(x),T=Wn(_).sub(M),S=T.length(),v=new Ke(b,b,S,9);return v.rotateX(Math.PI/2),v.translate(0,0,S/2),v.applyQuaternion(new De().setFromUnitVectors(wp,T.normalize())),v.translate(...x),Fe(v,i)},l=.34,c=.22,h=.56,m=[];for(let x of[-c,c])m.push(a([-l,x,.03],[l,x,.03]),a([-l,x,h],[l,x,h]),a([-l,x,.03],[-l,x,h]),a([l,x,.03],[l,x,h]));for(let x of[-l,l])for(let _ of[.03,h])m.push(a([x,-c,_],[x,c,_]));for(let x of[-l,l])for(let _ of[-c,c])m.push(Fe(oi(new ze(.02,8,6),x,_,h),i),Fe(oi(new Ke(.03,.036,.035,10).rotateX(Math.PI/2),x,_,.017),i));let d=new ar(.1,.36,5,14);d.rotateZ(Math.PI/2),d.scale(1,1.55,.72),m.push(Fe(oi(d,0,0,.485),n),Fe(oi(new Ke(.034,.034,.03,14).rotateX(Math.PI/2),.05,0,.565),i)),m.push(o(.3,.3,.26,.13,0,.2,r));for(let x=0;x<9;x++)m.push(o(.31,.32,.007,.13,0,.1+x*.026,i));let f=new Ke(.135,.135,.26,22);f.rotateZ(Math.PI/2),m.push(Fe(oi(f,-.17,0,.21),n));for(let x=0;x<6;x++){let _=new gi(.137,.006,6,22);_.rotateY(Math.PI/2),_.translate(-.28+x*.044,0,.21),m.push(Fe(_,i))}m.push(o(.22,.02,.16,-.16,.225,.36,i));let u=new Ke(.045,.045,.26,14);u.rotateZ(Math.PI/2),m.push(Fe(oi(u,.12,-.17,.36),r));let p=new ut(ai(m),t);s.add(p),s.lamp=new ut(new ze(.026,12,9),new Je({color:4259680,toneMapped:!1})),s.lamp.position.set(-.22,.245,.39);let g=new ut(new pi(.038,20).rotateX(-Math.PI/2).rotateY(Math.PI),new Je({color:15262412}));return g.position.set(-.13,.237,.37),s.add(s.lamp,g),s.body=p,s.mats=[t],s.traverse(x=>{x.frustumCulled=!1}),s}function uu(s){let t=new Dt,e=document.createElement("canvas");e.width=256,e.height=192;let n=e.getContext("2d"),i=s==="med";n.fillStyle=i?"#e9e6df":"#4a5232",n.fillRect(0,0,256,192);for(let u=0;u<700;u++)n.fillStyle=`rgba(${i?"90,80,70":"15,18,8"},${Math.random()*.16})`,n.fillRect(Math.random()*256,Math.random()*192,1+Math.random()*9,1+Math.random()*2);if(i)n.fillStyle="#c4161c",n.fillRect(108,40,40,112),n.fillRect(72,76,112,40);else{n.fillStyle="#e3c44a",n.font="800 46px sans-serif",n.textAlign="center",n.fillText("\u041F\u0410\u0422\u0420\u041E\u041D\u042B",128,92,220);for(let u=0;u<5;u++){let p=68+u*30;n.fillStyle="#c99a35",n.fillRect(p-6,122,12,34),n.fillStyle="#b06a3a",n.beginPath(),n.moveTo(p-6,122),n.quadraticCurveTo(p,98,p+6,122),n.fill()}}n.strokeStyle="#0005",n.lineWidth=10,n.strokeRect(0,0,256,192);let r=new An(e);r.colorSpace=Ne;let o=new Ln({map:r,roughness:i?.42:.6,metalness:i?0:.35,clearcoat:i?.4:0}),a=new cn(.3,i?.13:.17,.215);a.computeBoundingBox();let l=a.attributes.uv,c=a.attributes.normal,h=a.attributes.position;for(let u=0;u<l.count;u++)Math.abs(c.getY(u))>.5?l.setXY(u,h.getX(u)/.3*Math.sign(-c.getY(u))+.5,h.getZ(u)/.215+.5):l.setXY(u,.12,.12+l.getY(u)*.1);let m=new we({color:3356475,metalness:.8,roughness:.4}),d=new ut(new gi(.05,.009,8,16,Math.PI).rotateX(Math.PI/2),m);d.position.z=.107;let f=[-.09,.09].map(u=>{let p=new ut(new cn(.03,i?.14:.18,.04),m);return p.position.set(u,0,.06),p});return t.add(new ut(a,o),d,...f),t.traverse(u=>{u.frustumCulled=!1}),t}var gc=class extends rs{constructor(){super(1);let t=this.NA=18,e=this.NL=48,n=(t+1)*(e+1),i=new re,r=[],o=new Float32Array(n*3);for(let h=0;h<e;h++)for(let m=0;m<t;m++){let d=h*(t+1)+m,f=d+t+1;r.push(d,d+1,f+1,d,f+1,f)}for(let h=0;h<=e;h++)for(let m=0;m<=t;m++){let d=m/t*6.2832,f=Math.max(0,Math.sin(d)),u=.55+.45*Math.abs(Math.sin(h*.9)),p=.75+.35*qn(d,h*.3,2);o.set([(.2+.2*f)*u*p,(.055+.1*f)*u*p,(.045+.06*f)*u*p],(h*(t+1)+m)*3)}i.setAttribute("position",new ee(new Float32Array(n*3),3)),i.setAttribute("normal",new ee(new Float32Array(n*3),3)),i.setAttribute("color",new ee(o,3)),i.setIndex(r),this.tube=new ut(i,this.mat({roughness:.32,clearcoat:.8,clearcoatRoughness:.25,side:Ue})),this.root.add(this.tube);let a=this.mat({roughness:.4,clearcoat:.6,side:Ue}),l=new ut(Fe(new ze(.115,20,12).scale(1,.55,1),()=>[.05,.002,.004]),a);l.position.y=-.02,this.body.add(l);let c=(h,m,d,f,u)=>Array.from({length:d},(p,g)=>{let x=g/d*6.2832,_=new gs(u,f,6);_.rotateX(.5),_.rotateY(0),_.translate(0,f*.3,0),_.rotateZ(0);let b=new Bt().makeRotationY(x);return _.translate(0,m,h),_.applyMatrix4(b),Fe(_,()=>[.72,.62,.42])});this.body.add(new ut(ai([...c(.108,.02,18,.085,.013),...c(.078,0,13,.07,.011),...c(.048,-.01,8,.05,.009)]),a)),this.petal=Array.from({length:5},(h,m)=>{let d=new Dt,f=new Dt;d.rotation.y=m/5*6.2832,f.position.z=.125;let u=sn(.082,.1,.03,.07,0,(g,x,_)=>_<0?[.34,.05,.05]:[.24,.075,.055],.05,2),p=[-.045,-.015,.015,.045].map(g=>{let x=new gs(.009,.05,5);return x.rotateX(-1.2),x.translate(g,.11-Math.abs(g)*.5,-.035),Fe(x,()=>[.75,.66,.46])});return f.add(new ut(ai([u,...p]),a)),d.add(f),this.body.add(d),f}),this.end()}set(t,e){this.basis(t);let n=t.J,i=this.tube.geometry,r=i.attributes.position,o=i.attributes.normal,a=this.NA,l=this.NL,c=new cr(n.map(Wn)),h=t.WR,m=new P(...t.r),d=new P,f=new P,u=new P,p=new P,g=null;for(let x=0;x<=l;x++){let _=x/l;c.getPoint(_,d),c.getTangent(_,f),u.copy(g||m).addScaledVector(f,-f.dot(g||m)).normalize(),g=u.clone(),p.copy(f).cross(u);let b=_*8,M=Math.min(7,b|0),T=(h[M]+(h[M+1]-h[M])*(b-M))*t.s*(1+.09*Math.abs(Math.sin(x*.9))+.03*Math.sin(t.t*5-x*.5));for(let S=0;S<=a;S++){let v=S/a*6.2832,y=Math.cos(v),C=Math.sin(v),w=x*(a+1)+S,I=u.x*y+p.x*C,N=u.y*y+p.y*C,L=u.z*y+p.z*C;r.setXYZ(w,d.x+I*T,d.y+N*T,d.z+L*T),o.setXYZ(w,I,N,L)}}r.needsUpdate=o.needsUpdate=!0;for(let x of this.petal)x.rotation.x=-.6+1.6*Math.max(.05,t.mouth);this.red(e)}},xc=class extends rs{constructor(){super(1);let t=(a,l,c)=>{let h=.6+.5*Math.abs(qn(a,l,c)),m=Math.abs(l)>.75?.45:1;return c>-.1?[.1*h*m,.026*h*m,.012*h*m]:[.3*h,.14*h,.045*h]},e=sn(.082,.078,.036,0,0,t,.05,3),n=this.mat({roughness:.28,clearcoat:1,clearcoatRoughness:.15});this.seg=new In(e,n,13),this.root.add(this.seg),this.l1=this.bone(22,.016,.013,.01,[.42,.17,.03],{roughness:.3,clearcoat:.9}),this.l2=this.bone(22,.01,.008,.003,[.55,.26,.05],{roughness:.3,clearcoat:.9});let i=a=>_n([[.03*a,.04,-.012,.02],[.075*a,.09,-.02,.017],[.06*a,.15,-.024,.01],[.014*a,.175,-.024,.001]],8,[.05,.012,.006]),r=a=>_n([[.03*a,.05,.02,.007],[.1*a,.16,.07,.005],[.2*a,.24,.05,.004],[.27*a,.34,-.01,.001]],6,[.4,.16,.03]);this.body.add(new ut(ai([sn(.078,.075,.042,.01,0,t,.05,3),i(-1),i(1),r(-1),r(1)]),n));let o=new Je({color:16752656,toneMapped:!1});for(let a of[-1,1])for(let l of[0,1]){let c=new ut(new ze(.01-l*.003,8,6),o);c.position.set((.045+l*.014)*a,.055-l*.012,.024),this.body.add(c)}this.end()}set(t,e){this.basis(t),this.s=t.s;let n=t.J;for(let i=0;i<13;i++){let r=Wn(n[Math.max(0,i-1)]),o=Wn(n[Math.min(12,i+1)]),a=r.sub(o).normalize(),l=new P(0,0,t.up*(t.dead?-1:1)),c=a.clone().cross(l).normalize();l.copy(c).cross(a);let h=t.s*(i?1-i*.022:.001);Ir.makeBasis(c,a,l),Ir.scale(new P(h,h,h)),Ir.setPosition(...n[i]),this.seg.setMatrixAt(i,Ir)}this.seg.instanceMatrix.needsUpdate=!0,t.legs.forEach((i,r)=>{this.put(this.l1,r,i[0],i[1]),this.put(this.l2,r,i[1],i[2])}),this.red(e)}},_c=class extends rs{constructor(){super(1);let t=this.NA=28,e=this.NL=22,n=(t+1)*(e+1),i=new re,r=[];for(let p=0;p<e;p++)for(let g=0;g<t;g++){let x=p*(t+1)+g,_=x+t+1;p>e*.62&&(g*7+p*3)%11<(p-e*.62)*.9||r.push(x,x+1,_+1,x,_+1,_)}i.setAttribute("position",new ee(new Float32Array(n*3),3)),i.setAttribute("color",new ee(new Float32Array(n*4),4)),i.setIndex(r),i.computeVertexNormals(),this.cloth=new ut(i,this.mat({roughness:.95,clearcoat:0,side:Ue,transparent:!0,depthWrite:!0})),this.root.add(this.cloth);let o=this.mat({roughness:.75,clearcoat:.1,transparent:!0}),a=(p,g,x)=>{let _=Math.min(Math.hypot((Math.abs(p)-.38)/.26,(x-.12)/.24),2),b=Math.hypot(p/.24,(x+.52)/.3),M=.36+.06*qn(p,g,x);return g>.2&&(_<1||b<1)?[.004,.003,.004]:[M*.95,M,M*.93]},l=sn(.082,.098,.13,0,0,a,.03,5),c=l.attributes.position;for(let p=0;p<c.count;p++){let g=c.getX(p)/.082,x=c.getY(p),_=c.getZ(p)/.13;if(x>.02){let b=Math.hypot((Math.abs(g)-.38)/.28,(_-.12)/.26),M=Math.hypot(g/.26,(_+.52)/.32);c.setY(p,x-.045*Math.max(0,1-b)-.05*Math.max(0,1-M))}}l.computeVertexNormals(),this.face=new Dt,this.face.add(new ut(l,o));let h=new Je({color:12577023,toneMapped:!1,transparent:!0});this.em=h;for(let p of[-1,1]){let g=new ut(new ze(.0085,8,6),h);g.position.set(.031*p,.062,.016),this.face.add(g)}let m=[],d=Math.random;for(let p=0;p<420;p++){let g=d()*6.2832,x=Math.abs(Math.sin(g))*.3+.7;if(Math.sin(g)>.15)continue;let _=Math.cos(g)*.084*x,b=Math.sin(g)*.09-.005,M=.015+d()*.085,T=.35+d()*.35;for(let S=0;S<5;S++){let v=_*(1+.12*d())+(d()-.5)*.02,y=b*1.05-.008+(d()-.5)*.02,C=M-T/5;m.push(_,b,M,v,y,C),_=v,b=y,M=C}}let f=new re;f.setAttribute("position",new Ht(m,3)),this.face.add(new Ji(f,new Li({color:723468,transparent:!0,opacity:.9}))),this.root.add(this.face);let u=[.24,.26,.25];this.arm=this.bone(4,.034,.026,.018,u,{roughness:.8,transparent:!0}),this.fin=this.bone(10,.009,.007,.002,u,{roughness:.8,transparent:!0}),this.end()}set(t,e){this.basis(t);let n=t.J,i=t.w,r=t.s,o=this.NA,a=this.NL,l=this.cloth.geometry,c=l.attributes.position,h=l.attributes.color,m=t.t;this.face.position.set(...n[0]),this.face.scale.set(r,r,r*(1+.25*t.wail)),this.face.quaternion.copy(this.body.quaternion);for(let d=0;d<=a;d++){let f=d/a,u=1.5-1.32*f,p=.07+.13*Math.min(1,f*5)+.13*f*f,g=-.24*f*f;for(let x=0;x<=o;x++){let _=x/o*6.2832,b=1+(.1+.24*f)*Math.sin(_*7+1.3*Math.sin(f*4+m))+.1*f*Math.sin(_*3-m*2.4+f*6),M=i(Math.cos(_)*p*1.15*b+.06*f*Math.sin(m*1.5),Math.sin(_)*p*.8*b+g-.05*f*Math.sin(m*2.1+f*3),u+.02*Math.sin(_*5+m)),T=d*(o+1)+x,S=.2+.13*Math.sin(_*7+1.3*Math.sin(f*4+m))-.08*f;c.setXYZ(T,...M),h.setXYZW(T,S*.92,S,S*.97,(f>.6?1-(f-.6)*2.1:1)*.92*t.fade)}}c.needsUpdate=h.needsUpdate=!0,l.computeVertexNormals(),[4,7].forEach((d,f)=>{this.put(this.arm,f*2,n[d],n[d+1]),this.put(this.arm,f*2+1,n[d+1],n[d+2]);let u=Wn(n[d+2]).sub(Wn(n[d+1])).normalize();for(let p=0;p<5;p++){let g=(p-2)*.028,x=[0,1,2].map(_=>n[d+2][_]+u.getComponent(_)*.13*r+t.r[_]*g*r*1.5-t.u[_]*.03*r);this.put(this.fin,f*5+p,n[d+2],x)}});for(let d of this.mats)d.opacity=t.fade;this.em.opacity=t.fade,this.red(e)}},vc=class extends rs{constructor(){super(1);let t=(d,f,u)=>{let p=Math.hypot((Math.abs(d)-.4)/.27,(u+.02)/.25),g=Math.hypot(d/.13,(u+.34)/.16),x=.42+.12*qn(d*1.5,f,u*1.5);return f>.15&&(p<1||g<1)?[.02,.004,.002]:[x,x*.78,x*.5]},e=sn(.105,.135,.13,0,.02,t,.035,5),n=e.attributes.position;for(let d=0;d<n.count;d++){let f=n.getX(d),u=n.getY(d),p=n.getZ(d),g=f/.105,x=(p-.02)/.13;if(u>0){let _=Math.hypot((Math.abs(g)-.4)/.29,(x+.02)/.27),b=Math.hypot(g/.15,(x+.34)/.18);u-=.05*Math.max(0,1-_)+.03*Math.max(0,1-b),x<-.45&&(f*=.78)}n.setXYZ(d,f,u,p)}e.computeVertexNormals();let i=this.mat({roughness:.6,clearcoat:.1}),r=(d,f)=>Array.from({length:9},(u,p)=>{let g=(p-4)*.19,x=new cn(.013,.012,.024);return x.rotateZ(-g),x.translate(Math.sin(g)*.072,Math.cos(g)*.082+.012,d+f),Fe(x,()=>[.55,.45,.26])});this.body.add(new ut(ai([e,...r(-.1,0)]),i)),this.jaw=new Dt,this.jaw.position.set(0,-.02,-.075);let o=_n([[-.075,-.02,.03,.014],[-.075,.02,-.02,.016],[-.045,.085,-.045,.018],[0,.108,-.05,.019],[.045,.085,-.045,.018],[.075,.02,-.02,.016],[.075,-.02,.03,.014]],9,[.36,.27,.16]);this.jaw.add(new ut(ai([o,...r(-.015,0).map(d=>d.translate(0,.012,-.01))]),i)),this.body.add(this.jaw);let a=new Je({color:16752672,toneMapped:!1});for(let d of[-1,1]){let f=new ut(new ze(.017,10,8),a);f.position.set(.04*d,.085,.018),this.body.add(f)}let l=document.createElement("canvas");l.width=l.height=64;let c=l.getContext("2d"),h=c.createRadialGradient(32,36,0,32,32,32);h.addColorStop(0,"rgba(255,220,130,.9)"),h.addColorStop(.35,"rgba(255,130,30,.55)"),h.addColorStop(1,"rgba(180,20,0,0)"),c.fillStyle=h,c.fillRect(0,0,64,64);let m=new An(l);this.fl=Array.from({length:16},()=>{let d=new no(new sr({map:m,blending:Ms,depthWrite:!1,toneMapped:!1,transparent:!0}));return this.root.add(d),d}),this.end()}set(t,e){this.basis(t),this.jaw.rotation.x=-.7*t.mouth,this.fl.forEach((n,i)=>{let r=(t.t*1.6+i/16)%1,o=i*2.4+t.t*2,a=.09*(1-r*.6)*t.s;n.visible=!t.dead,n.position.set(t.c[0]+Math.cos(o)*a-t.f[0]*(.06+r*.16)*t.s,t.c[1]+Math.sin(o)*a-t.f[1]*(.06+r*.16)*t.s,t.c[2]+(.02+r*.42)*t.s);let l=(.24-.17*r)*t.s;n.scale.set(l,l*1.5,1),n.material.opacity=(1-r)*.85}),this.red(e)}};var Is=Math.PI,yc=(s,t,e)=>new P(s,t,e),qo={wear:0};function Rp(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s),o=new Yt(s),a=27.5,l=(p,g)=>it([[0,-p/2],[a,-p/2],[a,p/2],[0,p/2]],.22,.06,g?[0,1,2,3,4].map(x=>is(1.6+x*5.1,5.4+x*5.1,-.42,.42)):[],1.86,2);for(let p=0;p<8;p++)e.add("steel",xe(l(1.6,p!==6&&p!==2),0,0,-13.5,0,0,p*Is/4),{wear:1.2});e.add("steel",it([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],1.75)),e.add("steel",it([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],-1.75)),e.add("steel",gt(-1.86,1.86,1.72,1.96,-44.2,-41,.05)),e.add("steel",xe(gt(-1.86,1.86,-.12,.12,-2.4,2.4,.05),0,0,0,.98).translate(0,0,-42.9)),e.add("steel",gt(-1.86,1.86,-1.96,-1.74,-41.8,-41,.05)),e.add("steel",ct([[-43.4,.72],[-43.2,.8],[-14,.95]],26),qo),e.add("dark",ct([[-43.44,.4],[-43.42,.4]],18));let c=(p,g)=>{let x=[[-p,-1.7],[p,-1.7]];for(let _=0;_<=12;_++){let b=_/12*Is;x.push([Math.cos(b)*p,g+Math.sin(b)*p])}return x};e.add("steel",ge([[-13.8,c(1.9,.1)],[9.4,c(1.9,.1)],[10.2,c(1.6,0)]]),{wear:1.3}),e.add("dark",gt(-.85,.95,1.9,2.02,-9.4,-3.9,.02));for(let p of[-1,1])e.add("steel",gt(p<0?-1.15:.95,p<0?-.95:1.15,1.8,2.08,-9.7,-3.6,.05));e.add("steel",Ee(-13.4,-1.2,.42,-2.25,2.25)),e.add("steel",gt(-1,1,1.2,2.35,8.6,10.4,.25));for(let p=0;p<3;p++)e.add("steel",gt(-1.94,1.94,-1.2,-1.05,.5+p*2.6,1.6+p*2.6,.04));e.add("steel",gt(-1,1,1.9,2.3,-1.6,1.4,.12)),e.add("steel",it([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],-.52)),e.add("steel",it([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],.52)),e.add("steel",gt(-.8,.8,2.2,2.9,-.5,-.2,.05)),e.add("steel",gt(-.7,.7,1.9,2.4,-39.6,-37.6,.1)),e.add("steel",ct([[-38.8,.13],[-38.4,.13]],10,0,3.1)),e.add("steel",gt(-.13,.13,2.3,3.22,-38.8,-38.5,.03));{let p=ct([[-39.3,1],[-38,1]],26,0,3,!1),g=ct([[-39.3,.84],[-38,.84]],26,0,3,!1);g.index||g.scale(1,1,1),e.add("steel",p,qo),e.add("dark",g,qo)}r.add("wood",ge([[-10.6,ie(-1.9,1.9,-4.6,-1.3,.55)],[-9.6,ie(-2.2,2.2,-5,-1.2,.7)],[3,ie(-2.2,2.2,-5,-1.2,.8)],[7,ie(-2,2,-5.4,-1.3,1)]]),{crease:.9}),o.add("wood",it(p=>{p.moveTo(-6,-1.2),p.quadraticCurveTo(-11,-1.5,-13.6,-3.1),p.lineTo(-37.5,-5.4),p.lineTo(-38.4,-17.2),p.quadraticCurveTo(-24,-11.2,-13.6,-8.9),p.quadraticCurveTo(-9.6,-8.2,-6,-5.3)},4,1.2,[],0,6),{crease:1}),o.add("steel",it([[-37.4,-5.2],[-38.5,-5.2],[-39.4,-17.4],[-38.2,-17.4]],3.6,.15)),e.add("steel",it(p=>{p.moveTo(6,-4.8),p.quadraticCurveTo(5.4,-7.9,1.6,-7.9),p.quadraticCurveTo(-3.4,-7.8,-5,-5.2),p.lineTo(-4.2,-4.9),p.quadraticCurveTo(-2.8,-7.3,1.5,-7.4),p.quadraticCurveTo(4.8,-7.4,5.3,-4.8)},1.3,.1)),e.add("steel",it(p=>{p.moveTo(.4,-4.8),p.lineTo(1.3,-4.8),p.quadraticCurveTo(.7,-5.9,1.4,-6.9),p.lineTo(1,-7),p.quadraticCurveTo(0,-5.9,.4,-4.8)},.6,.1)),e.add("steel",it([[9.8,-4.6],[4.4,-4.6],[4.4,-5.3],[9.8,-5.3]],4.2,.15)),n.add("bright",gt(-.8,.9,1.6,1.95,-9.2,-4.2,.08),qo),n.add("steel",Ee(-8.6,.1,.36,1.6,3.4)),n.add("steel",Ee(-8.6,.1,.62,3.3,4.3),{crease:.8});let h=-9.6;i.add("steel",ct([[-9.9,6.9],[-9.6,7.35],[-4.9,7.35],[-4.6,6.9]],56,0,h),{crease:.4,wear:1.4}),i.add("steel",ct([[-10.35,5.6],[-10.2,5.9],[-9.7,5.9]],48,0,h)),i.add("steel",ct([[-10.9,1.1],[-10.7,1.4],[-10.2,1.4]],28,0,h)),i.add("bright",ct([[-11.1,.5],[-10.8,.6]],20,0,h));for(let p=0;p<6;p++)i.add("steel",xe(gt(-.35,.35,1.9,5.3,-10.42,-10.1,.1),0,0,0,0,0,p*Is/3).translate(0,h,0));i.add("steel",ct([[-4.7,4.4],[-4.35,4.4],[-4.2,4]],44,0,h)),i.add("steel",it([[9,-3.4],[5.4,-3.4],[5.4,-1.2],[9,-1.2]],2.6,.15)),i.add("steel",xe(gt(-.5,.5,-.12,.12,-2.6,2.6,.05),0,h-7.4,-7.2));let m=new Dt;m.add(i.done());let d=ni(s,.49,2.5,.9);d.position.set(0,-.95,-7.2),m.add(d);let f=n.done(),u=o.done();return t.add(e.done(),r.done(),f,m,u),t.userData={slide:f,mag:m,stock:u,magDir:yc(0,-1,0),travel:5.6,muzzle:-45,port:yc(.2,2.2,-6.6),sight:3.22,brass:[.49,2.5]},t}function Ip(s){let t=new Dt,e=new Yt(s),n=new Yt(s),i=new Yt(s),r=new Yt(s);e.add("steel",ct([[-60,.82],[-34,.95],[-33.6,1.25],[-20,1.4]],30),qo),e.add("steel",ct([[-68.4,1.45],[-68,1.55],[-62,1.15],[-60.6,1.1],[-60.2,1.3],[-59,1.3],[-58.8,.9]],30));for(let c=0;c<5;c++)e.add("dark",xe(gt(-.16,.16,1.18,1.48,-67.2,-62.8,.02),0,0,0,0,0,c*Is*.4));e.add("dark",ct([[-68.45,1],[-68.42,1]],22)),e.add("steel",ct([[-50,.95],[-49.6,1.1],[-21,1.1]],26,0,-2.6)),e.add("steel",it([[51,1.1],[47.6,1.1],[47.2,-3.8],[51,-3.8]],2,.25)),e.add("steel",ct([[-52.4,.55],[-50.6,.75],[-50.2,.75]],20,0,-2.6));for(let c=0;c<7;c++)e.add("dark",gt(-1.13,1.13,-2.75,-2.45,-44+c*3.2,-42.4+c*3.2,.05));for(let c of[-1,1])e.add("steel",xe(ct([[0,.5],[2,.62],[17,.45],[17.4,.62],[21.5,.55]],14),c*1.75,-3.6,-45.8,.03,-c*.012)),e.add("steel",xe(gt(-.8,.8,-.18,.18,21,23.4,.08),c*1.6,-4.3,-45.8,.03));e.add("steel",gt(-2.2,2.2,-4.2,-2.6,-46.6,-44.8,.25)),e.add("steel",gt(-.75,.75,.6,2.4,-57.6,-55.6,.15)),e.add("steel",gt(-.14,.14,2.3,4.2,-56.8,-56.4,.04));for(let c of[-1,1])e.add("steel",it([[57.4,2.3],[55.8,2.3],[55.9,4.3],[56.6,4.75],[57.3,4.3]],.2,.05,[],c*.72));e.add("steel",gt(-1.1,1.1,2.6,3.2,-9.4,-3.4,.15)),e.add("steel",it([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],-.52)),e.add("steel",it([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],.52)),e.add("steel",gt(-.88,.88,3.1,3.9,-4.7,-4.3,.05)),e.add("steel",ge([[-21,ie(-2,2,-3.6,1.2,.35)],[8.6,ie(-2,2,-3.6,1.2,.35)],[9.2,ie(-1.8,1.8,-3.3,1,.35)]]),{wear:1.4}),e.add("steel",ge([[-20,ie(-1.9,1.9,1.2,2,[0,0,.5,.5])],[-16.5,ie(-2,2,1.2,2.75,[0,0,.6,.6])],[2.6,ie(-2,2,1.2,2.7,[0,0,.6,.6])],[8.4,ie(-1.8,1.8,1.1,2,[0,0,.6,.6])]]));for(let c of[-1.1,0,1.1])e.add("steel",gt(c-.16,c+.16,2.68,2.9,-15.6,-10.4,.06));e.both("steel",()=>it([[14.8,-1.9],[-5.4,-1.9],[-5.4,-2.5],[14.8,-2.5]],.16,.06,[],2.02));for(let c of[-18.6,-11,-2.4,5.8])for(let h of[-.6,-3])e.add("steel",Ee(c,h,.24,-2.1,2.1));e.add("steel",gt(-3.4,3.4,0,1.25,-14.4,-9.4,.2)),e.add("dark",gt(-3.45,3.45,.3,1,-13.9,-9.9,.03)),e.add("steel",xe(ct([[-.2,.34],[5.2,.34]],14),-2,1.4,-24.2,-Is/2,0,.35)),e.add("poly",xe(ct([[-6,.7],[-5.6,.95],[5.6,.95],[6,.7]],22),-3.9,6.4,-24.6),{crease:.8}),e.add("steel",ct([[-26,1.5],[-25.6,1.75],[-22.6,1.75],[-22.2,1.5]],30)),e.add("poly",it(c=>{c.moveTo(-2.2,-3.4),c.quadraticCurveTo(-3,-6.6,-4.4,-11.6),c.lineTo(-7.9,-10.9),c.quadraticCurveTo(-6.6,-6.4,-6.8,-3.4)},2.5,.6,[],0,5),{crease:.8}),e.add("steel",it(c=>{c.moveTo(4.2,-3.5),c.lineTo(3.8,-6.4),c.lineTo(-2.4,-6.4),c.lineTo(-2.9,-3.5)},1.2,.12,[c=>{c.moveTo(3.6,-3.7),c.lineTo(3.3,-5.9),c.lineTo(-2,-5.9),c.lineTo(-2.3,-3.7)}])),e.add("steel",it(c=>{c.moveTo(.1,-3.4),c.lineTo(1,-3.4),c.quadraticCurveTo(.5,-4.5,1.1,-5.5),c.lineTo(.7,-5.6),c.quadraticCurveTo(-.3,-4.5,.1,-3.4)},.6,.1)),r.add("wood",it(c=>{c.moveTo(-8.8,.8),c.lineTo(-33,-.2),c.lineTo(-34,-1),c.lineTo(-34.4,-12.6),c.lineTo(-32.6,-13.2),c.quadraticCurveTo(-22,-7.6,-8.8,-3.4)},3.4,.7,[c=>{c.moveTo(-15.6,-1.7),c.lineTo(-28.6,-2.2),c.lineTo(-28.8,-7.8),c.quadraticCurveTo(-22,-5,-15.6,-3.8)}],0,5),{crease:.8}),r.add("steel",it([[-33.8,-.6],[-34.8,-.6],[-35.2,-12.8],[-34.2,-12.8]],3.2,.12)),n.add("steel",gt(1.95,2.5,-1.5,-.7,-9.6,-7.2,.12)),n.add("steel",Ee(-8.4,-1.1,.42,2.3,4.6)),n.add("steel",Ee(-8.4,-1.1,.62,4.4,5)),i.add("olive",gt(-3.6,3.4,-15.6,-4.4,-18.6,-4.2,.45),{wear:1.4});for(let c of[-15.2,-11.4,-7.6])i.both("olive",()=>it([[-c-1.2,-14.4],[-c+1.2,-14.4],[-c+1.2,-6],[-c-1.2,-6]],.26,.1,[],3.52));for(let c of[-7.4,-10,-12.6])i.add("olive",gt(-2.8,2.6,c-.5,c+.5,-4.35,-4,.12));i.add("olive",gt(-3.8,3.6,-5.1,-4,-18.9,-3.9,.25)),i.add("steel",gt(-.7,.7,-6.4,-4.6,-4.1,-3.7,.1)),i.add("steel",gt(-1.2,1.2,-4.2,-3.4,-17,-6,.1));let o=new Dt;o.add(i.done());for(let c=0;c<9;c++){let h=c/8,m=ni(s,.62,5.2,1.5);m.position.set(3+1.55*Math.sin(h*Is*.92),-4.6+h*5.2,-9.3),m.rotation.z=h,o.add(m);let d=new ut(new Ke(.7,.7,1.5,14,1,!0),s.steel);d.rotation.x=Is/2,d.position.copy(m.position),d.position.z-=2.6,o.add(d)}let a=n.done(),l=r.done();return t.add(e.done(),a,o,l),t.userData={slide:a,mag:o,stock:l,magDir:yc(.12,-1,0),travel:7.5,muzzle:-68.6,port:yc(-2.2,.2,-11),sight:4.3,brass:[.62,5.2]},t}var He=s=>s<=0?0:s>=1?1:s*s*(3-2*s),an=(s,t,e)=>s+(t-s)*e,pv={pistol:{hip:[6.2,-7,-27.5,.15,.165,.03],aim:[0,0,-29]},rifle:{hip:[8.6,-9.6,-25,.1,.125,.05],aim:[0,0,-19.5]},sniper:{hip:[9.4,-11.6,-27,.1,.11,.05],aim:[0,0,-20]},heavy:{hip:[11.4,-13.6,-31,.1,.11,.05],aim:[0,0,-22]},flint:{hip:[7.4,-7.6,-34,.13,.17,.04],aim:[0,0,-34]},revolver:{hip:[6.6,-7.2,-30,.14,.17,.03],aim:[0,0,-31]},bow:{hip:[8.6,-10.4,-29,.1,.12,.04],aim:[0,0,-18]},ppsh:{hip:[8.8,-9.4,-26,.1,.125,.05],aim:[0,0,-21]},pkm:{hip:[10.4,-11.4,-29,.1,.115,.04],aim:[0,0,-22]},rocket:{hip:[9.6,-6.4,-34,.05,.11,.02],aim:[4.6,0,-24]},knife:{hip:[8.2,-8.4,-27,.55,.5,-.35],aim:[6,-7,-26]}},Pp={pistol:10.8,rifle:7.5,sniper:7,heavy:7.5,revolver:7,flint:3.5,bow:4,ppsh:7,pkm:7.5,rocket:2.2},mv={pistol:[1,85,10,1700],rifle:[.5,55,13,1700],sniper:[1.7,130,20,3e3],heavy:[2.8,190,32,5200],flint:[1.9,170,17,2400],revolver:[1.6,120,15,2300],bow:[.35,90,0,0],ppsh:[.42,40,12,1700],pkm:[.8,60,18,2900],rocket:[1.8,260,24,5200],knife:[0,90,0,0]},du={pistol:$f,rifle:Qf,sniper:np,heavy:ip,flint:sp,revolver:rp,bow:op,rocket:ap,knife:lp,ppsh:Rp,pkm:Ip},fu=class{constructor(t){this.r=new sc({canvas:t,alpha:!0,antialias:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!window.GUNS3D_SOFT});let e=this.r;e.toneMapping=wo,e.setClearColor(0,0);let n=this.s=new kn,i=new Mr(e);n.environment=i.fromScene(new ac,.03).texture,i.dispose(),this.sun=new fr(16774374,2),this.sun.position.set(-18,40,22),n.add(this.sun),this.fire=new Fi(16757850,0,140,1.4),n.add(this.fire),this.c=new Ye(42,2,1,400);let r=this.m=Kf((window.ARSENAL&&ARSENAL.level?ARSENAL.level()<2:(navigator.deviceMemory||4)<4)?256:512);this.g={},this.home={},this.shells=[],e.debug.onShaderError=(o,a,l,c)=>{this.broken="\u0448\u0435\u0439\u0434\u0435\u0440: "+String(o.getProgramInfoLog(a)||o.getShaderInfoLog(c)||o.getShaderInfoLog(l)||"").slice(0,160)},this.flash=this.spark(),n.add(this.flash),this.arms=new dc(this,n),this.w3=new kn,this.w3.environment=n.environment,this.wl=new fr(16774374,2.2),this.wl.position.set(1,2,6),this.w3.add(this.wl),this.fx=new cc(e,this.w3),this.wc=new Ye(50,2,.05,120),this.nades={hand:[],gl:[],rocket:[]},e.autoClear=!1,e.localClippingEnabled=!0,this.floor=new wn(new P(0,0,1),0),this.foes={},this.covers=[],this.holes=[],this.byId=new Map,this.aim=0,this.roll=0,this.last=0,this.shot=-1e9,this.ammo=-1,this.px=0,this.slow=0,this.n=0}gun(t){if(this.g[t])return this.g[t];let e=du[t](this.m),n=e.userData;if(n.stock&&(n.stock.visible=!1),e.rotation.order="YXZ",this.g[t]=e,this.home[t]=n.mag.position.clone(),this.s.add(e),["pistol","rifle","sniper","ppsh"].includes(t)){let i=t==="sniper"?17:13,r=t==="sniper"?2:1.75,o=n.sil=new ut(new Ke(r,r,i,24).rotateX(Math.PI/2),new we({color:1513756,roughness:.55,metalness:.7})),a=new ut(new Ke(r*.36,r*.36,.2,16).rotateX(Math.PI/2),new Je({color:0}));a.position.z=-i/2-.02,o.add(a);for(let l of[-.36,.36]){let c=new ut(new gi(r,.14,6,24),o.material);c.position.z=l*i,o.add(c)}o.position.set(0,0,n.muzzle-i/2+1.5),o.visible=!1,e.add(o),n.silL=i-1.5}if(t==="rifle"&&(n.gl=cp(this.m),n.gl.visible=!1,e.add(n.gl)),n.brass)for(let i=0;i<(t==="rifle"?6:t==="ppsh"||t==="pkm"?8:2);i++){let r=ni(this.m,...n.brass);r.visible=!1,r.userData={k:t,t:9},this.s.add(r),this.shells.push(r)}return this.r.compile(this.s,this.c),e.visible=!1,e}shell(){return au(this.m)}nadeModel(){return ru(this.m)}brass44(){return ni(this.m,.55,3.2)}horn(){let t=new Dt,e=new we({color:5978652,roughness:.55}),n=new ut(new go([[0,-5],[1.6,-4.8],[2.1,-3],[1.9,0],[1.2,3],[.45,5.4],[.45,6.2],[0,6.2]].map(([o,a])=>new rt(o,a)),22),e),i=new ut(new Ke(.62,.62,.5,18),new we({color:11570492,metalness:.9,roughness:.35}));i.position.y=5.2,t.add(n,i),t.rotation.x=Math.PI;let r=new Dt;return r.add(t),r}worldGun(t){let e=this.wg=this.wg||{};if(!e[t]){let r=this.gun(t),o=r.userData,a=new Bt,l=[],c=[],h=[],m=new P,d=new jt,f=new Bt;r.updateMatrixWorld(!0),a.copy(r.matrixWorld).invert();let u=_=>{if(_.userData.avg)return _.userData.avg;let b=_.map&&_.map.image&&_.map.image.data,M=_.color.clone();if(b){let T=0,S=0,v=0,y=0;for(let C=0;C<b.length;C+=388)T+=b[C],S+=b[C+1],v+=b[C+2],y++;M.multiply(new Xt().setRGB(T/y/255,S/y/255,v/y/255,Ne))}return _.userData.avg=M},p=new Set([o.sil,o.gl]),g=_=>{if(p.has(_)||_.name==="hand")return;let b=_.geometry&&_.geometry.attributes,M=_.material;if(b&&b.position&&!M.transparent){let T=u(M),S=_.geometry.index,v=S?S.count:b.position.count;f.multiplyMatrices(a,_.matrixWorld),d.getNormalMatrix(f);for(let y=0;y<v;y++){let C=S?S.getX(y):y;m.fromBufferAttribute(b.position,C).applyMatrix4(f),l.push(m.x,m.y,m.z),m.fromBufferAttribute(b.normal,C).applyMatrix3(d).normalize(),c.push(m.x,m.y,m.z),h.push(T.r*(b.color?b.color.getX(C):1),T.g*(b.color?b.color.getY(C):1),T.b*(b.color?b.color.getZ(C):1))}}_.children.forEach(g)};g(r);let x=new re;x.setAttribute("position",new Ht(l,3)),x.setAttribute("normal",new Ht(c,3)),x.setAttribute("color",new Ht(h,3)),e[t]=x}let n=new ut(e[t],this.wgm=this.wgm||new we({vertexColors:!0,roughness:.48,metalness:.55}));n.frustumCulled=!1;let i=new Dt;return i.add(n),i}prep(t){let e=t.filter(i=>du[i]),n=()=>{e.length?(this.gun(e.shift()),setTimeout(n,30)):this.nade(0)};n()}nade(t,e="hand"){let n=this.nades[e];for(;n.length<=t;){let i=n.length?n[0].clone():(e==="hand"?ru:e==="gl"?au:ou)(this.m);i.scale.setScalar(e==="rocket"?.013:.019),i.visible=!1,this.w3.add(i),n.push(i),n.length===1&&this.r.compile(this.w3,this.wc)}return n[t]}async prepFoes(){if(this.foesOk)return;let t=(i,r)=>{let o=document.createElement("canvas");o.width=o.height=128;let a=o.getContext("2d"),l=a.createRadialGradient(64,64,0,64,64,64);r.forEach(([h,m])=>l.addColorStop(h,m)),a.fillStyle=l,a.beginPath();for(let h=0;h<=40;h++){let m=h/40*Math.PI*2,d=i?52+Math.sin(m*5)*5+Math.sin(m*9+1)*6:64;a.lineTo(64+Math.cos(m)*d,64+Math.sin(m)*d)}a.fill();let c=new An(o);return c.colorSpace=Ne,new Je({map:c,transparent:!0,depthWrite:!1,toneMapped:!1})},e=t(1,[[0,"#050302"],[.7,"#080504"],[.86,"#2a1e14"],[1,"#3a2c1c"]]),n=t(0,[[0,"rgba(0,0,0,.62)"],[.5,"rgba(0,0,0,.4)"],[1,"rgba(0,0,0,0)"]]);for(let i=0;i<12;i++){let r=new ut(new mn(1.3,1.3),i<6?e.clone():n.clone());r.position.z=i<6?.004:.006,r.material.clippingPlanes=r.cut=this.cuts(),r.renderOrder=-1,r.visible=!1,this.w3.add(r),this.holes.push(r)}for(let i of["zombie","monster","soldier"]){let r=await Mp(i);this.bodies=this.bodies||{},this.bodies[i]=r,this.foes[i]=[];for(let o=0;o<2;o++)this.body(i);await new Promise(o=>setTimeout(o,20))}for(let i=0;i<4;i++){let r=bp();r.material.clippingPlanes=r.cut=this.cuts(),r.visible=!1,this.w3.add(r),this.covers.push(r)}this.bodies.brute=this.bodies.zombie,this.foes.brute=[],this.body("brute"),this.wild={toad:[],crawl:[],bat:[],ptero:[],worm:[],centi:[],ghost:[],skull:[]};for(let i in this.wild)this.beast(i),await new Promise(r=>setTimeout(r,10));this.gen=Cp(),this.w3.add(this.gen),this.loot={med:[uu("med")],ammo:[uu("ammo")]};for(let i in this.loot)this.loot[i][0].visible=!1,this.w3.add(this.loot[i][0]);this.spider=new Wo,this.w3.add(this.casts(this.spider.root)),this.w3.environmentRotation.x=Math.PI/2,this.spider.root.visible=!0;for(let i in this.foes)this.foes[i][0].root.visible=!0;for(let i in this.wild)this.wild[i][0].root.visible=!0;for(let i of["toad","bat","crawl","centi","worm","skull","ghost"])this.beast(i).root.visible=!0,await new Promise(r=>setTimeout(r,10));for(let i in this.nades)this.nade(0,i).visible=!0;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!0;this.gen.visible=!0;for(let i in this.loot)this.loot[i][0].visible=!0;try{this.warm()}catch(i){console.warn("\u043F\u0440\u043E\u0433\u0440\u0435\u0432: "+i)}for(let i in this.nades)for(let r of this.nades[i])r.visible=!1;for(let i of[this.holes,this.covers])for(let r of i)r.visible=!1;for(let i in this.loot)this.loot[i][0].visible=!1;for(let i in this.wild)for(let r of this.wild[i])r.root.visible=!1;this.gen.visible=!1,this.props=!0;for(let i in this.foes)this.foes[i][0].root.visible=!1;this.spider.root.visible=!1,this.foesOk=!0}warm(){let t=this.wc;t.aspect=1,t.position.set(0,0,1.4),t.up.set(0,0,1),t.lookAt(0,3,1),t.updateProjectionMatrix(),this.fx.warm(t),this.r.clear();let e=this.flash,n=e.visible,i=this.shells.map(a=>a.visible);e.visible=!0;let r=[],o=this.arms&&this.arms.R?[this.arms.R,this.arms.L]:[];for(let a of o)a.visible=!0,a.traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of window.ARSENAL&&ARSENAL.kit||[])du[a]&&this.gun(a);for(let a in this.g)this.g[a].visible=!0,this.g[a].traverse(l=>{l.frustumCulled&&(l.frustumCulled=!1,r.push(l))});for(let a of this.shells)a.visible=!0,a.frustumCulled=!1;this.r.render(this.s,this.c);for(let a of r)a.frustumCulled=!0;for(let a in this.g)this.g[a].visible=!1;e.visible=n,this.shells.forEach((a,l)=>{a.visible=i[l]}),this.r.clear()}body(t){let e=t==="brute"?new mc(this.bodies[t]):new Rr(t,this.bodies[t]);return e.mat.clippingPlanes=e.o.material[1].clippingPlanes=e.cut=this.cuts(),e.st&&(e.st.clippingPlanes=e.glow.clippingPlanes=e.cut),this.w3.add(this.casts(e.root)),this.foes[t].push(e),e}beast(t){let e=t==="toad"?new fc:t==="crawl"?new Wo(.42,1):t==="worm"?new gc:t==="centi"?new xc:t==="ghost"?new _c:t==="skull"?new vc:new pc(t);return e.cut&&(e.pl=this.cuts(),e.cut(e.pl)),this.w3.add(this.casts(e.root)),this.wild[t].push(e),e}drawProps(t){let e=t.on&&t.gen?t.gen():null;if(this.gen.visible=!!e,e){this.gen.position.set(e.x,e.y,0),this.gen.rotation.z=Math.atan2(e.y,e.x)+Math.PI/2+.35;let i=e.hp>0,r=i?.0025:0;this.gen.body.position.set((Math.random()-.5)*r,0,(Math.random()-.5)*r),this.gen.lamp.material.color.setHex(i?e.hp>e.max*.3?4259680:16724e3:2101264),this.gen.body.material.color.setScalar(i?1:.35)}let n={med:0,ammo:0};for(let i of t.on&&t.loot?t.loot:[]){let r=this.loot[i.k],o=n[i.k]++;if(!r[o]){if(o>5)continue;r.push(r[0].clone()),this.w3.add(r[o])}let a=r[o],l=14-(t.T-i.t);a.visible=l>3||t.T*5%1>.4,a.position.set(i.x,i.y,.2+.03*Math.sin(t.T*3+i.id)),a.rotation.z=Math.atan2(i.y,i.x)+Math.PI/2+.5*Math.sin(t.T*1.2+i.id)}for(let i in n)for(let r=n[i];r<this.loot[i].length;r++)this.loot[i][r].visible=!1}cuts(){return Array.from({length:5},()=>new wn(new P(0,0,1),1e3))}cutBy(t,e,n){t[0].normal.set(0,0,1),t[0].constant=-e;for(let i=0;i<4;i++){let r=t[i+1];n?(r.normal.set(...n.pl[i]),r.constant=-1.4*n.pl[i][2]):(r.normal.set(0,0,1),r.constant=1e3)}}drawFoes(t){this.drawProps(t);let e=new Set,n={toad:0,crawl:0,bat:0,ptero:0,worm:0,centi:0,ghost:0,skull:0},i=0,r=0,o=6;for(let a of this.holes)a.visible=!1;for(let a of this.covers)a.visible=!1;this.spider.root.visible=!1;for(let a of t.on?t.foes:[]){if(a.kind==="spider"){a.Q&&this.spider.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2));continue}if(this.wild[a.kind]){if(!a.Q)continue;let f=this.wild[a.kind],u=f[n[a.kind]]||(f.length<8?this.beast(a.kind):null);if(!u)continue;n[a.kind]++,u.set(a.Q,Math.max(0,1-(t.T-a.flinch)/.2)),u.pl&&this.cutBy(u.pl,a.far||a.kind==="worm"||a.s==="rise"&&!a.roof?a.base||0:-9,a.far?t.win:null);let p=this.holes[o];if(o<12&&!a.roof){o++;let g=Math.max(0,a.z),x=a.kind==="ptero"?1.6:.62;p.visible=!0,p.position.set(a.x,a.y,(a.base||0)+.006),this.cutBy(p.cut,-9,a.far?t.win:null),p.material.opacity=(this.shadowNow?.35:.75)*Math.max(.12,1-g/3.2)*Math.max(0,1-(a.sink||0)*3),p.scale.setScalar(x*(a.k||1))}continue}if(!a.P)continue;let l=this.byId.get(a.id);if(!l||!l.root){if(l=this.foes[a.kind].find(f=>!e.has(f)&&![...this.byId.entries()].some(([u,p])=>p===f&&t.foes.some(g=>g.id===u))),!l&&this.foes[a.kind].length<6&&(l=this.body(a.kind)),!l)continue;this.byId.set(a.id,l),l.tone.value.setScalar(a.tone),a.kind==="soldier"&&l.arm(this.worldGun(a.gun),Sp[a.gun])}e.add(l),l.root.visible=!0,l.hurt.value=a.kind==="brute"?Math.max(0,1-(t.T-a.flinch)/.2)*(t.WD.open(a)?.6:0):Math.max(0,1-(t.T-a.t0)/.2)*(a.s==="hurt"?.55:0),l.tilt=a.s==="die"?-1.2*Math.min(1,t.T-a.t0):-.05*a.kick;let c=a.k||1,h=a.base||0,m=a.far?t.win:null;if(l.set(a.P,a.x,a.y,h-(a.sink||0),a.yaw),l.root.scale.setScalar(c),this.cutBy(l.cut,h,m),l.look&&l.look(t.T,t.WD.open(a)),a.kind==="soldier"){let f=this.covers[i++];if(f){let u=[-a.x/(a.r||1),-a.y/(a.r||1)],p=a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur):a.s==="die"?Math.max(0,1-(a.sink||0)*3):1;f.visible=!0,f.position.set(a.x+u[0]*.62*c,a.y+u[1]*.62*c,h-.9*c*(1-p*p*(3-2*p))),f.scale.setScalar(c),this.cutBy(f.cut,h,m),f.rotation.z=Math.atan2(u[1],u[0])-Math.PI/2}}else{a.s==="rise"&&(a.hole=[a.x,a.y,t.T,h]);let f=a.hole?a.s==="rise"?Math.min(1,(t.T-a.t0)/a.dur*4):Math.max(0,1-(t.T-a.hole[2])/2.5):0,u=this.holes[r];f>0&&r<6&&(r++,u.visible=!0,u.position.x=a.hole[0],u.position.y=a.hole[1],u.rotation.z=a.id,u.material.opacity=f,u.scale.setScalar((.5+.5*f)*c),u.position.z=a.hole[3]+.004,this.cutBy(u.cut,-9,m))}let d=this.holes[o];o<12&&a.s!=="rise"&&(o++,d.visible=!0,d.position.x=a.x,d.position.y=a.y,d.position.z=h+.006,this.cutBy(d.cut,-9,m),d.material.opacity=(this.shadowNow?.45:.9)*Math.max(0,1-(a.sink||0)*3),d.scale.setScalar((a.kind==="monster"||a.s==="die"?1.25:.8)*c))}for(let a in n)for(let l=n[a];l<this.wild[a].length;l++)this.wild[a][l].root.visible=!1;for(let a in this.foes)for(let l of this.foes[a])e.has(l)||(l.root.visible=!1);for(let a of[...this.byId.keys()])t.foes.some(l=>l.id===a)||this.byId.delete(a)}spark(){let e=document.createElement("canvas");e.width=e.height=192;let n=e.getContext("2d"),i=192/2;n.globalCompositeOperation="lighter";let r=(a,l)=>{let c=n.createRadialGradient(0,0,0,0,0,a);l.forEach(([h,m])=>c.addColorStop(h,m)),n.fillStyle=c,n.fillRect(-a,-a,2*a,2*a)};[[0,.95,.2],[.9,.62,.26],[1.75,.85,.17],[2.7,.55,.3],[3.5,.9,.2],[4.3,.5,.28],[5.3,.75,.22]].forEach(([a,l,c])=>{n.save(),n.translate(i+Math.cos(a)*i*l*.4,i+Math.sin(a)*i*l*.4),n.rotate(a),n.scale(1,c),r(i*l*.58,[[0,"rgba(255,214,130,.75)"],[.35,"rgba(255,150,50,.42)"],[1,"rgba(255,70,0,0)"]]),n.restore()}),n.translate(i,i),r(i*.95,[[0,"rgba(255,170,80,.4)"],[.4,"rgba(255,120,40,.13)"],[1,"rgba(255,80,0,0)"]]),r(i*.36,[[0,"rgba(255,255,245,1)"],[.45,"rgba(255,240,190,.85)"],[1,"rgba(255,190,90,0)"]]);let o=new ut(new mn(1,1),new Je({map:new An(e),transparent:!0,blending:Ms,depthWrite:!1,toneMapped:!1}));return o.visible=!1,o}level(t){if(this.lv===t)return;this.lv=t,this.fx.bloom=t>=2,this.fx.cheap=!1,this.fx.most=[8,10,24,40][t];let e=t>=3;if(!this.floorS){this.shadowOn=e;let n=this.wl;e&&(this.r.shadowMap.enabled=!0,this.r.shadowMap.type=dl,n.castShadow=!0,n.position.set(2.4,3.4,9),n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:1,far:16}),n.shadow.bias=-8e-4,n.shadow.normalBias=.02,n.shadow.radius=5),this.floorS=new ut(new mn(13,13),new xo({opacity:.46})),this.floorS.position.z=.003,this.floorS.receiveShadow=!0,this.floorS.visible=e,this.floorS.renderOrder=-2,this.w3.add(this.floorS)}this.shadowOn&&(this.shadowNow=e,this.floorS.visible=e,this.r.shadowMap.autoUpdate=e)}casts(t){return this.lv<2&&t.traverse(e=>{if(e.isMesh)for(let n of[].concat(e.material))n.clearcoat&&(n.clearcoat=0)}),this.shadowOn&&t.traverse(e=>{e.isMesh&&e.geometry.attributes.position.count>120&&(e.castShadow=!0)}),t}timer(t){let e=this.r.getContext();this.tq===void 0&&(this.tq=e.getExtension("EXT_disjoint_timer_query_webgl2")||null,this.ql=[],this.qn=0);let n=this.tq;if(!n)return;if(t){if(this.qn++%4||this.ql.length>3)return;let r=e.createQuery();e.beginQuery(n.TIME_ELAPSED_EXT,r),this.qo=r;return}this.qo&&(e.endQuery(n.TIME_ELAPSED_EXT),this.ql.push(this.qo),this.qo=null);let i=this.ql[0];if(i&&e.getQueryParameter(i,e.QUERY_RESULT_AVAILABLE)){if(this.ql.shift(),!e.getParameter(n.GPU_DISJOINT_EXT)){let r=e.getQueryParameter(i,e.QUERY_RESULT)/1e6;r>0&&r<400&&(this.gpu=this.gpu?this.gpu+(r-this.gpu)*.15:r)}e.deleteQuery(i)}}size(t,e,n){this.w===t&&this.h===e&&this.d===n||(Object.assign(this,{w:t,h:e,d:n}),this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.c.aspect=t/e,this.c.updateProjectionMatrix())}room(t){let e=this.rc||(this.rc=Object.assign(document.createElement("canvas"),{width:8,height:8})),n=e.getContext("2d",{willReadFrequently:!0});try{n.drawImage(t,0,0,8,8);let i=n.getImageData(0,0,8,8).data,r=0,o=0,a=0;for(let h=0;h<256;h+=4)r+=i[h],o+=i[h+1],a+=i[h+2];let l=(r+o+a)/3/64/255;if(l<.004)return;let c=1/(16320*l);this.want={l:an(.55,1.75,Math.min(1,l*1.35)),c:[an(1,r*c,.35),an(1,o*c,.35),an(1,a*c,.35)]}}catch{}}eject(t,e){let n=this.shells.find(r=>r.userData.k===t&&r.userData.t>.7);if(!n)return;n.userData.t=0,n.visible=!0,n.position.copy(e.localToWorld(e.userData.port.clone())),n.quaternion.copy(e.quaternion);let i=()=>Math.random();n.userData.v=new P(70+i()*35,62+i()*30,14+i()*22),n.userData.w=new P(i()*20,14+i()*22,i()*12)}frame(t){if(this.broken)throw new Error(this.broken);let e=performance.now();this.r.info.autoReset=!1,this.r.info.reset(),this.timer(!0);let n=Math.max(.001,Math.min(.05,(t.now-this.last)/1e3||.016));this.last=t.now;let i=t.shown,r=this.gun(i),o=r.userData,a=pv[i],[l,c,h,m]=mv[i];for(let Y in this.g)this.g[Y].visible=Y===i;this.aim=an(this.aim,t.aiming&&t.reload<0&&t.drop<.05?1:0,1-Math.exp(-n*16));let d=He(this.aim);t.shotAt!==this.shot&&t.shotAt>0&&(this.shot=t.shotAt,this.at=t.now,this.roll=Math.random()-.5,o.brass&&!o.bolt&&this.eject(i,r),this.late=o.bolt,this.flash.rotation.z=Math.random()*6,this.flash.userData.s=.8+Math.random()*.5);let f=t.now-(this.at||-1e9),u=f<30?f/30:Math.exp(-(f-30)/c),p=t.reload,g=(p<0?0:He(p/.14)*(1-He((p-.86)/.14)))+(i==="rifle"&&p<0?He(((t.now-t.glAt)/1e3-.12)/.3)*(1-He(((t.now-t.glAt)/1e3-1.1)/.3))*.8:0),x=1-d*.85,_=t.now/1e3;this.dipTo!==void 0&&(g=this.dipTo);let b=a.hip,M=[a.aim[0],a.aim[1]-o.sight,a.aim[2]],T=Math.sin(_*1.1)*.12*x,S=Math.sin(_*2.2)*.1*x,v=Math.min(1,this.w/this.h/1.75);r.position.set(an(b[0]*v,M[0],d)+T-g*2.4+u*this.roll*.4,an(b[1],M[1],d)+S+g*(Pp[i]===void 0?5:Pp[i])-t.drop*24+u*.35*l,an(b[2],M[2],d)+u*2.6*l-g*2),r.rotation.set(an(b[3],0,d)+u*an(.15,.06,d)*l+g*.34-t.drop*.9,an(b[4],0,d)+u*this.roll*.03+g*.25,an(b[5],0,d)+u*this.roll*.06-g*.55+t.drop*.25);let y=f<28?f/28:f<95?1-(f-28)/67:0,C=i==="pistol"&&(t.ammo===0||p>=0&&this.dry);if(p<0&&(this.dry=t.ammo===0),o.bolt&&(y=0),C&&f>28&&p<.88&&(y=1),p>=0&&!C&&(y=Math.max(y,p>.76&&p<.92?Math.sin((p-.76)/.16*Math.PI):0)),o.bolt){let Y=p>=0?(p-.72)*5e3:f-330,st=He(Y/110)*(1-He((Y-760)/110));o.slide.rotation.z=st*1.05,y=He((Y-100)/200)*(1-He((Y-480)/240)),p<0&&this.late&&Y>260&&Y<700&&(this.late=!1,this.eject(i,r))}o.gl&&(o.gl.visible=!!(t.arms&&t.arms.gl));let w=o.sil&&GUNS[i]&&GUNS[i].sil;if(o.sil&&(o.sil.visible=!!w),o.revolver){let Y=6-t.ammo;this.cyl=an(this.cyl||0,Y*Math.PI/3+(p>=0?p*Math.PI*4:0),1-Math.exp(-n*22)),o.cyl.rotation.z=this.cyl,o.slide.rotation.x=f<40?.1:f<260?an(.1,.62,He((f-60)/200)):.62}else if(o.bow){let Y=p<0?t.ammo>0?1:0:He((p-.25)/.45),st=an(-21,-2.6,Y);o.str.children.forEach(Tt=>{let dt=Tt.userData.x*22.4,Nt=-dt,Ae=st+21.8,Vt=Math.hypot(Nt,Ae,1);Tt.position.set(dt/2,.1,(st-21.8)/2),Tt.scale.set(1,Vt,1),Tt.quaternion.setFromUnitVectors(new P(0,1,0),new P(Nt/Vt,1/Vt,Ae/Vt))})}else if(o.knife){let Y=(t.now-(t.swing||-1e9))/400,st=Y>=0&&Y<1,Tt=st?He(Y/.2)*(1-He((Y-.2)/.16)):0,dt=st?He((Y-.2)/.26)*(1-He((Y-.6)/.4)):0;r.position.x+=Tt*3.5-dt*13,r.position.y+=Tt*5+dt*4.6,r.position.z+=Tt*1.5-dt*10,r.rotation.x+=Tt*.35-dt*.62,r.rotation.y+=dt*.5-Tt*.35,r.rotation.z+=dt*1.15-Tt*.3}else o.flint||(o.slide.position.z=y*o.travel);let I=o.mag,N=0;if(I.visible=!0,o.flint)this.ram(o,p,f,t.ammo);else if(o.bow||o.rocket)I.visible=p<0?t.ammo>0:p>(o.rocket?.4:.74),I.position.copy(this.home[i]),p>=0&&(I.position.z+=(1-He((p-(o.rocket?.4:.74))/.22))*(o.rocket?-46:-20));else if(!(o.revolver||o.knife)){if(I.rotation.set(0,0,0),p>.12&&p<.42){let Y=(p-.12)/.3;N=Y*Y*(i==="pistol"?24:46),I.rotation.set(Y*.5,0,Y*.4),I.visible=Y<.97}else p>=.42&&p<.72&&(N=(1-He((p-.42)/.28))*26);I.position.copy(this.home[i]).addScaledVector(o.magDir,N)}r.updateMatrixWorld(!0);let L=r.localToWorld(new P(0,0,o.muzzle-1)),U=this.flash,B=f<48&&h>0&&!w;U.visible=B,this.fire.intensity=B?m*(1-f/60):0,B&&(U.position.copy(L),U.scale.setScalar(h*U.userData.s*(.7+f/90)*an(1,.6,d)),U.quaternion.copy(this.c.quaternion),U.rotateZ(this.roll*6),this.fire.position.copy(L).add(new P(0,2.5,3)));for(let Y of this.shells){let st=Y.userData;if(st.t>.7){Y.visible=!1;continue}st.t+=n,st.v.y-=380*n,Y.position.addScaledVector(st.v,n),Y.rotation.x+=st.w.x*n,Y.rotation.y+=st.w.y*n,Y.rotation.z+=st.w.z*n}if(t.video&&(!this.want||t.now-this.roomAt>1500&&!this.fx.live)&&(this.roomAt=t.now,this.room(t.video)),this.want){let Y=this.want,st=1-Math.exp(-n*3);this.lit=an(this.lit||1,Y.l,st),this.s.environmentIntensity=this.lit*1.25,this.sun.intensity=this.lit*2,this.sun.color.setRGB(...Y.c)}r.visible=!0,this.arms.frame(i,r,o,t,p,f,n),this.r.clear();let k=t.arms,z=0,$={hand:0,gl:0,rocket:0},X=k&&k.cam&&k.camp&&this.foesOk&&k.camp.on;if(k&&k.cam)for(let Y of k.nades){z++;let st=this.nade($[Y.k||"hand"]++,Y.k||"hand");st.position.set(...Y.at),st.quaternion.set(...Y.q),st.visible=!0}for(let Y in $)for(let st=$[Y];st<this.nades[Y].length;st++)this.nades[Y][st].visible=!1;X?this.drawFoes(k.camp):this.foesOk&&this.drawFoes({foes:[],on:!1});let Q=k&&k.light||{dark:0,torch:0},ht=1-.93*Q.dark,pt=k&&k.cam&&this.fx.step(t.now,n,k,X?k.camp:null,Math.min(1,.3+.45*(this.lit||1))*ht);if(z||X||pt){let Y=k.cam,st=this.wc;st.fov=Math.atan(this.h/2/Y.f)*360/Math.PI,st.aspect=this.w/this.h,st.updateProjectionMatrix(),st.position.set(0,0,Y.eye),st.quaternion.setFromRotationMatrix(new Bt().makeBasis(new P(...Y.right),new P(...Y.up),new P(...Y.fwd).negate())),this.w3.environmentIntensity=(this.lit||1)*1.3*ht,this.wl.intensity=2.2*ht;let Tt=this.fx.spot;Tt.intensity=Q.torch?26:0,Q.torch&&(Tt.position.set(0,0,Y.eye-.12),Tt.target.position.set(Y.fwd[0]*5,Y.fwd[1]*5,Y.eye+Y.fwd[2]*5)),this.r.render(this.w3,st),pt&&this.fx.render(st,this.w*this.d,this.h*this.d),this.r.clearDepth()}ht<1?(this.s.environmentIntensity*=ht+.12,this.sun.intensity*=ht):this.dimmed&&(this.s.environmentIntensity=(this.lit||1)*1.25,this.sun.intensity=(this.lit||1)*2),this.dimmed=ht<1,r.visible=!t.scoped,this.r.render(this.s,this.c);let Ot=L.project(this.c);this.muz=[(Ot.x+1)/2*this.w,(1-Ot.y)/2*this.h],this.timer(!1),this.calls=this.r.info.render.calls,this.tris=this.r.info.render.triangles;let J=performance.now()-e;this.cpu=this.cpu?this.cpu+(J-this.cpu)*.1:J}ram(t,e,n,i){let r=t.mag,o=this.home.flint;r.rotation.set(0,0,0),r.position.copy(o);let a=.95,l=i>0?0:1;if(n<60&&(l=Math.min(1,n/35)),e>=0){l=1-He((e-.92)/.05);let c=He((e-.3)/.08)*(1-He((e-.84)/.07));if(c>0){let h=(e-.4)/.42,m=h>0&&h<1?Math.abs(Math.sin(h*Math.PI*4))*(.55+.45*Math.min(1,h*1.5)):0;r.position.set(0,an(o.y,0,He(c*1.6-.6)),o.z-c*27+m*21)}}t.slide.rotation.x=-l*a+.12,t.friz.rotation.x=-(e>=0&&e<.9||n<5e3&&i===0?1:0)*.9}};function pu(){let s=window.drawGun,t=document.createElement("canvas"),e=window.ARSENAL&&ARSENAL.camp,n=!e&&document.getElementById("boom")||document.getElementById("cam");t.id="gun3d",t.style.cssText="pointer-events:none;display:none",n.after(t);let i,r=0,o=0,a=()=>window.ARSENAL&&ARSENAL.level?ARSENAL.level():2,l=()=>Math.min(window.devicePixelRatio||1,[1,1,1.5,2][a()]),c=1,h=l(),m=16.7,d=0,f=0,u=0,p=_=>{let b=window.ARSENAL||{},M=_-o;if(o&&M>0&&M<250&&(m+=(M-m)*.08),o=_,window.GUNS3D_SOFT||_-d<500)return;d=_;let T=16.7*(b.every||1),S=i.gpu||0,v=(b.heat||0)>=2,y=v?.8:1;if(m>T*1.17||S>14.5*(b.every||1)){if(f=0,c>.61)c=Math.max(.6,c-(m>T*1.5?.2:.1)),m=T;else if(++u>6&&(u=0,b.lower&&b.lower())){if(!i)return;c=1,m=T}}else u=0,c>y?c=y:m<T*1.06&&(!S||S<10.5)&&c<y?++f>7&&(f=0,c=Math.min(y,c+.1)):f=0;let w=Math.round(l()*c*100)/100;w!==h&&(h=w),i.scale=c},g=_=>{console.warn("3D-\u043E\u0440\u0443\u0436\u0438\u0435 \u0432\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E: "+_),window.guns3d="off: "+_,drawGun=s,t.remove(),window.guns3dStop=null;try{i&&i.r.dispose()}catch{}i=null};try{i=new fu(t)}catch(_){g(_.message||_);return}t.addEventListener("webglcontextlost",_=>{_.preventDefault(),g("\u0433\u0440\u0430\u0444\u0438\u043A\u0430 \u0441\u0431\u0440\u043E\u0448\u0435\u043D\u0430")}),i.level(a()),window.guns3d="on",window.guns3dView=i,window.guns3dStop=g;let x=window.ARSENAL;x?i.prep(x.kit):i.prep(["pistol","rifle"]),drawGun=_=>{let b=switchPose(_),M=reloadUntil?Math.max(0,Math.min(1,1-(reloadUntil-_)/GUNS[reloadGun].reload)):-1;r=_,t.style.display&&(t.style.display="",o=0),i.level(a()),i.size(W,H,h);try{i.frame({now:_,gun,shown:b.gun||gun,drop:b.drop,reload:M,aiming,ammo:ammo[b.gun||gun],shotAt:lastShot,arms:window.ARSENAL,swing:window.ARSENAL&&ARSENAL.swing?ARSENAL.swing():0,nadeAt:window.ARSENAL&&ARSENAL.nadeAt?ARSENAL.nadeAt():-1e9,glAt:window.ARSENAL&&ARSENAL.glAt?ARSENAL.glAt():-1e9,scoped:window.ARSENAL&&ARSENAL.scoped,video:window.EYE?window.CAMERA_STILL||null:video.readyState>1?video:null})}catch(T){g(T.message||T);return}p(_)},(function _(b){i&&(b-r>150&&!t.style.display&&(t.style.display="none"),requestAnimationFrame(_))})(0)}/[?&]soft/.test(location.search)&&(window.GUNS3D_SOFT=1);window.guns3dAgain=()=>{window.guns3d==="on"&&(guns3dStop("\u0434\u0440\u0443\u0433\u043E\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C"),pu())};window.guns3dStart=()=>{window.guns3d!=="on"&&pu()};typeof drawGun=="function"&&setTimeout(()=>{window.ARSENAL&&ARSENAL.lite?window.guns3d="off: \u043B\u0451\u0433\u043A\u0430\u044F \u0433\u0440\u0430\u0444\u0438\u043A\u0430":pu()},250);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
