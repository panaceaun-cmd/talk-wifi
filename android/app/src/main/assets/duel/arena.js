(()=>{var sn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var q1=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function X1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Y1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=_o("canvas");return i.style.display="block",i}function Jd(...i){let t="THREE."+i.shift();va?va("log",t,...i):console.log(t,...i)}function im(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=im(i);let t="THREE."+i.shift();if(va)va("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=im(i);let t="THREE."+i.shift();if(va)va("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function yi(...i){let t=i.join(" ");t in Dp||(Dp[t]=!0,$t(...i))}function sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[e&63|128]+kn[e>>8&255]+"-"+kn[e>>16&255]+kn[e>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function ye(i,t,e){return Math.max(t,Math.min(e,i))}function Z1(i,t){return(i%t+t)%t}function ku(i,t,e){return(1-e)*i+e*t}function Bh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kd(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function J1(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Kd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function K1(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=Kd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function j1(){let i={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=ma(s.r),s.g=ma(s.g),s.b=ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xo]:{primaries:t,whitePoint:n,transfer:vo,toXYZ:Np,fromXYZ:Fp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Np,fromXYZ:Fp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Vu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}function $u(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ed(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Er.fromArray(i,r);let o=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),c=t.dot(Er),l=e.dot(Er),h=n.dot(Er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function mx(i,t,e,n,s,r,a,o){let c;if(t.side===Dn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===rr,o),c===null)return null;Jl.copy(o),Jl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Jl);return l<e.near||l>e.far?null:{distance:l,point:Jl.clone(),object:i}}function Kl(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Hl),i.getVertexAttribute("position",c,Wl),i.getVertexAttribute("position",l,ql);let h=mx(i,t,e,n,Hl,Wl,ql,Jp);if(h){let f=new O;bo.getBarycoord(Jp,Hl,Wl,ql,f),s&&(i.getVertexAttribute("uv",o,Xl),i.getVertexAttribute("uv",c,$l),i.getVertexAttribute("uv",l,Yl),h.uv=new ft().addScaledVector(Xl,f.x).addScaledVector($l,f.y).addScaledVector(Yl,f.z)),r&&(i.getVertexAttribute("uv1",o,Xl),i.getVertexAttribute("uv1",c,$l),i.getVertexAttribute("uv1",l,Yl),h.uv1=new ft().addScaledVector(Xl,f.x).addScaledVector($l,f.y).addScaledVector(Yl,f.z)),a&&(i.getVertexAttribute("normal",o,$p),i.getVertexAttribute("normal",c,Yp),i.getVertexAttribute("normal",l,Zp),h.normal=new O().addScaledVector($p,f.x).addScaledVector(Yp,f.y).addScaledVector(Zp,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new O,materialIndex:0};bo.getNormal(Hl,Wl,ql,d.normal),h.face=d,h.barycoord=f}return h}function nc(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ec.fromBufferAttribute(o,s),Cc.fromBufferAttribute(o,r),e.distanceSqToSegment(Ec,Cc,cd,a0)>n)return;cd.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(cd);if(!(l<t.near||l>t.far))return{distance:l,point:a0.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function h0(i,t,e,n,s,r,a){let o=_d.distanceSqToPoint(i);if(o<e){let c=new O;_d.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function jd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function f0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function _x(i,t){let e=1-i;return e*e*t}function yx(i,t){return 2*(1-i)*i*t}function Mx(i,t){return i*i*t}function po(i,t,e,n){return _x(i,t)+yx(i,e)+Mx(i,n)}function bx(i,t){let e=1-i;return e*e*e*t}function Sx(i,t){let e=1-i;return 3*e*e*i*t}function wx(i,t){return 3*(1-i)*i*i*t}function Tx(i,t){return i*i*i*t}function mo(i,t,e,n,s){return bx(i,t)+Sx(i,e)+wx(i,n)+Tx(i,s)}function Ax(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=om(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ix(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let d=e;d<s;d+=e){let p=i[d],u=i[d+1];p<o&&(o=p),u<c&&(c=u),p>h&&(h=p),u>f&&(f=u)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return No(r,a,e,o,c,l,0),a}function om(i,t,e,n,s){let r;if(s===Vx(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=p0(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=p0(a/n|0,i[a],i[a+1],r);return r&&Aa(r,r.next)&&(Oo(r),r=r.next),r}function Lr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Aa(e,e.next)||an(e.prev,e,e.next)===0)){if(Oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function No(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Cx(i,n,s,r):Ex(i)){t.push(c.i,i.i,l.i),Oo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Rx(Lr(i),t),No(i,t,e,n,s,r,2)):a===2&&Px(i,t,e,n,s,r):No(Lr(i),t,e,n,s,r,1);break}}}function Ex(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),p=Math.max(o,c,l),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=f&&u.y<=p&&fo(s,o,r,c,a,l,u.x,u.y)&&an(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Cx(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(o,c,l),u=Math.min(h,f,d),m=Math.max(o,c,l),g=Math.max(h,f,d),x=Md(p,u,t,e,n),_=Md(m,g,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=x&&b&&b.z<=_;){if(w.x>=p&&w.x<=m&&w.y>=u&&w.y<=g&&w!==s&&w!==a&&fo(o,h,c,f,l,d,w.x,w.y)&&an(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=m&&b.y>=u&&b.y<=g&&b!==s&&b!==a&&fo(o,h,c,f,l,d,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=x;){if(w.x>=p&&w.x<=m&&w.y>=u&&w.y<=g&&w!==s&&w!==a&&fo(o,h,c,f,l,d,w.x,w.y)&&an(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=_;){if(b.x>=p&&b.x<=m&&b.y>=u&&b.y<=g&&b!==s&&b!==a&&fo(o,h,c,f,l,d,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Rx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Aa(n,s)&&cm(n,e,e.next,s)&&Fo(n,s)&&Fo(s,n)&&(t.push(n.i,e.i,s.i),Oo(e),Oo(e.next),e=i=s),e=e.next}while(e!==i);return Lr(e)}function Px(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kx(a,o)){let c=hm(a,o);a=Lr(a,a.next),c=Lr(c,c.next),No(a,t,e,n,s,r,0),No(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ix(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=om(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bx(l))}s.sort(Lx);for(let r=0;r<s.length;r++)e=Dx(s[r],e);return e}function Lx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dx(i,t){let e=Ux(i,t);if(!e)return t;let n=hm(e,i);return Lr(n,n.next),Lr(e,e.next)}function Ux(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Aa(i,e))return e;do{if(Aa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&lm(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Fo(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Nx(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Nx(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function Fx(i,t,e,n){let s=i;do s.z===0&&(s.z=Md(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ox(s)}function Ox(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Md(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function fo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lm(i,t,e,n,s,r,a,o)}function kx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zx(i,t)&&(Fo(i,t)&&Fo(t,i)&&Gx(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||Aa(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Aa(i,t){return i.x===t.x&&i.y===t.y}function cm(i,t,e,n){let s=ac(an(i,t,e)),r=ac(an(i,t,n)),a=ac(an(e,n,i)),o=ac(an(e,n,t));return!!(s!==r&&a!==o||s===0&&rc(i,e,t)||r===0&&rc(i,n,t)||a===0&&rc(e,i,n)||o===0&&rc(e,t,n))}function rc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ac(i){return i>0?1:i<0?-1:0}function zx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fo(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function Gx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hm(i,t){let e=bd(i.i,i.x,i.y),n=bd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function p0(i,t,e,n){let s=bd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vx(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function m0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function g0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Wx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(x0(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(x0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Vn(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}function da(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function dm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Zx(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=dm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Yx(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function v0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function nf(i,t,e,n){let s=sv(n);switch(e){case Wd:return i*t;case sh:return i*t/s.components*s.byteLength;case rh:return i*t/s.components*s.byteLength;case or:return i*t*2/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case qd:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case oh:return i*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:case uh:return Math.max(i,16)*Math.max(t,8)/4;case lh:case hh:return Math.max(i,8)*Math.max(t,8)/2;case dh:case fh:case mh:case gh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ph:case nl:case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lh:case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nh:case Fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case il:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sv(i){switch(i){case Qn:case zd:return{byteLength:1,components:1};case Da:case Gd:case Hi:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Vi:case eh:case Gn:return{byteLength:4,components:1};case Vd:case Hd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var w0,Cd,T0,$o,A0,Ia,rr,Dn,Yn,Nr,La,Os,Rd,Pd,Kc,Fr,E0,C0,R0,P0,I0,jc,L0,D0,Id,Yo,U0,N0,F0,O0,B0,k0,z0,G0,V0,fc,pc,mc,ga,gc,xc,vc,_c,Qc,H0,W0,ls,Ld,Dd,Ud,Zo,Nd,Fd,Od,pd,q0,Bd,Bs,ar,Jo,Ko,Ps,ts,yc,on,th,kd,bn,X0,Gi,Qn,zd,Gd,Da,eh,Vi,Gn,Hi,nh,ih,Or,Vd,Hd,Wd,qd,ti,es,cs,sh,rh,or,ah,oh,jo,Qo,tl,el,lh,ch,hh,uh,dh,fh,ph,mh,gh,nl,xh,vh,_h,yh,Mh,bh,Sh,wh,Th,Ah,Eh,Ch,Rh,Ph,Ih,Lh,Dh,Uh,Nh,Fh,il,Oh,go,Mc,uc,md,gd,xd,vd,$0,sl,Y0,ks,vn,xo,vo,Ve,dc,Z0,J0,K0,j0,Xd,Q0,tm,$d,Yd,em,rl,Zd,_i,xa,$1,Dp,va,rm,ns,kn,Bu,bc,sf,ft,Kn,rf,O,zu,Up,af,re,Gu,Np,Fp,Re,ea,Sc,Q1,_a,tx,Hu,Xn,of,Pe,wc,ri,yo,Tc,Jc,ee,na,Ui,ex,nx,Xs,Ll,ii,Op,Bp,is,Mo,ix,kp,ia,Ss,Dl,io,sx,rx,zp,Gp,Vp,Hp,ax,sa,Wu,qu,Xu,Sn,Yt,ox,ya,am,Ni,Tr,Kt,zn,Is,Fi,ws,Yu,Ts,ra,aa,Wp,Zu,Ju,Ku,ju,Qu,td,bo,ki,As,Oi,Ul,oa,la,ca,$s,Ys,Ar,so,Nl,Fl,Er,lx,xn,Ol,cx,me,Ma,So,Js,Ks,se,hx,ro,nd,jn,ux,vi,id,ha,si,ao,ji,Bl,kl,be,sd,dx,fx,Bi,px,zi,Es,rd,zl,Gl,Pr,ss,qp,Cr,Vl,Xp,Hl,Wl,ql,$p,Yp,Zp,Xl,$l,Yl,ad,Zl,Jp,Jl,oe,oo,Kp,jp,Qp,lo,jl,od,t0,ld,wo,ba,rs,e0,gx,To,js,ua,n0,Ql,i0,xx,co,ho,Ir,Rr,vx,tc,Qs,s0,Ac,Sa,Ec,Cc,r0,uo,ec,cd,a0,Rc,o0,l0,Ao,wa,c0,_d,ic,sc,Eo,Co,as,Ls,Ro,Po,os,tr,Ds,ai,Ta,Pc,u0,d0,hd,ud,dd,Ic,Io,Lc,Lo,Dc,Do,Uc,Uo,yd,Nc,Us,Ns,Sd,Cs,er,Hx,Bo,Fs,Ea,ko,um,Xx,$x,$n,Fc,dn,Ca,zo,Oc,Bc,nr,kc,zc,Gc,Vc,oi,ir,Hc,Wc,qc,Go,sr,Xc,$c,fm,Yc,Ra,Vo,fd,y0,M0,Ho,lc,cc,Qi,Wo,Zs,b0,S0,Rn,wd,Dr,qo,Td,Ur,Xo,fa,pa,Pa,Zc,tf,Jx,ef,Kx,jx,Qx,tv,ev,nv,iv,hc,Ad,tn,fS,lf,Ed,cf=sn(()=>{w0=0,Cd=1,T0=2,$o=1,A0=2,Ia=3,rr=0,Dn=1,Yn=2,Nr=0,La=1,Os=2,Rd=3,Pd=4,Kc=5,Fr=100,E0=101,C0=102,R0=103,P0=104,I0=200,jc=201,L0=202,D0=203,Id=204,Yo=205,U0=206,N0=207,F0=208,O0=209,B0=210,k0=211,z0=212,G0=213,V0=214,fc=0,pc=1,mc=2,ga=3,gc=4,xc=5,vc=6,_c=7,Qc=0,H0=1,W0=2,ls=0,Ld=1,Dd=2,Ud=3,Zo=4,Nd=5,Fd=6,Od=7,pd="attached",q0="detached",Bd=300,Bs=301,ar=302,Jo=303,Ko=304,Ps=1e3,ts=1001,yc=1002,on=1003,th=1004,kd=1005,bn=1006,X0=1007,Gi=1008,Qn=1009,zd=1010,Gd=1011,Da=1012,eh=1013,Vi=1014,Gn=1015,Hi=1016,nh=1017,ih=1018,Or=1020,Vd=35902,Hd=35899,Wd=1021,qd=1022,ti=1023,es=1026,cs=1027,sh=1028,rh=1029,or=1030,ah=1031,oh=1033,jo=33776,Qo=33777,tl=33778,el=33779,lh=35840,ch=35841,hh=35842,uh=35843,dh=36196,fh=37492,ph=37496,mh=37488,gh=37489,nl=37490,xh=37491,vh=37808,_h=37809,yh=37810,Mh=37811,bh=37812,Sh=37813,wh=37814,Th=37815,Ah=37816,Eh=37817,Ch=37818,Rh=37819,Ph=37820,Ih=37821,Lh=36492,Dh=36494,Uh=36495,Nh=36283,Fh=36284,il=36285,Oh=36286,go=2300,Mc=2301,uc=2302,md=2303,gd=2400,xd=2401,vd=2402,$0=3200,sl=0,Y0=1,ks="",vn="srgb",xo="srgb-linear",vo="linear",Ve="srgb",dc=7680,Z0=519,J0=512,K0=513,j0=514,Xd=515,Q0=516,tm=517,$d=518,Yd=519,em=35044,rl=35048,Zd="300 es",_i=2e3,xa=2001;$1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&($1.Float16Array=Float16Array);Dp={},va=null;rm={[fc]:fc,[mc]:vc,[gc]:gc,[ga]:xc,[pc]:pc,[vc]:mc,[_c]:_c,[xc]:ga},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bu=Math.PI/180,bc=180/Math.PI;sf=class sf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sf.prototype.isVector2=!0;ft=sf,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],u=r[a+2],m=r[a+3];if(f!==m||c!==d||l!==p||h!==u){let g=c*d+l*p+h*u+f*m;g<0&&(d=-d,p=-p,u=-u,m=-m,g=-g);let x=1-o;if(g<.9995){let _=Math.acos(g),w=Math.sin(_);x=Math.sin(x*_)/w,o=Math.sin(o*_)/w,c=c*x+d*o,l=l*x+p*o,h=h*x+u*o,f=f*x+m*o}else{c=c*x+d*o,l=l*x+p*o,h=h*x+u*o,f=f*x+m*o;let _=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=_,l*=_,h*=_,f*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],u=r[a+3];return t[e]=o*u+h*f+c*p-l*d,t[e+1]=c*u+h*d+l*f-o*p,t[e+2]=l*u+h*p+o*d-c*f,t[e+3]=h*u-o*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),d=c(n/2),p=c(s/2),u=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"YXZ":this._x=d*h*f+l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"ZXY":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f-d*p*u;break;case"ZYX":this._x=d*h*f-l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f+d*p*u;break;case"YZX":this._x=d*h*f+l*p*u,this._y=l*p*f+d*h*u,this._z=l*h*u-d*p*f,this._w=l*h*f-d*p*u;break;case"XZY":this._x=d*h*f-l*p*u,this._y=l*p*f-d*h*u,this._z=l*h*u+d*p*f,this._w=l*h*f+d*p*u;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rf=class rf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Up.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zu.copy(this).projectOnVector(t),this.sub(zu)}reflect(t){return this.sub(zu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rf.prototype.isVector3=!0;O=rf,zu=new O,Up=new Kn,af=class af{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],u=n[8],m=s[0],g=s[3],x=s[6],_=s[1],w=s[4],b=s[7],T=s[2],M=s[5],v=s[8];return r[0]=a*m+o*_+c*T,r[3]=a*g+o*w+c*M,r[6]=a*x+o*b+c*v,r[1]=l*m+h*_+f*T,r[4]=l*g+h*w+f*M,r[7]=l*x+h*b+f*v,r[2]=d*m+p*_+u*T,r[5]=d*g+p*w+u*M,r[8]=d*x+p*b+u*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,p=l*r-a*c,u=e*f+n*d+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/u;return t[0]=f*m,t[1]=(s*l-h*n)*m,t[2]=(o*n-s*a)*m,t[3]=d*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=p*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(t,e)),this}rotate(t){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-t)),this}translate(t,e){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};af.prototype.isMatrix3=!0;re=af,Gu=new re,Np=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re=j1();Sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ea===void 0&&(ea=_o("canvas")),ea.width=t.width,ea.height=t.height;let s=ea.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ea}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rs(e[n]/255)*255):e[n]=Rs(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q1=0,_a=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vu(s[a].image)):r.push(Vu(s[a]))}else r=Vu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};tx=0,Hu=new O,Xn=class i extends ns{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=bn,a=Gi,o=ti,c=Qn,l=i.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Br(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ps:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ps:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=Bd;Xn.DEFAULT_ANISOTROPY=1;of=class of{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ye(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],u=c[9],m=c[2],g=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(u+g)<.1&&Math.abs(l+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,b=(p+1)/2,T=(x+1)/2,M=(h+d)/4,v=(f+m)/4,y=(u+g)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=v/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-u)*(g-u)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-u)/_,this.y=(f-m)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};of.prototype.isVector4=!0;Pe=of,wc=class extends ns{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _a(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends wc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Tc=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Jc=class Jc{constructor(t,e,n,s,r,a,o,c,l,h,f,d,p,u,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,d,p,u,m,g)}set(t,e,n,s,r,a,o,c,l,h,f,d,p,u,m,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=f,x[14]=d,x[3]=p,x[7]=u,x[11]=m,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/na.setFromMatrixColumn(t,0).length(),r=1/na.setFromMatrixColumn(t,1).length(),a=1/na.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,u=o*h,m=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+u*l,e[5]=d-m*l,e[9]=-o*c,e[2]=m-d*l,e[6]=u+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,u=l*h,m=l*f;e[0]=d+m*o,e[4]=u*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-u,e[6]=m+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,u=l*h,m=l*f;e[0]=d-m*o,e[4]=-a*f,e[8]=u+p*o,e[1]=p+u*o,e[5]=a*h,e[9]=m-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*f,u=o*h,m=o*f;e[0]=c*h,e[4]=u*l-p,e[8]=d*l+m,e[1]=c*f,e[5]=m*l+d,e[9]=p*l-u,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,u=o*c,m=o*l;e[0]=c*h,e[4]=m-d*f,e[8]=u*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+u,e[10]=d-m*f}else if(t.order==="XZY"){let d=a*c,p=a*l,u=o*c,m=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+m,e[5]=a*h,e[9]=p*f-u,e[2]=u*f-p,e[6]=o*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ex,t,nx)}lookAt(t,e,n){let s=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Xs.crossVectors(n,ii),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Xs.crossVectors(n,ii)),Xs.normalize(),Ll.crossVectors(ii,Xs),s[0]=Xs.x,s[4]=Ll.x,s[8]=ii.x,s[1]=Xs.y,s[5]=Ll.y,s[9]=ii.y,s[2]=Xs.z,s[6]=Ll.z,s[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],u=n[2],m=n[6],g=n[10],x=n[14],_=n[3],w=n[7],b=n[11],T=n[15],M=s[0],v=s[4],y=s[8],R=s[12],C=s[1],L=s[5],N=s[9],D=s[13],G=s[2],P=s[6],U=s[10],F=s[14],z=s[3],B=s[7],q=s[11],Z=s[15];return r[0]=a*M+o*C+c*G+l*z,r[4]=a*v+o*L+c*P+l*B,r[8]=a*y+o*N+c*U+l*q,r[12]=a*R+o*D+c*F+l*Z,r[1]=h*M+f*C+d*G+p*z,r[5]=h*v+f*L+d*P+p*B,r[9]=h*y+f*N+d*U+p*q,r[13]=h*R+f*D+d*F+p*Z,r[2]=u*M+m*C+g*G+x*z,r[6]=u*v+m*L+g*P+x*B,r[10]=u*y+m*N+g*U+x*q,r[14]=u*R+m*D+g*F+x*Z,r[3]=_*M+w*C+b*G+T*z,r[7]=_*v+w*L+b*P+T*B,r[11]=_*y+w*N+b*U+T*q,r[15]=_*R+w*D+b*F+T*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],u=t[3],m=t[7],g=t[11],x=t[15],_=c*p-l*d,w=o*p-l*f,b=o*d-c*f,T=a*p-l*h,M=a*d-c*h,v=a*f-o*h;return e*(m*_-g*w+x*b)-n*(u*_-g*T+x*M)+s*(u*w-m*T+x*v)-r*(u*b-m*M+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],u=t[12],m=t[13],g=t[14],x=t[15],_=e*o-n*a,w=e*c-s*a,b=e*l-r*a,T=n*c-s*o,M=n*l-r*o,v=s*l-r*c,y=h*m-f*u,R=h*g-d*u,C=h*x-p*u,L=f*g-d*m,N=f*x-p*m,D=d*x-p*g,G=_*D-w*N+b*L+T*C-M*R+v*y;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/G;return t[0]=(o*D-c*N+l*L)*P,t[1]=(s*N-n*D-r*L)*P,t[2]=(m*v-g*M+x*T)*P,t[3]=(d*M-f*v-p*T)*P,t[4]=(c*C-a*D-l*R)*P,t[5]=(e*D-s*C+r*R)*P,t[6]=(g*b-u*v-x*w)*P,t[7]=(h*v-d*b+p*w)*P,t[8]=(a*N-o*C+l*y)*P,t[9]=(n*C-e*N-r*y)*P,t[10]=(u*M-m*b+x*_)*P,t[11]=(f*b-h*M-p*_)*P,t[12]=(o*R-a*L-c*y)*P,t[13]=(e*L-n*R+s*y)*P,t[14]=(m*w-u*T-g*_)*P,t[15]=(h*T-f*w+d*_)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,p=r*h,u=r*f,m=a*h,g=a*f,x=o*f,_=c*l,w=c*h,b=c*f,T=n.x,M=n.y,v=n.z;return s[0]=(1-(m+x))*T,s[1]=(p+b)*T,s[2]=(u-w)*T,s[3]=0,s[4]=(p-b)*M,s[5]=(1-(d+x))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(u+w)*v,s[9]=(g-_)*v,s[10]=(1-(d+m))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=na.set(s[0],s[1],s[2]).length(),o=na.set(s[4],s[5],s[6]).length(),c=na.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ui.copy(this);let l=1/a,h=1/o,f=1/c;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=_i,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),u,m;if(c)u=r/(a-r),m=a*r/(a-r);else if(o===_i)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xa)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),u,m;if(c)u=1/(a-r),m=a/(a-r);else if(o===_i)u=-2/(a-r),m=-(a+r)/(a-r);else if(o===xa)u=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jc.prototype.isMatrix4=!0;ee=Jc,na=new O,Ui=new ee,ex=new O(0,0,0),nx=new O(1,1,1),Xs=new O,Ll=new O,ii=new O,Op=new ee,Bp=new Kn,is=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Op.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Op,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};is.DEFAULT_ORDER="XYZ";Mo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ix=0,kp=new O,ia=new Kn,Ss=new ee,Dl=new O,io=new O,sx=new O,rx=new Kn,zp=new O(1,0,0),Gp=new O(0,1,0),Vp=new O(0,0,1),Hp={type:"added"},ax={type:"removed"},sa={type:"childadded",child:null},Wu={type:"childremoved",child:null},qu=!0,Xu=!0,Sn=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new is,n=new Kn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new re}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=qu,this.matrixWorldAutoUpdate=Xu,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis(zp,t)}rotateY(t){return this.rotateOnAxis(Gp,t)}rotateZ(t){return this.rotateOnAxis(Vp,t)}translateOnAxis(t,e){return kp.copy(t).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zp,t)}translateY(t){return this.translateOnAxis(Gp,t)}translateZ(t){return this.translateOnAxis(Vp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dl.copy(t):Dl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(io,Dl,this.up):Ss.lookAt(Dl,io,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Ss),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hp),sa.child=t,this.dispatchEvent(sa),sa.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ax),Wu.child=t,this.dispatchEvent(Wu),Wu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hp),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),u=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xu=t}};Sn.DEFAULT_UP=new O(0,1,0);Yt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,n),x=this._getHandJoint(l,m);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,u=.005;l.inputState.pinching&&d>p+u?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-u&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Tr={h:0,s:0,l:0};Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Z1(t,1),e=ye(e,0,1),n=ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$u(a,r,t+1/3),this.g=$u(a,r,t),this.b=$u(a,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=am[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Re.workingToColorSpace(zn.copy(this),t),Math.round(ye(zn.r*255,0,255))*65536+Math.round(ye(zn.g*255,0,255))*256+Math.round(ye(zn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=vn){Re.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Tr),Ni.s===0&&(Ni.h=Tr.h),Tr.s===0&&(Tr.h=Ni.h);let n=ku(Ni.h,Tr.h,e),s=ku(Ni.s,Tr.s,e),r=ku(Ni.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Kt;Kt.NAMES=am;Is=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new O,ws=new O,Yu=new O,Ts=new O,ra=new O,aa=new O,Wp=new O,Zu=new O,Ju=new O,Ku=new O,ju=new Pe,Qu=new Pe,td=new Pe,bo=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fi.subVectors(s,e),ws.subVectors(n,e),Yu.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(ws),c=Fi.dot(Yu),l=ws.dot(ws),h=ws.dot(Yu),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-o*h)*d,u=(a*h-o*c)*d;return r.set(1-p-u,u,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ts.x),c.addScaledVector(a,Ts.y),c.addScaledVector(o,Ts.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ju.setScalar(0),Qu.setScalar(0),td.setScalar(0),ju.fromBufferAttribute(t,e),Qu.fromBufferAttribute(t,n),td.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ju,r.x),a.addScaledVector(Qu,r.y),a.addScaledVector(td,r.z),a}static isFrontFacing(t,e,n,s){return Fi.subVectors(n,e),ws.subVectors(t,e),Fi.cross(ws).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Fi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ra.subVectors(s,n),aa.subVectors(r,n),Zu.subVectors(t,n);let c=ra.dot(Zu),l=aa.dot(Zu);if(c<=0&&l<=0)return e.copy(n);Ju.subVectors(t,s);let h=ra.dot(Ju),f=aa.dot(Ju);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(ra,a);Ku.subVectors(t,r);let p=ra.dot(Ku),u=aa.dot(Ku);if(u>=0&&p<=u)return e.copy(r);let m=p*l-c*u;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(aa,o);let g=h*u-p*f;if(g<=0&&f-h>=0&&p-u>=0)return Wp.subVectors(r,s),o=(f-h)/(f-h+(p-u)),e.copy(s).addScaledVector(Wp,o);let x=1/(g+m+d);return a=m*x,o=d*x,e.copy(n).addScaledVector(ra,a).addScaledVector(aa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ki=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ul.copy(n.boundingBox)),Ul.applyMatrix4(t.matrixWorld),this.union(Ul)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(so),Nl.subVectors(this.max,so),oa.subVectors(t.a,so),la.subVectors(t.b,so),ca.subVectors(t.c,so),!ed(lx,oa,la,ca,Nl)))return!1;$s.subVectors(la,oa),Ys.subVectors(ca,la),Ar.subVectors(oa,ca);let e=[0,-$s.z,$s.y,0,-Ys.z,Ys.y,0,-Ar.z,Ar.y,$s.z,0,-$s.x,Ys.z,0,-Ys.x,Ar.z,0,-Ar.x,-$s.y,$s.x,0,-Ys.y,Ys.x,0,-Ar.y,Ar.x,0];return ed(e,oa,la,ca,Nl)?(Fl.crossVectors($s,Ys),e=[Fl.x,Fl.y,Fl.z],ed(e,oa,la,ca,Nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new O,new O,new O,new O,new O,new O,new O,new O],Oi=new O,Ul=new ki,oa=new O,la=new O,ca=new O,$s=new O,Ys=new O,Ar=new O,so=new O,Nl=new O,Fl=new O,Er=new O,lx=[1,0,0,0,1,0,0,0,1];xn=new O,Ol=new ft,cx=0,me=class extends ns{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=em,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=t!==void 0?Kd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ol.fromBufferAttribute(this,e),Ol.applyMatrix3(t),this.setXY(e,Ol.x,Ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):J1(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):K1(t,this.array)}},Ma=class extends me{constructor(t,e,n){super(new Int8Array(t),e,n)}},So=class extends me{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Js=class extends me{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Ks=class extends me{constructor(t,e,n){super(new Uint32Array(t),e,n)}},se=class extends me{constructor(t,e,n){super(new Float32Array(t),e,n)}},hx=new ki,ro=new O,nd=new O,jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ro.subVectors(t,this.center);let e=ro.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ro,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ro.copy(t.center).add(nd)),this.expandByPoint(ro.copy(t.center).sub(nd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ux=0,vi=new ee,id=new Sn,ha=new O,si=new ki,ao=new ki,ji=new O,Bl=new O,kl=new O,be=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(X1(t)?Ks:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return id.lookAt(t),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];si.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,si.min),kl.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(kl)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ao.setFromBufferAttribute(o),this.morphTargetsRelative?(Bl.addVectors(si.min,ao.min),kl.addVectors(si.max,ao.max),si.expandByPoint(Bl),si.expandByPoint(kl)):(si.expandByPoint(ao.min),si.expandByPoint(ao.max))}si.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ji.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ji));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ji.fromBufferAttribute(o,l),c&&(ha.fromBufferAttribute(t,l),ji.add(ha)),s=Math.max(s,n.distanceToSquared(ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new me(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new O,c[R]=new O;let h=new O,f=new O,d=new O,p=new ft,u=new ft,m=new ft,g=new O,x=new O;function _(R,C,L){l[R]=l[C]=l[L]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),u.fromBufferAttribute(r,C),m.fromBufferAttribute(r,L),f.sub(h),d.sub(h),u.sub(p),m.sub(p);let N=1/(u.x*m.y-m.x*u.y);isFinite(N)&&(g.copy(f).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(N),x.copy(d).multiplyScalar(u.x).addScaledVector(f,-m.x).multiplyScalar(N),o[R].add(g),o[C].add(g),o[L].add(g),c[R].add(x),c[C].add(x),c[L].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,C=w.length;R<C;++R){let L=w[R],N=L.start,D=L.count;for(let G=N,P=Math.min(t.count,N+D);G<P;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new O,T=new O,M=new O,v=new O;function y(R){M.fromBufferAttribute(s,R),v.copy(M);let C=o[R];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),T.crossVectors(v,C);let N=T.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,N)}for(let R=0,C=n.count;R<C;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let u=t.getX(d+0),m=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,u),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(u,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ji.fromBufferAttribute(t,e),ji.normalize(),t.setXYZ(e,ji.x,ji.y,ji.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),p=0,u=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?p=c[m]*o.data.stride+o.offset:p=c[m]*h;for(let x=0;x<h;x++)d[u++]=l[p++]}return new me(d,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new O,dx=new O,fx=new re,Bi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sd.subVectors(n,e).cross(dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fx.getNormalMatrix(t),s=this.coplanarPoint(sd).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},px=0,zi=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=La,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Yo,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dc,this.stencilZFail=dc,this.stencilZPass=dc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=new O,rd=new O,zl=new O,Gl=new O,Pr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rd.copy(t).add(e).multiplyScalar(.5),zl.copy(e).sub(t).normalize(),Gl.copy(this.origin).sub(rd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(zl),o=Gl.dot(this.direction),c=-Gl.dot(zl),l=Gl.lengthSq(),h=Math.abs(1-a*a),f,d,p,u;if(h>0)if(f=a*c-o,d=a*o-c,u=r*h,f>=0)if(d>=-u)if(d<=u){let m=1/h;f*=m,d*=m,p=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;else d<=-u?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=u?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rd).addScaledVector(zl,d),p}intersectSphere(t,e){if(t.radius<0)return null;Es.subVectors(t.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,u=e.x-a.x,m=e.y-a.y,g=e.z-a.z,x=n.x-a.x,_=n.y-a.y,w=n.z-a.z,b=Math.abs(c),T=Math.abs(l),M=Math.abs(h),v,y,R,C,L,N,D,G,P,U,F,z;if(b>=T&&b>=M?(R=c,N=f,P=u,z=x,c>=0?(v=l,y=h,C=d,L=p,D=m,G=g,U=_,F=w):(v=h,y=l,C=p,L=d,D=g,G=m,U=w,F=_)):T>=M?(R=l,N=d,P=m,z=_,l>=0?(v=h,y=c,C=p,L=f,D=g,G=u,U=w,F=x):(v=c,y=h,C=f,L=p,D=u,G=g,U=x,F=w)):(R=h,N=p,P=g,z=w,h>=0?(v=c,y=l,C=f,L=d,D=u,G=m,U=x,F=_):(v=l,y=c,C=d,L=f,D=m,G=u,U=_,F=x)),R===0)return null;let B=v/R,q=y/R,Z=1/R,it=C-B*N,yt=L-q*N,W=D-B*P,rt=G-q*P,Ct=U-B*z,gt=F-q*z,ut=Ct*rt-gt*W,At=it*gt-yt*Ct,Oe=W*yt-rt*it;if(s){if(ut<0||At<0||Oe<0)return null}else if((ut<0||At<0||Oe<0)&&(ut>0||At>0||Oe>0))return null;let Ht=ut+At+Oe;if(Ht===0)return null;let jt=Z*(ut*N+At*P+Oe*z);return(Ht>0?jt<0:jt>0)?null:this.at(jt/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qp=new ee,Cr=new Pr,Vl=new jn,Xp=new O,Hl=new O,Wl=new O,ql=new O,$p=new O,Yp=new O,Zp=new O,Xl=new ft,$l=new ft,Yl=new ft,ad=new Pe,Zl=new Pe,Jp=new O,Jl=new O,oe=class extends Sn{constructor(t=new be,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Zl.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(ad.fromBufferAttribute(a[l],e),o?Zl.addScaledVector(ad,f):Zl.addScaledVector(ad.sub(n),f))}n.add(Zl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(Vl.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(Vl,Xp)===null||Cr.origin.distanceToSquared(Xp)>(t.far-t.near)**2))&&(qp.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(qp),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,m=d.length;u<m;u++){let g=d[u],x=a[g.materialIndex],_=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let b=_,T=w;b<T;b+=3){let M=o.getX(b),v=o.getX(b+1),y=o.getX(b+2);s=Kl(this,x,t,n,l,h,f,M,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);for(let g=u,x=m;g<x;g+=3){let _=o.getX(g),w=o.getX(g+1),b=o.getX(g+2);s=Kl(this,a,t,n,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let u=0,m=d.length;u<m;u++){let g=d[u],x=a[g.materialIndex],_=Math.max(g.start,p.start),w=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let b=_,T=w;b<T;b+=3){let M=b,v=b+1,y=b+2;s=Kl(this,x,t,n,l,h,f,M,v,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),m=Math.min(c.count,p.start+p.count);for(let g=u,x=m;g<x;g+=3){let _=g,w=g+1,b=g+2;s=Kl(this,a,t,n,l,h,f,_,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};oo=new Pe,Kp=new Pe,jp=new Pe,Qp=new Pe,lo=new Pe,jl=new O,od=new jn,t0=new ee,ld=new Pr,wo=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pd,this.bindMatrix=new ee,this.bindMatrixInverse=new ee,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ki),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jl),this.boundingBox.expandByPoint(jl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,jl),this.boundingSphere.expandByPoint(jl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(s),t.ray.intersectsSphere(od)!==!1&&(t0.copy(s).invert(),ld.copy(t.ray).applyMatrix4(t0),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ld)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(lo.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,lo),n.x=lo.x,n.y=lo.y,n.z=lo.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():$t("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kp.fromBufferAttribute(s.attributes.skinIndex,t),jp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(oo.copy(e),e.set(0,0,0,0)):(oo.set(e.x,e.y,e.z,1),e.set(0,0,0)),oo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=jp.getComponent(r);if(a!==0){let o=Kp.getComponent(r);Qp.copy(oo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(Qp,a)}}return e.isVector4&&(e.w=oo.w),e.applyMatrix4(this.bindMatrixInverse)}},ba=class extends Sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},rs=class extends Xn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},e0=new ee,gx=new ee,To=class i{constructor(t=[],e=[]){this.uuid=Br(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){$t("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ee)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ee;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:gx;e0.multiplyMatrices(o,e[r]),e0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new rs(e,t,t,ti,Gn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&($t("Skeleton: No bone found with UUID:",r),a=new ba),this.bones.push(a),this.boneInverses.push(new ee().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},js=class extends me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ua=new ee,n0=new ee,Ql=[],i0=new ki,xx=new ee,co=new oe,ho=new jn,Ir=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ua),i0.copy(t.boundingBox).applyMatrix4(ua),this.boundingBox.union(i0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ua),ho.copy(t.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ua),n0.multiplyMatrices(n,ua),co.matrixWorld=n0,co.raycast(t,Ql);for(let a=0,o=Ql.length;a<o;a++){let c=Ql[a];c.instanceId=r,c.object=this,e.push(c)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,sh,Gn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rr=new jn,vx=new ft(.5,.5),tc=new O,Qs=class{constructor(t=new Bi,e=new Bi,n=new Bi,s=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],u=r[8],m=r[9],g=r[10],x=r[11],_=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(l-a,p-h,x-u,T-_).normalize(),s[1].setComponents(l+a,p+h,x+u,T+_).normalize(),s[2].setComponents(l+o,p+f,x+m,T+w).normalize(),s[3].setComponents(l-o,p-f,x-m,T-w).normalize(),n)s[4].setComponents(c,d,g,b).normalize(),s[5].setComponents(l-c,p-d,x-g,T-b).normalize();else if(s[4].setComponents(l-c,p-d,x-g,T-b).normalize(),e===_i)s[5].setComponents(l+c,p+d,x+g,T+b).normalize();else if(e===xa)s[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=vx.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(tc.x=s.normal.x>0?t.max.x:t.min.x,tc.y=s.normal.y>0?t.max.y:t.min.y,tc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new ee,Ac=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];s0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(s0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Sa=class extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ec=new O,Cc=new O,r0=new ee,uo=new Pr,ec=new jn,cd=new O,a0=new O,Rc=class extends Sn{constructor(t=new be,e=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ec.fromBufferAttribute(e,s-1),Cc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ec.distanceTo(Cc);t.setAttribute("lineDistance",new se(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,t.ray.intersectsSphere(ec)===!1)return;r0.copy(s).invert(),uo.copy(t.ray).applyMatrix4(r0);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let m=p,g=u-1;m<g;m+=l){let x=h.getX(m),_=h.getX(m+1),w=nc(this,t,uo,c,x,_,m);w&&e.push(w)}if(this.isLineLoop){let m=h.getX(u-1),g=h.getX(p),x=nc(this,t,uo,c,m,g,u-1);x&&e.push(x)}}else{let p=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=p,g=u-1;m<g;m+=l){let x=nc(this,t,uo,c,m,m+1,m);x&&e.push(x)}if(this.isLineLoop){let m=nc(this,t,uo,c,u-1,p,u-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};o0=new O,l0=new O,Ao=class extends Rc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)o0.fromBufferAttribute(e,s),l0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+o0.distanceTo(l0);t.setAttribute("lineDistance",new se(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},c0=new ee,_d=new Pr,ic=new jn,sc=new O,Eo=class extends Sn{constructor(t=new be,e=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(s),ic.radius+=r,t.ray.intersectsSphere(ic)===!1)return;c0.copy(s).invert(),_d.copy(t.ray).applyMatrix4(c0);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let u=d,m=p;u<m;u++){let g=l.getX(u);sc.fromBufferAttribute(f,g),h0(sc,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let u=d,m=p;u<m;u++)sc.fromBufferAttribute(f,u),h0(sc,u,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Co=class extends Xn{constructor(t=[],e=Bs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends Xn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ls=class extends Xn{constructor(t,e,n=Vi,s,r,a,o=on,c=on,l,h=es,f=1){if(h!==es&&h!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ro=class extends Ls{constructor(t,e=Vi,n=Bs,s,r,a=on,o=on,c,l=es){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Po=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,p=0;u("z","y","x",-1,-1,n,e,t,a,r,0),u("z","y","x",1,-1,n,e,-t,a,r,1),u("x","z","y",1,1,t,n,e,s,a,2),u("x","z","y",1,-1,t,n,-e,s,a,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2));function u(m,g,x,_,w,b,T,M,v,y,R){let C=b/v,L=T/y,N=b/2,D=T/2,G=M/2,P=v+1,U=y+1,F=0,z=0,B=new O;for(let q=0;q<U;q++){let Z=q*L-D;for(let it=0;it<P;it++){let yt=it*C-N;B[m]=yt*_,B[g]=Z*w,B[x]=G,l.push(B.x,B.y,B.z),B[m]=0,B[g]=0,B[x]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(it/v),f.push(1-q/y),F+=1}}for(let q=0;q<y;q++)for(let Z=0;Z<v;Z++){let it=d+Z+P*q,yt=d+Z+P*(q+1),W=d+(Z+1)+P*(q+1),rt=d+(Z+1)+P*q;c.push(it,yt,rt),c.push(yt,W,rt),z+=6}o.addGroup(p,z,R),p+=z,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},tr=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new ft;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(o,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ds=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],u=0,m=[],g=n/2,x=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new se(f,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function _(){let b=new O,T=new O,M=0,v=(e-t)/n;for(let y=0;y<=r;y++){let R=[],C=y/r,L=C*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,G=D*c+o,P=Math.sin(G),U=Math.cos(G);T.x=L*P,T.y=-C*n+g,T.z=L*U,f.push(T.x,T.y,T.z),b.set(P,v,U).normalize(),d.push(b.x,b.y,b.z),p.push(D,1-C),R.push(u++)}m.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let C=m[R][y],L=m[R+1][y],N=m[R+1][y+1],D=m[R][y+1];(t>0||R!==0)&&(h.push(C,L,D),M+=3),(e>0||R!==r-1)&&(h.push(L,N,D),M+=3)}l.addGroup(x,M,0),x+=M}function w(b){let T=u,M=new ft,v=new O,y=0,R=b===!0?t:e,C=b===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,g*C,0),d.push(0,C,0),p.push(.5,.5),u++;let L=u;for(let N=0;N<=s;N++){let G=N/s*c+o,P=Math.cos(G),U=Math.sin(G);v.x=R*U,v.y=g*C,v.z=R*P,f.push(v.x,v.y,v.z),d.push(0,C,0),M.x=P*.5+.5,M.y=U*.5*C+.5,p.push(M.x,M.y),u++}for(let N=0;N<s;N++){let D=T+N,G=L+N;b===!0?h.push(G,G+1,D):h.push(G+1,G,D),y+=3}l.addGroup(x,y,b===!0?1:2),x+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new ee;for(let p=0;p<=t;p++){let u=p/t;s[p]=this.getTangentAt(u,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let u=Math.acos(ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,u))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(c.makeRotationAxis(s[u],p*u)),a[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends ai{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*f+this.aX,l=d*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pc=class extends Ta{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};u0=new O,d0=new O,hd=new jd,ud=new jd,dd=new jd,Ic=class extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(d0.subVectors(s[0],s[1]).add(s[0]),l=d0);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(u0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=u0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(l.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);m<1e-4&&(m=1),u<1e-4&&(u=m),g<1e-4&&(g=m),hd.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,u,m,g),ud.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,u,m,g),dd.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,u,m,g)}else this.curveType==="catmullrom"&&(hd.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ud.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),dd.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(hd.calc(c),ud.calc(c),dd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Io=class extends ai{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,s.x,r.x,a.x,o.x),mo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lc=class extends ai{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,s.x,r.x,a.x,o.x),mo(t,s.y,r.y,a.y,o.y),mo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends ai{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dc=class extends ai{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Do=class extends ai{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(po(t,s.x,r.x,a.x),po(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends ai{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(po(t,s.x,r.x,a.x),po(t,s.y,r.y,a.y),po(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(f0(o,c.x,l.x,h.x,f.x),f0(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},yd=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ic,CubicBezierCurve:Io,CubicBezierCurve3:Lc,EllipseCurve:Ta,LineCurve:Lo,LineCurve3:Dc,QuadraticBezierCurve:Do,QuadraticBezierCurve3:Uc,SplineCurve:Uo}),Nc=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yd[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Us=class extends Nc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lo(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Do(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Io(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ta(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ns=class extends Us{constructor(t){super(t),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Us().fromJSON(s))}return this}};Sd=class{static triangulate(t,e,n=2){return Ax(t,e,n)}},Cs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];m0(t),g0(n,t);let a=t.length;e.forEach(m0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,g0(n,e[c]);let o=Sd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};er=class i extends be{constructor(t=new Ns([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:p-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Hx,w,b=!1,T,M,v,y;if(x){w=x.getSpacedPoints(h),b=!0,d=!1;let K=x.isCatmullRomCurve3?x.closed:!1;T=x.computeFrenetFrames(h,K),M=new O,v=new O,y=new O}d||(g=0,p=0,u=0,m=0);let R=o.extractPoints(l),C=R.shape,L=R.holes;!Cs.isClockWise(C)&&(C=C.reverse());for(let K=0,mt=L.length;K<mt;K++){let dt=L[K];Cs.isClockWise(dt)&&(L[K]=dt.reverse())}function D(K){let dt=10000000000000001e-36,Dt=K[0];for(let bt=1;bt<=K.length;bt++){let Qt=bt%K.length,Wt=K[Qt],Se=Wt.x-Dt.x,Ee=Wt.y-Dt.y,Be=Se*Se+Ee*Ee,H=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Dt.x),Math.abs(Dt.y)),mn=dt*H*H;if(Be<=mn){K.splice(Qt,1),bt--;continue}Dt=Wt}}D(C),L.forEach(D);let G=L.length,P=C;for(let K=0;K<G;K++){let mt=L[K];C=C.concat(mt)}function U(K,mt,dt){return mt||te("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(mt,dt)}let F=C.length;function z(K,mt,dt){let Dt,bt,Qt,Wt=K.x-mt.x,Se=K.y-mt.y,Ee=dt.x-K.x,Be=dt.y-K.y,H=Wt*Wt+Se*Se,mn=Wt*Be-Se*Ee;if(Math.abs(mn)>Number.EPSILON){let we=Math.sqrt(H),Ye=Math.sqrt(Ee*Ee+Be*Be),vt=mt.x-Se/we,hn=mt.y+Wt/we,Jt=dt.x-Be/Ye,ae=dt.y+Ee/Ye,I=((Jt-vt)*Be-(ae-hn)*Ee)/(Wt*Be-Se*Ee);Dt=vt+Wt*I-K.x,bt=hn+Se*I-K.y;let A=Dt*Dt+bt*bt;if(A<=2)return new ft(Dt,bt);Qt=Math.sqrt(A/2)}else{let we=!1;Wt>Number.EPSILON?Ee>Number.EPSILON&&(we=!0):Wt<-Number.EPSILON?Ee<-Number.EPSILON&&(we=!0):Math.sign(Se)===Math.sign(Be)&&(we=!0),we?(Dt=-Se,bt=Wt,Qt=Math.sqrt(H)):(Dt=Wt,bt=Se,Qt=Math.sqrt(H/2))}return new ft(Dt/Qt,bt/Qt)}let B=[];for(let K=0,mt=P.length,dt=mt-1,Dt=K+1;K<mt;K++,dt++,Dt++)dt===mt&&(dt=0),Dt===mt&&(Dt=0),B[K]=z(P[K],P[dt],P[Dt]);let q=[],Z,it=B.concat();for(let K=0,mt=G;K<mt;K++){let dt=L[K];Z=[];for(let Dt=0,bt=dt.length,Qt=bt-1,Wt=Dt+1;Dt<bt;Dt++,Qt++,Wt++)Qt===bt&&(Qt=0),Wt===bt&&(Wt=0),Z[Dt]=z(dt[Dt],dt[Qt],dt[Wt]);q.push(Z),it=it.concat(Z)}let yt;if(g===0)yt=Cs.triangulateShape(P,L);else{let K=[],mt=[];for(let dt=0;dt<g;dt++){let Dt=dt/g,bt=p*Math.cos(Dt*Math.PI/2),Qt=u*Math.sin(Dt*Math.PI/2)+m;for(let Wt=0,Se=P.length;Wt<Se;Wt++){let Ee=U(P[Wt],B[Wt],Qt);At(Ee.x,Ee.y,-bt),Dt===0&&K.push(Ee)}for(let Wt=0,Se=G;Wt<Se;Wt++){let Ee=L[Wt];Z=q[Wt];let Be=[];for(let H=0,mn=Ee.length;H<mn;H++){let we=U(Ee[H],Z[H],Qt);At(we.x,we.y,-bt),Dt===0&&Be.push(we)}Dt===0&&mt.push(Be)}}yt=Cs.triangulateShape(K,mt)}let W=yt.length,rt=u+m;for(let K=0;K<F;K++){let mt=d?U(C[K],it[K],rt):C[K];b?(v.copy(T.normals[0]).multiplyScalar(mt.x),M.copy(T.binormals[0]).multiplyScalar(mt.y),y.copy(w[0]).add(v).add(M),At(y.x,y.y,y.z)):At(mt.x,mt.y,0)}for(let K=1;K<=h;K++)for(let mt=0;mt<F;mt++){let dt=d?U(C[mt],it[mt],rt):C[mt];b?(v.copy(T.normals[K]).multiplyScalar(dt.x),M.copy(T.binormals[K]).multiplyScalar(dt.y),y.copy(w[K]).add(v).add(M),At(y.x,y.y,y.z)):At(dt.x,dt.y,f/h*K)}for(let K=g-1;K>=0;K--){let mt=K/g,dt=p*Math.cos(mt*Math.PI/2),Dt=u*Math.sin(mt*Math.PI/2)+m;for(let bt=0,Qt=P.length;bt<Qt;bt++){let Wt=U(P[bt],B[bt],Dt);At(Wt.x,Wt.y,f+dt)}for(let bt=0,Qt=L.length;bt<Qt;bt++){let Wt=L[bt];Z=q[bt];for(let Se=0,Ee=Wt.length;Se<Ee;Se++){let Be=U(Wt[Se],Z[Se],Dt);b?At(Be.x,Be.y+w[h-1].y,w[h-1].x+dt):At(Be.x,Be.y,f+dt)}}}Ct(),gt();function Ct(){let K=s.length/3;if(d){let mt=0,dt=F*mt;for(let Dt=0;Dt<W;Dt++){let bt=yt[Dt];Oe(bt[2]+dt,bt[1]+dt,bt[0]+dt)}mt=h+g*2,dt=F*mt;for(let Dt=0;Dt<W;Dt++){let bt=yt[Dt];Oe(bt[0]+dt,bt[1]+dt,bt[2]+dt)}}else{for(let mt=0;mt<W;mt++){let dt=yt[mt];Oe(dt[2],dt[1],dt[0])}for(let mt=0;mt<W;mt++){let dt=yt[mt];Oe(dt[0]+F*h,dt[1]+F*h,dt[2]+F*h)}}n.addGroup(K,s.length/3-K,0)}function gt(){let K=s.length/3,mt=0;ut(P,mt),mt+=P.length;for(let dt=0,Dt=L.length;dt<Dt;dt++){let bt=L[dt];ut(bt,mt),mt+=bt.length}n.addGroup(K,s.length/3-K,1)}function ut(K,mt){let dt=K.length;for(;--dt>=0;){let Dt=dt,bt=dt-1;bt<0&&(bt=K.length-1);for(let Qt=0,Wt=h+g*2;Qt<Wt;Qt++){let Se=F*Qt,Ee=F*(Qt+1),Be=mt+Dt+Se,H=mt+bt+Se,mn=mt+bt+Ee,we=mt+Dt+Ee;Ht(Be,H,mn,we)}}}function At(K,mt,dt){c.push(K),c.push(mt),c.push(dt)}function Oe(K,mt,dt){jt(K),jt(mt),jt(dt);let Dt=s.length/3,bt=_.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);ue(bt[0]),ue(bt[1]),ue(bt[2])}function Ht(K,mt,dt,Dt){jt(K),jt(mt),jt(Dt),jt(mt),jt(dt),jt(Dt);let bt=s.length/3,Qt=_.generateSideWallUV(n,s,bt-6,bt-3,bt-2,bt-1);ue(Qt[0]),ue(Qt[1]),ue(Qt[3]),ue(Qt[1]),ue(Qt[2]),ue(Qt[3])}function jt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function ue(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yd[s.type]().fromJSON(s)),new i(n,t.options)}},Hx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],u=t[s*3+2],m=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ft(a,1-c),new ft(l,1-f),new ft(d,1-u),new ft(m,1-x)]:[new ft(o,1-c),new ft(h,1-f),new ft(p,1-u),new ft(g,1-x)]}};Bo=class i extends be{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ye(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new O,d=new ft,p=new O,u=new O,m=new O,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,p.x=x*1,p.y=-g,p.z=x*0,m.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:m.normalize(),c.push(m.x,m.y,m.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,p.x=x*1,p.y=-g,p.z=x*0,u.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),c.push(p.x,p.y,p.z),m.copy(u)}for(let _=0;_<=e;_++){let w=n+_*h*s,b=Math.sin(w),T=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*b,f.y=t[M].y,f.z=t[M].x*T,a.push(f.x,f.y,f.z),d.x=_/e,d.y=M/(t.length-1),o.push(d.x,d.y);let v=c[3*M+0]*b,y=c[3*M+1],R=c[3*M+0]*T;l.push(v,y,R)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let b=w+_*t.length,T=b,M=b+t.length,v=b+t.length+1,y=b+1;r.push(T,M,y),r.push(v,y,M)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Fs=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,p=[],u=[],m=[],g=[];for(let x=0;x<h;x++){let _=x*d-a;for(let w=0;w<l;w++){let b=w*f-r;u.push(b,-_,0),m.push(0,0,1),g.push(w/o),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let _=0;_<o;_++){let w=_+l*x,b=_+l*(x+1),T=_+1+l*(x+1),M=_+1+l*x;p.push(w,b,M),p.push(b,T,M)}this.setIndex(p),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ea=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new O,d=new O,p=[],u=[],m=[],g=[];for(let x=0;x<=n;x++){let _=[],w=x/n,b=a+w*o,T=t*Math.cos(b),M=Math.sqrt(t*t-T*T),v=0;x===0&&a===0?v=.5/e:x===n&&c===Math.PI&&(v=-.5/e);for(let y=0;y<=e;y++){let R=y/e,C=s+R*r;f.x=-M*Math.cos(C),f.y=T,f.z=M*Math.sin(C),u.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),g.push(R+v,1-w),_.push(l++)}h.push(_)}for(let x=0;x<n;x++)for(let _=0;_<e;_++){let w=h[x][_+1],b=h[x][_],T=h[x+1][_],M=h[x+1][_+1];(x!==0||a>0)&&p.push(w,b,M),(x!==n-1||c<Math.PI)&&p.push(b,T,M)}this.setIndex(p),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(m,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ko=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new O,p=new O,u=new O;for(let m=0;m<=n;m++){let g=a+m/n*o;for(let x=0;x<=s;x++){let _=x/s*r;p.x=(t+e*Math.cos(g))*Math.cos(_),p.y=(t+e*Math.cos(g))*Math.sin(_),p.z=e*Math.sin(g),l.push(p.x,p.y,p.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),u.subVectors(p,d).normalize(),h.push(u.x,u.y,u.z),f.push(x/s),f.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,_=(s+1)*(m-1)+g-1,w=(s+1)*(m-1)+g,b=(s+1)*m+g;c.push(x,_,b),c.push(_,w,b)}this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};um={clone:kr,merge:Vn},Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$x=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=$x,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=qx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fc=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ca=class extends dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},zo=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=Qc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oc=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bc=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};nr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kc=class extends nr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xd:r=t,o=2*e-n;break;case vd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xd:a=t,c=2*n-e;break;case vd:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,u=(n-e)/(s-e),m=u*u,g=m*u,x=-d*g+2*d*m-d*u,_=(1+d)*g+(-1.5-2*d)*m+(-.5+d)*u+1,w=(-1-p)*g+(1.5+p)*m+.5*u,b=p*g-p*m;for(let T=0;T!==o;++T)r[T]=x*a[h+T]+_*a[l+T]+w*a[c+T]+b*a[f+T];return r}},zc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},Gc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vc=class extends nr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let u=(n-e)/(s-e),m=1-u;for(let g=0;g!==o;++g)r[g]=a[l+g]*m+a[c+g]*u;return r}let d=o*2,p=t-1;for(let u=0;u!==o;++u){let m=a[l+u],g=a[c+u],x=p*d+u*2,_=f[x],w=f[x+1],b=t*d+u*2,T=h[b],M=h[b+1],v=Zx(n,e,_,T,s);r[u]=dm(v,m,w,M,g)}return r}};oi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oc(t.settings)&&(n.settings={inTangents:da(t.settings.inTangents,Array),outTangents:da(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case go:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case uc:e=this.InterpolantFactoryMethodSmooth;break;case md:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return uc;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oc(this.settings)&&(v0(this.settings.inTangents,t),v0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oc(this.settings)&&(_0(this.settings.inTangents,t),_0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){te("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){te("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Y1(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){te("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,p=f+n;for(let u=0;u!==n;++u){let m=e[f+u];if(m!==e[d+u]||m!==e[p+u]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Mc;ir=class extends oi{constructor(t,e,n){super(t,e,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=go;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;Hc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Hc.prototype.ValueTypeName="color";Wc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Wc.prototype.ValueTypeName="number";qc=class extends nr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Go=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qc(this.times,this.values,this.getValueSize(),t)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;sr=class extends oi{constructor(t,e,n){super(t,e,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=go;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;Xc=class extends oi{constructor(t,e,n,s){super(t,e,n,s)}};Xc.prototype.ValueTypeName="vector";$c=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],u=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fm=new $c,Yc=class{constructor(t){this.manager=t!==void 0?t:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yc.DEFAULT_MATERIAL_NAME="__DEFAULT";Ra=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vo=class extends Ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fd=new ee,y0=new O,M0=new O,Ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;y0.setFromMatrixPosition(t.matrixWorld),e.position.copy(y0),M0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(M0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===xa||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lc=new O,cc=new Kn,Qi=new O,Wo=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lc,cc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,Qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lc,cc,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lc,cc,Qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Zs=new O,b0=new ft,S0=new ft,Rn=class extends Wo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(Bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,b0,S0),e.subVectors(S0,b0)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wd=class extends Ho{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Dr=class extends Ra{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qo=class extends Wo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Td=class extends Ho{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Xo=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},fa=-90,pa=1,Pa=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(fa,pa,t,e);s.layers=this.layers,this.add(s);let r=new Rn(fa,pa,t,e);r.layers=this.layers,this.add(r);let a=new Rn(fa,pa,t,e);a.layers=this.layers,this.add(a);let o=new Rn(fa,pa,t,e);o.layers=this.layers,this.add(o);let c=new Rn(fa,pa,t,e);c.layers=this.layers,this.add(c);let l=new Rn(fa,pa,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Zc=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},tf="\\[\\]\\.:\\/",Jx=new RegExp("["+tf+"]","g"),ef="[^"+tf+"]",Kx="[^"+tf.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",ef),Qx=/(WCOD+)?/.source.replace("WCOD",Kx),tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ef),ev=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ef),nv=new RegExp("^"+jx+Qx+tv+ev+"$"),iv=["material","materials","bones","map"],hc=["__proto__","constructor","prototype"],Ad=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(t){let e=nv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(hc.includes(n)||hc.includes(e.objectIndex)||hc.includes(s)||hc.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;te("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Ad;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];fS=new Float32Array(1),lf=class lf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lf.prototype.isMatrix2=!0;Ed=lf;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Nm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function dv(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),c.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,h){let f=l.array,d=l.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let u=1;u<d.length;u++){let m=d[p],g=d[u];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++p,d[p]=g)}d.length=p+1;for(let u=0,m=d.length;u<m;u++){let g=d[u];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}function Vh(i,t,e){return new ll(i,{minFilter:Gi,generateMipmaps:t,type:Hi,colorSpace:xo,depthBuffer:e})}function Fa(i,t,e){return new $n({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Dn,blending:Nr,depthTest:!1,depthWrite:!1})}function pm(i){return Fa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mm(i){return Fa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Yy(){return Fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Jy(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,c,l,h=null,f=0,d=null,p=new WeakMap,u=null;function m(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let v=M.mapping;(v===Bs||v===ar||v===Jo||v===Ko)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(T):M=t.get(M)}return M}function g(T){let M=T.background,v=p.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==y){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;u===null&&(u=new df(i)),v.renderTarget=u.fromTexture(M,y,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function x(T){let M=!1,v=m(T);v===null?w(a,o):v&&v.isColor&&(w(v,1),M=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,M){let v=m(M);v&&v.isCubeTexture?(l===void 0&&(l=new oe(new os(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:kr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zy.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fm),l.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ve,(h!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new oe(new Fs(2,2),new $n({name:"BackgroundMaterial",uniforms:kr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Re.getTransfer(v.colorSpace)!==Ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function w(T,M){T.getRGB(kh,Qd(i)),e.buffers.color.setClear(kh.r,kh.g,kh.b,M,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:x,addToRenderList:_,dispose:b}}function Ky(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(L,N,D,G,P){let U=!1,F=f(L,G,D,N);r!==F&&(r=F,l(r.object)),U=p(L,G,D,P),U&&u(L,G,D,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,b(L,N,D,G),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function f(L,N,D,G){let P=G.wireframe===!0,U=n[N.id];U===void 0&&(U={},n[N.id]=U);let F=L.isInstancedMesh===!0?L.id:0,z=U[F];z===void 0&&(z={},U[F]=z);let B=z[D.id];B===void 0&&(B={},z[D.id]=B);let q=B[P];return q===void 0&&(q=d(c()),B[P]=q),q}function d(L){let N=[],D=[],G=[];for(let P=0;P<e;P++)N[P]=0,D[P]=0,G[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:G,object:L,attributes:{},index:null}}function p(L,N,D,G){let P=r.attributes,U=N.attributes,F=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let Z=P[B],it=U[B];if(it===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),Z===void 0||Z.attribute!==it||it&&Z.data!==it.data)return!0;F++}return r.attributesNum!==F||r.index!==G}function u(L,N,D,G){let P={},U=N.attributes,F=0,z=D.getAttributes();for(let B in z)if(z[B].location>=0){let Z=U[B];Z===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let it={};it.attribute=Z,Z&&Z.data&&(it.data=Z.data),P[B]=it,F++}r.attributes=P,r.attributesNum=F,r.index=G}function m(){let L=r.newAttributes;for(let N=0,D=L.length;N<D;N++)L[N]=0}function g(L){x(L,0)}function x(L,N){let D=r.newAttributes,G=r.enabledAttributes,P=r.attributeDivisors;D[L]=1,G[L]===0&&(i.enableVertexAttribArray(L),G[L]=1),P[L]!==N&&(i.vertexAttribDivisor(L,N),P[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let D=0,G=N.length;D<G;D++)N[D]!==L[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function w(L,N,D,G,P,U,F){F===!0?i.vertexAttribIPointer(L,N,D,P,U):i.vertexAttribPointer(L,N,D,G,P,U)}function b(L,N,D,G){m();let P=G.attributes,U=D.getAttributes(),F=N.defaultAttributeValues;for(let z in U){let B=U[z];if(B.location>=0){let q=P[z];if(q===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){let Z=q.normalized,it=q.itemSize,yt=t.get(q);if(yt===void 0)continue;let W=yt.buffer,rt=yt.type,Ct=yt.bytesPerElement,gt=rt===i.INT||rt===i.UNSIGNED_INT||q.gpuType===eh;if(q.isInterleavedBufferAttribute){let ut=q.data,At=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Oe=q.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Ht=0;Ht<B.locationSize;Ht++)x(B.location+Ht,ut.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ht=0;Ht<B.locationSize;Ht++)g(B.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ht=0;Ht<B.locationSize;Ht++)w(B.location+Ht,it/B.locationSize,rt,Z,At*Ct,(Oe+it/B.locationSize*Ht)*Ct,gt)}else{if(q.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)x(B.location+ut,q.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<B.locationSize;ut++)g(B.location+ut);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ut=0;ut<B.locationSize;ut++)w(B.location+ut,it/B.locationSize,rt,Z,it*Ct,it/B.locationSize*ut*Ct,gt)}}else if(F!==void 0){let Z=F[z];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}_()}function T(){R();for(let L in n){let N=n[L];for(let D in N){let G=N[D];for(let P in G){let U=G[P];for(let F in U)h(U[F].object),delete U[F];delete G[P]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let D in N){let G=N[D];for(let P in G){let U=G[P];for(let F in U)h(U[F].object),delete U[F];delete G[P]}}delete n[L.id]}function v(L){for(let N in n){let D=n[N];for(let G in D){let P=D[G];if(P[L.id]===void 0)continue;let U=P[L.id];for(let F in U)h(U[F].object),delete U[F];delete P[L.id]}}}function y(L){for(let N in n){let D=n[N],G=L.isInstancedMesh===!0?L.id:0,P=D[G];if(P!==void 0){for(let U in P){let F=P[U];for(let z in F)h(F[z].object),delete F[z];delete P[U]}delete D[G],Object.keys(D).length===0&&delete n[N]}}}function R(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function jy(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Qn&&v!==Gn&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&($t("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:M}}function tM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Bi,o=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let u=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,x=i.get(f);if(!s||u===null||u.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,w=_*4,b=x.clippingState||null;c.value=b,b=h(u,d,w,p);for(let T=0;T!==w;++T)b[T]=e[T];x.clippingState=b,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,u){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=c.value,u!==!0||g===null){let x=p+m*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,b=p;w!==m;++w,b+=4)a.copy(f[w]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function aM(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Om}u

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
	`)}function oM(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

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
	`)}function lM(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nM}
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
	`)}function cM(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Jo||p===Ko)if(t.has(d)){let u=t.get(d).texture;return o(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let m=new ll(u.height);return m.fromEquirectangularTexture(i,d),t.set(d,m),d.addEventListener("dispose",l),o(m.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,u=p===Jo||p===Ko,m=p===Bs||p===ar;if(u||m){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Na(i)),g=u?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return u&&_&&_.height>0||m&&_&&c(_)?(n===null&&(n=new Na(i)),g=u?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===Jo?d.mapping=Bs:p===Ko&&(d.mapping=ar),d}function c(d){let p=0,u=6;for(let m=0;m<u;m++)d[m]!==void 0&&p++;return p===u}function l(d){let p=d.target;p.removeEventListener("dispose",l);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yi("WebGLRenderer: "+n+" extension not supported."),s}}}function uM(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(u=>delete s[u]);function o(u){c(u.target)}function c(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id],a.unregister(u);let m=r.get(u);m&&(t.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function l(u,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),e.memory.geometries++),m}function h(u){let m=u.attributes;for(let g in m)t.update(m[g],i.ARRAY_BUFFER)}function f(u){let m=u.index,g=u.attributes.position,x=0;if(g===void 0)return;let _=m!==null?m.count:g.count-1,w=g.count>=65535?Ks:Js,b=new w(Math.ceil(_/3)*6,1),T=b.array;if(m!==null){let v=m.array;x=m.version;for(let y=0,R=0;y<_;y+=3){let C=v[y+0],L=v[y+1],N=v[y+2];T[R++]=C,T[R++]=L,T[R++]=L,T[R++]=N,T[R++]=N,T[R++]=C}}else{x=g.version;for(let v=0,y=0;v<_;v+=3){let R=v+0,C=v+1,L=v+2;T[y++]=R,T[y++]=C,T[y++]=C,T[y++]=L,T[y++]=L,T[y++]=R}}b.version=x;let M=r.get(u);M&&t.remove(M),r.set(u,b)}function d(u){let m=r.get(u);if(m){let g=u.index;g!==null&&m.version<g.version&&f(u)}else f(u);return r.get(u)}function p(){for(let u in s){let m=s[u].deref();m!==void 0&&c(m)}}return{get:l,update:h,getWireframeAttribute:d,dispose:p}}function dM(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function fM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pM(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;p===!0&&(w=1),u===!0&&(w=2),m===!0&&(w=3);let b=o.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*T*4*f),v=new yo(M,b,T,f);v.type=Gn,v.needsUpdate=!0;let y=w*4;for(let C=0;C<f;C++){let L=g[C],N=x[C],D=_[C],G=b*T*4*C;for(let P=0;P<L.count;P++){let U=P*y;p===!0&&(s.fromBufferAttribute(L,P),M[G+U+0]=s.x,M[G+U+1]=s.y,M[G+U+2]=s.z,M[G+U+3]=0),u===!0&&(s.fromBufferAttribute(N,P),M[G+U+4]=s.x,M[G+U+5]=s.y,M[G+U+6]=s.z,M[G+U+7]=0),m===!0&&(s.fromBufferAttribute(D,P),M[G+U+8]=s.x,M[G+U+9]=s.y,M[G+U+10]=s.z,M[G+U+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new ft(b,T)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let m=0;m<l.length;m++)p+=l[m];let u=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",u),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mM(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,d=t.get(l,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function xM(i,t,e,n,s,r){let a=new ri(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new be;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let f=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,f),p=new qo(-1,1,1,-1,0,1),u=null,m=null,g=!1,x,_=null,w=[],b=!1,T=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),c!==null&&c.setSize(M,v);for(let y=0;y<w.length;y++){let R=w[y];R.setSize&&R.setSize(M,v)}},this.setEffects=function(M){w=M,b=w.length>0&&w[0].isRenderPass===!0;let v=a.width,y=a.height;w.length>0&&o===null&&(o=new ri(v,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),c=new ri(v,y,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(C=>C.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new Ls(v,y),r===!0&&(l.format=cs,l.type=Or)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let C=0;C<w.length;C++){let L=w[C];L.setSize&&L.setSize(v,y),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(M,v){if(g||M.toneMapping===ls&&w.length===0)return!1;if(_=v,v!==null){let y=v.width,R=v.height;(a.width!==y||a.height!==R)&&this.setSize(y,R)}return b===!1&&M.setRenderTarget(a),x=M.toneMapping,M.toneMapping=ls,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let R=a,C=o;for(let L=0;L<w.length;L++){let N=w[L];N.enabled!==!1&&(N.render(M,C,R,y),N.needsSwap!==!1&&(R=C,C=C===o?c:o))}if(u!==M.outputColorSpace||m!==M.toneMapping){u=M.outputColorSpace,m=M.toneMapping,f.defines={},Re.getTransfer(u)===Ve&&(f.defines.SRGB_TRANSFER="");let L=gM[m];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(_),M.render(d,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Oa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function wn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wh(i,t){let e=_m[t];e===void 0&&(e=new Int32Array(t),_m[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function yM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(wn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function MM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function bM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),Tn(e,n)}}function SM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),Tn(e,n)}}function wM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(wn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(wn(e,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),Tn(e,n)}}function TM(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function AM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function EM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function CM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function RM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function PM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(wn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function IM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(wn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function LM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(wn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function qh(i){return i.version===0&&(i.compareFunction=Yd,i.needsUpdate=!0),i}function DM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qh(zm):r=km,e.setTexture2D(t||r,s)}function UM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hm,s)}function NM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qh(Gm):r=Wm,e.setTextureCube(t||r,s)}function FM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vm,s)}function OM(i){switch(i){case 5126:return vM;case 35664:return _M;case 35665:return yM;case 35666:return MM;case 35674:return bM;case 35675:return SM;case 35676:return wM;case 5124:case 35670:return TM;case 35667:case 35671:return AM;case 35668:case 35672:return EM;case 35669:case 35673:return CM;case 5125:return RM;case 36294:return PM;case 36295:return IM;case 36296:return LM;case 35678:case 36198:case 36298:case 36306:case 35682:return DM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return NM;case 36289:case 36303:case 36311:case 36292:return FM}}function BM(i,t){i.uniform1fv(this.addr,t)}function kM(i,t){let e=Oa(t,this.size,2);i.uniform2fv(this.addr,e)}function zM(i,t){let e=Oa(t,this.size,3);i.uniform3fv(this.addr,e)}function GM(i,t){let e=Oa(t,this.size,4);i.uniform4fv(this.addr,e)}function VM(i,t){let e=Oa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function HM(i,t){let e=Oa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function WM(i,t){let e=Oa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qM(i,t){i.uniform1iv(this.addr,t)}function XM(i,t){i.uniform2iv(this.addr,t)}function $M(i,t){i.uniform3iv(this.addr,t)}function YM(i,t){i.uniform4iv(this.addr,t)}function ZM(i,t){i.uniform1uiv(this.addr,t)}function JM(i,t){i.uniform2uiv(this.addr,t)}function KM(i,t){i.uniform3uiv(this.addr,t)}function jM(i,t){i.uniform4uiv(this.addr,t)}function QM(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qh(zm):a=km;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function t2(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hm,r[a])}function e2(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qh(Gm):a=Wm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function n2(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);wn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vm,r[a])}function i2(i){switch(i){case 5126:return BM;case 35664:return kM;case 35665:return zM;case 35666:return GM;case 35674:return VM;case 35675:return HM;case 35676:return WM;case 5124:case 35670:return qM;case 35667:case 35671:return XM;case 35668:case 35672:return $M;case 35669:case 35673:return YM;case 5125:return ZM;case 36294:return JM;case 36295:return KM;case 36296:return jM;case 35678:case 36198:case 36298:case 36306:case 35682:return QM;case 35679:case 36299:case 36307:return t2;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return n2}}function Sm(i,t){i.seq.push(t),i.map[t.id]=t}function s2(i,t,e){let n=i.name,s=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),a=hf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sm(e,l===void 0?new ff(o,i,t):new pf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new mf(o),Sm(e,f)),e=f}}}function wm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function o2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function l2(i){Re._getMatrix(Tm,Re.workingColorSpace,i);let t=`mat3( ${Tm.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case vo:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Am(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+o2(i.getShaderSource(t),o)}else return r}function c2(i,t){let e=l2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function u2(i,t){let e=h2[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function d2(){Re.getLuminanceCoefficients(zh);let i=zh.x.toFixed(4),t=zh.y.toFixed(4),e=zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ol).join(`
`)}function p2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ol(i){return i!==""}function Em(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function gf(i){return i.replace(g2,x2)}function x2(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gf(e)}function Rm(i){return i.replace(v2,_2)}function _2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pm(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function M2(i){return y2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function S2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function T2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":w2[i.combine]||"ENVMAP_BLENDING_NONE"}function A2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=M2(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S2(e),f=T2(e),d=f2(e),p=p2(r),u=s.createProgram(),m,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ol).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ol).join(`
`),g.length>0&&(g+=`
`)):(m=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ol).join(`
`),g=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Me.tonemapping_pars_fragment:"",e.toneMapping!==ls?u2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,c2("linearToOutputTexel",e.outputColorSpace),d2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ol).join(`
`)),a=gf(a),a=Em(a,e),a=Cm(a,e),o=gf(o),o=Em(o,e),o=Cm(o,e),a=Rm(a),o=Rm(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Zd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+m+a,w=x+g+o,b=wm(s,s.VERTEX_SHADER,_),T=wm(s,s.FRAGMENT_SHADER,w);s.attachShader(u,b),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function M(C){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(u)||"",N=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(T)||"",G=L.trim(),P=N.trim(),U=D.trim(),F=!0,z=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,b,T);else{let B=Am(s,b,"vertex"),q=Am(s,T,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+B+`
`+q)}else G!==""?$t("WebGLProgram: Program Info Log:",G):(P===""||U==="")&&(z=!1);z&&(C.diagnostics={runnable:F,programLog:G,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(b),s.deleteShader(T),v=new Ua(s,u),y=m2(s,u)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let y;this.getAttributes=function(){return y===void 0&&M(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(u,r2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a2++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=T,this}function C2(i){return i===or||i===nl||i===il}function R2(i,t,e,n,s,r){let a=new Mo,o=new xf,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function u(v,y,R,C,L,N){let D=C.fog,G=L.geometry,P=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||P,U),z=d[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Z=q!==void 0?q.length:0,it=0;G.morphAttributes.position!==void 0&&(it=1),G.morphAttributes.normal!==void 0&&(it=2),G.morphAttributes.color!==void 0&&(it=3);let yt,W,rt,Ct;if(z){let Pt=us[z];yt=Pt.vertexShader,W=Pt.fragmentShader}else{yt=v.vertexShader,W=v.fragmentShader;let Pt=o.getVertexShaderStage(v),_e=o.getFragmentShaderStage(v);o.update(v,Pt,_e),rt=Pt.id,Ct=_e.id}let gt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),At=L.isInstancedMesh===!0,Oe=L.isBatchedMesh===!0,Ht=!!v.map,jt=!!v.matcap,ue=!!F,K=ue&&F.isPMREMTexture===!0,mt=!!v.aoMap,dt=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,Qt=!!v.displacementMap,Wt=!!v.emissiveMap,Se=!!v.metalnessMap,Ee=!!v.roughnessMap,Be=v.anisotropy>0,H=v.clearcoat>0,mn=v.diffuseRoughness>0,we=v.dispersion>0,Ye=v.retroreflectivity>0,vt=v.iridescence>0,hn=v.sheen>0,Jt=v.transmission>0,ae=Be&&!!v.anisotropyMap,I=H&&!!v.clearcoatMap,A=H&&!!v.clearcoatNormalMap,X=H&&!!v.clearcoatRoughnessMap,ot=mn&&!!v.diffuseRoughnessMap,st=vt&&!!v.iridescenceMap,_t=vt&&!!v.iridescenceThicknessMap,St=hn&&!!v.sheenColorMap,et=hn&&!!v.sheenRoughnessMap,nt=!!v.specularMap,Mt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,k=Jt&&!!v.transmissionMap,j=Jt&&!!v.thicknessMap,lt=!!v.gradientMap,pt=!!v.alphaMap,Et=v.alphaTest>0,Rt=!!v.alphaHash,ne=!!v.extensions,ct=ls;v.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let ve=K?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Gt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:yt,fragmentShader:W,defines:v.defines,customVertexShaderID:rt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Oe,batchingColor:Oe&&L._colorsTexture!==null,instancing:At,instancingColor:At&&L.instanceColor!==null,instancingMorph:At&&L.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:jt,envMap:ue,envMapMode:ue&&F.mapping,envMapPMREM:K,envMapMaxLod:K?ve.length-1:null,envMapSize:K?ve[0].width:null,aoMap:mt,lightMap:dt,bumpMap:Dt,normalMap:bt,displacementMap:Qt,emissiveMap:Wt,normalMapObjectSpace:bt&&v.normalMapType===Y0,normalMapTangentSpace:bt&&v.normalMapType===sl,packedNormalMap:bt&&v.normalMapType===sl&&C2(v.normalMap.format),metalnessMap:Se,roughnessMap:Ee,anisotropy:Be,anisotropyMap:ae,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:mn,diffuseRoughnessMap:ot,dispersion:we,retroreflection:Ye,iridescence:vt,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:hn,sheenColorMap:St,sheenRoughnessMap:et,specularMap:nt,specularColorMap:Mt,specularIntensityMap:Ut,transmission:Jt,transmissionMap:k,thicknessMap:j,gradientMap:lt,opaque:v.transparent===!1&&v.blending===La&&v.alphaToCoverage===!1,alphaMap:pt,alphaTest:Et,alphaHash:Rt,combine:v.combine,mapUv:Ht&&p(v.map.channel),aoMapUv:mt&&p(v.aoMap.channel),lightMapUv:dt&&p(v.lightMap.channel),bumpMapUv:Dt&&p(v.bumpMap.channel),normalMapUv:bt&&p(v.normalMap.channel),displacementMapUv:Qt&&p(v.displacementMap.channel),emissiveMapUv:Wt&&p(v.emissiveMap.channel),metalnessMapUv:Se&&p(v.metalnessMap.channel),roughnessMapUv:Ee&&p(v.roughnessMap.channel),anisotropyMapUv:ae&&p(v.anisotropyMap.channel),clearcoatMapUv:I&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(v.sheenRoughnessMap.channel),specularMapUv:nt&&p(v.specularMap.channel),specularColorMapUv:Mt&&p(v.specularColorMap.channel),specularIntensityMapUv:Ut&&p(v.specularIntensityMap.channel),transmissionMapUv:k&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:pt&&p(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(bt||Be),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Ht||pt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:it,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&Re.getTransfer(v.map.colorSpace)===Ve,decodeVideoTextureEmissive:Wt&&v.emissiveMap.isVideoTexture===!0&&Re.getTransfer(v.emissiveMap.colorSpace)===Ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yn,flipSided:v.side===Dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ne&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&v.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)y.push(R),y.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(g(y,v),x(y,v)),y.push(v.customProgramCacheKey),y.join()}function g(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function x(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let y=d[v.type],R;if(y){let C=us[y];R=um.clone(C.uniforms)}else R=v.uniforms;return R}function w(v,y){let R=h.get(y);return R!==void 0?++R.usedTimes:(R=new A2(i,y,v,s),l.push(R),h.set(y,R)),R}function b(v){if(--v.usedTimes===0){let y=l.indexOf(v);l[y]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:u,getProgramCacheKey:m,getUniforms:_,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:l,dispose:M}}function P2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function I2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,u,m,g,x){let _=i[t];return _===void 0?(_={id:d.id,object:d,geometry:p,material:u,materialVariant:a(d),groupOrder:m,renderOrder:d.renderOrder,z:g,group:x},i[t]=_):(_.id=d.id,_.object=d,_.geometry=p,_.material=u,_.materialVariant=a(d),_.groupOrder=m,_.renderOrder=d.renderOrder,_.z=g,_.group=x),t++,_}function c(d,p,u,m,g,x,_){_.reversedDepth===!0&&(g=-g);let w=o(d,p,u,m,g,x);u.transmission>0?n.push(w):u.transparent===!0?s.push(w):e.push(w)}function l(d,p,u,m,g,x){let _=o(d,p,u,m,g,x);u.transmission>0?n.unshift(_):u.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,p){e.length>1&&e.sort(d||I2),n.length>1&&n.sort(p||Im),s.length>1&&s.sort(p||Im)}function f(){for(let d=t,p=i.length;d<p;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function L2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lm,i.set(n,[a])):s>=r.length?(a=new Lm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function D2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Kt};break;case"SpotLight":e={position:new O,direction:new O,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function U2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function F2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function O2(i){let t=new D2,e=U2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ee,a=new ee;function o(l){let h=0,f=0,d=0,p=0,u=0,m=0,g=0,x=0,_=0,w=0,b=0,T=0,M=0,v=0,y=0,R=0;l.sort(F2);for(let L=0,N=l.length;L<N;L++){let D=l[L],G=D.color,P=D.intensity,U=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*P,f+=G.g*P,d+=G.b*P;else if(D.isSunLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[u]=q,n.sunShadowMap[u]=F;let Z=B.getViewportCount();for(let it=0;it<Z;it++)n.sunShadowMatrix[m+it]=B.getMatrix(it),n.sunShadowCascade[m+it]=B._cascadeData[it];m+=Z,u++}n.sun[p]=z,p++}else if(D.isDirectionalLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=z,g++}else if(D.isSpotLight){let z=t.get(D);z.position.setFromMatrixPosition(D.matrixWorld),z.color.copy(G).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(D.angle),z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),z.decay=D.decay,n.spot[_]=z;let B=D.shadow;if(D.map&&(n.spotLightMap[y]=D.map,y++,B.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[_]=B.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=F,v++}_++}else if(D.isRectAreaLight){let z=t.get(D);z.color.copy(G).multiplyScalar(P),z.halfWidth.set(D.width*.5,0,0),z.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=z,w++}else if(D.isPointLight){let z=t.get(D);if(z.color.copy(D.color).multiplyScalar(D.intensity),z.distance=D.distance,z.decay=D.decay,D.castShadow){let B=D.shadow,q=e.get(D);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,n.pointShadow[x]=q,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=D.shadow.matrix,M++}n.point[x]=z,x++}else if(D.isHemisphereLight){let z=t.get(D);z.skyColor.copy(D.color).multiplyScalar(P),z.groundColor.copy(D.groundColor).multiplyScalar(P),n.hemi[b]=z,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==_||C.rectAreaLength!==w||C.hemiLength!==b||C.numSunShadows!==u||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=w,n.point.length=x,n.hemi.length=b,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,C.sunLength=p,C.directionalLength=g,C.pointLength=x,C.spotLength=_,C.rectAreaLength=w,C.hemiLength=b,C.numSunShadows=u,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=y,n.version=N2++)}function c(l,h){let f=0,d=0,p=0,u=0,m=0,g=0,x=h.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let b=l[_];if(b.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),f++}else if(b.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(b.isSpotLight){let T=n.spot[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),u++}else if(b.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),a.identity(),r.copy(b.matrixWorld),r.premultiply(x),a.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(x),p++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function Dm(i){let t=new O2(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function B2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dm(i),t.set(s,[o])):r>=a.length?(o=new Dm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function H2(i,t,e){let n=new Qs,s=new ft,r=new ft,a=new Pe,o=new Oc,c=new Bc,l={},h=e.maxTextureSize,f={[rr]:Dn,[Dn]:rr,[Yn]:Yn},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:k2,fragmentShader:z2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let u=new be;u.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new oe(u,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let x=this.type;this.render=function(M,v,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===A0&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Nr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(P=>P.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,P=M.length;G<P;G++){let U=M[G],F=U.shadow;if(F===void 0){$t("WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=B,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ia){if(U.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ri(s.x,s.y,{format:or,type:Hi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),F.map.texture.name=U.name+".shadowMap",F.map.depthTexture=new Ls(s.x,s.y,Gn),F.map.depthTexture.name=U.name+".shadowMapDepth",F.map.depthTexture.format=es,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on}else U.isPointLight?(F.map=new ll(s.x),F.map.depthTexture=new Ro(s.x,Vi)):(F.map=new ri(s.x,s.y),F.map.depthTexture=new Ls(s.x,s.y,Vi)),F.map.depthTexture.name=U.name+".shadowMap",F.map.depthTexture.format=es,this.type===$o?(F.map.depthTexture.compareFunction=B?$d:Xd,F.map.depthTexture.minFilter=bn,F.map.depthTexture.magFilter=bn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=on,F.map.depthTexture.magFilter=on);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();U.isPointLight!==!0&&F.updateMatrices(U,y);let Z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:y.layers;for(let it=0;it<q;it++){let yt=F.getCamera(it);if(U.isPointLight){let W=F.camera,rt=F.matrix,Ct=U.distance||W.far;Ct!==W.far&&(W.far=Ct,W.updateProjectionMatrix()),al.setFromMatrixPosition(U.matrixWorld),W.position.copy(al),uf.copy(W.position),uf.add(G2[it]),W.up.copy(V2[it]),W.lookAt(uf),W.updateMatrixWorld(),rt.makeTranslation(-al.x,-al.y,-al.z),Um.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Um,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,it),i.clear();else{it===0&&(i.setRenderTarget(F.map),i.clear());let W=F.getViewport(it);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),N.viewport(a)}n=F.getFrustum(it),b(v,y,yt,U,Z,this.type)}F.isPointLightShadow!==!0&&this.type===Ia&&_(F,y),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,i.setRenderTarget(R,C,L)};function _(M,v){let y=t.update(m);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new ri(s.x,s.y,{format:or,type:Hi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,m,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,y,p,m,null)}function w(M,v,y,R){let C=null,L=y.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=C.uuid,D=v.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let P=G[D];P===void 0&&(P=C.clone(),G[D]=P,v.addEventListener("dispose",T)),C=P}if(C.visible=v.visible,C.wireframe=v.wireframe,R===Ia?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=i.properties.get(C);N.light=y}return C}function b(M,v,y,R,C,L){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ia)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,M.matrixWorld);let G=t.update(M),P=M.material;if(Array.isArray(P)){let U=G.groups;for(let F=0,z=U.length;F<z;F++){let B=U[F],q=P[B.materialIndex];if(q&&q.visible){let Z=w(M,q,R,L);M.onBeforeShadow(i,M,v,y,G,Z,B),i.renderBufferDirect(y,null,G,Z,M,B),M.onAfterShadow(i,M,v,y,G,Z,B)}}}else if(P.visible){let U=w(M,P,R,L);M.onBeforeShadow(i,M,v,y,G,U,null),i.renderBufferDirect(y,null,G,U,M,null),M.onAfterShadow(i,M,v,y,G,U,null)}}let D=M.children;for(let G=0,P=D.length;G<P;G++)b(D[G],v,y,R,C,L)}function T(M){M.target.removeEventListener("dispose",T);for(let y in l){let R=l[y],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function W2(i,t){function e(){let k=!1,j=new Pe,lt=null,pt=new Pe(0,0,0,0);return{setMask:function(Et){lt!==Et&&!k&&(i.colorMask(Et,Et,Et,Et),lt=Et)},setLocked:function(Et){k=Et},setClear:function(Et,Rt,ne,ct,ve){ve===!0&&(Et*=ct,Rt*=ct,ne*=ct),j.set(Et,Rt,ne,ct),pt.equals(j)===!1&&(i.clearColor(Et,Rt,ne,ct),pt.copy(j))},reset:function(){k=!1,lt=null,pt.set(-1,0,0,0)}}}function n(){let k=!1,j=!1,lt=null,pt=null,Et=null;return{setReversed:function(Rt){if(j!==Rt){let ne=t.get("EXT_clip_control");Rt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),j=Rt;let ct=Et;Et=null,this.setClear(ct)}},getReversed:function(){return j},setTest:function(Rt){Rt?ut(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Rt){lt!==Rt&&!k&&(i.depthMask(Rt),lt=Rt)},setFunc:function(Rt){if(j&&(Rt=rm[Rt]),pt!==Rt){switch(Rt){case fc:i.depthFunc(i.NEVER);break;case pc:i.depthFunc(i.ALWAYS);break;case mc:i.depthFunc(i.LESS);break;case ga:i.depthFunc(i.LEQUAL);break;case gc:i.depthFunc(i.EQUAL);break;case xc:i.depthFunc(i.GEQUAL);break;case vc:i.depthFunc(i.GREATER);break;case _c:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pt=Rt}},setLocked:function(Rt){k=Rt},setClear:function(Rt){Et!==Rt&&(Et=Rt,j&&(Rt=1-Rt),i.clearDepth(Rt))},reset:function(){k=!1,lt=null,pt=null,Et=null,j=!1}}}function s(){let k=!1,j=null,lt=null,pt=null,Et=null,Rt=null,ne=null,ct=null,ve=null;return{setTest:function(Gt){k||(Gt?ut(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Gt){j!==Gt&&!k&&(i.stencilMask(Gt),j=Gt)},setFunc:function(Gt,Pt,_e){(lt!==Gt||pt!==Pt||Et!==_e)&&(i.stencilFunc(Gt,Pt,_e),lt=Gt,pt=Pt,Et=_e)},setOp:function(Gt,Pt,_e){(Rt!==Gt||ne!==Pt||ct!==_e)&&(i.stencilOp(Gt,Pt,_e),Rt=Gt,ne=Pt,ct=_e)},setLocked:function(Gt){k=Gt},setClear:function(Gt){ve!==Gt&&(i.clearStencil(Gt),ve=Gt)},reset:function(){k=!1,j=null,lt=null,pt=null,Et=null,Rt=null,ne=null,ct=null,ve=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},d={},p=new WeakMap,u=[],m=null,g=!1,x=null,_=null,w=null,b=null,T=null,M=null,v=null,y=new Kt(0,0,0),R=0,C=!1,L=null,N=null,D=null,G=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=z>=2);let q=null,Z={},it=i.getParameter(i.SCISSOR_BOX),yt=i.getParameter(i.VIEWPORT),W=new Pe().fromArray(it),rt=new Pe().fromArray(yt);function Ct(k,j,lt,pt){let Et=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(k,Rt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<lt;ne++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(j+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Rt}let gt={};gt[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(ga),bt(!1),Qt(Cd),ut(i.CULL_FACE),dt(Nr);function ut(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function At(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Oe(k,j){return k===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[k]===j?!1:(i.bindFramebuffer(k,j),d[k]=j,!0)}function Ht(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),d[k]||null}function jt(k,j){let lt=u,pt=!1;if(k){lt=p.get(j),lt===void 0&&(lt=[],p.set(j,lt));let Et=k.textures;if(lt.length!==Et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,ne=Et.length;Rt<ne;Rt++)lt[Rt]=i.COLOR_ATTACHMENT0+Rt;lt.length=Et.length,pt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,pt=!0);pt&&i.drawBuffers(lt)}function ue(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let K={[Fr]:i.FUNC_ADD,[E0]:i.FUNC_SUBTRACT,[C0]:i.FUNC_REVERSE_SUBTRACT};K[R0]=i.MIN,K[P0]=i.MAX;let mt={[I0]:i.ZERO,[jc]:i.ONE,[L0]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[B0]:i.SRC_ALPHA_SATURATE,[F0]:i.DST_COLOR,[U0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[O0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[k0]:i.CONSTANT_COLOR,[z0]:i.ONE_MINUS_CONSTANT_COLOR,[G0]:i.CONSTANT_ALPHA,[V0]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(k,j,lt,pt,Et,Rt,ne,ct,ve,Gt){if(k===Nr){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),k!==Kc){if(k!==x||Gt!==C){if((_!==Fr||T!==Fr)&&(i.blendEquation(i.FUNC_ADD),_=Fr,T=Fr),Gt)switch(k){case La:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Rd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",k);break}else switch(k){case La:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rd:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",k);break}w=null,b=null,M=null,v=null,y.set(0,0,0),R=0,x=k,C=Gt}return}Et=Et||j,Rt=Rt||lt,ne=ne||pt,(j!==_||Et!==T)&&(i.blendEquationSeparate(K[j],K[Et]),_=j,T=Et),(lt!==w||pt!==b||Rt!==M||ne!==v)&&(i.blendFuncSeparate(mt[lt],mt[pt],mt[Rt],mt[ne]),w=lt,b=pt,M=Rt,v=ne),(ct.equals(y)===!1||ve!==R)&&(i.blendColor(ct.r,ct.g,ct.b,ve),y.copy(ct),R=ve),x=k,C=!1}function Dt(k,j){k.side===Yn?At(i.CULL_FACE):ut(i.CULL_FACE);let lt=k.side===Dn;j&&(lt=!lt),bt(lt),k.blending===La&&k.transparent===!1?dt(Nr):dt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let pt=k.stencilWrite;o.setTest(pt),pt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Se(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(k){L!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),L=k)}function Qt(k){k!==w0?(ut(i.CULL_FACE),k!==N&&(k===Cd?i.cullFace(i.BACK):k===T0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),N=k}function Wt(k){k!==D&&(F&&i.lineWidth(k),D=k)}function Se(k,j,lt){k?(ut(i.POLYGON_OFFSET_FILL),(G!==j||P!==lt)&&(G=j,P=lt,a.getReversed()&&(j=-j,lt=-lt),i.polygonOffset(j,lt))):At(i.POLYGON_OFFSET_FILL)}function Ee(k){k?ut(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Be(k){k===void 0&&(k=i.TEXTURE0+U-1),q!==k&&(i.activeTexture(k),q=k)}function H(k,j,lt){lt===void 0&&(q===null?lt=i.TEXTURE0+U-1:lt=q);let pt=Z[lt];pt===void 0&&(pt={type:void 0,texture:void 0},Z[lt]=pt),(pt.type!==k||pt.texture!==j)&&(q!==lt&&(i.activeTexture(lt),q=lt),i.bindTexture(k,j||gt[k]),pt.type=k,pt.texture=j)}function mn(){let k=Z[q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function vt(){try{i.texSubImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function hn(){try{i.texSubImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function Jt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function I(){try{i.texStorage2D(...arguments)}catch(k){te("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){te("WebGLState:",k)}}function X(){try{i.texImage2D(...arguments)}catch(k){te("WebGLState:",k)}}function ot(){try{i.texImage3D(...arguments)}catch(k){te("WebGLState:",k)}}function st(k){return f[k]!==void 0?f[k]:i.getParameter(k)}function _t(k,j){f[k]!==j&&(i.pixelStorei(k,j),f[k]=j)}function St(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function et(k){rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),rt.copy(k))}function nt(k,j){let lt=l.get(j);lt===void 0&&(lt=new WeakMap,l.set(j,lt));let pt=lt.get(k);pt===void 0&&(pt=i.getUniformBlockIndex(j,k.name),i.uniformBlockBinding(j,pt,pt),lt.set(k,pt))}function Mt(k,j,lt){let Et=l.get(j).get(k);c[Et]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,lt),c[Et]=lt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,Z={},d={},c={},p=new WeakMap,u=[],m=null,g=!1,x=null,_=null,w=null,b=null,T=null,M=null,v=null,y=new Kt(0,0,0),R=0,C=!1,L=null,N=null,D=null,G=null,P=null,W.set(0,0,i.canvas.width,i.canvas.height),rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:At,bindFramebuffer:Oe,getBoundFramebuffer:Ht,drawBuffers:jt,useProgram:ue,setBlending:dt,setMaterial:Dt,setFlipSided:bt,setCullFace:Qt,setLineWidth:Wt,setPolygonOffset:Se,setScissorTest:Ee,activeTexture:Be,bindTexture:H,unbindTexture:mn,compressedTexImage2D:we,compressedTexImage3D:Ye,texImage2D:X,texImage3D:ot,pixelStorei:_t,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:A,texSubImage2D:vt,texSubImage3D:hn,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ae,scissor:St,viewport:et,reset:Ut}}function q2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,f=new Set,d,p=new WeakMap,u=new Set,m=new FinalizationRegistry(I=>u.delete(I)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,A){return g?new OffscreenCanvas(I,A):_o("canvas")}function _(I,A,X){let ot=1,st=ae(I);if((st.width>X||st.height>X)&&(ot=X/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let _t=Math.floor(ot*st.width),St=Math.floor(ot*st.height);d===void 0&&(d=x(_t,St));let et=A?x(_t,St):d;return et.width=_t,et.height=St,et.getContext("2d").drawImage(I,0,0,_t,St),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+St+")."),et}else return"data"in I&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function w(I){return I.type===Gn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,A,X,ot,st,_t=!1){if(I!==null){if(i[I]!==void 0)return i[I];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St;ot&&(St=t.get("EXT_texture_norm16"),St||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===i.RED&&(X===i.FLOAT&&(et=i.R32F),X===i.HALF_FLOAT&&(et=i.R16F),X===i.UNSIGNED_BYTE&&(et=i.R8),X===i.UNSIGNED_SHORT&&St&&(et=St.R16_EXT),X===i.SHORT&&St&&(et=St.R16_SNORM_EXT)),A===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.R8UI),X===i.UNSIGNED_SHORT&&(et=i.R16UI),X===i.UNSIGNED_INT&&(et=i.R32UI),X===i.BYTE&&(et=i.R8I),X===i.SHORT&&(et=i.R16I),X===i.INT&&(et=i.R32I)),A===i.RG&&(X===i.FLOAT&&(et=i.RG32F),X===i.HALF_FLOAT&&(et=i.RG16F),X===i.UNSIGNED_BYTE&&(et=i.RG8),X===i.UNSIGNED_SHORT&&St&&(et=St.RG16_EXT),X===i.SHORT&&St&&(et=St.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RG8UI),X===i.UNSIGNED_SHORT&&(et=i.RG16UI),X===i.UNSIGNED_INT&&(et=i.RG32UI),X===i.BYTE&&(et=i.RG8I),X===i.SHORT&&(et=i.RG16I),X===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGB8UI),X===i.UNSIGNED_SHORT&&(et=i.RGB16UI),X===i.UNSIGNED_INT&&(et=i.RGB32UI),X===i.BYTE&&(et=i.RGB8I),X===i.SHORT&&(et=i.RGB16I),X===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),X===i.UNSIGNED_INT&&(et=i.RGBA32UI),X===i.BYTE&&(et=i.RGBA8I),X===i.SHORT&&(et=i.RGBA16I),X===i.INT&&(et=i.RGBA32I)),A===i.RGB&&(X===i.UNSIGNED_SHORT&&St&&(et=St.RGB16_EXT),X===i.SHORT&&St&&(et=St.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),A===i.RGBA){let nt=_t?vo:Re.getTransfer(st);X===i.FLOAT&&(et=i.RGBA32F),X===i.HALF_FLOAT&&(et=i.RGBA16F),X===i.UNSIGNED_BYTE&&(et=nt===Ve?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&St&&(et=St.RGBA16_EXT),X===i.SHORT&&St&&(et=St.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(I,A){let X;return I?A===null||A===Vi||A===Or?X=i.DEPTH24_STENCIL8:A===Gn?X=i.DEPTH32F_STENCIL8:A===Da&&(X=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vi||A===Or?X=i.DEPTH_COMPONENT24:A===Gn?X=i.DEPTH_COMPONENT32F:A===Da&&(X=i.DEPTH_COMPONENT16),X}function y(I,A){return w(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==bn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function R(I){let A=new WeakRef(I);n.get(I).__ref=A,u.add(A),m.register(I,A,A)}function C(I){let A=n.get(I).__ref;A!==void 0&&(u.delete(A),m.unregister(A))}function L(I){D(I.target)}function N(I){G(I.target)}function D(I){I.removeEventListener("dispose",L),C(I),U(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function G(I){I.removeEventListener("dispose",N),C(I),z(I)}function P(){for(let I of u){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):D(A))}u.clear(),f.clear()}function U(I){let A=n.get(I);if(A.__webglInit===void 0)return;let X=I.source,ot=p.get(X);if(ot){let st=ot[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&F(I),Object.keys(ot).length===0&&p.delete(X)}n.remove(I)}function F(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let X=I.source,ot=p.get(X);delete ot[A.__cacheKey],a.memory.textures--}function z(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&D(X),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let _t=0;_t<A.__webglFramebuffer[st].length;_t++)i.deleteFramebuffer(A.__webglFramebuffer[st][_t]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=I.textures;for(let st=0,_t=ot.length;st<_t;st++){let St=n.get(ot[st]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),a.memory.textures--),n.remove(ot[st])}n.remove(I)}let B=0;function q(){B=0}function Z(){return B}function it(I){B=I}function yt(){let I=B;return I>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,I}function W(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function rt(I,A){let X=n.get(I);if(I.isVideoTexture&&hn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let ot=I.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,I,A);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+A)}function Ct(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){dt(X,I,A);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+A)}function gt(I,A){let X=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){dt(X,I,A);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+A)}function ut(I,A){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Dt(X,I,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+A)}let At={[Ps]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[yc]:i.MIRRORED_REPEAT},Oe={[on]:i.NEAREST,[th]:i.NEAREST_MIPMAP_NEAREST,[kd]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[X0]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},Ht={[J0]:i.NEVER,[Yd]:i.ALWAYS,[K0]:i.LESS,[Xd]:i.LEQUAL,[j0]:i.EQUAL,[$d]:i.GEQUAL,[Q0]:i.GREATER,[tm]:i.NOTEQUAL};function jt(I,A){let X=A.magFilter,ot=A.minFilter;if(A.type===Gn&&A.format!==es&&A.format!==cs&&t.has("OES_texture_float_linear")===!1&&((X!==on||ot!==on&&ot!==th)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=on,ot=ot!==on&&ot!==bn&&A.mipmaps.length>0?th:on),i.texParameteri(I,i.TEXTURE_WRAP_S,At[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,At[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,At[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Oe[X]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Oe[ot]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==kd&&A.minFilter!==Gi||A.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ue(I,A){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",L),R(A));let ot=A.source,st=p.get(ot);st===void 0&&(st={},p.set(ot,st));let _t=W(A);if(_t!==I.__cacheKey){st[_t]===void 0&&(st[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),st[_t].usedTimes++;let St=st[I.__cacheKey];St!==void 0&&(st[I.__cacheKey].usedTimes--,St.usedTimes===0&&F(A)),I.__cacheKey=_t,I.__webglTexture=st[_t].texture}return X}function K(I,A,X){return Math.floor(Math.floor(I/X)/A)}function mt(I,A,X,ot){let _t=I.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,X,ot,A.data);else{_t.sort((Ut,k)=>Ut.start-k.start);let St=0;for(let Ut=1;Ut<_t.length;Ut++){let k=_t[St],j=_t[Ut],lt=k.start+k.count,pt=K(j.start,A.width,4),Et=K(k.start,A.width,4);j.start<=lt+1&&pt===Et&&K(j.start+j.count-1,A.width,4)===pt?k.count=Math.max(k.count,j.start+j.count-k.start):(++St,_t[St]=j)}_t.length=St+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ut=0,k=_t.length;Ut<k;Ut++){let j=_t[Ut],lt=Math.floor(j.start/4),pt=Math.ceil(j.count/4),Et=lt%A.width,Rt=Math.floor(lt/A.width),ne=pt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt),e.texSubImage2D(i.TEXTURE_2D,0,Et,Rt,ne,ct,X,ot,A.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function dt(I,A,X){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let st=ue(I,A),_t=A.source;e.bindTexture(ot,I.__webglTexture,i.TEXTURE0+X);let St=n.get(_t);if(_t.version!==St.__version||st===!0){if(e.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap!="undefined"&&A.image instanceof ImageBitmap)===!1){let ct=Re.getPrimaries(Re.workingColorSpace),ve=A.colorSpace===ks?null:Re.getPrimaries(A.colorSpace),Gt=A.colorSpace===ks||ct===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=_(A.image,!1,s.maxTextureSize);nt=Jt(A,nt);let Mt=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),k=M(A.internalFormat,Mt,Ut,A.normalized,A.colorSpace,A.isVideoTexture);jt(ot,A);let j,lt=A.mipmaps,pt=A.isVideoTexture!==!0,Et=St.__version===void 0||st===!0,Rt=_t.dataReady,ne=y(A,nt);if(A.isDepthTexture)k=v(A.format===cs,A.type),Et&&(pt?e.texStorage2D(i.TEXTURE_2D,1,k,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,k,nt.width,nt.height,0,Mt,Ut,null));else if(A.isDataTexture)if(lt.length>0){pt&&Et&&e.texStorage2D(i.TEXTURE_2D,ne,k,lt[0].width,lt[0].height);for(let ct=0,ve=lt.length;ct<ve;ct++)j=lt[ct],pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(i.TEXTURE_2D,ct,k,j.width,j.height,0,Mt,Ut,j.data);A.generateMipmaps=!1}else pt?(Et&&e.texStorage2D(i.TEXTURE_2D,ne,k,nt.width,nt.height),Rt&&mt(A,nt,Mt,Ut)):e.texImage2D(i.TEXTURE_2D,0,k,nt.width,nt.height,0,Mt,Ut,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){pt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,k,lt[0].width,lt[0].height,nt.depth);for(let ct=0,ve=lt.length;ct<ve;ct++)if(j=lt[ct],A.format!==ti)if(Mt!==null)if(pt){if(Rt)if(A.layerUpdates.size>0){let Gt=nf(j.width,j.height,A.format,A.type);for(let Pt of A.layerUpdates){let _e=j.data.subarray(Pt*Gt/j.data.BYTES_PER_ELEMENT,(Pt+1)*Gt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Pt,j.width,j.height,1,Mt,_e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,Mt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,k,j.width,j.height,nt.depth,0,j.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Rt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,nt.depth,Mt,Ut,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,k,j.width,j.height,nt.depth,0,Mt,Ut,j.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{pt&&Et&&e.texStorage2D(i.TEXTURE_2D,ne,k,lt[0].width,lt[0].height);for(let ct=0,ve=lt.length;ct<ve;ct++)j=lt[ct],A.format!==ti?Mt!==null?pt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,k,j.width,j.height,0,j.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,j.width,j.height,Mt,Ut,j.data):e.texImage2D(i.TEXTURE_2D,ct,k,j.width,j.height,0,Mt,Ut,j.data)}else if(A.isDataArrayTexture)if(pt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,k,nt.width,nt.height,nt.depth),Rt)if(A.layerUpdates.size>0){let ct=nf(nt.width,nt.height,A.format,A.type);for(let ve of A.layerUpdates){let Gt=nt.data.subarray(ve*ct/nt.data.BYTES_PER_ELEMENT,(ve+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,nt.width,nt.height,1,Mt,Ut,Gt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(A.isData3DTexture)pt?(Et&&e.texStorage3D(i.TEXTURE_3D,ne,k,nt.width,nt.height,nt.depth),Rt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Mt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,k,nt.width,nt.height,nt.depth,0,Mt,Ut,nt.data);else if(A.isFramebufferTexture){if(Et)if(pt)e.texStorage2D(i.TEXTURE_2D,ne,k,nt.width,nt.height);else{let ct=nt.width,ve=nt.height;for(let Gt=0;Gt<ne;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,k,ct,ve,0,Mt,Ut,null),ct>>=1,ve>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),f.add(A),ct.onpaint=_e=>{let gn=_e.changedElements;for(let Li of f)gn.includes(Li.image)&&(Li.needsUpdate=!0)},ct.requestPaint();return}let ve;try{ve=ct.getElementImageDefaultSize(nt)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;ct.requestPaint();return}let Gt=Math.ceil(ve.width),Pt=Math.ceil(ve.height);if(Gt===0||Pt===0)return;(Et||I.__width!==Gt||I.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Gt,I.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Gt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&Et){let ct=ae(lt[0]);e.texStorage2D(i.TEXTURE_2D,ne,k,ct.width,ct.height)}for(let ct=0,ve=lt.length;ct<ve;ct++)j=lt[ct],pt?Rt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,Mt,Ut,j):e.texImage2D(i.TEXTURE_2D,ct,k,Mt,Ut,j);A.generateMipmaps=!1}else if(pt){if(Et){let ct=ae(nt);e.texStorage2D(i.TEXTURE_2D,ne,k,ct.width,ct.height)}Rt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,k,Mt,Ut,nt);w(A)&&A.mipmapsAutoUpdate===!0&&b(ot),St.__version=_t.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Dt(I,A,X){if(A.image.length!==6)return;let ot=ue(I,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let _t=n.get(st);if(st.version!==_t.__version||ot===!0){e.activeTexture(i.TEXTURE0+X);let St=Re.getPrimaries(Re.workingColorSpace),et=A.colorSpace===ks?null:Re.getPrimaries(A.colorSpace),nt=A.colorSpace===ks||St===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ut=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!Ut?k[Pt]=_(A.image[Pt],!0,s.maxCubemapSize):k[Pt]=Ut?A.image[Pt].image:A.image[Pt],k[Pt]=Jt(A,k[Pt]);let j=k[0],lt=r.convert(A.format,A.colorSpace),pt=r.convert(A.type),Et=M(A.internalFormat,lt,pt,A.normalized,A.colorSpace),Rt=A.isVideoTexture!==!0,ne=_t.__version===void 0||ot===!0,ct=st.dataReady,ve=y(A,j);jt(i.TEXTURE_CUBE_MAP,A);let Gt;if(A.isDepthTexture){if(Et=v(A.format===cs,A.type),ne)if(Rt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,j.width,j.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,j.width,j.height,0,lt,pt,null)}else if(Mt){Rt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Et,j.width,j.height);for(let Pt=0;Pt<6;Pt++){Gt=k[Pt].mipmaps;for(let _e=0;_e<Gt.length;_e++){let gn=Gt[_e];A.format!==ti?lt!==null?Rt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e,0,0,gn.width,gn.height,lt,gn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e,Et,gn.width,gn.height,0,gn.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e,0,0,gn.width,gn.height,lt,pt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e,Et,gn.width,gn.height,0,lt,pt,gn.data)}}}else{if(Gt=A.mipmaps,Rt&&ne){Gt.length>0&&ve++;let Pt=ae(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Et,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ut){Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,k[Pt].width,k[Pt].height,lt,pt,k[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,k[Pt].width,k[Pt].height,0,lt,pt,k[Pt].data);for(let _e=0;_e<Gt.length;_e++){let Li=Gt[_e].image[Pt].image;Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e+1,0,0,Li.width,Li.height,lt,pt,Li.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e+1,Et,Li.width,Li.height,0,lt,pt,Li.data)}}else{Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,lt,pt,k[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Et,lt,pt,k[Pt]);for(let _e=0;_e<Gt.length;_e++){let gn=Gt[_e];Rt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e+1,0,0,lt,pt,gn.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,_e+1,Et,lt,pt,gn.image[Pt])}}}w(A)&&A.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),_t.__version=st.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function bt(I,A,X,ot,st,_t){let St=r.convert(X.format,X.colorSpace),et=r.convert(X.type),nt=M(X.internalFormat,St,et,X.normalized,X.colorSpace),Mt=n.get(A),Ut=n.get(X);if(Ut.__renderTarget=A,!Mt.__hasExternalTextures){let k=Math.max(1,A.width>>_t),j=Math.max(1,A.height>>_t);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,_t,nt,k,j,A.depth,0,St,et,null):e.texImage2D(st,_t,nt,k,j,0,St,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,Ut.__webglTexture,0,Ye(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,Ut.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(I,A,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let ot=A.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,_t=v(A.stencilBuffer,st),St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;vt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(A),_t,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(A),_t,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,_t,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let ot=A.textures;for(let st=0;st<ot.length;st++){let _t=ot[st],St=r.convert(_t.format,_t.colorSpace),et=r.convert(_t.type),nt=M(_t.internalFormat,St,et,_t.normalized,_t.colorSpace);vt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(A),nt,A.width,A.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(A),nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(I,A,X){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let _t=ot?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||_t.width!==A.width||_t.height!==A.height)&&(_t.width=A.width,_t.height=A.height,A.depthTexture.needsUpdate=!0),ot?ut(A.depthTexture,0):rt(A.depthTexture,0);let St=st.__webglTexture,et=Ye(A),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,Mt=A.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===es)vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,St,0);else if(A.depthTexture.format===cs)vt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,nt,St,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,nt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Se(I){let A=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let ot=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ot}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Wt(A.__webglFramebuffer[ot],I,ot);else I.texture.mipmaps.length>0?Wt(A.__webglFramebuffer[0],I,0):Wt(A.__webglFramebuffer,I,0);else if(X){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),Qt(A.__webglDepthbuffer[ot],I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Qt(A.__webglDepthbuffer,I,!1);else{let st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(I,A,X){let ot=n.get(I);A!==void 0&&bt(ot.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Se(I)}function Be(I){let A=I.texture,X=n.get(I),ot=n.get(A);I.addEventListener("dispose",N),R(I);let st=I.textures,_t=I.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,a.memory.textures++),_t){X.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){X.__webglFramebuffer[et]=[];for(let nt=0;nt<A.mipmaps.length;nt++)X.__webglFramebuffer[et][nt]=i.createFramebuffer()}else X.__webglFramebuffer[et]=i.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)X.__webglFramebuffer[et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(St)for(let et=0,nt=st.length;et<nt;et++){let Mt=n.get(st[et]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&vt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];X.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[et]);let Mt=r.convert(nt.format,nt.colorSpace),Ut=r.convert(nt.type),k=M(nt.internalFormat,Mt,Ut,nt.normalized,nt.colorSpace,I.isXRRenderTarget===!0),j=Ye(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,k,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,X.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),jt(i.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)bt(X.__webglFramebuffer[et][nt],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else bt(X.__webglFramebuffer[et],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);w(A)?b(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(St){for(let et=0,nt=st.length;et<nt;et++){let Mt=st[et],Ut=n.get(Mt),k=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Ut.__webglTexture),jt(k,Mt),bt(X.__webglFramebuffer,I,Mt,i.COLOR_ATTACHMENT0+et,k,0),w(Mt)&&b(k)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(et=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),jt(et,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)bt(X.__webglFramebuffer[nt],I,A,i.COLOR_ATTACHMENT0,et,nt);else bt(X.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,et,0);w(A)?b(et):A.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Se(I)}function H(I){let A=I.textures;for(let X=0,ot=A.length;X<ot;X++){let st=A[X];if(w(st)&&st.mipmapsAutoUpdate===!0){let _t=T(I),St=n.get(st).__webglTexture;e.bindTexture(_t,St),b(_t),e.unbindTexture()}}}let mn=[];function we(I){if(I.samples>0){if(vt(I)===!1){let A=I.textures,X=I.width,ot=I.height,st=i.COLOR_BUFFER_BIT,_t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),et=A.length>1;if(et)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,X,ot,0,0,X,ot,st,i.NEAREST),c===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&mn.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Mt]);let Ut=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ye(I){return Math.min(s.maxSamples,I.samples)}function vt(I){let A=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function hn(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Jt(I,A){let X=I.colorSpace,ot=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==xo&&X!==ks&&(Re.getTransfer(X)===Ve?(ot!==ti||st!==Qn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",X)),A}function ae(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=yt,this.resetTextureUnits=q,this.getTextureUnits=Z,this.setTextureUnits=it,this.setTexture2D=rt,this.setTexture2DArray=Ct,this.setTexture3D=gt,this.setTextureCube=ut,this.rebindTextures=Ee,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=vt,this.dispose=P}function X2(i,t){function e(n,s=ks){let r,a=Re.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zd)return i.BYTE;if(n===Gd)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===Wd)return i.ALPHA;if(n===qd)return i.RGB;if(n===ti)return i.RGBA;if(n===es)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===sh)return i.RED;if(n===rh)return i.RED_INTEGER;if(n===or)return i.RG;if(n===ah)return i.RG_INTEGER;if(n===oh)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===tl||n===el)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dh||n===fh||n===ph||n===mh||n===gh||n===nl||n===xh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dh||n===fh)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ph)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mh)return r.COMPRESSED_R11_EAC;if(n===gh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===xh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vh||n===_h||n===yh||n===Mh||n===bh||n===Sh||n===wh||n===Th||n===Ah||n===Eh||n===Ch||n===Rh||n===Ph||n===Ih)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_h)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ch)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rh)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ph)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ih)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lh||n===Dh||n===Uh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lh)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nh||n===Fh||n===il||n===Oh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function J2(i,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,Qd(i)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,w,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&p(g,x,b)):x.isMeshMatcapMaterial?(r(g,x),u(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),m(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&o(g,x)):x.isPointsMaterial?c(g,x,_,w):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Dn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Dn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),w=_.envMap,b=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(Z2.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qm),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function o(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,_,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Dn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,x){x.matcap&&(g.matcap.value=x.matcap)}function m(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function K2(i,t,e,n){let s={},r={};function a(_,w){let b=w.program;n.uniformBlockBinding(_,b,s[_.id])}function o(_,w){let b=s[_.id];b===void 0&&(u(_),b=c(_),s[_.id]=b,_.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let w=i.createBuffer(),b=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],b=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,v=b.length;M<v;M++){let y=b[M];if(Array.isArray(y))for(let R=0,C=y.length;R<C;R++)h(y[R],M,R,T);else h(y,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,w,b,T){if(d(_,w,b,T)===!0){let M=_.__offset,v=_.value;if(Array.isArray(v)){let y=0;for(let R=0;R<v.length;R++){let C=v[R],L=m(C,!0);f(C,_.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function f(_,w,b){typeof _=="number"||typeof _=="boolean"?w[b]=_:_.isMatrix3?(w[b]=_.elements[0],w[b+1]=_.elements[1],w[b+2]=_.elements[2],w[b+3]=0,w[b+4]=_.elements[3],w[b+5]=_.elements[4],w[b+6]=_.elements[5],w[b+7]=0,w[b+8]=_.elements[6],w[b+9]=_.elements[7],w[b+10]=_.elements[8],w[b+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-b),b):_.toArray(w,b)}function d(_,w,b,T){let M=_.value,v=w+"_"+b;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);let y=T[v],R=!1;for(let C=0;C<M.length;C++)p(M[C],y,C)===!0&&(R=!0);return R}return p(M,T,v)}function p(_,w,b){if(w[b]===void 0)return typeof _=="number"||typeof _=="boolean"?w[b]=_:ArrayBuffer.isView(_)?w[b]=_.slice():w[b]=_.clone(),!0;{let T=w[b];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function u(_){let w=_.uniforms,b=0,T=16;for(let v=0,y=w.length;v<y;v++){let R=Array.isArray(w[v])?w[v]:[w[v]];for(let C=0,L=R.length;C<L;C++){let N=R[C],D=Array.isArray(N.value)?N.value:[N.value],G=Array.isArray(w[v])||Array.isArray(N.value),P=b;for(let F=0,z=D.length;F<z;F++){let B=D[F],q=m(B,G),Z=b%T,it=Z%q.boundary,yt=Z+it;b+=it,yt!==0&&T-yt<q.storage&&(b+=T-yt),F===0&&(P=b),b+=q.storage}let U=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new U((b-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}let M=b%T;return M>0&&(b+=T-M),_.__size=b,_.__cache={},this}function m(_,w){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let w=_.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:x}}function Q2(){return hs===null&&(hs=new rs(j2,16,16,or,Hi),hs.name="DFG_LUT",hs.minFilter=bn,hs.magFilter=bn,hs.wrapS=ts,hs.wrapT=ts,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var fv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Lv,Dv,Uv,Nv,Fv,Ov,Bv,kv,zv,Gv,Vv,Hv,Wv,qv,Xv,$v,Yv,Zv,Jv,Kv,jv,Qv,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,w_,T_,A_,E_,C_,R_,P_,I_,L_,D_,U_,N_,F_,O_,B_,k_,z_,G_,V_,H_,W_,q_,X_,$_,Y_,Z_,J_,K_,j_,Q_,ty,ey,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,vy,_y,yy,My,by,Sy,wy,Ty,Ay,Ey,Cy,Ry,Py,Iy,Ly,Dy,Uy,Ny,Fy,Oy,By,ky,zy,Gy,Vy,Hy,Wy,qy,Me,ll,Gh,Xy,gm,$y,df,It,us,kh,Zy,Fm,xm,eM,nM,Om,Bm,iM,sM,rM,Na,gM,km,zm,Gm,Vm,Hm,Wm,vm,_m,ym,Mm,bm,ff,pf,mf,hf,Ua,r2,a2,Tm,h2,zh,g2,v2,y2,b2,w2,E2,xf,vf,N2,k2,z2,G2,V2,Um,al,uf,$2,Y2,_f,yf,Z2,qm,j2,hs,Hh,Un=sn(()=>{cf();cf();fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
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
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_v=`#ifdef USE_AOMAP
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
#endif`,yv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Ev=`#ifdef USE_BUMPMAP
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
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fv=`#define PI 3.141592653589793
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
} // validated`,Ov=`vec3 transformedNormal = objectNormal;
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
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s_=`#ifdef USE_ANISOTROPY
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
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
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
#endif`,h_=`uniform sampler2D dfgLUT;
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
}`,u_=`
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A_=`#if defined( USE_MORPHCOLORS )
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
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`uniform float backgroundBlurriness;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,My=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Py=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define STANDARD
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
}`,By=`#define TOON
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
}`,ky=`#define TOON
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
}`,zy=`uniform float size;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Hy=`uniform vec3 color;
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
}`,Wy=`uniform float rotation;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:fv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:xv,alphatest_pars_fragment:vv,aomap_fragment:_v,aomap_pars_fragment:yv,batching_pars_vertex:Mv,batching_vertex:bv,begin_vertex:Sv,beginnormal_vertex:wv,bsdfs:Tv,iridescence_fragment:Av,bumpmap_pars_fragment:Ev,clipping_planes_fragment:Cv,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Iv,color_fragment:Lv,color_pars_fragment:Dv,color_pars_vertex:Uv,color_vertex:Nv,common:Fv,defaultnormal_vertex:Ov,displacementmap_pars_vertex:Bv,displacementmap_vertex:kv,emissivemap_fragment:zv,emissivemap_pars_fragment:Gv,colorspace_fragment:Vv,colorspace_pars_fragment:Hv,envmap_fragment:Wv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Xv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:s_,envmap_vertex:Yv,fog_vertex:Zv,fog_pars_vertex:Jv,fog_fragment:Kv,fog_pars_fragment:jv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:t_,lights_lambert_fragment:e_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:a_,lights_phong_fragment:o_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:d_,lights_fragment_end:f_,lightprobes_pars_fragment:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:v_,map_fragment:__,map_pars_fragment:y_,map_particle_fragment:M_,map_particle_pars_fragment:b_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:w_,morphinstance_vertex:T_,morphcolor_vertex:A_,morphnormal_vertex:E_,morphtarget_pars_vertex:C_,morphtarget_vertex:R_,normal_fragment_begin:P_,normal_fragment_maps:I_,normal_pars_fragment:L_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:k_,opaque_fragment:z_,packing:G_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:W_,dithering_pars_fragment:q_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:Z_,shadowmap_vertex:J_,shadowmask_pars_fragment:K_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:ty,skinnormal_vertex:ey,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:sy,tonemapping_pars_fragment:ry,transmission_fragment:ay,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:hy,worldpos_vertex:uy,background_vert:dy,background_frag:fy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:vy,depth_frag:_y,distance_vert:yy,distance_frag:My,equirect_vert:by,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ey,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:Ny,meshphysical_vert:Fy,meshphysical_frag:Oy,meshtoon_vert:By,meshtoon_frag:ky,points_vert:zy,points_frag:Gy,shadow_vert:Vy,shadow_frag:Hy,sprite_vert:Wy,sprite_frag:qy},ll=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Co(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Nr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=bn),new Pa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Gh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pa(1,10,null),this._boxMesh=new oe(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Bs||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Xy=256,gm=256,$y=512,df=class{constructor(t){this._cubeMapGenerator=new Gh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bh(6/r),16),Xy),o=Math.min(2*a,gm),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vh(a,!1,!1),n.texture.minFilter=bn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Yy());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Bs||t.mapping===ar?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bh(s),gm),$y);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};It={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},us={basic:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Vn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Vn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Vn([It.points,It.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Vn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Vn([It.common,It.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Vn([It.sprite,It.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Vn([It.common,It.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Vn([It.lights,It.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};us.physical={uniforms:Vn([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};kh={r:0,b:0,g:0},Zy=new ee,Fm=new re;Fm.set(-1,0,0,0,1,0,0,0,1);xm=256,eM=3,nM=20,Om=256,Bm=16,iM=3,sM=new O,rM=new Kt,Na=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=sM}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,u=c.autoClearStencil,m=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,m===null&&(t.background=c.getClearColor(rM));let g=new Pa(n,s,h);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=u,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(xm,Bh(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===ar?this._setSize(t.image.length===0?xm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vh(t,!1,!1),n=Math.log2(t)-eM;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=aM(),this._integrationMaterial=oM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iM)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Om*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lM());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};gM={[Ld]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Ud]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[Fd]:"AGX_TONE_MAPPING",[Od]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};km=new Xn,zm=new Ls(1,1),Gm=new Ro(1),Vm=new yo,Hm=new Tc,Wm=new Co,vm=[],_m=[],ym=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=OM(e.type)}},pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=i2(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;Ua=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);s2(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};r2=37297,a2=0;Tm=new re;h2={[Ld]:"Linear",[Dd]:"Reinhard",[Ud]:"Cineon",[Zo]:"ACESFilmic",[Fd]:"AgX",[Od]:"Neutral",[Nd]:"Custom"};zh=new O;g2=/^[ \t]*#include +<([\w\d./]+)>/gm;v2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;y2={[$o]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};b2={[ar]:"ENVMAP_MODE_REFRACTION"};w2={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};E2=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vf(t),e.set(t,n)),n}},vf=class{constructor(t){this.id=E2++,this.code=t,this.usedTimes=0}};N2=0;k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z2=`uniform sampler2D shadow_pass;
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
}`,G2=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],V2=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Um=new ee,al=new O,uf=new O;$2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y2=`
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

}`,_f=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Po(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:$2,fragmentShader:Y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yf=class extends ns{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,u=null,m=typeof XRWebGLBinding!="undefined",g=new _f,x={},_=e.getContextAttributes(),w=null,b=null,T=[],M=[],v=new ft,y=null,R=null,C=new Rn;C.viewport=new Pe;let L=new Rn;L.viewport=new Pe;let N=[C,L],D=new Zc,G=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=T[W];return rt===void 0&&(rt=new ya,T[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=T[W];return rt===void 0&&(rt=new ya,T[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=T[W];return rt===void 0&&(rt=new ya,T[W]=rt),rt.getHandSpace()};function U(W){let rt=M.indexOf(W.inputSource);if(rt===-1)return;let Ct=T[rt];Ct!==void 0&&(Ct.update(W.inputSource,W.frame,l||a),Ct.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let W=0;W<T.length;W++){let rt=M[W];rt!==null&&(M[W]=null,T[W].disconnect(rt))}G=null,P=null,g.reset();for(let W in x)delete x[W];if(t.setRenderTarget(w),p=null,d=null,f=null,s=null,b=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(v.width,v.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(v),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,gt=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?cs:es,gt=_.stencil?Or:Vi);let At={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ri(d.textureWidth,d.textureHeight,{format:ti,type:Qn,depthTexture:new Ls(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ri(p.framebufferWidth,p.framebufferHeight,{format:ti,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(W){for(let rt=0;rt<W.removed.length;rt++){let Ct=W.removed[rt],gt=M.indexOf(Ct);gt>=0&&(M[gt]=null,T[gt].disconnect(Ct))}for(let rt=0;rt<W.added.length;rt++){let Ct=W.added[rt],gt=M.indexOf(Ct);if(gt===-1){for(let At=0;At<T.length;At++)if(At>=M.length){M.push(Ct),gt=At;break}else if(M[At]===null){M[At]=Ct,gt=At;break}if(gt===-1)break}let ut=T[gt];ut&&ut.connect(Ct)}}function B(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,Ct=W.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(Ct=g.depthFar)),D.near=L.near=C.near=rt,D.far=L.far=C.far=Ct,(G!==D.near||P!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,P=D.far),D.layers.mask=W.layers.mask|6,C.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let gt=W.parent,ut=D.cameras;B(D,gt);for(let At=0;At<ut.length;At++)B(ut[At],gt);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),q(W,D,gt)};function q(W,rt,Ct){Ct===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(Ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=bc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(W){return x[W]};let Z=null;function it(W,rt){if(h=rt.getViewerPose(l||a),u=rt,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let gt=!1;Ct.length!==D.cameras.length&&(D.cameras.length=0,gt=!0);for(let Ht=0;Ht<Ct.length;Ht++){let jt=Ct[Ht],ue=null;if(p!==null)ue=p.getViewport(jt);else{let mt=f.getViewSubImage(d,jt);ue=mt.viewport,Ht===0&&(t.setRenderTargetTextures(b,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(b))}let K=N[Ht];K===void 0&&(K=new Rn,K.layers.enable(Ht),K.viewport=new Pe,N[Ht]=K),K.matrix.fromArray(jt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(jt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ue.x,ue.y,ue.width,ue.height),Ht===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),gt===!0&&D.cameras.push(K)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let Ht=f.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&g.init(Ht,s.renderState)}if(ut&&ut.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let Ht=0;Ht<Ct.length;Ht++){let jt=Ct[Ht].camera;if(jt){let ue=x[jt];ue||(ue=new Po,x[jt]=ue);let K=f.getCameraImage(jt);ue.sourceTexture=K}}}}for(let Ct=0;Ct<T.length;Ct++){let gt=M[Ct],ut=T[Ct];gt!==null&&ut!==void 0&&ut.update(gt,rt,l||a)}Z&&Z(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),u=null}let yt=new Nm;yt.setAnimationLoop(it),this.setAnimationLoop=function(W){Z=W},this.dispose=function(){}}},Z2=new ee,qm=new re;qm.set(-1,0,0,0,1,0,0,0,1);j2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;Hh=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Qn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let m=p,g=new Set([oh,ah,rh]),x=new Set([Qn,Vi,Da,Or,nh,ih]),_=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,v=[],y=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,N=null,D=null,G=null,P=null;this._outputColorSpace=vn;let U=0,F=0,z=null,B=-1,q=null,Z=new Pe,it=new Pe,yt=null,W=new Kt(0),rt=0,Ct=e.width,gt=e.height,ut=1,At=null,Oe=null,Ht=new Pe(0,0,Ct,gt),jt=new Pe(0,0,Ct,gt),ue=!1,K=new Qs,mt=new Ac,dt=!1,Dt=!1,bt=new ee,Qt=new O,Wt=new Pe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Be(){return z===null?ut:1}let H=n;function mn(E,V){return e.getContext(E,V)}let we,Ye,vt,hn,Jt,ae,I,A,X,ot,st,_t,St,et,nt,Mt,Ut,k,j,lt,pt,Et,Rt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ve,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),H===null){let V="webgl2";if(H=mn(V,E),H===null)throw mn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(E){throw e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),te("WebGLRenderer: "+E.message),E}function ne(){we=new hM(H),we.init(),pt=new X2(H,we),Ye=new Qy(H,we,t,pt),vt=new W2(H,we),Ye.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),D=H.createFramebuffer(),G=H.createFramebuffer(),P=H.createFramebuffer(),hn=new fM(H),Jt=new P2,ae=new q2(H,we,vt,Jt,Ye,pt,hn),I=new cM(C),A=new dv(H),Et=new Ky(H,A),X=new uM(H,A,hn,Et),ot=new mM(H,X,A,Et,hn),k=new pM(H,Ye,ae),nt=new tM(Jt),st=new R2(C,I,we,Ye,Et,nt),_t=new J2(C,Jt),St=new L2,et=new B2(we),Ut=new Jy(C,I,vt,ot,u,c),Mt=new H2(C,ot,Ye),Rt=new K2(H,hn,Ye,vt),j=new jy(H,we,hn),lt=new dM(H,we,hn),hn.programs=st.programs,C.capabilities=Ye,C.extensions=we,C.properties=Jt,C.renderLists=St,C.shadowMap=Mt,C.state=vt,C.info=hn}m!==Qn&&(R=new xM(m,e.width,e.height,o,s,r));let ct=new yf(C,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=we.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=we.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E===void 0||E===ut||(ut=E,this.setSize(Ct,gt,!1))},this.getSize=function(E){return E.set(Ct,gt)},this.setSize=function(E,V,J=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,gt=V,e.width=Math.floor(E*ut),e.height=Math.floor(V*ut),J===!0&&(e.style.width=E+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(Ct*ut,gt*ut).floor()},this.setDrawingBufferSize=function(E,V,J){Ct=E,gt=V,ut=J,e.width=Math.floor(E*J),e.height=Math.floor(V*J),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(m===Qn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,V,J,$){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,V,J,$),vt.viewport(Z.copy(Ht).multiplyScalar(Be()).round())},this.getScissor=function(E){return E.copy(jt)},this.setScissor=function(E,V,J,$){E.isVector4?jt.set(E.x,E.y,E.z,E.w):jt.set(E,V,J,$),vt.scissor(it.copy(jt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(E){vt.setScissorTest(ue=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){Oe=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,J=!0){let $=0;if(E){let Y=!1;if(z!==null){let wt=z.texture.format;Y=g.has(wt)}if(Y){let wt=z.texture.type,Ft=x.has(wt),Tt=Ut.getClearColor(),Lt=Ut.getClearAlpha(),Xt=Tt.r,ie=Tt.g,Ce=Tt.b;Ft?(_[0]=Xt,_[1]=ie,_[2]=Ce,_[3]=Lt,H.clearBufferuiv(H.COLOR,0,_)):(w[0]=Xt,w[1]=ie,w[2]=Ce,w[3]=Lt,H.clearBufferiv(H.COLOR,0,w))}else $|=H.COLOR_BUFFER_BIT}V&&($|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&H.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ve,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),R!==null&&R.dispose(),Ut.dispose(),St.dispose(),et.dispose(),ae.dispose(),Jt.dispose(),I.dispose(),ot.dispose(),X.dispose(),Et.dispose(),Rt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Sp),ct.removeEventListener("sessionend",wp),br.stop()};function ve(E){E.preventDefault(),Jd("WebGLRenderer: Context Lost."),L=!0}function Gt(){Jd("WebGLRenderer: Context Restored."),L=!1;let E=hn.autoReset,V=Mt.enabled,J=Mt.autoUpdate,$=Mt.needsUpdate,Y=Mt.type;ne(),hn.autoReset=E,Mt.enabled=V,Mt.autoUpdate=J,Mt.needsUpdate=$,Mt.type=Y}function Pt(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){let V=E.target;V.removeEventListener("dispose",_e),gn(V)}function gn(E){Li(E),Jt.remove(E)}function Li(E){let V=Jt.get(E).programs;V!==void 0&&(V.forEach(function(J){st.releaseProgram(J)}),(E.isShaderMaterial||E.isNodeMaterial)&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,J,$,Y,wt){V===null&&(V=Se);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Tt=V1(E,V,J,$,Y);vt.setMaterial($,Ft);let Lt=J.index,Xt=1;if($.wireframe===!0){if(Lt=X.getWireframeAttribute(J),Lt===void 0)return;Xt=2}let ie=J.drawRange,Ce=J.attributes.position,kt=ie.start*Xt,Te=(ie.start+ie.count)*Xt;wt!==null&&(kt=Math.max(kt,wt.start*Xt),Te=Math.min(Te,(wt.start+wt.count)*Xt)),Lt!==null?(kt=Math.max(kt,0),Te=Math.min(Te,Lt.count)):Ce!=null&&(kt=Math.max(kt,0),Te=Math.min(Te,Ce.count));let un=Te-kt;if(un<0||un===1/0)return;Et.setup(Y,$,Tt,J,Lt);let Ke,Ze=j;if(Lt!==null&&(Ke=A.get(Lt),Ze=lt,Ze.setIndex(Ke)),Y.isMesh)$.wireframe===!0?(vt.setLineWidth($.wireframeLinewidth*Be()),Ze.setMode(H.LINES)):Ze.setMode(H.TRIANGLES);else if(Y.isLine){let On=$.linewidth;On===void 0&&(On=1),vt.setLineWidth(On*Be()),Y.isLineSegments?Ze.setMode(H.LINES):Y.isLineLoop?Ze.setMode(H.LINE_LOOP):Ze.setMode(H.LINE_STRIP)}else Y.isPoints?Ze.setMode(H.POINTS):Y.isSprite&&Ze.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let On=Y._multiDrawStarts,Ot=Y._multiDrawCounts,qn=Y._multiDrawCount,Ge=Lt?A.get(Lt).bytesPerElement:1,Sr=Jt.get($).currentProgram.getUniforms();for(let Bn=0;Bn<qn;Bn++)Sr.setValue(H,"_gl_DrawID",Bn),Ze.render(On[Bn]/Ge,Ot[Bn])}else if(Y.isInstancedMesh)Ze.renderInstances(kt,un,Y.count);else if(J.isInstancedBufferGeometry){let On=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ot=Math.min(J.instanceCount,On);Ze.renderInstances(kt,un,Ot)}else Ze.render(kt,un)};function bp(E,V,J,$){N!==null&&E.isNodeMaterial&&N.setObject($,E),dt===!0&&nt.setState(E,J,!1),E.transparent===!0&&E.side===Yn&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,no(E,V,$),E.side=rr,E.needsUpdate=!0,no(E,V,$),E.side=Yn):no(E,V,$)}this.compile=function(E,V,J=null){J===null&&(J=E),N!==null&&N.renderStart(E,V,J),M=et.get(J),M.init(V),y.push(M),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),E!==J&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),Dt=this.localClippingEnabled,dt=nt.init(this.clippingPlanes,Dt),dt===!0&&nt.setGlobalState(this.clippingPlanes,V),N!==null&&Mt.render(M.state.shadowsArray,J,V);let $=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let wt=Y.material;if(wt)if(Array.isArray(wt))for(let Ft=0;Ft<wt.length;Ft++){let Tt=wt[Ft];bp(Tt,J,V,Y),$.add(Tt)}else bp(wt,J,V,Y),$.add(wt)}),M=y.pop(),N!==null&&N.renderEnd(),$},this.compileAsync=function(E,V,J=null){let $=this.compile(E,V,J);return new Promise(Y=>{function wt(){if($.forEach(function(Ft){let Lt=Jt.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&$.delete(Ft)}),$.size===0){Y(E);return}setTimeout(wt,10)}we.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Fu=null;function z1(E){Fu&&Fu(E)}function Sp(){br.stop()}function wp(){br.start()}let br=new Nm;br.setAnimationLoop(z1),typeof self!="undefined"&&br.setContext(self),this.setAnimationLoop=function(E){Fu=E,ct.setAnimationLoop(E),E===null?br.stop():br.start()},ct.addEventListener("sessionstart",Sp),ct.addEventListener("sessionend",wp),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,V);let J=ct.enabled===!0&&ct.isPresenting===!0,$=R!==null&&(z===null||J)&&R.begin(C,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,V,z),M=et.get(E,y.length),M.init(V),M.state.textureUnits=ae.getTextureUnits(),y.push(M),bt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?mt.setFromArrayCamera(V):K.setFromProjectionMatrix(bt,_i,V.reversedDepth),Dt=this.localClippingEnabled,dt=nt.init(this.clippingPlanes,Dt),T=St.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ft=C.xr.getDepthSensingMesh();Ft!==null&&Ou(Ft,V,-1/0,C.sortObjects)}Ou(E,V,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(M.state.lightsArray),C.sortObjects===!0&&T.sort(At,Oe),Ee=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Ee&&Ut.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),dt===!0&&nt.beginShadows();let Y=M.state.shadowsArray;if(Mt.render(Y,E,V),dt===!0&&nt.endShadows(),($&&R.hasRenderPass())===!1){let Ft=T.opaque,Tt=T.transmissive;if(M.setupLights(),V.isArrayCamera){let Lt=V.cameras;if(Tt.length>0)for(let Xt=0,ie=Lt.length;Xt<ie;Xt++){let Ce=Lt[Xt];Ap(Ft,Tt,E,Ce)}Ee&&Ut.render(E);for(let Xt=0,ie=Lt.length;Xt<ie;Xt++){let Ce=Lt[Xt];Tp(T,E,Ce,Ce.viewport)}}else Tt.length>0&&Ap(Ft,Tt,E,V),Ee&&Ut.render(E),Tp(T,E,V)}z!==null&&F===0&&(ae.updateMultisampleRenderTarget(z),ae.updateRenderTargetMipmap(z)),$&&R.end(C),E.isScene===!0&&E.onAfterRender(C,E,V),Et.resetDefaultState(),B=-1,q=null,y.pop(),y.length>0?(M=y[y.length-1],ae.setTextureUnits(M.state.textureUnits),dt===!0&&nt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function Ou(E,V,J,$){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Ft=V.isArrayCamera?mt:K;if(!E.frustumCulled||E.intersectsFrustum(Ft)){$&&Wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let Tt=ot.update(E),Lt=E.material;Lt.visible&&T.push(E,Tt,Lt,J,Wt.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Ft=V.isArrayCamera?mt:K;if(!E.frustumCulled||E.intersectsFrustum(Ft)){let Tt=ot.update(E),Lt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Wt.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Wt.copy(Tt.boundingSphere.center)),Wt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(Lt)){let Xt=Tt.groups;for(let ie=0,Ce=Xt.length;ie<Ce;ie++){let kt=Xt[ie],Te=Lt[kt.materialIndex];Te&&Te.visible&&T.push(E,Tt,Te,J,Wt.z,kt,V)}}else Lt.visible&&T.push(E,Tt,Lt,J,Wt.z,null,V)}}}let wt=E.children;for(let Ft=0,Tt=wt.length;Ft<Tt;Ft++)Ou(wt[Ft],V,J,$)}function Tp(E,V,J,$){let{opaque:Y,transmissive:wt,transparent:Ft}=E;M.setupLightsView(J),dt===!0&&nt.setGlobalState(C.clippingPlanes,J),$&&vt.viewport(Z.copy($)),Y.length>0&&Pl(Y,V,J),wt.length>0&&Pl(wt,V,J),Ft.length>0&&Pl(Ft,V,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function Ap(E,V,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let kt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new ri(1,1,{generateMipmaps:!0,type:kt?Hi:Qn,minFilter:Gi,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let wt=M.state.transmissionRenderTarget[$.id],Ft=$.viewport||Z;wt.setSize(Ft.z*C.transmissionResolutionScale,Ft.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Lt=C.getActiveCubeFace(),Xt=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(W),rt=C.getClearAlpha(),rt<1&&C.setClearColor(16777215,.5),C.clear(),Ee&&Ut.render(J);let ie=C.toneMapping;C.toneMapping=ls;let Ce=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),dt===!0&&nt.setGlobalState(C.clippingPlanes,$),Pl(E,J,$),ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt),we.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Te=0,un=V.length;Te<un;Te++){let Ke=V[Te],{object:Ze,geometry:On,material:Ot,group:qn}=Ke;if(Ot.side===Yn&&Ze.layers.test($.layers)){let Ge=Ot.side;Ot.side=Dn,Ot.needsUpdate=!0,Ep(Ze,J,$,On,Ot,qn),Ot.side=Ge,Ot.needsUpdate=!0,kt=!0}}kt===!0&&(ae.updateMultisampleRenderTarget(wt),ae.updateRenderTargetMipmap(wt))}C.setRenderTarget(Tt,Lt,Xt),C.setClearColor(W,rt),Ce!==void 0&&($.viewport=Ce),C.toneMapping=ie}function Pl(E,V,J){let $=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,wt=E.length;Y<wt;Y++){let Ft=E[Y],{object:Tt,geometry:Lt,group:Xt}=Ft,ie=Ft.material;ie.allowOverride===!0&&$!==null&&(ie=$),Tt.layers.test(J.layers)&&Ep(Tt,V,J,Lt,ie,Xt)}}function Ep(E,V,J,$,Y,wt){N!==null&&Y.isNodeMaterial&&N.setObject(E,Y),E.onBeforeRender(C,V,J,$,Y,wt),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(C,V,J,$,E,wt),Y.transparent===!0&&Y.side===Yn&&Y.forceSinglePass===!1?(Y.side=Dn,Y.needsUpdate=!0,C.renderBufferDirect(J,V,$,Y,E,wt),Y.side=rr,Y.needsUpdate=!0,C.renderBufferDirect(J,V,$,Y,E,wt),Y.side=Yn):C.renderBufferDirect(J,V,$,Y,E,wt),E.onAfterRender(C,V,J,$,Y,wt)}function Cp(E){let V=0;for(let J of E)J.texture!==null&&V++;return V}function no(E,V,J){V.isScene!==!0&&(V=Se);let $=Jt.get(E),Y=M.state.lights,wt=M.state.shadowsArray,Ft=Y.state.version,Tt=st.getParameters(E,Y.state,wt,V,J,M.state.lightProbeGridArray),Lt=st.getProgramCacheKey(Tt),Xt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,$.fog=V.fog;let ie=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=I.get(E.envMap||$.environment,ie),$.envMapRotation=$.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",_e),Xt=new Map,$.programs=Xt,$.programVariants=new Map);let Ce=Xt.get(Lt);if(Ce!==void 0){if($.currentProgram===Ce&&$.lightsStateVersion===Ft)return Pp(E,Tt),Ce}else Tt.uniforms=st.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,J,Tt),E.onBeforeCompile(Tt,C),Ce=st.acquireProgram(Tt,Lt),Xt.set(Lt,Ce),$.uniforms=Tt.uniforms;let kt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=nt.uniform),Pp(E,Tt),$.needsLights=W1(E),$.lightsStateVersion=Ft,$.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.sunLights.value=Y.state.sun,kt.sunLightShadows.value=Y.state.sunShadow,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,kt.sunShadowCascade.value=Y.state.sunShadowCascade,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=Cp(M.state.lightProbeGridArray),$.currentProgram=Ce,$.uniformsList=null,Ce}function G1(E,V,J,$,Y){let wt=Jt.get(E),Ft=wt.currentProgram.id+","+$+","+Y,Tt=wt.programVariants.get(Ft);return Tt===void 0?(Tt=no(E,V,J),wt.programVariants.set(Ft,Tt)):(wt.currentProgram=Tt,wt.uniformsList=null,wt.outputColorSpace=$,wt.toneMapping=Y),Tt}function Rp(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=Ua.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Pp(E,V){let J=Jt.get(E);J.outputColorSpace=V.outputColorSpace,J.batching=V.batching,J.batchingColor=V.batchingColor,J.instancing=V.instancing,J.instancingColor=V.instancingColor,J.instancingMorph=V.instancingMorph,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function V1(E,V,J,$,Y){V.isScene!==!0&&(V=Se),ae.resetTextureUnits();let wt=V.fog,Ft=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?V.environment:null,Tt=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Re.workingColorSpace,Lt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Xt=I.get($.envMap||Ft,Lt),ie=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ce=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!J.morphAttributes.position,Te=!!J.morphAttributes.normal,un=!!J.morphAttributes.color,Ke=ls;$.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ke=C.toneMapping);let Ze=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,On=Ze!==void 0?Ze.length:0,Ot=Jt.get($),qn=M.state.lights;if(dt===!0&&(Dt===!0||E!==q)){let Qe=E===q&&$.id===B;nt.setState($,E,Qe)}let Ge=!1,Sr=!1;$.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==qn.state.version||Y.isBatchedMesh&&Ot.batching===!1||!Y.isBatchedMesh&&Ot.batching===!0||Y.isBatchedMesh&&Ot.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ot.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ot.instancing===!1||!Y.isInstancedMesh&&Ot.instancing===!0||Y.isSkinnedMesh&&Ot.skinning===!1||!Y.isSkinnedMesh&&Ot.skinning===!0||Y.isInstancedMesh&&Ot.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ot.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ot.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ot.instancingMorph===!1&&Y.morphTexture!==null||Ot.envMap!==Xt||$.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==ie||Ot.vertexTangents!==Ce||Ot.morphTargets!==kt||Ot.morphNormals!==Te||Ot.morphColors!==un||Ot.morphTargetsCount!==On||Ot.numLightProbeGrids!==Cp(M.state.lightProbeGridArray)?Ge=!0:(Ot.outputColorSpace!==Tt||Ot.toneMapping!==Ke)&&(Sr=!0):(Ge=!0,Ot.__version=$.version);let Bn=Ot.currentProgram;(Ge===!0||Sr===!0)&&(Bn=Sr===!0?G1($,V,Y,Tt,Ke):no($,V,Y),N&&$.isNodeMaterial&&N.onUpdateProgram($,Bn,Ot));let Il=!1,qs=!1,wr=!1,Ne=Bn.getUniforms(),Cn=Ot.uniforms;if(vt.useProgram(Bn.program)&&(Il=!0,qs=!0,wr=!0),$.id!==B&&(B=$.id,qs=!0),Il||q!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ne.setValue(H,"projectionMatrix",E.projectionMatrix),Ne.setValue(H,"viewMatrix",E.matrixWorldInverse);let Mn=Ne.map.cameraPosition;Mn!==void 0&&Mn.setValue(H,Qt.setFromMatrixPosition(E.matrixWorld)),Ye.logarithmicDepthBuffer&&Ne.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ne.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,qs=!0,wr=!0)}if(Ot.needsLights&&(qn.state.sunShadowMap.length>0&&Ne.setValue(H,"sunShadowMap",qn.state.sunShadowMap,ae),qn.state.directionalShadowMap.length>0&&Ne.setValue(H,"directionalShadowMap",qn.state.directionalShadowMap,ae),qn.state.spotShadowMap.length>0&&Ne.setValue(H,"spotShadowMap",qn.state.spotShadowMap,ae),qn.state.pointShadowMap.length>0&&Ne.setValue(H,"pointShadowMap",qn.state.pointShadowMap,ae)),Y.isSkinnedMesh){Ne.setOptional(H,Y,"bindMatrix"),Ne.setOptional(H,Y,"bindMatrixInverse");let Qe=Y.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ne.setValue(H,"boneTexture",Qe.boneTexture,ae))}Y.isBatchedMesh&&(Ne.setOptional(H,Y,"batchingTexture"),Ne.setValue(H,"batchingTexture",Y._matricesTexture,ae),Ne.setOptional(H,Y,"batchingIdTexture"),Ne.setValue(H,"batchingIdTexture",Y._indirectTexture,ae),Ne.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ne.setValue(H,"batchingColorTexture",Y._colorsTexture,ae));let Di=J.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&k.update(Y,J,Bn),(qs||Ot.receiveShadow!==Y.receiveShadow)&&(Ot.receiveShadow=Y.receiveShadow,Ne.setValue(H,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&V.environment!==null&&(Cn.envMapIntensity.value=V.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=Q2()),qs){if(Ne.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ot.needsLights&&H1(Cn,wr),wt&&$.fog===!0&&_t.refreshFogUniforms(Cn,wt),_t.refreshMaterialUniforms(Cn,$,ut,gt,M.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Qe=b,Mn=0;for(let Ki of M.state.lightProbeGridArray)Ki.texture!==null&&(Qe.textures[Mn]=Ki.texture,Qe.min[Mn]=Ki.boundingBox.min,Qe.max[Mn]=Ki.boundingBox.max,Qe.resolution[Mn]=Ki.resolution,Qe.intensity[Mn]=Ki.intensity,Mn++);for(let Ki in Qe)Qe[Ki].length=Mn;Cn.probesSH.value=Qe.textures,Cn.probesMin.value=Qe.min,Cn.probesMax.value=Qe.max,Cn.probesResolution.value=Qe.resolution,Cn.probesIntensity.value=Qe.intensity}Ua.upload(H,Rp(Ot),Cn,ae)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ua.upload(H,Rp(Ot),Cn,ae),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ne.setValue(H,"center",Y.center),Ne.setValue(H,"modelViewMatrix",Y.modelViewMatrix),Ne.setValue(H,"normalMatrix",Y.normalMatrix),Ne.setValue(H,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Qe=$.uniformsGroups;for(let Mn=0,Ki=Qe.length;Mn<Ki;Mn++){let Lp=Qe[Mn];Rt.update(Lp,Bn),Rt.bind(Lp,Bn)}}return Bn}function H1(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function W1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,V,J){let $=Jt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Jt.get(E.texture).__webglTexture=V,Jt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let J=Jt.get(E);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,J=0){z=E,U=V,F=J;let $=null,Y=!1,wt=!1;if(E){let Tt=Jt.get(E);if(Tt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),Z.copy(E.viewport),it.copy(E.scissor),yt=E.scissorTest,vt.viewport(Z),vt.scissor(it),vt.setScissorTest(yt),B=-1;return}else if(Tt.__webglFramebuffer===void 0)ae.setupRenderTarget(E);else if(Tt.__hasExternalTextures)ae.rebindTextures(E,Jt.get(E.texture).__webglTexture,Jt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ie=E.depthTexture;if(Tt.__boundDepthTexture!==ie){if(ie!==null&&Jt.has(ie)&&(E.width!==ie.image.width||E.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(E)}}let Lt=E.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(wt=!0);let Xt=Jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[V])?$=Xt[V][J]:$=Xt[V],Y=!0):E.samples>0&&ae.useMultisampledRTT(E)===!1?$=Jt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?$=Xt[J]:$=Xt,Z.copy(E.viewport),it.copy(E.scissor),yt=E.scissorTest}else Z.copy(Ht).multiplyScalar(ut).round(),it.copy(jt).multiplyScalar(ut).round(),yt=ue;if(J!==0&&($=D),vt.bindFramebuffer(H.FRAMEBUFFER,$)&&vt.drawBuffers(E,$),vt.viewport(Z),vt.scissor(it),vt.setScissorTest(yt),Y){let Tt=Jt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,J)}else if(wt){let Tt=V;for(let Lt=0;Lt<E.textures.length;Lt++){let Xt=Jt.get(E.textures[Lt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Lt,Xt.__webglTexture,J,Tt)}}else if(E!==null&&J!==0){let Tt=Jt.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,J)}B=-1};function Ip(E){let V=Jt.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=Ye.textureFormatReadable(E.format),V.__typeReadable=Ye.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,J,$,Y,wt,Ft,Tt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Xt=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);try{let ie=E.textures[Tt],Ce=ie.format,kt=ie.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let Te=Ip(ie);if(Te.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-$&&J>=0&&J<=E.height-Y&&H.readPixels(V,J,$,Y,pt.convert(Ce),pt.convert(kt),wt)}finally{vt.bindFramebuffer(H.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(E,V,J,$,Y,wt,Ft,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(V>=0&&V<=E.width-$&&J>=0&&J<=E.height-Y){let Xt=vt.getBoundFramebuffer(H.READ_FRAMEBUFFER);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let ie=E.textures[Tt],Ce=ie.format,kt=ie.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let Te=Ip(ie);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,un),H.bufferData(H.PIXEL_PACK_BUFFER,wt.byteLength,H.STREAM_READ),H.readPixels(V,J,$,Y,pt.convert(Ce),pt.convert(kt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(H.READ_FRAMEBUFFER,Xt);let Ke=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sm(H,Ke,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,un),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,wt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(un),H.deleteSync(Ke),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,J=0){let $=Math.pow(2,-J),Y=Math.floor(E.image.width*$),wt=Math.floor(E.image.height*$),Ft=V!==null?V.x:0,Tt=V!==null?V.y:0;ae.setTexture2D(E,0),vt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,J,0,0,Ft,Tt,Y,wt),vt.unbindTexture()},this.copyTextureToTexture=function(E,V,J=null,$=null,Y=0,wt=0){let Ft,Tt,Lt,Xt,ie,Ce,kt,Te,un,Ke=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(J!==null)Ft=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Lt=J.isBox3?J.max.z-J.min.z:1,Xt=J.min.x,ie=J.min.y,Ce=J.isBox3?J.min.z:0;else{let Ne=Math.pow(2,-Y);Ft=Math.floor(E.width*Ne),Tt=Math.floor(E.height*Ne),E.isDataArrayTexture?Lt=Ke.depth:E.isData3DTexture?Lt=Math.floor(Ke.depth*Ne):Lt=1,Xt=0,ie=0,Ce=0}$!==null?(kt=$.x,Te=$.y,un=$.z):(kt=0,Te=0,un=0);let Ze=pt.convert(V.format),On=pt.convert(V.type),Ot;V.isData3DTexture?(ae.setTexture3D(V,0),Ot=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ae.setTexture2DArray(V,0),Ot=H.TEXTURE_2D_ARRAY):(ae.setTexture2D(V,0),Ot=H.TEXTURE_2D),vt.activeTexture(H.TEXTURE0),vt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),vt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),vt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let qn=vt.getParameter(H.UNPACK_ROW_LENGTH),Ge=vt.getParameter(H.UNPACK_IMAGE_HEIGHT),Sr=vt.getParameter(H.UNPACK_SKIP_PIXELS),Bn=vt.getParameter(H.UNPACK_SKIP_ROWS),Il=vt.getParameter(H.UNPACK_SKIP_IMAGES);vt.pixelStorei(H.UNPACK_ROW_LENGTH,Ke.width),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ke.height),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Xt),vt.pixelStorei(H.UNPACK_SKIP_ROWS,ie),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,Ce);let qs=E.isDataArrayTexture||E.isData3DTexture,wr=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Ne=Jt.get(E),Cn=Jt.get(V),Di=Jt.get(Ne.__renderTarget),Qe=Jt.get(Cn.__renderTarget);vt.bindFramebuffer(H.READ_FRAMEBUFFER,Di.__webglFramebuffer),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let Mn=0;Mn<Lt;Mn++)qs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.get(E).__webglTexture,Y,Ce+Mn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.get(V).__webglTexture,wt,un+Mn)),H.blitFramebuffer(Xt,ie,Xt+Ft,ie+Tt,kt,Te,kt+Ft,Te+Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Jt.has(E)){let Ne=Jt.get(E),Cn=Jt.get(V);vt.bindFramebuffer(H.READ_FRAMEBUFFER,G),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let Di=0;Di<Lt;Di++)qs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ne.__webglTexture,Y,Ce+Di):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,Y),wr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Cn.__webglTexture,wt,un+Di):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Cn.__webglTexture,wt),Y!==0?H.blitFramebuffer(Xt,ie,Xt+Ft,ie+Tt,kt,Te,kt+Ft,Te+Tt,H.COLOR_BUFFER_BIT,H.NEAREST):wr?H.copyTexSubImage3D(Ot,wt,kt,Te,un+Di,Xt,ie,Ft,Tt):H.copyTexSubImage2D(Ot,wt,kt,Te,Xt,ie,Ft,Tt);vt.bindFramebuffer(H.READ_FRAMEBUFFER,null),vt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else wr?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ot,wt,kt,Te,un,Ft,Tt,Lt,Ze,On,Ke.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ot,wt,kt,Te,un,Ke.width,Ke.height,Lt,Ze,Ke.data):H.texSubImage3D(Ot,wt,kt,Te,un,Ft,Tt,Lt,Ze,On,Ke):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,wt,kt,Te,Ft,Tt,Ze,On,Ke.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,wt,kt,Te,Ke.width,Ke.height,Ze,Ke.data):H.texSubImage2D(H.TEXTURE_2D,wt,kt,Te,Ft,Tt,Ze,On,Ke);vt.pixelStorei(H.UNPACK_ROW_LENGTH,qn),vt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge),vt.pixelStorei(H.UNPACK_SKIP_PIXELS,Sr),vt.pixelStorei(H.UNPACK_SKIP_ROWS,Bn),vt.pixelStorei(H.UNPACK_SKIP_IMAGES,Il),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ot),vt.unbindTexture()},this.initRenderTarget=function(E){Jt.get(E).__webglFramebuffer===void 0&&ae.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ae.setTextureCube(E,0):E.isData3DTexture?ae.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ae.setTexture2DArray(E,0):ae.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){U=0,F=0,z=null,vt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}}});var zr,Xm,Xh,cl=sn(()=>{zr=i=>{let t=i>>>0||1,e=()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.i=n=>Math.floor(e()*n),e.r=(n,s)=>n+e()*(s-n),e},Xm={s:[10,8],m:[13,9],l:[16,11]},Xh=class{constructor(t,e="m"){for(let n=0;this.seed=t+n*100003,this.size=e,this.build(zr(t*7919+n),e),!(!!this.whole()&&(this.solids(),this.grid(),this.fl=new Map,this.sound()));n++);this.seed=t}build(t,e){let[n,s]=Xm[e]||Xm.m;this.W=n,this.D=s;let r=n*s,a=this.room=new Int16Array(r).fill(-1),o=(M,v)=>v*n+M,c=M=>r-1-M;this.R=t,this.rooms=[];let l=(M,v,y,R)=>{let C=[];for(let N=v;N<v+R;N++)for(let D=M;D<M+y;D++){if(D<0||N<0||D>=n||N>=s)return!1;C.push(o(D,N))}if(C.some(N=>a[N]>=0))return!1;let L=this.rooms.length;return C.forEach(N=>{a[N]=L}),this.rooms.push({x:M,y:v,w:y,h:R,l:C}),!0},h=n%2?3:2,f=s%2?3:2;l(0,t.i(s-2),2,2);{let M=this.rooms[0];l(n-M.x-M.w,s-M.y-M.h,M.w,M.h)}l((n-h)/2,(s-f)/2,h,f);for(let M=0,v=0;M<160&&v<n*s/26;M++){let y=2+t.i(2),R=2+t.i(2),C=t.i(n-y+1),L=t.i(s-R+1),N=n-C-y,D=s-L-R,G=(P,U,F,z)=>{for(let B=U-1;B<=U+z;B++)for(let q=P-1;q<=P+F;q++)if(q>=0&&B>=0&&q<n&&B<s&&a[o(q,B)]>=0)return!0;return!1};Math.abs(C-N)<=y&&Math.abs(L-D)<=R||G(C,L,y,R)||l(C,L,y,R)&&(l(N,D,y,R),v++)}let d=this.ex=Array.from({length:s},()=>new Uint8Array(n+1).fill(1)),p=this.ey=Array.from({length:s+1},()=>new Uint8Array(n).fill(1)),u=[];for(let M=0;M<s;M++)for(let v=0;v<n;v++)v+1<n&&u.push([o(v,M),o(v+1,M)]),M+1<s&&u.push([o(v,M),o(v,M+1)]);let m=(M,v,y)=>{M>v&&([M,v]=[v,M]);let R=M%n,C=M/n|0;v===M+1?d[C][R+1]=y:p[C+1][R]=y},g=(M,v,y)=>{m(M,v,y),m(c(M),c(v),y)},x=Int32Array.from({length:r},(M,v)=>v),_=M=>{for(;x[M]!==M;)M=x[M]=x[x[M]];return M};for(let[M,v]of u)a[M]>=0&&a[M]===a[v]&&(m(M,v,0),x[_(M)]=_(v));for(let M=u.length-1;M>0;M--){let v=t.i(M+1);[u[M],u[v]]=[u[v],u[M]]}let w={},b=(M,v)=>a[M]<0&&a[v]<0?0:2,T=(M,v)=>{for(let y of[M,v])a[y]>=0&&(w[a[y]]=(w[a[y]]||0)+1)};for(let[M,v]of u)a[M]>=0&&a[M]===a[v]||_(M)!==_(v)&&(g(M,v,b(M,v)),x[_(M)]=_(v),x[_(c(M))]=_(c(v)),T(M,v),T(c(M),c(v)));for(let[M,v]of u){if(a[M]>=0&&a[M]===a[v])continue;let y=b(M,v),R=y===2?Math.max(a[M]>=0?0:9,0)||Math.min(...[M,v].filter(C=>a[C]>=0).map(C=>w[a[C]]||0)):0;(y===2?R<3&&t()<.5:t()<.24)&&(g(M,v,y),y===2&&(T(M,v),T(c(M),c(v))))}}whole(){return this.flood(0).every(e=>e<999)&&this.rooms.length>=5}sound(){if(this.spawns.some(s=>s.length<4))return!1;let t=this.field(...this.spawns[0][0]),e=this.gw,n=0;for(let s=0;s<t.length;s++)this.gf[s]&&t[s]===9999&&n++;if(n>6)return!1;for(let s=0;s<this.W*this.D;s++){let r=s%this.W*6,a=(s/this.W|0)*6,o=!1;for(let c=0;c<6&&!o;c++)for(let l=0;l<6;l++)if(t[(a+c)*e+r+l]<9999){o=!0;break}if(!o)return!1}return!0}gate(t,e){let n=this.W;t>e&&([t,e]=[e,t]);let s=t%n,r=t/n|0;return e===t+1&&s+1<n?this.ex[r][s+1]:e===t+n?this.ey[r+1][s]:1}next(t){let e=this.W,n=t%e,s=t/e|0,r=[];return n>0&&this.ex[s][n]!==1&&r.push(t-1),n+1<e&&this.ex[s][n+1]!==1&&r.push(t+1),s>0&&this.ey[s][n]!==1&&r.push(t-e),s+1<this.D&&this.ey[s+1][n]!==1&&r.push(t+e),r}flood(t){let e=new Int16Array(this.W*this.D).fill(999),n=[t];e[t]=0;for(let s=0;s<n.length;s++)for(let r of this.next(n[s]))e[r]===999&&(e[r]=e[n[s]]+1,n.push(r));return e}cell(t,e){return Math.max(0,Math.min(this.D-1,Math.floor(e/3)))*this.W+Math.max(0,Math.min(this.W-1,Math.floor(t/3)))}mid(t){return[(t%this.W+.5)*3,((t/this.W|0)+.5)*3]}grid(){let t=this.gw=this.W*6,e=this.gh=this.D*6,n=this.gf=new Uint8Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++)n[s*t+r]=this.free(r/2+.25,s/2+.25,.4)?1:0}node(t,e){let n=this.gw,s=this.gh,r=Math.max(0,Math.min(n-1,Math.floor(t*2))),a=Math.max(0,Math.min(s-1,Math.floor(e*2))),o=a*n+r;if(this.gf[o])return o;let c=1e9,l=o;for(let h=-2;h<=2;h++)for(let f=-2;f<=2;f++){let d=r+f,p=a+h;if(d<0||p<0||d>=n||p>=s||!this.gf[p*n+d])continue;let u=d/2+.25,m=p/2+.25,g=Math.hypot(u-t,m-e)+(this.clear(t,e,u,m)?0:3);g<c&&this.cell(d/2+.25,p/2+.25)===this.cell(t,e)&&(c=g,l=p*n+d)}return l}field(t,e){let n=this.node(t,e),s=this.fl=this.fl||new Map,r=s.get(n);if(r)return r;let a=this.gw,o=this.gh,c=this.gf,l=new Int32Array(a*o);r=new Int16Array(a*o).fill(9999),r[n]=0,l[0]=n;for(let h=0,f=1;h<f;h++){let d=l[h],p=d%a,u=r[d]+1,m=g=>{c[g]&&r[g]===9999&&(r[g]=u,l[f++]=g)};p>0&&m(d-1),p<a-1&&m(d+1),d>=a&&m(d-a),d<a*(o-1)&&m(d+a)}return s.size>40&&s.delete(s.keys().next().value),s.set(n,r),r}clear(t,e,n,s){for(let r=1;r<=4;r++)if(!this.free(t+(n-t)*r/4,e+(s-e)*r/4,.3))return!1;return!0}line(t,e,n,s){let r=Math.hypot(n-t,s-e),a=Math.ceil(r/.2);for(let o=1;o<=a;o++)if(!this.free(t+(n-t)*o/a,e+(s-e)*o/a,.36))return!1;return!0}toward(t,e,n,s){if(Math.hypot(n-t,s-e)<6&&this.line(t,e,n,s))return[n,s];let r=this.field(n,s),a=this.gw,o=this.node(t,e),c=null;for(let l=0;l<14;l++){let h=r[o],f=-1;for(let u of l%2?[a,-a,1,-1]:[1,-1,a,-a])o+u>=0&&o+u<r.length&&r[o+u]<h&&(h=r[o+u],f=o+u);if(f<0)break;o=f;let d=o%a/2+.25,p=(o/a|0)/2+.25;if(!c||this.line(t,e,d,p))c=[d,p];else if(l>3)break}return c||[n,s]}steps(t,e,n,s){return this.field(n,s)[this.node(t,e)]/2}solids(){let t=this.S=[],e=this.W,n=this.D,s=zr(this.seed*31+5);this.B=Array.from({length:e*n},()=>[]);let r=(g,x,_,w,b,T,M,v={})=>{let y={x0:g,y0:x,z0:_,x1:w,y1:b,z1:T,k:M,...v};t.push(y);for(let R=Math.max(0,Math.floor((x-.02)/3));R<=Math.min(n-1,Math.floor((b+.02)/3));R++)for(let C=Math.max(0,Math.floor((g-.02)/3));C<=Math.min(e-1,Math.floor((w+.02)/3));C++)this.B[R*e+C].push(y);return y},a=(g,x,_,w,b)=>{let T=(M,v,y,R,C)=>w?r(_-.1,M,y,_+.1,v,R,C):r(M,_-.1,y,v,_+.1,R,C);if(b===1)T(g-.1,x+.1,0,3,"wall");else if(b===2){let M=(g+x)/2;T(g-.1,M-.75,0,3,"wall"),T(M+.75,x+.1,0,3,"wall"),T(M-.75,M+.75,2.25,3,"lint")}};for(let g=0;g<n;g++)for(let x=0;x<=e;x++)a(g*3,(g+1)*3,x*3,!0,this.ex[g][x]);for(let g=0;g<=n;g++)for(let x=0;x<e;x++)a(x*3,(x+1)*3,g*3,!1,this.ey[g][x]);let o=e*3,c=n*3,l=(g,x,_,w,b,T,M)=>{r(g-_/2,x-w/2,0,g+_/2,x+w/2,b,T,M),Math.abs(g-o/2)+Math.abs(x-c/2)>.5&&r(o-g-_/2,c-x-w/2,0,o-g+_/2,c-x+w/2,b,T,M)};this.rooms.forEach((g,x)=>{if(x!==0&&x!==2&&(x<3||x%2===0))return;let _=(g.x+g.w/2)*3,w=(g.y+g.h/2)*3,b=x===0;if(x===2){l(_,w,.9,.9,3,"pillar"),l(_+2.3,w+1.2,1.1,1.1,1.1,"crate"),l(_-1.4,w+2.6,1.1,1.1,1.1,"crate");return}if(b){l(_+(g.w*3/2-1.2),w+s.r(-.4,.4),1.1,1.1,1.1,"crate");return}let T=1+s.i(3);for(let M=0;M<T;M++){let v=_+s.r(-1,1)*(g.w*3/2-1.9),y=w+s.r(-1,1)*(g.h*3/2-1.9),R=s();t.some(C=>C.k!=="wall"&&C.k!=="lint"&&v+1.4>C.x0&&v-1.4<C.x1&&y+1.4>C.y0&&y-1.4<C.y1)||(R<.55?(l(v,y,1.1,1.1,1.1,"crate"),s()<.35&&l(v+.15,y-.1,.7,.7,1.8,"crate",{z0:1.1})):R<.8?l(v,y,.62,.62,.92,"barrel"):l(v,y,.7,.7,3,"pillar"))}});for(let g of t)g.k==="crate"&&g.z1===1.8&&(g.z0=1.1);this.lamps=[];let h=(g,x,_,w,b)=>{this.lamps.push({x:g,y:x,z:3-.08,c:_,p:w,n:b})},f=[1,.78,.5],d=[.72,.88,1],p=[.75,1,.8],u=[1,.16,.1];this.rooms.forEach((g,x)=>{let _=x<2?d:[f,d,p,f][(x+this.seed)%4];if(g.w*g.h>5)for(let b of[-1,1])h((g.x+g.w/2)*3+(g.w>=g.h?b*3*.75:0),(g.y+g.h/2)*3+(g.w>=g.h?0:b*3*.75),_,5.2,x);else h((g.x+g.w/2)*3,(g.y+g.h/2)*3,_,7,x)});let m=e*n;for(let g=0;g<m;g++)if(this.room[g]<0){let x=Math.min(g,m-1-g),_=zr(x*977+this.seed)(),w=g%e,b=g/e|0;if((w+b)%2&&_<.8){let[T,M]=this.mid(g);h(T,M,_<.13?u:_<.45?f:d,_<.13?3.2:3.6,-1)}}this.spawns=[0,1].map(g=>{let x=this.rooms[g],_=[];for(let w of x.l){let[b,T]=this.mid(w);for(let M of[-.62,.62])this.free(b+M,T+M*.5,.45)&&_.push([b+M,T+M*.5])}return _})}free(t,e,n){return!this.near(t,e).some(s=>s.k!=="lint"&&t+n>s.x0&&t-n<s.x1&&e+n>s.y0&&e-n<s.y1)}near(t,e){return this.B[this.cell(t,e)]}ray(t,e,n=60){let s=n,r=null,a=null,o=Math.hypot(e[0],e[1])||1e-9;if(e[2]<-1e-6){let x=-t[2]/e[2];x<s&&(s=x,r=[0,0,1],a="floor")}else if(e[2]>1e-6){let x=(3-t[2])/e[2];x<s&&(s=x,r=[0,0,-1],a="ceil")}let c=Math.floor(t[0]/3),l=Math.floor(t[1]/3),h=e[0]>0?1:-1,f=e[1]>0?1:-1,d=e[0]?((c+(h>0?1:0))*3-t[0])/e[0]:1e9,p=e[1]?((l+(f>0?1:0))*3-t[1])/e[1]:1e9,u=e[0]?3/Math.abs(e[0]):1e9,m=e[1]?3/Math.abs(e[1]):1e9,g=0;for(;g<s&&c>=0&&l>=0&&c<this.W&&l<this.D;){for(let x of this.B[l*this.W+c]){let _=0,w=s,b=-1,T=[x.x0,x.y0,x.z0],M=[x.x1,x.y1,x.z1];for(let v=0;v<3;v++){if(Math.abs(e[v])<1e-9){if(t[v]<T[v]||t[v]>M[v]){_=1e9;break}continue}let y=(T[v]-t[v])/e[v],R=(M[v]-t[v])/e[v];if(y>R&&([y,R]=[R,y]),y>_&&(_=y,b=v),R<w&&(w=R),_>w)break}_<=w&&_<s&&b>=0&&(s=_,r=[0,0,0],r[b]=e[b]>0?-1:1,a=x.k)}d<p?(g=d,d+=u,c+=h):(g=p,p+=m,l+=f)}return{t:s,n:r,k:a}}sees(t,e){let n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=Math.hypot(...n);return s<.01||this.ray(t,n.map(r=>r/s),s).t>=s-.02}move(t,e){let n=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy)*e/.12)),s=e/n;t.hitWall=!1;for(let o=0;o<n;o++){t.x+=t.vx*s,t.y+=t.vy*s;for(let c=0;c<2;c++)for(let l of this.near(t.x,t.y)){if(l.z1<=t.z+.32||l.z0>=t.z+t.h)continue;let h=Math.max(l.x0,Math.min(t.x,l.x1)),f=Math.max(l.y0,Math.min(t.y,l.y1)),d=t.x-h,p=t.y-f,u=Math.hypot(d,p);if(!(u>=t.r))if(t.hitWall=!0,u>1e-5)t.x=h+d/u*t.r,t.y=f+p/u*t.r;else{let m=[t.x-l.x0,l.x1-t.x,t.y-l.y0,l.y1-t.y],g=m.indexOf(Math.min(...m));g===0?t.x=l.x0-t.r:g===1?t.x=l.x1+t.r:g===2?t.y=l.y0-t.r:t.y=l.y1+t.r}}}t.x=Math.max(t.r+.1,Math.min(this.W*3-t.r-.1,t.x)),t.y=Math.max(t.r+.1,Math.min(this.D*3-t.r-.1,t.y)),t.vz-=9.81*e,t.z+=t.vz*e;let r=0,a=3;for(let o of this.near(t.x,t.y))t.x+t.r*.7>o.x0&&t.x-t.r*.7<o.x1&&t.y+t.r*.7>o.y0&&t.y-t.r*.7<o.y1&&(o.z1<=t.z+.34?r=Math.max(r,o.z1):o.z0>t.z+.5&&(a=Math.min(a,o.z0)));t.z+t.h>a&&(t.z=Math.max(r,a-t.h),t.vz>0&&(t.vz=0)),t.ground=!1,t.z<=r+.001&&(t.fell=t.vz<-2?-t.vz:0,t.z=r,t.vz=0,t.ground=!0)}spot(t,e,n=Math.random){let s=null,r=-1;for(let a=0;a<24;a++){let[o,c]=this.mid(Math.floor(n()*this.W*this.D)),l=o+(n()-.5)*1.2,h=c+(n()-.5)*1.2;if(!this.free(l,h,.5))continue;let f=t.reduce((d,p)=>Math.min(d,Math.hypot(p[0]-l,p[1]-h)),99);if(f>e)return[l,h];f>r&&(r=f,s=[l,h])}return s||this.mid(0)}}});function Yh(i,t,e,n,s,r){let a=i[0]-e.x,o=i[1]-e.y,c=t[0]*t[0]+t[1]*t[1];if(c<1e-9)return null;let l=-(a*t[0]+o*t[1])/c,h=a+t[0]*l,f=o+t[1]*l,d=je(h,f),p=Math.sqrt(Math.max(0,s*s-d*d)/c);if(d>s||l<0)return null;let u=i[2]+t[2]*l-e.z;if(u<-.02||u>n+.03)return null;let m=Math.max(0,l-p*.7);if(r)return{t:m,z:u>n*.72&&d<.2?0:d<s*.7?1:2};let g=n-.27;return u>g?d<.145?{t:m,z:0}:null:u>n*.48?{t:m,z:d<.19?1:2}:d<.24?{t:m,z:2}:null}function Mf(i,t,e){let n=i.v,s=i.w,r=Zm(n,t);if(r>=0)return;let[a,o]=$m[e]||$m.wall,c=-r,l=t;if(c>.9){i.b=(i.b||0)+1;let _=b=>{let T=Math.sin(i.b*12.9898+i.seed*b)*43758.5453;return(T-Math.floor(T)-.5)*.16};l=[t[0]+_(7.1),t[1]+_(3.7),t[2]+_(5.3)];let w=je(...l);l=l.map(b=>b/w)}let h=Math.min(0,Zm(n,l)),f=c<.35?0:a*(c<1.2?c/1.2:1),d=l.map(_=>-_*Mi),p=[0,1,2].map(_=>n[_]-l[_]*h+Ym(s,d)[_]),u=je(...p),m=Math.min(o*(1+f)*-h,u*2/7),g=u>1e-6?p.map(_=>-_/u*m):[0,0,0],x=Ym(d,g);for(let _=0;_<3;_++)n[_]+=-l[_]*h*(1+f)+g[_],s[_]+=x[_]/(.4*Mi*Mi);c>(i.bump||0)&&(i.bump=c,i.mat=e)}function eb(i,t){let[e,n,s]=i.w,r=je(e,n,s)*t;if(r<1e-5)return;let a=Math.sin(r/2)/(r/t),o=[e*a,n*a,s*a,Math.cos(r/2)],c=i.q,l=[o[3]*c[0]+o[0]*c[3]+o[1]*c[2]-o[2]*c[1],o[3]*c[1]-o[0]*c[2]+o[1]*c[3]+o[2]*c[0],o[3]*c[2]+o[0]*c[1]-o[1]*c[0]+o[2]*c[3],o[3]*c[3]-o[0]*c[0]-o[1]*c[1]-o[2]*c[2]],h=je(...l);i.q=l.map(f=>f/h)}function wf(i,t,e,n){if(!t.w){let a=je(t.v[0],t.v[1])||1;t.w=t.k==="hand"?[t.v[1]/a*9,-t.v[0]/a*9,4]:[0,0,0],t.q=[0,0,0,1],t.seed=Math.abs(t.v[0]*3.1+t.v[1]*7.7+t.v[2]*5.3),t.ac=0}t.ac+=e;let s=t.k==="hand",r=s?3:4;for(;t.ac>=li;){t.ac-=li,t.t+=li;let a=t.v,o=je(...a);if(t.k!=="rocket"){a[2]-=9.81*li;let h=(s?.0048:.0012)*o*li;for(let f=0;f<3;f++)a[f]-=a[f]*h}if(!s){let h=je(...a)*li;if(h>1e-6){let f=a.map(u=>u*li/h),d=i.ray(t.p,f,h+.06),p=n?n(t.p,f,h):null;if(p!==null&&p<=Math.min(h,d.t))return t.p=t.p.map((u,m)=>u+f[m]*Math.max(0,p-.1)),!0;if(d.t<h+.05)return t.p=t.p.map((u,m)=>u+f[m]*Math.max(0,d.t-.06)),!0;if(t.p=t.p.map((u,m)=>u+a[m]*li),t.p[2]<.05)return t.p[2]=.05,!0}if(t.t>r)return!0;continue}let c=Math.max(1,Math.ceil(o*li/.035)),l=li/c;t.floor=!1;for(let h=0;h<c;h++){let f=t.p;for(let d=0;d<3;d++)f[d]+=a[d]*l;f[2]<Mi?(f[2]=Mi,t.floor=!0,Mf(t,[0,0,1],"floor")):f[2]>3-Mi&&(f[2]=3-Mi,Mf(t,[0,0,-1],"wall"));for(let d of i.near(f[0],f[1])){let p=[ds(f[0],d.x0,d.x1),ds(f[1],d.y0,d.y1),ds(f[2],d.z0,d.z1)],u=[f[0]-p[0],f[1]-p[1],f[2]-p[2]],m=je(...u);if(m>=Mi)continue;let g;if(m>1e-6){g=u.map(x=>x/m);for(let x=0;x<3;x++)f[x]=p[x]+g[x]*Mi}else{let x=[f[0]-d.x0,d.x1-f[0],f[1]-d.y0,d.y1-f[1],f[2]-d.z0,d.z1-f[2]],_=x.indexOf(Math.min(...x));g=[0,0,0],g[_>>1]=_&1?1:-1,f[_>>1]=[d.x0,d.x1,d.y0,d.y1,d.z0,d.z1][_]+g[_>>1]*Mi}g[2]>.8&&(t.floor=!0),Mf(t,g,d.k)}}if(t.floor&&Math.abs(a[2])<.25){let h=je(a[0],a[1]),f=h>1e-4?Math.max(0,h-1.3*li)/h:0;a[0]*=f,a[1]*=f;for(let d=0;d<3;d++)t.w[d]+=([-a[1]/Mi,a[0]/Mi,0][d]-t.w[d])*.2}else{let h=1-.25*li;t.w=t.w.map(f=>f*h)}if(eb(t,li),t.t>r)return!0}return!1}var hl,Je,bf,cr,Pn,hr,Sf,ds,je,lr,rn,bi,$h,tb,Zh,Mi,li,$m,Ym,Zm,Tf=sn(()=>{cl();hl=2,Je={pistol:{n:"\u041F\u0438\u0441\u0442\u043E\u043B\u0435\u0442",dmg:20,mag:12,res:1/0,delay:170,reload:1500,spread:.012,kick:1},revolver:{n:"\u0420\u0435\u0432\u043E\u043B\u044C\u0432\u0435\u0440",dmg:50,mag:6,res:36,delay:420,reload:4200,spread:.014,kick:1.5},flint:{n:"\u0414\u0443\u044D\u043B\u044C\u043D\u044B\u0439 \u043F\u0438\u0441\u0442\u043E\u043B\u044C",dmg:100,mag:1,res:5,delay:600,reload:2e4,spread:.016,kick:1.6},bow:{n:"\u0410\u0440\u0431\u0430\u043B\u0435\u0442",dmg:90,mag:1,res:15,delay:300,reload:2800,spread:.008,kick:.4,quiet:!0},rifle:{n:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442",dmg:40,mag:30,res:150,delay:100,reload:2400,spread:.02,kick:.6,auto:!0,gl:!0},ak:{n:"\u041A\u0430\u043B\u0430\u0448\u043D\u0438\u043A\u043E\u0432",dmg:50,mag:30,res:150,delay:100,reload:2300,spread:.022,kick:.75,auto:!0,gl:!0},ppsh:{n:"\u041F\u041F\u0428",dmg:30,mag:71,res:284,delay:60,reload:3600,spread:.027,kick:.5,auto:!0},pkm:{n:"\u041F\u0443\u043B\u0435\u043C\u0451\u0442 \u041F\u041A\u041C",dmg:60,mag:100,res:300,delay:90,reload:7e3,spread:.03,kick:.8,auto:!0,w:.82},sniper:{n:"\u0412\u0438\u043D\u0442\u043E\u0432\u043A\u0430",dmg:50,mag:10,res:30,delay:330,reload:2900,spread:.035,kick:1.1,zoom:4,w:.95},heavy:{n:"\u041A\u0430\u043B\u0438\u0431\u0440 12,7",dmg:200,mag:10,res:10,delay:1900,reload:5e3,spread:.045,kick:2,zoom:6,w:.86},rocket:{n:"\u0413\u0440\u0430\u043D\u0430\u0442\u043E\u043C\u0451\u0442",dmg:0,mag:1,res:4,delay:600,reload:3600,spread:0,kick:2.4,shell:"rocket",w:.88},flame:{n:"\u041E\u0433\u043D\u0435\u043C\u0451\u0442",dmg:7,mag:100,res:200,delay:60,reload:4200,spread:.05,kick:.12,auto:!0,jet:8.5,w:.84},knife:{n:"\u041D\u043E\u0436",dmg:60,mag:1,res:1/0,delay:520,reload:0,spread:0,kick:0,melee:1.9}},bf={hand:[90,15,1.2,5.5],gl:[90,15,.9,4.5],rocket:[200,30,1.4,6]},cr={zombie:{hp:100,v:1.25,h:1.8,r:.34,bite:12,t:1.15,reach:1.15,xp:10},monster:{hp:80,v:3.3,h:1.15,r:.42,bite:10,t:.85,reach:1.3,xp:15},brute:{hp:420,v:1.7,h:2.2,r:.46,bite:24,t:1.2,reach:1.5,xp:120}},Pn=1.75,hr=1.12,Sf=i=>i-.13,ds=(i,t,e)=>Math.max(t,Math.min(e,i)),je=Math.hypot,lr=i=>Math.atan2(Math.sin(i),Math.cos(i)),rn=i=>Math.round(i*100)/100,bi=(i,t)=>{let e=Math.cos(t);return[Math.sin(i)*e,Math.cos(i)*e,Math.sin(t)]},$h=(i,t)=>{let e=Je[i]?Je[i].dmg:0;return i==="flame"?e:t===0?Math.max(100,e):t===1?e:Math.round(e/2)};tb=["\u041E\u0440\u0451\u043B","\u0413\u0440\u043E\u043C","\u0411\u0430\u0440\u0441","\u041A\u0435\u0434\u0440","\u0421\u043E\u043A\u043E\u043B","\u0412\u0438\u0445\u0440\u044C","\u0413\u0440\u0430\u043D\u0438\u0442","\u0411\u0435\u0440\u043A\u0443\u0442"],Zh=class{constructor(t){Object.assign(this,{mode:"team",time:480,goal:30,level:1,skill:.5,rand:Math.random},t),this.P=new Map,this.M=[],this.N=[],this.T=0,this.score=[0,0],this.ids=100,this.left=this.time,this.on=!1,this.over=null,this.next=this.wipe?6:14,this.round=1,this.pause=0,this.mode==="mon"&&(this.born=0,this.dead=0,this.next=2,this.size())}wiped(t){let e=[...this.P.values()],n=[0,1].map(a=>e.filter(o=>o.team===a&&!o.dead).length),s=[0,1].map(a=>e.filter(o=>o.team===a).length);if(!s[0]||!s[1]||!t&&n[0]&&n[1])return;let r=n[0]===n[1]?-2:n[0]>n[1]?0:1;r>=0&&this.score[r]++,this.emit({c:"rd",w:r,s:[...this.score],n:this.round,late:t?1:0}),r>=0&&this.score[r]>=this.goal?this.end(r):(this.pause=this.T+4.5,this.N=[])}again(){this.pause=0,this.round++,this.left=this.time,this.N=[],this.M=[],this.next=this.T+6;for(let t of this.P.values())t.dead=this.T;for(let t of this.P.values())this.place(t);this.emit({c:"rs",n:this.round})}size(){let t=this.level,e=Math.max(1,this.P?this.P.size:1);this.pace=t<=20?1+(t-1)*3/19:4+(t-20)/10,this.total=Math.round((7+t*.4)*(.7+e*.3)),this.cap=Math.min(16,Math.round((2.5+t/14)*(.8+e*.2)))}start(){this.on=!0,this.mode==="mon"&&this.size()}join(t,e,n,s){let r={id:t,name:e,team:n,bot:!!s,x:0,y:0,z:0,yaw:0,pitch:0,fl:0,gun:"rifle",hp:100,kills:0,deaths:0,dead:0,ping:0};return s&&(r.ai={think:0,see:0,aim:[0,0],strafe:1,st:0,mag:30,rel:0,burst:0,wait:0,body:{x:0,y:0,z:0,vx:0,vy:0,vz:0,h:Pn,r:.32}}),this.P.set(t,r),this.place(r),r}bot(t){let e=this.ids++,n=[...this.P.values()].map(r=>r.name),s=tb.find(r=>!n.includes("\u{1F916} "+r))||"\u0411\u043E\u0435\u0446";return this.join(e,"\u{1F916} "+s,t,!0)}leave(t){this.P.delete(t)}place(t){let e=[...this.P.values()].filter(a=>a!==t&&!a.dead&&(this.mode==="team"?a.team!==t.team:!1)).map(a=>[a.x,a.y]).concat(this.M.map(a=>[a.x,a.y])),n=this.maze.spawns[this.mode==="mon"?0:t.team].filter(a=>e.every(o=>je(o[0]-a[0],o[1]-a[1])>7)&&[...this.P.values()].every(o=>o===t||o.dead||je(o.x-a[0],o.y-a[1])>.8)),s=n.length?n[Math.floor(this.rand()*n.length)]:this.maze.spot(e,10,this.rand);t.x=s[0],t.y=s[1],t.z=0;let r=[this.maze.W*3/2,this.maze.D*3/2];t.yaw=Math.atan2(r[0]-s[0],r[1]-s[1]),t.pitch=0,t.hp=100,t.dead=0,t.fl=0,t.safe=this.T+2,t.ai&&(Object.assign(t.ai.body,{x:s[0],y:s[1],z:0,vx:0,vy:0,vz:0}),t.ai.mag=30,t.ai.rel=0,t.ai.path=null),this.emit({c:"sp",i:t.id,x:rn(t.x),y:rn(t.y),a:rn(t.yaw)})}state(t,e){let n=this.P.get(t);if(!n||n.dead||n.ai)return;let[s,r,a,o,c,l,h]=e;if(![s,r,a,o,c].every(Number.isFinite))return;let f=ds(this.T-(n.at||0),.05,1.5),d=je(s-n.x,r-n.y);if(n.at=this.T,(d>1.5+f*11||s<0||r<0||s>this.maze.W*3||r>this.maze.D*3||a<-.1||a>3)&&(n.odd=(n.odd||0)+1,n.odd<12)){this.emit({c:"bk",i:t,x:rn(n.x),y:rn(n.y),z:rn(n.z)});return}n.odd=0,Object.assign(n,{x:s,y:r,z:a,yaw:o,pitch:c,fl:l&127,gun:Je[h]?h:"rifle"})}foe(t,e){return this.mode==="mon"?!1:t.team!==e.team}harm(t,e,n,s,r){if(t.dead||this.over||!this.on||this.tut||this.pause||e<=0||t.safe>this.T)return;let a=n&&this.P.get(n);a&&a!==t&&!this.foe(a,t)&&(e=Math.max(1,Math.round(e/2))),t.fl&8&&(e=Math.round(e*.5)),t.hp=Math.max(0,t.hp-Math.round(e));let o=a||this.M.find(c=>c.id===n);this.emit({c:"hu",i:t.id,d:Math.round(e),h:t.hp,b:n||0,z:r,...o?{x:rn(o.x),y:rn(o.y)}:{}}),t.hp<=0&&(t.dead=this.wipe?1/0:this.T+(this.mode==="mon"?9:5),t.deaths++,a&&a!==t&&(this.foe(a,t)?(a.kills++,this.wipe||this.score[a.team]++):(a.kills--,this.mode==="team"&&!this.wipe&&(this.score[a.team]=Math.max(0,this.score[a.team]-1)))),this.emit({c:"kl",i:t.id,b:n||0,g:s||"",z:r}),this.mode==="team"&&!this.wipe&&a&&this.score[a.team]>=this.goal?this.end(a.team):this.mode==="mon"&&[...this.P.values()].every(c=>c.dead)&&this.end(-1))}hitFoe(t,e,n,s){if(!(t.hp<=0||this.over))if(t.hp-=e,t.by=n,t.hp<=0){t.hp=0,t.s="die",t.t0=this.T,t.dur=t.k==="monster"?.8:1.05;let r=this.P.get(n);r&&r.kills++,this.dead=(this.dead||0)+1,this.emit({c:"mk",i:t.id,b:n,k:t.k,z:s}),this.mode==="mon"&&!this.tut&&this.born>=this.total&&this.M.every(a=>a.hp<=0)&&this.end(0)}else t.s!=="bite"&&(e>=40||this.rand()<.3)&&t.k!=="brute"&&this.T-(t.ow||-9)>.8&&(t.ow=this.T,t.s="hurt",t.t0=this.T,t.dur=.35)}hit(t,e){let n=this.P.get(t);if(!n||n.dead||!Je[e.g]||!this.on)return;let s=Je[e.g],r=this.T,a=s.jet?14:6;if(n.rate=Math.min(a,(n.rate===void 0?a:n.rate)+(r-(n.ra||r))*1e3/s.delay*(s.jet?3.6:1.25)),n.ra=r,n.rate<.5)return;n.rate--;let o=ds(e.z|0,0,2),c=$h(e.g,o);if(e.m){let l=this.M.find(h=>h.id===e.m);l&&(!(s.melee||s.jet)||je(l.x-n.x,l.y-n.y)<(s.melee||s.jet)+1.2)&&this.hitFoe(l,c,t,o)}else{let l=this.P.get(e.p);l&&l!==n&&(!(s.melee||s.jet)||je(l.x-n.x,l.y-n.y)<(s.melee||s.jet)+1.2)&&this.harm(l,c,t,e.g,o)}}nade(t,e){let n=this.P.get(t);if(!n||n.dead||!bf[e.k]||!this.on||this.pause||![...e.p,...e.v].every(Number.isFinite)||je(e.p[0]-n.x,e.p[1]-n.y)>3||je(...e.v)>40||this.N.filter(r=>r.by===t).length>4)return;let s={id:++this.ids,by:t,k:e.k,p:e.p.map(rn),v:e.v.map(rn),t:0};this.N.push(s),this.emit({c:"g",i:t,n:s.id,k:e.k,p:e.p.map(rn),v:e.v.map(rn)})}boom(t){this.emit({c:"x",n:t.id,k:t.k,p:t.p.map(rn)});let[e,n,s,r]=bf[t.k],a=(o,c,l)=>{let h=[o,c,l],f=je(o-t.p[0],c-t.p[1],l-t.p[2]);if(f>r)return 0;let d=[t.p[0],t.p[1],Math.max(.15,t.p[2])];return f>.7&&!this.maze.sees(d,h)?0:Math.round(e-(e-n)*ds((f-s)/(r-s),0,1))};for(let o of[...this.P.values()])if(!o.dead){let c=a(o.x,o.y,o.z+.9);c&&this.harm(o,c,t.by,t.k,1)}for(let o of this.M)if(o.hp>0){let c=a(o.x,o.y,.8);c&&this.hitFoe(o,c*1.4,t.by,1)}}trace(t,e,n,s){let a={t:this.maze.ray(t,e,n).t};for(let o of this.P.values())if(o!==s&&!o.dead){let c=Yh(t,e,o,o.fl&9?hr:Pn,.3);c&&c.t<a.t&&(a={...c,p:o})}for(let o of this.M)if(o.hp>0){let c=cr[o.k],l=Yh(t,e,o,c.h,c.r,o.k==="monster");l&&l.t<a.t&&(a={...l,m:o})}return a}end(t){this.over||(this.over={w:t,score:[...this.score]},this.emit({c:"end",w:t,s:this.score}))}step(t){if(this.T+=t,!(!this.on||this.over)){if(this.pause)this.T>this.pause&&this.again();else if(this.wipe){if(this.left-=t,this.wiped(this.left<=0),this.over)return}else if(this.mode==="team"&&(this.left-=t,this.left<=0))return this.end(this.score[0]===this.score[1]?-2:this.score[0]>this.score[1]?0:1);for(let e of this.P.values()){if(e.dead){this.T>e.dead&&this.place(e);continue}e.ai&&this.think(e,t)}for(let e of this.N)wf(this.maze,e,t,(n,s,r)=>{let a=this.trace(n,s,r,this.P.get(e.by));return a.p||a.m?a.t:null})&&(e.end=!0,this.boom(e));this.N.some(e=>e.end)&&(this.N=this.N.filter(e=>!e.end)),this.beasts(t)}}spawnFoe(t){let e=[...this.P.values()].filter(o=>!o.dead).map(o=>[o.x,o.y]),n=this.maze.spot(e,9,this.rand),s=cr[t],r=this.mode==="mon"?1+(this.pace-1)*.07:1,a={id:++this.ids,k:t,x:n[0],y:n[1],z:0,vx:0,vy:0,vz:0,h:s.h,r:s.r,yaw:this.rand()*6.28,hp:Math.round(s.hp*(this.mode==="mon"?1+this.level*.006:1)),s:"rise",t0:this.T,dur:1.6,v:s.v*r*(.9+this.rand()*.2)};return a.max=a.hp,this.M.push(a),this.born!==void 0&&this.born++,a}beasts(t){let e=this.M.filter(n=>n.hp>0).length;if((this.mons===!1||this.tut||this.pause)&&(this.next=Math.max(this.next,this.T+3)),this.T>this.next)if(this.mode==="team")e<5&&(this.spawnFoe(this.rand()<.1?"brute":this.rand()<.5?"zombie":"monster"),this.rand()<.4&&this.spawnFoe("zombie")),this.next=this.T+(this.wipe?6:9)+this.rand()*(this.wipe?6:11);else if(this.born<this.total&&e<this.cap){let n=this.level%5===0&&this.born===this.total-1;this.spawnFoe(n?"brute":this.rand()<.45+this.level*.002?"monster":"zombie"),this.next=this.T+5/this.pace}else this.next=this.T+.4;for(let n of this.M){let s=cr[n.k],r=(this.T-n.t0)/n.dur;if(n.s==="die"){r>3.2&&(n.gone=!0);continue}if(n.s==="rise"||n.s==="hurt"){r>=1&&this.go(n,"walk",1);continue}if(!(n.pick>this.T)){n.pick=this.T+.5+this.rand()*.3;let h=null,f=1e9;for(let d of this.P.values()){if(d.dead)continue;let p=je(d.x-n.x,d.y-n.y);if(p>40)continue;let u=p<2?p:this.maze.steps(n.x,n.y,d.x,d.y);u<f&&(f=u,h=d)}n.tg=h?h.id:0}let a=this.P.get(n.tg);if(!a||a.dead){n.pick=0;continue}let o=je(a.x-n.x,a.y-n.y);if(n.s==="bite"){n.yaw=Math.atan2(a.x-n.x,a.y-n.y),r>.38&&!n.done&&(n.done=!0,o<s.reach+.45&&Math.abs(a.z-n.z)<1.5&&this.harm(a,s.bite,n.id,n.k,1)),r>=1&&this.go(n,o<s.reach+.1?"bite":"walk",s.t);continue}if(o<s.reach&&this.maze.sees([n.x,n.y,.9],[a.x,a.y,a.z+.9])){this.go(n,"bite",s.t);continue}(!n.way||this.T>n.wt)&&(n.way=this.maze.toward(n.x,n.y,a.x,a.y),n.wt=this.T+.12);let c=Math.atan2(n.way[0]-n.x,n.way[1]-n.y);n.yaw+=lr(c-n.yaw)*Math.min(1,t*7);let l=n.v*Math.max(.2,Math.cos(lr(c-n.yaw)));n.vx=Math.sin(n.yaw)*l,n.vy=Math.cos(n.yaw)*l;for(let h of this.M)if(h!==n&&h.hp>0){let f=je(n.x-h.x,n.y-h.y);f<n.r+h.r&&f>.01&&(n.vx+=(n.x-h.x)/f*1.2,n.vy+=(n.y-h.y)/f*1.2)}this.maze.move(n,t)}this.M.some(n=>n.gone)&&(this.M=this.M.filter(n=>!n.gone))}go(t,e,n){t.s=e,t.t0=this.T,t.dur=n,t.done=!1}think(t,e){let n=t.ai,s=n.body,r=this.maze,a=[t.x,t.y,t.z+Sf(s.h)],o=this.skill;if(this.T>n.think){n.think=this.T+.14+this.rand()*.08;let x=null,_=1e9,w=(b,T,M,v)=>{let y=je(b.x-t.x,b.y-t.y);y>26||y>=_||!r.sees(a,[b.x,b.y,b.z+M*.75])||Math.abs(lr(Math.atan2(b.x-t.x,b.y-t.y)-t.yaw))>1.7&&y>4||(_=y,x={id:T,m:v})};for(let b of this.P.values())b!==t&&!b.dead&&this.foe(t,b)&&w(b,b.id,b.fl&9?hr:Pn,!1);for(let b of this.M)b.hp>0&&w(b,b.id,cr[b.k].h,!0);x?((!n.tg||n.tg.id!==x.id)&&(n.see=this.T+.28+(1-o)*.5),n.tg=x,n.lost=this.T+3):n.lost<this.T&&(n.tg=null),n.vis=!!x}let c=n.tg&&(n.tg.m?this.M.find(x=>x.id===n.tg.id&&x.hp>0):this.P.get(n.tg.id));n.tg&&(!c||c.dead)&&(n.tg=null,n.vis=!1);let l=0,h=0,f=null,d=0;if(n.rel&&this.T>n.rel&&(n.rel=0,n.mag=30),c&&n.vis){let x=n.tg.m?cr[c.k].h:c.fl&9?hr:Pn,_=c.x-t.x,w=c.y-t.y,b=je(_,w);this.T>n.st&&(n.st=this.T+.5+this.rand()*.9,n.strafe=this.rand()<.2?0:-n.strafe||1,n.err=[this.rand()-.5,this.rand()-.5],n.duck=b>6&&this.rand()<.22);let T=.1*(1.15-o)*Math.min(1.6,.4+3/Math.max(1,b)),M=n.err||[0,0];f=Math.atan2(_,w)+M[0]*T,d=Math.atan2(c.z+x*.7-a[2],b)+M[1]*T*.7;let v=n.tg.m?5:4,y=b>11?1:b<v?-1:.15;if(l=Math.sin(f)*y+Math.cos(f)*n.strafe*.8,h=Math.cos(f)*y-Math.sin(f)*n.strafe*.8,!n.rel&&this.T>n.see&&this.T>n.wait&&Math.abs(lr(f-t.yaw))<.09)if(n.mag<=0)n.rel=this.T+2.4;else{n.mag--,n.burst++;let R=Je.rifle,C=R.spread*(2.4-o*1.2),L=G=>(this.rand()+this.rand()-1)*G,N=bi(t.yaw+L(C),t.pitch+L(C)),D=this.trace(a,N,60,t);this.emit({c:"s",i:t.id,g:"rifle",d:N.map(G=>Math.round(G*1e3)/1e3),l:rn(D.t),e:D.p||D.m?1:0}),D.p?this.harm(D.p,$h("rifle",D.z)*(.45+.35*o),t.id,"rifle",D.z):D.m&&this.hitFoe(D.m,$h("rifle",D.z),t.id,D.z),n.wait=this.T+(n.burst%(3+t.id%4)?.1:.5+this.rand()*.6*(1.4-o))}}else{if(n.duck=!1,!n.goal||this.T>n.gt||je(n.goal[0]-t.x,n.goal[1]-t.y)<1.4){n.gt=this.T+5+this.rand()*6;let _=[...this.P.values()].filter(b=>!b.dead&&this.foe(t,b)).concat(this.mode==="mon"?this.M.filter(b=>b.hp>0):[]),w=null;if(n.last&&n.lost>this.T-4)w=n.last;else if(_.length&&this.rand()<.75){let b=_[Math.floor(this.rand()*_.length)];w=[b.x+(this.rand()-.5)*6,b.y+(this.rand()-.5)*6],w=[ds(w[0],1,r.W*3-1),ds(w[1],1,r.D*3-1)]}else w=r.spot([[t.x,t.y]],8,this.rand);n.goal=w,n.last=null}(!n.way||this.T>n.wt)&&(n.way=r.toward(t.x,t.y,...n.goal),n.wt=this.T+.15),f=Math.atan2(n.way[0]-t.x,n.way[1]-t.y);let x=Math.max(.1,Math.cos(lr(f-t.yaw)));l=Math.sin(f)*x,h=Math.cos(f)*x,!n.rel&&n.mag<14&&(n.rel=this.T+2.4)}c&&n.vis&&(n.last=[c.x,c.y]),f!==null&&(t.yaw+=ds(lr(f-t.yaw),-e*(4+5*o),e*(4+5*o)),t.pitch+=ds(d-t.pitch,-e*4,e*4));let p=n.duck?1.5:c&&n.vis?2.6:4.2,u=je(l,h),m=u>1?1/u:1;s.h=n.duck?hr:Pn;let g=Math.min(1,e*9);s.vx+=(l*m*p-s.vx)*g,s.vy+=(h*m*p-s.vy)*g,r.move(s,e),s.hitWall&&!(c&&n.vis)&&je(s.x-t.x,s.y-t.y)<p*e*.2?(n.stuck=(n.stuck||0)+e,n.stuck>.9&&(n.goal=null,n.stuck=0)):n.stuck=0,t.x=s.x,t.y=s.y,t.z=s.z,t.gun="rifle",t.fl=(n.duck?1:0)|(p>4&&u>.3?4:0)|(t.id%2?16:0)|(n.rel?64:0)}snap(){return{c:"z",T:rn(this.T),l:Math.round(this.left),s:this.score,...this.mode==="mon"?{k:[this.dead,this.total]}:{},p:[...this.P.values()].map(t=>[t.id,rn(t.x),rn(t.y),rn(t.z),rn(lr(t.yaw)),rn(t.pitch),t.fl,t.gun,t.dead?0:t.hp,t.kills,t.deaths]),m:this.M.map(t=>[t.id,t.k,rn(t.x),rn(t.y),rn(lr(t.yaw)),t.s,rn(this.T-t.t0),t.dur,Math.round(t.hp/t.max*100)])}}},Mi=.045,li=1/120,$m={floor:[.36,.42],wall:[.4,.36],pillar:[.4,.36],lint:[.4,.36],crate:[.3,.5],barrel:[.5,.26]},Ym=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Zm=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2]});function ps(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let c=t<<o,l=zr(n*13+o),h=Float32Array.from({length:c*c},()=>l());for(let f=0;f<i;f++){let d=f/i*c,p=d|0,u=d-p,m=u*u*(3-2*u),g=p%c*c,x=(p+1)%c*c;for(let _=0;_<i;_++){let w=_/i*c,b=w|0,T=w-b,M=T*T*(3-2*T),v=(b+1)%c;s[f*i+_]+=r*Si(Si(h[g+b],h[g+v],M),Si(h[x+b],h[x+v],M),m)}}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function ul(i,t,e,n){let s=new Uint8Array(i*i*4),r=new Uint8Array(i*i*4),a=new Float32Array(i*i),o=h=>Gr(h*255,0,255);for(let h=0,f=0;h<i;h++)for(let d=0;d<i;d++,f++){let p=e(f,d/i,h/i);s[f*4]=o(p[0]),s[f*4+1]=o(p[1]),s[f*4+2]=o(p[2]),s[f*4+3]=255,a[f]=p[3],r[f*4+2]=o(p[4]),r[f*4+3]=o(Gr(p[3],0,1))}let c=t*i/256;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let d=h*i+f,p=(a[h*i+(f+1)%i]-a[h*i+(f+i-1)%i])*c,u=(a[(h+1)%i*i+f]-a[(h+i-1)%i*i+f])*c;r[d*4]=o(.5-p*.5),r[d*4+1]=o(.5-u*.5)}let l=(h,f)=>{let d=new rs(h,i,i,ti);return d.wrapS=d.wrapT=Ps,d.magFilter=bn,d.minFilter=Gi,d.generateMipmaps=!0,d.anisotropy=n,f&&(d.colorSpace=vn),d.needsUpdate=!0,d};return{map:l(s,!0),dat:l(r)}}function ib(i,t){let e=ps(i,3,4,3),n=ps(i,12,3,4),s=ps(i,64,2,5),r=ps(i,5,4,9),a=Math.max(512,i),o=ps(a,4,4,31),c=ps(a,20,3,32),l=ps(a,128,2,33),h=ps(a,7,4,34),f={},d=ps(i,4,4,17);f.floor=ul(i,2.2,(u,m,g)=>{let x=Math.min(Math.abs(m*2%1-.5),1),_=Math.max(Math.abs(m*2%1-.5),Math.abs(g*2%1-.5))*2,w=Zn(.965,.99,_),b=Zn(.6,.74,e[u]),T=1-Zn(0,.012,Math.abs(d[u]-.5)),M=.4+(n[u]-.5)*.18+(s[u]-.5)*.12-b*.14-w*.2-T*.14;return[M*.99,M*.97,M*.92,.75+(s[u]-.5)*.18+(n[u]-.5)*.12-w*.7-T*.4,.78-b*.5+(s[u]-.5)*.2]},t),f.wall=ul(a,2.8,(u,m,g)=>{let x=Math.floor(g*36),_=(m*16+x%2*.5)%1,w=g*36%1,b=Math.max(Zn(.4,.47,Math.abs(_-.5)),Zn(.34,.45,Math.abs(w-.5))),T=Zn(.6,.612,h[u]*.75+c[u]*.25),M=Math.sin(x*12.9+Math.floor(m*16+x%2*.5)*78.2)*43758.5,v=(M-Math.floor(M))*.25,y=Zn(.575,.602,h[u]*.75+c[u]*.25)-T,R=.6+(o[u]-.5)*.2+(l[u]-.5)*.07-y*.12-Zn(.62,.72,o[u])*.1,C=[.43+v-b*.05,.22+v*.6+b*.13,.16+v*.4+b*.15];return[Si(R,C[0],T),Si(R*.985,C[1],T),Si(R*.94,C[2],T),Si(.92+(l[u]-.5)*.09,.62-b*.4+(l[u]-.5)*.12,T),Si(.74+(c[u]-.5)*.2,.93,T)]},t),f.ceil=ul(i,1.6,(u,m,g)=>{let x=Zn(.485,.497,Math.abs(g*4%1-.5)),_=Zn(.62,.78,e[u]),w=.44+(n[u]-.5)*.12+(s[u]-.5)*.1-x*.12-_*.1;return[w,w*.98,w*.94,.8-x*.35+(s[u]-.5)*.2,.92]},t);let p=ps(i,8,2,23);return f.crate=ul(i,3,(u,m,g)=>{let x=Math.min(m,g,1-m,1-g),_=x<.11?1:0,w=Math.abs(m-g)<.075&&!_?1:0,b=_?m<.11||m>.89?g:m:w?(m+g)/2:m,T=_?m<.11||m>.89?m:g:w?m-g+.5:g,M=.5+.5*Math.sin(T*95+p[Math.floor(b*.99*i)*i+Math.floor(T*.99*i)]*26),v=_||w?0:Zn(.44,.49,Math.abs(g*5%1-.5)),y=_?Zn(.09,.11,x)+(1-Zn(0,.02,x))*.4:0,R=_||w?.2:Math.sin(Math.floor(g*5)*9.1)*.5+.5,C=.72+R*.25+M*.18-v*.5-y*.4+(n[u]-.5)*.25;return[.47*C,.33*C,.19*C,(_?.95:w?.85:.55)-v*.5-y*.3+M*.05,.8-M*.12]},t),f.metal=ul(i,1.4,u=>{let m=Zn(.56,.63,r[u]*.6+n[u]*.4),g=.34+(e[u]-.5)*.08+(s[u]-.5)*.04,x=s[u]*.2;return[Si(g*.82,.36+x,m),Si(g*.98,.19+x*.6,m),Si(g*.95,.1+x*.3,m),.8-m*.25+(s[u]-.5)*.1*m,Si(.36,.9,m)]},t),f}var Gr,Si,Zn,sb,rb,Kh,Jm=sn(()=>{Un();cl();Gr=(i,t,e)=>Math.max(t,Math.min(e,i)),Si=(i,t,e)=>i+(t-i)*e,Zn=(i,t,e)=>{let n=Gr((e-i)/(t-i),0,1);return n*n*(3-2*n)};sb=`attribute vec3 lit; attribute vec3 ldir; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec3 vL; varying vec3 vD; varying float vZ;
void main(){ vP = position; vN = normal; vU = uv; vL = lit * lit * 2.6; vD = ldir; vec4 e = viewMatrix * vec4(position, 1.0); vZ = -e.z; gl_Position = projectionMatrix * e; }`,rb=`uniform sampler2D map; uniform sampler2D dat; uniform vec3 fogC; uniform float gloss; uniform vec3 tint; uniform float band; uniform float glow0;
uniform vec3 flP[NF]; uniform vec3 flD[NF]; uniform vec4 flC[NF]; uniform vec3 ptP[NP]; uniform vec4 ptC[NP];
varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec3 vL; varying vec3 vD; varying float vZ;
void main(){
  vec3 al = texture2D(map, vU).rgb * tint; vec4 q = texture2D(dat, vU); vec3 Ng = normalize(vN);
  #if QL > 0
  vec3 X = abs(Ng.z) > 0.5 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(-Ng.y, Ng.x, 0.0)), Y = abs(Ng.z) > 0.5 ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0); vec2 b = q.xy * 2.0 - 1.0; vec3 N = normalize(X * b.x + Y * b.y + Ng);
  #else
  vec3 N = Ng;
  #endif
  if (band > 0.0) { float w = smoothstep(1.262, 1.258, vP.z), l = smoothstep(0.018, 0.012, abs(vP.z - 1.26)); al = mix(al, al * vec3(0.36, 0.5, 0.45), w * band); al *= 1.0 - l * 0.6 * band; float a = 1.0 - 0.45 * exp(-vP.z * 6.0) - 0.3 * exp(-(3.0 - vP.z) * 5.0); al *= a; al *= mix(vec3(0.62, 0.58, 0.5), vec3(1.0), smoothstep(0.0, 0.55 + 0.35 * sin(vP.x * 1.7 + vP.y * 2.3), vP.z)); }
  vec3 V = normalize(cameraPosition - vP); float rg = clamp(q.z * gloss, 0.05, 1.0), sh = mix(160.0, 6.0, rg), ks = (1.0 - rg) * (1.0 - rg) * 1.5 + 0.02, cav = 0.55 + 0.45 * q.w;
  vec3 L = normalize(vD + vec3(0.0, 0.0, 0.001)); float g = max(dot(Ng, L), 0.22), d = clamp(dot(N, L) / g, 0.0, 1.7); vec3 c = al * vL * mix(1.0, d, 0.75) * cav;
  #if QL > 0
  c += vL * ks * pow(max(dot(N, normalize(L + V)), 0.0), sh) * (0.35 + 0.65 * d);
  #endif
  for (int i = 0; i < NF; i++) { if (flC[i].x <= 0.0) continue; vec3 r = vP - flP[i]; float ds = length(r); r /= ds; float ca = dot(r, flD[i]), k = smoothstep(flC[i].z, flC[i].w, ca) * 0.8 + smoothstep(0.9, 1.0, ca) * 0.35; k *= flC[i].x / (1.0 + ds * ds * 0.055) * (1.0 - smoothstep(flC[i].y, flC[i].y + 1.6, ds)); float n = max(dot(N, -r), 0.0); c += vec3(1.0, 0.95, 0.84) * k * (al * n * cav + ks * pow(max(dot(N, normalize(V - r)), 0.0), sh) * 0.8); }
  for (int i = 0; i < NP; i++) { if (ptC[i].w <= 0.0) continue; vec3 r = ptP[i] - vP; float ds = length(r); r /= ds; float k = 1.0 - ds / ptC[i].w; if (k <= 0.0) continue; k *= k; c += ptC[i].rgb * k * al * (0.25 + 0.75 * max(dot(N, r), 0.0)); }
  c = mix(fogC, c, exp(-vZ * vZ * 0.0011)) + al * glow0;
  c = c * (1.0 + c * 0.16) / (1.0 + c); c = pow(c, vec3(0.4545)); gl_FragColor = vec4(c, 1.0); }`,Kh=class i{constructor(t,e,n){this.z=t,this.g=new Yt,this.g.matrixAutoUpdate=!1,e.add(this.g),this.ql=n,this.U={flP:{value:[0,1,2].map(()=>new O)},flD:{value:[0,1,2].map(()=>new O(0,1,0))},flC:{value:[0,1,2].map(()=>new Pe)},ptP:{value:[0,1,2].map(()=>new O)},ptC:{value:[0,1,2].map(()=>new Pe)},fogC:{value:new Kt(.006,.008,.011)}}}static tex(t,e){return i.T&&i.T.N===t?i.T:i.T=Object.assign(ib(t,e),{N:t})}light(t,e,n){let s=.012,r=.014,a=.018,o=0,c=0,l=0;for(let f of this.z.lamps){let d=f.x-t[0],p=f.y-t[1],u=f.z-.25-t[2],m=d*d+p*p+u*u;if(m>90)continue;let g=Math.sqrt(m)||.01,x=(d*e[0]+p*e[1]+u*e[2])/g,_=f.p/(1.1+m*.55)*(1-Zn(55,90,m));if(_<.01)continue;let w=[t[0]+e[0]*.04,t[1]+e[1]*.04,t[2]+e[2]*.04],b=[d/g,p/g,u/g],T=this.z.ray(w,b,g).t>=g-.3?1:0;if(n&&g>1){let y=this.z.ray(w,[b[0]-b[1]*.12,b[1]+b[0]*.12,b[2]],g).t>=g-.4?1:0,R=this.z.ray(w,[b[0]+b[1]*.12,b[1]-b[0]*.12,b[2]],g).t>=g-.4?1:0;T=(T+y+R)/3}if(!T)continue;let M=_*T*(Math.max(0,x)*.82+.2);s+=f.c[0]*M,r+=f.c[1]*M,a+=f.c[2]*M;let v=_*T*Math.max(.05,x);o+=b[0]*v,c+=b[1]*v,l+=b[2]*v}let h=Math.hypot(o,c,l);return{c:[s,r,a],d:h>1e-4?[o/h,c/h,l/h]:e}}async build(t=()=>{}){let e=this.z,n=this.ql,s=n>=2?512:256,r=i.tex(s,n>=2?8:n?4:1),a=5,o={},c=0;await t(.1);let l=(P,U,F)=>P+"|"+Math.floor(U/3/a)+"|"+Math.floor(F/3/a),h=P=>o[P]=o[P]||{p:[],n:[],u:[],l:[],d:[],i:[]},f=(P,U)=>{let F=9;for(let z of e.near(P,U))z.k!=="lint"&&(F=Math.min(F,Math.hypot(Math.max(z.x0-P,0,P-z.x1),Math.max(z.y0-U,0,U-z.y1))));return 1-.5*Math.exp(-F/.22)},d=(P,U,F,z,B,q,Z,it)=>{let yt=Math.hypot(...F),W=Math.hypot(...z),rt=Math.max(1,Math.round(yt/Z)),Ct=Math.max(1,Math.round(W/Z)),gt=h(l(P,U[0]+F[0]/2+z[0]/2,U[1]+F[1]/2+z[1]/2)),ut=gt.p.length/3;for(let jt=0;jt<=Ct;jt++)for(let ue=0;ue<=rt;ue++){let K=ue/rt,mt=jt/Ct,dt=[0,1,2].map(Qt=>U[Qt]+F[Qt]*K+z[Qt]*mt);gt.p.push(...dt),gt.n.push(...B),gt.u.push(...q(dt,K,mt));let Dt=this.light([dt[0]+B[0]*.03,dt[1]+B[1]*.03,Gr(dt[2]+B[2]*.03,.05,3-.05)],B,n>=2),bt=it?f(dt[0],dt[1]):1;gt.l.push(...Dt.c.map(Qt=>Math.sqrt(Gr(Qt*bt/2.6,0,1)))),gt.d.push(...Dt.d),c++}let At=rt+1,Oe=[F[1]*z[2]-F[2]*z[1],F[2]*z[0]-F[0]*z[2],F[0]*z[1]-F[1]*z[0]],Ht=Oe[0]*B[0]+Oe[1]*B[1]+Oe[2]*B[2]>0;for(let jt=0;jt<Ct;jt++)for(let ue=0;ue<rt;ue++){let K=ut+jt*At+ue;Ht?gt.i.push(K,K+1,K+At,K+1,K+At+1,K+At):gt.i.push(K,K+At,K+1,K+1,K+At,K+At+1)}},p=n?.5:.75,u=P=>[P[0]/2,P[1]/2],m=P=>[P[0]/4+Math.round(P[1]/3)*.3125,P[2]/3],g=P=>[P[1]/4+Math.round(P[0]/3)*.4375,P[2]/3];for(let P=0;P<e.D;P++){for(let U=0;U<e.W;U++)d("floor",[U*3,P*3,0],[3,0,0],[0,3,0],[0,0,1],u,p,1),d("ceil",[U*3,P*3,3],[3,0,0],[0,3,0],[0,0,-1],u,p*1.5,1);P%2&&await t(.15+.35*P/e.D)}let x=(P,U,F)=>e.near(P,U).some(z=>P>z.x0+.001&&P<z.x1-.001&&U>z.y0+.001&&U<z.y1-.001&&F>z.z0&&F<z.z1),_=e.W*3,w=e.D*3,b=(P,U,F,z)=>{let B=U.x1-U.x0,q=U.y1-U.y0,Z=U.z1-U.z0,it=(U.z0+U.z1)/2,yt=[[[U.x0,U.y0,U.z0],[B,0,0],[0,0,Z],[0,-1,0]],[[U.x0,U.y1,U.z0],[B,0,0],[0,0,Z],[0,1,0]],[[U.x0,U.y0,U.z0],[0,q,0],[0,0,Z],[-1,0,0]],[[U.x1,U.y0,U.z0],[0,q,0],[0,0,Z],[1,0,0]]];U.z1<3-.01&&yt.push([[U.x0,U.y0,U.z1],[B,0,0],[0,q,0],[0,0,1]]),U.z0>.5&&U.k==="lint"&&yt.push([[U.x0,U.y0,U.z0],[B,0,0],[0,q,0],[0,0,-1]]);for(let[W,rt,Ct,gt]of yt){let ut=W[0]+rt[0]/2+Ct[0]/2+gt[0]*.02,At=W[1]+rt[1]/2+Ct[1]/2+gt[1]*.02;ut<0||At<0||ut>_||At>w||P==="wall"&&Math.hypot(...rt)<.3&&x(ut,At,it)||d(P,W,rt,Ct,gt,z||(Math.abs(gt[2])>.5?u:Math.abs(gt[0])>.5?g:m),F)}},T=0;for(let P of e.S)P.k==="wall"||P.k==="lint"||P.k==="pillar"?b("wall",P,p):P.k==="crate"&&b("crate",P,.55,(U,F,z)=>[F,z]),++T%24===0&&await t(.5+.35*T/e.S.length);let M=(P,U,F,z,B,q,Z)=>{let it=h(l(P,U,F)),yt=[[z,B],[z*1.04,B+.05],[z,B+.1],[z,B+.3],[z*1.05,B+.33],[z,B+.36],[z,q-.32],[z*1.05,q-.29],[z,q-.26],[z,q-.05],[z*1.04,q]],W=it.p.length/3;for(let[gt,ut]of yt)for(let At=0;At<=Z;At++){let Oe=At/Z*6.2832,Ht=[Math.cos(Oe),Math.sin(Oe),0],jt=[U+Ht[0]*gt,F+Ht[1]*gt,ut],ue=this.light(jt,Ht);it.p.push(...jt),it.n.push(...Ht),it.u.push(At/Z*2,ut),it.l.push(...ue.c.map(K=>Math.sqrt(Gr(K/2.6,0,1)))),it.d.push(...ue.d)}for(let gt=0;gt+1<yt.length;gt++)for(let ut=0;ut<Z;ut++){let At=W+gt*(Z+1)+ut;it.i.push(At,At+1,At+Z+1,At+1,At+Z+2,At+Z+1)}let rt=it.p.length/3,Ct=this.light([U,F,q+.03],[0,0,1]);for(let gt=0;gt<=Z;gt++){let ut=gt/Z*6.2832;it.p.push(gt?U+Math.cos(ut)*z:U,gt?F+Math.sin(ut)*z:F,q-(gt?0:.03)),it.n.push(0,0,1),it.u.push(Math.cos(ut),Math.sin(ut)),it.l.push(...Ct.c.map(At=>Math.sqrt(Gr(At/2.6,0,1)))),it.d.push(...Ct.d),gt>1&&it.i.push(rt,rt+gt-1,rt+gt)}it.i.push(rt,rt+Z,rt+1)};for(let P of e.S)P.k==="barrel"&&M("metal",(P.x0+P.x1)/2,(P.y0+P.y1)/2,.3,0,.92,n?20:12);let v=(P,U,F,z,B,q)=>{let Z=z-P,it=B-U,yt=q-F,W=rt=>[(rt[0]+rt[1])/1.3,rt[2]/1.3];d("metal",[P,U,F],[Z,0,0],[0,0,yt],[0,-1,0],W,1.2),d("metal",[P,B,F],[Z,0,0],[0,0,yt],[0,1,0],W,1.2),d("metal",[P,U,F],[0,it,0],[0,0,yt],[-1,0,0],W,1.2),d("metal",[z,U,F],[0,it,0],[0,0,yt],[1,0,0],W,1.2),d("metal",[P,U,F],[Z,0,0],[0,it,0],[0,0,-1],W,1.2),d("metal",[P,U,q],[Z,0,0],[0,it,0],[0,0,1],W,1.2)},y=.1+.035;for(let P of e.S)if(P.k==="lint"){let U=P.x1-P.x0<.5,F=U?(P.y0+P.y1)/2:(P.x0+P.x1)/2,z=U?(P.x0+P.x1)/2:(P.y0+P.y1)/2,B=(q,Z,it,yt)=>U?v(z-y,q,it,z+y,Z,yt):v(q,z-y,it,Z,z+y,yt);B(F-.75-.09,F-.75+.02,0,2.25+.09),B(F+.75-.02,F+.75+.09,0,2.25+.09),B(F-.75,F+.75,2.25-.03,2.25+.09)}if(n){let P=(U,F,z,B,q)=>{let[Z,it]=e.mid(U),yt=F?Z-3/2:Z+z,W=F?it+z:it-3/2;v(F?yt:yt-B,F?W-B:W,q-B,F?yt+3:yt+B,F?W+B:W+3,q+B)};for(let U=0;U<e.W*e.D;U++){if(e.room[U]>=0)continue;let F=e.next(U),z=F.includes(U-1)||F.includes(U+1),B=F.includes(U-e.W)||F.includes(U+e.W);z&&!B?(P(U,1,1.22,.05,2.72),P(U,1,1.05,.035,2.78),P(U,1,-1.2,.07,2.68)):B&&!z&&(P(U,0,1.22,.05,2.72),P(U,0,1.05,.035,2.78),P(U,0,-1.2,.07,2.68))}}await t(.9);let R=this.M={},C={floor:[1,[.92,.94,.95],0],wall:[1,[.95,.94,.9],1],ceil:[1,[.8,.82,.84],0],crate:[1,[1,1,1],0],metal:[.8,[1,1,1],0]};for(let P in C)R[P]=new $n({vertexShader:sb,fragmentShader:rb,defines:{QL:n,NF:3,NP:3},uniforms:{...this.U,map:{value:r[P].map},dat:{value:r[P].dat},gloss:{value:C[P][0]},tint:{value:new O(...C[P][1])},band:{value:C[P][2]},glow0:{value:0}}});this.tris=0;for(let P in o){let U=o[P],F=new be;F.setAttribute("position",new se(U.p,3)),F.setAttribute("normal",new Ma(U.n.map(B=>Math.round(B*127)),3,!0)),F.setAttribute("uv",new se(U.u,2)),F.setAttribute("lit",new So(U.l.map(B=>Math.round(B*255)),3,!0)),F.setAttribute("ldir",new Ma(U.d.map(B=>Math.round(B*127)),3,!0)),F.setIndex(U.p.length/3>65535?new Ks(U.i,1):new Js(U.i,1)),F.computeBoundingSphere();let z=new oe(F,R[P.split("|")[0]]);z.matrixAutoUpdate=!1,this.tris+=U.i.length/3,this.g.add(z)}let L=e.lamps,N=new Ir(new os(1.1,.24,.07),new ss({toneMapped:!1}),L.length),D=new ee,G=new Kt;if(L.forEach((P,U)=>{D.makeRotationZ(P.n<0&&e.next(e.cell(P.x,P.y)).includes(e.cell(P.x,P.y)+e.W)?Math.PI/2:0),D.setPosition(P.x,P.y,3-.035),N.setMatrixAt(U,D),N.setColorAt(U,G.setRGB(...P.c.map(F=>F*.55+.45)))}),N.computeBoundingSphere(),this.g.add(N),n){let P=document.createElement("canvas");P.width=P.height=64;let U=P.getContext("2d"),F=U.createRadialGradient(32,32,0,32,32,32);F.addColorStop(0,"rgba(255,255,255,.9)"),F.addColorStop(.2,"rgba(255,255,255,.35)"),F.addColorStop(.5,"rgba(255,255,255,.09)"),F.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=F,U.fillRect(0,0,64,64);let z=new as(P),B=new Float32Array(L.length*3),q=new Float32Array(L.length*3);L.forEach((it,yt)=>{B.set([it.x,it.y,3-.14],yt*3),q.set(it.c.map(W=>W*.42),yt*3)});let Z=new be;Z.setAttribute("position",new me(B,3)),Z.setAttribute("color",new me(q,3)),this.g.add(new Eo(Z,new wa({size:2.6,map:z,vertexColors:!0,transparent:!0,blending:Os,depthWrite:!1,toneMapped:!1})))}return this.verts=c,await t(1),this}dispose(){this.g.removeFromParent(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}}});function ab(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=(m,g)=>{let x=new m(i,n,g);return n+=Math.ceil(x.byteLength/4)*4,x},r=s(Uint16Array,e.nv*3),a=s(Int8Array,e.nv*3),o=s(Uint8Array,e.nv*4),c=s(Uint8Array,e.nv*4),l=s(Uint8Array,e.nv*4),h=s(Uint16Array,e.ni),f=new Float32Array(e.nv*3),d=new Float32Array(e.nv*3),p=new Float32Array(e.nv*2);for(let m=0;m<e.nv;m++){for(let g=0;g<3;g++)f[m*3+g]=r[m*3+g]/65535*e.sz+e.lo[g],d[m*3+g]=(o[m*4+g]/255)**3.5;p[m*2]=o[m*4+3]/255}let u=new be;return u.setAttribute("position",new me(f,3)),u.setAttribute("normal",new me(a,3,!0)),u.setAttribute("color",new me(d,3)),u.setAttribute("uv",new me(p,2)),u.setAttribute("skinIndex",new me(c,4)),u.setAttribute("skinWeight",new me(l,4,!0)),u.setIndex(new me(h,1)),u.addGroup(0,e.main,0),u.addGroup(e.main,e.ni-e.main,1),u.boundingSphere=new jn(new O(0,0,1),3),u}var Km,jm,Qm,jh,Af,tg=sn(()=>{Un();Km=()=>window.FOES,jm={};Qm=i=>jm[i]=jm[i]||fetch("foe-"+i+".bin").then(t=>t.arrayBuffer()).then(ab),jh=class{constructor(t,e){this.k=t;let n=Km().KIND[t],s=n.off.map((h,f)=>{let d=new ba;return d.position.set(...h),d});Km().P.forEach((h,f)=>{h>=0&&s[h].add(s[f])});let r=this.mat=new dn({vertexColors:!0,metalness:0,roughness:1}),a=this.tone={value:new Kt(1,1,1)},o=this.hurt={value:0};r.onBeforeCompile=h=>{h.uniforms.tone=a,h.uniforms.hurt=o,h.vertexShader=`varying vec3 vRest; varying float vRough;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRough = uv.x;`),h.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;
float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0);")};let c=new ss({vertexColors:!0,toneMapped:!1}),l=this.o=new wo(e,[r,c]);l.frustumCulled=!1,l.add(s[0]),l.updateMatrixWorld(!0),l.bind(new To(s)),this.b=s,this.root=new Yt,this.root.add(l),this.root.visible=!1}arm(t,e){this.gun!==t&&(this.gun&&this.root.remove(this.gun),this.gun=t,this.grip=e,t&&(t.scale.setScalar(.0105),t.rotation.set(Math.PI/2,0,0),this.root.add(t)))}set(t,e,n,s,r){if(t.q.forEach((a,o)=>this.b[o].quaternion.set(...a)),this.b[0].position.set(...t.root),this.root.position.set(e,n,s),this.root.rotation.set(0,0,r),this.gun){let a=t.pos[11],o=.0105,[c,l,h]=this.grip;this.gun.position.set(a[0]-c*o,a[1]+.03+h*o,a[2]-l*o),this.gun.rotation.x=Math.PI/2+(this.tilt||0)}}},Af={pistol:[0,-6,6],rifle:[0,-7.5,5.8],sniper:[0,-8,6],heavy:[0,-9,7],flint:[0,-6,9],revolver:[0,-6,7],bow:[0,-7,6],rocket:[0,-9,4],ppsh:[0,-6,7],pkm:[0,-7.5,5],ak:[0,-7.5,5.8]}});function eg(i,t){let e=i.attributes.position,n=i.attributes.skinIndex,s=i.attributes.skinWeight,r=i.attributes.uv,a=e.count,o=new Map,c=new Uint32Array(a),l=[];for(let m=0;m<a;m++){let g=e.getZ(m),x=g>1.5?t*.6:t,_=0,w=-1;for(let M=0;M<4;M++)s.getComponent(m,M)>w&&(w=s.getComponent(m,M),_=n.getComponent(m,M));let b=Math.round(e.getX(m)/x)+"|"+Math.round(e.getY(m)/x)+"|"+Math.round(g/x)+"|"+_+"|"+Math.round(r.getX(m)*8),T=o.get(b);T===void 0&&(T=l.length,o.set(b,T),l.push(m)),c[m]=T}let h=new be;for(let m in i.attributes){let g=i.attributes[m],x=new g.array.constructor(l.length*g.itemSize);l.forEach((_,w)=>{for(let b=0;b<g.itemSize;b++)x[w*g.itemSize+b]=g.array[_*g.itemSize+b]}),h.setAttribute(m,new me(x,g.itemSize,g.normalized))}let f=i.index.array,d=[],p=i.groups[0].count,u=0;for(let m=0;m<f.length;m+=3){m===p&&(u=d.length);let g=c[f[m]],x=c[f[m+1]],_=c[f[m+2]];g!==x&&x!==_&&g!==_&&d.push(g,x,_)}return p>=f.length&&(u=d.length),h.setIndex(d),h.addGroup(0,u,0),h.addGroup(u,d.length-u,1),h.boundingSphere=i.boundingSphere,h}function ng(i,t){let e=i.attributes.position,n=i.attributes.uv,s=i.attributes.color,r=new Float32Array(s.array),a=zr(77),o=Array.from({length:90},()=>[a.r(-.45,.45),a.r(-.25,.3),a.r(0,1.85),a.r(.05,.13),a.i(3)]),[c,l,h,f]=ob[t],d=i.clone();for(let p=0;p<e.count;p++){if(n.getX(p)<.6)continue;let m=e.getX(p),g=e.getY(p),x=e.getZ(p),_=(s.getX(p)+s.getY(p)+s.getZ(p))/3,w=Qh(.55+_*6.5,.6,1.5),b=1,T=0;for(let v of o){let y=1-Cf(m-v[0],(g-v[1])*.8,x-v[2])/(v[3]*(1+.35*Math.sin(m*40+x*31)));y>T&&(T=y,b=v[4])}let M=[c,l,h][b];Math.abs(m)>.27&&Math.abs(m)<.34&&x>1.2&&(M=f),r[p*3]=M[0]*w,r[p*3+1]=M[1]*w,r[p*3+2]=M[2]*w}return d.setAttribute("color",new me(r,3)),d.boundingSphere=i.boundingSphere,d.groups=i.groups,d}async function ig(i,t){let e={};for(let a of["soldier","zombie","monster"])e[a]=await Qm(a);await t(.4);let n=i>=2?null:.014,s=i>=2?.022:.03,r=a=>({near:n?eg(a,n):a,far:eg(a,s)});return ka.t0=r(ng(e.soldier,0)),await t(.6),ka.t1=r(ng(e.soldier,1)),await t(.75),ka.zombie=r(e.zombie),ka.monster=r(e.monster),await t(1),Object.fromEntries(Object.entries(ka).map(([a,o])=>[a,[o.near.index.count/3,o.far.index.count/3]]))}var Qh,Cf,eu,ob,ka,Ef,tu,sg=sn(()=>{Un();tg();cl();Qh=(i,t,e)=>Math.max(t,Math.min(e,i)),Cf=Math.hypot,eu=i=>Math.atan2(Math.sin(i),Math.cos(i));ob=[[[.012,.012,.014],[.042,.044,.05],[.1,.103,.112],[.75,.03,.02]],[[.034,.06,.02],[.105,.165,.052],[.2,.232,.098],[.35,1,.12]]];ka={};Ef=()=>window.FOES,tu=class{constructor(t,e,n){this.k=t,this.kind=t[0]==="t"?"soldier":t==="brute"?"zombie":t,this.G=ka[t==="brute"?"zombie":t],this.f=new jh(this.kind,this.G.far),this.lod=1,this.guns=n,e.add(this.f.root),this.ph=Math.random(),this.t=Math.random()*9,this.mv=[0,0],this.dn=0,this.air=0,this.gun="",this.side=Math.random()<.5?1:-1,this.kick=0,t==="brute"&&this.f.root.scale.setScalar(1.24)}near(t){let e=t?0:1;e!==this.lod&&(this.lod=e,this.f.o.geometry=t?this.G.near:this.G.far)}tone(t,e){this.f.tone.value.setRGB(t[0],t[1],t[2]),this.f.hurt.value=e}man(t,e){let n=this.f,s=Math.cos(t.yaw),r=Math.sin(t.yaw),a=t.vx*s-t.vy*r,o=t.vx*r+t.vy*s,c=1-Math.exp(-e*12);this.t+=e,this.mv[0]+=(a-this.mv[0])*c,this.mv[1]+=(o-this.mv[1])*c;let l=Cf(...this.mv);this.ph+=l*.6/(2*Math.min(.4,.16+l*.055))*e,this.dn+=((t.fl&1?1:0)-this.dn)*c,this.air+=((t.fl&2?1:0)-this.air)*c,this.kick=Math.max(0,this.kick-e*8);let h=t.fl&8;this.rl=h?(this.rl||0)+e/.55:0,this.gun!==t.gun&&t.gun!=="knife"&&(this.gun=t.gun,n.arm(this.guns(t.gun),Af[t.gun]||Af.rifle));let f=t.dead>=0,d=f?Ef().pose("soldier","die",0,{u:Qh(t.dead/1.05,0,1),side:this.side}):Ef().pose("soldier","aim",this.t,{down:h?1.35:this.dn,short:t.gun==="pistol",kick:this.kick,mv:this.mv,ph:this.ph,air:h?.8:this.air,pit:h?0:t.pitch});if(n.tilt=f||h?0:t.pitch,n.set(d,t.x,t.y,t.z,-t.yaw),n.root.rotation.order="ZXY",h){let p=Math.min(1,this.rl)*Math.PI*2,u=Cf(this.mv[0],this.mv[1])||1,m=this.mv[1]/u,g=this.mv[0]/u;n.root.rotation.set(-p*m,p*g,-t.yaw);let x=.5,_=new O(0,0,x).applyEuler(n.root.rotation);n.root.position.set(t.x-_.x,t.y-_.y,t.z+x-_.z)}n.gun&&(n.gun.visible=!f&&t.gun!=="knife"),this.P=d}beast(t,e){let n=this.f,s=this.k==="monster"?1:t.v?t.v/.62*.55:1;this.t+=e*(t.s==="walk"?Qh(s,.7,2.6):1);let r=t.s==="walk"?this.k==="monster"?"run":"walk":t.s==="rise"&&this.k==="monster"?"peek":t.s,a=Qh(t.u/(t.dur||1),0,1),o=Ef().pose(this.kind,r,this.t,{u:a,side:this.side});n.set(o,t.x,t.y,t.s==="die"&&t.u>1.8?-(t.u-1.8)*.5:0,-t.yaw),this.P=o}show(t){this.f.root.visible=t}drop(){this.f.root.removeFromParent(),this.f.mat.dispose()}}});function lb(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");((s,r,a,o,c,l)=>{for(let h=0;h<a;h++){let f=Math.random()*6.28,d=Math.random()**.6*o,p=s+64+Math.cos(f)*d,u=r+64+Math.sin(f)*d,m=le(c*.5,c),g=t.createRadialGradient(p,u,0,p,u,m);g.addColorStop(0,`rgba(255,255,255,${l})`),g.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=g,t.fillRect(s,r,128,128)}})(0,0,40,34,30,.16);{let s=t.createRadialGradient(192,64,0,192,64,60);s.addColorStop(0,"#fff"),s.addColorStop(.18,"rgba(255,255,255,.85)"),s.addColorStop(.45,"rgba(255,255,255,.22)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(128,0,128,128)}t.fillStyle="#fff",t.save(),t.translate(64,192),t.beginPath();for(let s=0;s<=80;s++){let r=s/80*6.283,a=34+10*Math.sin(r*3)+14*Math.abs(Math.sin(r*5.5+1))**6;t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill();for(let s=0;s<16;s++){let r=Math.random()*6.28,a=le(40,58);t.beginPath(),t.arc(Math.cos(r)*a,Math.sin(r)*a,le(1,4),0,7),t.fill()}t.restore();{let s=t.createRadialGradient(192,192,0,192,192,44);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,.95)"),s.addColorStop(.42,"rgba(255,255,255,.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(128,128,128,128)}return new as(i)}var le,rg,nu,ag=sn(()=>{Un();le=(i,t)=>i+Math.random()*(t-i);rg=(i,t)=>{let e=new Xo;e.setAttribute("position",new me(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of Object.entries(t)){let r=new js(new Float32Array(i*s),s);r.setUsage(rl),e.setAttribute(n,r)}return e.instanceCount=0,e},nu=class i{constructor(t,e,n){this.z=e,this.n=[90,170,320,480][n],this.k=[.4,.65,1,1.3][n];let s=i.tx=i.tx||lb();this.P=[];for(let a=0;a<this.n;a++)this.P.push({on:!1,p:[0,0,0],v:[0,0,0],c:[1,1,1]});this.at=0,this.g=rg(this.n,{a:4,b:4,c:4}),this.m=new oe(this.g,new $n({uniforms:{t:{value:s}},vertexShader:"attribute vec4 a; attribute vec4 b; attribute vec4 c; varying vec2 u; varying vec4 k; varying float ad; void main(){ float s = sin(b.x), q = cos(b.x); vec2 p = mat2(q, s, -s, q) * position.xy * a.w * vec2(1.0, b.w); u = (position.xy + 0.5) * 0.5 + vec2(b.y, 0.5); k = c; ad = b.z; vec4 e = viewMatrix * vec4(a.xyz, 1.0); float r = max(a.w, 0.0) * 0.5; if (ad > 0.0 || r > 0.2) k.a *= smoothstep(r * 0.25, r * 0.9 + 0.15, -e.z); e.xy += p; gl_Position = projectionMatrix * e; vec4 h = projectionMatrix * vec4(e.xy, min(-0.06, e.z + min(r, 0.7)), 1.0); gl_Position.z = h.z / h.w * gl_Position.w; }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec4 k; varying float ad; void main(){ float f = texture2D(t, u).a * k.a; if (f < 0.004) discard; gl_FragColor = vec4(k.rgb * f, f * ad); }",transparent:!0,depthWrite:!1,blending:Kc,blendSrc:jc,blendDst:Yo})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m),this.dn=[40,70,140,220][n],this.di=0,this.d=rg(this.dn,{o:3,x:3,y:3,c:4,w:2}),this.dm=new oe(this.d,new $n({uniforms:{t:{value:s}},vertexShader:"attribute vec3 o; attribute vec3 x; attribute vec3 y; attribute vec4 c; attribute vec2 w; varying vec2 u; varying vec4 k; void main(){ u = (position.xy + 0.5) * 0.5 + w; k = c; gl_Position = projectionMatrix * viewMatrix * vec4(o + x * position.x + y * position.y, 1.0); }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec4 k; void main(){ float f = texture2D(t, u).a * k.a; if (f < 0.01) discard; gl_FragColor = vec4(k.rgb, f); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.dm.frustumCulled=!1,this.dm.renderOrder=1,t.add(this.dm),this.ln=24;let r=new be;this.lp=new Float32Array(this.ln*6),this.lc=new Float32Array(this.ln*6),r.setAttribute("position",new me(this.lp,3).setUsage(rl)),r.setAttribute("color",new me(this.lc,3).setUsage(rl)),this.lm=new Ao(r,new Sa({vertexColors:!0,blending:Os,transparent:!0,depthWrite:!1,toneMapped:!1})),this.lm.frustumCulled=!1,t.add(this.lm),this.L=Array.from({length:this.ln},()=>({t:1})),this.li=0,this.pts=[]}put(t,e,n,s,r,a,o,c,l=0,h=0,f=1){let d=this.P[this.at];this.at=(this.at+1)%this.n,d.on=!0,d.t=0,d.l=n;for(let p=0;p<3;p++)d.p[p]=t[p],d.v[p]=e[p],d.c[p]=a[p];d.s0=s,d.s1=r,d.a=o,d.add=c,d.g=l,d.tile=h,d.r=Math.random()*6.28,d.w=le(-1,1),d.st=f}decal(t,e,n,s,r,a){let o=this.d.attributes,c=this.di;this.di=(this.di+1)%this.dn;let l=Math.random()*6.28,h=Math.abs(e[2])>.5?[1,0,0]:[-e[1],e[0],0],f=Math.abs(e[2])>.5?[0,1,0]:[0,0,1],d=Math.cos(l)*n,p=Math.sin(l)*n;o.o.setXYZ(c,t[0]+e[0]*.006,t[1]+e[1]*.006,t[2]+e[2]*.006),o.x.setXYZ(c,h[0]*d+f[0]*p,h[1]*d+f[1]*p,h[2]*d+f[2]*p),o.y.setXYZ(c,f[0]*d-h[0]*p,f[1]*d-h[1]*p,f[2]*d-h[2]*p),o.c.setXYZW(c,...s,r),o.w.setXY(c,a[0],a[1]);for(let u of["o","x","y","c","w"])o[u].needsUpdate=!0;this.d.instanceCount=Math.min(this.dn,Math.max(this.d.instanceCount,c+1))}spark(t,e,n=6){for(let s=0;s<n*this.k;s++)this.put(t,[e[0]*le(.5,3)+le(-1.6,1.6),e[1]*le(.5,3)+le(-1.6,1.6),e[2]*le(.5,3)+le(-.5,2.6)],le(.12,.35),.03,.01,[3,1.9,.8],1,0,-9,.5)}chip(t,e,n){this.decal(t,e,n==="crate"?.07:.11,[.02,.018,.015],.95,[.5,0]),this.spark(t,e,n==="barrel"?9:4);let s=n==="crate"?[.2,.13,.07]:[.32,.3,.27];for(let r=0;r<3*this.k;r++)this.put(t,[e[0]*le(.3,1.3)+le(-.3,.3),e[1]*le(.3,1.3)+le(-.3,.3),e[2]+le(0,.7)],le(.4,.9),.08,le(.35,.6),s,.4,1,-.6)}blood(t,e,n=8,s){let r=s?[.09,.2,.02]:[.2,.006,.006];for(let o=0;o<n*this.k;o++)this.put(t,[e[0]*le(.3,2.6)+le(-.8,.8),e[1]*le(.3,2.6)+le(-.8,.8),le(-.2,1.8)],le(.3,.7),.05,.03,r,1,1,-8,.5,1.5);for(let o=0;o<2;o++)this.put(t,[e[0]*.5,e[1]*.5,.2],.35,.15,.45,r,.5,1);let a=this.z.ray(t,e,2.2);a.n&&this.decal(t.map((o,c)=>o+e[c]*a.t),a.n,le(.25,.55),[r[0]*.55,r[1]*.55,r[2]*.55],.85,[0,0]),this.pool(t,le(.2,.4),s)}pool(t,e,n){this.decal([t[0]+le(-.2,.2),t[1]+le(-.2,.2),0],[0,0,1],e,n?[.04,.09,.01]:[.09,.003,.003],.88,[0,0])}tracer(t,e){let n=this.L[this.li];this.li=(this.li+1)%this.ln,n.t=0,n.a=t,n.b=e}flash(t,e,n,s){this.pts.push({p:t,c:e,r:n,l:s,t:0}),this.pts.length>6&&this.pts.shift()}smoke(t,e=1){this.put(t,[le(-.2,.2),le(-.2,.2),le(.2,.6)],le(.8,1.5),.15*e,.6*e,[.3,.29,.28],.3,1)}boom(t,e){let n=e?1.5:1;this.flash(t,[16*n,9*n,3.6*n],9*n,.5);for(let r=0;r<14*this.k;r++){let a=le(0,6.28),o=le(.5,2.6)*n;this.put([t[0],t[1],t[2]+.2],[Math.cos(a)*o,Math.sin(a)*o,le(.2,1.7)],le(1.4,3),.5*n,le(1.6,2.8)*n,[.055,.05,.047],.55,1,.2)}for(let r=0;r<16*this.k;r++){let a=le(0,6.28),o=le(-.2,1),c=Math.sqrt(Math.max(0,1-o*o)),l=le(1.5,5.5)*n;this.put(t,[Math.cos(a)*c*l,Math.sin(a)*c*l,o*l],le(.25,.55),.35*n,le(1,1.8)*n,[2.6,1.05,.25],.85,.1,1,0,1)}for(let r=0;r<26*this.k;r++)this.put(t,[le(-9,9),le(-9,9),le(0,9)],le(.3,.9),.05,.015,[4,2,.6],1,0,-9,.5);let s=this.z.ray(t,[0,0,-1],1.5);s.n&&this.decal([t[0],t[1],t[2]-s.t],[0,0,1],2*n,[.008,.007,.006],.85,[0,.5])}step(t,e){let n=this.g.attributes,s=0,r=n.a.array,a=n.b.array,o=n.c.array;for(let l of this.P){if(!l.on)continue;l.t+=t;let h=l.t/l.l;if(h>=1){l.on=!1;continue}l.v[2]+=l.g*t;let f=l.g<-3?1:Math.exp(-t*2.6);for(let m=0;m<3;m++)l.v[m]*=f,l.p[m]+=l.v[m]*t;l.p[2]<.02&&(l.p[2]=.02,l.g<-3&&(l.v[2]*=-.3,l.v[0]*=.5,l.v[1]*=.5));let d=l.s0+(l.s1-l.s0)*Math.sqrt(h),p=l.a*Math.min(1,h*12)*(1-h)**(l.add?1.2:.7),u=s*4;r[u]=l.p[0],r[u+1]=l.p[1],r[u+2]=l.p[2],r[u+3]=d,a[u]=l.r+l.w*l.t,a[u+1]=l.tile,a[u+2]=l.add,a[u+3]=l.st,o[u]=l.c[0],o[u+1]=l.c[1],o[u+2]=l.c[2],o[u+3]=p,s++}if(this.g.instanceCount=s,this.m.visible=s>0,s)for(let l of["a","b","c"])n[l].clearUpdateRanges(),n[l].addUpdateRange(0,s*4),n[l].needsUpdate=!0;let c=!1;this.L.forEach((l,h)=>{let f=h*6;if(l.t>=.07){this.lc.fill(0,f,f+6);return}c=!0,l.t+=t;let d=1-l.t/.09,p=Math.min(.8,l.t/.07);for(let u=0;u<3;u++)this.lp[f+u]=l.a[u]+(l.b[u]-l.a[u])*p*.5,this.lp[f+3+u]=l.b[u];this.lc.set([.4*d,.28*d,.12*d,1.1*d,.8*d,.35*d],f)}),(c||this.lon)&&(this.lm.geometry.attributes.position.needsUpdate=this.lm.geometry.attributes.color.needsUpdate=!0),this.lon=c,this.lm.visible=c;for(let l of this.pts)l.t+=t;this.pts=this.pts.filter(l=>l.t<l.l);for(let l=0;l<3;l++){let h=this.pts[this.pts.length-1-l];if(!h){e.ptC.value[l].set(0,0,0,0);continue}let f=(1-h.t/h.l)**2;e.ptP.value[l].set(...h.p),e.ptC.value[l].set(h.c[0]*f,h.c[1]*f,h.c[2]*f,h.r)}}clear(){this.P.forEach(t=>{t.on=!1}),this.d.instanceCount=0,this.di=0,this.pts=[]}}});function za(i){return new zo({color:0,emissive:16777215,emissiveIntensity:i})}var iu,og=sn(()=>{Un();iu=class extends Is{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new os;t.deleteAttribute("uv");let e=new dn({side:Dn}),n=new dn,s=new Dr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ir(t,n,6),o=new Sn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new oe(t,za(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new oe(t,za(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new oe(t,za(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new oe(t,za(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new oe(t,za(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new oe(t,za(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function cg(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new be;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let u=0;u<p.count;++u)f.push(p.getX(u)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=lg(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let m=0;m<a[h].length;++m)p.push(a[h][m][d]);let u=lg(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(u)}}}return c}function lg(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Gn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new me(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,p=h.count;d<p;d++)for(let u=0;u<e;u++){let m=h.getComponent(d,u);o.setComponent(d+f,u,m)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function hg(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let T=0;T<r;T++)a[3*T+0]=s.getX(T),a[3*T+1]=s.getY(T),a[3*T+2]=s.getZ(T)}let o=Math.cos(t),c=(1+1e-10)/e,l=r/3,h=new Float64Array(l*3);for(let T=0;T<l;T++){let M=9*T,v=a[M+0],y=a[M+1],R=a[M+2],C=a[M+3],L=a[M+4],N=a[M+5],D=a[M+6],G=a[M+7],P=a[M+8],U=D-C,F=G-L,z=P-N,B=v-C,q=y-L,Z=R-N,it=F*Z-z*q,yt=z*B-U*Z,W=U*q-F*B,rt=1/(Math.sqrt(it*it+yt*yt+W*W)||1);h[3*T+0]=it*rt,h[3*T+1]=yt*rt,h[3*T+2]=W*rt}let f=new Int32Array(r),d=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let u=p-1,m=new Int32Array(p),g=0;for(let T=0;T<r;T++){let M=3*T,v=Math.trunc(a[M+0]*c),y=Math.trunc(a[M+1]*c),R=Math.trunc(a[M+2]*c),C=(Math.imul(v,73856093)^Math.imul(y,19349663)^Math.imul(R,83492791))&u;for(;;){let L=m[C];if(L===0){let D=3*g;d[D+0]=v,d[D+1]=y,d[D+2]=R,m[C]=g+1,f[T]=g++;break}let N=3*(L-1);if(d[N+0]===v&&d[N+1]===y&&d[N+2]===R){f[T]=L-1;break}C=C+1&u}}let x=new Int32Array(g+1);for(let T=0;T<r;T++)x[f[T]+1]++;for(let T=0;T<g;T++)x[T+1]+=x[T];let _=new Int32Array(r),w=x.slice(0,g);for(let T=0;T<l;T++){let M=3*T;_[w[f[M+0]]++]=T,_[w[f[M+1]]++]=T,_[w[f[M+2]]++]=T}let b=new Float32Array(r*3);for(let T=0;T<l;T++){let M=3*T,v=h[M+0],y=h[M+1],R=h[M+2];for(let C=0;C<3;C++){let L=M+C,N=f[L],D=0,G=0,P=0;for(let F=x[N],z=x[N+1];F<z;F++){let B=3*_[F],q=h[B+0],Z=h[B+1],it=h[B+2];v*q+y*Z+R*it>o&&(D+=q,G+=Z,P+=it)}let U=1/(Math.sqrt(D*D+G*G+P*P)||1);b[3*L+0]=D*U,b[3*L+1]=G*U,b[3*L+2]=P*U}}return n.setAttribute("normal",new me(b,3,!1)),n}var cb,v3,ug=sn(()=>{Un();cb=new Float64Array(1),v3=new Int32Array(cb.buffer)});function zt(i,t,e,n,s=.1){let[r,a,o,c]=Array.isArray(s)?s:[s,s,s,s];return[[i+r,e],[t-a,e],[t,e+a],[t,n-o],[t-o,n],[i+c,n],[i,n-c],[i,e+r]]}function pe(i,t=!0){let e=[],n=(o,c,l)=>e.push(...o,...c,...l),s=i.map(([o,c])=>c.map(([l,h])=>[l,h,o])),r=s[0].length;for(let o=0;o+1<s.length;o++)for(let c=0;c<r;c++){let l=(c+1)%r,h=s[o][c],f=s[o][l],d=s[o+1][l],p=s[o+1][c];n(h,f,d),n(h,d,p)}if(t){let o=(c,l)=>{Cs.triangulateShape(c.map(f=>new ft(f[0],f[1])),[]).forEach(([f,d,p])=>l?n(c[f],c[p],c[d]):n(c[f],c[d],c[p]))};o(s[0],!0),o(s[s.length-1],!1)}let a=new be;return a.setAttribute("position",new se(e,3)),a}function ms(i,t,e,n=.1){let s=hb(e,n);return pe([[i,s],[i+n,e],[t-n,e],[t,s]])}function tt(i,t,e=.12,n=[],s=0,r=2){let a=new Ns;typeof i=="function"?i(a):a.setFromPoints(i.map(c=>new ft(c[0],c[1]))),n.forEach(c=>{let l=new Us;typeof c=="function"?c(l):l.setFromPoints(c.map(h=>new ft(h[0],h[1]))),a.holes.push(l)});let o=new er(a,{depth:Math.max(.01,t-2*e),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:r,curveSegments:10});return o.translate(0,0,-(t-2*e)/2),o.rotateY(Math.PI/2),o.translate(s,0,0),o}function Ue(i,t,e,n,s,r=18){let a=Q([[-s,e*.8],[-s+e*.2,e],[-n-e*.2,e],[-n,e*.8]],r);return a.rotateY(-Math.PI/2),a.translate(0,t,i),a}function ub(i,t){i=i.index?i.toNonIndexed():i;for(let d of Object.keys(i.attributes))d!=="position"&&i.deleteAttribute(d);i=hg(i,t.crease||.55);let e=i.attributes.position,n=e.count,s=new Float32Array(n*2),r=new Float32Array(n*3),a=new O,o=new O,c=new O,l=new O,h=new O,f=new O;for(let d=0;d<n;d+=3){a.fromBufferAttribute(e,d),o.fromBufferAttribute(e,d+1),c.fromBufferAttribute(e,d+2),l.subVectors(o,a),h.subVectors(c,a),f.crossVectors(l,h);let p=f.length(),u=Math.max(l.length(),h.length(),o.distanceTo(c)),m=u>0?p/u:0;f.divideScalar(p||1);let g=Math.abs(f.x),x=Math.abs(f.y),_=Math.abs(f.z),w=t.wear&&m<.17?t.wear:0,b=t.off||0;[a,o,c].forEach((T,M)=>{let v=g>=x&&g>=_?[T.z,T.y]:x>=_?[T.x+3.3,T.z]:[T.x,T.y+5.1];s[(d+M)*2]=v[0]+b,s[(d+M)*2+1]=v[1]+b*.7;let y=Math.sin(T.z*1.7+T.y*2.3)*Math.sin(T.z*.63-T.x*1.9),R=1+w*Math.max(0,.55+y);for(let C=0;C<3;C++)r[(d+M)*3+C]=R})}return i.setAttribute("uv",new me(s,2)),i.setAttribute("color",new me(r,3)),i}function fg(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function Vr(i,t,e,n,s=1,r=1){let a=new Float32Array(i*i),o=1,c=0,l=fg(n);for(let h=0;h<e;h++,t*=2,o*=.5){let f=Math.max(1,Math.round(t*s)),d=Math.max(1,Math.round(t*r)),p=new Float32Array(f*d).map(()=>l());c+=o;for(let u=0;u<i;u++){let m=u/i*d,g=m|0,x=m-g,_=x*x*(3-2*x),w=g%d*f,b=(g+1)%d*f;for(let T=0;T<i;T++){let M=T/i*f,v=M|0,y=M-v,R=y*y*(3-2*y),C=v%f,L=(v+1)%f;a[u*i+T]+=o*((p[w+C]*(1-R)+p[w+L]*R)*(1-_)+(p[b+C]*(1-R)+p[b+L]*R)*_)}}}for(let h=0;h<a.length;h++)a[h]/=c;return a}function dg(i,t,e,n,s=0,r=3.2){let a=document.createElement("canvas");a.width=a.height=i;let o=a.getContext("2d",{willReadFrequently:!0}),c=fg(e);o.lineCap="round";for(let f=0;f<t;f++){let d=s+(c()-.5)*r,p=n*(.2+c()),u=c()*i,m=c()*i,g=.5+c()*.9;o.strokeStyle=`rgba(255,255,255,${.12+c()*.6})`,o.lineWidth=g;for(let x of[-i,0,i])for(let _ of[-i,0,i])o.beginPath(),o.moveTo(u+x,m+_),o.quadraticCurveTo(u+x+Math.cos(d)*p*.5+(c()-.5)*6,m+_+Math.sin(d)*p*.5,u+x+Math.cos(d)*p,m+_+Math.sin(d)*p),o.stroke()}let l=o.getImageData(0,0,i,i).data,h=new Float32Array(i*i);for(let f=0;f<h.length;f++)h[f]=l[f*4+3]/255;return h}function Rf(i,t,e,n){let s=new Uint8Array(i*i*4);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let c=(a*i+o)*4,l=t(a*i+o,o,a);s[c]=l[0],s[c+1]=l[1],s[c+2]=l[2],s[c+3]=255}let r=new rs(s,i,i);return r.wrapS=r.wrapT=Ps,r.repeat.set(1/n,1/n),r.magFilter=bn,r.minFilter=Gi,r.generateMipmaps=!0,r.anisotropy=4,e&&(r.colorSpace=vn),r.needsUpdate=!0,r}function Wi(i,t,e,n,s,r={}){let a=Array.from({length:i*i},(l,h)=>e(h)),o=Rf(i,l=>[ur(a[l].c[0]),ur(a[l].c[1]),ur(a[l].c[2])],!0,t),c=Rf(i,l=>[255,ur(a[l].r),ur(a[l].m)],!1,t);return new dn({map:o,roughnessMap:c,metalnessMap:c,roughness:1,metalness:1,normalMap:db(i,n,s,t),vertexColors:!0,envMapIntensity:1,...r})}function pg(i=512){let t=Vr(i,3,5,11),e=Vr(i,24,3,12),n=Vr(i,128,2,13),s=dg(i,260,5,i*.16),r=dg(i,46,9,i*.3),a=Vr(i,200,2,21,.03,1),o=Vr(i,90,2,31),c=d=>Float32Array.from({length:i*i},(p,u)=>d(u,u%i,u/i|0)),l={};l.steel=Wi(i,9,d=>{let p=Math.min(1,dl(.62,.8,t[d])*dl(.45,.7,e[d])*.55+r[d]*.55),u=.29+(t[d]-.5)*.09+(n[d]-.5)*.05;return{c:[ci(u,.56,p),ci(u*1.02,.555,p),ci(u*1.08,.55,p)],r:Math.min(.9,.36+(e[d]-.5)*.3+t[d]*.12+s[d]*.1-p*.08),m:.94}},c(d=>n[d]*.35+e[d]*.2-s[d]*.55-r[d]*.7),.9),l.alu=Wi(i,7,d=>{let p=r[d]*.4,u=.25+(t[d]-.5)*.07+(o[d]-.5)*.05;return{c:[ci(u,.5,p),ci(u*1.01,.5,p),ci(u*1.04,.51,p)],r:.5+(n[d]-.5)*.24+(t[d]-.5)*.18,m:.82}},c(d=>n[d]*.7-r[d]*.8),.45),l.poly=Wi(i,5,d=>{let p=.17+(t[d]-.5)*.03+(n[d]-.5)*.04+s[d]*.05;return{c:[p,p,p*1.03],r:.66+(o[d]-.5)*.25-t[d]*.08,m:0}},c(d=>n[d]*.8+o[d]*.25),1.5),l.grip=Wi(i,4,d=>{let p=d%i,u=d/i|0,m=i/16,g=Math.abs((p+u)%m/m-.5)*2,x=Math.abs((p-u+i*4)%m/m-.5)*2,_=1-Math.max(g,x),w=.095+_*.09+(n[d]-.5)*.03;return{c:[w,w,w*1.02],r:.78-_*.12,m:0}},c((d,p,u)=>{let m=i/16,g=Math.abs((p+u)%m/m-.5)*2,x=Math.abs((p-u+i*4)%m/m-.5)*2;return(1-Math.max(g,x))*3+n[d]*.2}),1.6),l.bright=Wi(i,6,d=>{let p=.56+(a[d]-.5)*.18+(t[d]-.5)*.1;return{c:[p,p*.985,p*.96],r:.24+a[d]*.2+s[d]*.1,m:1}},c(d=>a[d]+s[d]*.4),.7);let h=Vr(i,70,3,41,.05,1),f=Vr(i,190,2,43,.04,1);return l.wood=Wi(i,11,d=>{let p=d/i|0,u=.5+.5*Math.sin((p/i*9+t[d]*5)*6.283),m=u*.4+h[d]*.45+(f[d]-.5)*.5;return{c:[.17+m*.24,.085+m*.15,.04+m*.075],r:.36+f[d]*.22+s[d]*.06,m:0}},c(d=>f[d]*.8+h[d]*.4+r[d]*-.2),.8),l.grip2=Wi(i,3,d=>{let p=d%i,u=d/i|0,m=i/12,g=Math.abs((p+u)%m/m-.5)*2,x=Math.abs((p-u+i*4)%m/m-.5)*2,_=1-Math.max(g,x);return{c:[.17+_*.2,.075+_*.1,.032+_*.04],r:.6-_*.1,m:0}},c((d,p,u)=>{let m=i/12,g=Math.abs((p+u)%m/m-.5)*2,x=Math.abs((p-u+i*4)%m/m-.5)*2;return(1-Math.max(g,x))*3}),1.4),l.gold=Wi(i,6,d=>{let p=dl(.4,.75,t[d])*.6+e[d]*.25;return{c:[.8-p*.32,.6-p*.3,.27-p*.14],r:.26+p*.35+s[d]*.12,m:1}},c(d=>e[d]*.4-s[d]*.5),.5),l.blue=Wi(i,8,d=>{let p=r[d]*.5+dl(.6,.85,t[d])*.35;return{c:[ci(.15,.45,p),ci(.165,.43,p),ci(.205,.41,p)],r:.3+(e[d]-.5)*.25+s[d]*.1,m:.95}},c(d=>e[d]*.3-s[d]*.4),.5),l.olive=Wi(i,7,d=>{let p=dl(.66,.74,t[d]*.5+e[d]*.5)+r[d]*.4,u=.9+(e[d]-.5)*.3;return{c:[ci(.17*u,.33,p),ci(.19*u,.32,p),ci(.1*u,.3,p)],r:ci(.62,.42,p)+(n[d]-.5)*.2,m:Math.min(1,p)*.8}},c(d=>n[d]*.9+e[d]*.5-r[d]*.6),1.2),l.lens=new Ca({color:1773624,roughness:.05,metalness:.4,envMapIntensity:2,iridescence:1,iridescenceIOR:1.8,side:Yn}),l.brass=Wi(256,3,d=>{let p=(d/256|0)*2*i+d%256*2,u=t[p%(i*i)];return{c:[.88-u*.12,.68-u*.14,.33-u*.08],r:.34+u*.2,m:1}},new Float32Array(65536),0),l.dark=new dn({color:328965,roughness:.95,metalness:0,vertexColors:!0}),l.glow=new dn({color:731664,emissive:5767018,emissiveIntensity:1.1,roughness:.4,vertexColors:!0}),l.red=new dn({color:7998730,emissive:16722456,emissiveIntensity:.35,roughness:.5,vertexColors:!0}),l.glass=new Ca({color:10470655,roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.6,side:Yn,depthWrite:!1}),l}var ln,hb,at,Q,dr,de,Bt,ur,ci,dl,db,Hr=sn(()=>{Un();ug();ln=(i,t=24,e=0,n=0,s=1)=>Array.from({length:t},(r,a)=>{let o=a/t*Math.PI*2;return[e+Math.cos(o)*i,n+Math.sin(o)*i*s]}),hb=(i,t)=>{let e=0,n=0;i.forEach(a=>{e+=a[0]/i.length,n+=a[1]/i.length});let s=Math.max(...i.map(a=>Math.abs(a[0]-e))),r=Math.max(...i.map(a=>Math.abs(a[1]-n)));return i.map(([a,o])=>[e+(a-e)*(1-t/s),n+(o-n)*(1-t/r)])};at=(i,t,e,n,s,r,a=.06)=>ms(s,r,zt(i,t,e,n,a),Math.min(a,(r-s)/3)),Q=(i,t=32,e=0,n=0,s=!0)=>pe(i.map(([r,a])=>[r,ln(Math.max(a,.001),t,e,n)]),s);dr=(i,t,e,n)=>s=>{let r=(n-e)/2,a=(e+n)/2;s.moveTo(i+r,e),s.lineTo(t-r,e),s.absarc(t-r,a,r,-Math.PI/2,Math.PI/2,!1),s.lineTo(i+r,n),s.absarc(i+r,a,r,Math.PI/2,Math.PI*1.5,!1)},de=(i,t=0,e=0,n=0,s=0,r=0,a=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),a&&i.rotateZ(a),i.translate(t,e,n),i);Bt=class{constructor(t){this.m=t,this.l={},this.g=new Yt,this.n=0}add(t,e,n={}){let s={steel:1.5,alu:.6,poly:.3,bright:.4,gold:.5,blue:1.2,olive:1}[t]||0;return(this.l[t]=this.l[t]||[]).push(ub(e,{wear:n.wear===void 0?s:n.wear,crease:n.crease,off:this.n++*1.37})),this}both(t,e,n){this.add(t,e(1),n);let s=e(1);s.scale(-1,1,1);let r=s.index?s.toNonIndexed():s,a=r.attributes.position;for(let o=0;o<a.count;o+=3){let c=a.getX(o+1),l=a.getY(o+1),h=a.getZ(o+1);a.setXYZ(o+1,a.getX(o+2),a.getY(o+2),a.getZ(o+2)),a.setXYZ(o+2,c,l,h)}return this.add(t,r,n)}done(){for(let t of Object.keys(this.l)){let e=new oe(cg(this.l[t]),this.m[t]);e.frustumCulled=!1,this.g.add(e)}return this.l=null,this.g}};ur=i=>Math.max(0,Math.min(255,i*255)),ci=(i,t,e)=>i+(t-i)*e,dl=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},db=(i,t,e,n)=>(e*=i/512*.8,Rf(i,(s,r,a)=>{let o=(t[a*i+(r+1)%i]-t[a*i+(r+i-1)%i])*e,c=(t[(a+1)%i*i+r]-t[(a+i-1)%i*i+r])*e,l=1/Math.sqrt(o*o+c*c+1);return[ur(-o*l/2+.5),ur(-c*l/2+.5),ur(l/2+.5)]},!1,n))});function hi(i,t,e,n){let s=new Bt(i);return s.add("brass",Q([[-e/2,t*.86],[-e/2+.03,t*(n?.9:.86)],[e/2-.22,t],[e/2-.2,t*.86],[e/2-.12,t*.86],[e/2-.1,t],[e/2,t]],14),{crease:.9}),n&&s.add("bright",Q([[-e/2-n,.02],[-e/2-n*.8,t*.36],[-e/2-n*.4,t*.7],[-e/2,t*.85]],14),{crease:1.2}),s.done()}function mg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i);e.add("poly",tt(m=>{m.moveTo(-9.4,-.98),m.lineTo(-10.1,-1.25),m.quadraticCurveTo(-10.3,-1.75,-9.2,-1.95),m.quadraticCurveTo(-7.7,-2.35,-7.75,-3.5),m.quadraticCurveTo(-8,-6,-9.4,-8.4),m.quadraticCurveTo(-10.3,-10.2,-10.55,-11.5),m.lineTo(-10.3,-11.9),m.lineTo(-5.3,-12.7),m.quadraticCurveTo(-4.5,-9.6,-3.7,-8.1),m.quadraticCurveTo(-3.55,-7.6,-3.2,-7.2),m.quadraticCurveTo(-2.7,-5.6,-2.45,-4.75),m.lineTo(1.7,-4.75),m.quadraticCurveTo(2.95,-4.7,3.1,-3.5),m.lineTo(3.2,-2.75),m.lineTo(8.7,-2.6),m.lineTo(9,-2.2),m.lineTo(9,-.98)},2.5,.3,[m=>{m.moveTo(-2.2,-2.3),m.quadraticCurveTo(-2.45,-3.4,-2,-4.1),m.lineTo(1.5,-4.15),m.quadraticCurveTo(2.45,-4.05,2.5,-3.2),m.lineTo(2.4,-2.3)}],0,4),{crease:.7}),e.both("grip",()=>tt(m=>{m.moveTo(-8,-4.3),m.quadraticCurveTo(-8.4,-6.4,-9.5,-8.5),m.quadraticCurveTo(-10.1,-9.9,-10.25,-11.1),m.lineTo(-5.7,-11.8),m.quadraticCurveTo(-5,-9.4,-4.3,-8.2),m.quadraticCurveTo(-3.6,-6.6,-3.3,-5.4),m.quadraticCurveTo(-4.4,-4.5,-5.4,-4.4)},.3,.13,[],1.2,3));for(let m=0;m<9;m++)e.add("poly",at(-.95,.95,-.09,.09,-.16,.16,.06).applyMatrix4(new ee().makeRotationX(.32).setPosition(0,-4-m*.82,7.86+Math.max(0,m-1)*.31)),{wear:0});for(let m=0;m<4;m++)e.add("dark",at(-1.28,1.28,-2.72,-2.45,-8.1+m*1.15,-7.6+m*1.15,.03));e.both("alu",()=>at(1.2,1.34,-2.05,-1.75,-8.6,-3.4,.05)),e.add("steel",at(-.75,.75,-1.05,-.7,-8.6,8.6,.05),{wear:0}),e.add("steel",tt([[-3.3,-1.25],[-2.8,-1.05],[.9,-1.1],[1.3,-1.35],[1.1,-1.65],[-1.6,-1.6],[-2.4,-1.75],[-3.3,-1.65]],.26,.07,[],-1.34));for(let m=0;m<4;m++)e.add("steel",at(-1.54,-1.42,-1.62,-1.28,2.5+m*.2,2.6+m*.2,.03));e.add("steel",tt([[1.9,-1.35],[3.1,-1.35],[3.1,-1.75],[1.9,-1.75]],2.86,.08)),e.add("steel",Ue(-1.3,-1.9,.17,-1.29,1.29)),e.add("steel",Ue(6.3,-2.3,.15,-1.29,1.29)),e.add("steel",Ue(3.4,-4.35,.42,-1.5,-1.1)),e.add("poly",tt(m=>{m.moveTo(-.75,-1.9),m.lineTo(.35,-1.9),m.quadraticCurveTo(.05,-2.9,.65,-3.75),m.lineTo(.35,-3.95),m.quadraticCurveTo(-.55,-3.4,-.75,-1.9)},.75,.13,[],0,3)),e.add("steel",tt(m=>{m.moveTo(.1,-2.2),m.lineTo(.36,-2.2),m.quadraticCurveTo(.12,-2.95,.6,-3.6),m.lineTo(.4,-3.6),m.quadraticCurveTo(-.15,-3,.1,-2.2)},.24,.04));let r=Q([[-9.75,.44],[-9.45,.44]],28,0,.1);e.add("bright",pe([[-9.7,ln(.72,28,0,.1)],[-9.62,ln(.78,28,0,.1)],[-4.3,ln(.78,28,0,.1)]]),{wear:0}),e.add("dark",de(r,0,0,-.02)),e.add("bright",at(-.93,.93,-.75,1.13,-4.3,-.6,.12),{wear:0}),e.add("bright",Q([[-9.5,.3],[-9.45,.36],[-9,.36]],18,0,-1.05),{wear:0});let a=(m,g)=>zt(-m,m,-.95,g,[.06,.06,.5,.5]),o=a(1.27,1.32),c=a(1.2,1.22);n.add("steel",pe([[-9.35,a(1.02,1.04)],[-9.2,a(1.14,1.16)],[-8.2,c],[-7.9,o],[-4.35,o]]),{crease:.4});let l=[[-1.21,-.95],[1.21,-.95],[1.27,-.89],[1.27,-.15],[.98,-.12],[.95,1.05],[.1,1.32],[-.77,1.32],[-1.27,.82],[-1.27,-.89]];n.add("steel",pe([[-4.35,l],[-.6,l]])),n.add("steel",pe([[-.6,o],[9.05,o],[9.2,a(1.14,1.16)]]),{crease:.4}),n.add("bright",at(.75,1.3,.05,.42,-.62,1.7,.05),{wear:0});for(let m=0;m<8;m++)n.both("steel",()=>tt([[-8.7+m*.5,-.8],[-8.48+m*.5,-.8],[-8.18+m*.5,.72],[-8.4+m*.5,.72]],.13,.045,[],1.3,1));for(let m=0;m<5;m++)n.both("steel",()=>tt([[5+m*.5,-.7],[5.22+m*.5,-.7],[5.52+m*.5,.65],[5.3+m*.5,.65]],.13,.045,[],1.3,1));for(let m=0;m<26;m++)n.add("steel",at(-.62,.62,1.29,1.35,.3+m*.24,.42+m*.24,.025),{wear:.6});n.add("poly",ms(9.12,9.3,zt(-.82,.82,-.8,.92,.22),.05)),n.add("dark",Q([[9.3,.3],[9.31,.3]],20,0,-.1)),n.add("steel",Q([[9.28,.2],[9.34,.17]],18,0,-.1)),n.add("steel",tt([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],-.78)),n.add("steel",tt([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],.78)),n.add("steel",at(-1.13,1.13,1.26,1.5,6.95,8.58,.05));for(let m of[-.78,.78])n.add("glow",Q([[8.6,.13],[8.63,.12]],14,m,1.76));n.add("steel",tt([[8.5,1.2],[6.9,1.28],[7,1.95],[7.5,1.98]],.36,.05)),n.add("glow",Q([[-6.98,.13],[-6.95,.12]],14,0,1.76));let h=new ee().makeRotationX(-.245).setPosition(0,-1.6,5.35),f=m=>m.applyMatrix4(h);s.add("steel",f(tt([[-1.65,-10.6],[1.55,-10.6],[1.55,0],[-1.65,0]],1.75,.2))),s.add("poly",f(tt([[-2.45,-11.45],[2.2,-11.45],[2.35,-10.75],[-2.35,-10.75]],2.7,.18)));for(let m=0;m<5;m++)s.both("dark",()=>f(Ue(1.1,-2-m*1.7,.14,.85,.89)));let d=new Yt;d.add(s.done());let p=hi(i,.48,1.9,.9);p.position.set(0,-1.35,5.2),d.add(p);let u=n.done();return t.add(e.done(),u,d),t.userData={slide:u,mag:d,magDir:new O(0,-Math.cos(.245),Math.sin(.245)),travel:4.2,muzzle:-10,port:new O(1.2,.7,-2.4),sight:1.98,brass:[.48,1.9]},t}function gg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i),a=zt(-1.55,1.55,-1.5,1.95,[.15,.15,.75,.75]);e.add("alu",pe([[-12.2,a],[-4.6,a]]));let o=[[-1.4,-1.5],[1.4,-1.5],[1.55,-1.35],[1.55,-.75],[1.05,-.7],[1.05,.75],[1.55,.8],[1.55,1.2],[.8,1.95],[-.8,1.95],[-1.55,1.2],[-1.55,-1.35]];e.add("alu",pe([[-4.6,o],[1.4,o]])),e.add("alu",pe([[1.4,a],[6.85,a],[7,zt(-1.4,1.4,-1.35,1.8,[.15,.15,.7,.7])]])),e.add("dark",at(.2,1.04,-.7,.75,-4.6,1.4,.01)),e.add("alu",tt([[-6.4,1.1],[-1.5,1.1],[-1.9,.6],[-3.6,-.2],[-6,-.2]],.7,.2,[],1.7)),e.add("steel",de(Q([[0,.62],[1.5,.62],[1.62,.52]],20),1.75,-.1,4.4,0,.5)),e.add("steel",tt([[-1.4,-1],[4.6,-1],[4.6,-.75],[-1.4,-.75]],.16,.05,[],1.62)),e.add("steel",at(-2.15,2.15,1.3,1.72,6.2,7.25,.12)),e.add("steel",at(-.6,.6,1.25,1.7,3,6.4,.08)),e.add("steel",tt([[-7.3,1.25],[-5.7,1.25],[-5.4,1.72],[-7.2,1.72]],.45,.1,[],-2.2)),e.add("steel",Q([[6.9,1.5],[7.3,1.62],[7.6,1.62],[7.7,1.5]],32),{wear:0}),e.add("poly",Q([[7.6,1.3],[7.9,1.25],[7.95,1.1]],32)),e.add("dark",Q([[7.9,.45],[7.97,.42]],20)),e.add("steel",tt([[-7,-1.4],[-7.35,-1.4],[-7.35,-2.7],[-7,-2.7]],2.2,.08)),e.add("alu",pe([[-35.6,zt(-.8,.8,1.9,2.3,.02)],[6.8,zt(-.8,.8,1.9,2.3,.02)]]));for(let y=0;y<42;y++)e.add("alu",pe([[-35.5+y,zt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])],[-35.45+y,zt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35.05+y,zt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35+y,zt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])]]));let c=23.4,l=(y,R)=>{let C=[];if(R)for(let L=0;L<4;L++)C.push(dr(1.5+L*5.4,5.7+L*5.4,-.36,.36));return tt([[0,-y/2],[c,-y/2],[c,y/2],[0,y/2]],.3,.07,C,1.98,2)};for(let y=0;y<8;y++)y!==2&&e.add("alu",de(l(1.72,!0),0,0,-12.2,0,0,y*gs/4));e.add("alu",pe([[-12.6,ln(2.16,8).map(([y,R])=>[y*Math.cos(gs/8)-R*Math.sin(gs/8),y*Math.sin(gs/8)+R*Math.cos(gs/8)])],[-11.9,ln(2.16,8).map(([y,R])=>[y*Math.cos(gs/8)-R*Math.sin(gs/8),y*Math.sin(gs/8)+R*Math.cos(gs/8)])]])),e.add("steel",Q([[-41.5,.78],[-37,.78],[-36.8,.92],[-28,.92],[-27.8,1.1],[-12,1.15]],28),{wear:0}),e.add("steel",at(-.95,.95,-.95,1.55,-33,-30.8,.15)),e.add("steel",Q([[-31,.24],[-12,.24]],12,0,1.25),{wear:0}),e.add("steel",Q([[-41.9,1.15],[-41.6,1.25],[-41,1.25],[-40.8,1.1]],28),{wear:0});for(let y=0;y<4;y++)e.add("steel",Q([[-46.9+y*1.25,1.02],[-46.8+y*1.25,1.16],[-46.35+y*1.25,1.16],[-46.25+y*1.25,1.02]],28),{wear:0});for(let y of[0,gs])e.add("steel",de(at(-.45,.45,.72,1.08,-46.6,-41.8,.08),0,0,0,0,0,y));e.add("dark",Q([[-46.7,.72],[-41.8,.72]],20)),e.add("dark",Q([[-46.92,.4],[-46.9,.4]],18)),e.add("alu",tt(y=>{y.moveTo(11.6,-1.5),y.lineTo(11.6,-2.6),y.lineTo(11,-5.9),y.lineTo(4,-5.2),y.lineTo(3.4,-3.9),y.lineTo(-3.4,-3.3),y.lineTo(-7,-2.6),y.lineTo(-7,-1.5)},2.7,.22,[],0,3)),e.add("alu",tt(y=>{y.moveTo(3.9,-4.6),y.lineTo(3.4,-6.1),y.lineTo(-2.2,-6),y.lineTo(-3.2,-5.1),y.lineTo(-3.2,-3.2),y.lineTo(3.9,-3.6)},1.3,.15,[y=>{y.moveTo(3.1,-4),y.lineTo(2.9,-5.6),y.lineTo(-1.9,-5.5),y.lineTo(-2.6,-4.8),y.lineTo(-2.6,-3.4)}])),e.add("steel",tt(y=>{y.moveTo(-.2,-3.4),y.lineTo(.8,-3.6),y.quadraticCurveTo(.35,-4.5,1,-5.3),y.lineTo(.7,-5.45),y.quadraticCurveTo(-.3,-4.7,-.2,-3.4)},.6,.1)),e.add("poly",tt(y=>{y.moveTo(-2.4,-3.2),y.quadraticCurveTo(-3,-5.6,-4,-8),y.quadraticCurveTo(-4.9,-10.4,-5.3,-12.2),y.lineTo(-8.7,-11.6),y.quadraticCurveTo(-8.2,-8.6,-7.1,-6),y.quadraticCurveTo(-6.6,-4.6,-7.4,-3.1),y.lineTo(-6.6,-2.7)},2.5,.5,[],0,5),{crease:.8}),e.both("grip",()=>tt(y=>{y.moveTo(-3.3,-5.2),y.quadraticCurveTo(-4.6,-8.4,-5.5,-11.3),y.lineTo(-8.1,-10.9),y.quadraticCurveTo(-7.6,-8.2,-6.6,-5.6)},.24,.1,[],1.27,3));for(let[y,R]of[[-9.9,-2.1],[5.6,-2.1],[-.4,-2.7],[2,-2.9]])e.add("steel",Ue(y,R,.26,-1.42,1.42));e.add("steel",tt(y=>{y.moveTo(-3.2,-2.5),y.lineTo(-1.6,-2.3),y.lineTo(-1.5,-2.65),y.lineTo(-3.1,-3)},.3,.08,[],-1.55)),e.add("steel",Ue(2.4,-2.7,.42,-1.6,-1.2)),e.add("steel",tt([[4.4,-2.2],[6.1,-2.2],[6.2,-3.5],[5.4,-3.6],[5.3,-2.7],[4.4,-2.7]],.3,.08,[],-1.5)),e.add("steel",tt([[4.6,-3.2],[5.6,-3.2],[5.6,-3.9],[4.6,-3.9]],.35,.1,[],1.5));let h=-1.5;e.add("alu",at(-1.35,1.35,2.75,3.35,h-2.6,h+2.6,.15)),e.add("alu",at(-1.7,1.7,2.2,2.95,h-1.6,h+1.6,.15)),e.add("steel",Ue(h,2.55,.36,-2.1,-1.6)),e.add("steel",Ue(h,2.55,.36,1.6,2.1));let f=new Ns,d=(y,R,C,L,N)=>{y.moveTo(-R+N,C),y.lineTo(R-N,C),y.quadraticCurveTo(R,C,R,C+N),y.lineTo(R,L-N),y.quadraticCurveTo(R,L,R-N,L),y.lineTo(-R+N,L),y.quadraticCurveTo(-R,L,-R,L-N),y.lineTo(-R,C+N),y.quadraticCurveTo(-R,C,-R+N,C)};d(f,1.72,3.2,6.5,.45);let p=new Us;d(p,1.46,3.5,6.24,.35),f.holes.push(p);let u=new er(f,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});u.translate(0,0,h-2.1),e.add("alu",u);for(let y of[-1,1])e.add("alu",tt([[3.5,3.2],[-1,3.2],[-.8,3.6],[1.4,4],[2.7,5.9],[3.5,6.1]],.24,.06,[],y*1.58));let m=new oe(new Fs(2.92,2.74),i.glass);m.position.set(0,4.87,h-1.8),m.rotation.x=-.06,t.add(m),n.add("bright",Q([[-4.4,.86],[-4.2,.98],[2.6,.98],[2.8,.86]],26),{wear:0}),n.add("steel",at(.7,1.02,-.2,.25,-3.6,-1.6,.05),{wear:0});let g=[],x=y=>{let R=.06+y*.42;return[new O(0,-4.6-Math.sin(R)*36+Math.sin(.06)*36,-7.55-(Math.cos(.06)-Math.cos(R))*36),R]},_=(y,R,C,L)=>{let[N,D]=x(y);return zt(-R,R,-C,C,L).map(([G,P])=>[G,N.y+P*Math.sin(D)*1,N.z+P*Math.cos(D)])},w=y=>{let R=[],C=(...G)=>G.forEach(P=>R.push(...P)),L=y[0].length;for(let G=0;G+1<y.length;G++)for(let P=0;P<L;P++){let U=(P+1)%L;C(y[G][P],y[G][U],y[G+1][U]),C(y[G][P],y[G+1][U],y[G+1][P])}let N=(G,P)=>{for(let U=1;U+1<L;U++)P?C(G[0],G[U+1],G[U]):C(G[0],G[U],G[U+1])};N(y[0],!0),N(y[y.length-1],!1);let D=new be;return D.setAttribute("position",new se(R,3)),D};for(let y=0;y<=10;y++)g.push(_(y/10,1.12,3,.3));s.add("poly",w(g),{crease:.4});for(let y=0;y<7;y++)s.add("poly",w([_(.2+y*.1,1.14,3.02,.3),_(.212+y*.1,1.25,3.12,.3),_(.238+y*.1,1.25,3.12,.3),_(.25+y*.1,1.14,3.02,.3)]));s.add("poly",w([_(.955,1.3,3.2,.3),_(.965,1.42,3.35,.35),_(1.03,1.42,3.35,.35),_(1.045,1.3,3.2,.3)])),s.add("steel",tt([[4.7,-4.7],[10.4,-4.7],[10.4,-2.2],[4.7,-2.2]],2,.2));let b=new Yt;b.add(s.done());let T=hi(i,.47,4.2,1.4);T.position.set(.2,-1.95,-6.9),b.add(T),r.add("steel",Q([[6.9,1.45],[7.4,1.5],[17.5,1.5]],28),{wear:0}),r.add("poly",tt(y=>{y.moveTo(-11.5,1.75),y.lineTo(-23.6,2),y.lineTo(-24.2,1.6),y.lineTo(-24.2,-9.6),y.lineTo(-23.4,-10.2),y.lineTo(-21.6,-9.9),y.quadraticCurveTo(-18.6,-4.4,-12.4,-3.2),y.lineTo(-11.2,-2.4)},3.3,.45,[y=>{y.moveTo(-17.5,-2.6),y.lineTo(-22.4,-2.4),y.lineTo(-22.4,-7.6),y.quadraticCurveTo(-20.6,-4.2,-17.5,-3.4)}],0,4),{crease:.7}),r.add("grip",at(-1.6,1.6,-10,1.9,24.1,25,.3));let M=n.done(),v=r.done();return t.add(e.done(),M,b,v),t.userData={slide:M,mag:b,stock:v,magDir:new O(0,-.97,-.12),travel:5.2,muzzle:-47.4,port:new O(1.9,.2,-1.6),sight:4.87,brass:[.47,4.2]},t}var gs,Wr=sn(()=>{Un();Hr();gs=Math.PI});function xg(i,t,e,n){i.add("alu",pe([[t,zt(-.8,.8,n-.5,n,.03)],[e,zt(-.8,.8,n-.5,n,.03)]]));for(let s=t+.1;s<e-.6;s+=1)i.add("alu",ms(s,s+.52,zt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function vg(i,t,e,n,s,r=1){let a=s-n,o=n+a*.3,c=s-a*.26,l=1.5*r,h=2.5*r,f=2.05*r,d=(n+s)/2;i.add("alu",Q([[n,h-.12],[n+.2,h],[n+a*.17,h],[o,l],[c,l],[s-a*.16,f],[s-.3,f],[s,f-.15]],40,0,e,!1),{crease:.5,wear:.3}),i.add("dark",Q([[n+.5,h-.25],[n+.52,h-.25]],36,0,e)),i.add("dark",Q([[s-.5,f-.2],[s-.48,f-.2]],36,0,e));for(let u=0;u<18;u++){let m=u/18*Nn*2;i.add("poly",de(at(-.12,.12,f-.03,f+.1,s-a*.12,s-.6,.03),0,0,0,0,0,m).translate(0,e,0))}i.add("alu",at(-1.45*r,1.45*r,e-1.5*r,e+1.5*r,d-1.7,d+1.7,.35)),i.add("alu",de(Q([[0,1.15*r],[1.5*r,1.15*r],[1.65*r,1*r]],24),0,e+1.4*r,d,-Nn/2).translate(0,0,0)),i.add("alu",de(Q([[0,1.1*r],[1.4*r,1.1*r],[1.55*r,.95*r]],24),1.4*r,e,d,0,Nn/2));for(let u=0;u<16;u++){let m=u/16*Nn*2;i.add("alu",de(at(-.07,.07,0,1.1*r,1.12*r,1.22*r,.03),0,0,0,0,m,0).translate(0,e+1.65*r,d))}for(let u of[o+.6,c-1.7])i.add("alu",Q([[u,l+.28],[u+.15,l+.36],[u+1.05,l+.36],[u+1.2,l+.28]],32,0,e)),i.add("alu",at(-1.25,1.25,2.9,e-l+.1,u,u+1.2,.12)),i.add("steel",Ue(u+.6,e-l-.35,.28,-1.75,1.75));let p=new Yt;for(let[u,m,g]of[[n+.4,h-.28,-1],[s-.4,f-.24,1]]){let x=new oe(new tr(m,32),t.lens);x.position.set(0,e,u),g<0&&(x.rotation.y=Nn),p.add(x)}return p}function _g(i,t,e,n){i.add("steel",at(-1.7,1.7,e-.8,e,t-1,t+1,.2)),i.both("steel",()=>de(Q([[-n,.5],[-n+.5,.62],[-n+2.6,.62],[-n+2.7,.42],[-n*.45,.42],[-n*.44,.62],[0,.62]],16),1.35,e-.95,t,.03,.02)),i.both("grip",()=>de(Q([[-n-.7,.55],[-n-.5,.75],[-n+.5,.75],[-n+.6,.6]],16),1.35,e-.95,t,.03,.02))}function yg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i),a=ln(1.6,36),o=a.map(([u,m])=>u>.35&&m>-.35?[.35+(u-.35)*.25,m>.9?m:m*.6]:[u,m]);e.add("steel",pe([[-14,a],[-7.5,a]])),e.add("steel",pe([[-7.5,o],[.5,o]])),e.add("steel",pe([[.5,a],[7.6,a],[8,ln(1.35,36)]]));let c=u=>Array.from({length:48},(m,g)=>{let x=g/48*Nn*2,_=Math.max(0,Math.cos(x*6))**2*.2;return[Math.cos(x)*(u-_),Math.sin(x)*(u-_)]});e.add("steel",Q([[-26,1.32],[-14,1.5]],32),{wear:0}),e.add("steel",pe([[-66,c(1.12)],[-27,c(1.3)],[-26,ln(1.32,48)]]),{wear:.2,crease:.3}),e.add("steel",Q([[-70,1.02],[-66,1.12]],32),{wear:0}),e.add("steel",Q([[-70.6,1.25],[-70.3,1.4],[-69.4,1.4],[-69.2,1.2]],30));for(let u=0;u<3;u++)e.add("steel",at(-1.75,1.75,-1.15,1.15,-78+u*2.4,-76.6+u*2.4,.3));e.add("steel",at(-1.7,1.7,.85,1.12,-77.6,-70.4,.1)),e.add("steel",at(-1.7,1.7,-1.12,-.85,-77.6,-70.4,.1)),e.add("dark",Q([[-77.4,.6],[-70.4,.6]],20)),e.add("dark",Q([[-78.03,.45],[-78.01,.45]],20)),e.add("poly",tt(u=>{u.moveTo(48,-.9),u.lineTo(48.6,-1.6),u.lineTo(47,-3.4),u.lineTo(14,-4.3),u.lineTo(12.4,-5.2),u.lineTo(3.2,-4.8),u.lineTo(-3,-4.1),u.lineTo(-8.5,-3.6),u.lineTo(-8.5,-.7)},4.4,.7,[u=>dr(17,24,-2.9,-1.9)(u),u=>dr(27,34,-2.8,-1.9)(u),u=>dr(37,44,-2.7,-1.9)(u)],0,5),{crease:.7}),e.add("poly",tt(u=>{u.moveTo(-2.2,-3.6),u.quadraticCurveTo(-3,-6.2,-4.2,-8.6),u.quadraticCurveTo(-5,-10.6,-5.2,-12.6),u.lineTo(-9.2,-12),u.quadraticCurveTo(-8.8,-9,-7.6,-6.4),u.quadraticCurveTo(-7,-4.6,-8,-3)},3,.8,[],0,5),{crease:.8}),e.both("grip",()=>tt(u=>{u.moveTo(-3.4,-5.6),u.quadraticCurveTo(-4.8,-8.6,-5.6,-11.6),u.lineTo(-8.6,-11.2),u.quadraticCurveTo(-8,-8.6,-7,-6)},.26,.1,[],1.5,3)),e.add("steel",tt(u=>{u.moveTo(3.6,-4.5),u.lineTo(3,-7),u.lineTo(-1.6,-6.9),u.lineTo(-3,-5.6),u.lineTo(-3,-4)},1.1,.12,[u=>{u.moveTo(2.9,-4.7),u.lineTo(2.5,-6.5),u.lineTo(-1.4,-6.4),u.lineTo(-2.4,-5.4),u.lineTo(-2.4,-4.2)}])),e.add("steel",tt(u=>{u.moveTo(-.3,-4.4),u.lineTo(.7,-4.5),u.quadraticCurveTo(.2,-5.4,.9,-6.2),u.lineTo(.6,-6.35),u.quadraticCurveTo(-.5,-5.6,-.3,-4.4)},.6,.1));for(let[u,m]of[[-11,-2.6],[-3.5,-3.2],[5.2,-2.6]])e.add("steel",Ue(u,m,.34,-2.24,2.24));e.both("dark",()=>fb(-46,-15)),xg(e,-13.6,7.2,2.35),_g(e,-44,-3.1,20),n.add("bright",Q([[-7.4,.95],[5.6,.95]],26),{wear:0});for(let u=0;u<6;u++)n.add("bright",de(at(-.12,.12,.9,1.05,-7,5,.05),0,0,0,0,0,u*Nn/3),{wear:0});n.add("steel",Q([[5.4,1.2],[8.6,1.2],[9.4,.8]],26),{wear:0}),n.add("steel",de(Q([[0,.5],[3.4,.42],[3.6,.42]],16),1.2,-.3,6.6,0,-Nn/2-.1,-.75).translate(0,0,0)),n.add("poly",new Ea(1,20,14).translate(4.1,-2.9,6.3),{crease:1.2}),s.add("steel",tt([[4.2,-4.4],[12.2,-4.4],[12.2,-9.2],[4.4,-8.8]],2.5,.25)),s.add("poly",tt([[4,-8.6],[12.5,-9],[12.5,-9.9],[4,-9.4]],2.8,.2)),s.both("dark",()=>tt([[5.2,-5.6],[11.4,-5.6],[11.4,-5.9],[5.2,-5.9]],.1,.02,[],1.24));let l=new Yt;l.add(s.done());let h=hi(i,.6,5.1,2);h.position.set(0,-4.1,-8),l.add(h),r.add("poly",tt(u=>{u.moveTo(-8,-.9),u.lineTo(-28,-.7),u.lineTo(-33,-.7),u.lineTo(-33.6,-1.4),u.lineTo(-33.6,-12.6),u.lineTo(-32.6,-13.2),u.lineTo(-30,-12.6),u.quadraticCurveTo(-22,-7.2,-12,-6),u.lineTo(-8,-4.6)},3.6,.7,[u=>{u.moveTo(-17,-3.4),u.lineTo(-29.6,-3.4),u.lineTo(-30,-9.4),u.quadraticCurveTo(-25,-6.4,-17,-5)}],0,5),{crease:.7}),r.add("poly",at(-1.5,1.5,-.5,1.5,13,26,.6)),r.add("grip",at(-1.9,1.9,-13.4,-.4,33.6,35,.4)),r.both("steel",()=>Ue(16,-.5,.9,1.7,2.3));let f=vg(e,i,5.6,-17,9,1),d=n.done(),p=r.done();return t.add(e.done(),d,l,p,f),t.userData={slide:d,mag:l,stock:p,magDir:Ga(0,-.97,-.1),travel:8,muzzle:-78,port:Ga(1.9,.4,-4),sight:5.6,brass:[.6,5.1]},t}function Mg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i),a=u=>zt(-2.5,2.5,-1.9,u,[.3,.3,1.2,1.2]),o=a(2.7);e.add("steel",pe([[-30.4,zt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])],[-30,o],[-6.5,o]]));let c=o.map(([u,m])=>u>1&&m>-.9&&m<2?[1.35,m]:[u,m]);e.add("steel",pe([[-6.5,c],[4,c]])),e.add("steel",pe([[4,o],[11.8,o],[12.2,zt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])]]));for(let u=0;u<5;u++)e.both("dark",()=>tt(m=>{let g=9.6+u*4.1;m.moveTo(g,-.9),m.lineTo(g+2.4,-.9),m.lineTo(g+3.1,.9),m.lineTo(g+.7,.9)},.12,.04,[],2.47)),e.both("steel",()=>tt(m=>{let g=9.45+u*4.1;m.moveTo(g,-1.1),m.lineTo(g+2.65,-1.1),m.lineTo(g+3.45,1.1),m.lineTo(g+.6,1.1)},.24,.07,[m=>{let g=9.7+u*4.1;m.moveTo(g,-.85),m.lineTo(g+2.25,-.85),m.lineTo(g+2.9,.85),m.lineTo(g+.75,.85)}],2.52));e.add("alu",tt(u=>{u.moveTo(30,-1.8),u.lineTo(29,-4.4),u.lineTo(18,-5),u.lineTo(15.5,-6.6),u.lineTo(4,-6.2),u.lineTo(2.4,-5),u.lineTo(-4,-4.5),u.lineTo(-12,-3.8),u.lineTo(-12,-1.8)},4.3,.4,[],0,3));for(let[u,m]of[[-27,-3],[-20,-3.4],[-3,-3.4],[3,-3.2],[10,-2.6]])e.add("steel",Ue(u,m,.5,-2.3,2.3)),e.both("dark",()=>Ue(u,m,.2,2.28,2.33));e.add("steel",Q([[-84,1.5],[-50,1.75],[-49.8,2],[-30,2.1]],36),{wear:0});for(let u=0;u<12;u++)e.add("steel",Q([[-48.4+u*1.4,2.05],[-48.2+u*1.4,2.45],[-47.7+u*1.4,2.45],[-47.5+u*1.4,2.05]],32),{wear:.4});for(let u=0;u<4;u++)e.add("steel",ms(-97+u*3.7,-95.4+u*3.7,zt(-3.1+u*.25,3.1-u*.25,-1.7,1.7,.5),.15));e.add("steel",at(-2.6,2.6,1.25,1.68,-96.6,-84.4,.12)),e.add("steel",at(-2.6,2.6,-1.68,-1.25,-96.6,-84.4,.12)),e.add("dark",Q([[-96.8,.95],[-84.2,.95]],22)),e.add("dark",Q([[-97.04,.75],[-97.02,.75]],24)),e.add("poly",tt(u=>{u.moveTo(-3.6,-4.4),u.quadraticCurveTo(-4.4,-7,-5.6,-9.4),u.quadraticCurveTo(-6.4,-11.6,-6.6,-13.8),u.lineTo(-10.8,-13.2),u.quadraticCurveTo(-10.2,-10,-9,-7.2),u.quadraticCurveTo(-8.6,-5.4,-9.4,-4)},3.2,.8,[],0,5),{crease:.8}),e.both("grip",()=>tt(u=>{u.moveTo(-4.9,-6.4),u.quadraticCurveTo(-6.2,-9.6,-7,-12.8),u.lineTo(-10.2,-12.3),u.quadraticCurveTo(-9.6,-9.6,-8.5,-6.8)},.26,.1,[],1.6,3)),e.add("steel",tt(u=>{u.moveTo(2.8,-5),u.lineTo(2.2,-8.2),u.lineTo(-2.8,-8),u.lineTo(-4.4,-6.4),u.lineTo(-4.4,-4.6)},1.3,.14,[u=>{u.moveTo(2,-5.2),u.lineTo(1.6,-7.6),u.lineTo(-2.6,-7.4),u.lineTo(-3.7,-6.2),u.lineTo(-3.7,-4.8)}])),e.add("steel",tt(u=>{u.moveTo(-1.4,-4.9),u.lineTo(-.3,-5),u.quadraticCurveTo(-.8,-6,-.1,-6.9),u.lineTo(-.5,-7.1),u.quadraticCurveTo(-1.6,-6.2,-1.4,-4.9)},.7,.1)),xg(e,-29.6,11.4,3.1),_g(e,-28,-4.4,26),n.add("bright",Q([[-6.4,1.5],[3.9,1.5]],30),{wear:0}),n.add("steel",at(1.2,4,.5,1.3,-1.6,-.4,.2)),n.add("steel",Ue(-1,.9,.75,3.4,5)),s.add("steel",tt([[5.2,-5.6],[15.6,-6],[15,-15.4],[5,-14.6]],3.3,.3)),s.add("poly",tt([[4.6,-14.2],[15.4,-15],[15.4,-16.2],[4.6,-15.4]],3.7,.25));for(let u=0;u<3;u++)s.both("steel",()=>tt([[6+u*3,-7.2],[7.2+u*3,-7.2],[7+u*3,-13.6],[5.8+u*3,-13.6]],.2,.08,[],1.68));let l=new Yt;l.add(s.done());let h=hi(i,1,9.4,4.4);h.position.set(0,-5.4,-9.2),l.add(h),r.add("alu",pe([[12.2,zt(-1.9,1.9,-1.5,1.6,.6)],[32,zt(-1.7,1.7,-1.4,1.5,.6)]])),r.add("poly",at(-1.7,1.7,1.4,3,16,28,.7)),r.add("alu",tt([[-31,2.4],[-33.6,2.4],[-33.6,-11.4],[-31,-10.6]],3.8,.4)),r.add("alu",tt([[-14,-1.2],[-17,-1.2],[-31.6,-9.6],[-31.6,-7.4]],1.6,.2)),r.add("grip",at(-2.1,2.1,-12,2.8,33.6,36,.6));let f=vg(e,i,6.9,-27,7,1.15),d=n.done(),p=r.done();return t.add(e.done(),d,l,p,f),t.userData={slide:d,mag:l,stock:p,magDir:Ga(0,-.98,-.05),travel:7.5,muzzle:-97,port:Ga(2.8,.6,-1.5),sight:6.9,brass:[1,9.4]},t}function bg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("wood",tt(h=>{h.moveTo(21,-.1),h.quadraticCurveTo(21.8,-.9,20.6,-1.7),h.lineTo(4,-2.5),h.quadraticCurveTo(.5,-2.8,-2,-3.1),h.quadraticCurveTo(-6.4,-3.9,-8.6,-7.2),h.quadraticCurveTo(-10.4,-10.2,-11.2,-13.2),h.quadraticCurveTo(-13.4,-14.4,-15.2,-12.6),h.quadraticCurveTo(-14.8,-8,-12.2,-4),h.quadraticCurveTo(-10.4,-1.1,-7.2,.1),h.quadraticCurveTo(-5.6,.8,-4.2,.85),h.lineTo(-3.6,.1)},2.9,1.05,[],0,7),{crease:1}),e.both("grip2",()=>tt(h=>{h.moveTo(-8.4,-4.4),h.quadraticCurveTo(-10.6,-7.4,-11.7,-11),h.lineTo(-13.6,-10.6),h.quadraticCurveTo(-12.9,-7,-10.6,-3.6)},.2,.08,[],1.38,3)),e.add("gold",new Ea(1,28,18).scale(1.55,1.35,2.3).rotateX(.35).translate(0,-13.4,13.3),{crease:1.4}),e.add("gold",ms(-21.6,-20.2,ln(1.62,32,0,-.75,.68),.25),{crease:.9});for(let h of[-16.4,-9])e.add("gold",Q([[h-.8,.5],[h-.7,.62],[h+.7,.62],[h+.8,.5]],20,0,-2.45));e.add("gold",tt(h=>{h.moveTo(4.6,-2.3),h.quadraticCurveTo(4.6,-5.4,1,-5.7),h.quadraticCurveTo(-3.2,-5.9,-4.6,-3.7),h.lineTo(-7.6,-5.6),h.lineTo(-7.9,-5.1),h.lineTo(-4.4,-2.9),h.lineTo(-3.9,-3.4),h.quadraticCurveTo(-2.8,-5.3,.9,-5.2),h.quadraticCurveTo(4,-4.9,4,-2.3)},.95,.14,[],0,3),{crease:.8}),e.add("steel",tt(h=>{h.moveTo(-.8,-2.6),h.lineTo(.2,-2.6),h.quadraticCurveTo(-.6,-3.7,.4,-4.8),h.lineTo(0,-4.9),h.quadraticCurveTo(-1.4,-3.9,-.8,-2.6)},.4,.08));let a=h=>ln(h,8).map(([f,d])=>[f*Math.cos(Nn/8)-d*Math.sin(Nn/8),f*Math.sin(Nn/8)+d*Math.cos(Nn/8)]);e.add("blue",pe([[-25,a(1.02)],[-24.8,a(1.1)],[-3,a(1.34)],[3.2,a(1.4)],[3.6,a(1.2)]])),e.add("dark",Q([[-25.03,.68],[-25.01,.68]],28)),e.add("bright",Q([[-25.02,.86],[-25.005,.86]],28),{wear:0});for(let h of[-19,-1.6,.4])e.add("gold",pe([[h,a(1.33+(h>-10?.08:-.12))],[h+.35,a(1.33+(h>-10?.08:-.12))]]));e.add("gold",tt([[23.4,.95],[22.2,.95],[22.4,1.5],[23,1.6]],.22,.05)),e.add("blue",at(-.55,.55,1.1,1.75,1.8,2.3,.05)),e.add("blue",at(-.45,.45,.3,.95,3.2,7.4,.15)),e.add("steel",de(Q([[0,.3],[.12,.26]],14),0,1,6,-Nn/2)),e.add("steel",tt(h=>{h.moveTo(4.8,-.5),h.quadraticCurveTo(5.6,-1.2,4.6,-1.9),h.lineTo(-2.4,-2.3),h.quadraticCurveTo(-6,-2.3,-7.4,-1.3),h.quadraticCurveTo(-5.6,-.5,-3,-.3)},.36,.1,[],1.6,3)),e.add("steel",tt(h=>{h.moveTo(1.9,.15),h.lineTo(-.5,.15),h.quadraticCurveTo(-.3,-.7,.7,-.7),h.quadraticCurveTo(1.7,-.7,1.9,.15)},1.1,.14,[],2.1)),e.add("steel",tt(h=>{h.moveTo(4.5,-.9),h.lineTo(1.6,-.75),h.lineTo(1.6,-.95),h.lineTo(4.1,-1.35)},.3,.06,[],1.95));for(let[h,f]of[[-4.2,-1.2],[5.6,-1.3],[1.6,-1.5]])e.add("bright",Ue(h,f,.24,1.74,1.86),{wear:0});r.add("steel",tt(h=>{h.moveTo(.35,0),h.lineTo(-1.9,0),h.lineTo(-1.9,.3),h.lineTo(-.7,.4),h.quadraticCurveTo(-.5,1.6,-.1,2.6),h.lineTo(.3,2.5),h.quadraticCurveTo(.1,1.2,.5,.3)},.9,.1));let o=r.done();o.position.set(2.1,.15,-2.1),n.add("steel",tt(h=>{h.moveTo(.5,-.4),h.quadraticCurveTo(.9,.6,.1,1.5),h.quadraticCurveTo(-.5,2.4,.4,3),h.lineTo(1.7,3),h.lineTo(1.7,3.4),h.lineTo(.2,3.5),h.quadraticCurveTo(-1.5,2.8,-.9,1.3),h.quadraticCurveTo(-.5,.4,-.7,-.4),h.quadraticCurveTo(-.1,-.8,.5,-.4)},.5,.12,[],0,3),{crease:.8}),n.add("steel",tt([[.1,4],[1.7,4],[1.7,4.35],[.1,4.35]],.6,.08)),n.add("steel",de(Q([[0,.2],[1.35,.2],[1.4,.36],[2.1,.36]],14),0,3,-.7,-Nn/2)),n.add("dark",tt([[.4,3.42],[2.1,3.55],[2.5,3.7],[2.1,3.9],[.4,4]],.55,.08)),n.add("bright",Ue(0,0,.36,.25,.42),{wear:0});let c=n.done();c.position.set(2.05,-.9,2.3),s.add("wood",Q([[-23,.3],[-3,.26]],14,0,0),{crease:1}),s.add("gold",Q([[-24.6,.3],[-24.4,.42],[-23.2,.42],[-22.8,.3]],16));let l=s.done();return l.position.set(0,-2.45,0),t.add(e.done(),o,c,l),t.userData={slide:c,mag:l,friz:o,flint:!0,magDir:Ga(0,0,-1),travel:0,muzzle:-26,port:Ga(2.1,.6,-1.3),sight:1.72,brass:null},t}function Pf(i){let t=new Bt(i),e=l=>2.95*Math.sqrt(Math.max(.02,1-(l/4.15)**2)),n=[],s=64,r=40;for(let l=0;l<=r;l++){let h=-3.95+l/r*7.7,f=Math.abs((h+4)/1.28%1-.5)*2;n.push([h,Array.from({length:s},(d,p)=>{let u=p/s*Nn*2,m=Math.abs(p/s*8%1-.5)*2,g=Math.max(0,(Math.max(f,m)-.74)/.26),x=e(h)-(Math.abs(h)<3.5?g*.34:0);return[Math.cos(u)*x,Math.sin(u)*x]})])}t.add("olive",pe(n),{crease:.55}),t.add("steel",Q([[3.5,1.35],[3.9,1.35],[4,1.15],[5.4,1.15],[5.6,.95]],24)),t.add("steel",at(-.62,.62,-.9,1.5,5.3,6.3,.12));let a=t.done();a.children.forEach(l=>l.geometry.rotateX(-Nn/2));let o=new Bt(i);o.add("olive",tt(l=>{l.moveTo(-1.5,6.3),l.lineTo(1.4,6.3),l.quadraticCurveTo(2.4,6.1,2.7,4.8),l.lineTo(3.55,1.2),l.quadraticCurveTo(3.75,-.6,3.3,-2.2),l.lineTo(3.05,-2.2),l.quadraticCurveTo(3.45,-.6,3.25,1.1),l.lineTo(2.4,4.6),l.quadraticCurveTo(2.1,5.8,1.3,5.95),l.lineTo(-1.5,5.95)},1.1,.08),{crease:.7}),o.add("steel",Ue(.5,5.5,.14,-1.6,1.4)),o.add("bright",new ko(1.25,.13,10,36).rotateY(Nn/2-.5).translate(-2.3,4.6,.6),{crease:1.4,wear:0});let c=new Yt;return c.add(a,o.done()),c}var Nn,Ga,fb,If=sn(()=>{Un();Hr();Wr();Nn=Math.PI,Ga=(i,t,e)=>new O(i,t,e);fb=(i,t)=>at(2.14,2.24,-1.3,-1.15,i,t,.02)});function Sg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("blue",Q([[-22,.72],[-21.8,.8],[-1.2,.95],[-.9,1.05]],30,0,.75)),e.add("dark",Q([[-22.04,.5],[-22.02,.5]],22,0,.75)),e.add("blue",Q([[-19.5,.5],[-19.3,.56],[-1,.56]],18,.35,-.62)),e.add("blue",tt([[21.4,1.5],[18.6,1.5],[19.2,2.3],[20.6,2.5]],.28,.06)),e.add("steel",tt(f=>{f.moveTo(1.4,2.15),f.lineTo(-7.2,2.3),f.lineTo(-8.4,1.3),f.lineTo(-8.2,-1.2),f.lineTo(-6.6,-2.6),f.lineTo(1.4,-2.2)},1.7,.22,[f=>{f.moveTo(.4,1.5),f.lineTo(-5.4,1.5),f.lineTo(-5.4,-1.75),f.lineTo(.4,-1.75)}],0,3)),e.add("steel",at(-.22,.22,2.2,2.42,0,7.4,.04)),e.add("gold",tt(f=>{f.moveTo(.6,-2),f.quadraticCurveTo(.8,-5,-2.4,-5.2),f.quadraticCurveTo(-5.4,-5.2,-5.8,-2.6),f.lineTo(-5.2,-2.6),f.quadraticCurveTo(-5,-4.7,-2.4,-4.7),f.quadraticCurveTo(.2,-4.6,.1,-2)},.8,.1,[],0,3),{crease:.8}),e.add("steel",tt(f=>{f.moveTo(-2.4,-2.2),f.lineTo(-1.4,-2.2),f.quadraticCurveTo(-2.1,-3.2,-1.3,-4.2),f.lineTo(-1.7,-4.3),f.quadraticCurveTo(-3,-3.3,-2.4,-2.2)},.45,.08)),e.add("wood",tt(f=>{f.moveTo(-6,-2.1),f.quadraticCurveTo(-6.6,-4.6,-8.2,-7),f.quadraticCurveTo(-9.4,-9,-9.6,-11.2),f.quadraticCurveTo(-12.2,-12.2,-14,-10.6),f.quadraticCurveTo(-13,-7,-11,-4.2),f.quadraticCurveTo(-9.4,-2,-9,.2),f.lineTo(-7.6,.6)},2.7,.85,[],0,6),{crease:1}),e.add("gold",tt(f=>{f.moveTo(-8.6,.9),f.quadraticCurveTo(-9.6,-1.6,-11.4,-4),f.quadraticCurveTo(-13.4,-7,-14.4,-10.8),f.lineTo(-13.8,-10.8),f.quadraticCurveTo(-12.8,-7,-10.8,-4),f.quadraticCurveTo(-8.8,-1.4,-8,.8)},1.3,.14,[],0,3),{crease:.8}),e.both("gold",()=>Ue(9.6,-5.6,.55,1.3,1.48));let a=2.05,o=Array.from({length:72},(f,d)=>{let p=d/72*qr*2,u=Math.max(0,Math.cos(p*6))**6*.42;return[Math.cos(p)*(a-u),Math.sin(p)*(a-u)]});n.add("blue",pe([[-.2,ln(a-.2,72)],[.1,o],[3.2,o],[3.4,ln(a,72)],[5.2,ln(a,72)],[5.3,ln(a-.15,72)]]),{crease:.4,wear:.5});for(let f=0;f<6;f++){let d=(f+.5)/6*qr*2;n.add("dark",Q([[-.25,.5],[-.22,.5]],16,Math.cos(d)*1.32,Math.sin(d)*1.32)),n.add("brass",Q([[5.25,.56],[5.42,.56]],16,Math.cos(d)*1.32,Math.sin(d)*1.32))}let c=n.done();c.position.y=-.1,s.add("steel",tt(f=>{f.moveTo(-.3,-.6),f.lineTo(.5,-.2),f.quadraticCurveTo(.2,1.4,.7,2.2),f.lineTo(.2,2.5),f.quadraticCurveTo(-1.4,2.6,-2.2,3.3),f.lineTo(-2.4,2.8),f.quadraticCurveTo(-1.4,1.8,-.8,1.4),f.quadraticCurveTo(-.7,.3,-.9,-.4)},.6,.12,[],0,3));let l=s.done();l.position.set(0,.9,8.1),r.add("dark",at(-.01,.01,-.01,.01,0,.02,.001));let h=r.done();return t.add(e.done(),c,l,h),t.userData={slide:l,mag:h,cyl:c,revolver:!0,magDir:fr(0,0,0),travel:0,muzzle:-23,port:fr(1,0,2),sight:2.5,brass:null},t}function wg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("alu",pe([[-34,zt(-1,1,-1.4,.2,.3)],[6,zt(-1.3,1.3,-1.8,.2,.3)]])),e.both("alu",()=>at(.25,.75,.1,.55,-33,2,.08)),e.add("poly",tt(m=>{m.moveTo(28,-1.2),m.lineTo(26,-4.4),m.lineTo(10,-4.8),m.lineTo(7,-3.4),m.lineTo(-2,-3.6),m.lineTo(-10,-3),m.lineTo(-10,-.4),m.lineTo(0,-.6)},3.4,.6,[m=>{m.moveTo(23,-2.2),m.lineTo(12,-2.4),m.lineTo(12.6,-3.6),m.lineTo(22,-3.5)}],0,4),{crease:.7}),e.add("poly",tt(m=>{m.moveTo(-2,-3.2),m.quadraticCurveTo(-3,-6,-4.2,-8.4),m.lineTo(-4.8,-12),m.lineTo(-8.6,-11.4),m.quadraticCurveTo(-8,-8,-7,-5.6),m.lineTo(-7.6,-3)},2.8,.75,[],0,5),{crease:.8}),e.add("steel",tt(m=>{m.moveTo(3,-3.6),m.lineTo(2.6,-6.4),m.lineTo(-1.6,-6.4),m.lineTo(-3,-5),m.lineTo(-3,-3.4)},1,.12,[m=>{m.moveTo(2.4,-3.7),m.lineTo(2.1,-5.9),m.lineTo(-1.4,-5.9),m.lineTo(-2.4,-4.8),m.lineTo(-2.4,-3.6)}])),e.add("steel",tt(m=>{m.moveTo(0,-3.6),m.lineTo(.8,-3.7),m.quadraticCurveTo(.3,-4.7,1,-5.6),m.lineTo(.7,-5.7),m.quadraticCurveTo(-.4,-4.9,0,-3.6)},.5,.09)),n.add("alu",at(-3.2,3.2,-1.6,.6,-36.5,-33.2,.4));let a=m=>{let g=[];for(let _=0;_<=10;_++){let w=_/10;g.push([3+w*21,-35+w*w*13])}let x=[];for(let _=0;_<10;_++){let[w,b]=g[_],[T,M]=g[_+1];x.push(de(at(-Math.hypot(T-w,M-b)/2-.1,Math.hypot(T-w,M-b)/2+.1,m,m+.55-_*.012,-.95+_*.03,.95-_*.03,.12),(w+T)/2,0,(b+M)/2,0,-Math.atan2(M-b,T-w)))}return x};for(let m of[-1.35,-.2])for(let g=0;g<10;g++)n.both("poly",()=>a(m)[g]);n.both("steel",()=>de(Q([[-.8,2.3],[-.7,2.6],[-.35,2.6],[-.2,2.1],[.2,2.1],[.35,2.6],[.7,2.6],[.8,2.3]],34),24,-.4,-21.8,qr/2)),n.both("dark",()=>de(Q([[-.9,.7],[.9,.7]],16),24,-.4,-21.8,qr/2));let o=new Yt,c=new dn({color:1315086,roughness:.7}),l=m=>{let g=new oe(new Ds(.11,.11,1,6),c);g.userData.x=m,g.frustumCulled=!1,o.add(g)};l(-1),l(1),s.add("dark",Q([[-32,.28],[-3,.28]],10,0,.62),{crease:1}),s.add("bright",Q([[-36,.02],[-33.4,.42],[-32,.3]],8,0,.62));for(let m=0;m<3;m++)s.add("red",de(at(-.04,.04,.25,1.35,-7,-3.6,.02),0,0,0,0,0,m*qr*2/3).translate(0,.62,0));let h=s.done();pb(e,-16,4,2.7),e.add("alu",at(-.6,.6,.1,2.3,-15,-13,.1)),e.add("alu",at(-.6,.6,.1,2.3,1,3,.1)),r.add("alu",Q([[-12,2],[-11.8,2.2],[-6,2.2],[-5.8,1.7],[-2.5,1.7],[-2.3,1.9],[0,1.9],[.2,1.75]],36,0,5.6,!1)),r.add("alu",at(-1.3,1.3,2.9,4.2,-8.5,-3.5,.2)),r.add("dark",Q([[-11.4,1.9],[-11.38,1.9]],30,0,5.6));let f=new oe(new tr(1.6,30),i.lens);f.position.set(0,5.6,-.3);let d=new Bt(i);d.add("poly",tt(m=>{m.moveTo(-9,-.6),m.lineTo(-29,-.4),m.lineTo(-30,-1.2),m.lineTo(-30,-11),m.lineTo(-28,-11.4),m.quadraticCurveTo(-20,-5.4,-9,-4.2)},3.2,.7,[],0,4),{crease:.7});let p=d.done(),u=new Yt;return t.add(e.done(),n.done(),r.done(),f,h,o,p,u),t.userData={slide:u,mag:h,stock:p,str:o,bow:!0,magDir:fr(0,.3,1),travel:0,muzzle:-36,port:fr(0,0,0),sight:5.6,brass:null},t}function pb(i,t,e,n){i.add("alu",pe([[t,zt(-.8,.8,n-.5,n,.03)],[e,zt(-.8,.8,n-.5,n,.03)]]));for(let s=t+.1;s<e-.6;s+=1)i.add("alu",ms(s,s+.52,zt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function Lf(i){let t=new Bt(i);t.add("olive",Q([[-20,.3],[-18.5,1.6],[-14,3.4],[-8,3.7],[-3,3.4],[2,1.9],[3,1.8]],28)),t.add("steel",Q([[3,1.8],[16,1.8],[16.4,1.5]],24)),t.add("gold",Q([[-3.1,3.46],[-2.5,3.4]],28));for(let e=0;e<4;e++)t.add("steel",de(tt([[-9,1.6],[-16,1.6],[-17.5,4.6],[-15,4.8]],.2,.04),0,0,0,0,0,e*qr/2+qr/4));return t.add("dark",Q([[16.42,1.2],[16.44,1.2]],18)),t.done()}function Tg(i){let t=new Yt,e=new Bt(i),n=new Bt(i);e.add("olive",Q([[-42,3.3],[-41.6,3.7],[-39,3.7],[-38.6,3.2],[-10,3.2],[22,3.2],[22.4,3.7],[27,4.6],[30,5.4],[30.3,5.2]],44,0,0,!1),{crease:.5}),e.add("dark",Q([[-41,3.05],[-40.9,3.05]],34)),e.add("steel",Q([[-34,3.3],[-33.8,3.45],[-32.6,3.45],[-32.4,3.3]],40)),e.add("wood",Q([[-18,3.3],[-17.6,3.9],[0,3.9],[.4,3.3]],40),{crease:.9}),e.add("gold",Q([[2.2,3.28],[2.9,3.28]],40));for(let[c,l]of[[-14,0],[2,1]])e.add("alu",at(-1.1,1.1,-4.4,-2.9,c-1.5,c+3.2,.2)),e.add("poly",de(tt(h=>{h.moveTo(1.6,0),h.quadraticCurveTo(.6,-3.4,-.3,-6.4),h.lineTo(-.7,-8.6),h.lineTo(-3.9,-8.2),h.quadraticCurveTo(-3.4,-4.4,-2.4,0)},2.7,.7,[],0,5),0,-4.2,c),{crease:.8}),l&&(e.add("steel",de(tt(h=>{h.moveTo(6,0),h.lineTo(5.4,-3),h.lineTo(1.6,-3),h.lineTo(1.4,0)},.8,.1,[h=>{h.moveTo(5.4,-.2),h.lineTo(5,-2.5),h.lineTo(2,-2.5),h.lineTo(1.9,-.2)}]),0,-4.3,c)),e.add("steel",de(tt([[3.8,0],[3.2,0],[3.4,-1.8],[3.8,-1.9]],.5,.08),0,-4.3,c)));n.add("alu",at(-4.9,-3,-.4,.8,-9,-4,.15)),n.add("alu",Q([[-11,1.35],[-10.8,1.55],[-7.6,1.55],[-7.4,1.2],[0,1.2],[.2,1.45],[2.4,1.45],[2.6,1.3]],32,-4.6,2.2,!1)),n.add("dark",Q([[-10.6,1.3],[-10.58,1.3]],26,-4.6,2.2)),n.add("alu",at(-5.2,-3.9,.6,1.4,-8,-3,.15));let s=new oe(new tr(1.2,26),i.lens);s.position.set(-4.6,2.2,2.2);let r=new Yt,a=Lf(i);a.position.z=-36,r.add(a);let o=new Yt;return t.add(e.done(),n.done(),s,o,r),t.userData={slide:o,mag:r,rocket:!0,magDir:fr(0,0,-1),travel:0,muzzle:-44,port:fr(0,0,0),sight:2.2,brass:null},t}function Ag(i){let t=new Yt,e=new Bt(i);e.add("bright",tt(r=>{r.moveTo(0,1.55),r.lineTo(9.5,1.6),r.quadraticCurveTo(14.6,1.1,18.4,-.5),r.quadraticCurveTo(14,-1.6,9,-1.7),r.lineTo(0,-1.6)},.44,.2,[],0,2),{wear:.5}),e.add("steel",tt([[.4,1.62],[9.6,1.62],[13.4,1.05],[12.4,.7],[.4,.75]],.5,.06)),e.both("dark",()=>tt([[1,.4],[10,.4],[10.6,.1],[1,-.05]],.06,.02,[],.23));for(let r=0;r<9;r++)e.add("steel",tt([[.8+r*.75,1.5],[1.3+r*.75,2],[1.45+r*.75,1.5]],.36,.04));e.add("steel",ms(0,.75,zt(-.6,.6,-2.8,2.5,.35),.12)),e.add("grip",pe([[.7,ln(1.25,26,0,0,1.3)],[3,ln(1.42,26,0,0,1.3)],[6,ln(1.25,26,0,0,1.28)],[9,ln(1.4,26,0,0,1.3)],[11.6,ln(1.3,26,0,0,1.3)]]),{crease:.9}),e.add("steel",Q([[11.6,1.5],[12.6,1.6],[13.2,1.1]],24));let n=new Yt,s=new Yt;return t.add(e.done(),n,s),t.userData={slide:n,mag:s,knife:!0,magDir:fr(0,0,0),travel:0,muzzle:-18,port:fr(0,0,0),sight:0,brass:null},t}function Eg(i){let t=new Bt(i);t.add("alu",Q([[-31,2],[-30.7,2.25],[-14.5,2.25],[-14,2.5],[-9.6,2.5],[-9.2,2.2]],36,0,-4.6,!1)),t.add("dark",Q([[-30,1.85],[-29.9,1.85]],28,0,-4.6)),t.add("gold",Q([[-29.6,.2],[-28,1.4],[-26,1.8]],24,0,-4.6));for(let e=0;e<5;e++)t.add("poly",Q([[-28+e*2.4,2.25],[-27.8+e*2.4,2.55],[-26.4+e*2.4,2.55],[-26.2+e*2.4,2.25]],34,0,-4.6));return t.add("alu",at(-1.2,1.2,-3,-1.9,-29,-10,.2)),t.add("steel",tt(e=>{e.moveTo(11.5,-6.4),e.lineTo(11,-9),e.lineTo(7.6,-8.8),e.lineTo(7.4,-6)},.8,.1,[e=>{e.moveTo(10.9,-6.6),e.lineTo(10.5,-8.5),e.lineTo(8.1,-8.4),e.lineTo(8,-6.3)}])),t.done()}function Df(i){let t=new Bt(i);return t.add("gold",Q([[-4.4,.3],[-3.4,1.5],[-1.2,1.95],[-.8,2]],26)),t.add("steel",Q([[-.8,2],[3.4,2],[3.6,1.7]],26)),t.done()}var qr,fr,Uf=sn(()=>{Un();Hr();Wr();qr=Math.PI,fr=(i,t,e)=>new O(i,t,e)});function Cg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i),a=new Bt(i),o=27.5,c=(m,g)=>tt([[0,-m/2],[o,-m/2],[o,m/2],[0,m/2]],.22,.06,g?[0,1,2,3,4].map(x=>dr(1.6+x*5.1,5.4+x*5.1,-.42,.42)):[],1.86,2);for(let m=0;m<8;m++)e.add("steel",de(c(1.6,m!==6&&m!==2),0,0,-13.5,0,0,m*Xr/4),{wear:1.2});e.add("steel",tt([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],1.75)),e.add("steel",tt([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],-1.75)),e.add("steel",at(-1.86,1.86,1.72,1.96,-44.2,-41,.05)),e.add("steel",de(at(-1.86,1.86,-.12,.12,-2.4,2.4,.05),0,0,0,.98).translate(0,0,-42.9)),e.add("steel",at(-1.86,1.86,-1.96,-1.74,-41.8,-41,.05)),e.add("steel",Q([[-43.4,.72],[-43.2,.8],[-14,.95]],26),fl),e.add("dark",Q([[-43.44,.4],[-43.42,.4]],18));let l=(m,g)=>{let x=[[-m,-1.7],[m,-1.7]];for(let _=0;_<=12;_++){let w=_/12*Xr;x.push([Math.cos(w)*m,g+Math.sin(w)*m])}return x};e.add("steel",pe([[-13.8,l(1.9,.1)],[9.4,l(1.9,.1)],[10.2,l(1.6,0)]]),{wear:1.3}),e.add("dark",at(-.85,.95,1.9,2.02,-9.4,-3.9,.02));for(let m of[-1,1])e.add("steel",at(m<0?-1.15:.95,m<0?-.95:1.15,1.8,2.08,-9.7,-3.6,.05));e.add("steel",Ue(-13.4,-1.2,.42,-2.25,2.25)),e.add("steel",at(-1,1,1.2,2.35,8.6,10.4,.25));for(let m=0;m<3;m++)e.add("steel",at(-1.94,1.94,-1.2,-1.05,.5+m*2.6,1.6+m*2.6,.04));e.add("steel",at(-1,1,1.9,2.3,-1.6,1.4,.12)),e.add("steel",tt([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],-.52)),e.add("steel",tt([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],.52)),e.add("steel",at(-.8,.8,2.2,2.9,-.5,-.2,.05)),e.add("steel",at(-.7,.7,1.9,2.4,-39.6,-37.6,.1)),e.add("steel",Q([[-38.8,.13],[-38.4,.13]],10,0,3.1)),e.add("steel",at(-.13,.13,2.3,3.22,-38.8,-38.5,.03));{let m=Q([[-39.3,1],[-38,1]],26,0,3,!1),g=Q([[-39.3,.84],[-38,.84]],26,0,3,!1);g.index||g.scale(1,1,1),e.add("steel",m,fl),e.add("dark",g,fl)}r.add("wood",pe([[-10.6,zt(-1.9,1.9,-4.6,-1.3,.55)],[-9.6,zt(-2.2,2.2,-5,-1.2,.7)],[3,zt(-2.2,2.2,-5,-1.2,.8)],[7,zt(-2,2,-5.4,-1.3,1)]]),{crease:.9}),a.add("wood",tt(m=>{m.moveTo(-6,-1.2),m.quadraticCurveTo(-11,-1.5,-13.6,-3.1),m.lineTo(-37.5,-5.4),m.lineTo(-38.4,-17.2),m.quadraticCurveTo(-24,-11.2,-13.6,-8.9),m.quadraticCurveTo(-9.6,-8.2,-6,-5.3)},4,1.2,[],0,6),{crease:1}),a.add("steel",tt([[-37.4,-5.2],[-38.5,-5.2],[-39.4,-17.4],[-38.2,-17.4]],3.6,.15)),e.add("steel",tt(m=>{m.moveTo(6,-4.8),m.quadraticCurveTo(5.4,-7.9,1.6,-7.9),m.quadraticCurveTo(-3.4,-7.8,-5,-5.2),m.lineTo(-4.2,-4.9),m.quadraticCurveTo(-2.8,-7.3,1.5,-7.4),m.quadraticCurveTo(4.8,-7.4,5.3,-4.8)},1.3,.1)),e.add("steel",tt(m=>{m.moveTo(.4,-4.8),m.lineTo(1.3,-4.8),m.quadraticCurveTo(.7,-5.9,1.4,-6.9),m.lineTo(1,-7),m.quadraticCurveTo(0,-5.9,.4,-4.8)},.6,.1)),e.add("steel",tt([[9.8,-4.6],[4.4,-4.6],[4.4,-5.3],[9.8,-5.3]],4.2,.15)),n.add("bright",at(-.8,.9,1.6,1.95,-9.2,-4.2,.08),fl),n.add("steel",Ue(-8.6,.1,.36,1.6,3.4)),n.add("steel",Ue(-8.6,.1,.62,3.3,4.3),{crease:.8});let h=-9.6;s.add("steel",Q([[-9.9,6.9],[-9.6,7.35],[-4.9,7.35],[-4.6,6.9]],56,0,h),{crease:.4,wear:1.4}),s.add("steel",Q([[-10.35,5.6],[-10.2,5.9],[-9.7,5.9]],48,0,h)),s.add("steel",Q([[-10.9,1.1],[-10.7,1.4],[-10.2,1.4]],28,0,h)),s.add("bright",Q([[-11.1,.5],[-10.8,.6]],20,0,h));for(let m=0;m<6;m++)s.add("steel",de(at(-.35,.35,1.9,5.3,-10.42,-10.1,.1),0,0,0,0,0,m*Xr/3).translate(0,h,0));s.add("steel",Q([[-4.7,4.4],[-4.35,4.4],[-4.2,4]],44,0,h)),s.add("steel",tt([[9,-3.4],[5.4,-3.4],[5.4,-1.2],[9,-1.2]],2.6,.15)),s.add("steel",de(at(-.5,.5,-.12,.12,-2.6,2.6,.05),0,h-7.4,-7.2));let f=new Yt;f.add(s.done());let d=hi(i,.49,2.5,.9);d.position.set(0,-.95,-7.2),f.add(d);let p=n.done(),u=a.done();return t.add(e.done(),r.done(),p,f,u),t.userData={slide:p,mag:f,stock:u,magDir:su(0,-1,0),travel:5.6,muzzle:-45,port:su(.2,2.2,-6.6),sight:3.22,brass:[.49,2.5]},t}function Rg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("steel",Q([[-60,.82],[-34,.95],[-33.6,1.25],[-20,1.4]],30),fl),e.add("steel",Q([[-68.4,1.45],[-68,1.55],[-62,1.15],[-60.6,1.1],[-60.2,1.3],[-59,1.3],[-58.8,.9]],30));for(let l=0;l<5;l++)e.add("dark",de(at(-.16,.16,1.18,1.48,-67.2,-62.8,.02),0,0,0,0,0,l*Xr*.4));e.add("dark",Q([[-68.45,1],[-68.42,1]],22)),e.add("steel",Q([[-50,.95],[-49.6,1.1],[-21,1.1]],26,0,-2.6)),e.add("steel",tt([[51,1.1],[47.6,1.1],[47.2,-3.8],[51,-3.8]],2,.25)),e.add("steel",Q([[-52.4,.55],[-50.6,.75],[-50.2,.75]],20,0,-2.6));for(let l=0;l<7;l++)e.add("dark",at(-1.13,1.13,-2.75,-2.45,-44+l*3.2,-42.4+l*3.2,.05));for(let l of[-1,1])e.add("steel",de(Q([[0,.5],[2,.62],[17,.45],[17.4,.62],[21.5,.55]],14),l*1.75,-3.6,-45.8,.03,-l*.012)),e.add("steel",de(at(-.8,.8,-.18,.18,21,23.4,.08),l*1.6,-4.3,-45.8,.03));e.add("steel",at(-2.2,2.2,-4.2,-2.6,-46.6,-44.8,.25)),e.add("steel",at(-.75,.75,.6,2.4,-57.6,-55.6,.15)),e.add("steel",at(-.14,.14,2.3,4.2,-56.8,-56.4,.04));for(let l of[-1,1])e.add("steel",tt([[57.4,2.3],[55.8,2.3],[55.9,4.3],[56.6,4.75],[57.3,4.3]],.2,.05,[],l*.72));e.add("steel",at(-1.1,1.1,2.6,3.2,-9.4,-3.4,.15)),e.add("steel",tt([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],-.52)),e.add("steel",tt([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],.52)),e.add("steel",at(-.88,.88,3.1,3.9,-4.7,-4.3,.05)),e.add("steel",pe([[-21,zt(-2,2,-3.6,1.2,.35)],[8.6,zt(-2,2,-3.6,1.2,.35)],[9.2,zt(-1.8,1.8,-3.3,1,.35)]]),{wear:1.4}),e.add("steel",pe([[-20,zt(-1.9,1.9,1.2,2,[0,0,.5,.5])],[-16.5,zt(-2,2,1.2,2.75,[0,0,.6,.6])],[2.6,zt(-2,2,1.2,2.7,[0,0,.6,.6])],[8.4,zt(-1.8,1.8,1.1,2,[0,0,.6,.6])]]));for(let l of[-1.1,0,1.1])e.add("steel",at(l-.16,l+.16,2.68,2.9,-15.6,-10.4,.06));e.both("steel",()=>tt([[14.8,-1.9],[-5.4,-1.9],[-5.4,-2.5],[14.8,-2.5]],.16,.06,[],2.02));for(let l of[-18.6,-11,-2.4,5.8])for(let h of[-.6,-3])e.add("steel",Ue(l,h,.24,-2.1,2.1));e.add("steel",at(-3.4,3.4,0,1.25,-14.4,-9.4,.2)),e.add("dark",at(-3.45,3.45,.3,1,-13.9,-9.9,.03)),e.add("steel",de(Q([[-.2,.34],[5.2,.34]],14),-2,1.4,-24.2,-Xr/2,0,.35)),e.add("poly",de(Q([[-6,.7],[-5.6,.95],[5.6,.95],[6,.7]],22),-3.9,6.4,-24.6),{crease:.8}),e.add("steel",Q([[-26,1.5],[-25.6,1.75],[-22.6,1.75],[-22.2,1.5]],30)),e.add("poly",tt(l=>{l.moveTo(-2.2,-3.4),l.quadraticCurveTo(-3,-6.6,-4.4,-11.6),l.lineTo(-7.9,-10.9),l.quadraticCurveTo(-6.6,-6.4,-6.8,-3.4)},2.5,.6,[],0,5),{crease:.8}),e.add("steel",tt(l=>{l.moveTo(4.2,-3.5),l.lineTo(3.8,-6.4),l.lineTo(-2.4,-6.4),l.lineTo(-2.9,-3.5)},1.2,.12,[l=>{l.moveTo(3.6,-3.7),l.lineTo(3.3,-5.9),l.lineTo(-2,-5.9),l.lineTo(-2.3,-3.7)}])),e.add("steel",tt(l=>{l.moveTo(.1,-3.4),l.lineTo(1,-3.4),l.quadraticCurveTo(.5,-4.5,1.1,-5.5),l.lineTo(.7,-5.6),l.quadraticCurveTo(-.3,-4.5,.1,-3.4)},.6,.1)),r.add("wood",tt(l=>{l.moveTo(-8.8,.8),l.lineTo(-33,-.2),l.lineTo(-34,-1),l.lineTo(-34.4,-12.6),l.lineTo(-32.6,-13.2),l.quadraticCurveTo(-22,-7.6,-8.8,-3.4)},3.4,.7,[l=>{l.moveTo(-15.6,-1.7),l.lineTo(-28.6,-2.2),l.lineTo(-28.8,-7.8),l.quadraticCurveTo(-22,-5,-15.6,-3.8)}],0,5),{crease:.8}),r.add("steel",tt([[-33.8,-.6],[-34.8,-.6],[-35.2,-12.8],[-34.2,-12.8]],3.2,.12)),n.add("steel",at(1.95,2.5,-1.5,-.7,-9.6,-7.2,.12)),n.add("steel",Ue(-8.4,-1.1,.42,2.3,4.6)),n.add("steel",Ue(-8.4,-1.1,.62,4.4,5)),s.add("olive",at(-3.6,3.4,-15.6,-4.4,-18.6,-4.2,.45),{wear:1.4});for(let l of[-15.2,-11.4,-7.6])s.both("olive",()=>tt([[-l-1.2,-14.4],[-l+1.2,-14.4],[-l+1.2,-6],[-l-1.2,-6]],.26,.1,[],3.52));for(let l of[-7.4,-10,-12.6])s.add("olive",at(-2.8,2.6,l-.5,l+.5,-4.35,-4,.12));s.add("olive",at(-3.8,3.6,-5.1,-4,-18.9,-3.9,.25)),s.add("steel",at(-.7,.7,-6.4,-4.6,-4.1,-3.7,.1)),s.add("steel",at(-1.2,1.2,-4.2,-3.4,-17,-6,.1));let a=new Yt;a.add(s.done());for(let l=0;l<9;l++){let h=l/8,f=hi(i,.62,5.2,1.5);f.position.set(3+1.55*Math.sin(h*Xr*.92),-4.6+h*5.2,-9.3),f.rotation.z=h,a.add(f);let d=new oe(new Ds(.7,.7,1.5,14,1,!0),i.steel);d.rotation.x=Xr/2,d.position.copy(f.position),d.position.z-=2.6,a.add(d)}let o=n.done(),c=r.done();return t.add(e.done(),o,a,c),t.userData={slide:o,mag:a,stock:c,magDir:su(.12,-1,0),travel:7.5,muzzle:-68.6,port:su(-2.2,.2,-11),sight:4.3,brass:[.62,5.2]},t}var Xr,su,fl,Pg=sn(()=>{Un();Hr();Wr();Xr=Math.PI,su=(i,t,e)=>new O(i,t,e),fl={wear:0}});function Ff(i,t,e,n,s=27){let r=c=>{let l=c*e;return[0,-3.4-Math.sin(l)*s,-9.4-(1-Math.cos(l))*s,l]},a=(c,l,h)=>{let[,f,d,p]=r(c);return zt(-l,l,-h,h,.35).map(([u,m])=>[u,f-m*Math.sin(p),d+m*Math.cos(p)])};i.add(t,Nf(Array.from({length:13},(c,l)=>a(l/12,n,3.2))),{crease:.4,wear:1.5});let o=Math.round(e*14);for(let c=0;c<o;c++){let l=.16+c*.74/o,h=.5/(e*s);i.add(t,Nf([a(l,n+.02,3),a(l+h*.4,n+.16,2.8),a(l+h*1.1,n+.16,2.8),a(l+h*1.5,n+.02,3)]))}i.add(t,Nf([a(.955,n+.1,3.3),a(.965,n+.24,3.5),a(1,n+.24,3.5),a(1.004,n+.1,3.3)]))}function Ig(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("steel",Q([[-52,.74],[-37,.78],[-36.8,.88],[-13,1.05]],28),pl),e.add("steel",Q([[-55.6,.98],[-55.3,1.08],[-52.2,1.08],[-51.9,.9]],28)),e.add("steel",de(at(-.9,.9,-.25,.25,-1.2,1.2,.1),0,-.85,-55.2,.42)),e.add("dark",Q([[-55.66,.5],[-55.62,.5]],20)),e.add("steel",Q([[-52.8,.22],[-14,.22]],10,0,-1.5),pl),e.add("steel",at(-.85,.85,-1.1,1.25,-50.4,-47.2,.18)),e.add("steel",tt([[49.9,1.1],[47.7,1.1],[48.1,3.1],[49.5,3.1]],1,.12)),e.add("steel",Q([[-48.95,.13],[-48.55,.13]],10,0,4)),e.add("steel",at(-.12,.12,3,4.15,-48.9,-48.6,.03));for(let p of[-1,1])e.add("steel",tt([[49.4,3],[48.2,3],[48.3,4.4],[48.8,4.75],[49.3,4.4]],.18,.05,[],p*.62));e.add("steel",tt([[37.6,2.9],[35.2,3.1],[33.6,-1],[36.6,-1]],1.7,.25)),e.add("steel",Q([[-34.6,.95],[-34.2,1.05],[-31.4,1.05]],24,0,2.15));for(let p=0;p<4;p++)for(let u of[-1,1])e.add("dark",Ue(-34+p*.75,2.4,.16,u<0?-1.08:1,u<0?-1:1.08,10));e.add("steel",at(-1.35,1.35,-1.2,2.9,-13.4,-8.2,.25)),e.add("steel",tt([[13,2.7],[6.6,3],[6.6,3.45],[12.6,3.35]],1.5,.08)),e.add("steel",at(-1,1,3,3.4,-10.6,-9.4,.12));for(let p of[-1,1])e.add("steel",at(p<0?-.8:.28,p<0?-.28:.8,3.3,4.2,-7,-6.65,.04));s.add("wood",pe([[-31.4,zt(-1.25,1.25,1.35,3,[.2,.2,.7,.7])],[-29,zt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-16,zt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-13.6,zt(-1.3,1.3,1.3,3,[.2,.2,.7,.7])]]),{crease:.9}),s.add("wood",pe([[-32.6,zt(-1.5,1.5,-2.2,1,[.7,.7,.2,.2])],[-31,zt(-1.95,1.95,-2.7,1.1,[.9,.9,.25,.25])],[-24,zt(-2.3,2.3,-3,1.1,[1.1,1.1,.3,.3])],[-16,zt(-2.05,2.05,-2.8,1.1,[1,1,.3,.3])],[-13.2,zt(-1.8,1.8,-2.5,1,[.8,.8,.3,.3])]]),{crease:.9}),e.add("steel",at(-1.75,1.75,-2.5,1.2,-33.5,-32.5,.3)),e.add("steel",pe([[-13.4,zt(-1.65,1.65,-3.3,1.25,.2)],[9.6,zt(-1.65,1.65,-3.3,1.25,.2)],[10.4,zt(-1.5,1.5,-3,1,.2)]]),{wear:1.5});let a=(p,u)=>{let m=[[-p,1],[p,1]];for(let g=0;g<=12;g++){let x=g/12*$r;m.push([Math.cos(x)*p,1.15+Math.sin(x)*u])}return m};e.add("steel",pe([[-8.2,a(1.55,1.45)],[8.2,a(1.55,1.45)],[9.6,a(1.4,.9)]]),{crease:.5,wear:1.3});for(let p=0;p<6;p++)e.add("steel",pe([[-1.4+p*1.6,a(1.56,1.46)],[-1.2+p*1.6,a(1.66,1.58)],[-.9+p*1.6,a(1.66,1.58)],[-.7+p*1.6,a(1.56,1.46)]]),{crease:.5});e.add("dark",tt([[7.6,.55],[.6,.55],[.6,1.65],[7.6,1.65]],.12,.04,[],1.6));for(let[p,u]of[[-12,-2.2],[-11,-.6],[8.4,-1.2],[8.6,-2.6],[-3.4,-2.8],[5.4,-2.9]])e.add("steel",Ue(p,u,.28,-1.78,1.78));e.both("steel",()=>tt([[11.6,-2],[6.6,-2],[6.6,-3],[11.6,-3]],.12,.05,[],1.68)),e.add("steel",tt([[7.4,.42],[7.4,-.02],[-2.4,-.55],[-3.8,-.75],[-4.2,.1],[-2.8,.5]],.2,.06,[],1.78)),e.add("steel",Ue(3.6,-.1,.55,1.7,2.02)),e.add("steel",at(1.7,2.5,-.2,.15,-7.6,-6.7,.06)),e.add("steel",tt(p=>{p.moveTo(4.6,-3.2),p.lineTo(4.2,-5.9),p.quadraticCurveTo(3.9,-6.5,3.2,-6.5),p.lineTo(-2.2,-6.5),p.lineTo(-2.7,-3.2)},1.25,.1,[p=>{p.moveTo(4.1,-3.4),p.lineTo(3.8,-5.7),p.quadraticCurveTo(3.6,-6.1,3.1,-6.1),p.lineTo(-1.8,-6.1),p.lineTo(-2.2,-3.4)}])),e.add("steel",tt(p=>{p.moveTo(.2,-3.2),p.lineTo(1.1,-3.2),p.quadraticCurveTo(.6,-4.4,1.3,-5.5),p.lineTo(.9,-5.6),p.quadraticCurveTo(-.3,-4.4,.2,-3.2)},.6,.1)),e.add("steel",tt([[5.6,-3.2],[4.9,-3.2],[4.7,-5.4],[5.2,-5.5]],1.1,.08)),e.add("poly",tt(p=>{p.moveTo(-2.4,-3.2),p.quadraticCurveTo(-3.1,-5.8,-4.6,-8.6),p.lineTo(-6,-12.2),p.lineTo(-9,-11.2),p.quadraticCurveTo(-7.6,-8.4,-7,-6.2),p.lineTo(-6.9,-3.2)},2.7,.75,[],0,5),{crease:.8}),r.add("wood",tt(p=>{p.moveTo(-9.6,.9),p.lineTo(-14,.4),p.lineTo(-34.4,-1.6),p.lineTo(-35.4,-13),p.lineTo(-33.6,-13.4),p.quadraticCurveTo(-22,-7.4,-13.4,-4),p.lineTo(-9.6,-3.2)},3.4,1,[],0,6),{crease:1}),r.add("steel",tt([[-34.2,-1.4],[-35.2,-1.4],[-36.2,-13.2],[-35.2,-13.4]],3.2,.12)),n.add("bright",Q([[-7.4,.95],[-7.2,1.1],[-.8,1.1],[-.6,.95]],24,.35,1),pl),n.add("steel",Ue(-6.4,.95,.36,1.4,3.6)),n.add("steel",de(Q([[0,.4],[1.8,.5],[2,.3]],16),3.5,.95,-6.4,0,$r/2+.35),{crease:.8});let o=new Yt,c={},l=(p,u)=>{let m=new Bt(i);u(m),c[p]=m.done(),c[p].visible=p==="30",o.add(c[p])};l("30",p=>Ff(p,"steel",.66,1.22)),l("45",p=>Ff(p,"steel",.96,1.22)),l("60",p=>{Ff(p,"poly",.74,1.95),p.add("poly",tt([[12.4,-3.2],[6.4,-3.2],[6.4,-5.6],[12.4,-6.2]],2.6,.2))}),l("75",p=>{p.add("steel",tt([[12.4,-3.2],[6.4,-3.2],[6.4,-6],[12.4,-6]],2.5,.2)),p.add("steel",Q([[-13.6,7],[-13.2,7.5],[-6,7.5],[-5.6,7]],56,0,-10.6),{crease:.4,wear:1.4}),p.add("steel",Q([[-14,5.4],[-13.5,5.8]],44,0,-10.6)),p.add("steel",Q([[-14.8,1.3],[-14.6,1.6],[-13.9,1.6]],26,0,-10.6));for(let m=0;m<8;m++)p.add("steel",de(at(-.35,.35,2,5.2,-14.2,-13.8,.1),0,0,0,0,0,m*$r/4).translate(0,-10.6,0));p.add("bright",de(at(-.35,.35,-2.2,2.2,-15.1,-14.7,.08),0,0,0,0,0,.6).translate(0,-10.6,0))});let h=hi(i,.56,3.9,1.4);h.position.set(.2,-2.6,-8.6),o.add(h);let f=n.done(),d=r.done();return t.add(e.done(),s.done(),f,o,d),t.userData={slide:f,mag:o,mags:c,stock:d,magDir:ru(0,-.95,-.3),travel:5.6,muzzle:-55.7,port:ru(1.9,1,-4),sight:4.15,brass:[.56,3.9]},t}function Lg(i){let t=new Yt,e=new Bt(i),n=new Bt(i),s=new Bt(i),r=new Bt(i);e.add("steel",Q([[-50,1.15],[-49.6,1.25],[-22,1.25],[-21.6,1.7],[6.4,1.7],[7,1.4]],30),{wear:1.3}),e.add("steel",Q([[-54.4,1.95],[-54.1,2.1],[-52,1.7],[-50.4,1.5],[-49.8,1.2]],30)),e.add("dark",Q([[-54.46,1.5],[-54.42,1.5]],24));for(let f=0;f<10;f++)e.add("steel",de(tt([[25,-.42],[48,-.42],[48,.42],[25,.42]],.16,.05,[],2.35),0,0,0,0,0,f*$r/5),{wear:1.4});for(let f of[-48,-40.4,-32.8,-25])e.add("steel",Q([[f-.7,2.35],[f-.6,2.52],[f+.6,2.52],[f+.7,2.35]],34),{wear:1.4});for(let f of[-1,1])e.add("steel",Q([[-53.4,.3],[-20,.3]],12,f*.8,-2.9),pl);e.add("steel",Q([[-56.2,1],[-55.8,1.1],[-53.6,.8],[-52.6,.5]],22,0,-2.9)),e.add("bright",Q([[-56.3,.5],[-55.4,.5]],16,0,-2.9)),e.add("steel",at(-1.3,1.3,-3.5,-2.2,-46.6,-45.4,.15)),e.add("steel",at(-1.3,1.3,-3.5,-1.8,-25.6,-24.2,.15)),e.add("olive",pe([[-21,zt(-1.9,1.9,-2.9,1.7,.6)],[-19.6,zt(-2.2,2.2,-3.2,2,.7)],[5.4,zt(-2.2,2.2,-3.2,2,.7)],[7.6,zt(-1.7,1.7,-2.6,1.6,.6)]]),{wear:1.5}),e.add("steel",Q([[-.2,1.75],[0,1.9],[1.3,1.9],[1.5,1.7]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("bright",Q([[1.45,1.55],[1.52,1.5]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5),pl),e.add("dark",de(at(-.08,.08,-.1,1.2,1.5,1.6,.02),0,0,0,0,0,.7).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("steel",Q([[-.8,.5],[.8,.5]],14).rotateX($r/2).translate(0,2,-5));for(let f=0;f<9;f++){let d=f/9*$r*.95;e.add("dark",Q([[-.7,.62],[-.5,.75],[.5,.75],[.7,.62]],16).rotateX(-d+.2).translate(-2.7,-1-Math.sin(d)*3.2,-6-Math.cos(d)*3))}e.add("steel",at(-.14,.14,2.4,4.3,-47.8,-47.4,.04));for(let f of[-1,1])e.add("steel",at(f<0?-.95:.4,f<0?-.4:.95,1.9,4.3,-10.4,-10,.05));e.add("steel",at(-.95,.95,1.9,3.5,-10.4,-10,.05));let a=f=>tt(d=>{d.moveTo(f+2,-3),d.quadraticCurveTo(f+1.2,-6,f+.2,-11.6),d.lineTo(f-3.4,-11),d.quadraticCurveTo(f-2.4,-6.4,f-2.4,-3)},2.8,.7,[],0,5);e.add("poly",a(-4.6),{crease:.8}),e.add("steel",tt(f=>{f.moveTo(4.6,-3),f.lineTo(4.2,-6.4),f.lineTo(-2.4,-6.4),f.lineTo(-2.9,-3)},1.2,.12,[f=>{f.moveTo(4,-3.2),f.lineTo(3.7,-5.9),f.lineTo(-2,-5.9),f.lineTo(-2.3,-3.2)}])),e.add("steel",tt(f=>{f.moveTo(.1,-3),f.lineTo(1,-3),f.quadraticCurveTo(.5,-4.2,1.1,-5.4),f.lineTo(.7,-5.5),f.quadraticCurveTo(-.3,-4.2,.1,-3)},.6,.1)),e.add("poly",de(a(0),0,.6,-30.5),{crease:.8}),e.add("steel",at(-1.6,1.6,-3.4,-2,-33.4,-27.6,.3));let o=-8.4;s.add("olive",Q([[-27.6,1.4],[-27.2,2.6],[-26,3.6],[-24.4,4.1],[-9.6,4.1],[-8,3.6],[-6.8,2.6],[-6.4,1.4]],40,0,o),{crease:.7,wear:1.5});for(let f of[-22.6,-11.4])s.add("steel",Q([[f-.7,4.12],[f-.6,4.28],[f+.6,4.28],[f+.7,4.12]],40,0,o));s.add("bright",Q([[-17.8,4.12],[-17.7,4.2],[-16.3,4.2],[-16.2,4.12]],40,0,o)),s.add("steel",Q([[-6.6,1.2],[-5.4,1.2],[-5.2,.8]],20,0,o));for(let f of[-22.6,-11.4])s.add("steel",at(-.9,.9,-4.8,-3,f-.6,f+.6,.12));n.add("steel",Ue(-14,-.6,.4,2,3.6)),n.add("bright",de(Q([[-.25,1.35],[-.15,1.5],[.15,1.5],[.25,1.35]],24),3.8,-.6,-14,0,$r/2)),r.add("steel",Q([[7,1.1],[24,1.1]],20)),r.add("poly",tt([[-23.6,2.2],[-25,2.2],[-25.6,-9],[-24,-9]],3.2,.4));let c=new Yt;c.add(s.done());let l=n.done(),h=r.done();return t.add(e.done(),l,c,h),t.userData={slide:l,mag:c,stock:h,magDir:ru(0,-1,.1),travel:0,muzzle:-54.6,port:ru(2,0,-8),sight:4},t}var $r,ru,pl,Nf,Dg=sn(()=>{Un();Hr();Wr();$r=Math.PI,ru=(i,t,e)=>new O(i,t,e),pl={wear:0},Nf=i=>{let t=[],e=(...r)=>r.forEach(a=>t.push(...a)),n=i[0].length;for(let r=0;r+1<i.length;r++)for(let a=0;a<n;a++){let o=(a+1)%n;e(i[r][a],i[r][o],i[r+1][o]),e(i[r][a],i[r+1][o],i[r+1][a])}for(let[r,a]of[[i[0],0],[i[i.length-1],1]])for(let o=1;o+1<n;o++)a?e(r[0],r[o],r[o+1]):e(r[0],r[o+1],r[o]);let s=new be;return s.setAttribute("position",new se(t,3)),s.computeVertexNormals(),s}});var Ug,Of,Ng,Bf,Fg=sn(()=>{Wr();If();Uf();Pg();Dg();Ug={pistol:{hip:[6.2,-7,-27.5,.15,.165,.03],aim:[0,0,-29]},rifle:{hip:[8.6,-9.6,-25,.1,.125,.05],aim:[0,0,-19.5]},sniper:{hip:[9.4,-11.6,-27,.1,.11,.05],aim:[0,0,-20]},heavy:{hip:[11.4,-13.6,-31,.1,.11,.05],aim:[0,0,-22]},flint:{hip:[7.4,-7.6,-34,.13,.17,.04],aim:[0,0,-34]},revolver:{hip:[6.6,-7.2,-30,.14,.17,.03],aim:[0,0,-31]},bow:{hip:[8.6,-10.4,-29,.1,.12,.04],aim:[0,0,-18]},ppsh:{hip:[8.8,-9.4,-26,.1,.125,.05],aim:[0,0,-21]},pkm:{hip:[10.4,-11.4,-29,.1,.115,.04],aim:[0,0,-22]},ak:{hip:[8.8,-9.4,-25,.1,.125,.05],aim:[0,0,-20]},flame:{hip:[10.8,-13.2,-36,.1,.12,.04],aim:[0,0,-22]},rocket:{hip:[9.6,-6.4,-34,.05,.11,.02],aim:[4.6,0,-24]},knife:{hip:[8.2,-8.4,-27,.55,.5,-.35],aim:[6,-7,-26]}},Of={pistol:10.8,rifle:7.5,sniper:7,heavy:7.5,revolver:7,flint:3.5,bow:4,ppsh:7,pkm:7.5,rocket:2.2,ak:7.5,flame:7},Ng={pistol:[1,85,10,1700],rifle:[.5,55,13,1700],sniper:[1.7,130,20,3e3],heavy:[2.8,190,32,5200],flint:[1.9,170,17,2400],revolver:[1.6,120,15,2300],bow:[.35,90,0,0],ppsh:[.42,40,12,1700],ak:[.7,55,15,2200],flame:[.12,60,0,0],pkm:[.8,60,18,2900],rocket:[1.8,260,24,5200],knife:[0,90,0,0]},Bf={pistol:mg,rifle:gg,sniper:yg,heavy:Mg,flint:bg,revolver:Sg,bow:wg,rocket:Tg,knife:Ag,ppsh:Cg,pkm:Rg,ak:Ig,flame:Lg}});function mb(){let e=[],n=[],s=[];for(let a=0;a<=34;a++)for(let o=0;o<=30;o++){let c=a/34,l=o/30*Math.PI*2,h=2.3+46*c*c*.7+46*c*.3,f=.22*Math.sin(h*1.15+1.6*Math.sin(l+.6))*Math.min(1,c*5)*(1-c*.4)+.1*Math.sin(l*5+h*.7),d=(a===0?2.55:2.95+3*c+(a<3?.16:0))+f;e.push(Math.cos(l)*d*1.18,Math.sin(l)*d,a===0?3.2:h);let p=a<3?.6:1;n.push(.04*p,.049*p,.03*p,1)}for(let a=0;a<34;a++)for(let o=0;o<30;o++){let c=a*31+o,l=c+30+1;s.push(c,c+1,l+1,c,l+1,l)}let r=new be;return r.setAttribute("position",new se(e,3)),r.setAttribute("color",new se(n,4)),r.setIndex(s),r.computeVertexNormals(),r}var ou,Og,kg,Bg,au,kf,ml,zg,Gg=sn(()=>{Un();ou=null,Og=null,kg=()=>Og=Og||fetch("hands.bin").then(i=>i.arrayBuffer()).then(i=>{let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s={},r=[[.07,.054,.034],[.016,.017,.018],[.026,.026,.027],[.04,.031,.02]];for(let a in e){let o=e[a],c=new be,l=new Int16Array(i,n+o.p,o.n*3),h=new Float32Array(o.n*3),f=new Float32Array(o.n*4),d=new Uint8Array(i,n+o.m,o.n);for(let p=0;p<h.length;p++)h[p]=l[p]/1e3;for(let p=0;p<o.n;p++)f.set([...r[d[p]],d[p]===0||d[p]===3?1:.3],p*4);c.setAttribute("position",new me(h,3)),c.setAttribute("normal",new me(new Int8Array(i,n+o.q,o.n*3),3,!0)),c.setAttribute("color",new me(f.map((p,u)=>u%4===3?1:p),4)),c.setIndex(new me(new Uint16Array(i,n+o.x,o.i),1)),s[a]=c}return ou=s}),Bg=i=>{let t=new dn({vertexColors:!0,roughness:.86,metalness:0,...i});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; float hN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(0.0, 57.0, 113.0, 170.0) + dot(i, vec3(1.0, 57.0, 113.0)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 1.0) * 43758.5453), w = mix(u, v, f.x); return mix(mix(w.x, w.y, f.y), mix(w.z, w.w, f.y), f.z); }
float hW(vec3 p){ return sin(p.x * 17.0 + p.y * 9.0) * sin(p.z * 17.0 - p.y * 9.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
float cloth = smoothstep(0.027, 0.04, diffuseColor.r); diffuseColor.rgb *= 0.72 + 0.5 * hN(vO * 1.7) + 0.06 * cloth * hW(vO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.42 + 0.2 * hN(vO * 5.0), roughnessFactor, cloth);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a = hW(vO) * cloth * 0.05 + hN(vO * 2.6) * 0.16; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (dFdx(a) * r1 + dFdy(a) * r2); normal = normalize(abs(det) * normal - gr * 0.45); }`)},t};au=null,kf=null,ml=class extends Yt{constructor(t=1,e="open"){super(),au=au||[Bg({}),Bg({side:Yn,roughness:.95})],kf=kf||mb(),this.name="hand",this.pose=e,this.box=new Yt,this.box.scale.x=t,this.mesh=new oe(ou[e],au[0]),this.arm=new oe(kf,au[1]),this.box.add(this.mesh,this.arm),this.add(this.box),this.side=t}as(t){return t!==this.pose&&ou[t]&&(this.pose=t,this.mesh.geometry=ou[t]),this}},zg=(i,t)=>{let e=new O(...i).normalize().negate(),n=new O(...t).normalize().negate();n.addScaledVector(e,-n.dot(e)).normalize();let s=new O().crossVectors(n,e);return new Kn().setFromRotationMatrix(new ee().makeBasis(s,n,e))}});var qt,qi,gb,xb,$i,wi,Xi,pr,Yr,lu,vb,_b,yb,Mb,bb,cu,Vg=sn(()=>{Un();Gg();qt=(...i)=>new O(...i),qi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),gb=qt(1,1,1),xb={fist:qt(0,-2.7,-6.9),trig:qt(0,-2.7,-6.9),mag:qt(0,-3,-7.6),cup:qt(0,-3.5,-7.4),pinch:qt(-3.4,-6,-9.6),ball:qt(-.6,-5.5,-8.2),open:qt(0,-2,-8)},$i=zg,wi=(i,t,e,n)=>({at:qt(i,t,e),q:$i([.12,-Math.sin(n),-Math.cos(n)],[-1,0,.1]),pose:"trig"}),Xi=$i([.82,.28,-.5],[.1,1,.12]),pr=$i([.28,.06,-1],[1,.1,.24]),Yr=$i([.42,.74,-.52],[.78,-.6,-.12]),lu=$i([.72,.12,-.68],[-.05,1,.1]),vb=$i([-.45,.1,-.9],[-.55,-.8,-.1]),_b={pistol:{r:wi(0,-5.6,6.2,.3),m:{at:qt(0,-11.6,8.6),q:pr,pose:"mag"},k:{left:qt(.2,.6,1.6)}},rifle:{r:wi(0,-7.4,6.2,.34),l:{at:qt(0,-1,-26),q:Xi,pose:"cup"},lgl:{at:qt(0,-5.4,-21),q:Xi,pose:"cup"},m:{at:qt(0,-14.5,-10.4),q:pr,pose:"mag"},k:{left:qt(.2,.6,-5)}},sniper:{r:wi(0,-7.6,6.6,.34),l:{at:qt(0,-2.2,-27),q:Xi,pose:"cup"},m:{at:qt(0,-9.2,-8.4),q:lu,pose:"cup"},k:{knob:1}},heavy:{r:wi(0,-8.6,7.4,.34),l:{at:qt(0,-2.6,-29),q:Xi,pose:"cup"},m:{at:qt(0,-12.6,-11.4),q:pr,pose:"mag"},k:{knob:1}},flint:{r:wi(0,-6.4,9.4,.62)},revolver:{r:wi(0,-6.2,8.4,.5)},bow:{r:wi(0,-7.2,6.4,.34),l:{at:qt(0,-2.6,-17),q:Xi,pose:"cup"}},ppsh:{r:wi(0,-5.6,9.4,.42),l:{at:qt(0,-1.6,-20.5),q:Xi,pose:"cup"},m:{at:qt(0,-14.2,-7.6),q:lu,pose:"cup"},k:{knob:1}},pkm:{r:wi(0,-7.6,5.6,.34),l:{at:qt(0,-2.2,-26),q:Xi,pose:"cup"},m:{at:qt(.8,-13.4,-11.4),q:lu,pose:"cup"},k:{knob:1}},ak:{r:wi(0,-7.6,6.4,.36),l:{at:qt(0,-1.6,-23.5),q:Xi,pose:"cup"},lgl:{at:qt(0,-6.2,-25),q:Xi,pose:"cup"},m:{at:qt(0,-13.6,-11.4),q:pr,pose:"mag"},k:{knob:1}},flame:{r:wi(0,-7.2,5.4,.3),l:{at:qt(0,-7,-30.4),q:pr,pose:"mag"},m:{at:qt(0,-12.4,-17),q:lu,pose:"cup"},k:{knob:1}},rocket:{r:wi(0,-9.4,4.6,.2),l:{at:qt(0,-4.4,-12),q:Xi,pose:"cup"}},knife:{r:{at:qt(0,-.2,6.6),q:$i([-.86,.3,-.42],[.18,.9,-.3]),pose:"fist"}}},yb=$i([-.05,.4,-.9],[-1,0,.1]),Mb={1:qt(19,-30,6),[-1]:qt(-21,-46,-12)},bb={at:qt(-17,-33,-18),q:$i([.45,.4,-.8],[.7,.6,.1]),pose:"open"},cu=class{constructor(t,e){this.v=t,this.scene=e,this.props={},this.on=!1,kg().then(()=>{this.R=new ml(1,"trig"),this.L=new ml(-1,"cup");for(let n of[this.R,this.L])n.matrixAutoUpdate=!1,n.visible=!1,e.add(n)}).catch(n=>console.warn("\u0440\u0443\u043A\u0438: "+n))}prop(t,e){let n=this.props[t];return n||(n=this.props[t]=e(),n.visible=!1,this.scene.add(n)),n}spot(t,e,n){let s=t.q.clone(),r=t.at.clone();if(e){r.applyMatrix4(e);let o=new Kn;e.decompose(qt(),o,qt()),s.premultiply(o)}let a=xb[t.pose].clone();return a.x*=n,{p:r.sub(a.applyQuaternion(s)),q:s,pose:t.pose}}put(t,e){t.as(e.pose),t.matrix.compose(e.p,e.q,gb),t.matrixWorldNeedsUpdate=!0,t.visible=!0;let n=Mb[t.side].clone().add(t.side>0?qt(-9,-16,-16).multiplyScalar(this.drop||0):qt()).sub(e.p).applyQuaternion(e.q.clone().invert());n.x*=t.side,n.normalize();let s=qt(0,0,1),r=s.angleTo(n);r>.62&&n.lerpVectors(s,n,.62/r).normalize(),t.arm.quaternion.setFromUnitVectors(s,n)}mixed(t,e,n){return n<=0?t:n>=1?e:{p:t.p.clone().lerp(e.p,n),q:t.q.clone().slerp(e.q,n),pose:n<.5?t.pose:e.pose}}knob(t,e){let n=this.knobs=this.knobs||{};if(n[t])return n[t];let s=qt(),r=qt(),a=0,o=-1e9;e.updateMatrixWorld(!0);let c=e.matrixWorld.clone().invert(),l=h=>e.traverse(f=>{let d=f.geometry&&f.geometry.attributes.position;if(d)for(let p=0;p<d.count;p++)h(r.fromBufferAttribute(d,p).applyMatrix4(f.matrixWorld).applyMatrix4(c))});return l(h=>{o=Math.max(o,h.x)}),l(h=>{h.x>o-1&&(s.add(h),a++)}),n[t]=s.divideScalar(a||1)}walk(t,e){for(let n=0;n<t.length;n++){let[s,r,a]=t[n];if(e<s){if(!n)return a();let o=t[n-1],c=qi((e-o[1])/(s-o[1])),l=this.mixed(o[2](),a(),c);return l.seg=c<.5?n-1:n,l}if(e<=r){let o=a();return o.seg=n,o}}return t[t.length-1][2]()}frame(t,e,n,s,r,a,o){if(!this.R)return;let c=_b[t],l=s.scoped;for(let L in this.props)this.props[L].visible=!1;if(!c||l){this.R.visible=this.L.visible=!1,this.now=null;return}let h=window.ARSENAL||{},f=-1,d=e.matrixWorld,p=()=>this.spot(bb,null,f),u=n.mag;u.updateMatrixWorld(!0);let m=t==="pistol"||t==="revolver"||t==="flint"?qi(this.v.aim):0,g=c.r.pose==="trig"?this.mixed({p:c.r.at,q:c.r.q,pose:"trig"},{p:c.r.at,q:yb,pose:"trig"},m):null,x=this.spot(g?{at:c.r.at,q:g.q,pose:"trig"}:c.r,d,1);this.drop=m;let _=x;if(c.k&&c.k.knob){let L=r>=0?(r-.72)*5e3:a-330,N=n.bolt?qi((L+230)/200)*(1-qi((L-800)/190)):r>=0?qi((r-.755)/.05)*(1-qi((r-.925)/.05)):0;N>0&&(_=this.mixed(x,this.spot({at:this.knob(t,n.slide),q:vb,pose:"pinch"},n.slide.matrixWorld,1),N))}this.put(this.R,_);let w=(t==="rifle"||t==="ak")&&s.arms&&s.arms.gl,b=t==="ak"?[-.8,-5]:[0,0],T=()=>c.l?this.spot(w?c.lgl:c.l,d,f):p(),M=(L,N=d)=>()=>this.spot(L,N,f),v=L=>(L.visible=!0,L),y,R=s.now-(s.nadeAt===void 0?-1e9:s.nadeAt),C=(s.now-(s.glAt===void 0?-1e9:s.glAt))/1e3;if(R>=0&&R<660)y=this.toss(R,p);else if(w&&C>=0&&C<1.45&&r<0){let L=this.prop("shell",()=>this.v.shell()),N=C<.62?0:1-qi((C-.62)/.36),D=qt(0,-4.6+b[0]-N*5,-34+b[1]-N*13+(C>.98?8:0));y=this.walk([[0,.14,T],[.4,.5,p],[.7,1.02,M({at:qt(0,0,1.2),q:pr,pose:"pinch"},new ee().multiplyMatrices(d,new ee().setPosition(D)))],[1.34,1.45,T]],C),C>.5&&C<1&&(v(L),L.position.copy(D).applyMatrix4(d),L.quaternion.setFromRotationMatrix(d),y.seg===1&&L.position.add(y.p).sub(M({at:qt(0,0,1.2),q:pr,pose:"pinch"},new ee().multiplyMatrices(d,new ee().setPosition(D)))().p))}else if(r<0)y=T();else if(n.bow){let L=qi((r-.25)/.45),N=-21+18.4*L;y=this.walk([[0,.05,T],[.2,.7,M({at:qt(-.6,.6,N),q:Yr,pose:"cup"})],[.745,.75,M({at:qt(-9,-13,2),q:Yr,pose:"pinch"})],[.79,.965,M({at:qt(0,.9,-11),q:Yr,pose:"pinch"},u.matrixWorld)],[1,1,T]],r)}else if(n.rocket)y=this.walk([[0,.06,T],[.3,.4,p],[.44,.66,M({at:qt(0,-.4,-36),q:Xi,pose:"cup"},u.matrixWorld)],[.76,.86,M({at:qt(-3,1,2),q:Yr,pose:"pinch"})],[1,1,T]],r);else if(n.revolver){let L=(r-.14)/.112,N=Math.floor(L),D=L-N,G=L>=0&&L<6?Math.sin(Math.min(1,D*1.15)*Math.PI):0,P=this.prop("round",()=>this.v.brass44()),U={at:qt(-1.4-6*(1-G),-.9-9*(1-G),8.4+3*(1-G)),q:$i([.5,.35,-.8],[.8,.1,.5]),pose:"pinch"};y=this.walk([[0,.02,p],[.13,.83,M(U)],[1,1,p]],r),L>0&&L<6&&D<.5&&(v(P).position.copy(U.at).add(qt(.4,.3,-1)).applyMatrix4(d),P.quaternion.setFromRotationMatrix(d))}else if(n.flint){let L=this.prop("horn",()=>this.v.horn()),N=qi((r-.05)/.03)*(1-qi((r-.27)/.03)),D={at:qt(-1.6,5.4+1.4*Math.sin(s.now/160),-23.5),q:Yr,pose:"cup"};y=this.walk([[0,.02,p],[.08,.27,M(D)],[.315,.86,M({at:qt(0,0,-20.5),q:pr,pose:"pinch"},u.matrixWorld)],[.91,.955,M({at:qt(1.6,3.4,3.2),q:Yr,pose:"pinch"})],[1,1,p]],r),N>.01&&(v(L).position.copy(D.at).applyMatrix4(d),L.quaternion.setFromRotationMatrix(d),L.rotateX(-.9),L.scale.setScalar(N))}else{let L={at:c.m.at,q:c.m.q,pose:c.m.pose},N=n.slide.position.z,D=[[0,.03,T],[.12,.735,M(L,u.matrixWorld)]];c.k.left&&D.push([.79,.9,M({at:c.k.left.clone().add(qt(0,0,N)),q:Yr,pose:"cup"})]),D.push([1,1,T]),y=this.walk(D,r)}this.put(this.L,y),this.now=y}toss(t,e){let n=this.prop("nade",()=>this.v.nadeModel()),s=[[0,-17,-28,-26,.5],[110,-13,-8.5,-27,1.35],[180,-10.5,-3.4,-31,1.2],[262,-4.2,1.4,-42,.45],[360,-2.6,-5,-46,0],[660,-12,-38,-36,.1]],r=0;for(;r<s.length-2&&t>s[r+1][0];)r++;let a=s[r],o=s[r+1],c=(t-a[0])/(o[0]-a[0]),l=r===0?qi(c):r===2?c:r===4?c*c:c,h=u=>a[u]+(o[u]-a[u])*l,f=h(4),d=$i([.2,Math.sin(f),-Math.cos(f)],[.3,-Math.cos(f),-Math.sin(f)]),p=this.spot({at:qt(h(1),h(2),h(3)),q:d,pose:t<255?"ball":"open"},null,-1);return t<255&&(n.visible=!0,n.position.set(h(1),h(2),h(3)),n.quaternion.copy(d),n.rotateX(.5),n.scale.setScalar(1)),p}}});var fn,ui,hu,Hg=sn(()=>{Un();og();Hr();Fg();Wr();If();Uf();Vg();fn=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ui=(i,t,e)=>i+(t-i)*e,hu=class{constructor(t,e){this.r=t;let n=this.s=new Is,s=new Na(t);n.environment=s.fromScene(new iu,.03).texture,s.dispose(),this.sun=new Ur(16773856,2),this.sun.position.set(-14,40,18),n.add(this.sun),this.fire=new Dr(16757850,0,140,1.4),n.add(this.fire),this.c=new Rn(42,2,1,200),this.m=pg(e>=2?512:256),this.g={},this.aim=0,this.lit=1,this.tint=[1,1,1],this.sw=[0,0,0,0],this.shells=[],this.arms=new cu(this,n),this.at=-1e9;let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.translate(64,64);for(let o=0;o<9;o++){a.rotate(.7);let c=a.createLinearGradient(0,0,60,0);c.addColorStop(0,"rgba(255,240,190,.9)"),c.addColorStop(.5,"rgba(255,170,60,.45)"),c.addColorStop(1,"rgba(255,110,20,0)"),a.fillStyle=c,a.beginPath(),a.moveTo(0,-9),a.quadraticCurveTo(40,-5,62,0),a.quadraticCurveTo(40,5,0,9),a.fill()}this.flash=new oe(new Fs(1,1),new ss({map:new as(r),transparent:!0,blending:Os,depthWrite:!1,toneMapped:!1,color:16777215})),this.flash.visible=!1,n.add(this.flash)}gun(t){if(this.g[t])return this.g[t];let e=Bf[t](this.m),n=e.userData;if(n.stock&&(n.stock.visible=!1),e.rotation.order="YXZ",n.home=n.mag?n.mag.position.clone():null,(t==="rifle"||t==="ak")&&(n.gl=Eg(this.m),t==="ak"&&n.gl.position.set(0,-.8,-5),e.add(n.gl)),n.brass)for(let s=0;s<6;s++){let r=hi(this.m,...n.brass);r.visible=!1,r.userData={k:t,t:9},this.s.add(r),this.shells.push(r)}return e.visible=!1,this.s.add(e),this.g[t]=e}shell(){return Df(this.m)}nadeModel(){return Pf(this.m)}brass44(){return hi(this.m,.55,3.2)}fly(t){return(t==="hand"?Pf:t==="gl"?Df:Lf)(this.m)}world(t){let e=this.wg=this.wg||{};if(!e[t]){let r=Bf[t](this.m),a=[],o=[],c=[],l=new O,h=new re;r.updateMatrixWorld(!0);let f=u=>{if(u.userData.avg)return u.userData.avg;let m=u.map&&u.map.image&&u.map.image.data,g=u.color.clone();if(m){let x=0,_=0,w=0,b=0;for(let T=0;T<m.length;T+=388)x+=m[T],_+=m[T+1],w+=m[T+2],b++;g.multiply(new Kt().setRGB(x/b/255,_/b/255,w/b/255,vn))}return u.userData.avg=g},d=r.userData.stock;d&&(d.visible=!0),r.traverse(u=>{let m=u.geometry&&u.geometry.attributes,g=u.material;if(!m||!m.position||g.transparent)return;let x=f(g),_=u.geometry.index,w=_?_.count:m.position.count;h.getNormalMatrix(u.matrixWorld);for(let b=0;b<w;b++){let T=_?_.getX(b):b;l.fromBufferAttribute(m.position,T).applyMatrix4(u.matrixWorld),a.push(l.x,l.y,l.z),l.fromBufferAttribute(m.normal,T).applyMatrix3(h).normalize(),o.push(l.x,l.y,l.z),c.push(x.r,x.g,x.b)}});let p=new be;p.setAttribute("position",new se(a,3)),p.setAttribute("normal",new se(o,3)),p.setAttribute("color",new se(c,3)),e[t]=p}let n=new oe(e[t],new dn({vertexColors:!0,roughness:.48,metalness:.45}));n.frustumCulled=!1;let s=new Yt;return s.add(n),s.userData.mat=n.material,s}size(t,e){this.c.aspect=t/e,this.c.updateProjectionMatrix(),this.asp=t/e}frame(t,e){let n=t.gun,s=this.gun(n),r=s.userData,a=Ug[n],[o,c,l,h]=Ng[n];for(let z in this.g)this.g[z].visible=z===n;this.aim=ui(this.aim,t.aim&&t.reload<0&&t.drop<.05?1:0,1-Math.exp(-e*16));let f=fn(this.aim);t.shotAt!==this.shot&&(this.shot=t.shotAt,this.at=t.now,this.kr=Math.random()-.5,r.brass&&!r.bolt&&this.eject(n,s),this.late=r.bolt,this.flash.rotation.z=Math.random()*6,this.fs=.8+Math.random()*.5);let d=t.now-this.at,p=d<30?d/30:Math.exp(-(d-30)/c),u=t.reload,m=(u<0?0:fn(u/.14)*(1-fn((u-.86)/.14)))+((n==="rifle"||n==="ak")&&u<0?fn(((t.now-t.glAt)/1e3-.12)/.3)*(1-fn(((t.now-t.glAt)/1e3-1.1)/.3))*.8:0);this.wk=(this.wk||0)+t.move*e*1.75;let g=this.sw,x=1-Math.exp(-e*9),_=1-f*.85,w=Math.min(1,t.move/5)*_;g[0]+=(Math.max(-3,Math.min(3,t.yawV*.5))-g[0])*x,g[1]+=(Math.max(-2,Math.min(2,t.pitV*.4))-g[1])*x,g[2]+=(Math.max(-3,Math.min(3,-t.vy*.5))-g[2])*x,g[3]+=((t.run?1:0)-g[3])*x;let b=g[3]*(u<0?1:0)*(1-f),T=t.now/1e3,M=Math.sin(this.wk)*.75*w+Math.sin(T*1.1)*.12*_-g[0]*.5*_,v=-Math.abs(Math.cos(this.wk))*.6*w+Math.sin(T*2.2)*.1*_+g[1]*.4*_+g[2]*.4*_,y=a.hip,R=[a.aim[0],a.aim[1]-r.sight||0,a.aim[2]],C=Math.min(1,this.asp/1.75);s.position.set(ui(y[0]*C,R[0],f)+M-m*2.4+p*this.kr*.4-b*2,ui(y[1],R[1],f)+v+m*(Of[n]===void 0?5:Of[n])-t.drop*24+p*.35*o-b*2.2-(t.roll?10:0),ui(y[2],R[2],f)+p*2.6*o-m*2),s.rotation.set(ui(y[3],0,f)+p*ui(.15,.06,f)*o+m*.34-t.drop*.9-b*.24,ui(y[4],0,f)+p*this.kr*.03+m*.25+b*.5+g[0]*.012,ui(y[5],0,f)+p*this.kr*.06-m*.55+t.drop*.25+Math.sin(this.wk)*.02*w);let L=d<28?d/28:d<95?1-(d-28)/67:0,N=n==="pistol"&&(t.ammo===0||u>=0&&this.dry);if(u<0&&(this.dry=t.ammo===0),N&&d>28&&u<.88&&(L=1),u>=0&&!N&&(L=Math.max(L,u>.76&&u<.92?Math.sin((u-.76)/.16*Math.PI):0)),r.bolt){let z=u>=0?(u-.72)*5e3:d-330;r.slide.rotation.z=fn(z/110)*(1-fn((z-760)/110))*1.05,L=fn((z-100)/200)*(1-fn((z-480)/240)),u<0&&this.late&&z>260&&z<700&&(this.late=!1,this.eject(n,s))}if(r.mags){let z=t.mag>74?"75":t.mag>59?"60":t.mag>44?"45":"30";if(this.magId!==z){this.magId=z;for(let B in r.mags)r.mags[B].visible=B===z}}if(r.revolver&&(this.cyl=ui(this.cyl||0,(6-t.ammo)*Math.PI/3+(u>=0?u*Math.PI*4:0),1-Math.exp(-e*22)),r.cyl.rotation.z=this.cyl,r.slide.rotation.x=d<40?.1:d<260?ui(.1,.62,fn((d-60)/200)):.62),r.bow){let z=u<0?t.ammo>0?1:0:fn((u-.25)/.45),B=ui(-21,-2.6,z);r.str.children.forEach(q=>{let Z=q.userData.x*22.4,it=B+21.8,yt=Math.hypot(-Z,it,1);q.position.set(Z/2,.1,(B-21.8)/2),q.scale.set(1,yt,1),q.quaternion.setFromUnitVectors(new O(0,1,0),new O(-Z/yt,1/yt,it/yt))})}if(r.gl&&(r.gl.visible=t.gl),r.knife){let z=(t.now-(t.swing||-1e9))/400,B=z>=0&&z<1,q=B?fn(z/.2)*(1-fn((z-.2)/.16)):0,Z=B?fn((z-.2)/.26)*(1-fn((z-.6)/.4)):0;s.position.x+=q*3.5-Z*13,s.position.y+=q*5+Z*4.6,s.position.z+=q*1.5-Z*10,s.rotation.x+=q*.35-Z*.62,s.rotation.y+=Z*.5-q*.35,s.rotation.z+=Z*1.15-q*.3}else r.slide&&!r.flint&&!r.revolver&&!r.bow&&(r.slide.position.z=L*(r.travel||0));let D=r.mag;if(r.flint)this.ram(r,u,d,t.ammo);else if(D&&(r.rocket||r.bow)){let z=r.rocket?.4:.74;D.visible=u<0?t.ammo>0:u>z,D.position.copy(r.home),u>=0&&(D.position.z+=(1-fn((u-z)/.22))*(r.rocket?-46:-20))}else if(D&&!r.knife&&!r.revolver){let z=0;if(D.visible=!0,D.rotation.set(0,0,0),u>.12&&u<.42){let B=(u-.12)/.3;z=B*B*(n==="pistol"?24:46),D.rotation.set(B*.5,0,B*.4),D.visible=B<.97}else u>=.42&&u<.72&&(z=(1-fn((u-.42)/.28))*26);D.position.copy(r.home).addScaledVector(r.magDir,z)}s.updateMatrixWorld(!0),this.mz=this.mz||new O;let G=this.mz.set(0,0,r.muzzle-1);s.localToWorld(G);let P=this.flash,U=d<48&&l>0;P.visible=U,this.fire.intensity=U?h*(1-d/60):0,U&&(P.position.copy(G),P.scale.setScalar(l*this.fs*(.7+d/90)*ui(1,.6,f)),P.quaternion.copy(this.c.quaternion),P.rotateZ(this.kr*6),this.fire.position.set(G.x,G.y+2.5,G.z+3));for(let z of this.shells){let B=z.userData;if(B.t>.7){z.visible=!1;continue}B.t+=e,B.v.y-=380*e,z.position.addScaledVector(B.v,e),z.rotation.x+=B.w.x*e,z.rotation.y+=B.w.y*e}let F=1-.5*f;if(this.s.environmentIntensity=this.lit*1.15*F,this.sun.intensity=this.lit*1.7*F,this.sun.color.setRGB(...this.tint),s.visible=!t.scoped,this.arms.frame(n,s,r,{now:t.now,nadeAt:t.nadeAt,glAt:t.glAt,scoped:t.scoped,arms:{gl:t.gl},ammo:t.ammo},u,d,e),t.roll)for(let z of[this.arms.L,this.arms.R])z&&(z.visible=z.visible&&!t.roll)}ram(t,e,n,s){let r=t.mag,a=t.home;r.rotation.set(0,0,0),r.position.copy(a);let o=.95,c=s>0?0:1;if(n<60&&(c=Math.min(1,n/35)),e>=0){c=1-fn((e-.92)/.05);let l=fn((e-.3)/.08)*(1-fn((e-.84)/.07));if(l>0){let h=(e-.4)/.42,f=h>0&&h<1?Math.abs(Math.sin(h*Math.PI*4))*(.55+.45*Math.min(1,h*1.5)):0;r.position.set(0,ui(a.y,0,fn(l*1.6-.6)),a.z-l*27+f*21)}}t.slide.rotation.x=-c*o+.12,t.friz.rotation.x=-(e>=0&&e<.9||n<5e3&&s===0?1:0)*.9}horn(){let t=new Yt,e=new dn({color:5978652,roughness:.55}),n=new oe(new Bo([[0,-5],[1.6,-4.8],[2.1,-3],[1.9,0],[1.2,3],[.45,5.4],[.45,6.2],[0,6.2]].map(([a,o])=>new ft(a,o)),22),e),s=new oe(new Ds(.62,.62,.5,18),new dn({color:11570492,metalness:.9,roughness:.35}));s.position.y=5.2,t.add(n,s),t.rotation.x=Math.PI;let r=new Yt;return r.add(t),r}eject(t,e){let n=this.shells.find(a=>a.userData.k===t&&a.userData.t>.7);if(!n)return;let s=n.userData,r=Math.random;s.t=0,n.visible=!0,n.position.copy(e.localToWorld(e.userData.port.clone())),n.quaternion.copy(e.quaternion),s.v=s.v||new O,s.w=s.w||new O,s.v.set(70+r()*35,62+r()*30,14+r()*22),s.w.set(r()*20,14+r()*22,0)}}});var Zr,Sb,wb,gl,Tb,Ab,uu,Wg=sn(()=>{Zr=()=>performance.now(),Sb=i=>{let t="";for(let e of i)t+=String.fromCharCode(e);return btoa(t)},wb=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),gl=class{constructor(t,e,n,s,r,a){Object.assign(this,{app:t,addr:e,g:n,caller:s,on:r,bin:a}),this.at=Zr(),this.slow=0,this.ok=!1,this.try=0,this.q=[],this.ice=[],s&&this.dial()}tell(t,e){return this.app.send(this.addr,{t:"ar",k:t,g:this.g,...e})}real(t){let e=this.app.ip&&this.app.ip();return e?t.replace(/[0-9a-f-]{20,}\.local/g,e):t}peer(){this.shut();let t=this.pc=new RTCPeerConnection({iceServers:this.app.inet===!1?[]:[{urls:["stun:stun.cloudflare.com:3478","stun:stun.l.google.com:19302"]}]});return t.onicecandidate=e=>{e.candidate&&this.pc===t&&this.tell("c",{c:{candidate:this.real(e.candidate.candidate),sdpMid:e.candidate.sdpMid,sdpMLineIndex:e.candidate.sdpMLineIndex}})},t.onconnectionstatechange=()=>{this.pc===t&&["failed","closed"].includes(t.connectionState)&&(this.ok=!1,this.retry())},t}retry(){!this.caller||this.dead||this.try>6||(this.try++,clearTimeout(this.rt),this.rt=setTimeout(()=>this.dial(),1500*this.try))}async dial(){if(!this.dead)try{let t=this.peer();this.wire(t.createDataChannel("r",{ordered:!0}),"r"),this.wire(t.createDataChannel("u",{ordered:!1,maxRetransmits:0}),"u"),await t.setLocalDescription(await t.createOffer()),this.pc===t&&this.tell("o",{s:this.real(t.localDescription.sdp)}),setTimeout(()=>{this.pc===t&&!this.ok&&this.retry()},9e3)}catch(t){console.warn("\u043A\u0430\u043D\u0430\u043B: "+t),this.retry()}}async signal(t){try{if(t.k==="o"){let e=this.peer();e.ondatachannel=n=>this.wire(n.channel,n.channel.label),await e.setRemoteDescription({type:"offer",sdp:t.s}),await e.setLocalDescription(await e.createAnswer()),this.pc===e&&this.tell("a",{s:this.real(e.localDescription.sdp)}),await this.drain()}else t.k==="a"&&this.pc?(await this.pc.setRemoteDescription({type:"answer",sdp:t.s}),await this.drain()):t.k==="c"?this.pc&&this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c):t.k==="m"&&(this.at=Zr(),this.got(String(t.d)))}catch(e){console.warn("\u043A\u0430\u043D\u0430\u043B: "+e)}}async drain(){for(let t of this.ice.splice(0))await this.pc.addIceCandidate(t).catch(()=>{})}wire(t,e){t.binaryType="arraybuffer",this[e]=t,t.onopen=()=>{if(this.r&&this.u&&this.r.readyState==="open"&&this.u.readyState==="open"){this.ok=this.was=!0,this.try=0;for(let n of this.q.splice(0))this.send(n)}},t.onclose=()=>{this[e]===t&&(this.ok=!1)},t.onmessage=n=>{this.at=Zr(),typeof n.data=="string"?this.got(n.data):this.bin(new Uint8Array(n.data))}}got(t){let e;try{e=JSON.parse(t)}catch{return}if(e){if(e.c==="v"&&typeof e.d=="string"){this.bin(wb(e.d.slice(0,4e3)));return}if(e.c==="pg"){this.send({c:"po",t:e.t},!0);return}if(e.c==="po"){this.ms=Zr()-e.t;return}this.on(e)}}send(t,e){let n=typeof t=="string"?t:JSON.stringify(t);if(this.ok)try{let r=e?this.u:this.r;if(e&&r.bufferedAmount>6e4)return;r.send(n);return}catch{this.ok=!1}let s=this.app.near&&this.app.near(this.addr);if(e){if(!s||Zr()-this.slow<140)return;this.slow=Zr()}else if(!s){this.q.length<90&&this.q.push(n);return}this.tell("m",{d:n})}voice(t){if(this.ok)try{this.u.bufferedAmount<4e4&&this.u.send(t);return}catch{}this.app.near&&this.app.near(this.addr)&&this.tell("m",{d:JSON.stringify({c:"v",d:Sb(t)})})}ping(){this.send({c:"pg",t:Zr()},!0)}shut(){let t=this.pc;if(this.pc=null,this.ok=!1,this.r=this.u=null,t)try{t.close()}catch{}}close(){this.dead=!0,clearTimeout(this.rt),this.shut()}},Tb=i=>{i=Math.max(-1,Math.min(1,i));let t=i<0?0:128,e=Math.min(127,Math.round(Math.log(1+255*Math.abs(i))/Math.log(256)*127));return t|e},Ab=Float32Array.from({length:256},(i,t)=>(t&128?1:-1)*(256**((t&127)/127)-1)/255),uu=class{constructor(t,e,n){this.ctx=t,this.send=n,this.on=!1;let s=this.f=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1500,s.Q.value=.6;let r=t.createGain();r.gain.value=1.7,s.connect(r),r.connect(e),this.next={},this.seq=0}async open(){if(this.src||this.wait)return!!this.src;this.wait=!0;try{let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),e=this.ctx,n=e.createMediaStreamSource(t),s=e.createBiquadFilter(),r=e.createScriptProcessor(2048,1,1),a=e.createGain();a.gain.value=0,s.type="lowpass",s.frequency.value=3400,n.connect(s),s.connect(r),r.connect(a),a.connect(e.destination);let o=e.sampleRate/8e3,c=0,l=[];r.onaudioprocess=h=>{if(!this.on){l=[];return}let f=h.inputBuffer.getChannelData(0);for(;c<f.length;)l.push(Tb(f[c|0]*1.4)),c+=o;for(c-=f.length;l.length>=320;){let d=new Uint8Array(322);d[1]=this.seq=this.seq+1&255,d.set(l.splice(0,320),2),this.send(d)}},this.src=n,this.stream=t,this.node=r}catch(t){this.err=t.name||String(t)}return this.wait=!1,!!this.src}play(t){if(t.length<10||t.length>1e3)return;let e=this.ctx,n=t[0],s=t.length-2,r=e.createBuffer(1,s,8e3),a=r.getChannelData(0);for(let l=0;l<s;l++)a[l]=Ab[t[l+2]];let o=e.createBufferSource();o.buffer=r,o.connect(this.f);let c=Math.max(e.currentTime+(this.next[n]>e.currentTime?0:.09),this.next[n]||0);c>e.currentTime+.6||(o.start(c),this.next[n]=c+s/8e3,this.heard={id:n,t:performance.now()})}close(){this.stream&&this.stream.getTracks().forEach(t=>t.stop())}}});var Eb,du,qg=sn(()=>{Eb=["pistol","rifle","sniper","launch","boom","bigboom","gl","pin","throw","bounce","swing","stab","magout","magin","rack","dry","debris","zombie1","zombie2","zombie3","beast1","beast2","beast3","bite","chomp","man1","man2","roar","torch","win","pick","dig","splat"],du=class{constructor(){this.b={},this.vol=.7,this.live=0}start(){if(this.a){this.a.state==="suspended"&&!this.hush&&this.a.resume();return}let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,this.out=t.createGain(),this.out.gain.value=this.vol,e.connect(this.out),this.out.connect(t.destination),this.bus=e,Eb.forEach(async o=>{try{this.b[o]=await t.decodeAudioData(await(await fetch("s-"+o+".ogg")).arrayBuffer())}catch(c){console.warn("\u0437\u0432\u0443\u043A "+o+": "+c)}});let n=t.sampleRate*.16|0,s=this.st=t.createBuffer(1,n,t.sampleRate),r=s.getChannelData(0),a=0;for(let o=0;o<n;o++){let c=o/n;a+=(Math.random()*2-1-a)*.22,r[o]=a*(Math.exp(-c*16)+.45*Math.exp(-((c-.32)**2)*90))*1.6}this.b.step=s}volume(t){this.vol=t,this.out&&(this.out.gain.value=t)}play(t,e=1,n=null,s=1,r){let a=this.a,o=this.b[t];if(!a||!o||a.state!=="running"||this.live>26)return;let c=e,l=0,h=2e4;if(n&&r){let u=n[0]-r.p[0],m=n[1]-r.p[1],g=Math.hypot(u,m,(n[2]||1)-r.p[2]);if(c*=1/(1+g*g*.02+g*.06),c<.012)return;l=g>.3?(u*r.r[0]+m*r.r[1])/Math.max(g,1):0,r.wall(n)?(h=900,c*=.62):h=14e3/(1+g*.05)}let f=a.createBufferSource(),d=a.createGain();f.buffer=o,f.playbackRate.value=s,d.gain.value=c;let p=f;if(h<9e3){let u=a.createBiquadFilter();u.type="lowpass",u.frequency.value=h,p.connect(u),p=u}if(p.connect(d),l&&a.createStereoPanner){let u=a.createStereoPanner();u.pan.value=Math.max(-.9,Math.min(.9,l)),d.connect(u),u.connect(this.bus)}else d.connect(this.bus);this.live++,f.onended=()=>{this.live--},f.start()}}});var xl,Cb,Xg,$g,Rb,Va,mr,fu,pu,Yg=sn(()=>{Tf();xl=[["a",2,"\u041F\u0438\u0441\u0442\u043E\u043B\u0435\u0442",["pistol","revolver","flint","bow"]],["b",3,"\u0410\u0432\u0442\u043E\u043C\u0430\u0442",["rifle","ak","ppsh","pkm"]],["c",4,"\u0420\u0443\u0436\u044C\u0451",["sniper","heavy"]],["d",5,"\u0413\u0440\u0430\u043D\u0430\u0442\u043E\u043C\u0451\u0442",["rocket","flame"]]],Cb=["pistol","flint","rifle","sniper","heavy","rocket","knife"],Xg={revolver:200,bow:450,ppsh:2e3,ak:3e3,flame:4e3,pkm:5e3},$g={pistol:"\u043F\u0430\u0442\u0440\u043E\u043D\u044B \u0431\u0435\u0437 \u0441\u0447\u0451\u0442\u0430",revolver:"6 \u043F\u0430\u0442\u0440\u043E\u043D\u043E\u0432, \u0431\u044C\u0451\u0442 \u0441\u0438\u043B\u044C\u043D\u043E",flint:"\u043E\u0434\u0438\u043D \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u2014 \u043E\u0434\u0438\u043D \u0432\u0440\u0430\u0433, \u0437\u0430\u0440\u044F\u0436\u0430\u0442\u044C 20 \u0441\u0435\u043A\u0443\u043D\u0434",bow:"\u0431\u0435\u0441\u0448\u0443\u043C\u043D\u044B\u0439, \u043E\u0434\u043D\u0430 \u0441\u0442\u0440\u0435\u043B\u0430",rifle:"\u0442\u043E\u0447\u043D\u044B\u0439, \u0441 \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u043C",ak:"\u0441\u0438\u043B\u044C\u043D\u0435\u0435 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0430, \u0441 \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u043C, \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u044B \u043D\u0430 30\u201375",ppsh:"\u0434\u0438\u0441\u043A 71, \u0442\u044B\u0441\u044F\u0447\u0430 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u043E\u0432 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443",pkm:"\u043A\u043E\u0440\u043E\u0431 100, \u0441\u0438\u043B\u044C\u043D\u044B\u0439 \u0438 \u0442\u044F\u0436\u0451\u043B\u044B\u0439: \u0441 \u043D\u0438\u043C \u0431\u0435\u0433\u0430\u044E\u0442 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u0435\u0435",sniper:"\u043E\u043F\u0442\u0438\u043A\u0430 \xD74, \u0441\u0430\u043C\u043E\u0437\u0430\u0440\u044F\u0434\u043D\u0430\u044F",heavy:"\u043E\u043F\u0442\u0438\u043A\u0430 \xD76, \u043E\u0434\u0438\u043D \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u043D\u0430\u0441\u043C\u0435\u0440\u0442\u044C, \u0442\u044F\u0436\u0451\u043B\u044B\u0439",rocket:"\u0440\u0430\u043A\u0435\u0442\u0430, \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0432\u0437\u0440\u044B\u0432",flame:"\u0441\u0442\u0440\u0443\u044F \u043E\u0433\u043D\u044F \u043D\u0430 8 \u043C\u0435\u0442\u0440\u043E\u0432"},Rb={pistol:100,rifle:250,sniper:300,heavy:400,flint:150,revolver:150,bow:200,ppsh:600,pkm:900,ak:600,flame:700},Va=i=>{let t=Rb[i],e=[];return t&&(i==="ak"?e.push(["ak.d","\u0414\u0438\u0441\u043A \u043D\u0430 75 \u043F\u0430\u0442\u0440\u043E\u043D\u043E\u0432",800]):Je[i].mag>1&&e.push([i+".m1","\u041C\u0430\u0433\u0430\u0437\u0438\u043D +25%",t],[i+".m2","\u041C\u0430\u0433\u0430\u0437\u0438\u043D +50%",t*2,i+".m1"]),e.push([i+".r1","\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043D\u0430 15%",t],[i+".r2","\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u043D\u0430 30%",t*2,i+".r1"])),e},mr=[[0,"\u041D\u043E\u0432\u043E\u0431\u0440\u0430\u043D\u0435\u0446"],[300,"\u0420\u044F\u0434\u043E\u0432\u043E\u0439"],[800,"\u0415\u0444\u0440\u0435\u0439\u0442\u043E\u0440"],[1500,"\u041C\u043B\u0430\u0434\u0448\u0438\u0439 \u0441\u0435\u0440\u0436\u0430\u043D\u0442"],[2500,"\u0421\u0435\u0440\u0436\u0430\u043D\u0442"],[4e3,"\u0421\u0442\u0430\u0440\u0448\u0438\u0439 \u0441\u0435\u0440\u0436\u0430\u043D\u0442"],[6e3,"\u0421\u0442\u0430\u0440\u0448\u0438\u043D\u0430"],[9e3,"\u041F\u0440\u0430\u043F\u043E\u0440\u0449\u0438\u043A"],[13e3,"\u041B\u0435\u0439\u0442\u0435\u043D\u0430\u043D\u0442"],[18e3,"\u0421\u0442\u0430\u0440\u0448\u0438\u0439 \u043B\u0435\u0439\u0442\u0435\u043D\u0430\u043D\u0442"],[25e3,"\u041A\u0430\u043F\u0438\u0442\u0430\u043D"],[35e3,"\u041C\u0430\u0439\u043E\u0440"],[5e4,"\u041F\u043E\u0434\u043F\u043E\u043B\u043A\u043E\u0432\u043D\u0438\u043A"],[7e4,"\u041F\u043E\u043B\u043A\u043E\u0432\u043D\u0438\u043A"],[1e5,"\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440"]],fu={30:2300,45:2700,60:3200,75:4200},pu=class{constructor(t,e,n,s){Object.assign(this,{app:t,mem:e,keep:n,say:s}),this.P={xp:0,tot:0,own:[]},this.load(),this.Q={a:"pistol",b:"rifle",c:"sniper",d:"rocket",m:30,...e("kit",{})},this.tidy(),this.S={kills:0,mons:0,heads:0,knife:0,boom:0,gl:0,brute:0,wins:0,rounds:0,clean:0,top:0,tut:0,mates:0,got:[],...e("stats",{})},Array.isArray(this.S.got)||(this.S.got=[])}take(t){t&&typeof t=="object"&&(this.P={xp:t.xp|0,tot:Math.max(t.tot|0,t.xp|0),own:Array.isArray(t.own)?t.own:[]})}load(){try{this.take(this.app.progress?this.app.progress():this.mem("prog",{}))}catch(t){console.warn("\u043E\u043F\u044B\u0442: "+t)}}own(t){return Cb.includes(t)||this.P.own.includes(t)}price(t){if(Xg[t])return Xg[t];let e=Va(t.split(".")[0]).find(n=>n[0]===t);return e?e[2]:1e9}can(t){if(this.own(t)||this.P.xp<this.price(t))return!1;let e=t.split(".")[0],n=e===t?null:Va(e).find(s=>s[0]===t);return e===t||!!n&&this.own(e)&&(!n[3]||this.own(n[3]))}buy(t){return this.can(t)?(this.app.buy?this.take(this.app.buy(t)):(this.P.xp-=this.price(t),this.P.own.push(t),this.keep("prog",this.P)),this.own(t)):!1}earn(t){t=Math.round(t),t>0&&(this.app.earn?this.take(this.app.earn(t)):(this.P.xp+=t,this.P.tot+=t,this.keep("prog",this.P)))}tidy(){for(let[t,,,e]of xl)(!e.includes(this.Q[t])||!this.own(this.Q[t]))&&(this.Q[t]=e[0]);(!fu[this.Q.m]||this.Q.m===75&&!this.own("ak.d"))&&(this.Q.m=30)}choose(t){let e=xl.find(n=>n[3].includes(t));!e||!this.own(t)||(this.Q[e[0]]=t,this.tidy(),this.keep("kit",this.Q))}clip(t){this.Q.m=t,this.tidy(),this.keep("kit",this.Q)}get order(){return xl.map(t=>this.Q[t[0]])}gun(t,e){let n={...Je[t]},s=n.mag;return t==="ak"&&(n.mag=this.Q.m,n.reload=fu[n.mag]),e&&(this.own(t+".m2")?n.mag=Math.round(s*1.5):this.own(t+".m1")&&(n.mag=Math.round(s*1.25)),n.reload=Math.round(n.reload*(this.own(t+".r2")?.7:this.own(t+".r1")?.85:1))),n}get rank(){let t=0;for(;t+1<mr.length&&this.P.tot>=mr[t+1][0];)t++;return t}get medals(){let t=this.S;return[["first","\u{1F396}","\u041F\u0435\u0440\u0432\u0430\u044F \u043A\u0440\u043E\u0432\u044C","\u043F\u0435\u0440\u0432\u044B\u0439 \u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A",t.kills>=1],["k50","\u2694","\u0411\u043E\u0435\u0446","50 \u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A\u043E\u0432",t.kills>=50],["k500","\u{1F480}","\u0413\u0440\u043E\u0437\u0430 \u043A\u043E\u0440\u0438\u0434\u043E\u0440\u043E\u0432","500 \u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D\u043D\u044B\u0445 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A\u043E\u0432",t.kills>=500],["m100","\u{1F9DF}","\u041E\u0445\u043E\u0442\u043D\u0438\u043A","100 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.mons>=100],["m1000","\u{1F479}","\u0418\u0441\u0442\u0440\u0435\u0431\u0438\u0442\u0435\u043B\u044C","1000 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.mons>=1e3],["h50","\u{1F3AF}","\u041C\u0435\u0442\u043A\u0438\u0439 \u0441\u0442\u0440\u0435\u043B\u043E\u043A","50 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u0433\u043E\u043B\u043E\u0432\u0443 \u043D\u0430\u0441\u043C\u0435\u0440\u0442\u044C",t.heads>=50],["h300","\u{1F985}","\u0421\u043D\u0430\u0439\u043F\u0435\u0440","300 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u0432 \u0433\u043E\u043B\u043E\u0432\u0443 \u043D\u0430\u0441\u043C\u0435\u0440\u0442\u044C",t.heads>=300],["knife","\u{1F52A}","\u0412\u043F\u043B\u043E\u0442\u043D\u0443\u044E","10 \u043F\u043E\u0431\u0435\u0434 \u043D\u043E\u0436\u043E\u043C",t.knife>=10],["boom","\u{1F4A3}","\u041F\u043E\u0434\u0440\u044B\u0432\u043D\u0438\u043A","30 \u043F\u043E\u0431\u0435\u0434 \u0432\u0437\u0440\u044B\u0432\u043E\u043C",t.boom>=30],["gl","\u{1F4A5}","\u0422\u043E\u0447\u043D\u043E \u0432 \u0446\u0435\u043B\u044C","10 \u043F\u043E\u0431\u0435\u0434 \u0438\u0437 \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A\u0430",t.gl>=10],["brute","\u{1F6E1}","\u041A\u043E\u043D\u0441\u0435\u0440\u0432\u043D\u044B\u0439 \u043D\u043E\u0436","\u043F\u043E\u0431\u0435\u0436\u0434\u0451\u043D \u0433\u0440\u043E\u043C\u0438\u043B\u0430",t.brute>=1],["w1","\u{1F3C5}","\u041F\u0435\u0440\u0432\u0430\u044F \u043F\u043E\u0431\u0435\u0434\u0430","\u0432\u044B\u0438\u0433\u0440\u0430\u043D \u0431\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443",t.wins>=1],["w10","\u{1F3C6}","\u041F\u043E\u0431\u0435\u0434\u0438\u0442\u0435\u043B\u044C","10 \u0432\u044B\u0438\u0433\u0440\u0430\u043D\u043D\u044B\u0445 \u0431\u043E\u0451\u0432",t.wins>=10],["w50","\u{1F451}","\u041D\u0435\u043F\u043E\u0431\u0435\u0434\u0438\u043C\u044B\u0435","50 \u0432\u044B\u0438\u0433\u0440\u0430\u043D\u043D\u044B\u0445 \u0431\u043E\u0451\u0432",t.wins>=50],["r25","\u{1F6A9}","\u0428\u0442\u0443\u0440\u043C\u043E\u0432\u0438\u043A","25 \u0432\u044B\u0438\u0433\u0440\u0430\u043D\u043D\u044B\u0445 \u0440\u0430\u0443\u043D\u0434\u043E\u0432",t.rounds>=25],["clean","\u2728","\u0411\u0435\u0437 \u0446\u0430\u0440\u0430\u043F\u0438\u043D\u044B","\u0440\u0430\u0443\u043D\u0434 \u0432\u044B\u0438\u0433\u0440\u0430\u043D \u0431\u0435\u0437 \u0435\u0434\u0438\u043D\u043E\u0439 \u0440\u0430\u043D\u044B",t.clean>=1],["l10","\u2B50","\u0414\u0435\u0441\u044F\u0442\u044B\u0439 \u044D\u0442\u0430\u0436","\u043F\u0440\u043E\u0439\u0434\u0435\u043D 10-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.top>=10],["l25","\u{1F31F}","\u0427\u0435\u0442\u0432\u0435\u0440\u0442\u044C \u043F\u0443\u0442\u0438","\u043F\u0440\u043E\u0439\u0434\u0435\u043D 25-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.top>=25],["l50","\u{1F3F0}","\u041F\u043E\u043B\u043F\u0443\u0442\u0438","\u043F\u0440\u043E\u0439\u0434\u0435\u043D 50-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.top>=50],["l100","\u{1F305}","\u0420\u0430\u0441\u0441\u0432\u0435\u0442","\u043F\u0440\u043E\u0439\u0434\u0435\u043D 100-\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432",t.top>=100],["tut","\u{1F393}","\u041A\u0443\u0440\u0441\u0430\u043D\u0442","\u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E \u043E\u0431\u0443\u0447\u0435\u043D\u0438\u0435",t.tut>=1],["mates","\u{1F91D}","\u041E\u0434\u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430","\u0431\u043E\u0439 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u0436\u0438\u0432\u044B\u043C \u0438\u0433\u0440\u043E\u043A\u043E\u043C",t.mates>=1]]}add(t){for(let e in t)this.S[e]=e==="top"?Math.max(this.S.top,t[e]):(this.S[e]||0)+t[e];for(let e of this.medals)e[4]&&!this.S.got.includes(e[0])&&(this.S.got.push(e[0]),this.say(e[1]+" \u041D\u0430\u0433\u0440\u0430\u0434\u0430: "+e[2]));this.keep("stats",this.S)}}});var Jr,Pb,xs,Ib,mu,Zg=sn(()=>{Jr=[["f","\u0412\u043F\u0435\u0440\u0451\u0434","KeyW"],["b","\u041D\u0430\u0437\u0430\u0434","KeyS"],["l","\u0412\u043B\u0435\u0432\u043E","KeyA"],["r","\u0412\u043F\u0440\u0430\u0432\u043E","KeyD"],["jump","\u041F\u0440\u044B\u0436\u043E\u043A; \u0441 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435\u043C \u2014 \u043A\u0443\u0432\u044B\u0440\u043E\u043A","Space"],["crouch","\u041F\u0440\u0438\u0441\u0435\u0441\u0442\u044C","ControlLeft"],["run","\u0411\u0435\u0436\u0430\u0442\u044C","ShiftLeft"],["fire","\u041E\u0433\u043E\u043D\u044C","Mouse0"],["aim","\u041F\u0440\u0438\u0446\u0435\u043B","Mouse2"],["reload","\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430","KeyR"],["nade","\u0413\u0440\u0430\u043D\u0430\u0442\u0430: \u0434\u043E\u043B\u044C\u0448\u0435 \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u2014 \u0434\u0430\u043B\u044C\u0448\u0435 \u0431\u0440\u043E\u0441\u043E\u043A","KeyF"],["under","\u041F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0430\u044F \u0433\u0440\u0430\u043D\u0430\u0442\u0430","Mouse1"],["knife","\u041D\u043E\u0436","KeyQ"],["torch","\u0424\u043E\u043D\u0430\u0440\u0438\u043A","Digit1"],["s2","\u041F\u0438\u0441\u0442\u043E\u043B\u0435\u0442","Digit2"],["s3","\u0410\u0432\u0442\u043E\u043C\u0430\u0442","Digit3"],["s4","\u0420\u0443\u0436\u044C\u0451","Digit4"],["s5","\u0413\u0440\u0430\u043D\u0430\u0442\u043E\u043C\u0451\u0442","Digit5"],["rec","\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E: \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u044C, \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C","F9"],["next","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0435 \u043E\u0440\u0443\u0436\u0438\u0435","WheelDown"],["prev","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0435\u0435 \u043E\u0440\u0443\u0436\u0438\u0435","WheelUp"],["talk","\u0420\u0430\u0446\u0438\u044F: \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0438 \u0433\u043E\u0432\u043E\u0440\u0438\u0442\u044C","KeyE"],["map","\u041A\u0430\u0440\u0442\u0430","KeyM"],["tab","\u0421\u0447\u0451\u0442","Tab"]],Pb={Mouse0:"\u041B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438",Mouse1:"\u041D\u0430\u0436\u0430\u0442\u0438\u0435 \u043D\u0430 \u0440\u043E\u043B\u0438\u043A",Mouse2:"\u041F\u0440\u0430\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043C\u044B\u0448\u0438",Mouse3:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 1",Mouse4:"\u0411\u043E\u043A\u043E\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 2",WheelUp:"\u0420\u043E\u043B\u0438\u043A \u0432\u0432\u0435\u0440\u0445",WheelDown:"\u0420\u043E\u043B\u0438\u043A \u0432\u043D\u0438\u0437",Space:"\u041F\u0440\u043E\u0431\u0435\u043B",ControlLeft:"\u041B\u0435\u0432\u044B\u0439 Ctrl",ControlRight:"\u041F\u0440\u0430\u0432\u044B\u0439 Ctrl",ShiftLeft:"\u041B\u0435\u0432\u044B\u0439 Shift",ShiftRight:"\u041F\u0440\u0430\u0432\u044B\u0439 Shift",AltLeft:"\u041B\u0435\u0432\u044B\u0439 Alt",AltRight:"\u041F\u0440\u0430\u0432\u044B\u0439 Alt",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"Enter",Backspace:"Backspace",CapsLock:"Caps Lock",Backquote:"\u0401 / `",Minus:"\u2212",Equal:"=",BracketLeft:"\u0425 / [",BracketRight:"\u042A / ]",Semicolon:"\u0416 / ;",Quote:"\u042D / '",Comma:"\u0411 / ,",Period:"\u042E / .",Slash:". / /",Backslash:"\\"},xs=i=>i?Pb[i]||i.replace(/^Key|^Digit/,"").replace(/^Numpad/,"Num "):"\u043D\u0435 \u043D\u0430\u0437\u043D\u0430\u0447\u0435\u043D\u043E",Ib={ControlRight:"ControlLeft",ShiftRight:"ShiftLeft",ArrowUp:"f",ArrowDown:"b",ArrowLeft:"l",ArrowRight:"r",KeyC:"crouch"},mu=class{constructor(t,e){this.keep=e;let n=t("bind",{});this.m={};for(let[s,,r]of Jr)this.m[s]=typeof n[s]=="string"?n[s]:r}of(t){return this.m[t]}find(t){for(let n in this.m)if(this.m[n]===t)return n;let e=Ib[t];return e?this.m[e]!==void 0?e:this.find(e):""}set(t,e){let n=this.m[t],s=Object.keys(this.m).find(r=>r!==t&&this.m[r]===e);return this.m[t]=e,s&&(this.m[s]=n),this.keep("bind",this.m),s}reset(){for(let[t,,e]of Jr)this.m[t]=e;this.keep("bind",this.m)}}});var uS=q1(()=>{Un();cl();Tf();Jm();sg();ag();Hg();Wg();qg();Yg();Zg();var Vt=i=>document.getElementById(i),Hn=(i,t,e)=>Math.max(t,Math.min(e,i)),qe=Math.hypot,Jg=(i,t,e)=>i+(t-i)*e,Zt=()=>performance.now(),Ri=i=>Math.round(i*100)/100,_s=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),In=window.STORM,xe=window.APP||In&&{me:()=>JSON.parse(In.me()),people:async()=>JSON.parse(In.people()),send:(i,t)=>In.send(i,JSON.stringify(t)),near:i=>In.near(i),ip:()=>In.ip(),get inet(){return In.inet()},heat:()=>In.heat(),vibrate:i=>In.vibrate(i),ready:()=>In.ready(),exit:()=>In.exit(),progress:()=>JSON.parse(In.progress()),earn:i=>JSON.parse(In.earn(i)),buy:i=>JSON.parse(In.buy(i)),pose:()=>In.pose(),...In.rec?{rec:()=>JSON.parse(In.rec()),recCmd:i=>In.recCmd(JSON.stringify(i))}:{}}||{me:()=>({a:"me",n:"\u0418\u0433\u0440\u043E\u043A"}),people:async()=>[],send:()=>!1,exit(){}},mi=new URLSearchParams(location.search),Ae=mi.has("phone")||!mi.has("pc")&&matchMedia("(pointer: coarse)").matches,Zi=(i,t)=>{try{let e=JSON.parse(localStorage.getItem("st."+i));return e==null?t:e}catch{return t}},Mr=(i,t)=>{try{localStorage.setItem("st."+i,JSON.stringify(t))}catch{}},En={sens:Zi("sens",1),vol:Zi("vol",.7),gfx:Zi("gfx","auto"),turn:Zi("turn",1.5),gyro:Zi("gyro",1),pad:Zi("pad",1)},g1=["\u0427\u0451\u0440\u043D\u044B\u0435","\u0417\u0435\u043B\u0451\u043D\u044B\u0435"],Nt=new du;Nt.vol=En.vol;var nn=null,ce=new pu(xe,Zi,Mr,i=>{Wn(i),Iu(i),Nt.play("win",.4,null,1.3)}),Fn=new mu(Zi,Mr),yn=ce.order,Pi={},ja=i=>!!(Je[i]&&Je[i].gl),wu=Vt("gl"),cn=null,An=null,zs=null,Jn=null,fi=0,Yi=1,_l=1,yl=1,Lb=()=>{let i=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||4;if(!Ae){try{let e=document.createElement("canvas").getContext("webgl2"),n=e.getExtension("WEBGL_debug_renderer_info"),s=n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):"";if(/SwiftShader|Basic Render|llvmpipe/i.test(s))return 0;if(/Intel/i.test(s))return 2}catch{return 1}return 3}return i<=4||t<=2?0:t<=4||i<=6?1:2},Db=()=>En.gfx==="auto"?Hn(Zi("auto",Lb()),0,3):+En.gfx,Ub=()=>Math.min(window.devicePixelRatio||1,[.85,1,1.5,2][fi]);function sp(){if(!cn)return;_l=innerWidth,yl=innerHeight;let i=Math.round(Ub()*Yi*100)/100;cn.setPixelRatio(i),cn.setSize(_l,yl,!1),Jn.aspect=_l/yl,An.size(_l,yl)}addEventListener("resize",sp);async function Nb(i){let t=mi.has("ql")?+mi.get("ql"):Db();if(!(cn&&t===fi)){cn&&(cn.dispose(),location.reload()),fi=t,cn=new Hh({canvas:wu,antialias:fi>=1,powerPreference:"high-performance",preserveDrawingBuffer:mi.has("shots")}),cn.autoClear=!1,cn.info.autoReset=!1,mi.has("blank")&&(cn.render=cn.compile=()=>{}),cn.toneMapping=Zo,Jn=new Rn(74,2,.05,80),Jn.up.set(0,0,1),Jn.rotation.order="ZXY",await i(.1),An=new hu(cn,fi);for(let e of["rifle","knife"])An.gun(e),await i(.2);await ig(fi,e=>i(.35+e*.55)),sp()}}var Fb=()=>new Promise(i=>setTimeout(i,0)),Ha=async(i,t)=>{let e=Vt("load");e.classList.remove("hid"),t&&(e.querySelector("span").textContent=t),e.querySelector("i").style.width=Math.round(i*100)+"%",await Fb()},fe=null,He=null,Ml=null,Xe=null,ze=!1,gi=null,ge=1,ke=!0,Ie=null,$e=new Map,ht=null,x1=2,Le="home",Fe=new Map,Ci=new Map,Kg=0,xi=null,Hs=Zi("lvl",1),Qr=0,El=()=>Qr>Zt()?"map":"play",S={x:0,y:0,z:0,vx:0,vy:0,vz:0,h:Pn,r:.32,yaw:0,pitch:0,hp:100,dead:0,gun:"rifle",prev:"pistol",ammo:{},reload:0,reT:1,shotAt:-1e9,swing:-1e9,nadeAt:-1e9,held:!1,pend:!1,power:0,glAt:-1e9,glRel:-1e9,glSt:0,glNext:0,diedAt:0,hurtN:0,swAt:-1e9,nades:3,gl:4,torch:!1,aim:!1,crouch:!1,run:!1,roll:0,rollAt:-9,rd:[0,0],eye:Pn-.13,kick:0,step:0,tilt:0,shake:0,odd:0},xt={f:0,s:0,run:!1,crouch:!1,fire:!1,aim:!1,dx:0,dy:0,talk:!1},Ji=()=>(Fe.get(ge)||{}).team||0,bs=()=>ze&&!S.dead&&El()==="play"&&!xi&&Le==="",v1=()=>({mode:"team",wipe:1,mons:1,rounds:3,size:"m",time:8,goal:30,bots:2,skill:1,seed:1+Math.floor(Math.random()*9999),level:Hs,pl:[{id:1,n:xe.me().n,t:0}]}),Gs=()=>{for(let[i,t]of $e)t.send({c:"lb",l:ht,you:i});Le==="lobby"&&en()};function Ob(i){vr(),ke=!0,ge=1,gi=Math.random().toString(36).slice(2,12),ht=v1(),ht.mode=i,x1=2,ys={},pi("lobby"),mi.has("call")&&yp().then(()=>{for(let t of to)t.on&&t.talk&&ht&&!ze&&rp(t.k,t.n)})}var ys={};async function rp(i,t){ys[i]=Zt();let e=await xe.send(i,{t:"ar",k:"i",g:gi,n:xe.me().n,r:hl});Wn(e===!1?t+": \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438":"\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: "+t),en()}var Wn=i=>{qf=i;let t=Vt("say");t&&(t.textContent=i)},qf="";window.arenaMsg=(i,t,e)=>{if(!t||t.t!=="ar")return;if(t.k==="i"){if(ze&&El()==="play"&&!xi){xe.send(i,{t:"ar",k:"n",g:t.g,e:"busy"});return}if(Ms={a:i,g:t.g,n:String(e||t.n||"").slice(0,24),r:t.r},Ms.r!==hl){Ms=null,Wn("\u0420\u0430\u0437\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0438\u0433\u0440\u044B: \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 Talk Wi\u2011Fi \u043D\u0430 \u043E\u0431\u043E\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445");return}mi.get("join")===i&&!jg?(jg=!0,_1()):en();return}if(t.k==="y"&&ke&&t.g===gi&&ht){if(t.r!==hl){xe.send(i,{t:"ar",k:"n",g:t.g,e:"old"}),Wn("\u0423 \u0438\u0433\u0440\u043E\u043A\u0430 \u0434\u0440\u0443\u0433\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B");return}if(![...$e.values()].some(c=>c.addr===i)&&ht.pl.length>=8){xe.send(i,{t:"ar",k:"n",g:t.g,e:"full"});return}for(let[c,l]of $e)l.addr===i&&Xf(c,!0);let s=x1++,r=[0,1].map(c=>ht.pl.filter(l=>l.t===c).length),a=r[0]<=r[1]?0:1,o=new gl(xe,i,gi,!1,c=>Bb(s,c),c=>M1(s,c));$e.set(s,o),ht.pl.push({id:s,n:String(e||t.n||"\u0418\u0433\u0440\u043E\u043A").slice(0,20),t:a}),xe.send(i,{t:"ar",k:"w",g:gi}),delete ys[i],Wn("\u2705 "+(e||t.n)+" \u0432 \u0438\u0433\u0440\u0435"),Gs(),ze&&fe&&(fe.join(s,ht.pl[ht.pl.length-1].n,ht.mode==="mon"?0:a),kb(),o.send($f(s)));return}if(t.k==="n"){ke&&ys[i]?(delete ys[i],Wn((e||"\u0418\u0433\u0440\u043E\u043A")+": "+({busy:"\u0441\u0435\u0439\u0447\u0430\u0441 \u0438\u0433\u0440\u0430\u0435\u0442",old:"\u043D\u0443\u0436\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443",full:"\u043C\u0435\u0441\u0442 \u043D\u0435\u0442"}[t.e]||"\u043E\u0442\u043A\u0430\u0437")),en()):!ke&&Ie&&Ie.addr===i&&t.g===Ie.g&&(vr(),pi("home"),Wn(t.e==="full"?"\u0412 \u0438\u0433\u0440\u0435 \u0443\u0436\u0435 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432":"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0432\u043E\u0439\u0442\u0438 \u0432 \u0438\u0433\u0440\u0443"));return}if(t.k==="x"){if(ke)for(let[s,r]of $e)r.addr===i&&r.g===t.g&&Xf(s);else Ie&&Ie.addr===i&&Ie.g===t.g&&Tu("\u0418\u0433\u0440\u0443 \u0437\u0430\u043A\u0440\u044B\u043B\u0438");return}if(t.k==="w"){!ke&&Ie&&Ie.addr===i&&Wn("\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0441\u044C\u2026");return}let n=ke?[...$e.values()].find(s=>s.addr===i&&s.g===t.g):Ie&&Ie.addr===i&&Ie.g===t.g?Ie:null;n&&n.signal(t)};var Ms=null,jg=!1;function _1(){let i=Ms;if(Ms=null,!i)return;vr(),ke=!1,ht=null;let t=Ie=new gl(xe,i.a,i.g,!1,zb,e=>nn&&nn.play(e));t.caller=!0,xe.send(i.a,{t:"ar",k:"y",g:i.g,n:xe.me().n,r:hl}),setTimeout(()=>{Ie===t&&!t.dead&&t.dial()},350),pi("wait"),Wn("\u0412\u0445\u043E\u0436\u0443 \u0432 \u0438\u0433\u0440\u0443: "+i.n+"\u2026")}function Xf(i,t){let e=$e.get(i),n=ht&&ht.pl.find(s=>s.id===i);e&&(e.close(),$e.delete(i)),ht&&(ht.pl=ht.pl.filter(s=>s.id!==i)),fe&&(fe.leave(i),t||b1()),n&&!t&&(Wn(n.n+" \u0432\u044B\u0448\u0435\u043B"),Iu("\u{1F6AA} "+n.n+" \u0432\u044B\u0448\u0435\u043B")),Gs()}function vr(){for(let i of $e.values())xe.send(i.addr,{t:"ar",k:"x",g:i.g}),i.close();$e.clear(),Ie&&(xe.send(Ie.addr,{t:"ar",k:"x",g:Ie.g}),Ie.close(),Ie=null),Sl(),ht=null}function Tu(i){Ie&&Ie.close(),Ie=null,Sl(),ht=null,ke=!0,pi("home"),Wn(i)}var y1=(i,t)=>{let e=JSON.stringify(i);for(let n of $e.values())n.send(e,t)};function Bb(i,t){let e=ht&&ht.pl.find(n=>n.id===i);if(e)if(t.c==="tm"&&!ze&&ht.pl.filter(n=>n.t===(t.t?1:0)).length<4)e.t=t.t?1:0,Gs();else if(t.c==="rd"){let n=$e.get(i);n.ready=!0,n.kit=Array.isArray(t.k)?t.k.filter(s=>Je[s]).slice(0,5):[]}else if(fe)if(t.c==="st"&&Array.isArray(t.s))fe.state(i,t.s);else if(t.c==="s"&&Je[t.g]&&Array.isArray(t.d)){let n={c:"s",i,g:t.g,d:t.d,l:+t.l||20,e:t.e?1:0};Cl(n,i)}else t.c==="h"&&Array.isArray(t.l)?t.l.slice(0,12).forEach(n=>fe.hit(i,n)):t.c==="g"&&Array.isArray(t.p)&&Array.isArray(t.v)&&fe.nade(i,{k:t.k,p:t.p.map(Number),v:t.v.map(Number)});else return}var Cl=(i,t)=>{let e=JSON.stringify(i);for(let[n,s]of $e)n!==t&&s.send(e);t!==ge&&C1(i)};function M1(i,t){let e=fe?(fe.P.get(i)||{}).team:(ht.pl.find(n=>n.id===i)||{}).t;if(!(t.length>1e3)){t[0]=i,nn&&i!==ge&&e===(fe?Ji():ht.pl[0].t)&&nn.play(t);for(let[n,s]of $e)n!==i&&(fe?(fe.P.get(n)||{}).team:(ht.pl.find(r=>r.id===n)||{}).t)===e&&s.voice(t)}}var Qg=i=>ht.pl.filter(t=>t.t===i).length,$f=i=>({c:"go",seed:ht.seed,size:ht.size,mode:ht.mode,goal:ht.wipe&&ht.mode==="team"?ht.rounds:ht.goal,wipe:ht.mode==="team"&&ht.wipe?1:0,mons:ht.mons?1:0,tut:ht.tut?1:0,level:ht.level,you:i,kits:[...new Set([...yn,...[...$e.values()].flatMap(t=>t.kit||[])])],wait:Math.max(0,Qr-Zt()),pl:[...fe.P.values()].map(t=>[t.id,t.name,t.team,Ri(t.x),Ri(t.y),Ri(t.yaw)])});function b1(){if(!fe||!ht.bots)return;let i=ht.bots;for(let t of ht.mode==="mon"?[0]:[0,1]){let e=[...fe.P.values()].filter(n=>n.team===t).length;for(let n=e;n<i;n++){let s=fe.bot(t);Cl({c:"jn",p:[s.id,s.name,s.team]})}}}function kb(){if(!fe)return;for(let t of[0,1]){let e=[...fe.P.values()].filter(s=>s.team===t),n=e.filter(s=>s.bot);for(let s=0;s<e.length-Math.max(ht.bots,1)&&s<n.length&&e.length>1;s++)fe.leave(n[s].id)}let i=[...fe.P.values()].map(t=>[t.id,t.name,t.team]);Cl({c:"pl",p:i})}async function Au(){if(ht){if(!document.createElement("canvas").getContext("webgl2")){Wn("\u042D\u0442\u0430 \u0438\u0433\u0440\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 WebGL 2: \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 Chrome \u0438 Android System WebView");return}Nt.start(),ht.level=Math.max(1,ht.level|0),ht.tut||Mr("lob",{size:ht.size,bots:ht.bots,skill:ht.skill,time:ht.time,goal:ht.goal,wipe:ht.wipe,mons:ht.mons,rounds:ht.rounds});for(let i of $e.values())i.ready=!1,i.send({c:"ld",seed:ht.seed,size:ht.size});await Yf(ht.seed,ht.size),fe=new Zh({maze:He,mode:ht.mode,time:ht.time*60,goal:ht.wipe&&ht.mode==="team"?ht.rounds:ht.goal,wipe:ht.mode==="team"&&!!ht.wipe,mons:!!ht.mons,tut:!!ht.tut,level:ht.level,skill:[.2,.5,.85][ht.skill],emit:i=>Cl(i)}),ze=!0,xi=null;for(let i of ht.pl)fe.join(i.id,i.n,ht.mode==="mon"?0:i.t);b1();for(let i=0;i<80&&[...$e.values()].some(t=>!t.ready);i++)await new Promise(t=>setTimeout(t,250));Qr=Zt()+(mi.has("fast")?300:ht.tut?1200:9e3);for(let[i,t]of $e)t.send($f(i));S1($f(ge))}}async function zb(i){i.c==="lb"?(ht=i.l,ge=i.you,!ze&&["wait","lobby","end","home"].includes(Le)?pi("lobby"):Le==="lobby"&&en()):i.c==="ld"?(pi("wait"),Wn("\u0413\u043E\u0442\u043E\u0432\u043B\u044E \u043A\u0430\u0440\u0442\u0443\u2026"),await Yf(i.seed,i.size),Ie&&Ie.send({c:"rd",k:ce.order})):i.c==="go"?((!He||He.seed!==i.seed||He.size!==i.size)&&await Yf(i.seed,i.size),ge=i.you,ze=!0,xi=null,Qr=Zt()+i.wait,S1(i)):i.c==="z"?ze&&gi&&A1(i):i.c==="by"?Tu("\u0425\u043E\u0437\u044F\u0438\u043D \u0437\u0430\u043A\u0440\u044B\u043B \u0438\u0433\u0440\u0443"):ze&&C1(i)}async function Yf(i,t){ze=Lu=!1,ni=null,Vt("ui").innerHTML="",nn&&(nn.on=!1),await Ha(.02,"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u0438\u0433\u0440\u0443\u2026"),await Nb(n=>Ha(n*.5)),yn=ce.order;for(let n of yn)An.gun(n),await Ha(.55);await Ha(.6,"\u0421\u0442\u0440\u043E\u044E \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442\u2026"),Ml&&Ml.dispose(),Fe.forEach(n=>n.b&&n.b.drop()),Fe.clear(),Ci.clear(),zs=new Is,zs.add(new Vo(16777215,9080728,1.5));let e=new Ur(16774888,2.1);e.position.set(.4,.3,1),zs.add(e),He=new Xh(i,t),Ml=new Kh(He,zs,fi),await Ml.build(n=>Ha(.6+n*.35)),Gb(),Xe=new nu(zs,He,fi),Xe.smoke([1,1,1]),cn.compile(zs,Jn),cn.compile(An.s,An.c),await Ha(1),Vt("load").classList.add("hid")}var xr=null;function Gb(){let i=He.W*3,t=He.D*3;xr={n:i,m:t,a:new Float32Array(i*t*3)};for(let e=0;e<t;e++)for(let n=0;n<i;n++){let s=[n+.5,e+.5,1.2],r=.02,a=.022,o=.028;for(let c of He.lamps){let l=c.x-s[0],h=c.y-s[1],f=l*l+h*h+2.6;if(f>80)continue;let d=Math.sqrt(f);if(He.ray(s,[l/d,h/d,1.6/d],d).t<d-.4)continue;let p=c.p/(1.1+f*.55)*.85;r+=c.c[0]*p,a+=c.c[1]*p,o+=c.c[2]*p}xr.a.set([r,a,o],(e*i+n)*3)}}var t1=(i,t)=>{let e=(Hn(t|0,0,xr.m-1)*xr.n+Hn(i|0,0,xr.n-1))*3;return[xr.a[e],xr.a[e+1],xr.a[e+2]]};function S1(i){ni=null,gi=gi||"g",Fe.forEach(n=>n.b&&n.b.drop()),Fe.clear(),Ci.forEach(n=>n.o&&n.o.removeFromParent()),Ci.clear(),Xe.clear();for(let n of i.pl)Zf(n);let t=Fe.get(ge),e=i.pl.find(n=>n[0]===ge);he={mode:i.mode,goal:i.goal,level:i.level,wipe:!!i.wipe,mons:!!i.mons,tut:!!i.tut},yn=ce.order,Pi=Object.fromEntries([...yn,"knife"].map(n=>[n,ce.gun(n,i.mode==="mon")])),w1=ce.P.tot,ap=1,Vb((i.kits||[]).filter(n=>Je[n])),(!ke||$e.size)&&ce.add({mates:1}),T1(e[3],e[4],e[5]),vs=[0,0],Pu=0,$a=null,Vt("ui").innerHTML="",Le="",Vt("hud").classList.remove("hid"),Ae&&Vt("touch").classList.remove("hid"),jb(),he.tut||bu(!0),Ae||(pp(),xe.grab&&xe.grab()),Nt.play("rack",.6),he.tut&&(We={i:0,t:Zt(),n:0}),nn&&(nn.on=!1)}var w1=0,ap=1,We=null;function Vb(i){i=i.filter(e=>e!=="knife");let t=()=>{let e=i.pop();!e||!An||(An.world(e),setTimeout(t,120))};setTimeout(t,300)}var he={mode:"team"},vs=[0,0],Pu=0,$a=null,Zf=([i,t,e,n=0,s=0,r=0])=>{let a={id:i,n:t,team:e,k:"t"+e,x:n,y:s,z:0,tx:n,ty:s,tz:0,vx:0,vy:0,yaw:r,tyaw:r,pitch:0,tp:0,fl:0,gun:"rifle",hp:100,at:Zt(),kills:0,deaths:0,hurt:0,dt0:0,seen:0,step:0};return Fe.set(i,a),a},Hb=()=>{S.ammo={};for(let i in Pi)S.ammo[i]=[Pi[i].mag,Pi[i].res];S.nades=3,S.gl=4};function T1(i,t,e){Object.assign(S,{x:i,y:t,z:0,vx:0,vy:0,vz:0,yaw:e,pitch:0,hp:100,dead:0,reload:0,roll:0,gun:yn[1],prev:yn[0],swAt:Zt(),aim:!1,h:Pn,eye:Pn-.13,glSt:0,glRel:-1e9,held:!1,pend:!1,hurtN:0}),xt.aim=!1,Hb()}function Sl(){ze=Lu=!1,We=null,xi=null,fe=null,gi=null,Qr=0,Fe.forEach(i=>i.b&&i.b.drop()),Fe.clear(),Ci.forEach(i=>i.o&&i.o.removeFromParent()),Ci.clear(),Vt("hud").classList.add("hid"),Vt("touch").classList.add("hid"),Vt("mapv").classList.add("hid"),Vt("tab").classList.add("hid"),Vt("tutb")&&Vt("tutb").remove(),document.pointerLockElement&&document.exitPointerLock(),nn&&(nn.on=!1)}function A1(i){let t=Zt();vs=i.s,Pu=i.l,$a=i.k||null;let e=new Set;for(let[n,s,r,a,o,c,l,h,f,d,p]of i.p){e.add(n);let u=Fe.get(n);if(u){if(u.kills=d,u.deaths=p,n===ge){f>0&&S.dead===0&&(S.hp=f),u.hp=f;continue}e1(u,s,r,a,o,t),u.tp=c,u.fl=l,u.gun=h,f>0&&u.hp<=0&&(u.x=s,u.y=r),f<=0&&u.hp>0&&(u.dt0=t),u.hp=f}}for(let[n,s,r,a,o,c,l,h,f]of i.m){e.add(n);let d=Fe.get(n);d||(d={id:n,k:s,m:!0,x:r,y:a,z:0,tx:r,ty:a,tz:0,vx:0,vy:0,yaw:o,tyaw:o,at:t,seen:0,voice:t+Math.random()*1500,hurt:0},Fe.set(n,d),l<1&&Nt.play("dig",.8,[r,a,.3],1,Ei())),e1(d,r,a,0,o,t),c!==d.s&&c==="bite"&&Nt.play(s==="monster"?"chomp":"bite",1,[r,a,1],s==="brute"?.7:1,Ei()),d.s=c,d.ut=t-l*1e3,d.dur=h,d.hp=f,d.v=qe(d.vx,d.vy)}for(let[n,s]of Fe)e.has(n)||(s.b&&s.b.drop(),Fe.delete(n))}var e1=(i,t,e,n,s,r)=>{let a=Math.max(.02,(r-i.at)/1e3);if(a<.6){let o=Math.min(1,a*12);i.vx+=((t-i.tx)/a-i.vx)*o,i.vy+=((e-i.ty)/a-i.vy)*o}else i.vx=i.vy=0;qe(t-i.x,e-i.y)>4&&(i.x=t,i.y=e,i.vx=i.vy=0),i.tx=t,i.ty=e,i.tz=n,i.tyaw=s,i.at=r};function E1(){let i=Zt();if(vs=fe.score,Pu=fe.left,$a=fe.mode==="mon"?[fe.dead,fe.total]:null,i-Kg>50){Kg=i;let t=fe.snap();A1(t),$e.size&&y1(t,!0)}}var Ya=i=>{let t=Fe.get(i);return t?t.n||{zombie:"\u0417\u043E\u043C\u0431\u0438",monster:"\u041C\u043E\u043D\u0441\u0442\u0440",brute:"\u0413\u0440\u043E\u043C\u0438\u043B\u0430"}[t.k]:"\u041C\u043E\u043D\u0441\u0442\u0440"},n1=i=>{let t=Fe.get(i);return!t||t.m?"#ffb86b":t.team?"#9dff6a":"#ff8d7e"};function C1(i){let t=Fe.get(i.i);if(i.c==="s"){if(!t||i.i===ge)return;let e=[t.x,t.y,t.z+(t.fl&1?.95:1.42)],n=Math.cos(t.yaw),s=Math.sin(t.yaw),r=[e[0]+s*.55+n*.12,e[1]+n*.55-s*.12,e[2]],a=e.map((l,h)=>l+i.d[h]*i.l);if(i.g==="knife"){Nt.play("swing",.7,e,1,Ei());return}if(Nt.play(i.g,1.15,e,.96+Math.random()*.08,Ei()),t.b&&(t.b.kick=1),t.show||qe(a[0]-S.x,a[1]-S.y)<14)if(Xe.tracer(r,a),Xe.flash(r,[5,3,1.3],5,.06),t.show&&Xe.put([r[0],r[1],r[2]],[0,0,0],.06,.35,.5,[3,1.9,.8],1,0,0,.5),i.e)Xe.blood(a,i.d,5);else{let l=He.ray(e,i.d,60);l.n&&Xe.chip(e.map((h,f)=>h+i.d[f]*l.t),l.n,l.k)}let o=Hn((S.x-e[0])*i.d[0]+(S.y-e[1])*i.d[1],0,i.l);qe(e[0]+i.d[0]*o-S.x,e[1]+i.d[1]*o-S.y)<1.2&&o>2&&Nt.play("bounce",.35,null,2.2)}else if(i.c==="hu")i.i===ge?(S.hp=i.h,S.hurtN++,Jf=Math.min(1,.35+i.d/60),S.shake=Math.min(1,S.shake+i.d/60),xe.vibrate&&xe.vibrate(Math.min(300,60+i.d*4)),Nt.play(i.d>30?"man2":"man1",.7),i.x!==void 0&&bl.push({x:i.x,y:i.y,t:Zt()})):t&&(t.hurt=Zt(),i.b===ge&&Ja(!1),Math.random()<.6&&Nt.play("man"+(1+Math.round(Math.random())),.8,[t.x,t.y,1.4],1,Ei()));else if(i.c==="kl"){if(Iu(`<span style="color:${n1(i.b)}">${i.b?_s(Ya(i.b)):"\u0412\u0437\u0440\u044B\u0432"}</span> ${i.z===0?"\u{1F3AF}":{knife:"\u{1F52A}",hand:"\u{1F4A3}",gl:"\u{1F4A5}",rocket:"\u{1F680}",zombie:"\u{1F9DF}",monster:"\u{1F479}",brute:"\u{1F479}"}[i.g]||"\u{1F52B}"} <span style="color:${n1(i.i)}">${_s(Ya(i.i))}</span>`),i.b===ge&&i.i!==ge){Ja(!0);let e=t&&he.mode==="team"&&t.team===Ji();e||(gu(t&&/^🤖/.test(t.n)?15:25,i.z===0),ce.add({kills:1,...i.z===0?{heads:1}:{},...i.g==="knife"?{knife:1}:{},...["hand","gl","rocket"].includes(i.g)?{boom:1}:{},...i.g==="gl"?{gl:1}:{}})),jr(e?"\u270B \u042D\u0422\u041E \u0421\u0412\u041E\u0419: \u22121":"\u0423\u0411\u0418\u0422: "+Ya(i.i),1400)}i.i===ge&&(S.diedAt=Zt(),S.dead=he.wipe?1/0:Zt()+(he.mode==="mon"?9e3:5e3),S.pend=S.held=!1,Ln=0,S.hp=0,S.aim=xt.fire=!1,S.reload=0,S.kb=i.b),t&&(t.dt0=Zt(),t.show&&Xe.pool([t.x,t.y,0],1.1))}else if(i.c==="mk")i.b===ge&&(Ja(!0),he.tut?We&&We.n++:(gu(cr[i.k].xp*(he.mode==="mon"?1+(he.level-1)*.02:1),i.z===0),ce.add({mons:1,...i.k==="brute"?{brute:1}:{},...i.z===0?{heads:1}:{}}))),t&&(t.s="die",Nt.play(t.k==="monster"?"beast3":"zombie3",1,[t.x,t.y,1],t.k==="brute"?.7:1,Ei()),t.show&&Xe.pool([t.x,t.y,0],.9,t.k==="monster"));else if(i.c==="sp")i.i===ge?T1(i.x,i.y,i.a):t&&(t.x=t.tx=i.x,t.y=t.ty=i.y,t.vx=t.vy=0,t.hp=100);else if(i.c==="bk")i.i===ge&&(S.x=i.x,S.y=i.y,S.z=i.z);else if(i.c==="g")Ci.set(i.n,{id:i.n,k:i.k,p:[...i.p],v:[...i.v],t:0,by:i.i}),i.i!==ge&&Nt.play({hand:"throw",gl:"gl",rocket:"launch"}[i.k],1,i.p,1,Ei());else if(i.c==="x"){let e=Ci.get(i.n);e&&(e.o&&e.o.removeFromParent(),Ci.delete(i.n),e.by===ge&&e.k==="gl"&&S.glSt===1&&(S.glSt=2,S.glNext=Zt()+350)),Xe.boom(i.p,i.k==="rocket");let n=qe(i.p[0]-S.x,i.p[1]-S.y);Nt.play(i.k==="rocket"?"bigboom":"boom",1.7,i.p,1,Ei()),n<9&&(Nt.play("debris",.7,i.p,1,Ei()),S.shake=Math.min(1.6,S.shake+1.7/(1+n*.5)),xe.vibrate&&xe.vibrate(Math.round(260/(1+n*.3))))}else if(i.c==="rd"){vs=i.s;let e=i.w===Ji();jr(i.w<0?"\u{1F91D} \u041D\u0418\u0427\u042C\u042F \u0412 \u0420\u0410\u0423\u041D\u0414\u0415":e?"\u{1F6A9} \u0420\u0410\u0423\u041D\u0414 \u0412\u0410\u0428":"\u{1F480} \u0420\u0410\u0423\u041D\u0414 \u041F\u0420\u041E\u0418\u0413\u0420\u0410\u041D",4200),Nt.play("win",e?.8:.35,null,e?1.1:.7),e&&(gu(40),ce.add({rounds:1,...!S.hurtN&&!S.dead?{clean:1}:{}}))}else if(i.c==="rs")ap=i.n,Ci.forEach(e=>e.o&&e.o.removeFromParent()),Ci.clear(),jr("\u0420\u0410\u0423\u041D\u0414 "+i.n,1800);else if(i.c==="jn")Fe.has(i.p[0])||Zf(i.p);else if(i.c==="pl"){let e=new Set(i.p.map(n=>n[0]));for(let n of i.p)Fe.get(n[0])||Zf(n);for(let[n,s]of Fe)!s.m&&!e.has(n)&&(s.b&&s.b.drop(),Fe.delete(n))}else i.c==="end"&&(xi={w:i.w,at:Zt()},vs=i.s,i.w===(he.mode==="mon"?0:Ji())&&(gu(he.mode==="mon"?50+he.level*5:100),ce.add(he.mode==="mon"?{top:he.level}:{wins:1})),he.mode==="mon"&&i.w===0&&he.level>=Hs&&(Hs=Math.min(100,he.level+1),Mr("lvl",Hs)),Nt.play("win",i.w===(he.mode==="mon"?0:Ji())?.9:.4,null,i.w===(he.mode==="mon"?0:Ji())?1:.7),setTimeout(()=>{xi&&hS()},2600))}var Ei=()=>{let i=S.dead&&Ln>0&&Fe.get(Ln)||S;return{p:[i.x,i.y,i.z+1.6],r:[Math.cos(i.yaw),-Math.sin(i.yaw)],wall:t=>!He.sees([i.x,i.y,i.z+1.5],[t[0],t[1],Math.max(.3,t[2]||1)])}};function gu(i,t){he.tut||(i=Math.round(i+(t?10:0)),ce.earn(i),Iu("\u2B50 +"+i+" \u043E\u043F\u044B\u0442\u0430"))}var Ws=i=>{if(ke){if(!fe)return;i.c==="s"?Cl(i,ge):i.c==="h"?i.l.forEach(t=>fe.hit(ge,t)):i.c==="g"&&fe.nade(ge,i)}else Ie&&Ie.send(i)},eo=()=>[S.x,S.y,S.z+S.eye],ta=()=>Zt()-S.swAt<330||S.held||Zt()-S.nadeAt<620||Zt()-S.swing<430||S.roll>0;function Rl(i){!bs()||!Pi[i]||S.held||S.gun===i||Zt()-S.swAt<250||(S.prev=S.gun,S.gun=i,S.swAt=Zt(),S.reload=0,S.aim=!1,xt.aim=!1,Nt.play("rack",.45,null,1.15))}function Za(){let i=Pi[S.gun],t=S.ammo[S.gun];if(!bs()||S.reload||ta()||!i.reload||t[0]>=i.mag||!t[1])return;S.reload=Zt()+i.reload,S.reT=i.reload,S.aim=!1,Nt.play("magout",.8);let e=S.gun,n=S.reload;setTimeout(()=>{S.reload===n&&S.gun===e&&Nt.play("magin",.9)},i.reload*.68),setTimeout(()=>{S.reload===n&&S.gun===e&&Nt.play("rack",.8)},i.reload*.82)}function op(i,t,e){let n=He.ray(i,t,e),s={t:n.t,w:n};for(let r of Fe.values()){if(r.id===ge||r.hp<=0||r.s==="die")continue;let a=r.m?cr[r.k]:null,o=Yh(i,t,r,a?a.h:r.fl&9?hr:Pn,a?a.r:.3,r.k==="monster");o&&o.t<s.t&&(s={...o,e:r})}return s}function _u(){let i=S.gun,t=Pi[i],e=Zt(),n=S.ammo[i];if(!bs()||ta()||S.reload||e-S.shotAt<t.delay-2)return!1;if(n[0]<=0)return(e-S.dry>300||!S.dry)&&(S.dry=e,Nt.play("dry",.8)),Za(),!1;S.shotAt=e,n[0]--;let s=eo(),r=qe(S.vx,S.vy);if(S.kick=Math.min(1.6,S.kick+t.kick*.5),S.pitch=Hn(S.pitch+t.kick*(S.aim?.006:.011),-1.45,1.45),S.yaw+=(Math.random()-.5)*t.kick*.008,xe.vibrate&&!t.jet&&xe.vibrate(t.auto?25:45),t.jet)return qb(t,s,e),n[0]||setTimeout(Za,260),!0;if(t.shell){let d=bi(S.yaw,S.pitch),p=[s[0]+d[0]*.5+Math.cos(S.yaw)*.12,s[1]+d[1]*.5-Math.sin(S.yaw)*.12,s[2]-.1];return Ws({c:"g",k:"rocket",p:p.map(Ri),v:d.map(u=>Ri(u*17))}),Nt.play("launch",1),Xe.smoke(p,2),!0}Nt.play(i,.95,null,.97+Math.random()*.06);let a=t.spread*(S.aim?t.zoom?.04:.3:t.zoom?2:1)*(1+r*.16+(S.ground?0:1.2))*(xt.crouch?.7:1),o=Math.sqrt(Math.random())*a,c=Math.random()*6.283,l=bi(S.yaw+Math.cos(c)*o,S.pitch+Math.sin(c)*o),h=op(s,l,60),f=R1();return t.quiet||Xe.flash(f,[6,3.6,1.5],6,.06),e-(S.trT||0)>90&&(S.trT=e,Xe.tracer(f,s.map((d,p)=>d+l[p]*h.t))),h.e?(Xe.blood(s.map((d,p)=>d+l[p]*h.t),l,8,h.e.k==="monster"),Ws({c:"h",l:[{g:i,z:h.z,...h.e.m?{m:h.e.id}:{p:h.e.id}}]}),h.e.m&&Ja(!1)):h.w.n&&Xe.chip(s.map((d,p)=>d+l[p]*h.t),h.w.n,h.w.k),Ws({c:"s",i:ge,g:i,d:l.map(d=>Math.round(d*1e3)/1e3),l:Ri(h.t),e:h.e?1:0}),n[0]||setTimeout(Za,260),!0}var Wb=(i,t,e,n)=>{for(let s=0;s<n;s++){let r=9+Math.random()*4,a=t.map(o=>o*r+(Math.random()-.5)*1.5);Xe.put(i,[a[0],a[1],a[2]+.5],Math.min(.75,e/r),.1,.9+Math.random()*.5,[2.6,1+Math.random()*.4,.22],.75,.05,.6)}Math.random()<.2&&Xe.put(i.map((s,r)=>s+t[r]*e*.8),[0,0,.8],1.2,.5,1.4,[.05,.045,.04],.35,1,.3)};function qb(i,t,e){let n=bi(S.yaw,S.pitch),s=He.ray(t,n,i.jet),r=s.t;Wb(R1(),n,r,2),e-(S.jetT||0)>240&&(S.jetT=e,Nt.play("flame",.7,null,.95+Math.random()*.1),Xe.flash(t.map((o,c)=>o+n[c]*Math.min(3,r)),[6,3,.8],7,.3),Ws({c:"s",i:ge,g:"flame",d:n.map(o=>Ri(o)),l:Ri(r),e:0}),s.n&&r<7&&Xe.decal(t.map((o,c)=>o+n[c]*r),s.n,.7,[.01,.008,.006],.5,[0,.5]));let a=[];for(let o of Fe.values()){if(o.id===ge||o.hp<=0||o.s==="die")continue;let c=o.x-t[0],l=o.y-t[1],h=o.z+.9-t[2],f=qe(c,l,h),d=(c*n[0]+l*n[1]+h*n[2])/Math.max(.2,f);f>i.jet||d<1-.018-.1/(1+f*f)||!He.sees(t,[o.x,o.y,o.z+.9])||(a.push({g:"flame",z:1,...o.m?{m:o.id}:{p:o.id}}),o.hurt=e)}a.length&&(Ws({c:"h",l:a.slice(0,3)}),Ja(!1))}var R1=()=>{let i=bi(S.yaw,S.pitch),t=eo(),e=S.aim?.02:.11;return[t[0]+i[0]*.7+Math.cos(S.yaw)*e,t[1]+i[1]*.7-Math.sin(S.yaw)*e,t[2]+i[2]*.7-.07]};function lp(){let i=Zt();!bs()||i-S.swing<560||ta()||(S.swing=i,S.reload=0,S.aim=!1,Nt.play("swing",.9),Ws({c:"s",i:ge,g:"knife",d:[0,1,0],l:1}),setTimeout(()=>{if(S.dead||!ze)return;let t=eo(),e=null;for(let n of[0,-.22,.22,-.4,.4]){let s=op(t,bi(S.yaw+n,S.pitch-.08),Je.knife.melee);s.e&&(!e||s.t<e.t)&&(e=s)}e&&(Nt.play("stab",1),Ja(!1),Xe.blood([e.e.x,e.e.y,e.e.z+1.2],bi(S.yaw,0),10,e.e.k==="monster"),Ws({c:"h",l:[{g:"knife",z:e.z===0?0:1,...e.e.m?{m:e.e.id}:{p:e.e.id}}]}))},150))}function cp(){let i=Zt();!bs()||S.nades<=0||ta()||i-S.nadeAt<900||(S.nadeAt=i,S.held=S.pend=!0,S.power=0,S.reload=0,S.aim=!1,Nt.play("pin",.8))}function hp(){S.held=!1}function Xb(i,t){if(!S.pend)return;if(S.dead||!ze){S.pend=S.held=!1;return}if(S.held){i-S.nadeAt>185&&(S.nadeAt=i-185,S.power=Math.min(1,S.power+t/.8));return}if(i-S.nadeAt<258)return;S.pend=!1,S.nades--,Nt.play("throw",.8);let e=bi(S.yaw,Hn(S.pitch+.13,-1.4,1.45)),n=eo(),s=9.5+7*S.power,r=S.yaw,a=[n[0]+e[0]*.35-Math.cos(r)*.12,n[1]+e[1]*.35+Math.sin(r)*.12,n[2]+.02],o=He.ray(n,e,.6);if(o.t<.5)for(let c=0;c<3;c++)a[c]=n[c]+e[c]*Math.max(0,o.t-.15);Ws({c:"g",k:"hand",p:a.map(Ri),v:[e[0]*s+S.vx,e[1]*s+S.vy,e[2]*s+Math.max(0,S.vz*.5)+.6].map(Ri)})}function up(){let i=Zt();if(!bs())return;if(!ja(S.gun)){ja(yn[1])?Rl(yn[1]):jr("\u041F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A \u0435\u0441\u0442\u044C \u0443 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0430 \u0438 \u043A\u0430\u043B\u0430\u0448\u043D\u0438\u043A\u043E\u0432\u0430",1800);return}if(S.gl<=0||S.glSt||ta()||S.reload)return;S.gl--,S.glAt=i,S.glSt=1,S.kick=1.4;let t=bi(S.yaw,S.pitch+.035),e=eo();Nt.play("gl",1),Ws({c:"g",k:"gl",p:[e[0]+t[0]*.5,e[1]+t[1]*.5,e[2]-.12].map(Ri),v:t.map(n=>Ri(n*26))})}function $b(i){if(S.glSt===1&&i-S.glAt>5e3&&(S.glSt=2,S.glNext=i),S.glSt===2&&!S.gl){S.glSt=0;return}let t=ja(S.gun)&&!S.reload&&!ta()&&bs();S.glSt===2&&i>S.glNext&&t?(S.glSt=3,S.glRel=i,setTimeout(()=>{S.glSt===3&&Nt.play("magin",.8)},850)):S.glSt===3&&(i-S.glRel>=1450?S.glSt=0:t||(S.glSt=2,S.glRel=-1e9,S.glNext=i))}function dp(){!ze||S.dead||(S.torch=!S.torch,Nt.play("torch",.9))}function fp(){if(We&&(We.j=(We.j||0)+1),!bs()||!S.ground||S.roll>0)return;let i=qe(xt.f,xt.s);if(i>.35){if(Zt()-S.rollAt<900)return;S.rollAt=Zt(),S.roll=.55;let t=xt.f/i,e=xt.s/i,n=S.yaw;S.rd=[Math.sin(n)*t+Math.cos(n)*e,Math.cos(n)*t-Math.sin(n)*e,t,e],S.reload=0,S.aim=!1,Nt.play("swing",.6,null,.8),We&&(We.r=1)}else Zt()-(S.landAt||0)>90&&(S.vz=4.05,S.ground=!1,S.land=Math.max(S.land||0,.12))}async function Tl(i){if(!(!ze&&Le!=="lobby")){if(nn||(Nt.start(),nn=new uu(Nt.a,Nt.out,t=>{t[0]=ge,_n.on&&_n.set.mic==="talk"&&xe.recCmd({c:"voice",d:btoa(String.fromCharCode(...t))}),ke?M1(ge,t):Ie&&Ie.voice(t)})),i&&!nn.src){if(!await nn.open()){jr("\u{1F3A4} \u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443",2500);return}if(!xt.talk)return}nn.on!==i&&Nt.play("torch",.4,null,i?1.5:1.2),nn.on=i}}function Yb(i){let t=Zt();if(!ze)return;if(S.reload&&t>=S.reload){let g=S.ammo[S.gun],x=Pi[S.gun],_=Math.min(x.mag-g[0],g[1]);g[0]+=_,g[1]-=_,S.reload=0}Xb(t,i),$b(t);let e=bs();tS(e),e||(xt.dx=xt.dy=0);let n=S.aim&&Je[S.gun].zoom?1.15/Je[S.gun].zoom:S.aim?.65:1;if(S.dyaw=xt.dx*n,S.dpit=xt.dy*n,S.yaw+=S.dyaw,S.pitch=Hn(S.pitch-S.dpit,-1.45,1.45),xt.dx=xt.dy=0,xt.fire&&e){let g=Pi[S.gun];if(g.auto){let x=0;if(t-S.shotAt>200)_u();else for(;t-S.shotAt>=g.delay&&x++<3;){let _=S.shotAt;if(!_u())break;S.shotAt=Math.max(_+g.delay,t-g.delay)}}else xt.held||_u();xt.held=!0}else xt.held=!1;S.aim=xt.aim&&e&&!S.reload&&!ta()&&!S.run;let s=xt.crouch||S.roll>0;if(s)S.h=hr;else if(S.h<Pn){let g={...S,h:Pn};He.near(S.x,S.y).some(x=>x.z0<S.z+Pn&&x.z1>S.z+hr+.05&&S.x+.25>x.x0&&S.x-.25<x.x1&&S.y+.25>x.y0&&S.y-.25<x.y1)||(S.h=Pn)}let r=e?xt.f:0,a=e?xt.s:0,o=qe(r,a);o>1&&(r/=o,a/=o),S.run=xt.run&&r>.5&&!s&&!S.aim&&!xt.fire;let c=(S.h<Pn?1.8:S.run?5.6:S.aim?2.1:3.7)*(Je[S.gun].w||1)*(r<-.1?.74:Math.abs(a)>.7?.88:1),l=S.yaw,h=(Math.sin(l)*r+Math.cos(l)*a)*c,f=(Math.cos(l)*r-Math.sin(l)*a)*c;if(S.roll>0){S.roll-=i;let g=8.2*(.55+.45*Hn(S.roll/.55,0,1));S.vx=S.rd[0]*g,S.vy=S.rd[1]*g}else{let g=h-S.vx,x=f-S.vy,_=qe(g,x),w=qe(h,f)<qe(S.vx,S.vy),b=S.ground?(w?30:21)*(.45+.55*Math.min(1,_/2.5)):3.2,T=_>1e-5?Math.min(1,b*i/_):1;S.vx+=g*T,S.vy+=x*T}if(!S.dead){He.move(S,i);for(let g of Fe.values())if(g.id!==ge&&g.hp>0&&Math.abs(g.z-S.z)<1){let x=S.x-g.x,_=S.y-g.y,w=qe(x,_),b=.55;w<b&&w>.01&&(S.x+=x/w*(b-w)*.5,S.y+=_/w*(b-w)*.5)}}if(S.fell){S.land=Math.min(1,S.fell*.085),S.landAt=t;let g=Hn(1-S.fell*.055,.45,1);S.vx*=g,S.vy*=g,Nt.play("step",Math.min(1,.35+S.fell*.1),null,.8),S.fell=0}let d=qe(S.vx,S.vy);S.ground&&d>.8&&S.roll<=0&&(S.step+=d*i,S.step>(S.run?1.65:1.15)&&(S.step=0,S.foot=-(S.foot||1),Nt.play("step",S.run?.55:xt.crouch?.08:.3,null,.9+Math.random()*.25))),S.eye+=(Sf(S.h)-(S.roll>0?.35:0)-S.eye)*(1-Math.exp(-i*13)),S.land=(S.land||0)*Math.exp(-i*9),S.kick*=Math.exp(-i*11),S.shake*=Math.exp(-i*5);let p=Fe.get(ge),u=(S.h<Pn&&S.roll<=0?1:0)|(S.ground?0:2)|(S.run&&d>4?4:0)|(S.roll>0?8:0)|(S.torch?16:0)|(S.aim?32:0)|(S.reload?64:0),m=[S.x,S.y,S.z,eu(S.yaw),S.pitch].map(g=>Math.round(g*1e3)/1e3).concat(u,S.gun);p&&(p.x=S.x,p.y=S.y,p.z=S.z,p.fl=u),S.dead||(ke&&fe?fe.state(ge,m):Ie&&t-(S.sent||0)>45&&(S.sent=t,Ie.send({c:"st",s:m},!0)))}var xu=Zt(),Wa=16.7,i1=0,zf=0,Gf=0,Eu=0,Jf=0,bl=[],s1=0,yr={cpu:0,calls:0,tris:0};function Zb(i,t){if(t<250&&(Wa+=(t-Wa)*.08),i-i1<600||mi.has("ql"))return;i1=i;let e=16.7*(Cu>=3?2:1),n=Cu>=2?.8:1,s=Yi;Wa>e*1.2?(zf=0,Yi>.61?s=Math.max(.6,Yi-(Wa>e*1.6?.2:.1)):++Gf>8&&En.gfx==="auto"&&fi>0&&(Gf=0,Mr("auto",fi-1)),Wa=e):(Gf=0,Yi>n?s=n:Wa<e*1.07&&Yi<n&&++zf>6&&(zf=0,s=Math.min(n,Yi+.1))),s!==Yi&&(Yi=s,sp())}var Cu=0;setInterval(()=>{try{xe.heat&&(Cu=+xe.heat()||0)}catch{}},5e3);var r1=Zt();function P1(){let i=Zt(),t=Math.min(.5,(i-r1)/1e3);if(r1=i,!(!ke||!fe||!ze))for(!fe.on&&El()==="play"&&!fe.over&&fe.start();t>0;){let e=Math.min(.03333333333333333,t);fe.step(e),t-=e}}setInterval(()=>{document.hidden&&ke&&fe&&(P1(),E1())},50);var Jb=0;function yu(){requestAnimationFrame(yu);let i=Zt();if(Cu>=3&&++Jb%2||i-xu<5)return;let t=(i-xu)/1e3,e=i-xu;if(xu=i,!ze||!Lu||document.hidden)return;Zb(i,e),Eu+=(1e3/e-Eu)*.05;let n=Math.min(t,.4);t=Math.min(t,.1);try{P1();for(let s=n;s>.001;s-=.05)Yb(Math.min(s,.05));ke&&fe&&E1(),Kb(t,i),Qb(i)}catch(s){(yu.bad=(yu.bad||0)+1)<6&&console.warn("\u043A\u0430\u0434\u0440: "+(s&&s.stack||s))}yr.cpu+=(Zt()-i-yr.cpu)*.05}var Vs=new O;function Kb(i,t){cn.info.reset();let e=S.dead?eS(t):null,n=e?[e.x,e.y,e.z+(e.fl&9?.98:1.62)]:eo(),s=S.shake,r=Je[S.gun],a=Hn((t-S.swAt)/330,0,1),o=S.dead>0,c=e?e.yaw:S.yaw,l=e?e.pitch:S.pitch,h=qe(S.vx,S.vy),f=S.ground&&!o?Math.min(1,S.step/(S.run?1.65:1.15))*Math.PI:0,d=Math.min(1,h/4)*(S.aim?.25:1);S.bob=Jg(S.bob||0,S.ground&&!o?d:0,1-Math.exp(-i*8));let p=n[0],u=n[1],m=n[2]-S.land*.25-Math.sin(f)*-.028*S.bob;if(o&&!e&&(m=S.z+Math.max(.35,S.eye-(t-S.diedAt)/450)),!e){let v=Math.sin(f)*(S.foot||1)*.014*S.bob;p+=Math.cos(c)*v,u-=Math.sin(c)*v}Jn.position.set(p,u,m),S.tilt+=((S.roll>0?-S.rd[3]*.32:-Hn((S.vx*Math.cos(S.yaw)-S.vy*Math.sin(S.yaw))/3.7,-1,1)*.016)-S.tilt)*(1-Math.exp(-i*11)),Jn.rotation.set(Math.PI/2+l+(S.roll>0?-S.rd[2]*.3*Math.sin(S.roll/.55*Math.PI):0)+Math.sin(t/19)*s*.02,0,-c+Math.sin(t/23)*s*.015),Jn.rotateZ(e?0:S.tilt+(o?.6:0)+Math.sin(f)*(S.foot||1)*.0035*S.bob+Math.sin(t/27)*s*.02);let g=S.aim?r.zoom?80/r.zoom:56:74+(S.run?5:0);S.fov=Jg(S.fov||74,g,1-Math.exp(-i*14)),Math.abs(Jn.fov-S.fov)>.05&&(Jn.fov=S.fov),Jn.near=.05,Jn.updateProjectionMatrix(),Jn.updateMatrixWorld();let x=bi(c,l),_=Ml.U,w=(v,y,R,C)=>{let L=C?He.ray(y,R,18).t:0;_.flC.value[v].set(C,L,.86,.95),_.flP.value[v].set(...y),_.flD.value[v].set(...R)};w(0,[p+Math.cos(S.yaw)*.12,u-Math.sin(S.yaw)*.12,m-.12],x,S.torch&&!o?3.1:0);let b=1;s1++;let T=t1(p,u),M=0;for(let v of Fe.values()){if(M++,v.id===ge)continue;let y=Math.min(.16,(t-v.at)/1e3),R=1-Math.exp(-i*16),C=v.x,L=v.y;v.x+=(v.tx+v.vx*y-v.x)*R,v.y+=(v.ty+v.vy*y-v.y)*R,v.z+=(v.tz-v.z)*R,v.yaw+=eu(v.tyaw-v.yaw)*R,v.pitch+=((v.tp||0)-v.pitch)*R;let N=(v.x-C)/i,D=(v.y-L)/i,G=v.x-p,P=v.y-u,U=qe(G,P),F=G*x[0]+P*x[1];if((s1+M)%(i>.03?2:4)===0||!v.b){let B=U<3&&v!==e;if(v!==e&&!B&&F>-1){let q=[-P/U*.38,G/U*.38];for(let[Z,it]of[[0,1.55],[1,1.1],[-1,1.1],[0,.4]])if(He.sees([p,u,m],[v.x+q[0]*Z,v.y+q[1]*Z,v.z+it])){B=!0;break}}B&&(v.seen=t)}let z=t-v.seen<220+i*4e3&&(v.hp>0||v.m||t-v.dt0<4800);if(v.show=z,!z)v.b&&v.b.show(!1);else{v.b||(v.b=new tu(v.k,zs,W=>An.world(W)));let B=v.b;B.show(!0),B.near(U<(fi>=2?7:3)),v.m?B.beast({x:v.x,y:v.y,yaw:v.yaw,s:v.s,u:(t-v.ut)/1e3,dur:v.dur,v:v.v},i):B.man({x:v.x,y:v.y,z:v.z,yaw:v.yaw,pitch:v.pitch,fl:v.fl,gun:v.gun,vx:N,vy:D,dead:v.hp<=0?(t-v.dt0)/1e3:-1},i);let q=t1(v.x,v.y),Z=B.lc=B.lc||[...q],it=0;if(S.torch){let W=(G*x[0]+P*x[1]+(v.z+1.1-m)*x[2])/Math.max(.3,qe(G,P,v.z+1.1-m));it=Hn((W-.86)/.09,0,1)*1.5/(1+U*U*.03)}for(let W of Xe.pts){let rt=qe(W.p[0]-v.x,W.p[1]-v.y);rt<W.r&&(it+=(1-rt/W.r)**2*W.c[0]*.12*(1-W.t/W.l))}for(let W=0;W<3;W++)Z[W]+=(q[W]-Z[W])*R*.5;let yt=.85;B.tone([Z[0]*yt+it+.03,Z[1]*yt+it*.96+.03,Z[2]*yt+it*.86+.035],t-v.hurt<120?.25:0),B.f.gun&&B.f.gun.userData.mat&&B.f.gun.userData.mat.color.setRGB(Z[0]*.8+it+.03,Z[1]*.8+it+.03,Z[2]*.8+it+.03)}if(!v.m&&v.hp>0&&v.fl&16&&b<3&&U<22&&fi){let B=bi(v.yaw,v.pitch);w(b++,[v.x+B[0]*.5,v.y+B[1]*.5,v.z+1.35],B,2)}if(v.m&&v.hp>0&&t>v.voice&&(v.voice=t+2200+Math.random()*2600,Nt.play((v.k==="monster"?"beast":"zombie")+(1+Math.floor(Math.random()*3)),.9,[v.x,v.y,1.2],v.k==="brute"?.65:1,Ei())),!v.m&&v.hp>0){let B=qe(v.vx,v.vy);v.step+=B*i,B>1&&v.step>1.4&&(v.step=0,v.fl&1||Nt.play("step",v.fl&4?1.1:.6,[v.x,v.y,.1],.9+Math.random()*.2,Ei()))}}for(;b<3;b++)_.flC.value[b].set(0,0,0,1);for(let v of Ci.values()){if(v.o||(v.o=An.fly(v.k),v.o.scale.setScalar(v.k==="hand"?.011:.012),zs.add(v.o)),v.t<5){let y=wf(He,v,i);v.bump>.6&&Nt.play("bounce",Hn(v.bump*.16,.08,.9),v.p,{crate:.72,barrel:1.35}[v.mat]||1,Ei()),v.bump=0,y&&(v.t=9)}v.o.position.set(...v.p),v.k==="rocket"?(Vs.set(...v.v).normalize(),v.o.quaternion.setFromUnitVectors(new O(0,0,-1),Vs),Math.random()<.8&&Xe.smoke(v.p,1.3),Xe.put(v.p,[0,0,0],.05,.4,.3,[3,1.6,.5],1,0,0,.5)):v.k==="gl"?(Vs.set(...v.v).normalize(),v.o.quaternion.setFromUnitVectors(new O(0,0,-1),Vs),Math.random()<.4&&Xe.put(v.p,[0,0,.1],.5,.05,.18,[.4,.4,.4],.25,1)):v.q&&v.o.quaternion.set(...v.q)}if(Xe.step(i,_),cn.clear(),cn.render(zs,Jn),o)S.scoped=!1;else{let v=S.lq=S.lq||[...T],y=S.torch?.28:0;for(let N of Xe.pts){let D=qe(N.p[0]-p,N.p[1]-u);D<N.r&&(y+=(1-D/N.r)**2*N.c[0]*.05*(1-N.t/N.l))}for(let N=0;N<3;N++)v[N]+=(T[N]-v[N])*(1-Math.exp(-i*6));let R=(v[0]+v[1]+v[2])/3;An.lit=Hn(R*.95+.1+y,.12,1.6),An.tint=v.map(N=>Hn(N/(R+.001),.6,1.5));let C=t-S.swing<430?"knife":a<.5?S.prev:S.gun,L=t-S.swing<430?0:a<1?a<.5?a*2:2-a*2:0;S.scoped=S.aim&&!!r.zoom&&An.aim>.8,An.frame({now:t,gun:C,drop:L,reload:S.reload?1-(S.reload-t)/S.reT:-1,aim:S.aim,ammo:(S.ammo[C]||[1])[0],shotAt:S.shotAt,swing:S.swing,nadeAt:S.nadeAt,glAt:S.glRel,gl:ja(C),mag:Pi[C]?Pi[C].mag:30,move:S.ground?qe(S.vx,S.vy):0,run:S.run&&qe(S.vx,S.vy)>4,vy:S.vz,yawV:(S.dyaw||0)/Math.max(i,.004),pitV:(S.dpit||0)/Math.max(i,.004),scoped:S.scoped,roll:S.roll>0},i),cn.clearDepth(),cn.render(An.s,An.c)}yr.calls=cn.info.render.calls,yr.tris=cn.info.render.triangles}requestAnimationFrame(yu);var I1=0,L1=!1,Mu=0,Ja=i=>{I1=Zt(),L1=i,i&&Nt.play("pick",.5)},jr=(i,t=2e3)=>{let e=Vt("msg");e&&(e.textContent=i,Mu=Zt()+t)},Iu=i=>{let t=Vt("feed");if(!t)return;let e=document.createElement("div");for(e.innerHTML=i,t.append(e);t.children.length>5;)t.firstChild.remove();setTimeout(()=>e.remove(),6e3)};function jb(){Vt("hud").innerHTML=`<div id="red"></div><div id="scope" class="hid"></div><div id="cross"><i></i><i></i><i></i><i></i></div><div id="dot"></div><div id="pow"><i></i></div><div id="mark"></div><div id="top"><div id="s0"></div><div id="s2"></div><div id="s1"></div></div><canvas id="radar" width="200" height="${Math.round(200*He.D/He.W)}"></canvas><div id="feed"></div><div id="hp"><b></b><div><i></i></div></div><div id="am"><b></b> <span></span><small></small></div><div id="msg"></div><div id="sub"></div><div id="guns">${yn.map(i=>`<div data-k="${i}"><u>${Ae?"":xs(Fn.of("s"+(yn.indexOf(i)+2)))}</u><img src="i-${i}.webp"></div>`).join("")}</div><div id="rad" class="hid"></div>`+'<div class="dir"></div>'.repeat(4)+'<div class="nm"></div>'.repeat(4),Ai={},Kf=D1(200,1),Ae&&F1(),Lu=!0}var Ai={},Kf=null,Lu=!1,vu=0,Ti=(i,t)=>{if(Ai[i]!==t){Ai[i]=t;let e=i[0]==="."?document.querySelector(i):Vt(i);e&&(e.textContent=t)}},di=(i,t,e)=>{i&&i.style[t]!==e&&(i.style[t]=e)};function D1(i,t,e){let n=document.createElement("canvas"),s=i/(He.W*3);n.width=i,n.height=Math.round(He.D*3*s);let r=n.getContext("2d"),a=o=>n.height-o*s;r.fillStyle="#141b23",r.fillRect(0,0,n.width,n.height),He.rooms.forEach((o,c)=>{r.fillStyle=c===0?"#5a231c":c===1?"#24491a":"#26384a",he.mode==="mon"&&c<2&&(r.fillStyle=c?"#26384a":"#24491a"),r.fillRect(o.x*3*s,a((o.y+o.h)*3),o.w*3*s,o.h*3*s)});for(let o of He.S){o.k==="lint"?r.fillStyle="#e8b64a":r.fillStyle=o.k==="wall"?"#dfe7ee":o.k==="crate"?"#8a6a3c":o.k==="barrel"?"#5f7f78":"#aab4bd";let c=o.k==="wall"?.06*t:0;if(o.k==="lint"){o.x1-o.x0<.5?r.fillRect((o.x0+.05)*s,a(o.y1),Math.max(1,.1*s),(o.y1-o.y0)*s):r.fillRect(o.x0*s,a(o.y1-.05),(o.x1-o.x0)*s,Math.max(1,.1*s));continue}r.fillRect((o.x0-c)*s,a(o.y1+c),(o.x1-o.x0+2*c)*s,(o.y1-o.y0+2*c)*s)}if(e){r.font="800 25px system-ui",r.textAlign="center";let o=(c,l,h)=>{let f=He.rooms[c];r.fillStyle=h,r.fillText(l,(f.x+f.w/2)*3*s,a((f.y+f.h/2)*3)+9)};he.mode==="team"?(o(0,"\u0427\u0401\u0420\u041D\u042B\u0415","#ff9d8e"),o(1,"\u0417\u0415\u041B\u0401\u041D\u042B\u0415","#a8ff80")):o(0,"\u0412\u042B","#a8ff80")}return n.s=s,n}function a1(i,t,e){let n=t.s,s=o=>t.height-o*n,r=(o,c,l,h,f)=>{i.fillStyle=h,f!==void 0?(i.save(),i.translate(o*n,s(c)),i.rotate(f),i.beginPath(),i.moveTo(0,-l*1.7),i.lineTo(l,l),i.lineTo(-l,l),i.fill(),i.restore()):(i.beginPath(),i.arc(o*n,s(c),l,0,7),i.fill())},a=e?8:4;for(let o of Fe.values()){if(o.id===ge||o.hp<=0)continue;!o.m&&(he.mode==="mon"||o.team===Ji())?r(o.x,o.y,a,"#7dff4a",o.yaw):(e||o.show&&Zt()-o.seen<300)&&r(o.x,o.y,a,o.m?"#ffb02e":"#ff4a3a")}r(S.x,S.y,a*1.2,"#fff",S.yaw)}var Xa=!1,wl=null;function bu(i){if(Xa=i,Vt("mapv").classList.toggle("hid",!i),i){wl=D1(1100,1.4,!0);let t=Vt("mapc");t.width=wl.width,t.height=wl.height,Vt("mapN").textContent="\u0411\u0435\u043B\u043E\u0435 \u2014 \u0441\u0442\u0435\u043D\u044B, \u0436\u0451\u043B\u0442\u043E\u0435 \u2014 \u0434\u0432\u0435\u0440\u0438, \u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u043E\u0435 \u2014 \u044F\u0449\u0438\u043A\u0438. \u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0442\u043E\u0447\u043A\u0438 \u2014 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A, \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u2014 \u0441\u0432\u043E\u0438, \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u2014 \u0432\u044B"}}function Qb(i){let t=Je[S.gun],e=S.ammo[S.gun]||[0,0],n=Math.max(0,Math.ceil(S.hp)),s=El();if(s==="map"){Xa||bu(!0);let x=Math.ceil((Qr-i)/1e3);Ti("mapT",(he.mode==="mon"?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+he.level+". \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432":"\u0412\u044B \u2014 "+g1[Ji()].toLowerCase()+". \u041A\u0440\u0430\u0441\u043D\u044B\u043C \u2014 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A")+(he.wipe?". \u0426\u0435\u043B\u044C \u2014 \u0443\u0431\u0438\u0442\u044C \u0432\u0441\u0435\u0445":"")+" \xB7 \u0441\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 "+x)}else Xa&&!xt.map?(bu(!1),jr("\u0421\u0422\u0410\u0420\u0422!",1200),Ai.mapT=""):xt.map&&!Xa&&(bu(!0),Ti("mapT","\u041A\u0430\u0440\u0442\u0430"));if(Xa&&i-vu>60){vu=i;let x=Vt("mapc").getContext("2d");x.drawImage(wl,0,0),a1(x,wl,s==="map")}Ti("#hp","");let r=document.querySelector("#hp b");if(Ai.hp!==n){Ai.hp=n,r.textContent="\u271A "+n;let x=document.querySelector("#hp i");x.style.width=n+"%",x.style.background=n>50?"#4ade80":n>25?"#ffd54a":"#ff5a4a"}let a=S.gun+e[0]+"/"+e[1]+S.nades+S.gl+S.glSt+(S.reload?1:0);Ai.am!==a&&(Ai.am=a,document.querySelector("#am b").textContent=S.reload?"\u2026":e[0],document.querySelector("#am span").textContent="/ "+(e[1]===1/0?"\u221E":e[1]),Ae&&Vt("bn")&&(Vt("bn").textContent=S.nades,Vt("bg").textContent=S.gl),document.querySelector("#am small").textContent=`${t.n} \xB7 \u{1F4A3} ${S.nades}${ja(yn[1])?" \xB7 \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A "+S.gl+(S.glSt===1?" (\u043B\u0435\u0442\u0438\u0442)":S.glSt?" (\u0437\u0430\u0440\u044F\u0436\u0430\u044E)":""):""}`,document.querySelectorAll("#guns div").forEach(x=>x.classList.toggle("on",x.dataset.k===S.gun)));let o=Math.max(0,Math.ceil(Pu));if(he.mode==="mon")Ti("s0","\u{1F479} "+($a?Math.max(0,$a[1]-$a[0]):"")),Ti("s2",he.tut?"\u{1F393} \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435":"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+he.level),di(Vt("s0"),"display",he.tut?"none":""),di(Vt("s1"),"display","none");else if(he.wipe||(Ti("s0",String(vs[0])),Ti("s1",String(vs[1]))),Ti("s2",(he.wipe?"\u0420\u0430\u0443\u043D\u0434 "+ap+" \xB7 ":"")+Math.floor(o/60)+":"+String(o%60).padStart(2,"0")),he.wipe){let x=[0,0];for(let _ of Fe.values())!_.m&&_.hp>0&&x[_.team]++;Ti("s0",vs[0]+" \xB7 \u{1F464}"+x[0]),Ti("s1","\u{1F464}"+x[1]+" \xB7 "+vs[1])}let c=Vt("cross"),l=S.aim?3:7+qe(S.vx,S.vy)*2.2+S.kick*7+(S.ground?0:10),h=Math.round(l);if(di(c,"opacity",S.dead||S.scoped||S.aim&&An.aim>.6?"0":".9"),Ai.cr!==h){Ai.cr=h;let x=c.children,_=8;x[0].style.cssText=`left:${h}px;top:-1px;width:${_}px;height:2px`,x[1].style.cssText=`left:${-h-_}px;top:-1px;width:${_}px;height:2px`,x[2].style.cssText=`top:${h}px;left:-1px;height:${_}px;width:2px`,x[3].style.cssText=`top:${-h-_}px;left:-1px;height:${_}px;width:2px`}Vt("scope").classList.toggle("hid",!S.scoped),di(Vt("pow"),"opacity",S.held&&S.power>.02?"1":"0"),S.held&&di(Vt("pow").firstChild,"width",Math.round(S.power*100)+"%"),di(Vt("dot"),"opacity",S.aim&&!S.scoped&&!t.zoom&&An.aim>.7&&!S.dead?"1":"0");let f=Vt("mark"),d=Hn(1-(i-I1)/260,0,1);di(f,"opacity",d.toFixed(2)),di(f,"filter",L1?"hue-rotate(0deg) drop-shadow(0 0 0 red) sepia(1) saturate(9) hue-rotate(-50deg)":"none"),Jf*=.94,di(Vt("red"),"opacity",(S.dead?Ln?.12:.6:Math.max(Jf,S.hp<30?.35+.1*Math.sin(i/300):0)).toFixed(2)),Mu&&i>Mu&&(Mu=0,Vt("msg").textContent=""),Ti("sub",S.dead?`\u0412\u0430\u0441 \u0443\u0431\u0438\u043B: ${S.kb?Ya(S.kb):"\u0432\u0437\u0440\u044B\u0432"}. ${he.wipe?(Ln?"\u0421\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0437\u0430 \u0441\u0432\u043E\u0438\u043C: "+Ya(Ln)+". ":"")+"\u0412\u0435\u0440\u043D\u0451\u0442\u0435\u0441\u044C \u0432 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u043C \u0440\u0430\u0443\u043D\u0434\u0435":"\u0421\u043D\u043E\u0432\u0430 \u0432 \u0441\u0442\u0440\u043E\u044E \u0447\u0435\u0440\u0435\u0437 "+Math.max(0,Math.ceil((S.dead-i)/1e3))+" \u0441"}`:xi?"":S.reload?"\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430":""),bl=bl.filter(x=>i-x.t<1100),document.querySelectorAll(".dir").forEach((x,_)=>{let w=bl[bl.length-1-_];if(!w){di(x,"opacity","0");return}di(x,"opacity",(1-(i-w.t)/1100).toFixed(2)),x.style.transform=`rotate(${Math.atan2(w.x-S.x,w.y-S.y)-S.yaw}rad)`});let p=document.querySelectorAll(".nm"),u=0;for(let x of Fe.values()){if(u>=p.length)break;if(x.m||x.id===ge||x.hp<=0||he.mode==="team"&&x.team!==Ji()||!x.show||(Vs.set(x.x,x.y,x.z+(x.fl&1?1.45:2.02)).project(Jn),Vs.z>1||Math.abs(Vs.x)>1))continue;let _=p[u++];_.textContent!==x.n&&(_.textContent=x.n),_.style.transform=`translate(${((Vs.x+1)/2*_l).toFixed(0)}px,${((1-Vs.y)/2*yl).toFixed(0)}px) translate(-50%,-100%)`,di(_,"opacity","1")}for(;u<p.length;u++)di(p[u],"opacity","0");if(!Xa&&i-vu>90){vu=i;let x=Vt("radar").getContext("2d");x.drawImage(Kf,0,0),a1(x,Kf)}let m=Vt("rad"),g=nn&&nn.heard&&i-nn.heard.t<350?"\u{1F4FB} "+(Ya(nn.heard.id)||""):nn&&nn.on?"\u{1F399} \u0413\u043E\u0432\u043E\u0440\u0438\u0442\u0435: \u0441\u043B\u044B\u0448\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0430":"";m.classList.toggle("hid",!g),g&&Ti("rad",g),We&&iS(i),xt.tab?(Vt("tab").classList.remove("hid"),i-(Ai.tb||0)>400&&(Ai.tb=i,Vt("tab").innerHTML=jf())):Vt("tab").classList.add("hid")}var jf=()=>{let i=[...Fe.values()].filter(e=>!e.m).sort((e,n)=>n.kills-e.kills),t=e=>`<tr><td colspan="4" style="color:${e?"#9dff6a":"#ff8d7e"};font-weight:800">${he.mode==="mon"?"\u041A\u043E\u043C\u0430\u043D\u0434\u0430":g1[e]+" \u2014 "+vs[e]}</td></tr>`+i.filter(n=>he.mode==="mon"||n.team===e).map(n=>`<tr${n.id===ge?' style="color:#ffd54a"':""}><td>${_s(n.n)}</td><td>${n.kills}</td><td>${n.deaths}</td><td class="note">${ke&&$e.get(n.id)?Math.round($e.get(n.id).ms||0)+" \u043C\u0441":""}</td></tr>`).join("");return'<table><tr class="note"><td>\u0418\u0433\u0440\u043E\u043A</td><td>\u0443\u0431\u0438\u043B</td><td>\u043F\u043E\u0433\u0438\u0431</td><td></td></tr>'+(he.mode==="mon"?t(0):t(0)+t(1))+`</table><div class="note">${Math.round(Eu)} \u043A\u0430\u0434\u0440\u043E\u0432/\u0441 \xB7 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440 ${yr.cpu.toFixed(1)} \u043C\u0441 \xB7 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 ${yr.calls} \xB7 ${Math.round(yr.tris/1e3)} \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432 \xB7 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C ${Yi.toFixed(1)}</div>`},U1=-1e9,Du=!1,Qf=0,Ii=null,Qa=()=>document.pointerLockElement===wu,tp=()=>{!Qa()&&Zt()-U1<1500&&(Du=!0)},pp=()=>{if(!Ae&&ze&&!Le&&!Qa()&&wu.requestPointerLock)try{let i=wu.requestPointerLock();i&&i.catch&&i.catch(tp)}catch{tp()}},_r={},mp=()=>{xt.f=(_r.f?1:0)-(_r.b?1:0),xt.s=(_r.r?1:0)-(_r.l?1:0)},o1=i=>{let t=yn.indexOf(S.gun);Rl(yn[(Math.max(0,t)+i+yn.length)%yn.length])};function gp(i){i.length===1?(_r[i]=!0,mp()):i==="fire"?(S.dead&&(Ln=0-Ln),xt.fire=!0):i==="aim"?xt.aim=!0:i==="jump"?fp():i==="crouch"?xt.crouch=!0:i==="run"?xt.run=!0:i==="reload"?Za():i==="nade"?cp():i==="under"?up():i==="knife"?lp():i==="torch"?dp():i[0]==="s"&&i.length===2?Rl(yn[+i[1]-2]):i==="next"?o1(1):i==="prev"?o1(-1):i==="talk"?(xt.talk=!0,Tl(!0)):i==="map"?xt.map=!xt.map:i==="tab"&&(xt.tab=!0)}function xp(i){i.length===1?(_r[i]=!1,mp()):i==="fire"?xt.fire=!1:i==="aim"?xt.aim=!1:i==="crouch"?xt.crouch=!1:i==="run"?xt.run=!1:i==="nade"?hp():i==="talk"?(xt.talk=!1,Tl(!1)):i==="tab"&&(xt.tab=!1)}function vp(i){let t=Ii;if(Ii=null,i&&i!=="Escape"){let e=Fn.set(t,i);Al=xs(i)+" \u2014 "+Jr.find(n=>n[0]===t)[1].toLowerCase()+(e?". \u041A\u043D\u043E\u043F\u043A\u0438 \u043F\u043E\u043C\u0435\u043D\u044F\u043B\u0438\u0441\u044C \u043C\u0435\u0441\u0442\u0430\u043C\u0438: "+Jr.find(n=>n[0]===e)[1].toLowerCase()+" \u0442\u0435\u043F\u0435\u0440\u044C "+xs(Fn.of(e)):"")}en()}var Al="";addEventListener("keydown",i=>{if(Ii){i.preventDefault(),i.code&&vp(i.code);return}if(!ze||Le){i.code==="Escape"&&(ni?Mp():Le==="pause"&&_p());return}if(i.code!=="F11"&&!(i.code==="F4"&&i.altKey)&&i.preventDefault(),i.repeat)return;if(i.code==="Escape"){Nu();return}let t=Fn.find(i.code);t!=="rec"&&t&&gp(t)});addEventListener("keydown",i=>{!Ii&&!i.repeat&&i.code===Fn.of("rec")&&(i.preventDefault(),k1())},!0);addEventListener("keyup",i=>{let t=Fn.find(i.code);t&&xp(t)});var Uu=()=>{for(let i in _r)_r[i]=!1;mp(),S.held=!1,Object.assign(xt,{fire:!1,aim:!1,run:!1,crouch:!1,tab:!1,talk:!1}),nn&&(nn.on=!1)};addEventListener("blur",()=>{mi.has("shots")||Uu()});addEventListener("mousedown",i=>{if(Ii){i.preventDefault(),i.stopPropagation();let e="Mouse"+i.button;setTimeout(()=>vp(e),0);return}if(Ae||!ze||Le||(i.button&&i.preventDefault(),Nt.start(),U1=Zt(),!Qa()&&!mi.has("shots")&&(pp(),!Du)))return;let t=Fn.find("Mouse"+i.button);t&&gp(t)},!0);addEventListener("mouseup",i=>{i.button>2&&i.preventDefault();let t=Fn.find("Mouse"+i.button);t&&xp(t)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("auxclick",i=>i.preventDefault());addEventListener("mousemove",i=>{if(Ae||!ze||Le||!Qa()&&!Du)return;Qf=Qa()?0:i.clientX<=2?-1:i.clientX>=innerWidth-3?1:0;let t=.0021*En.sens;Math.abs(i.movementX)>400||Math.abs(i.movementY)>400||(xt.dx+=i.movementX*t,xt.dy+=i.movementY*t)});var l1=0;addEventListener("wheel",i=>{if(Math.abs(i.deltaY)<1)return;let t=i.deltaY>0?"WheelDown":"WheelUp";if(Ii){vp(t);return}if(!bs()||Zt()-l1<120)return;l1=Zt();let e=Fn.find(t);e&&(gp(e),setTimeout(()=>xp(e),60))},{passive:!0});document.addEventListener("pointerlockerror",tp);document.addEventListener("pointerlockchange",()=>{Qa()?Du=!1:ze&&!Le&&!Ae&&!mi.has("shots")&&Nu()});var Vf=null,c1=0;function tS(i){let t=Zt();if(Qf&&(xt.dx+=Qf*.03),!Ae||!En.gyro||!xe.pose||t-c1<7)return;c1=t;let e="";try{e=xe.pose()||""}catch{return}let n=e.split(";");if(n.length<3||!n[2])return;let s=n[2].split(",").map(Number);s.length!==9||!s.every(Number.isFinite)||N1(s,+n[1],+n[0],i)}function N1(i,t,e=3,n=!0){let s=Vf;if(Vf=i,!s||!n)return;let r=(d,p)=>i[d*3]*s[p*3]+i[d*3+1]*s[p*3+1]+i[d*3+2]*s[p*3+2],a=[(r(2,1)-r(1,2))/2,(r(0,2)-r(2,0))/2,(r(1,0)-r(0,1))/2],o=qe(...a);if(o>1||o<(e===3?25e-5:.004)){o<1&&(Vf=s);return}let c=t===90?[0,-1]:t===270?[0,1]:t===180?[-1,0]:[1,0],l=i[0]*c[0]+i[1]*c[1],h=i[3]*c[0]+i[4]*c[1],f=qe(l,h);e>1&&(xt.dx-=a[2]*En.turn),f>.2&&(xt.dy-=(a[0]*l+a[1]*h)/f*En.turn)}var Ln=0;function eS(i){if(!he.wipe||i-S.diedAt<1800)return Ln=0,null;let t=[...Fe.values()].filter(n=>!n.m&&n.id!==ge&&n.team===Ji()&&n.hp>0);if(!t.length)return Ln=0,null;if(Ln<0){let n=t.findIndex(s=>s.id===-Ln);Ln=t[(n+1)%t.length].id}let e=t.find(n=>n.id===Ln);return e||(e=t[0],Ln=e.id),e}var pn=i=>"<b>"+xs(Fn.of(i))+"</b>",nS=()=>[[Ae?"\u041E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u0441\u044C: \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0438\u043B\u0438 \u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u043F\u0440\u0430\u0432\u043E\u0439 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0435 \u044D\u043A\u0440\u0430\u043D\u0430":"\u041E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435\u0441\u044C: \u0432\u0435\u0434\u0438\u0442\u0435 \u043C\u044B\u0448\u044C\u044E \u0432\u043B\u0435\u0432\u043E \u0438 \u0432\u043F\u0440\u0430\u0432\u043E",i=>i.turn>2.2],[Ae?"\u0418\u0434\u0438\u0442\u0435: \u043A\u043D\u043E\u043F\u043A\u0438 \u25B2 \u25BC \u25C0 \u25B6 \u0441\u043B\u0435\u0432\u0430":`\u0418\u0434\u0438\u0442\u0435: ${pn("f")} ${pn("l")} ${pn("b")} ${pn("r")}`,i=>i.way>6],[Ae?"\u0411\u0435\u0433\u0438\u0442\u0435: \u0432\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u{1F3C3} \u0438 \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u25B2":`\u0411\u0435\u0433\u0438\u0442\u0435: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 ${pn("run")} \u0438 ${pn("f")}`,i=>i.run>1],[Ae?"\u041F\u0440\u0438\u0441\u044F\u0434\u044C\u0442\u0435: \u043A\u043D\u043E\u043F\u043A\u0430 \xAB\u0421\u0415\u0421\u0422\u042C\xBB. \u0415\u0449\u0451 \u0440\u0430\u0437 \u2014 \u0432\u0441\u0442\u0430\u0442\u044C":`\u041F\u0440\u0438\u0441\u044F\u0434\u044C\u0442\u0435: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 ${pn("crouch")}`,i=>i.low>.5],[Ae?"\u0421\u0442\u043E\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u2912 \u2014 \u043F\u0440\u044B\u0436\u043E\u043A":`\u0421\u0442\u043E\u044F \u043D\u0430 \u043C\u0435\u0441\u0442\u0435, \u043D\u0430\u0436\u043C\u0438\u0442\u0435 ${pn("jump")} \u2014 \u043F\u0440\u044B\u0436\u043E\u043A`,i=>i.air>.15],[Ae?"\u041D\u0430 \u0445\u043E\u0434\u0443 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u2912 \u2014 \u043A\u0443\u0432\u044B\u0440\u043E\u043A. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u043A\u0443\u0432\u044B\u0440\u043A\u0430 \u0443\u0440\u043E\u043D \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435":`\u0414\u0435\u0440\u0436\u0438\u0442\u0435 ${pn("l")} \u0438\u043B\u0438 ${pn("r")} \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 ${pn("jump")} \u2014 \u043A\u0443\u0432\u044B\u0440\u043E\u043A. \u0412 \u043D\u0451\u043C \u0443\u0440\u043E\u043D \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435`,()=>We.r],[Ae?"\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0444\u043E\u043D\u0430\u0440\u0438\u043A \u{1F526}":`\u0412\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0444\u043E\u043D\u0430\u0440\u0438\u043A: ${pn("torch")}`,()=>S.torch],[Ae?"\u0421\u0442\u0440\u0435\u043B\u044F\u0439\u0442\u0435: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \xAB\u041E\u0413\u041E\u041D\u042C\xBB, \u043F\u0430\u043B\u0435\u0446 \u043C\u043E\u0436\u043D\u043E \u0432\u0435\u0441\u0442\u0438, \u0447\u0442\u043E\u0431\u044B \u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F":`\u0421\u0442\u0440\u0435\u043B\u044F\u0439\u0442\u0435: ${pn("fire")}`,i=>i.shots>=5],[Ae?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041F\u0420\u0418\u0426\u0415\u041B\xBB \u0438 \u0432\u044B\u0441\u0442\u0440\u0435\u043B\u0438\u0442\u0435: \u0442\u0430\u043A \u0442\u043E\u0447\u043D\u0435\u0435":`\u0414\u0435\u0440\u0436\u0438\u0442\u0435 ${pn("aim")} \u0438 \u0441\u0442\u0440\u0435\u043B\u044F\u0439\u0442\u0435: \u0442\u0430\u043A \u0442\u043E\u0447\u043D\u0435\u0435`,i=>i.aimed>=2],[Ae?"\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u0438\u0442\u0435: \u043A\u043D\u043E\u043F\u043A\u0430 \u21BB":`\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u0438\u0442\u0435: ${pn("reload")}`,i=>i.rel],[Ae?"\u0412\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u0440\u0443\u0436\u044C\u0451: \u0442\u0440\u0435\u0442\u044C\u044F \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0430 \u0432\u043D\u0438\u0437\u0443":`\u0412\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u0440\u0443\u0436\u044C\u0451: ${pn("s4")}. \u041F\u0440\u0438\u0446\u0435\u043B \u0443 \u043D\u0435\u0433\u043E \u2014 \u043E\u043F\u0442\u0438\u043A\u0430`,()=>S.gun===yn[2]],[Ae?"\u0411\u0440\u043E\u0441\u044C\u0442\u0435 \u0433\u0440\u0430\u043D\u0430\u0442\u0443: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u{1F4A3} \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435. \u0414\u043E\u043B\u044C\u0448\u0435 \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u2014 \u0434\u0430\u043B\u044C\u0448\u0435 \u043F\u043E\u043B\u0435\u0442\u0438\u0442":`\u0411\u0440\u043E\u0441\u044C\u0442\u0435 \u0433\u0440\u0430\u043D\u0430\u0442\u0443: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 ${pn("nade")} \u0438 \u043E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435. \u0414\u043E\u043B\u044C\u0448\u0435 \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u2014 \u0434\u0430\u043B\u044C\u0448\u0435 \u043F\u043E\u043B\u0435\u0442\u0438\u0442`,i=>i.nade&&!Ci.size],...ja(yn[1])?[[Ae?"\u0412\u043E\u0437\u044C\u043C\u0438\u0442\u0435 \u0430\u0432\u0442\u043E\u043C\u0430\u0442 \u0438 \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \xAB\u041F\u041E\u0414 \u0421\u0422\u0412\u041E\u041B\xBB. \u041D\u043E\u0432\u0430\u044F \u0433\u0440\u0430\u043D\u0430\u0442\u0430 \u0437\u0430\u0440\u044F\u0436\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u0437\u0440\u044B\u0432\u0430":`\u041F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0430\u044F \u0433\u0440\u0430\u043D\u0430\u0442\u0430: ${pn("s3")}, \u043F\u043E\u0442\u043E\u043C ${pn("under")}. \u041D\u043E\u0432\u0430\u044F \u0437\u0430\u0440\u044F\u0436\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0432\u0437\u0440\u044B\u0432\u0430`,i=>i.gl]]:[],[Ae?"\u0423\u0434\u0430\u0440\u044C\u0442\u0435 \u043D\u043E\u0436\u043E\u043C \u{1F52A}":`\u0423\u0434\u0430\u0440\u044C\u0442\u0435 \u043D\u043E\u0436\u043E\u043C: ${pn("knife")}`,i=>i.cut],[Ae?"\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0443: \u043A\u043D\u043E\u043F\u043A\u0430 \xAB\u041A\u0410\u0420\u0422\u0410\xBB":`\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043A\u0430\u0440\u0442\u0443: ${pn("map")}`,()=>xt.map],["\u0418\u0434\u0451\u0442 \u0437\u043E\u043C\u0431\u0438. \u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u0435\u0433\u043E \u0438 \u0443\u0431\u0435\u0439\u0442\u0435: \u0432 \u0433\u043E\u043B\u043E\u0432\u0443 \u2014 \u0441\u0440\u0430\u0437\u0443 \u043D\u0430\u0441\u043C\u0435\u0440\u0442\u044C",()=>We.n>0,()=>{xt.map=!1,We.n=0;let i=fe.spawnFoe("zombie");i.hp=100}]];function iS(i){let t=nS(),e=We.c;if(!Vt("tutb")){let s=document.createElement("div");s.id="tutb",document.body.append(s)}if(We.i>=t.length){if(We.end)i-We.end>4200&&!Le&&Ka("leave");else{We.end=i;let s=!ce.S.tut;ce.add({tut:1}),s&&ce.earn(100),Vt("tutb").innerHTML="\u{1F393} \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435 \u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E!"+(s?" <b>+100 \u043E\u043F\u044B\u0442\u0430</b>":""),Nt.play("win",.8)}return}(!e||e.i!==We.i)&&(e=We.c={i:We.i,turn:0,way:0,run:0,low:0,air:0,shots:0,aimed:0,yaw:S.yaw,x:S.x,y:S.y,t:i,sh:S.shotAt,rl:S.reload,nd:S.nades,g0:S.gl,sw:S.swing},We.r=0,S.nades<1&&(S.nades=e.nd=1),S.gl<1&&(S.gl=e.g0=1),t[We.i][2]&&t[We.i][2](),Vt("tutb").innerHTML=`<small>${We.i+1} \u0438\u0437 ${t.length}</small> ${t[We.i][0]}`);let n=(i-e.t)/1e3;e.t=i,e.turn+=Math.abs(eu(S.yaw-e.yaw)),e.yaw=S.yaw,e.way+=qe(S.x-e.x,S.y-e.y),e.x=S.x,e.y=S.y,S.run&&qe(S.vx,S.vy)>4&&(e.run+=n),S.h<Pn&&S.roll<=0&&(e.low+=n),S.ground||(e.air+=n),S.shotAt!==e.sh&&(e.sh=S.shotAt,e.shots++,S.aim&&e.aimed++),e.rl&&!S.reload&&(e.rel=!0),e.rl=S.reload,S.nades<e.nd&&(e.nade=!0),S.gl<e.g0&&S.glSt!==1&&(e.gl=!0),S.swing!==e.sw&&(e.cut=!0),t[We.i][1](e)&&(We.i++,Nt.play("pick",.7))}function sS(){vr(),ni=null,ke=!0,ge=1,gi=Math.random().toString(36).slice(2,12),ht={...v1(),mode:"mon",tut:1,mons:0,bots:0,size:"s",level:1,seed:5},pi("wait"),Au()}function F1(){let i=Vt("touch");i.innerHTML='<div id="stick"><i></i></div>';let t=Vt("stick"),e=t.firstChild,n=new Map,s=(p,u,m,g)=>{let x=document.createElement("div");x.className="b",x.innerHTML=p,x.style.cssText=u,x.addEventListener("pointerdown",w=>{w.preventDefault(),w.stopPropagation(),Nt.start();try{x.setPointerCapture(w.pointerId)}catch{}n.set(w.pointerId,{k:"b",x:w.clientX,y:w.clientY,look:g==="look"}),m(x)}),x.addEventListener("pointermove",w=>{let b=n.get(w.pointerId);b&&b.look&&r(w,b)});let _=w=>{n.delete(w.pointerId)&&g&&g!=="look"&&g(x),g==="look"&&(xt.fire=!1)};return x.addEventListener("pointerup",_),x.addEventListener("pointercancel",_),i.append(x),x},r=(p,u)=>{let m=.0052*En.sens;xt.dx+=(p.clientX-u.x)*m,xt.dy+=(p.clientY-u.y)*m,u.x=p.clientX,u.y=p.clientY},a="max(14px,env(safe-area-inset-right))",o="max(12px,env(safe-area-inset-left))",c=En.pad!==0;s("\u041E\u0413\u041E\u041D\u042C",`right:calc(${a} + 14px);bottom:66px;width:84px;height:84px;background:#b3261ecc`,()=>{S.dead&&(Ln=0-Ln),xt.fire=!0},"look"),s("\u041F\u0420\u0418\u0426\u0415\u041B",`right:calc(${a} + 112px);bottom:58px;width:58px;height:58px`,p=>{xt.aim=!xt.aim,p.classList.toggle("on",xt.aim)}),s("\u21BB",`right:calc(${a} + 112px);bottom:4px;width:50px;height:50px;font-size:22px`,()=>Za()),s('\u{1F4A3}<small id="bn"></small>',`right:calc(${a} + 104px);bottom:126px;width:52px;height:52px;font-size:22px`,()=>cp(),()=>hp()),s("\u{1F52A}",`right:calc(${a} + 4px);bottom:160px;width:52px;height:52px;font-size:22px`,()=>lp()),s('\u041F\u041E\u0414<br>\u0421\u0422\u0412\u041E\u041B<small id="bg"></small>',`right:calc(${a} + 62px);bottom:184px;width:48px;height:48px;font-size:9.5px`,()=>up()),s("\u041A\u0410\u0420\u0422\u0410",`right:calc(${a} + 50px);top:8px;width:44px;height:44px;font-size:9px`,()=>{xt.map=!xt.map}),s("\u2161",`right:${a};top:8px;width:44px;height:44px;font-size:17px`,()=>Nu());let l=Math.round(Vt("radar").getBoundingClientRect().bottom+8),h=innerHeight-l<226;s("\u{1F4FB}",`left:${o};top:${l}px;width:44px;height:44px;font-size:19px`,()=>{xt.talk=!0,Tl(!0)},()=>{xt.talk=!1,Tl(!1)}),s("\u{1F526}",`left:calc(${o} + 50px);top:${l}px;width:44px;height:44px;font-size:19px`,p=>{dp(),p.classList.toggle("on",S.torch)});let f=c?162:128;if(s("\u{1F3C3}",`left:calc(${o} + ${f}px);bottom:120px;width:50px;height:50px;font-size:21px`,p=>{xt.run=!xt.run,p.classList.toggle("on",xt.run)}).id="bRun",s("\u2912",`left:calc(${o} + ${f}px);bottom:64px;width:50px;height:50px;font-size:24px`,()=>fp()).id="bJump",s("\u0421\u0415\u0421\u0422\u042C",`left:calc(${o} + ${f}px);bottom:8px;width:50px;height:50px;font-size:10px`,p=>{xt.crouch=!xt.crouch,p.classList.toggle("on",xt.crouch)}).id="bLow",c){let p=document.createElement("div");p.id="pad",p.innerHTML='<i data-d="f">\u25B2</i><i data-d="l">\u25C0</i><i data-d="r">\u25B6</i><i data-d="b">\u25BC</i>',i.append(p);let u=null,m=_=>{let w=p.getBoundingClientRect(),b=(_.clientX-w.left-w.width/2)/(w.width/2),T=(w.top+w.height/2-_.clientY)/(w.height/2);if(qe(b,T)<.16)xt.f=xt.s=0;else{let v=Math.round(Math.atan2(b,T)/(Math.PI/4))*(Math.PI/4);xt.f=Math.round(Math.cos(v)*100)/100,xt.s=Math.round(Math.sin(v)*100)/100}g()},g=()=>{for(let _ of p.children){let w=_.dataset.d;_.classList.toggle("on",w==="f"?xt.f>.3:w==="b"?xt.f<-.3:w==="l"?xt.s<-.3:xt.s>.3)}},x=_=>{_.pointerId===u&&(u=null,xt.f=xt.s=0,g())};p.addEventListener("pointerdown",_=>{_.preventDefault(),_.stopPropagation(),Nt.start(),u=_.pointerId;try{p.setPointerCapture(u)}catch{}m(_)}),p.addEventListener("pointermove",_=>{_.pointerId===u&&m(_)}),p.addEventListener("pointerup",x),p.addEventListener("pointercancel",x)}document.querySelectorAll("#guns div").forEach(p=>{p.style.pointerEvents="auto",p.onpointerdown=u=>{u.preventDefault(),Rl(p.dataset.k)}}),Vt("guns").style.zIndex=8,Vt("hud").style.zIndex=7,i.onpointerdown=p=>{if(p.preventDefault(),Nt.start(),!c&&p.clientX<innerWidth*.42){if([...n.values()].some(u=>u.k==="m"))return;n.set(p.pointerId,{k:"m",x:p.clientX,y:p.clientY}),t.style.display="block",t.style.left=p.clientX-60+"px",t.style.top=p.clientY-60+"px",e.style.transform=""}else n.set(p.pointerId,{k:"l",x:p.clientX,y:p.clientY});try{i.setPointerCapture(p.pointerId)}catch{}},i.onpointermove=p=>{let u=n.get(p.pointerId);if(u)if(u.k==="m"){let m=p.clientX-u.x,g=p.clientY-u.y,x=qe(m,g)||1,_=Math.min(x,54);xt.s=x<9?0:m/x*Math.min(1,_/42),xt.f=x<9?0:-g/x*Math.min(1,_/42),e.style.transform=`translate(${m/x*_}px,${g/x*_}px)`}else u.k==="l"&&r(p,u)};let d=p=>{let u=n.get(p.pointerId);u&&(n.delete(p.pointerId),u.k==="m"&&(xt.f=xt.s=0,t.style.display="none"))};i.onpointerup=d,i.onpointercancel=d}var pi=i=>{Le=i,en()};function Nu(){!ze||Le||(Uu(),Le="pause",document.pointerLockElement&&document.exitPointerLock(),en())}function _p(){Le="",Vt("ui").innerHTML="",pp()}var to=[],h1=0,yp=async()=>{try{to=await xe.people()||[]}catch{to=[]}if(Le==="lobby"&&ke){let i=Vt("folk");i&&(i.innerHTML=O1()),ip()}},O1=()=>{let i=to.filter(t=>!ht.pl.some(e=>e.k===t.k)&&![...$e.values()].some(e=>e.addr===t.k));return i.length?i.map(t=>`<div class="pl"><span>${t.on?"\u{1F7E2}":"\u26AA"} ${_s(t.n)}</span><button style="margin-left:auto;padding:6px 12px" data-inv="${_s(t.k)}" ${t.on?"":"disabled"}>${ys[t.k]&&Zt()-ys[t.k]<25e3?"\u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442\u0430\u2026":"\u041F\u043E\u0437\u0432\u0430\u0442\u044C"}</button></div>`).join(""):'<div class="note">\u041D\u0435\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0438\u0445 \u0432 Talk Wi\u2011Fi, \u0438 \u043E\u043D\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C.</div>'},gr=(i,t,e)=>e.map(([n,s])=>`<button class="${n===t?"on":"g"}" data-set="${i}" data-v="${n}" ${ke?"":"disabled"}>${s}</button>`).join(""),qa=(i,t="x")=>`<h1><span>${i}</span><button class="x" data-do="${t}" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\u2715</button></h1>`,vl=()=>Ms?`<div class="box" style="border:2px solid #ffd54a"><div class="row"><b style="flex:1;font-size:17px;color:#fff">\u{1F3AE} ${_s(Ms.n)} \u0437\u043E\u0432\u0451\u0442 \u0432\u0430\u0441 \u0432 \xAB\u0428\u0442\u0443\u0440\u043C\xBB</b><button data-do="yes">\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C</button><button class="r" data-do="no">\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F</button></div></div>`:"";function en(){let i=Vt("ui");if(!Le){i.innerHTML="";return}let t="",e=ht;if(ni){t=qa({sets:"\u2699 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",keys:"\u2328 \u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435",gear:"\u{1F392} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435",feats:"\u{1F3C5} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F",rec:"\u23FA \u0417\u0430\u043F\u0438\u0441\u044C \u0432\u0438\u0434\u0435\u043E"}[ni],"pb")+vl()+aS[ni]();let n=i.firstChild&&i.dataset.p===ni?i.firstChild.scrollTop:0;i.dataset.p=ni,i.innerHTML=`<div class="scr">${t}<div id="say">${_s(qf)}</div></div>`,i.firstChild.scrollTop=n,ip();return}if(i.dataset.p="",Le==="home")t=qa("\u2694 \u0428\u0422\u0423\u0420\u041C <small>\u0432\u0438\u0434 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043B\u0438\u0446\u0430, \u0434\u043E 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432</small>","exit")+vl()+`<div class="teams"><button style="min-height:92px;font-size:19px;background:linear-gradient(120deg,#5d1f17,#2a5a1c)" data-do="team">\u2694 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443<br><small style="font-weight:600;font-size:13px">\u0447\u0451\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0445, 4 \u043D\u0430 4. \u041D\u0435\u0442 \u043B\u044E\u0434\u0435\u0439 \u2014 \u0438\u0433\u0440\u0430\u044E\u0442 \u0431\u043E\u0442\u044B</small></button><button style="min-height:92px;font-size:19px;background:#5a3a96" data-do="mon">\u{1F479} \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432<br><small style="font-weight:600;font-size:13px">\u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438, \u0443\u0440\u043E\u0432\u0435\u043D\u044C ${Hs} \u0438\u0437 100</small></button></div>${xe.rec?`<button class="r" style="width:100%;max-width:980px;font-size:17px;padding:12px;background:#c01f1f" data-do="p:rec">${_n.on?"\u23F9 \u0418\u0434\u0451\u0442 \u0437\u0430\u043F\u0438\u0441\u044C \u2014 \u0432\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C":"\u23FA \u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0438\u0433\u0440\u0443"}</button>`:""}<div class="four"><button data-do="p:gear" class="g">\u{1F392} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435<small>\u2B50 ${ce.P.xp}</small></button><button data-do="p:feats" class="g">\u{1F3C5} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F<small>${ce.S.got.length} \u0438\u0437 ${ce.medals.length}</small></button><button data-do="tut" class="g">\u{1F393} \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435<small>${ce.S.tut?"\u043F\u0440\u043E\u0439\u0434\u0435\u043D\u043E":"+100 \u043E\u043F\u044B\u0442\u0430"}</small></button><button data-do="p:sets" class="g">\u2699 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438<small>${Ae?"\u043F\u043E\u0432\u043E\u0440\u043E\u0442, \u043A\u043D\u043E\u043F\u043A\u0438, \u0433\u0440\u0430\u0444\u0438\u043A\u0430":"\u043A\u043D\u043E\u043F\u043A\u0438, \u043C\u044B\u0448\u044C, \u0433\u0440\u0430\u0444\u0438\u043A\u0430"}</small></button></div><div class="box"><h3>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h3>${Ae?'<div class="note">\u041F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0439\u0442\u0435 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u2014 \u0432\u0438\u0434 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043D\u0438\u043C; \u043C\u043E\u0436\u043D\u043E \u0432\u0435\u0441\u0442\u0438 \u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C. \u0421\u043B\u0435\u0432\u0430 \u2014 \u0445\u043E\u0434\u044C\u0431\u0430, \u0431\u0435\u0433, \u043F\u0440\u044B\u0436\u043E\u043A \u0438 \xAB\u0441\u0435\u0441\u0442\u044C\xBB, \u0441\u043F\u0440\u0430\u0432\u0430 \u2014 \u043E\u0440\u0443\u0436\u0438\u0435. \u2912 \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u2014 \u043F\u0440\u044B\u0436\u043E\u043A, \u043D\u0430 \u0445\u043E\u0434\u0443 \u2014 \u043A\u0443\u0432\u044B\u0440\u043E\u043A. \u{1F4A3} \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0434\u043E\u043B\u044C\u0448\u0435 \u2014 \u0433\u0440\u0430\u043D\u0430\u0442\u0430 \u043F\u043E\u043B\u0435\u0442\u0438\u0442 \u0434\u0430\u043B\u044C\u0448\u0435.</div>':`<div class="keys">${Jr.map(([n,s])=>`<div><b>${xs(Fn.of(n))}</b> \u2014 ${s.toLowerCase()}</div>`).join("")}<div><b>Esc</b> \u2014 \u043F\u0430\u0443\u0437\u0430</div></div>`}</div>`;else if(Le==="wait")t=qa("\u2694 \u0428\u0422\u0423\u0420\u041C")+vl();else if(Le==="lobby"&&e){let n=a=>`<div class="pl">${_s(a.n)}${a.id===ge?" (\u0432\u044B)":""}<small>${a.id===1?"\u0445\u043E\u0437\u044F\u0438\u043D":""}</small></div>`,s=a=>e.bots?Array.from({length:Math.max(0,e.bots-Qg(a))},()=>'<div class="pl note">\u{1F916} \u0431\u043E\u0442</div>').join(""):"",r=(e.pl.find(a=>a.id===ge)||{}).t;t=qa(e.mode==="team"?"\u2694 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443":"\u{1F479} \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432")+vl()+(e.mode==="team"?`<div class="teams">${[0,1].map(a=>`<div class="team t${a}"><h3><span>${a?"\u{1F7E9} \u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436":"\u2B1B \u0427\u0451\u0440\u043D\u044B\u0439 \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436"}</span>${r===a?"":`<button style="padding:6px 12px" data-do="t${a}" ${Qg(a)>=4?"disabled":""}>\u0421\u044E\u0434\u0430</button>`}</h3>${e.pl.filter(o=>o.t===a).map(n).join("")}${s(a)}</div>`).join("")}</div>`:`<div class="team t1" style="width:100%;max-width:980px"><h3><span>\u041A\u043E\u043C\u0430\u043D\u0434\u0430</span></h3>${e.pl.map(n).join("")}${e.bots?Array.from({length:Math.max(0,e.bots-e.pl.length)},()=>'<div class="pl note">\u{1F916} \u0431\u043E\u0442</div>').join(""):""}</div>`)+`<div class="box">${e.mode==="mon"?`<div class="row"><b>\u0423\u0440\u043E\u0432\u0435\u043D\u044C</b><button class="g" data-do="l-" ${ke?"":"disabled"}>\u2212</button><b style="min-width:70px;text-align:center;font-size:19px;color:#ffd54a">${e.level} / 100</b><button class="g" data-do="l+" ${ke&&e.level<Hs?"":"disabled"}>+</button><span class="note">\u043E\u0442\u043A\u0440\u044B\u0442\u043E: ${Hs}</span></div>`:`<div class="row"><b>\u0426\u0435\u043B\u044C</b>${gr("wipe",e.wipe,[[1,"\u2620 \u0423\u0431\u0438\u0442\u044C \u0432\u0441\u0435\u0445"],[0,"\u{1F522} \u0414\u043E \u0441\u0447\u0451\u0442\u0430"]])}<span class="note">${e.wipe?"\u0443\u0431\u0438\u0442\u044B\u0435 \u0436\u0434\u0443\u0442 \u043A\u043E\u043D\u0446\u0430 \u0440\u0430\u0443\u043D\u0434\u0430":"\u0443\u0431\u0438\u0442\u044B\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 5 \u0441\u0435\u043A\u0443\u043D\u0434"}</span></div><div class="row">${e.wipe?`<b>\u041F\u043E\u0431\u0435\u0434 \u0432 \u0440\u0430\u0443\u043D\u0434\u0430\u0445</b>${gr("rounds",e.rounds,[[1,"1"],[3,"3"],[5,"5"]])}`:`<b>\u0414\u043E \u0441\u0447\u0451\u0442\u0430</b>${gr("goal",e.goal,[[15,"15"],[30,"30"],[50,"50"]])}`}<b style="margin-left:14px;min-width:60px">\u0412\u0440\u0435\u043C\u044F</b>${gr("time",e.time,[[5,"5 \u043C\u0438\u043D"],[8,"8"],[15,"15"]])}</div><div class="row"><b>\u{1F479} \u041C\u043E\u043D\u0441\u0442\u0440\u044B</b>${gr("mons",e.mons,[[1,"\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u044B"],[0,"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u044B"]])}<span class="note">${e.mons?"\u043D\u0430\u043F\u0430\u0434\u0430\u044E\u0442 \u043D\u0430 \u043E\u0431\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B":"\u0442\u043E\u043B\u044C\u043A\u043E \u043B\u044E\u0434\u0438 \u0438 \u0431\u043E\u0442\u044B"}</span></div>`}<div class="row"><b>\u041B\u0430\u0431\u0438\u0440\u0438\u043D\u0442</b>${gr("size",e.size,[["s","\u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439"],["m","\u0441\u0440\u0435\u0434\u043D\u0438\u0439"],["l","\u0431\u043E\u043B\u044C\u0448\u043E\u0439"]])}<button class="g" data-do="seed" ${ke?"":"disabled"}>\u{1F3B2} \u2116 ${e.seed}</button></div><div class="row"><b>\u0411\u043E\u0442\u044B</b>${gr("bots",e.bots,e.mode==="team"?[[0,"\u043D\u0435\u0442"],[2,"\u0434\u043E 2 \u043D\u0430 2"],[3,"\u0434\u043E 3 \u043D\u0430 3"],[4,"\u0434\u043E 4 \u043D\u0430 4"]]:[[0,"\u043D\u0435\u0442"],[2,"\u0434\u043E 2"],[4,"\u0434\u043E 4"],[8,"\u0434\u043E 8"]])}</div>${e.bots?`<div class="row"><b>\u0411\u043E\u0442\u044B \u0438\u0433\u0440\u0430\u044E\u0442</b>${gr("skill",e.skill,[[0,"\u0441\u043B\u0430\u0431\u043E"],[1,"\u0441\u0440\u0435\u0434\u043D\u0435"],[2,"\u0441\u0438\u043B\u044C\u043D\u043E"]])}</div>`:""}</div><div class="row"><button class="g" data-do="p:gear">\u{1F392} \u041C\u043E\u0451 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435</button><button class="g" data-do="p:sets">\u2699 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438</button></div>`+(ke?`<div class="box"><h3>\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u2014 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u0432 \u0438 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043E\u0432</h3><div id="folk">${O1()}</div></div><button style="font-size:20px;padding:14px 46px;background:#1f7a4d" data-do="start">\u25B6 \u041D\u0430\u0447\u0430\u0442\u044C</button>`:'<div class="note">\u0418\u0433\u0440\u0443 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D</div>'),ke&&Zt()-h1>2500&&(h1=Zt(),yp())}else if(Le==="pause")t=qa("\u2161 \u041F\u0430\u0443\u0437\u0430","resume")+vl()+`<div class="note">\u0411\u043E\u0439 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F: \u0432\u0430\u0441 \u043C\u043E\u0433\u0443\u0442 \u0443\u0431\u0438\u0442\u044C</div><div class="box">${jf()}</div><button data-do="resume" style="font-size:18px;padding:12px 40px">\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C</button><button class="g" data-do="p:sets">\u2699 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</button><button class="r" data-do="leave">\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0431\u043E\u044F</button>`;else if(Le==="end"&&xi){let n=xi.w===(he.mode==="mon"?0:Ji());t=qa(xi.w===-2?"\u{1F91D} \u041D\u0418\u0427\u042C\u042F":n?"\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410":"\u{1F480} \u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415","back")+`<div class="box"><b style="color:#ffd54a">\u2B50 +${ce.P.tot-w1} \u043E\u043F\u044B\u0442\u0430</b> \xB7 \u0432\u0441\u0435\u0433\u043E \u043D\u0430 \u0441\u0447\u0435\u0442\u0443 ${ce.P.xp} \xB7 ${mr[ce.rank][1]}</div><div class="box">${jf()}</div>`+(ke?`<div class="row"><button data-do="again" style="font-size:18px;padding:13px 34px">${he.mode==="mon"&&n&&he.level<100?"\u25B6 \u0423\u0440\u043E\u0432\u0435\u043D\u044C "+(he.level+1):"\u21BB \u0415\u0449\u0451 \u0440\u0430\u0437"}</button><button class="g" data-do="back">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0433\u0440\u044B</button><button class="g" data-do="p:gear">\u{1F392} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435</button></div>`:'<div class="note">\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D</div>')}i.innerHTML=`<div class="scr">${t}<div id="say">${_s(qf)}</div></div>`,ip()}var ni=null,Kr="",Ru="";function rS(i){ni=i,Kr=Ru=Al="",Ii=null,ce.load(),en()}function Mp(){Ii=null,ni=ni==="keys"?"sets":null,en()}var Hf=(i,t,e,n,s,r="")=>`<div class="row"><b style="min-width:210px">${t}</b><input type="range" min="${e}" max="${n}" step="${s}" value="${En[i]}" data-r="${i}"><span class="note">${r}</span></div>`,u1=(i,t)=>t.map(([e,n])=>`<button class="${(En[i]===void 0?1:En[i])===e?"on":"g"}" data-pk="${i}" data-v="${e}">${n}</button>`).join(""),aS={rec:()=>lS(),sets:()=>`<div class="four">${ze?"":'<button data-do="p:gear">\u{1F392} \u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435</button><button data-do="p:feats">\u{1F3C5} \u0414\u043E\u0441\u0442\u0438\u0436\u0435\u043D\u0438\u044F</button>'+(ht&&$e.size?"":'<button data-do="tut">\u{1F393} \u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435</button>')}${Ae?"":'<button data-do="p:keys">\u2328 \u041F\u043E\u043C\u0435\u043D\u044F\u0442\u044C \u043A\u043D\u043E\u043F\u043A\u0438</button>'}</div><div class="box">${Hf("sens",Ae?"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0437\u0433\u043B\u044F\u0434\u0430 \u043F\u0430\u043B\u044C\u0446\u0435\u043C":"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u043C\u044B\u0448\u0438",.2,3,.05)}${Ae?`<div class="row"><b style="min-width:210px">\u041F\u043E\u0432\u043E\u0440\u043E\u0442 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C</b>${u1("gyro",[[1,"\u0412\u043A\u043B\u044E\u0447\u0451\u043D"],[0,"\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D"]])}</div>${Hf("turn","\u0421\u0438\u043B\u0430 \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C",.5,3,.1,"1 \u2014 \u043A\u0430\u043A \u0432 \u0436\u0438\u0437\u043D\u0438, \u0431\u043E\u043B\u044C\u0448\u0435 \u2014 \u043F\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0442\u044C \u043C\u0435\u043D\u044C\u0448\u0435")}<div class="row"><b style="min-width:210px">\u0425\u043E\u0434\u044C\u0431\u0430</b>${u1("pad",[[1,"\u25B2\u25C0\u25B6\u25BC \u041A\u043D\u043E\u043F\u043A\u0438"],[0,"\u25C9 \u041F\u0430\u043B\u043E\u0447\u043A\u0430"]])}</div>`:""}${Hf("vol","\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C",0,1,.05)}</div><div class="box"><div class="row"><b style="min-width:210px">\u0413\u0440\u0430\u0444\u0438\u043A\u0430</b>${[["auto","\u0410\u0432\u0442\u043E"],[0,"\u0411\u044B\u0441\u0442\u0440\u0430\u044F"],[1,"\u0421\u0440\u0435\u0434\u043D\u044F\u044F"],[2,"\u041A\u0440\u0430\u0441\u0438\u0432\u0430\u044F"],[3,"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C"]].map(([i,t])=>`<button class="${String(En.gfx)===String(i)?"on":"g"}" data-gfx="${i}">${t}</button>`).join("")}<span class="note">\u0441\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0431\u043E\u044F</span></div></div>`,keys:()=>`<div class="note">\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0443 \u0441\u043F\u0440\u0430\u0432\u0430, \u043F\u043E\u0442\u043E\u043C \u2014 \u043D\u0443\u0436\u043D\u0443\u044E \u043A\u043B\u0430\u0432\u0438\u0448\u0443, \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438\u043B\u0438 \u043F\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u0435 \u0440\u043E\u043B\u0438\u043A. Esc \u2014 \u043E\u0442\u043C\u0435\u043D\u0430.</div><div id="capm">${Al}</div><div class="box binds">${Jr.map(([i,t])=>`<div><span>${t}</span><button class="${Ii===i?"on":"g"}" data-cap="${i}">${Ii===i?"\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443\u2026":xs(Fn.of(i))}</button></div>`).join("")}</div><button class="r" data-capr="1">\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u043A \u0431\u044B\u043B\u043E</button>`,gear:()=>`<div class="row"><b style="font-size:18px;color:#ffd54a">\u2B50 \u041E\u043F\u044B\u0442: ${ce.P.xp}</b><span class="note">\u041E\u043F\u044B\u0442 \u0434\u0430\u044E\u0442 \u0437\u0430 \u0432\u0440\u0430\u0433\u043E\u0432, \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432, \u0440\u0430\u0443\u043D\u0434\u044B \u0438 \u043F\u043E\u0431\u0435\u0434\u044B${xe.progress&&Ae?"; \u043E\u043D \u043E\u0431\u0449\u0438\u0439 \u0441 \xAB\u041F\u0440\u043E\u0445\u043E\u0436\u0434\u0435\u043D\u0438\u0435\u043C\xBB AR \u0414\u0443\u044D\u043B\u0438":""}</span></div><div id="capm">${Ru}</div>`+xl.map(([i,t,e,n])=>`<div class="box"><h3>${Ae?"":xs(Fn.of("s"+t))+" \xB7 "}${e} \u2014 \u043E\u0434\u043D\u043E \u043D\u0430 \u0432\u044B\u0431\u043E\u0440</h3><div class="cards">${n.map(s=>{let r=ce.gun(s),a=ce.Q[i]===s,o=ce.own(s),c=Va(s),l=c.filter(h=>ce.own(h[0])).length;return`<div class="card${a?" on":""}"><img src="i-${s}.webp"><b>${Je[s].n}</b><span>${$g[s]}</span><span>${r.dmg?r.jet?"\u0433\u043E\u0440\u0438\u0442 "+Math.round(r.dmg*1e3/r.delay)+"% \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443":"\u0443\u0440\u043E\u043D "+r.dmg+"%":"\u0432\u0437\u0440\u044B\u0432 \u0434\u043E 200%"} \xB7 ${r.mag} \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435 \xB7 \u043F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430 ${String(r.reload/1e3).replace(".",",")} \u0441</span>${o?`<button class="${a?"on":"g"}" data-take="${s}">${a?"\u2713 \u0412\u044B\u0431\u0440\u0430\u043D\u043E":"\u0412\u0437\u044F\u0442\u044C"}</button>`:`<button data-buy="${s}" ${ce.can(s)?"":"disabled"}>\u041A\u0443\u043F\u0438\u0442\u044C: ${ce.price(s)}</button>`}${o&&c.length?`<button class="g" data-up="${s}">\u2699 \u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F ${l}/${c.length}</button>`:""}</div>`}).join("")}</div>${n.includes(Kr)?`<div class="upb"><b>\u2699 ${Je[Kr].n}</b>${Kr==="ak"?`<div><span>\u041C\u0430\u0433\u0430\u0437\u0438\u043D: \u0431\u043E\u043B\u044C\u0448\u0435 \u043F\u0430\u0442\u0440\u043E\u043D\u043E\u0432 \u2014 \u0434\u043E\u043B\u044C\u0448\u0435 \u0437\u0430\u043C\u0435\u043D\u0430</span>${[30,45,60,75].map(s=>`<button class="${ce.Q.m===s?"on":"g"}" data-clip="${s}" ${s<75||ce.own("ak.d")?"":"disabled"}>${s===75?"\u0434\u0438\u0441\u043A ":""}${s} \xB7 ${String(fu[s]/1e3).replace(".",",")} \u0441</button>`).join("")}</div>`:""}${Va(Kr).map(s=>`<div><span>${s[1]}</span>${ce.own(s[0])?"<em>\u2713 \u0435\u0441\u0442\u044C</em>":`<button data-buy="${s[0]}" ${ce.can(s[0])?"":"disabled"}>${s[3]&&!ce.own(s[3])?"\u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u0440\u043E\u0448\u043B\u043E\u0435":"\u041A\u0443\u043F\u0438\u0442\u044C: "+s[2]}</button>`}</div>`).join("")}<div class="note">\u0423\u043B\u0443\u0447\u0448\u0435\u043D\u0438\u044F \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0442 \u0432 \u0431\u043E\u044F\u0445 \u0441 \u043C\u043E\u043D\u0441\u0442\u0440\u0430\u043C\u0438. \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443 \u0443 \u0432\u0441\u0435\u0445 \u043F\u043E\u0440\u043E\u0432\u043D\u0443.</div></div>`:""}</div>`).join("")+'<div class="note">\u041D\u043E\u0436, \u0433\u0440\u0430\u043D\u0430\u0442\u044B, \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A \u043A \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0443 \u0438 \u043A\u0430\u043B\u0430\u0448\u043D\u0438\u043A\u043E\u0432\u0443 \u0438 \u0444\u043E\u043D\u0430\u0440\u0438\u043A \u0435\u0441\u0442\u044C \u0432\u0441\u0435\u0433\u0434\u0430.</div>',feats:()=>{let i=ce.rank,t=mr[i+1],e=ce.S;return`<div class="box"><h3 style="font-size:20px;color:#ffd54a">${mr[i][1]}</h3><div class="xpb"><i style="width:${t?(ce.P.tot-mr[i][0])/(t[0]-mr[i][0])*100:100}%"></i></div><div class="note">\u0412\u0441\u0435\u0433\u043E \u0437\u0430\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u043E ${ce.P.tot} \u043E\u043F\u044B\u0442\u0430${t?`, \u0434\u043E \u0437\u0432\u0430\u043D\u0438\u044F \xAB${t[1]}\xBB \u2014 ${t[0]-ce.P.tot}`:" \xB7 \u0432\u044B\u0441\u0448\u0435\u0435 \u0437\u0432\u0430\u043D\u0438\u0435"}</div><div class="note">\u041F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A\u043E\u0432 ${e.kills} \xB7 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432 ${e.mons} \xB7 \u0432 \u0433\u043E\u043B\u043E\u0432\u0443 ${e.heads} \xB7 \u0440\u0430\u0443\u043D\u0434\u043E\u0432 ${e.rounds} \xB7 \u043F\u043E\u0431\u0435\u0434 ${e.wins} \xB7 \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432 ${Hs}</div></div><div class="meds">${ce.medals.slice().sort((n,s)=>e.got.includes(s[0])-e.got.includes(n[0])).map(n=>`<div class="${e.got.includes(n[0])?"on":""}"><em>${n[1]}</em><b>${n[2]}</b><span>${n[3]}</span></div>`).join("")}</div>`}},_n={on:!1,busy:!1,t:0,set:{}},B1=0,d1=0,f1="",ep=()=>{let i=Math.floor((_n.on?Zt()-B1:0)/1e3),t=e=>String(e).padStart(2,"0");return(i>=3600?Math.floor(i/3600)+":":"")+t(Math.floor(i/60)%60)+":"+t(i%60)},Wf=i=>{ze&&!Le?jr(i,3500):Wn(i)},p1={full:"\u041A\u043E\u043D\u0447\u0438\u043B\u043E\u0441\u044C \u043C\u0435\u0441\u0442\u043E: \u0437\u0430\u043F\u0438\u0441\u044C \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0430, \u0437\u0430\u043F\u0438\u0441\u0430\u043D\u043D\u043E\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E",write:"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u0444\u0430\u0439\u043B: \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u043F\u0430\u043F\u043A\u0443",share:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043F\u043E\u043A\u0430\u0437 \u044D\u043A\u0440\u0430\u043D\u0430 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u0443",no:"Android \u043D\u0435 \u0440\u0430\u0437\u0440\u0435\u0448\u0438\u043B \u0437\u0430\u043F\u0438\u0441\u044C \u044D\u043A\u0440\u0430\u043D\u0430",space:"\u041C\u0430\u043B\u043E \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0433\u043E \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0432\u0438\u0434\u0435\u043E",screen:"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0437\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u044D\u043A\u0440\u0430\u043D"};function np(){if(!xe.rec)return;let i=null;try{i=xe.rec()}catch{return}if(!i||!i.set)return;let t=_n;_n=i,B1=Zt()-(i.t||0),(t.on&&!i.on&&!i.busy||t.busy&&!i.busy&&!i.on)&&(i.last&&i.last!==f1&&(f1=i.last,Wf("\u{1F3AC} \u0412\u0438\u0434\u0435\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E: "+i.last.split(/[\\/]/).slice(-2).join(" / "))),i.err&&Wf("\u26A0 "+(p1[i.err]||p1.screen))),i.on&&!t.on&&Wf(i.pc||i.inner!==!1?"\u23FA \u0417\u0430\u043F\u0438\u0441\u044C \u043F\u043E\u0448\u043B\u0430":"\u23FA \u0417\u0430\u043F\u0438\u0441\u044C \u043F\u043E\u0448\u043B\u0430. \u041D\u0430 \u044D\u0442\u043E\u043C Android \u0437\u0432\u0443\u043A \u0438\u0433\u0440\u044B \u043F\u0438\u0448\u0435\u0442\u0441\u044F \u0447\u0435\u0440\u0435\u0437 \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D");let e=Vt("rec");e.classList.toggle("on",i.on),e.classList.toggle("busy",!!i.busy),Vt("recT").textContent=i.on?ep():Ae||!ze?"":xs(Fn.of("rec"));let n=JSON.stringify([i.on,i.busy,i.set,i.folder,i.last]);ni==="rec"&&n!==m1&&(m1=n,en());let s=Vt("recC");s&&(s.textContent=ep())}var m1="",Su=i=>{xe.recCmd&&xe.recCmd(i),setTimeout(np,40)};function k1(){!xe.rec||Zt()-d1<500||(d1=Zt(),Su({c:_n.on?"stop":"start"}))}function oS(i){if(i==="start")Su({c:"start",ask:!0});else if(i==="stop"||i==="dir"||i==="open")Su({c:i});else{let[t,e]=i.split("=");Su({c:"set",k:t,v:t==="size"?+e:t==="ask"?e==="1":e})}}function lS(){let i=_n.set,t=(e,n,s)=>`<div class="row"><b style="min-width:210px">${e}</b>${s.map(([r,a])=>`<button class="${(n==="ask"?!!i.ask==(r===1):i[n]===r)?"on":"g"}" ${_n.on&&(n==="size"||n==="pos")?"disabled":""} data-do="rec:${n}=${r}">${a}</button>`).join("")}</div>`;return`<div class="row"><button class="r" style="font-size:18px;padding:14px 30px" data-do="rec:start" ${_n.on||_n.busy?"disabled":""}>\u23FA \u0412\u043A\u043B\u044E\u0447\u0438\u0442\u044C</button><button class="on" style="font-size:18px;padding:14px 30px" data-do="rec:stop" ${_n.on?"":"disabled"}>\u23F9 \u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C</button><b id="recC" style="font-size:20px;color:#ff6b5a">${_n.on?ep():""}</b></div>
<div class="box">${t("\u0420\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u0432\u0438\u0434\u0435\u043E","size",[[480,"480p"],[720,"720p"],[1080,"1080p"],[0,"\u041A\u0430\u043A \u044D\u043A\u0440\u0430\u043D"]])}${_n.pc?"":t("\u041F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0432\u0438\u0434\u0435\u043E","pos",[["auto","\u041A\u0430\u043A \u0441\u0435\u0439\u0447\u0430\u0441"],["land","\u0413\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u043E"],["port","\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E"]])}${t("\u041C\u043E\u0439 \u0433\u043E\u043B\u043E\u0441","mic",[["talk","\u0412 \u0440\u0430\u0446\u0438\u0438 \u0438 \u0437\u0432\u043E\u043D\u043A\u0430\u0445"],["all","\u0412\u0441\u0435\u0433\u0434\u0430"],["off","\u041D\u0435 \u043F\u0438\u0441\u0430\u0442\u044C"]])}</div>
<div class="box"><div class="row"><b style="min-width:210px">\u041F\u0430\u043F\u043A\u0430 \u0434\u043B\u044F \u0432\u0438\u0434\u0435\u043E</b><span style="word-break:break-all">${_s(_n.folder||"")}</span></div><div class="row"><b style="min-width:210px"></b><button data-do="rec:dir" ${_n.on||_n.busy?"disabled":""}>\u{1F4C1} \u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443</button><button class="g" data-do="rec:open">\u{1F4C2} \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0438\u0434\u0435\u043E</button></div>${t("\u0421\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0443","ask",[[1,"\u041A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437"],[0,"\u041D\u0435 \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0442\u044C"]])}</div>
<div class="note" style="max-width:980px">\u041F\u0438\u0448\u0435\u0442\u0441\u044F \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D \u0441\u043E \u0437\u0432\u0443\u043A\u043E\u043C: \u0438\u0433\u0440\u0430, \u0440\u0430\u0446\u0438\u044F \u0432\u0430\u0448\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B, \u0437\u0432\u043E\u043D\u043A\u0438 \u0438 \u043B\u044E\u0431\u044B\u0435 \u0434\u0440\u0443\u0433\u0438\u0435 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B, \u043F\u043E\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u0430. \u0424\u0430\u0439\u043B \u2014 MP4. \u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0431\u043E\u044F \u0437\u0430\u043F\u0438\u0441\u044C \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0438 \u0432\u044B\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u043A\u0440\u0443\u0433\u043B\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u0432\u043D\u0438\u0437\u0443 \u044D\u043A\u0440\u0430\u043D\u0430${Ae?"":" \u0438\u043B\u0438 \u043A\u043B\u0430\u0432\u0438\u0448\u0430 "+xs(Fn.of("rec"))}${_n.hot?", \u0430 \u0438\u0437 \u043B\u044E\u0431\u043E\u0439 \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B \u2014 "+_n.hot:""}: \u0441\u0435\u0440\u0430\u044F \u2014 \u043D\u0435 \u043F\u0438\u0448\u0435\u0442\u0441\u044F, \u043A\u0440\u0430\u0441\u043D\u0430\u044F \u2014 \u0438\u0434\u0451\u0442 \u0437\u0430\u043F\u0438\u0441\u044C. ${_n.pc?"":"Android \u043A\u0430\u0436\u0434\u044B\u0439 \u0440\u0430\u0437 \u0441\u0430\u043C \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u0435\u0442 \u0440\u0430\u0437\u0440\u0435\u0448\u0435\u043D\u0438\u0435 \u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u044D\u043A\u0440\u0430\u043D\u0430: \u044D\u0442\u043E \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B. "}\u041F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0434\u0438\u0442\u0435 \u0441\u043E\u0431\u0435\u0441\u0435\u0434\u043D\u0438\u043A\u043E\u0432, \u0447\u0442\u043E \u0438\u0434\u0451\u0442 \u0437\u0430\u043F\u0438\u0441\u044C.</div>`}if(xe.rec){Vt("rec").classList.remove("hid"),Vt("rec").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Nt.start(),k1()});for(let i of["mousedown","touchstart","click"])Vt("rec").addEventListener(i,t=>t.stopPropagation());setInterval(np,500),setTimeout(np,0)}function cS(i){let t=(e,n)=>i.querySelectorAll("[data-"+e+"]").forEach(s=>{s.onclick=()=>{Nt.start(),n(s.getAttribute("data-"+e),s)}});t("cap",e=>{Ii=e,Al="",en()}),t("capr",()=>{Fn.reset(),Ii=null,Al="\u041A\u043D\u043E\u043F\u043A\u0438 \u0442\u0430\u043A\u0438\u0435, \u043A\u0430\u043A \u0431\u044B\u043B\u0438 \u0441\u043D\u0430\u0447\u0430\u043B\u0430",en()}),t("take",e=>{ce.choose(e),Ru=Je[e].n+" \u2014 \u0441 \u0432\u0430\u043C\u0438",Nt.play("rack",.5),en()}),t("buy",e=>{ce.buy(e)&&(Nt.play("win",.5,null,1.2),Je[e]&&ce.choose(e),Ru="\u041A\u0443\u043F\u043B\u0435\u043D\u043E: "+(Je[e]?Je[e].n:Va(e.split(".")[0]).find(n=>n[0]===e)[1])),en()}),t("up",e=>{Kr=Kr===e?"":e,en()}),t("clip",e=>{ce.clip(+e),en()}),t("pk",(e,n)=>{En[e]=+n.dataset.v,Mr(e,En[e]),ze&&e==="pad"&&F1(),en()})}function ip(){let i=Vt("ui");cS(i),i.querySelectorAll("[data-do]").forEach(t=>{t.onclick=()=>{Nt.start(),Ka(t.dataset.do)}}),i.querySelectorAll("[data-inv]").forEach(t=>{t.onclick=()=>{let e=to.find(n=>n.k===t.dataset.inv);e&&rp(e.k,e.n)}}),i.querySelectorAll("[data-set]").forEach(t=>{t.onclick=()=>{let e=t.dataset.v;ht[t.dataset.set]=t.dataset.set==="size"?e:+e,Gs(),en()}}),i.querySelectorAll("[data-r]").forEach(t=>{t.oninput=()=>{En[t.dataset.r]=+t.value,Mr(t.dataset.r,+t.value),t.dataset.r==="vol"&&Nt.volume(+t.value)}}),i.querySelectorAll("[data-gfx]").forEach(t=>{t.onclick=()=>{let e=t.dataset.gfx;if(En.gfx=e==="auto"?e:+e,Mr("gfx",En.gfx),e==="auto")try{localStorage.removeItem("st.auto")}catch{}en()}})}function Ka(i){if(i.startsWith("p:"))rS(i.slice(2));else if(i==="pb")Mp();else if(i.startsWith("rec:"))oS(i.slice(4));else if(i==="tut")sS();else if(i==="exit")vr(),xe.exit();else if(i==="x")vr(),ke=!0,pi("home"),Wn("");else if(i==="team"||i==="mon"){let t=Zi("lob",{});Ob(i),Object.assign(ht,t,{mode:i}),i==="team"&&ht.bots>4&&(ht.bots=4),en()}else if(i==="yes")_1();else if(i==="no")xe.send(Ms.a,{t:"ar",k:"n",g:Ms.g,e:"no"}),Ms=null,en();else if(i==="t0"||i==="t1"){let t=+i[1];ke?(ht.pl[0].t=t,Gs(),en()):Ie.send({c:"tm",t})}else if(i==="l-")ht.level=Math.max(1,ht.level-1),Gs();else if(i==="l+")ht.level=Math.min(Hs,ht.level+1),Gs();else if(i==="seed")ht.seed=1+Math.floor(Math.random()*9999),Gs();else if(i==="start")Ae&&document.documentElement.requestFullscreen&&!window.APP&&document.documentElement.requestFullscreen().catch(()=>{}),Au();else if(i==="resume")_p();else if(i==="leave")ke?(y1({c:"by"}),setTimeout(()=>{vr(),pi("home")},120)):(vr(),ke=!0,pi("home"));else if(i==="back")if(ke){Sl();let t=ht;gi=gi||[...$e.values()].map(e=>e.g)[0]||Math.random().toString(36).slice(2,12),ht=t,pi("lobby"),Gs()}else Sl(),pi(ht?"lobby":"home");else if(i==="again"){let t=[...$e.values()].map(e=>e.g)[0];he.mode==="mon"&&xi.w===0&&(ht.level=Math.min(100,he.level+1)),ht.seed=1+Math.floor(Math.random()*9999),Sl(),gi=t||Math.random().toString(36).slice(2,12),Au()}}function hS(){Uu(),document.pointerLockElement&&document.exitPointerLock(),Le="end",en()}setInterval(()=>{let i=Zt();Le==="lobby"&&ke&&ht&&yp();for(let[t,e]of $e)e.ping(),i-e.at>(e.was?14e3:3e4)&&Xf(t);for(let t in ys)if(i-ys[t]>25e3){delete ys[t];let e=to.find(n=>n.k===t);Wn((e?e.n:"\u0418\u0433\u0440\u043E\u043A")+": \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430. \u041D\u0430 \u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043D\u0443\u0436\u043D\u0430 Talk Wi\u2011Fi 0.15.63 \u0438\u043B\u0438 \u043D\u043E\u0432\u0435\u0435"),Le==="lobby"&&en()}Ie&&(Ie.ping(),i-Ie.at>15e3&&(ze||ht)?Tu("\u0421\u0432\u044F\u0437\u044C \u0441 \u0445\u043E\u0437\u044F\u0438\u043D\u043E\u043C \u0438\u0433\u0440\u044B \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430"):!ht&&Le==="wait"&&i-Ie.at>3e4&&Tu("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043E\u0431\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A \u043E\u0434\u043D\u043E\u043C\u0443 Wi\u2011Fi \u0438\u043B\u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0435\u0442\u044C"))},1500);document.addEventListener("visibilitychange",()=>{Nt.hush=document.hidden,Nt.a&&(document.hidden?Nt.a.suspend():Nt.a.resume()),document.hidden&&Uu()});window.onBack=()=>{if(ni)return Mp(),!0;if(Le==="home"||Le===""){if(ze&&!Le)return Nu(),!0;if(Le==="home")return Ka("exit"),!0}return Le==="pause"?(_p(),!0):Le==="end"?(Ka("back"),!0):(Ka("x"),!0)};window.gameHush=i=>{Nt.hush=i,Nt.a&&(i?Nt.a.suspend():Nt.a.resume())};window.ARENA={me:S,inp:xt,ents:Fe,stat:yr,get game(){return fe},get maze(){return He},get links(){return $e},get link(){return Ie},get lobby(){return ht},get live(){return ze},get screen(){return Le},get fps(){return Eu},get ql(){return fi},get scale(){return Yi},get ended(){return xi},get rules(){return he},get radio(){return nn},gear:ce,keys:Fn,get tut(){return We},get spec(){return Ln},get order(){return yn},get my(){return Pi},nadeUp:hp,turnBy:N1,act:Ka,pick:Rl,shoot:_u,reload:Za,knife:lp,nade:cp,under:up,jump:fp,torch:dp,talk:Tl,start:Au,phase:El,trace:op,invite:rp,snd:Nt,get fx(){return Xe},get R(){return cn},get view(){return An},skip(){Qr=Zt()}};document.body.classList.toggle("ph",Ae);Vt("load").classList.add("hid");pi("home");xe.onMsg&&xe.onMsg((i,t,e)=>window.arenaMsg(i,t,e));xe.ready&&xe.ready()});uS();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
