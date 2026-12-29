(()=>{var nn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Ug=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Ng(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){let i=qa("canvas");return i.style.display="block",i}function vd(...i){let t="THREE."+i.shift();jr?jr("log",t,...i):console.log(t,...i)}function c0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=c0(i);let t="THREE."+i.shift();if(jr)jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=c0(i);let t="THREE."+i.shift();if(jr)jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in zf||(zf[t]=!0,qt(...i))}function h0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Bg(i,t){return(i%t+t)%t}function ou(i,t,e){return(1-e)*i+e*t}function gh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _d(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zg(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=_d(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function kg(i,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return i;let e=_d(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Gg(){let i={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=Jr(s.r),s.g=Jr(s.g),s.b=Jr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ha]:{primaries:t,whitePoint:n,transfer:Wa,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Gf,fromXYZ:Vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function hu(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}function mu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Su(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){sr.fromArray(i,r);let o=s.x*Math.abs(sr.x)+s.y*Math.abs(sr.y)+s.z*Math.abs(sr.z),c=t.dot(sr),l=e.dot(sr),h=n.dot(sr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}function s1(i,t,e,n,s,r,a,o){let c;if(t.side===yn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Os,o),c===null)return null;Cl.copy(o),Cl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Cl);return l<e.near||l>e.far?null:{distance:l,point:Cl.clone(),object:i}}function Rl(i,t,e,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Ml),i.getVertexAttribute("position",c,bl),i.getVertexAttribute("position",l,Sl);let h=s1(i,t,e,n,Ml,bl,Sl,np);if(h){let f=new O;$a.getBarycoord(np,Ml,bl,Sl,f),s&&(i.getVertexAttribute("uv",o,Tl),i.getVertexAttribute("uv",c,wl),i.getVertexAttribute("uv",l,Al),h.uv=new ft().addScaledVector(Tl,f.x).addScaledVector(wl,f.y).addScaledVector(Al,f.z)),r&&(i.getVertexAttribute("uv1",o,Tl),i.getVertexAttribute("uv1",c,wl),i.getVertexAttribute("uv1",l,Al),h.uv1=new ft().addScaledVector(Tl,f.x).addScaledVector(wl,f.y).addScaledVector(Al,f.z)),a&&(i.getVertexAttribute("normal",o,jf),i.getVertexAttribute("normal",c,tp),i.getVertexAttribute("normal",l,ep),h.normal=new O().addScaledVector(jf,f.x).addScaledVector(tp,f.y).addScaledVector(ep,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new O,materialIndex:0};$a.getNormal(Ml,bl,Sl,u.normal),h.face=u,h.barycoord=f}return h}function Ul(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(rc.fromBufferAttribute(o,s),ac.fromBufferAttribute(o,r),e.distanceSqToSegment(rc,ac,Pu,dp)>n)return;Pu.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Pu);if(!(l<t.near||l>t.far))return{distance:l,point:dp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function gp(i,t,e,n,s,r,a){let o=Gu.distanceSqToPoint(i);if(o<e){let c=new O;Gu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function yd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function _p(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function l1(i,t){let e=1-i;return e*e*t}function c1(i,t){return 2*(1-i)*i*t}function h1(i,t){return i*i*t}function ka(i,t,e,n){return l1(i,t)+c1(i,e)+h1(i,n)}function u1(i,t){let e=1-i;return e*e*e*t}function d1(i,t){let e=1-i;return 3*e*e*i*t}function f1(i,t){return 3*(1-i)*i*i*t}function p1(i,t){return i*i*i*t}function Ga(i,t,e,n,s){return u1(i,t)+d1(i,e)+f1(i,n)+p1(i,s)}function m1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=f0(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=y1(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let h=o,f=c;for(let u=e;u<s;u+=e){let p=i[u],d=i[u+1];p<o&&(o=p),d<c&&(c=d),p>h&&(h=p),d>f&&(f=d)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return oo(r,a,e,o,c,l,0),a}function f0(i,t,e,n,s){let r;if(s===P1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yp(a/n|0,i[a],i[a+1],r);return r&&oa(r,r.next)&&(co(r),r=r.next),r}function hr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(oa(e,e.next)||Ze(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&w1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?x1(i,n,s,r):g1(i)){t.push(c.i,i.i,l.i),co(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=v1(hr(i),t),oo(i,t,e,n,s,r,2)):a===2&&_1(i,t,e,n,s,r):oo(hr(i),t,e,n,s,r,1);break}}}function g1(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),f=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&za(s,o,r,c,a,l,d.x,d.y)&&Ze(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function x1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=Math.min(o,c,l),d=Math.min(h,f,u),g=Math.max(o,c,l),x=Math.max(h,f,u),m=Hu(p,d,t,e,n),M=Hu(g,x,t,e,n),T=i.prevZ,b=i.nextZ;for(;T&&T.z>=m&&b&&b.z<=M;){if(T.x>=p&&T.x<=g&&T.y>=d&&T.y<=x&&T!==s&&T!==a&&za(o,h,c,f,l,u,T.x,T.y)&&Ze(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=p&&b.x<=g&&b.y>=d&&b.y<=x&&b!==s&&b!==a&&za(o,h,c,f,l,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=m;){if(T.x>=p&&T.x<=g&&T.y>=d&&T.y<=x&&T!==s&&T!==a&&za(o,h,c,f,l,u,T.x,T.y)&&Ze(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=M;){if(b.x>=p&&b.x<=g&&b.y>=d&&b.y<=x&&b!==s&&b!==a&&za(o,h,c,f,l,u,b.x,b.y)&&Ze(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function v1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!oa(n,s)&&m0(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),co(e),co(e.next),e=i=s),e=e.next}while(e!==i);return hr(e)}function _1(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&C1(a,o)){let c=g0(a,o);a=hr(a,a.next),c=hr(c,c.next),oo(a,t,e,n,s,r,0),oo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function y1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=f0(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(E1(l))}s.sort(M1);for(let r=0;r<s.length;r++)e=b1(s[r],e);return e}function M1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function b1(i,t){let e=S1(i,t);if(!e)return t;let n=g0(e,i);return hr(n,n.next),hr(e,e.next)}function S1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(oa(i,e))return e;do{if(oa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&p0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&T1(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function T1(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function w1(i,t,e,n){let s=i;do s.z===0&&(s.z=Hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,A1(s)}function A1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function E1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function p0(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&p0(i,t,e,n,s,r,a,o)}function C1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!R1(i,t)&&(lo(i,t)&&lo(t,i)&&I1(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||oa(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function oa(i,t){return i.x===t.x&&i.y===t.y}function m0(i,t,e,n){let s=Bl(Ze(i,t,e)),r=Bl(Ze(i,t,n)),a=Bl(Ze(e,n,i)),o=Bl(Ze(e,n,t));return!!(s!==r&&a!==o||s===0&&Ol(i,e,t)||r===0&&Ol(i,n,t)||a===0&&Ol(e,i,n)||o===0&&Ol(e,t,n))}function Ol(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bl(i){return i>0?1:i<0?-1:0}function R1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&m0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function I1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function g0(i,t){let e=Wu(i.i,i.x,i.y),n=Wu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yp(i,t,e,n){let s=Wu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function P1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Mp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function D1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Sp(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Sp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Rn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function Sp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function U1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function Yr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function v0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function O1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function B1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=v0(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=O1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function Tp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function wp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Td(i,t,e,n){let s=Y1(n);switch(e){case dd:return i*t;case Fc:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case zs:return i*t*2/s.components*s.byteLength;case Bc:return i*t*2/s.components*s.byteLength;case fd:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case zc:return i*t*4/s.components*s.byteLength;case To:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Hc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Wc:case qc:case Yc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xc:case Co:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hh:case uh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ro:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(i){switch(i){case zn:case ld:return{byteLength:1,components:1};case pa:case cd:case Si:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case bi:case Dc:case Cn:return{byteLength:4,components:1};case hd:case ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ip,Ju,Pp,_o,Lp,da,Os,yn,Un,fr,fa,gs,Ku,Qu,Rc,pr,Dp,Up,Np,Fp,Op,Ic,Bp,zp,ju,yo,kp,Gp,Vp,Hp,Wp,qp,Xp,Yp,$p,ql,Xl,Yl,Kr,$l,Zl,Jl,Kl,Pc,Zp,Jp,Hi,td,ed,nd,Mo,id,sd,rd,Fu,Kp,ad,xs,Bs,bo,So,hs,Ni,Ql,Je,Lc,od,un,Qp,Mi,zn,ld,cd,pa,Dc,bi,Cn,Si,Uc,Nc,mr,hd,ud,dd,fd,kn,Fi,Wi,Fc,Oc,zs,Bc,zc,To,wo,Ao,Eo,kc,Gc,Vc,Hc,Wc,qc,Xc,Yc,$c,Co,Zc,Jc,Kc,Qc,jc,th,eh,nh,ih,sh,rh,ah,oh,lh,ch,hh,uh,dh,fh,ph,Ro,mh,Va,jl,Hl,Ou,Bu,zu,ku,jp,Io,t0,vs,ln,Ha,Wa,Ue,Wl,e0,n0,i0,s0,pd,r0,a0,md,gd,o0,Po,xd,ei,Qr,Fg,zf,jr,u0,Oi,An,au,tc,wd,ft,On,Ad,O,lu,kf,Ed,ne,cu,Gf,Vf,we,Fr,ec,Vg,ta,Hg,uu,Ln,Cd,Ae,nc,Yn,Xa,ic,Cc,jt,Or,pi,Wg,qg,Ts,hl,qn,Hf,Wf,Bi,Ya,Xg,qf,Br,is,ul,Ia,Yg,$g,Xf,Yf,$f,Zf,Zg,zr,du,fu,pu,dn,Yt,Jg,ea,d0,mi,nr,Zt,En,us,gi,ss,gu,rs,kr,Gr,Jf,xu,vu,_u,yu,Mu,bu,$a,_i,as,xi,dl,Vr,Hr,Wr,ws,As,ir,Pa,fl,pl,sr,Kg,on,ml,Qg,de,na,Za,Cs,Rs,ae,jg,La,Tu,Bn,t1,ti,wu,qr,Xn,Da,Di,gl,xl,Me,Au,e1,n1,vi,i1,yi,os,Eu,vl,_l,or,zi,Kf,rr,yl,Qf,Ml,bl,Sl,jf,tp,ep,Tl,wl,Al,Cu,El,np,Cl,oe,Ua,ip,sp,rp,Na,Il,Ru,ap,Iu,Ja,ia,ki,op,r1,Ka,Is,Xr,lp,Pl,cp,a1,Fa,Oa,lr,ar,o1,Ll,Ps,hp,sc,sa,rc,ac,up,Ba,Dl,Pu,dp,oc,fp,pp,Qa,ra,mp,Gu,Nl,Fl,ja,to,Gi,ds,eo,no,Vi,Ls,cr,$n,aa,lc,xp,vp,Lu,Du,Uu,cc,io,hc,so,uc,ro,dc,ao,Vu,fc,fs,ps,qu,ls,Ds,L1,ms,la,ho,x0,N1,F1,Dn,pc,cn,ca,uo,mc,gc,Us,xc,vc,_c,yc,Zn,Ns,Mc,bc,Sc,fo,Fs,Tc,wc,_0,Ac,ha,po,Nu,Ap,Ep,mo,kl,Gl,Ui,go,Es,Cp,Rp,vn,Xu,ur,xo,Yu,dr,vo,$r,Zr,ua,Ec,bd,z1,Sd,k1,G1,V1,H1,W1,q1,X1,Vl,$u,Xe,V2,Rd,Zu,Id=nn(()=>{Ip=0,Ju=1,Pp=2,_o=1,Lp=2,da=3,Os=0,yn=1,Un=2,fr=0,fa=1,gs=2,Ku=3,Qu=4,Rc=5,pr=100,Dp=101,Up=102,Np=103,Fp=104,Op=200,Ic=201,Bp=202,zp=203,ju=204,yo=205,kp=206,Gp=207,Vp=208,Hp=209,Wp=210,qp=211,Xp=212,Yp=213,$p=214,ql=0,Xl=1,Yl=2,Kr=3,$l=4,Zl=5,Jl=6,Kl=7,Pc=0,Zp=1,Jp=2,Hi=0,td=1,ed=2,nd=3,Mo=4,id=5,sd=6,rd=7,Fu="attached",Kp="detached",ad=300,xs=301,Bs=302,bo=303,So=304,hs=1e3,Ni=1001,Ql=1002,Je=1003,Lc=1004,od=1005,un=1006,Qp=1007,Mi=1008,zn=1009,ld=1010,cd=1011,pa=1012,Dc=1013,bi=1014,Cn=1015,Si=1016,Uc=1017,Nc=1018,mr=1020,hd=35902,ud=35899,dd=1021,fd=1022,kn=1023,Fi=1026,Wi=1027,Fc=1028,Oc=1029,zs=1030,Bc=1031,zc=1033,To=33776,wo=33777,Ao=33778,Eo=33779,kc=35840,Gc=35841,Vc=35842,Hc=35843,Wc=36196,qc=37492,Xc=37496,Yc=37488,$c=37489,Co=37490,Zc=37491,Jc=37808,Kc=37809,Qc=37810,jc=37811,th=37812,eh=37813,nh=37814,ih=37815,sh=37816,rh=37817,ah=37818,oh=37819,lh=37820,ch=37821,hh=36492,uh=36494,dh=36495,fh=36283,ph=36284,Ro=36285,mh=36286,Va=2300,jl=2301,Hl=2302,Ou=2303,Bu=2400,zu=2401,ku=2402,jp=3200,Io=0,t0=1,vs="",ln="srgb",Ha="srgb-linear",Wa="linear",Ue="srgb",Wl=7680,e0=519,n0=512,i0=513,s0=514,pd=515,r0=516,a0=517,md=518,gd=519,o0=35044,Po=35048,xd="300 es",ei=2e3,Qr=2001;Fg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Fg.Float16Array=Float16Array);zf={},jr=null;u0={[ql]:ql,[Yl]:Jl,[$l]:$l,[Kr]:Zl,[Xl]:Xl,[Jl]:Yl,[Kl]:Kl,[Zl]:Kr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=Math.PI/180,tc=180/Math.PI;wd=class wd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;ft=wd,On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],g=r[a+3];if(f!==g||c!==u||l!==p||h!==d){let x=c*u+l*p+h*d+f*g;x<0&&(u=-u,p=-p,d=-d,g=-g,x=-x);let m=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,c=c*m+u*o,l=l*m+p*o,h=h*m+d*o,f=f*m+g*o}else{c=c*m+u*o,l=l*m+p*o,h=h*m+d*o,f=f*m+g*o;let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*f+c*p-l*u,t[e+1]=c*d+h*u+l*f-o*p,t[e+2]=l*d+h*p+o*u-c*f,t[e+3]=h*d-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f+u*p*d;break;case"YZX":this._x=u*h*f+l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f-u*p*d;break;case"XZY":this._x=u*h*f-l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f+u*p*d;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ad=class Ad{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lu.copy(this).projectOnVector(t),this.sub(lu)}reflect(t){return this.sub(lu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ad.prototype.isVector3=!0;O=Ad,lu=new O,kf=new On,Ed=class Ed{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],g=s[0],x=s[3],m=s[6],M=s[1],T=s[4],b=s[7],S=s[2],y=s[5],v=s[8];return r[0]=a*g+o*M+c*S,r[3]=a*x+o*T+c*y,r[6]=a*m+o*b+c*v,r[1]=l*g+h*M+f*S,r[4]=l*x+h*T+f*y,r[7]=l*m+h*b+f*v,r[2]=u*g+p*M+d*S,r[5]=u*x+p*T+d*y,r[8]=u*m+p*b+d*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,d=e*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=f*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cu.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cu.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;ne=Ed,cu=new ne,Gf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=Gg();ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=qa("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=qa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cs(e[n]/255)*255):e[n]=cs(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vg=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hu(s[a].image)):r.push(hu(s[a]))}else r=hu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Hg=0,uu=new O,Ln=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=un,a=Mi,o=kn,c=zn,l=i.DEFAULT_ANISOTROPY,h=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=gr(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ad)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=ad;Ln.DEFAULT_ANISOTROPY=1;Cd=class Cd{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],d=c[9],g=c[2],x=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(d-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(d+x)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(l+1)/2,b=(p+1)/2,S=(m+1)/2,y=(h+u)/4,v=(f+g)/4,_=(d+x)/4;return T>b&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=v/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=y/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=_/r),this.set(n,s,r,e),this}let M=Math.sqrt((x-d)*(x-d)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(x-d)/M,this.y=(f-g)/M,this.z=(u-h)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cd.prototype.isVector4=!0;Ae=Cd,nc=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xa=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ic=class extends Ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Cc=class Cc{constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,d,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,d,g,x)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,d,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=u,m[3]=p,m[7]=d,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),a=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,d=o*h,g=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+d*l,e[5]=u-g*l,e[9]=-o*c,e[2]=g-u*l,e[6]=d+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,d=l*h,g=l*f;e[0]=u+g*o,e[4]=d*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=g+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,d=l*h,g=l*f;e[0]=u-g*o,e[4]=-a*f,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,d=o*h,g=o*f;e[0]=c*h,e[4]=d*l-p,e[8]=u*l+g,e[1]=c*f,e[5]=g*l+u,e[9]=p*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,d=o*c,g=o*l;e[0]=c*h,e[4]=g-u*f,e[8]=d*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+d,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*c,p=a*l,d=o*c,g=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+g,e[5]=a*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wg,t,qg)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ts.crossVectors(n,qn),Ts.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ts.crossVectors(n,qn)),Ts.normalize(),hl.crossVectors(qn,Ts),s[0]=Ts.x,s[4]=hl.x,s[8]=qn.x,s[1]=Ts.y,s[5]=hl.y,s[9]=qn.y,s[2]=Ts.z,s[6]=hl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],g=n[6],x=n[10],m=n[14],M=n[3],T=n[7],b=n[11],S=n[15],y=s[0],v=s[4],_=s[8],R=s[12],A=s[1],U=s[5],B=s[9],L=s[13],G=s[2],I=s[6],D=s[10],N=s[14],z=s[3],k=s[7],X=s[11],tt=s[15];return r[0]=a*y+o*A+c*G+l*z,r[4]=a*v+o*U+c*I+l*k,r[8]=a*_+o*B+c*D+l*X,r[12]=a*R+o*L+c*N+l*tt,r[1]=h*y+f*A+u*G+p*z,r[5]=h*v+f*U+u*I+p*k,r[9]=h*_+f*B+u*D+p*X,r[13]=h*R+f*L+u*N+p*tt,r[2]=d*y+g*A+x*G+m*z,r[6]=d*v+g*U+x*I+m*k,r[10]=d*_+g*B+x*D+m*X,r[14]=d*R+g*L+x*N+m*tt,r[3]=M*y+T*A+b*G+S*z,r[7]=M*v+T*U+b*I+S*k,r[11]=M*_+T*B+b*D+S*X,r[15]=M*R+T*L+b*N+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],g=t[7],x=t[11],m=t[15],M=c*p-l*u,T=o*p-l*f,b=o*u-c*f,S=a*p-l*h,y=a*u-c*h,v=a*f-o*h;return e*(g*M-x*T+m*b)-n*(d*M-x*S+m*y)+s*(d*T-g*S+m*v)-r*(d*b-g*y+x*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],g=t[13],x=t[14],m=t[15],M=e*o-n*a,T=e*c-s*a,b=e*l-r*a,S=n*c-s*o,y=n*l-r*o,v=s*l-r*c,_=h*g-f*d,R=h*x-u*d,A=h*m-p*d,U=f*x-u*g,B=f*m-p*g,L=u*m-p*x,G=M*L-T*B+b*U+S*A-y*R+v*_;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/G;return t[0]=(o*L-c*B+l*U)*I,t[1]=(s*B-n*L-r*U)*I,t[2]=(g*v-x*y+m*S)*I,t[3]=(u*y-f*v-p*S)*I,t[4]=(c*A-a*L-l*R)*I,t[5]=(e*L-s*A+r*R)*I,t[6]=(x*b-d*v-m*T)*I,t[7]=(h*v-u*b+p*T)*I,t[8]=(a*B-o*A+l*_)*I,t[9]=(n*A-e*B-r*_)*I,t[10]=(d*y-g*b+m*M)*I,t[11]=(f*b-h*y-p*M)*I,t[12]=(o*R-a*U-c*_)*I,t[13]=(e*U-n*R+s*_)*I,t[14]=(g*T-d*S-x*M)*I,t[15]=(h*S-f*T+u*M)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,d=r*f,g=a*h,x=a*f,m=o*f,M=c*l,T=c*h,b=c*f,S=n.x,y=n.y,v=n.z;return s[0]=(1-(g+m))*S,s[1]=(p+b)*S,s[2]=(d-T)*S,s[3]=0,s[4]=(p-b)*y,s[5]=(1-(u+m))*y,s[6]=(x+M)*y,s[7]=0,s[8]=(d+T)*v,s[9]=(x-M)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Or.set(s[0],s[1],s[2]).length(),o=Or.set(s[4],s[5],s[6]).length(),c=Or.set(s[8],s[9],s[10]).length();r<0&&(a=-a),pi.copy(this);let l=1/a,h=1/o,f=1/c;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),d,g;if(c)d=r/(a-r),g=a*r/(a-r);else if(o===ei)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Qr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),d,g;if(c)d=1/(a-r),g=a/(a-r);else if(o===ei)d=-2/(a-r),g=-(a+r)/(a-r);else if(o===Qr)d=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Cc.prototype.isMatrix4=!0;jt=Cc,Or=new O,pi=new jt,Wg=new O(0,0,0),qg=new O(1,1,1),Ts=new O,hl=new O,qn=new O,Hf=new jt,Wf=new On,Bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xg=0,qf=new O,Br=new On,is=new jt,ul=new O,Ia=new O,Yg=new O,$g=new On,Xf=new O(1,0,0),Yf=new O(0,1,0),$f=new O(0,0,1),Zf={type:"added"},Zg={type:"removed"},zr={type:"childadded",child:null},du={type:"childremoved",child:null},fu=!0,pu=!0,dn=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Bi,n=new On,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new ne}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=fu,this.matrixWorldAutoUpdate=pu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(Xf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis($f,t)}translateOnAxis(t,e){return qf.copy(t).applyQuaternion(this.quaternion),this.position.add(qf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis($f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ul.copy(t):ul.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(Ia,ul,this.up):is.lookAt(ul,Ia,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(is),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),zr.child=t,this.dispatchEvent(zr),zr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),du.child=t,this.dispatchEvent(du),du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zf),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,Yg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,$g,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pu=t}};dn.DEFAULT_UP=new O(0,1,0);Yt=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(l,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;l.inputState.pinching&&u>p+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},nr={h:0,s:0,l:0};Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Bg(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mu(a,r,t+1/3),this.g=mu(a,r,t),this.b=mu(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=d0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=Jr(t.r),this.g=Jr(t.g),this.b=Jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return we.workingToColorSpace(En.copy(this),t),Math.round(xe(En.r*255,0,255))*65536+Math.round(xe(En.g*255,0,255))*256+Math.round(xe(En.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=ln){we.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(nr),mi.s===0&&(mi.h=nr.h),nr.s===0&&(nr.h=mi.h);let n=ou(mi.h,nr.h,e),s=ou(mi.s,nr.s,e),r=ou(mi.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Zt;Zt.NAMES=d0;us=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new O,ss=new O,gu=new O,rs=new O,kr=new O,Gr=new O,Jf=new O,xu=new O,vu=new O,_u=new O,yu=new Ae,Mu=new Ae,bu=new Ae,$a=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),ss.subVectors(n,e),gu.subVectors(t,e);let a=gi.dot(gi),o=gi.dot(ss),c=gi.dot(gu),l=ss.dot(ss),h=ss.dot(gu),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,d=(a*h-o*c)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rs.x),c.addScaledVector(a,rs.y),c.addScaledVector(o,rs.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return yu.setScalar(0),Mu.setScalar(0),bu.setScalar(0),yu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,n),bu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(yu,r.x),a.addScaledVector(Mu,r.y),a.addScaledVector(bu,r.z),a}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),ss.subVectors(t,e),gi.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),gi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,n),Gr.subVectors(r,n),xu.subVectors(t,n);let c=kr.dot(xu),l=Gr.dot(xu);if(c<=0&&l<=0)return e.copy(n);vu.subVectors(t,s);let h=kr.dot(vu),f=Gr.dot(vu);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(kr,a);_u.subVectors(t,r);let p=kr.dot(_u),d=Gr.dot(_u);if(d>=0&&p<=d)return e.copy(r);let g=p*l-c*d;if(g<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Gr,o);let x=h*d-p*f;if(x<=0&&f-h>=0&&p-d>=0)return Jf.subVectors(r,s),o=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(Jf,o);let m=1/(x+g+u);return a=g*m,o=u*m,e.copy(n).addScaledVector(kr,a).addScaledVector(Gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_i=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xi):xi.fromBufferAttribute(r,a),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dl.copy(n.boundingBox)),dl.applyMatrix4(t.matrixWorld),this.union(dl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),fl.subVectors(this.max,Pa),Vr.subVectors(t.a,Pa),Hr.subVectors(t.b,Pa),Wr.subVectors(t.c,Pa),!Su(Kg,Vr,Hr,Wr,fl)))return!1;ws.subVectors(Hr,Vr),As.subVectors(Wr,Hr),ir.subVectors(Vr,Wr);let e=[0,-ws.z,ws.y,0,-As.z,As.y,0,-ir.z,ir.y,ws.z,0,-ws.x,As.z,0,-As.x,ir.z,0,-ir.x,-ws.y,ws.x,0,-As.y,As.x,0,-ir.y,ir.x,0];return Su(e,Vr,Hr,Wr,fl)?(pl.crossVectors(ws,As),e=[pl.x,pl.y,pl.z],Su(e,Vr,Hr,Wr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new O,new O,new O,new O,new O,new O,new O,new O],xi=new O,dl=new _i,Vr=new O,Hr=new O,Wr=new O,ws=new O,As=new O,ir=new O,Pa=new O,fl=new O,pl=new O,sr=new O,Kg=[1,0,0,0,1,0,0,0,1];on=new O,ml=new ft,Qg=0,de=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=o0,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?_d(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ml.fromBufferAttribute(this,e),ml.applyMatrix3(t),this.setXY(e,ml.x,ml.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):zg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kg(t,this.array)}},na=class extends de{constructor(t,e,n){super(new Int8Array(t),e,n)}},Za=class extends de{constructor(t,e,n){super(new Uint8Array(t),e,n)}},Cs=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Rs=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ae=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},jg=new _i,La=new O,Tu=new O,Bn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(Tu)),this.expandByPoint(La.copy(t.center).sub(Tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},t1=0,ti=new jt,wu=new dn,qr=new O,Xn=new _i,Da=new _i,Di=new O,gl=new O,xl=new O,Me=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ng(t)?Rs:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(gl.addVectors(this.boundingBox.min,Xn.min),xl.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(gl),this.boundingBox.expandByPoint(xl)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(gl.addVectors(Xn.min,Da.min),xl.addVectors(Xn.max,Da.max),Xn.expandByPoint(gl),Xn.expandByPoint(xl)):(Xn.expandByPoint(Da.min),Xn.expandByPoint(Da.max))}Xn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Di.fromBufferAttribute(o,l),c&&(qr.fromBufferAttribute(t,l),Di.add(qr)),s=Math.max(s,n.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new de(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new O,c[R]=new O;let h=new O,f=new O,u=new O,p=new ft,d=new ft,g=new ft,x=new O,m=new O;function M(R,A,U){l[R]=l[A]=l[U]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,A),g.fromBufferAttribute(r,U),f.sub(h),u.sub(h),d.sub(p),g.sub(p);let B=1/(d.x*g.y-g.x*d.y);isFinite(B)&&(x.copy(f).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(B),m.copy(u).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(B),o[R].add(x),o[A].add(x),o[U].add(x),c[R].add(m),c[A].add(m),c[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let R=0,A=T.length;R<A;++R){let U=T[R],B=U.start,L=U.count;for(let G=B,I=Math.min(t.count,B+L);G<I;G+=3)M(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new O,S=new O,y=new O,v=new O;function _(R){y.fromBufferAttribute(s,R),v.copy(y);let A=o[R];b.copy(A),b.sub(y.multiplyScalar(y.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),S.crossVectors(v,A);let B=S.dot(c[R])<0?-1:1;a.setXYZW(R,b.x,b.y,b.z,B)}for(let R=0,A=n.count;R<A;++R)l[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,f=new O;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,d=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?p=c[g]*o.data.stride+o.offset:p=c[g]*h;for(let m=0;m<h;m++)u[d++]=l[p++]}return new de(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new O,e1=new O,n1=new ne,vi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Au.subVectors(n,e).cross(e1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||n1.getNormalMatrix(t),s=this.coplanarPoint(Au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i1=0,yi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=fa,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ju,this.blendDst=yo,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},os=new O,Eu=new O,vl=new O,_l=new O,or=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Eu.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),_l.copy(this.origin).sub(Eu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vl),o=_l.dot(this.direction),c=-_l.dot(vl),l=_l.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*c-o,u=a*o-c,d=r*h,f>=0)if(u>=-d)if(u<=d){let g=1/h;f*=g,u*=g,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=d?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Eu).addScaledVector(vl,u),p}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,d=e.x-a.x,g=e.y-a.y,x=e.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,b=Math.abs(c),S=Math.abs(l),y=Math.abs(h),v,_,R,A,U,B,L,G,I,D,N,z;if(b>=S&&b>=y?(R=c,B=f,I=d,z=m,c>=0?(v=l,_=h,A=u,U=p,L=g,G=x,D=M,N=T):(v=h,_=l,A=p,U=u,L=x,G=g,D=T,N=M)):S>=y?(R=l,B=u,I=g,z=M,l>=0?(v=h,_=c,A=p,U=f,L=x,G=d,D=T,N=m):(v=c,_=h,A=f,U=p,L=d,G=x,D=m,N=T)):(R=h,B=p,I=x,z=T,h>=0?(v=c,_=l,A=f,U=u,L=d,G=g,D=m,N=M):(v=l,_=c,A=u,U=f,L=g,G=d,D=M,N=m)),R===0)return null;let k=v/R,X=_/R,tt=1/R,st=A-k*B,It=U-X*B,$=L-k*I,at=G-X*I,wt=D-k*z,mt=N-X*z,ht=wt*at-mt*$,St=st*mt-It*wt,Pe=$*It-at*st;if(s){if(ht<0||St<0||Pe<0)return null}else if((ht<0||St<0||Pe<0)&&(ht>0||St>0||Pe>0))return null;let Gt=ht+St+Pe;if(Gt===0)return null;let Jt=tt*(ht*B+St*I+Pe*z);return(Gt>0?Jt<0:Jt>0)?null:this.at(Jt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kf=new jt,rr=new or,yl=new Bn,Qf=new O,Ml=new O,bl=new O,Sl=new O,jf=new O,tp=new O,ep=new O,Tl=new ft,wl=new ft,Al=new ft,Cu=new Ae,El=new Ae,np=new O,Cl=new O,oe=class extends dn{constructor(t=new Me,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){El.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(Cu.fromBufferAttribute(a[l],e),o?El.addScaledVector(Cu,f):El.addScaledVector(Cu.sub(n),f))}n.add(El)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),rr.copy(t.ray).recast(t.near),!(yl.containsPoint(rr.origin)===!1&&(rr.intersectSphere(yl,Qf)===null||rr.origin.distanceToSquared(Qf)>(t.far-t.near)**2))&&(Kf.copy(r).invert(),rr.copy(t.ray).applyMatrix4(Kf),!(n.boundingBox!==null&&rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,g=u.length;d<g;d++){let x=u[d],m=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let y=o.getX(b),v=o.getX(b+1),_=o.getX(b+2);s=Rl(this,m,t,n,l,h,f,y,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let M=o.getX(x),T=o.getX(x+1),b=o.getX(x+2);s=Rl(this,a,t,n,l,h,f,M,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,g=u.length;d<g;d++){let x=u[d],m=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(c.count,Math.min(x.start+x.count,p.start+p.count));for(let b=M,S=T;b<S;b+=3){let y=b,v=b+1,_=b+2;s=Rl(this,m,t,n,l,h,f,y,v,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let x=d,m=g;x<m;x+=3){let M=x,T=x+1,b=x+2;s=Rl(this,a,t,n,l,h,f,M,T,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};Ua=new Ae,ip=new Ae,sp=new Ae,rp=new Ae,Na=new Ae,Il=new O,Ru=new Bn,ap=new jt,Iu=new or,Ja=class extends oe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fu,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ru.copy(this.boundingSphere),Ru.applyMatrix4(s),t.ray.intersectsSphere(Ru)!==!1&&(ap.copy(s).invert(),Iu.copy(t.ray).applyMatrix4(ap),!(this.boundingBox!==null&&Iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Iu)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Na.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Na),n.x=Na.x,n.y=Na.y,n.z=Na.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kp?this.bindMatrixInverse.copy(this.bindMatrix).invert():qt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,t),sp.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ua.copy(e),e.set(0,0,0,0)):(Ua.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ua.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sp.getComponent(r);if(a!==0){let o=ip.getComponent(r);rp.copy(Ua).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),e.addScaledVector(rp,a)}}return e.isVector4&&(e.w=Ua.w),e.applyMatrix4(this.bindMatrixInverse)}},ia=class extends dn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ki=class extends Ln{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Je,h=Je,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new jt,r1=new jt,Ka=class i{constructor(t=[],e=[]){this.uuid=gr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){qt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new jt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:r1;op.multiplyMatrices(o,e[r]),op.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ki(e,t,t,kn,Cn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(qt("Skeleton: No bone found with UUID:",r),a=new ia),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Is=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xr=new jt,lp=new jt,Pl=[],cp=new _i,a1=new jt,Fa=new oe,Oa=new Bn,lr=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,a1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),cp.copy(t.boundingBox).applyMatrix4(Xr),this.boundingBox.union(cp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xr),Oa.copy(t.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),lp.multiplyMatrices(n,Xr),Fa.matrixWorld=lp,Fa.raycast(t,Pl);for(let a=0,o=Pl.length;a<o;a++){let c=Pl[a];c.instanceId=r,c.object=this,e.push(c)}Pl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ki(new Float32Array(s*this.count),s,this.count,Fc,Cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ar=new Bn,o1=new ft(.5,.5),Ll=new O,Ps=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],d=r[8],g=r[9],x=r[10],m=r[11],M=r[12],T=r[13],b=r[14],S=r[15];if(s[0].setComponents(l-a,p-h,m-d,S-M).normalize(),s[1].setComponents(l+a,p+h,m+d,S+M).normalize(),s[2].setComponents(l+o,p+f,m+g,S+T).normalize(),s[3].setComponents(l-o,p-f,m-g,S-T).normalize(),n)s[4].setComponents(c,u,x,b).normalize(),s[5].setComponents(l-c,p-u,m-x,S-b).normalize();else if(s[4].setComponents(l-c,p-u,m-x,S-b).normalize(),e===ei)s[5].setComponents(l+c,p+u,m+x,S+b).normalize();else if(e===Qr)s[5].setComponents(c,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=o1.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ll.x=s.normal.x>0?t.max.x:t.min.x,Ll.y=s.normal.y>0?t.max.y:t.min.y,Ll.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hp=new jt,sc=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];hp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(hp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},sa=class extends yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rc=new O,ac=new O,up=new jt,Ba=new or,Dl=new Bn,Pu=new O,dp=new O,oc=class extends dn{constructor(t=new Me,e=new sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rc.fromBufferAttribute(e,s-1),ac.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rc.distanceTo(ac);t.setAttribute("lineDistance",new ae(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,t.ray.intersectsSphere(Dl)===!1)return;up.copy(s).invert(),Ba.copy(t.ray).applyMatrix4(up);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=p,x=d-1;g<x;g+=l){let m=h.getX(g),M=h.getX(g+1),T=Ul(this,t,Ba,c,m,M,g);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(d-1),x=h.getX(p),m=Ul(this,t,Ba,c,g,x,d-1);m&&e.push(m)}}else{let p=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=p,x=d-1;g<x;g+=l){let m=Ul(this,t,Ba,c,g,g+1,g);m&&e.push(m)}if(this.isLineLoop){let g=Ul(this,t,Ba,c,d-1,p,d-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};fp=new O,pp=new O,Qa=class extends oc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)fp.fromBufferAttribute(e,s),pp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fp.distanceTo(pp);t.setAttribute("lineDistance",new ae(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ra=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mp=new jt,Gu=new or,Nl=new Bn,Fl=new O,ja=class extends dn{constructor(t=new Me,e=new ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;mp.copy(s).invert(),Gu.copy(t.ray).applyMatrix4(mp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let d=u,g=p;d<g;d++){let x=l.getX(d);Fl.fromBufferAttribute(f,x),gp(Fl,x,c,s,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let d=u,g=p;d<g;d++)Fl.fromBufferAttribute(f,d),gp(Fl,d,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};to=class extends Ln{constructor(t=[],e=xs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gi=class extends Ln{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Ln{constructor(t,e,n=bi,s,r,a,o=Je,c=Je,l,h=Fi,f=1){if(h!==Fi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends ds{constructor(t,e=bi,n=xs,s,r,a=Je,o=Je,c,l=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function d(g,x,m,M,T,b,S,y,v,_,R){let A=b/v,U=S/_,B=b/2,L=S/2,G=y/2,I=v+1,D=_+1,N=0,z=0,k=new O;for(let X=0;X<D;X++){let tt=X*U-L;for(let st=0;st<I;st++){let It=st*A-B;k[g]=It*M,k[x]=tt*T,k[m]=G,l.push(k.x,k.y,k.z),k[g]=0,k[x]=0,k[m]=y>0?1:-1,h.push(k.x,k.y,k.z),f.push(st/v),f.push(1-X/_),N+=1}}for(let X=0;X<_;X++)for(let tt=0;tt<v;tt++){let st=u+tt+I*X,It=u+tt+I*(X+1),$=u+(tt+1)+I*(X+1),at=u+(tt+1)+I*X;c.push(st,It,at),c.push(It,$,at),z+=6}o.addGroup(p,z,R),p+=z,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ls=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new ft;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cr=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,g=[],x=n/2,m=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(p,2));function M(){let b=new O,S=new O,y=0,v=(e-t)/n;for(let _=0;_<=r;_++){let R=[],A=_/r,U=A*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,G=L*c+o,I=Math.sin(G),D=Math.cos(G);S.x=U*I,S.y=-A*n+x,S.z=U*D,f.push(S.x,S.y,S.z),b.set(I,v,D).normalize(),u.push(b.x,b.y,b.z),p.push(L,1-A),R.push(d++)}g.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let A=g[R][_],U=g[R+1][_],B=g[R+1][_+1],L=g[R][_+1];(t>0||R!==0)&&(h.push(A,U,L),y+=3),(e>0||R!==r-1)&&(h.push(U,B,L),y+=3)}l.addGroup(m,y,0),m+=y}function T(b){let S=d,y=new ft,v=new O,_=0,R=b===!0?t:e,A=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,x*A,0),u.push(0,A,0),p.push(.5,.5),d++;let U=d;for(let B=0;B<=s;B++){let G=B/s*c+o,I=Math.cos(G),D=Math.sin(G);v.x=R*D,v.y=x*A,v.z=R*I,f.push(v.x,v.y,v.z),u.push(0,A,0),y.x=I*.5+.5,y.y=D*.5*A+.5,p.push(y.x,y.y),d++}for(let B=0;B<s;B++){let L=S+B,G=U+B;b===!0?h.push(G,G+1,L):h.push(G+1,G,L),_+=3}l.addGroup(m,_,b===!0?1:2),m+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new jt;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(xe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(xe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},aa=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lc=class extends aa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};xp=new O,vp=new O,Lu=new yd,Du=new yd,Uu=new yd,cc=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(vp.subVectors(s[0],s[1]).add(s[0]),l=vp);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xp),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p);g<1e-4&&(g=1),d<1e-4&&(d=g),x<1e-4&&(x=g),Lu.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,d,g,x),Du.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,d,g,x),Uu.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,d,g,x)}else this.curveType==="catmullrom"&&(Lu.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Du.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Uu.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Lu.calc(c),Du.calc(c),Uu.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};io=class extends $n{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(t,s.x,r.x,a.x,o.x),Ga(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hc=class extends $n{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ga(t,s.x,r.x,a.x,o.x),Ga(t,s.y,r.y,a.y,o.y),Ga(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},so=class extends $n{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends $n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends $n{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(t,s.x,r.x,a.x),ka(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends $n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(t,s.x,r.x,a.x),ka(t,s.y,r.y,a.y),ka(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(_p(o,c.x,l.x,h.x,f.x),_p(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:io,CubicBezierCurve3:hc,EllipseCurve:aa,LineCurve:so,LineCurve3:uc,QuadraticBezierCurve:ro,QuadraticBezierCurve3:dc,SplineCurve:ao}),fc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fs=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new so(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ro(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new io(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ao(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new aa(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ps=class extends fs{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fs().fromJSON(s))}return this}};qu=class{static triangulate(t,e,n=2){return m1(t,e,n)}},ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mp(t),bp(n,t);let a=t.length;e.forEach(Mp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,bp(n,e[c]);let o=qu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};Ds=class i extends Me{constructor(t=new ps([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:L1,T,b=!1,S,y,v,_;if(m){T=m.getSpacedPoints(h),b=!0,u=!1;let J=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,J),y=new O,v=new O,_=new O}u||(x=0,p=0,d=0,g=0);let R=o.extractPoints(l),A=R.shape,U=R.holes;!ls.isClockWise(A)&&(A=A.reverse());for(let J=0,pt=U.length;J<pt;J++){let ut=U[J];ls.isClockWise(ut)&&(U[J]=ut.reverse())}function L(J){let ut=10000000000000001e-36,Dt=J[0];for(let _t=1;_t<=J.length;_t++){let Kt=_t%J.length,Vt=J[Kt],ve=Vt.x-Dt.x,Se=Vt.y-Dt.y,Le=ve*ve+Se*Se,H=Math.max(Math.abs(Vt.x),Math.abs(Vt.y),Math.abs(Dt.x),Math.abs(Dt.y)),rn=ut*H*H;if(Le<=rn){J.splice(Kt,1),_t--;continue}Dt=Vt}}L(A),U.forEach(L);let G=U.length,I=A;for(let J=0;J<G;J++){let pt=U[J];A=A.concat(pt)}function D(J,pt,ut){return pt||Qt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(pt,ut)}let N=A.length;function z(J,pt,ut){let Dt,_t,Kt,Vt=J.x-pt.x,ve=J.y-pt.y,Se=ut.x-J.x,Le=ut.y-J.y,H=Vt*Vt+ve*ve,rn=Vt*Le-ve*Se;if(Math.abs(rn)>Number.EPSILON){let _e=Math.sqrt(H),ze=Math.sqrt(Se*Se+Le*Le),gt=pt.x-ve/_e,tn=pt.y+Vt/_e,$t=ut.x-Le/ze,ie=ut.y+Se/ze,P=(($t-gt)*Le-(ie-tn)*Se)/(Vt*Le-ve*Se);Dt=gt+Vt*P-J.x,_t=tn+ve*P-J.y;let w=Dt*Dt+_t*_t;if(w<=2)return new ft(Dt,_t);Kt=Math.sqrt(w/2)}else{let _e=!1;Vt>Number.EPSILON?Se>Number.EPSILON&&(_e=!0):Vt<-Number.EPSILON?Se<-Number.EPSILON&&(_e=!0):Math.sign(ve)===Math.sign(Le)&&(_e=!0),_e?(Dt=-ve,_t=Vt,Kt=Math.sqrt(H)):(Dt=Vt,_t=ve,Kt=Math.sqrt(H/2))}return new ft(Dt/Kt,_t/Kt)}let k=[];for(let J=0,pt=I.length,ut=pt-1,Dt=J+1;J<pt;J++,ut++,Dt++)ut===pt&&(ut=0),Dt===pt&&(Dt=0),k[J]=z(I[J],I[ut],I[Dt]);let X=[],tt,st=k.concat();for(let J=0,pt=G;J<pt;J++){let ut=U[J];tt=[];for(let Dt=0,_t=ut.length,Kt=_t-1,Vt=Dt+1;Dt<_t;Dt++,Kt++,Vt++)Kt===_t&&(Kt=0),Vt===_t&&(Vt=0),tt[Dt]=z(ut[Dt],ut[Kt],ut[Vt]);X.push(tt),st=st.concat(tt)}let It;if(x===0)It=ls.triangulateShape(I,U);else{let J=[],pt=[];for(let ut=0;ut<x;ut++){let Dt=ut/x,_t=p*Math.cos(Dt*Math.PI/2),Kt=d*Math.sin(Dt*Math.PI/2)+g;for(let Vt=0,ve=I.length;Vt<ve;Vt++){let Se=D(I[Vt],k[Vt],Kt);St(Se.x,Se.y,-_t),Dt===0&&J.push(Se)}for(let Vt=0,ve=G;Vt<ve;Vt++){let Se=U[Vt];tt=X[Vt];let Le=[];for(let H=0,rn=Se.length;H<rn;H++){let _e=D(Se[H],tt[H],Kt);St(_e.x,_e.y,-_t),Dt===0&&Le.push(_e)}Dt===0&&pt.push(Le)}}It=ls.triangulateShape(J,pt)}let $=It.length,at=d+g;for(let J=0;J<N;J++){let pt=u?D(A[J],st[J],at):A[J];b?(v.copy(S.normals[0]).multiplyScalar(pt.x),y.copy(S.binormals[0]).multiplyScalar(pt.y),_.copy(T[0]).add(v).add(y),St(_.x,_.y,_.z)):St(pt.x,pt.y,0)}for(let J=1;J<=h;J++)for(let pt=0;pt<N;pt++){let ut=u?D(A[pt],st[pt],at):A[pt];b?(v.copy(S.normals[J]).multiplyScalar(ut.x),y.copy(S.binormals[J]).multiplyScalar(ut.y),_.copy(T[J]).add(v).add(y),St(_.x,_.y,_.z)):St(ut.x,ut.y,f/h*J)}for(let J=x-1;J>=0;J--){let pt=J/x,ut=p*Math.cos(pt*Math.PI/2),Dt=d*Math.sin(pt*Math.PI/2)+g;for(let _t=0,Kt=I.length;_t<Kt;_t++){let Vt=D(I[_t],k[_t],Dt);St(Vt.x,Vt.y,f+ut)}for(let _t=0,Kt=U.length;_t<Kt;_t++){let Vt=U[_t];tt=X[_t];for(let ve=0,Se=Vt.length;ve<Se;ve++){let Le=D(Vt[ve],tt[ve],Dt);b?St(Le.x,Le.y+T[h-1].y,T[h-1].x+ut):St(Le.x,Le.y,f+ut)}}}wt(),mt();function wt(){let J=s.length/3;if(u){let pt=0,ut=N*pt;for(let Dt=0;Dt<$;Dt++){let _t=It[Dt];Pe(_t[2]+ut,_t[1]+ut,_t[0]+ut)}pt=h+x*2,ut=N*pt;for(let Dt=0;Dt<$;Dt++){let _t=It[Dt];Pe(_t[0]+ut,_t[1]+ut,_t[2]+ut)}}else{for(let pt=0;pt<$;pt++){let ut=It[pt];Pe(ut[2],ut[1],ut[0])}for(let pt=0;pt<$;pt++){let ut=It[pt];Pe(ut[0]+N*h,ut[1]+N*h,ut[2]+N*h)}}n.addGroup(J,s.length/3-J,0)}function mt(){let J=s.length/3,pt=0;ht(I,pt),pt+=I.length;for(let ut=0,Dt=U.length;ut<Dt;ut++){let _t=U[ut];ht(_t,pt),pt+=_t.length}n.addGroup(J,s.length/3-J,1)}function ht(J,pt){let ut=J.length;for(;--ut>=0;){let Dt=ut,_t=ut-1;_t<0&&(_t=J.length-1);for(let Kt=0,Vt=h+x*2;Kt<Vt;Kt++){let ve=N*Kt,Se=N*(Kt+1),Le=pt+Dt+ve,H=pt+_t+ve,rn=pt+_t+Se,_e=pt+Dt+Se;Gt(Le,H,rn,_e)}}}function St(J,pt,ut){c.push(J),c.push(pt),c.push(ut)}function Pe(J,pt,ut){Jt(J),Jt(pt),Jt(ut);let Dt=s.length/3,_t=M.generateTopUV(n,s,Dt-3,Dt-2,Dt-1);re(_t[0]),re(_t[1]),re(_t[2])}function Gt(J,pt,ut,Dt){Jt(J),Jt(pt),Jt(Dt),Jt(pt),Jt(ut),Jt(Dt);let _t=s.length/3,Kt=M.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);re(Kt[0]),re(Kt[1]),re(Kt[3]),re(Kt[1]),re(Kt[2]),re(Kt[3])}function Jt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function re(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return D1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vu[s.type]().fromJSON(s)),new i(n,t.options)}},L1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],d=t[s*3+2],g=t[r*3],x=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ft(a,1-c),new ft(l,1-f),new ft(u,1-d),new ft(g,1-m)]:[new ft(o,1-c),new ft(h,1-f),new ft(p,1-d),new ft(x,1-m)]}};ms=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],d=[],g=[],x=[];for(let m=0;m<h;m++){let M=m*u-a;for(let T=0;T<l;T++){let b=T*f-r;d.push(b,-M,0),g.push(0,0,1),x.push(T/o),x.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let T=M+l*m,b=M+l*(m+1),S=M+1+l*(m+1),y=M+1+l*m;p.push(T,b,y),p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},la=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new O,u=new O,p=[],d=[],g=[],x=[];for(let m=0;m<=n;m++){let M=[],T=m/n,b=a+T*o,S=t*Math.cos(b),y=Math.sqrt(t*t-S*S),v=0;m===0&&a===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let _=0;_<=e;_++){let R=_/e,A=s+R*r;f.x=-y*Math.cos(A),f.y=S,f.z=y*Math.sin(A),d.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),x.push(R+v,1-T),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let T=h[m][M+1],b=h[m][M],S=h[m+1][M],y=h[m+1][M+1];(m!==0||a>0)&&p.push(T,b,y),(m!==n-1||c<Math.PI)&&p.push(b,S,y)}this.setIndex(p),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(g,3)),this.setAttribute("uv",new ae(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ho=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new O,p=new O,d=new O;for(let g=0;g<=n;g++){let x=a+g/n*o;for(let m=0;m<=s;m++){let M=m/s*r;p.x=(t+e*Math.cos(x))*Math.cos(M),p.y=(t+e*Math.cos(x))*Math.sin(M),p.z=e*Math.sin(x),l.push(p.x,p.y,p.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),d.subVectors(p,u).normalize(),h.push(d.x,d.y,d.z),f.push(m/s),f.push(g/n)}}for(let g=1;g<=n;g++)for(let x=1;x<=s;x++){let m=(s+1)*g+x-1,M=(s+1)*(g-1)+x-1,T=(s+1)*(g-1)+x,b=(s+1)*g+x;c.push(m,M,b),c.push(M,T,b)}this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};x0={clone:xr,merge:Rn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,F1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dn=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=F1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=U1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends Dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ca=class extends cn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},uo=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Io,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Pc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mc=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zu:r=t,o=2*e-n;break;case ku:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zu:a=t,c=2*n-e;break;case ku:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),g=d*d,x=g*d,m=-u*x+2*u*g-u*d,M=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*d+1,T=(-1-p)*x+(1.5+p)*g+.5*d,b=p*x-p*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+M*a[l+S]+T*a[c+S]+b*a[f+S];return r}},vc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},_c=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yc=class extends Us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(n-e)/(s-e),g=1-d;for(let x=0;x!==o;++x)r[x]=a[l+x]*g+a[c+x]*d;return r}let u=o*2,p=t-1;for(let d=0;d!==o;++d){let g=a[l+d],x=a[c+d],m=p*u+d*2,M=f[m],T=f[m+1],b=t*u+d*2,S=h[b],y=h[b+1],v=B1(n,e,M,S,s);r[d]=v0(v,g,T,y,x)}return r}};Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zl(t.settings)&&(n.settings={inTangents:Yr(t.settings.inTangents,Array),outTangents:Yr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case jl:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zl(this.settings)&&(Tp(this.settings.inTangents,t),Tp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zl(this.settings)&&(wp(this.settings.inTangents,t),wp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Qt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Og(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let g=e[f+d];if(g!==e[u+d]||g!==e[p+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=jl;Ns=class extends Zn{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Va;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;Mc=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="color";bc=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="number";Sc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},fo=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;Fs=class extends Zn{constructor(t,e,n){super(t,e,n)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=Va;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;Tc=class extends Zn{constructor(t,e,n,s){super(t,e,n,s)}};Tc.prototype.ValueTypeName="vector";wc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],d=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_0=new wc,Ac=class{constructor(t){this.manager=t!==void 0?t:_0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";ha=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},po=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nu=new jt,Ap=new O,Ep=new O,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ap.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ap),Ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ep),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Qr||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Nu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},kl=new O,Gl=new On,Ui=new O,go=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kl,Gl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Gl,Ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(kl,Gl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Gl,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new O,Cp=new ft,Rp=new ft,vn=class extends go{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(au*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Rp),e.subVectors(Rp,Cp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(au*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xu=class extends mo{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},ur=class extends ha{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xo=class extends go{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yu=class extends mo{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vo=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},$r=-90,Zr=1,ua=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn($r,Zr,t,e);s.layers=this.layers,this.add(s);let r=new vn($r,Zr,t,e);r.layers=this.layers,this.add(r);let a=new vn($r,Zr,t,e);a.layers=this.layers,this.add(a);let o=new vn($r,Zr,t,e);o.layers=this.layers,this.add(o);let c=new vn($r,Zr,t,e);c.layers=this.layers,this.add(c);let l=new vn($r,Zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ec=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},bd="\\[\\]\\.:\\/",z1=new RegExp("["+bd+"]","g"),Sd="[^"+bd+"]",k1="[^"+bd.replace("\\.","")+"]",G1=/((?:WC+[\/:])*)/.source.replace("WC",Sd),V1=/(WCOD+)?/.source.replace("WCOD",k1),H1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),q1=new RegExp("^"+G1+V1+H1+W1+"$"),X1=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],$u=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z1,"")}static parseTrackName(t){let e=q1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(e.objectIndex)||Vl.includes(s)||Vl.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=$u;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];V2=new Float32Array(1),Rd=class Rd{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Rd.prototype.isMatrix2=!0;Zu=Rd;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function G0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ex(i){let t=new WeakMap;function e(c,l){let h=c.array,f=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),c.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let p=0;for(let d=1;d<u.length;d++){let g=u[p],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=t.get(c);l&&(i.deleteBuffer(l.buffer),t.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}function yh(i,t,e){return new Uo(i,{minFilter:Mi,generateMipmaps:t,type:Si,colorSpace:Ha,depthBuffer:e})}function xa(i,t,e){return new Dn({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:yn,blending:fr,depthTest:!1,depthWrite:!1})}function y0(i){return xa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function M0(i){return xa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function O_(){return xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function z_(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,p=new WeakMap,d=null;function g(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let v=y.mapping;(v===xs||v===Bs||v===bo||v===So)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(S):y=t.get(y)}return y}function x(S){let y=S.background,v=p.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(S,v));let _=S.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==_){let R=y.image;if(!(R&&(y.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;d===null&&(d=new Dd(i)),v.renderTarget=d.fromTexture(y,_,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=_}return v.renderTarget.texture}function m(S){let y=!1,v=g(S);v===null?T(a,o):v&&v.isColor&&(T(v,1),y=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,y){let v=g(y);v&&v.isCubeTexture?(l===void 0&&(l=new oe(new Vi(1,1,1),new Dn({name:"BackgroundCubeMaterial",uniforms:xr(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(V0),l.material.toneMapped=we.getTransfer(v.colorSpace)!==Ue,(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new oe(new ms(2,2),new Dn({name:"BackgroundMaterial",uniforms:xr(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=we.getTransfer(v.colorSpace)!==Ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function T(S,y){S.getRGB(xh,Md(i)),e.buffers.color.setClear(xh.r,xh.g,xh.b,y,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),o=y,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(a,o)},render:m,addToRenderList:M,dispose:b}}function k_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,B,L,G,I){let D=!1,N=f(U,G,L,B);r!==N&&(r=N,l(r.object)),D=p(U,G,L,I),D&&d(U,G,L,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,b(U,B,L,G),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,B,L,G){let I=G.wireframe===!0,D=n[B.id];D===void 0&&(D={},n[B.id]=D);let N=U.isInstancedMesh===!0?U.id:0,z=D[N];z===void 0&&(z={},D[N]=z);let k=z[L.id];k===void 0&&(k={},z[L.id]=k);let X=k[I];return X===void 0&&(X=u(c()),k[I]=X),X}function u(U){let B=[],L=[],G=[];for(let I=0;I<e;I++)B[I]=0,L[I]=0,G[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:G,object:U,attributes:{},index:null}}function p(U,B,L,G){let I=r.attributes,D=B.attributes,N=0,z=L.getAttributes();for(let k in z)if(z[k].location>=0){let tt=I[k],st=D[k];if(st===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),tt===void 0||tt.attribute!==st||st&&tt.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==G}function d(U,B,L,G){let I={},D=B.attributes,N=0,z=L.getAttributes();for(let k in z)if(z[k].location>=0){let tt=D[k];tt===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor));let st={};st.attribute=tt,tt&&tt.data&&(st.data=tt.data),I[k]=st,N++}r.attributes=I,r.attributesNum=N,r.index=G}function g(){let U=r.newAttributes;for(let B=0,L=U.length;B<L;B++)U[B]=0}function x(U){m(U,0)}function m(U,B){let L=r.newAttributes,G=r.enabledAttributes,I=r.attributeDivisors;L[U]=1,G[U]===0&&(i.enableVertexAttribArray(U),G[U]=1),I[U]!==B&&(i.vertexAttribDivisor(U,B),I[U]=B)}function M(){let U=r.newAttributes,B=r.enabledAttributes;for(let L=0,G=B.length;L<G;L++)B[L]!==U[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function T(U,B,L,G,I,D,N){N===!0?i.vertexAttribIPointer(U,B,L,I,D):i.vertexAttribPointer(U,B,L,G,I,D)}function b(U,B,L,G){g();let I=G.attributes,D=L.getAttributes(),N=B.defaultAttributeValues;for(let z in D){let k=D[z];if(k.location>=0){let X=I[z];if(X===void 0&&(z==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),z==="instanceColor"&&U.instanceColor&&(X=U.instanceColor)),X!==void 0){let tt=X.normalized,st=X.itemSize,It=t.get(X);if(It===void 0)continue;let $=It.buffer,at=It.type,wt=It.bytesPerElement,mt=at===i.INT||at===i.UNSIGNED_INT||X.gpuType===Dc;if(X.isInterleavedBufferAttribute){let ht=X.data,St=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Pe=X.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Gt=0;Gt<k.locationSize;Gt++)m(k.location+Gt,ht.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Gt=0;Gt<k.locationSize;Gt++)x(k.location+Gt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Gt=0;Gt<k.locationSize;Gt++)T(k.location+Gt,st/k.locationSize,at,tt,St*wt,(Pe+st/k.locationSize*Gt)*wt,mt)}else{if(X.isInstancedBufferAttribute){for(let ht=0;ht<k.locationSize;ht++)m(k.location+ht,X.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<k.locationSize;ht++)x(k.location+ht);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ht=0;ht<k.locationSize;ht++)T(k.location+ht,st/k.locationSize,at,tt,st*wt,st/k.locationSize*ht*wt,mt)}}else if(N!==void 0){let tt=N[z];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(k.location,tt);break;case 3:i.vertexAttrib3fv(k.location,tt);break;case 4:i.vertexAttrib4fv(k.location,tt);break;default:i.vertexAttrib1fv(k.location,tt)}}}}M()}function S(){R();for(let U in n){let B=n[U];for(let L in B){let G=B[L];for(let I in G){let D=G[I];for(let N in D)h(D[N].object),delete D[N];delete G[I]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let B=n[U.id];for(let L in B){let G=B[L];for(let I in G){let D=G[I];for(let N in D)h(D[N].object),delete D[N];delete G[I]}}delete n[U.id]}function v(U){for(let B in n){let L=n[B];for(let G in L){let I=L[G];if(I[U.id]===void 0)continue;let D=I[U.id];for(let N in D)h(D[N].object),delete D[N];delete I[U.id]}}}function _(U){for(let B in n){let L=n[B],G=U.isInstancedMesh===!0?U.id:0,I=L[G];if(I!==void 0){for(let D in I){let N=I[D];for(let z in N)h(N[z].object),delete N[z];delete I[D]}delete L[G],Object.keys(L).length===0&&delete n[B]}}}function R(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:x,disableUnusedAttributes:M}}function G_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let _=v===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==zn&&v!==Cn&&!_&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:b,maxSamples:S,samples:y}}function H_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vi,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,g=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!s||d===null||d.length===0||r&&!x)r?h(null):l();else{let M=r?0:n,T=M*4,b=m.clippingState||null;c.value=b,b=h(d,u,T,p);for(let S=0;S!==T;++S)b[S]=e[S];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,d){let g=f!==null?f.length:0,x=null;if(g!==0){if(x=c.value,d!==!0||x===null){let m=p+g*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,b=p;T!==g;++T,b+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(x,b),x[b+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Z_(){return xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H0}u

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
	`)}function J_(){return xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function K_(){return xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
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
	`)}function Q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===bo||p===So)if(t.has(u)){let d=t.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let g=new Uo(d.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",l),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===bo||p===So,g=p===xs||p===Bs;if(d||g){let x=e.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ga(i)),x=d?n.fromEquirectangular(u,x):n.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return d&&M&&M.height>0||g&&M&&c(M)?(n===null&&(n=new ga(i)),x=d?n.fromEquirectangular(u):n.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,e.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function o(u,p){return p===bo?u.mapping=xs:p===So&&(u.mapping=Bs),u}function c(u){let p=0,d=6;for(let g=0;g<d;g++)u[g]!==void 0&&p++;return p===d}function l(u){let p=u.target;p.removeEventListener("dispose",l);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function j_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function o(d){c(d.target)}function c(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id],a.unregister(d);let g=r.get(d);g&&(t.remove(g),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(d,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(d){let g=d.attributes;for(let x in g)t.update(g[x],i.ARRAY_BUFFER)}function f(d){let g=d.index,x=d.attributes.position,m=0;if(x===void 0)return;let M=g!==null?g.count:x.count-1,T=x.count>=65535?Rs:Cs,b=new T(Math.ceil(M/3)*6,1),S=b.array;if(g!==null){let v=g.array;m=g.version;for(let _=0,R=0;_<M;_+=3){let A=v[_+0],U=v[_+1],B=v[_+2];S[R++]=A,S[R++]=U,S[R++]=U,S[R++]=B,S[R++]=B,S[R++]=A}}else{m=x.version;for(let v=0,_=0;v<M;v+=3){let R=v+0,A=v+1,U=v+2;S[_++]=R,S[_++]=A,S[_++]=A,S[_++]=U,S[_++]=U,S[_++]=R}}b.version=m;let y=r.get(d);y&&t.remove(y),r.set(d,b)}function u(d){let g=r.get(d);if(g){let x=d.index;x!==null&&g.version<x.version&&f(d)}else f(d);return r.get(d)}function p(){for(let d in s){let g=s[d].deref();g!==void 0&&c(g)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function ey(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*a,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let g=0;for(let x=0;x<p;x++)g+=u[x];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,t,e){let n=new WeakMap,s=new Ae;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let R=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),d===!0&&(T=2),g===!0&&(T=3);let b=o.attributes.position.count*T,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let y=new Float32Array(b*S*4*f),v=new Xa(y,b,S,f);v.type=Cn,v.needsUpdate=!0;let _=T*4;for(let A=0;A<f;A++){let U=x[A],B=m[A],L=M[A],G=b*S*4*A;for(let I=0;I<U.count;I++){let D=I*_;p===!0&&(s.fromBufferAttribute(U,I),y[G+D+0]=s.x,y[G+D+1]=s.y,y[G+D+2]=s.z,y[G+D+3]=0),d===!0&&(s.fromBufferAttribute(B,I),y[G+D+4]=s.x,y[G+D+5]=s.y,y[G+D+6]=s.z,y[G+D+7]=0),g===!0&&(s.fromBufferAttribute(L,I),y[G+D+8]=s.x,y[G+D+9]=s.y,y[G+D+10]=s.z,y[G+D+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new ft(b,S)},n.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let d=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function ay(i,t,e,n,s,r){let a=new Yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Me;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new oe(h,f),p=new xo(-1,1,1,-1,0,1),d=null,g=null,x=!1,m,M=null,T=[],b=!1,S=performance.now();this.setSize=function(y,v){a.setSize(y,v),o!==null&&o.setSize(y,v),c!==null&&c.setSize(y,v);for(let _=0;_<T.length;_++){let R=T[_];R.setSize&&R.setSize(y,v)}},this.setEffects=function(y){T=y,b=T.length>0&&T[0].isRenderPass===!0;let v=a.width,_=a.height;T.length>0&&o===null&&(o=new Yn(v,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}),c=new Yn(v,_,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&l===null&&(l=new ds(v,_),r===!0&&(l.format=Wi,l.type=mr)),a.dispose(),a.depthTexture=R?l:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let U=T[A];U.setSize&&U.setSize(v,_),R&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(y,v){if(x||y.toneMapping===Hi&&T.length===0)return!1;if(M=v,v!==null){let _=v.width,R=v.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return b===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Hi,!0},this.hasRenderPass=function(){return b},this.end=function(y){y.toneMapping=m,x=!0;let v=performance.now(),_=(v-S)/1e3;S=v;let R=a,A=o;for(let U=0;U<T.length;U++){let B=T[U];B.enabled!==!1&&(B.render(y,A,R,_),B.needsSwap!==!1&&(R=A,A=A===o?c:o))}if(d!==y.outputColorSpace||g!==y.toneMapping){d=y.outputColorSpace,g=y.toneMapping,f.defines={},we.getTransfer(d)===Ue&&(f.defines.SRGB_TRANSFER="");let U=ry[g];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,y.setRenderTarget(M),y.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function va(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bh(i,t){let e=w0[t];e===void 0&&(e=new Int32Array(t),w0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function oy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;C0.set(n),i.uniformMatrix2fv(this.addr,!1,C0),pn(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;E0.set(n),i.uniformMatrix3fv(this.addr,!1,E0),pn(e,n)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;A0.set(n),i.uniformMatrix4fv(this.addr,!1,A0),pn(e,n)}}function py(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function vy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function Sh(i){return i.version===0&&(i.compareFunction=gd,i.needsUpdate=!0),i}function by(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sh(X0):r=q0,e.setTexture2D(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Z0,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sh(Y0):r=J0,e.setTextureCube(t||r,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$0,s)}function Ay(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return _y;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Cy(i,t){let e=va(t,this.size,2);i.uniform2fv(this.addr,e)}function Ry(i,t){let e=va(t,this.size,3);i.uniform3fv(this.addr,e)}function Iy(i,t){let e=va(t,this.size,4);i.uniform4fv(this.addr,e)}function Py(i,t){let e=va(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=va(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dy(i,t){let e=va(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Uy(i,t){i.uniform1iv(this.addr,t)}function Ny(i,t){i.uniform2iv(this.addr,t)}function Fy(i,t){i.uniform3iv(this.addr,t)}function Oy(i,t){i.uniform4iv(this.addr,t)}function By(i,t){i.uniform1uiv(this.addr,t)}function zy(i,t){i.uniform2uiv(this.addr,t)}function ky(i,t){i.uniform3uiv(this.addr,t)}function Gy(i,t){i.uniform4uiv(this.addr,t)}function Vy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sh(X0):a=q0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Hy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Z0,r[a])}function Wy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sh(Y0):a=J0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qy(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$0,r[a])}function Xy(i){switch(i){case 5126:return Ey;case 35664:return Cy;case 35665:return Ry;case 35666:return Iy;case 35674:return Py;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Uy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return ky;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return qy}}function R0(i,t){i.seq.push(t),i.map[t.id]=t}function Yy(i,t,e){let n=i.name,s=n.length;for(Pd.lastIndex=0;;){let r=Pd.exec(n),a=Pd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){R0(e,l===void 0?new Ud(o,i,t):new Nd(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Fd(o),R0(e,f)),e=f}}}function I0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function Jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Ky(i){we._getMatrix(P0,we.workingColorSpace,i);let t=`mat3( ${P0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Wa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function L0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jy(i.getShaderSource(t),o)}else return r}function Qy(i,t){let e=Ky(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function tM(i,t){let e=jy[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function eM(){we.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function iM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Do(i){return i!==""}function D0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function U0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Od(i){return i.replace(rM,aM)}function aM(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Od(e)}function N0(i){return i.replace(oM,lM)}function lM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hM(i){return cM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function dM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fM[i.combine]||"ENVMAP_BLENDING_NONE"}function mM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=hM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dM(e),f=pM(e),u=nM(e),p=iM(r),d=s.createProgram(),g,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Do).join(`
`),x.length>0&&(x+=`
`)):(g=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),x=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?me.tonemapping_pars_fragment:"",e.toneMapping!==Hi?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=Od(a),a=D0(a,e),a=U0(a,e),o=Od(o),o=D0(o,e),o=U0(o,e),a=N0(a),o=N0(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",e.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+g+a,T=m+x+o,b=I0(s,s.VERTEX_SHADER,M),S=I0(s,s.FRAGMENT_SHADER,T);s.attachShader(d,b),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(S)||"",G=U.trim(),I=B.trim(),D=L.trim(),N=!0,z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,b,S);else{let k=L0(s,b,"vertex"),X=L0(s,S,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+k+`
`+X)}else G!==""?qt("WebGLProgram: Program Info Log:",G):(I===""||D==="")&&(z=!1);z&&(A.diagnostics={runnable:N,programLog:G,vertexShader:{log:I,prefix:g},fragmentShader:{log:D,prefix:x}})}s.deleteShader(b),s.deleteShader(S),v=new ma(s,d),_=sM(s,d)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let _;this.getAttributes=function(){return _===void 0&&y(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(d,$y)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zy++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=S,this}function xM(i){return i===zs||i===Co||i===Ro}function vM(i,t,e,n,s,r){let a=new Ya,o=new Bd,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function d(v,_,R,A,U,B){let L=A.fog,G=U.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=t.get(v.envMap||I,D),z=u[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&qt("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let X=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,tt=X!==void 0?X.length:0,st=0;G.morphAttributes.position!==void 0&&(st=1),G.morphAttributes.normal!==void 0&&(st=2),G.morphAttributes.color!==void 0&&(st=3);let It,$,at,wt;if(z){let Et=Xi[z];It=Et.vertexShader,$=Et.fragmentShader}else{It=v.vertexShader,$=v.fragmentShader;let Et=o.getVertexShaderStage(v),pe=o.getFragmentShaderStage(v);o.update(v,Et,pe),at=Et.id,wt=pe.id}let mt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),St=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,Gt=!!v.map,Jt=!!v.matcap,re=!!N,J=re&&N.isPMREMTexture===!0,pt=!!v.aoMap,ut=!!v.lightMap,Dt=!!v.bumpMap&&v.wireframe===!1,_t=!!v.normalMap,Kt=!!v.displacementMap,Vt=!!v.emissiveMap,ve=!!v.metalnessMap,Se=!!v.roughnessMap,Le=v.anisotropy>0,H=v.clearcoat>0,rn=v.diffuseRoughness>0,_e=v.dispersion>0,ze=v.retroreflectivity>0,gt=v.iridescence>0,tn=v.sheen>0,$t=v.transmission>0,ie=Le&&!!v.anisotropyMap,P=H&&!!v.clearcoatMap,w=H&&!!v.clearcoatNormalMap,W=H&&!!v.clearcoatRoughnessMap,ot=rn&&!!v.diffuseRoughnessMap,it=gt&&!!v.iridescenceMap,xt=gt&&!!v.iridescenceThicknessMap,yt=tn&&!!v.sheenColorMap,et=tn&&!!v.sheenRoughnessMap,nt=!!v.specularMap,vt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,F=$t&&!!v.transmissionMap,K=$t&&!!v.thicknessMap,lt=!!v.gradientMap,dt=!!v.alphaMap,Tt=v.alphaTest>0,At=!!v.alphaHash,te=!!v.extensions,ct=Hi;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(ct=i.toneMapping);let fe=J?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,kt={shaderID:z,shaderType:v.type,shaderName:v.name,vertexShader:It,fragmentShader:$,defines:v.defines,customVertexShaderID:at,customFragmentShaderID:wt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Gt,matcap:Jt,envMap:re,envMapMode:re&&N.mapping,envMapPMREM:J,envMapMaxLod:J?fe.length-1:null,envMapSize:J?fe[0].width:null,aoMap:pt,lightMap:ut,bumpMap:Dt,normalMap:_t,displacementMap:Kt,emissiveMap:Vt,normalMapObjectSpace:_t&&v.normalMapType===t0,normalMapTangentSpace:_t&&v.normalMapType===Io,packedNormalMap:_t&&v.normalMapType===Io&&xM(v.normalMap.format),metalnessMap:ve,roughnessMap:Se,anisotropy:Le,anisotropyMap:ie,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:rn,diffuseRoughnessMap:ot,dispersion:_e,retroreflection:ze,iridescence:gt,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:tn,sheenColorMap:yt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:vt,specularIntensityMap:Ut,transmission:$t,transmissionMap:F,thicknessMap:K,gradientMap:lt,opaque:v.transparent===!1&&v.blending===fa&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:Tt,alphaHash:At,combine:v.combine,mapUv:Gt&&p(v.map.channel),aoMapUv:pt&&p(v.aoMap.channel),lightMapUv:ut&&p(v.lightMap.channel),bumpMapUv:Dt&&p(v.bumpMap.channel),normalMapUv:_t&&p(v.normalMap.channel),displacementMapUv:Kt&&p(v.displacementMap.channel),emissiveMapUv:Vt&&p(v.emissiveMap.channel),metalnessMapUv:ve&&p(v.metalnessMap.channel),roughnessMapUv:Se&&p(v.roughnessMap.channel),anisotropyMapUv:ie&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(v.sheenRoughnessMap.channel),specularMapUv:nt&&p(v.specularMap.channel),specularColorMapUv:vt&&p(v.specularColorMap.channel),specularIntensityMapUv:Ut&&p(v.specularIntensityMap.channel),transmissionMapUv:F&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:dt&&p(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_t||Le),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Gt||dt),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&_t===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:st,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:Gt&&v.map.isVideoTexture===!0&&we.getTransfer(v.map.colorSpace)===Ue,decodeVideoTextureEmissive:Vt&&v.emissiveMap.isVideoTexture===!0&&we.getTransfer(v.emissiveMap.colorSpace)===Ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Un,flipSided:v.side===yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:te&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&v.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function g(v){let _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)_.push(R),_.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(x(_,v),m(_,v)),_.push(v.customProgramCacheKey),_.join()}function x(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapPMREM),v.push(_.envMapMaxLod),v.push(_.envMapSize),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.diffuseRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.numSunLights),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numSunLightShadows),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbeGrids),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function m(v,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let _=u[v.type],R;if(_){let A=Xi[_];R=x0.clone(A.uniforms)}else R=v.uniforms;return R}function T(v,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new mM(i,_,v,s),l.push(R),h.set(_,R)),R}function b(v){if(--v.usedTimes===0){let _=l.indexOf(v);l[_]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function y(){o.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:M,acquireProgram:T,releaseProgram:b,releaseShaderCache:S,programs:l,dispose:y}}function _M(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,g,x,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=d,M.materialVariant=a(u),M.groupOrder=g,M.renderOrder=u.renderOrder,M.z=x,M.group=m),t++,M}function c(u,p,d,g,x,m,M){M.reversedDepth===!0&&(x=-x);let T=o(u,p,d,g,x,m);d.transmission>0?n.push(T):d.transparent===!0?s.push(T):e.push(T)}function l(u,p,d,g,x,m){let M=o(u,p,d,g,x,m);d.transmission>0?n.unshift(M):d.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,p){e.length>1&&e.sort(u||yM),n.length>1&&n.sort(p||O0),s.length>1&&s.sort(p||O0)}function f(){for(let u=t,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function MM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new B0,i.set(n,[a])):s>=r.length?(a=new B0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Zt};break;case"SpotLight":e={position:new O,direction:new O,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function SM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function wM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function AM(i){let t=new bM,e=SM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new jt,a=new jt;function o(l){let h=0,f=0,u=0,p=0,d=0,g=0,x=0,m=0,M=0,T=0,b=0,S=0,y=0,v=0,_=0,R=0;l.sort(wM);for(let U=0,B=l.length;U<B;U++){let L=l[U],G=L.color,I=L.intensity,D=L.distance,N=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zs?N=L.shadow.map.texture:N=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*I,f+=G.g*I,u+=G.b*I;else if(L.isSunLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,X=e.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[d]=X,n.sunShadowMap[d]=N;let tt=k.getViewportCount();for(let st=0;st<tt;st++)n.sunShadowMatrix[g+st]=k.getMatrix(st),n.sunShadowCascade[g+st]=k._cascadeData[st];g+=tt,d++}n.sun[p]=z,p++}else if(L.isDirectionalLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,X=e.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.directionalShadow[x]=X,n.directionalShadowMap[x]=N,n.directionalShadowMatrix[x]=L.shadow.matrix,S++}n.directional[x]=z,x++}else if(L.isSpotLight){let z=t.get(L);z.position.setFromMatrixPosition(L.matrixWorld),z.color.copy(G).multiplyScalar(I),z.distance=D,z.coneCos=Math.cos(L.angle),z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),z.decay=L.decay,n.spot[M]=z;let k=L.shadow;if(L.map&&(n.spotLightMap[_]=L.map,_++,k.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[M]=k.matrix,L.castShadow){let X=e.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=N,v++}M++}else if(L.isRectAreaLight){let z=t.get(L);z.color.copy(G).multiplyScalar(I),z.halfWidth.set(L.width*.5,0,0),z.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=z,T++}else if(L.isPointLight){let z=t.get(L);if(z.color.copy(L.color).multiplyScalar(L.intensity),z.distance=L.distance,z.decay=L.decay,L.castShadow){let k=L.shadow,X=e.get(L);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=z,m++}else if(L.isHemisphereLight){let z=t.get(L);z.skyColor.copy(L.color).multiplyScalar(I),z.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[b]=z,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==p||A.directionalLength!==x||A.pointLength!==m||A.spotLength!==M||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==d||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=x,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=x,A.pointLength=m,A.spotLength=M,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=d,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=_,n.version=TM++)}function c(l,h){let f=0,u=0,p=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){let b=l[M];if(b.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),f++}else if(b.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(b.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function z0(i){let t=new AM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function EM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new z0(i),t.set(s,[o])):r>=a.length?(o=new z0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function LM(i,t,e){let n=new Ps,s=new ft,r=new ft,a=new Ae,o=new mc,c=new gc,l={},h=e.maxTextureSize,f={[Os]:yn,[yn]:Os,[Un]:Un},u=new Dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:CM,fragmentShader:RM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Me;d.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new oe(d,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let m=this.type;this.render=function(y,v,_){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===Lp&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&v.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(I=>I.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,I=y.length;G<I;G++){let D=y[G],N=D.shadow;if(N===void 0){qt("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=k,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===da){if(D.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Yn(s.x,s.y,{format:zs,type:Si,minFilter:un,magFilter:un,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new ds(s.x,s.y,Cn),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=Fi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Je,N.map.depthTexture.magFilter=Je}else D.isPointLight?(N.map=new Uo(s.x),N.map.depthTexture=new eo(s.x,bi)):(N.map=new Yn(s.x,s.y),N.map.depthTexture=new ds(s.x,s.y,bi)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=Fi,this.type===_o?(N.map.depthTexture.compareFunction=k?md:pd,N.map.depthTexture.minFilter=un,N.map.depthTexture.magFilter=un):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Je,N.map.depthTexture.magFilter=Je);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let X=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();D.isPointLight!==!0&&N.updateMatrices(D,_);let tt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:_.layers;for(let st=0;st<X;st++){let It=N.getCamera(st);if(D.isPointLight){let $=N.camera,at=N.matrix,wt=D.distance||$.far;wt!==$.far&&($.far=wt,$.updateProjectionMatrix()),Lo.setFromMatrixPosition(D.matrixWorld),$.position.copy(Lo),Ld.copy($.position),Ld.add(IM[st]),$.up.copy(PM[st]),$.lookAt(Ld),$.updateMatrixWorld(),at.makeTranslation(-Lo.x,-Lo.y,-Lo.z),k0.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N._frustum.setFromProjectionMatrix(k0,$.coordinateSystem,$.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,st),i.clear();else{st===0&&(i.setRenderTarget(N.map),i.clear());let $=N.getViewport(st);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),B.viewport(a)}n=N.getFrustum(st),b(v,_,It,D,tt,this.type)}N.isPointLightShadow!==!0&&this.type===da&&M(N,_),N.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(R,A,U)};function M(y,v){let _=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Yn(s.x,s.y,{format:zs,type:Si}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,_,u,g,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,_,p,g,null)}function T(y,v,_,R){let A=null,U=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)A=U;else if(A=_.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let B=A.uuid,L=v.uuid,G=l[B];G===void 0&&(G={},l[B]=G);let I=G[L];I===void 0&&(I=A.clone(),G[L]=I,v.addEventListener("dispose",S)),A=I}if(A.visible=v.visible,A.wireframe=v.wireframe,R===da?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:f[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=i.properties.get(A);B.light=_}return A}function b(y,v,_,R,A,U){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===da)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let G=t.update(y),I=y.material;if(Array.isArray(I)){let D=G.groups;for(let N=0,z=D.length;N<z;N++){let k=D[N],X=I[k.materialIndex];if(X&&X.visible){let tt=T(y,X,R,U);y.onBeforeShadow(i,y,v,_,G,tt,k),i.renderBufferDirect(_,null,G,tt,y,k),y.onAfterShadow(i,y,v,_,G,tt,k)}}}else if(I.visible){let D=T(y,I,R,U);y.onBeforeShadow(i,y,v,_,G,D,null),i.renderBufferDirect(_,null,G,D,y,null),y.onAfterShadow(i,y,v,_,G,D,null)}}let L=y.children;for(let G=0,I=L.length;G<I;G++)b(L[G],v,_,R,A,U)}function S(y){y.target.removeEventListener("dispose",S);for(let _ in l){let R=l[_],A=y.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function DM(i,t){function e(){let F=!1,K=new Ae,lt=null,dt=new Ae(0,0,0,0);return{setMask:function(Tt){lt!==Tt&&!F&&(i.colorMask(Tt,Tt,Tt,Tt),lt=Tt)},setLocked:function(Tt){F=Tt},setClear:function(Tt,At,te,ct,fe){fe===!0&&(Tt*=ct,At*=ct,te*=ct),K.set(Tt,At,te,ct),dt.equals(K)===!1&&(i.clearColor(Tt,At,te,ct),dt.copy(K))},reset:function(){F=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let F=!1,K=!1,lt=null,dt=null,Tt=null;return{setReversed:function(At){if(K!==At){let te=t.get("EXT_clip_control");At?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),K=At;let ct=Tt;Tt=null,this.setClear(ct)}},getReversed:function(){return K},setTest:function(At){At?ht(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(At){lt!==At&&!F&&(i.depthMask(At),lt=At)},setFunc:function(At){if(K&&(At=u0[At]),dt!==At){switch(At){case ql:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case $l:i.depthFunc(i.EQUAL);break;case Zl:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=At}},setLocked:function(At){F=At},setClear:function(At){Tt!==At&&(Tt=At,K&&(At=1-At),i.clearDepth(At))},reset:function(){F=!1,lt=null,dt=null,Tt=null,K=!1}}}function s(){let F=!1,K=null,lt=null,dt=null,Tt=null,At=null,te=null,ct=null,fe=null;return{setTest:function(kt){F||(kt?ht(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(kt){K!==kt&&!F&&(i.stencilMask(kt),K=kt)},setFunc:function(kt,Et,pe){(lt!==kt||dt!==Et||Tt!==pe)&&(i.stencilFunc(kt,Et,pe),lt=kt,dt=Et,Tt=pe)},setOp:function(kt,Et,pe){(At!==kt||te!==Et||ct!==pe)&&(i.stencilOp(kt,Et,pe),At=kt,te=Et,ct=pe)},setLocked:function(kt){F=kt},setClear:function(kt){fe!==kt&&(i.clearStencil(kt),fe=kt)},reset:function(){F=!1,K=null,lt=null,dt=null,Tt=null,At=null,te=null,ct=null,fe=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],g=null,x=!1,m=null,M=null,T=null,b=null,S=null,y=null,v=null,_=new Zt(0,0,0),R=0,A=!1,U=null,B=null,L=null,G=null,I=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=z>=2);let X=null,tt={},st=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),$=new Ae().fromArray(st),at=new Ae().fromArray(It);function wt(F,K,lt,dt){let Tt=new Uint8Array(4),At=i.createTexture();i.bindTexture(F,At),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<lt;te++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(K+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return At}let mt={};mt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(i.DEPTH_TEST),a.setFunc(Kr),_t(!1),Kt(Ju),ht(i.CULL_FACE),ut(fr);function ht(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function St(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Pe(F,K){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===K&&u[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),u[i.DRAW_FRAMEBUFFER]=K,u[i.READ_FRAMEBUFFER]=K,!0):u[F]===K?!1:(i.bindFramebuffer(F,K),u[F]=K,!0)}function Gt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function Jt(F,K){let lt=d,dt=!1;if(F){lt=p.get(K),lt===void 0&&(lt=[],p.set(K,lt));let Tt=F.textures;if(lt.length!==Tt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,te=Tt.length;At<te;At++)lt[At]=i.COLOR_ATTACHMENT0+At;lt.length=Tt.length,dt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,dt=!0);dt&&i.drawBuffers(lt)}function re(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let J={[pr]:i.FUNC_ADD,[Dp]:i.FUNC_SUBTRACT,[Up]:i.FUNC_REVERSE_SUBTRACT};J[Np]=i.MIN,J[Fp]=i.MAX;let pt={[Op]:i.ZERO,[Ic]:i.ONE,[Bp]:i.SRC_COLOR,[ju]:i.SRC_ALPHA,[Wp]:i.SRC_ALPHA_SATURATE,[Vp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[zp]:i.ONE_MINUS_SRC_COLOR,[yo]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[Gp]:i.ONE_MINUS_DST_ALPHA,[qp]:i.CONSTANT_COLOR,[Xp]:i.ONE_MINUS_CONSTANT_COLOR,[Yp]:i.CONSTANT_ALPHA,[$p]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(F,K,lt,dt,Tt,At,te,ct,fe,kt){if(F===fr){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(ht(i.BLEND),x=!0),F!==Rc){if(F!==m||kt!==A){if((M!==pr||S!==pr)&&(i.blendEquation(i.FUNC_ADD),M=pr,S=pr),kt)switch(F){case fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}T=null,b=null,y=null,v=null,_.set(0,0,0),R=0,m=F,A=kt}return}Tt=Tt||K,At=At||lt,te=te||dt,(K!==M||Tt!==S)&&(i.blendEquationSeparate(J[K],J[Tt]),M=K,S=Tt),(lt!==T||dt!==b||At!==y||te!==v)&&(i.blendFuncSeparate(pt[lt],pt[dt],pt[At],pt[te]),T=lt,b=dt,y=At,v=te),(ct.equals(_)===!1||fe!==R)&&(i.blendColor(ct.r,ct.g,ct.b,fe),_.copy(ct),R=fe),m=F,A=!1}function Dt(F,K){F.side===Un?St(i.CULL_FACE):ht(i.CULL_FACE);let lt=F.side===yn;K&&(lt=!lt),_t(lt),F.blending===fa&&F.transparent===!1?ut(fr):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let dt=F.stencilWrite;o.setTest(dt),dt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ve(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function Kt(F){F!==Ip?(ht(i.CULL_FACE),F!==B&&(F===Ju?i.cullFace(i.BACK):F===Pp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),B=F}function Vt(F){F!==L&&(N&&i.lineWidth(F),L=F)}function ve(F,K,lt){F?(ht(i.POLYGON_OFFSET_FILL),(G!==K||I!==lt)&&(G=K,I=lt,a.getReversed()&&(K=-K,lt=-lt),i.polygonOffset(K,lt))):St(i.POLYGON_OFFSET_FILL)}function Se(F){F?ht(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function Le(F){F===void 0&&(F=i.TEXTURE0+D-1),X!==F&&(i.activeTexture(F),X=F)}function H(F,K,lt){lt===void 0&&(X===null?lt=i.TEXTURE0+D-1:lt=X);let dt=tt[lt];dt===void 0&&(dt={type:void 0,texture:void 0},tt[lt]=dt),(dt.type!==F||dt.texture!==K)&&(X!==lt&&(i.activeTexture(lt),X=lt),i.bindTexture(F,K||mt[F]),dt.type=F,dt.texture=K)}function rn(){let F=tt[X];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _e(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ze(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function gt(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function tn(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function P(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function W(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ot(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function it(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function xt(F,K){f[F]!==K&&(i.pixelStorei(F,K),f[F]=K)}function yt(F){$.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),$.copy(F))}function et(F){at.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),at.copy(F))}function nt(F,K){let lt=l.get(K);lt===void 0&&(lt=new WeakMap,l.set(K,lt));let dt=lt.get(F);dt===void 0&&(dt=i.getUniformBlockIndex(K,F.name),i.uniformBlockBinding(K,dt,dt),lt.set(F,dt))}function vt(F,K,lt){let Tt=l.get(K).get(F);c[Tt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,lt),c[Tt]=lt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},X=null,tt={},u={},c={},p=new WeakMap,d=[],g=null,x=!1,m=null,M=null,T=null,b=null,S=null,y=null,v=null,_=new Zt(0,0,0),R=0,A=!1,U=null,B=null,L=null,G=null,I=null,$.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:St,bindFramebuffer:Pe,getBoundFramebuffer:Gt,drawBuffers:Jt,useProgram:re,setBlending:ut,setMaterial:Dt,setFlipSided:_t,setCullFace:Kt,setLineWidth:Vt,setPolygonOffset:ve,setScissorTest:Se,activeTexture:Le,bindTexture:H,unbindTexture:rn,compressedTexImage2D:_e,compressedTexImage3D:ze,texImage2D:W,texImage3D:ot,pixelStorei:xt,getParameter:it,updateUBOMapping:nt,uniformBlockBinding:vt,texStorage2D:P,texStorage3D:w,texSubImage2D:gt,texSubImage3D:tn,compressedTexSubImage2D:$t,compressedTexSubImage3D:ie,scissor:yt,viewport:et,reset:Ut}}function UM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,g=new FinalizationRegistry(P=>d.delete(P)),x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,w){return x?new OffscreenCanvas(P,w):qa("canvas")}function M(P,w,W){let ot=1,it=ie(P);if((it.width>W||it.height>W)&&(ot=W/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let xt=Math.floor(ot*it.width),yt=Math.floor(ot*it.height);u===void 0&&(u=m(xt,yt));let et=w?m(xt,yt):u;return et.width=xt,et.height=yt,et.getContext("2d").drawImage(P,0,0,xt,yt),qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+xt+"x"+yt+")."),et}else return"data"in P&&qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),P;return P}function T(P){return P.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function b(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,w,W,ot,it,xt=!1){if(P!==null){if(i[P]!==void 0)return i[P];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;ot&&(yt=t.get("EXT_texture_norm16"),yt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=w;if(w===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.R16_EXT),W===i.SHORT&&yt&&(et=yt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),w===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.RG16_EXT),W===i.SHORT&&yt&&(et=yt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&yt&&(et=yt.RGB16_EXT),W===i.SHORT&&yt&&(et=yt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),w===i.RGBA){let nt=xt?Wa:we.getTransfer(it);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=nt===Ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&yt&&(et=yt.RGBA16_EXT),W===i.SHORT&&yt&&(et=yt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(P,w){let W;return P?w===null||w===bi||w===mr?W=i.DEPTH24_STENCIL8:w===Cn?W=i.DEPTH32F_STENCIL8:w===pa&&(W=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===mr?W=i.DEPTH_COMPONENT24:w===Cn?W=i.DEPTH_COMPONENT32F:w===pa&&(W=i.DEPTH_COMPONENT16),W}function _(P,w){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==Je&&P.minFilter!==un?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function R(P){let w=new WeakRef(P);n.get(P).__ref=w,d.add(w),g.register(P,w,w)}function A(P){let w=n.get(P).__ref;w!==void 0&&(d.delete(w),g.unregister(w))}function U(P){L(P.target)}function B(P){G(P.target)}function L(P){P.removeEventListener("dispose",U),A(P),D(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function G(P){P.removeEventListener("dispose",B),A(P),z(P)}function I(){for(let P of d){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?G(w):L(w))}d.clear(),f.clear()}function D(P){let w=n.get(P);if(w.__webglInit===void 0)return;let W=P.source,ot=p.get(W);if(ot){let it=ot[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&N(P),Object.keys(ot).length===0&&p.delete(W)}n.remove(P)}function N(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let W=P.source,ot=p.get(W);delete ot[w.__cacheKey],a.memory.textures--}function z(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P&&L(W),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let xt=0;xt<w.__webglFramebuffer[it].length;xt++)i.deleteFramebuffer(w.__webglFramebuffer[it][xt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ot=P.textures;for(let it=0,xt=ot.length;it<xt;it++){let yt=n.get(ot[it]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(ot[it])}n.remove(P)}let k=0;function X(){k=0}function tt(){return k}function st(P){k=P}function It(){let P=k;return P>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function $(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function at(P,w){let W=n.get(P);if(P.isVideoTexture&&tn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ot=P.image;if(ot===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(W,P,w);return}}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function wt(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ut(W,P,w);return}else P.isExternalTexture&&(W.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function mt(P,w){let W=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){ut(W,P,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function ht(P,w){let W=n.get(P);if(P.version>0&&W.__version!==P.version){Dt(W,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let St={[hs]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},Pe={[Je]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[od]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[Qp]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Gt={[n0]:i.NEVER,[gd]:i.ALWAYS,[i0]:i.LESS,[pd]:i.LEQUAL,[s0]:i.EQUAL,[md]:i.GEQUAL,[r0]:i.GREATER,[a0]:i.NOTEQUAL};function Jt(P,w){let W=w.magFilter,ot=w.minFilter;if(w.type===Cn&&w.format!==Fi&&w.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((W!==Je||ot!==Je&&ot!==Lc)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Je,ot=ot!==Je&&ot!==un&&w.mipmaps.length>0?Lc:Je),i.texParameteri(P,i.TEXTURE_WRAP_S,St[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,St[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,St[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Pe[W]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Pe[ot]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Je||w.minFilter!==od&&w.minFilter!==Mi||w.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function re(P,w){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",U),R(w));let ot=w.source,it=p.get(ot);it===void 0&&(it={},p.set(ot,it));let xt=$(w);if(xt!==P.__cacheKey){it[xt]===void 0&&(it[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[xt].usedTimes++;let yt=it[P.__cacheKey];yt!==void 0&&(it[P.__cacheKey].usedTimes--,yt.usedTimes===0&&N(w)),P.__cacheKey=xt,P.__webglTexture=it[xt].texture}return W}function J(P,w,W){return Math.floor(Math.floor(P/W)/w)}function pt(P,w,W,ot){let xt=P.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ot,w.data);else{xt.sort((Ut,F)=>Ut.start-F.start);let yt=0;for(let Ut=1;Ut<xt.length;Ut++){let F=xt[yt],K=xt[Ut],lt=F.start+F.count,dt=J(K.start,w.width,4),Tt=J(F.start,w.width,4);K.start<=lt+1&&dt===Tt&&J(K.start+K.count-1,w.width,4)===dt?F.count=Math.max(F.count,K.start+K.count-F.start):(++yt,xt[yt]=K)}xt.length=yt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,F=xt.length;Ut<F;Ut++){let K=xt[Ut],lt=Math.floor(K.start/4),dt=Math.ceil(K.count/4),Tt=lt%w.width,At=Math.floor(lt/w.width),te=dt,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At),e.texSubImage2D(i.TEXTURE_2D,0,Tt,At,te,ct,W,ot,w.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function ut(P,w,W){let ot=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ot=i.TEXTURE_3D);let it=re(P,w),xt=w.source;e.bindTexture(ot,P.__webglTexture,i.TEXTURE0+W);let yt=n.get(xt);if(xt.version!==yt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap!="undefined"&&w.image instanceof ImageBitmap)===!1){let ct=we.getPrimaries(we.workingColorSpace),fe=w.colorSpace===vs?null:we.getPrimaries(w.colorSpace),kt=w.colorSpace===vs||ct===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let nt=M(w.image,!1,s.maxTextureSize);nt=$t(w,nt);let vt=r.convert(w.format,w.colorSpace),Ut=r.convert(w.type),F=y(w.internalFormat,vt,Ut,w.normalized,w.colorSpace,w.isVideoTexture);Jt(ot,w);let K,lt=w.mipmaps,dt=w.isVideoTexture!==!0,Tt=yt.__version===void 0||it===!0,At=xt.dataReady,te=_(w,nt);if(w.isDepthTexture)F=v(w.format===Wi,w.type),Tt&&(dt?e.texStorage2D(i.TEXTURE_2D,1,F,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,vt,Ut,null));else if(w.isDataTexture)if(lt.length>0){dt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,F,lt[0].width,lt[0].height);for(let ct=0,fe=lt.length;ct<fe;ct++)K=lt[ct],dt?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,vt,Ut,K.data):e.texImage2D(i.TEXTURE_2D,ct,F,K.width,K.height,0,vt,Ut,K.data);w.generateMipmaps=!1}else dt?(Tt&&e.texStorage2D(i.TEXTURE_2D,te,F,nt.width,nt.height),At&&pt(w,nt,vt,Ut)):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,vt,Ut,nt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,F,lt[0].width,lt[0].height,nt.depth);for(let ct=0,fe=lt.length;ct<fe;ct++)if(K=lt[ct],w.format!==kn)if(vt!==null)if(dt){if(At)if(w.layerUpdates.size>0){let kt=Td(K.width,K.height,w.format,w.type);for(let Et of w.layerUpdates){let pe=K.data.subarray(Et*kt/K.data.BYTES_PER_ELEMENT,(Et+1)*kt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Et,K.width,K.height,1,vt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,vt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,F,K.width,K.height,nt.depth,0,K.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?At&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,K.width,K.height,nt.depth,vt,Ut,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,F,K.width,K.height,nt.depth,0,vt,Ut,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,F,lt[0].width,lt[0].height);for(let ct=0,fe=lt.length;ct<fe;ct++)K=lt[ct],w.format!==kn?vt!==null?dt?At&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,vt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,F,K.width,K.height,0,K.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K.width,K.height,vt,Ut,K.data):e.texImage2D(i.TEXTURE_2D,ct,F,K.width,K.height,0,vt,Ut,K.data)}else if(w.isDataArrayTexture)if(dt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,F,nt.width,nt.height,nt.depth),At)if(w.layerUpdates.size>0){let ct=Td(nt.width,nt.height,w.format,w.type);for(let fe of w.layerUpdates){let kt=nt.data.subarray(fe*ct/nt.data.BYTES_PER_ELEMENT,(fe+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,nt.width,nt.height,1,vt,Ut,kt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,nt.width,nt.height,nt.depth,0,vt,Ut,nt.data);else if(w.isData3DTexture)dt?(Tt&&e.texStorage3D(i.TEXTURE_3D,te,F,nt.width,nt.height,nt.depth),At&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,F,nt.width,nt.height,nt.depth,0,vt,Ut,nt.data);else if(w.isFramebufferTexture){if(Tt)if(dt)e.texStorage2D(i.TEXTURE_2D,te,F,nt.width,nt.height);else{let ct=nt.width,fe=nt.height;for(let kt=0;kt<te;kt++)e.texImage2D(i.TEXTURE_2D,kt,F,ct,fe,0,vt,Ut,null),ct>>=1,fe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),f.add(w),ct.onpaint=pe=>{let an=pe.changedElements;for(let di of f)an.includes(di.image)&&(di.needsUpdate=!0)},ct.requestPaint();return}let fe;try{fe=ct.getElementImageDefaultSize(nt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;ct.requestPaint();return}let kt=Math.ceil(fe.width),Et=Math.ceil(fe.height);if(kt===0||Et===0)return;(Tt||P.__width!==kt||P.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=kt,P.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:kt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&Tt){let ct=ie(lt[0]);e.texStorage2D(i.TEXTURE_2D,te,F,ct.width,ct.height)}for(let ct=0,fe=lt.length;ct<fe;ct++)K=lt[ct],dt?At&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,vt,Ut,K):e.texImage2D(i.TEXTURE_2D,ct,F,vt,Ut,K);w.generateMipmaps=!1}else if(dt){if(Tt){let ct=ie(nt);e.texStorage2D(i.TEXTURE_2D,te,F,ct.width,ct.height)}At&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,F,vt,Ut,nt);T(w)&&w.mipmapsAutoUpdate===!0&&b(ot),yt.__version=xt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Dt(P,w,W){if(w.image.length!==6)return;let ot=re(P,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);let xt=n.get(it);if(it.version!==xt.__version||ot===!0){e.activeTexture(i.TEXTURE0+W);let yt=we.getPrimaries(we.workingColorSpace),et=w.colorSpace===vs?null:we.getPrimaries(w.colorSpace),nt=w.colorSpace===vs||yt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Et=0;Et<6;Et++)!vt&&!Ut?F[Et]=M(w.image[Et],!0,s.maxCubemapSize):F[Et]=Ut?w.image[Et].image:w.image[Et],F[Et]=$t(w,F[Et]);let K=F[0],lt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),Tt=y(w.internalFormat,lt,dt,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,te=xt.__version===void 0||ot===!0,ct=it.dataReady,fe=_(w,K);Jt(i.TEXTURE_CUBE_MAP,w);let kt;if(w.isDepthTexture){if(Tt=v(w.format===Wi,w.type),te)if(At)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,K.width,K.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,K.width,K.height,0,lt,dt,null)}else if(vt){At&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Tt,K.width,K.height);for(let Et=0;Et<6;Et++){kt=F[Et].mipmaps;for(let pe=0;pe<kt.length;pe++){let an=kt[pe];w.format!==kn?lt!==null?At?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,an.width,an.height,lt,an.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,Tt,an.width,an.height,0,an.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,0,0,an.width,an.height,lt,dt,an.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe,Tt,an.width,an.height,0,lt,dt,an.data)}}}else{if(kt=w.mipmaps,At&&te){kt.length>0&&fe++;let Et=ie(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Tt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Ut){At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,F[Et].width,F[Et].height,lt,dt,F[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,F[Et].width,F[Et].height,0,lt,dt,F[Et].data);for(let pe=0;pe<kt.length;pe++){let di=kt[pe].image[Et].image;At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,di.width,di.height,lt,dt,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,Tt,di.width,di.height,0,lt,dt,di.data)}}else{At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,lt,dt,F[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,Tt,lt,dt,F[Et]);for(let pe=0;pe<kt.length;pe++){let an=kt[pe];At?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,0,0,lt,dt,an.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,pe+1,Tt,lt,dt,an.image[Et])}}}T(w)&&w.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),xt.__version=it.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function _t(P,w,W,ot,it,xt){let yt=r.convert(W.format,W.colorSpace),et=r.convert(W.type),nt=y(W.internalFormat,yt,et,W.normalized,W.colorSpace),vt=n.get(w),Ut=n.get(W);if(Ut.__renderTarget=w,!vt.__hasExternalTextures){let F=Math.max(1,w.width>>xt),K=Math.max(1,w.height>>xt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,xt,nt,F,K,w.depth,0,yt,et,null):e.texImage2D(it,xt,nt,F,K,0,yt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,it,Ut.__webglTexture,0,ze(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,it,Ut.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(P,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ot=w.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,xt=v(w.stencilBuffer,it),yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),xt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,P)}else{let ot=w.textures;for(let it=0;it<ot.length;it++){let xt=ot[it],yt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),nt=y(xt.internalFormat,yt,et,xt.normalized,xt.colorSpace);gt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ze(w),nt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ze(w),nt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,nt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(P,w,W){let ot=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let xt=ot?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||xt.width!==w.width||xt.height!==w.height)&&(xt.width=w.width,xt.height=w.height,w.depthTexture.needsUpdate=!0),ot?ht(w.depthTexture,0):at(w.depthTexture,0);let yt=it.__webglTexture,et=ze(w),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=w.depthTexture.format===Wi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,yt,0);else if(w.depthTexture.format===Wi)gt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,yt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ve(P){let w=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ot=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ot){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=ot}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ot=0;ot<6;ot++)Vt(w.__webglFramebuffer[ot],P,ot);else P.texture.mipmaps.length>0?Vt(w.__webglFramebuffer[0],P,0):Vt(w.__webglFramebuffer,P,0);else if(W){w.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ot]),w.__webglDepthbuffer[ot]===void 0)w.__webglDepthbuffer[ot]=i.createRenderbuffer(),Kt(w.__webglDepthbuffer[ot],P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Kt(w.__webglDepthbuffer,P,!1);else{let it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,w,W){let ot=n.get(P);w!==void 0&&_t(ot.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&ve(P)}function Le(P){let w=P.texture,W=n.get(P),ot=n.get(w);P.addEventListener("dispose",B),R(P);let it=P.textures,xt=P.isWebGLCubeRenderTarget===!0,yt=it.length>1;if(yt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=w.version,a.memory.textures++),xt){W.__webglFramebuffer=[];for(let et=0;et<6;et++)if(w.mipmaps.length>0){W.__webglFramebuffer[et]=[];for(let nt=0;nt<w.mipmaps.length;nt++)W.__webglFramebuffer[et][nt]=i.createFramebuffer()}else W.__webglFramebuffer[et]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[et]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(yt)for(let et=0,nt=it.length;et<nt;et++){let vt=n.get(it[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let et=0;et<it.length;et++){let nt=it[et];W.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[et]);let vt=r.convert(nt.format,nt.colorSpace),Ut=r.convert(nt.type),F=y(nt.internalFormat,vt,Ut,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),K=ze(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,F,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,W.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,w);for(let et=0;et<6;et++)if(w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)_t(W.__webglFramebuffer[et][nt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else _t(W.__webglFramebuffer[et],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);T(w)?b(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let et=0,nt=it.length;et<nt;et++){let vt=it[et],Ut=n.get(vt),F=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ut.__webglTexture),Jt(F,vt),_t(W.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+et,F,0),T(vt)&&b(F)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),Jt(et,w),w.mipmaps.length>0)for(let nt=0;nt<w.mipmaps.length;nt++)_t(W.__webglFramebuffer[nt],P,w,i.COLOR_ATTACHMENT0,et,nt);else _t(W.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,et,0);T(w)?b(et):w.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ve(P)}function H(P){let w=P.textures;for(let W=0,ot=w.length;W<ot;W++){let it=w[W];if(T(it)&&it.mipmapsAutoUpdate===!0){let xt=S(P),yt=n.get(it).__webglTexture;e.bindTexture(xt,yt),b(xt),e.unbindTexture()}}}let rn=[];function _e(P){if(P.samples>0){if(gt(P)===!1){let w=P.textures,W=P.width,ot=P.height,it=i.COLOR_BUFFER_BIT,xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(P),et=w.length>1;if(et)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ut=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,W,ot,0,0,W,ot,it,i.NEAREST),c===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&rn.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[vt]);let Ut=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ze(P){return Math.min(s.maxSamples,P.samples)}function gt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function tn(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function $t(P,w){let W=P.colorSpace,ot=P.format,it=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Ha&&W!==vs&&(we.getTransfer(W)===Ue?(ot!==kn||it!==zn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",W)),w}function ie(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=It,this.resetTextureUnits=X,this.getTextureUnits=tt,this.setTextureUnits=st,this.setTexture2D=at,this.setTexture2DArray=wt,this.setTexture3D=mt,this.setTextureCube=ht,this.rebindTextures=Se,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=gt,this.dispose=I}function NM(i,t){function e(n,s=vs){let r,a=we.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ud)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ld)return i.BYTE;if(n===cd)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===dd)return i.ALPHA;if(n===fd)return i.RGB;if(n===kn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===To||n===wo||n===Ao||n===Eo)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===To)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===To)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Gc||n===Vc||n===Hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Co||n===Zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wc||n===qc)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yc)return r.COMPRESSED_R11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jc||n===Kc||n===Qc||n===jc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===th)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ih)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ch)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hh||n===uh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hh)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fh||n===ph||n===Ro||n===mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ph)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function zM(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Md(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,M,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),f(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,b)):m.isMeshMatcapMaterial?(r(x,m),d(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?c(x,m,M,T):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===yn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===yn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=t.get(m),T=M.envMap,b=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(K0),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function c(x,m,M,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=T*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let M=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kM(i,t,e,n){let s={},r={};function a(M,T){let b=T.program;n.uniformBlockBinding(M,b,s[M.id])}function o(M,T){let b=s[M.id];b===void 0&&(d(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",x));let S=T.program;n.updateUBOMapping(M,S);let y=t.render.frame;r[M.id]!==y&&(l(M),r[M.id]=y)}function c(M){let T=i.createBuffer(),b=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(M){let T=s[M.id],b=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let y=0,v=b.length;y<v;y++){let _=b[y];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)h(_[R],y,R,S);else h(_,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,b,S){if(u(M,T,b,S)===!0){let y=M.__offset,v=M.value;if(Array.isArray(v)){let _=0;for(let R=0;R<v.length;R++){let A=v[R],U=g(A,!0);f(A,M.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,M.__data)}}function f(M,T,b){typeof M=="number"||typeof M=="boolean"?T[b]=M:M.isMatrix3?(T[b]=M.elements[0],T[b+1]=M.elements[1],T[b+2]=M.elements[2],T[b+3]=0,T[b+4]=M.elements[3],T[b+5]=M.elements[4],T[b+6]=M.elements[5],T[b+7]=0,T[b+8]=M.elements[6],T[b+9]=M.elements[7],T[b+10]=M.elements[8],T[b+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-b),b):M.toArray(T,b)}function u(M,T,b,S){let y=M.value,v=T+"_"+b;if(Array.isArray(y)){S[v]===void 0&&(S[v]=[]);let _=S[v],R=!1;for(let A=0;A<y.length;A++)p(y[A],_,A)===!0&&(R=!0);return R}return p(y,S,v)}function p(M,T,b){if(T[b]===void 0)return typeof M=="number"||typeof M=="boolean"?T[b]=M:ArrayBuffer.isView(M)?T[b]=M.slice():T[b]=M.clone(),!0;{let S=T[b];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function d(M){let T=M.uniforms,b=0,S=16;for(let v=0,_=T.length;v<_;v++){let R=Array.isArray(T[v])?T[v]:[T[v]];for(let A=0,U=R.length;A<U;A++){let B=R[A],L=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(T[v])||Array.isArray(B.value),I=b;for(let N=0,z=L.length;N<z;N++){let k=L[N],X=g(k,G),tt=b%S,st=tt%X.boundary,It=tt+st;b+=st,It!==0&&S-It<X.storage&&(b+=S-It),N===0&&(I=b),b+=X.storage}let D=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new D((b-I)/Float32Array.BYTES_PER_ELEMENT),B.__offset=I}}let y=b%S;return y>0&&(b+=S-y),M.__size=b,M.__cache={},this}function g(M,T){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(M){let T=M.target;T.removeEventListener("dispose",x),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}function VM(){return qi===null&&(qi=new ki(GM,16,16,zs,Si),qi.name="DFG_LUT",qi.minFilter=un,qi.magFilter=un,qi.wrapS=Ni,qi.wrapT=Ni,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,dx,fx,px,mx,gx,xx,vx,_x,yx,Mx,bx,Sx,Tx,wx,Ax,Ex,Cx,Rx,Ix,Px,Lx,Dx,Ux,Nx,Fx,Ox,Bx,zx,kx,Gx,Vx,Hx,Wx,qx,Xx,Yx,$x,Zx,Jx,Kx,Qx,jx,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,vv,_v,yv,Mv,bv,Sv,Tv,wv,Av,Ev,Cv,Rv,Iv,Pv,Lv,Dv,Uv,Nv,Fv,Ov,Bv,zv,kv,Gv,Vv,Hv,Wv,qv,Xv,Yv,$v,Zv,Jv,Kv,Qv,jv,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,v_,__,y_,M_,b_,S_,T_,w_,A_,E_,C_,R_,I_,P_,L_,D_,U_,me,Uo,_h,N_,b0,F_,Dd,Ct,Xi,xh,B_,V0,S0,W_,q_,H0,W0,X_,Y_,$_,ga,ry,q0,X0,Y0,$0,Z0,J0,T0,w0,A0,E0,C0,Ud,Nd,Fd,Pd,ma,$y,Zy,P0,jy,vh,rM,oM,cM,uM,fM,gM,Bd,zd,TM,CM,RM,IM,PM,k0,Lo,Ld,FM,OM,kd,Gd,BM,K0,GM,qi,Mh,Mn=nn(()=>{Id();Id();nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ix=`#ifdef USE_ALPHAHASH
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
#endif`,sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lx=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hx=`#ifdef USE_BATCHING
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
#endif`,ux=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mx=`#ifdef USE_IRIDESCENCE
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
#endif`,gx=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yx=`#ifdef USE_ANISOTROPY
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
#endif`,$x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,jx=`uniform sampler2D dfgLUT;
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
}`,tv=`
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
#endif`,ev=`#if defined( RE_IndirectDiffuse )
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
#endif`,nv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ov=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mv=`#if defined( USE_MORPHCOLORS )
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
#endif`,gv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Tv=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Av=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n_=`uniform sampler2D t2D;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform float backgroundBlurriness;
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,l_=`#if DEPTH_PACKING == 3200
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
}`,c_=`#define DISTANCE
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
}`,h_=`#define DISTANCE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 diffuse;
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
}`,x_=`#define LAMBERT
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
}`,v_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,y_=`#define MATCAP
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
}`,M_=`#define NORMAL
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
}`,b_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,T_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,A_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,C_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 color;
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
}`,D_=`uniform float rotation;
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
}`,U_=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:nx,alphahash_pars_fragment:ix,alphamap_fragment:sx,alphamap_pars_fragment:rx,alphatest_fragment:ax,alphatest_pars_fragment:ox,aomap_fragment:lx,aomap_pars_fragment:cx,batching_pars_vertex:hx,batching_vertex:ux,begin_vertex:dx,beginnormal_vertex:fx,bsdfs:px,iridescence_fragment:mx,bumpmap_pars_fragment:gx,clipping_planes_fragment:xx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:yx,color_fragment:Mx,color_pars_fragment:bx,color_pars_vertex:Sx,color_vertex:Tx,common:wx,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Ex,displacementmap_vertex:Cx,emissivemap_fragment:Rx,emissivemap_pars_fragment:Ix,colorspace_fragment:Px,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Nx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:Bx,fog_pars_vertex:zx,fog_fragment:kx,fog_pars_fragment:Gx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:qx,lights_pars_begin:Xx,lights_toon_fragment:$x,lights_toon_pars_fragment:Zx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Kx,lights_physical_fragment:Qx,lights_physical_pars_fragment:jx,lights_fragment_begin:tv,lights_fragment_maps:ev,lights_fragment_end:nv,lightprobes_pars_fragment:iv,logdepthbuf_fragment:sv,logdepthbuf_pars_fragment:rv,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:ov,map_fragment:lv,map_pars_fragment:cv,map_particle_fragment:hv,map_particle_pars_fragment:uv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:fv,morphinstance_vertex:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:xv,morphtarget_vertex:vv,normal_fragment_begin:_v,normal_fragment_maps:yv,normal_pars_fragment:Mv,normal_pars_vertex:bv,normal_vertex:Sv,normalmap_pars_fragment:Tv,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Av,clearcoat_pars_fragment:Ev,iridescence_pars_fragment:Cv,opaque_fragment:Rv,packing:Iv,premultiplied_alpha_fragment:Pv,project_vertex:Lv,dithering_fragment:Dv,dithering_pars_fragment:Uv,roughnessmap_fragment:Nv,roughnessmap_pars_fragment:Fv,shadowmap_pars_fragment:Ov,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:kv,skinbase_vertex:Gv,skinning_pars_vertex:Vv,skinning_vertex:Hv,skinnormal_vertex:Wv,specularmap_fragment:qv,specularmap_pars_fragment:Xv,tonemapping_fragment:Yv,tonemapping_pars_fragment:$v,transmission_fragment:Zv,transmission_pars_fragment:Jv,uv_pars_fragment:Kv,uv_pars_vertex:Qv,uv_vertex:jv,worldpos_vertex:t_,background_vert:e_,background_frag:n_,backgroundCube_vert:i_,backgroundCube_frag:s_,cube_vert:r_,cube_frag:a_,depth_vert:o_,depth_frag:l_,distance_vert:c_,distance_frag:h_,equirect_vert:u_,equirect_frag:d_,linedashed_vert:f_,linedashed_frag:p_,meshbasic_vert:m_,meshbasic_frag:g_,meshlambert_vert:x_,meshlambert_frag:v_,meshmatcap_vert:__,meshmatcap_frag:y_,meshnormal_vert:M_,meshnormal_frag:b_,meshphong_vert:S_,meshphong_frag:T_,meshphysical_vert:w_,meshphysical_frag:A_,meshtoon_vert:E_,meshtoon_frag:C_,points_vert:R_,points_frag:I_,shadow_vert:P_,shadow_frag:L_,sprite_vert:D_,sprite_frag:U_},Uo=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new to(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new Dn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:fr});r.uniforms.tEquirect.value=e;let a=new oe(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=un),new ua(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_h=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ua(1,10,null),this._boxMesh=new oe(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};N_=256,b0=256,F_=512,Dd=class{constructor(t){this._cubeMapGenerator=new _h(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(gh(6/r),16),N_),o=Math.min(2*a,b0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yh(a,!1,!1),n.texture.minFilter=un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=O_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===Bs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(gh(s),b0),F_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ct={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Xi={basic:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Rn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Rn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Rn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Zt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Rn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Rn([Ct.points,Ct.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Rn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Rn([Ct.common,Ct.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Rn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Rn([Ct.sprite,Ct.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Rn([Ct.common,Ct.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Rn([Ct.lights,Ct.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Xi.physical={uniforms:Rn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};xh={r:0,b:0,g:0},B_=new jt,V0=new ne;V0.set(-1,0,0,0,1,0,0,0,1);S0=256,W_=3,q_=20,H0=256,W0=16,X_=3,Y_=new O,$_=new Zt,ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _h(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,d=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor($_));let x=new ua(n,s,h);return x.position.copy(o),x.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=d,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(S0,gh(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===Bs?this._setSize(t.image.length===0?S0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=yh(t,!1,!1),n=Math.log2(t)-W_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Z_(),this._integrationMaterial=J_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/W0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-X_)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(H0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};ry={[td]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[nd]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[sd]:"AGX_TONE_MAPPING",[rd]:"NEUTRAL_TONE_MAPPING",[id]:"CUSTOM_TONE_MAPPING"};q0=new Ln,X0=new ds(1,1),Y0=new eo(1),$0=new Xa,Z0=new ic,J0=new to,T0=[],w0=[],A0=new Float32Array(16),E0=new Float32Array(9),C0=new Float32Array(4);Ud=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ay(e.type)}},Nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xy(e.type)}},Fd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pd=/(\w+)(\])?(\[|\.)?/g;ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Yy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};$y=37297,Zy=0;P0=new ne;jy={[td]:"Linear",[ed]:"Reinhard",[nd]:"Cineon",[Mo]:"ACESFilmic",[sd]:"AgX",[rd]:"Neutral",[id]:"Custom"};vh=new O;rM=/^[ \t]*#include +<([\w\d./]+)>/gm;oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cM={[_o]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};uM={[Bs]:"ENVMAP_MODE_REFRACTION"};fM={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[Zp]:"ENVMAP_BLENDING_MIX",[Jp]:"ENVMAP_BLENDING_ADD"};gM=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zd(t),e.set(t,n)),n}},zd=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};TM=0;CM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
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
}`,IM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],PM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],k0=new jt,Lo=new O,Ld=new O;FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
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

}`,kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Dn({vertexShader:FM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gd=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,d=null,g=typeof XRWebGLBinding!="undefined",x=new kd,m={},M=e.getContextAttributes(),T=null,b=null,S=[],y=[],v=new ft,_=null,R=null,A=new vn;A.viewport=new Ae;let U=new vn;U.viewport=new Ae;let B=[A,U],L=new Ec,G=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=S[$];return at===void 0&&(at=new ea,S[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=S[$];return at===void 0&&(at=new ea,S[$]=at),at.getGripSpace()},this.getHand=function($){let at=S[$];return at===void 0&&(at=new ea,S[$]=at),at.getHandSpace()};function D($){let at=y.indexOf($.inputSource);if(at===-1)return;let wt=S[at];wt!==void 0&&(wt.update($.inputSource,$.frame,l||a),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",z);for(let $=0;$<S.length;$++){let at=y[$];at!==null&&(y[$]=null,S[$].disconnect(at))}G=null,I=null,x.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(T),p=null,u=null,f=null,s=null,b=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(v.width,v.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,mt=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=M.stencil?Wi:Fi,mt=M.stencil?mr:bi);let St={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(St),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Yn(u.textureWidth,u.textureHeight,{format:kn,type:zn,depthTexture:new ds(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Yn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z($){for(let at=0;at<$.removed.length;at++){let wt=$.removed[at],mt=y.indexOf(wt);mt>=0&&(y[mt]=null,S[mt].disconnect(wt))}for(let at=0;at<$.added.length;at++){let wt=$.added[at],mt=y.indexOf(wt);if(mt===-1){for(let St=0;St<S.length;St++)if(St>=y.length){y.push(wt),mt=St;break}else if(y[St]===null){y[St]=wt,mt=St;break}if(mt===-1)break}let ht=S[mt];ht&&ht.connect(wt)}}function k($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let at=$.near,wt=$.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(wt=x.depthFar)),L.near=U.near=A.near=at,L.far=U.far=A.far=wt,(G!==L.near||I!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),G=L.near,I=L.far),L.layers.mask=$.layers.mask|6,A.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let mt=$.parent,ht=L.cameras;k(L,mt);for(let St=0;St<ht.length;St++)k(ht[St],mt);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),X($,L,mt)};function X($,at,wt){wt===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=tc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function($){return m[$]};let tt=null;function st($,at){if(h=at.getViewerPose(l||a),d=at,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let mt=!1;wt.length!==L.cameras.length&&(L.cameras.length=0,mt=!0);for(let Gt=0;Gt<wt.length;Gt++){let Jt=wt[Gt],re=null;if(p!==null)re=p.getViewport(Jt);else{let pt=f.getViewSubImage(u,Jt);re=pt.viewport,Gt===0&&(t.setRenderTargetTextures(b,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(b))}let J=B[Gt];J===void 0&&(J=new vn,J.layers.enable(Gt),J.viewport=new Ae,B[Gt]=J),J.matrix.fromArray(Jt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Jt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(re.x,re.y,re.width,re.height),Gt===0&&(L.matrix.copy(J.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),mt===!0&&L.cameras.push(J)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let Gt=f.getDepthInformation(wt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(Gt,s.renderState)}if(ht&&ht.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let Gt=0;Gt<wt.length;Gt++){let Jt=wt[Gt].camera;if(Jt){let re=m[Jt];re||(re=new no,m[Jt]=re);let J=f.getCameraImage(Jt);re.sourceTexture=J}}}}for(let wt=0;wt<S.length;wt++){let mt=y[wt],ht=S[wt];mt!==null&&ht!==void 0&&ht.update(mt,at,l||a)}tt&&tt($,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),d=null}let It=new G0;It.setAnimationLoop(st),this.setAnimationLoop=function($){tt=$},this.dispose=function(){}}},BM=new jt,K0=new ne;K0.set(-1,0,0,0,1,0,0,0,1);GM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;Mh=class{constructor(t={}){let{canvas:e=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=zn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=p,x=new Set([zc,Bc,Oc]),m=new Set([zn,bi,pa,mr,Uc,Nc]),M=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,v=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,B=null,L=null,G=null,I=null;this._outputColorSpace=ln;let D=0,N=0,z=null,k=-1,X=null,tt=new Ae,st=new Ae,It=null,$=new Zt(0),at=0,wt=e.width,mt=e.height,ht=1,St=null,Pe=null,Gt=new Ae(0,0,wt,mt),Jt=new Ae(0,0,wt,mt),re=!1,J=new Ps,pt=new sc,ut=!1,Dt=!1,_t=new jt,Kt=new O,Vt=new Ae,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Le(){return z===null?ht:1}let H=n;function rn(E,V){return e.getContext(E,V)}let _e,ze,gt,tn,$t,ie,P,w,W,ot,it,xt,yt,et,nt,vt,Ut,F,K,lt,dt,Tt,At;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),H===null){let V="webgl2";if(H=rn(V,E),H===null)throw rn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(E){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Qt("WebGLRenderer: "+E.message),E}function te(){_e=new j_(H),_e.init(),dt=new NM(H,_e),ze=new V_(H,_e,t,dt),gt=new DM(H,_e),ze.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),L=H.createFramebuffer(),G=H.createFramebuffer(),I=H.createFramebuffer(),tn=new ny(H),$t=new _M,ie=new UM(H,_e,gt,$t,ze,dt,tn),P=new Q_(A),w=new ex(H),Tt=new k_(H,w),W=new ty(H,w,tn,Tt),ot=new sy(H,W,w,Tt,tn),F=new iy(H,ze,ie),nt=new H_($t),it=new vM(A,P,_e,ze,Tt,nt),xt=new zM(A,$t),yt=new MM,et=new EM(_e),Ut=new z_(A,P,gt,ot,d,c),vt=new LM(A,ot,ze),At=new kM(H,tn,ze,gt),K=new G_(H,_e,tn),lt=new ey(H,_e,tn),tn.programs=it.programs,A.capabilities=ze,A.extensions=_e,A.properties=$t,A.renderLists=yt,A.shadowMap=vt,A.state=gt,A.info=tn}g!==zn&&(R=new ay(g,e.width,e.height,o,s,r));let ct=new Gd(A,H);this.xr=ct,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=_e.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=_e.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(E){E===void 0||E===ht||(ht=E,this.setSize(wt,mt,!1))},this.getSize=function(E){return E.set(wt,mt)},this.setSize=function(E,V,Z=!0){if(ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=E,mt=V,e.width=Math.floor(E*ht),e.height=Math.floor(V*ht),Z===!0&&(e.style.width=E+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(wt*ht,mt*ht).floor()},this.setDrawingBufferSize=function(E,V,Z){wt=E,mt=V,ht=Z,e.width=Math.floor(E*Z),e.height=Math.floor(V*Z),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(g===zn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(tt)},this.getViewport=function(E){return E.copy(Gt)},this.setViewport=function(E,V,Z,q){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,V,Z,q),gt.viewport(tt.copy(Gt).multiplyScalar(Le()).round())},this.getScissor=function(E){return E.copy(Jt)},this.setScissor=function(E,V,Z,q){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,V,Z,q),gt.scissor(st.copy(Jt).multiplyScalar(Le()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){gt.setScissorTest(re=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Pe=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,Z=!0){let q=0;if(E){let Y=!1;if(z!==null){let Mt=z.texture.format;Y=x.has(Mt)}if(Y){let Mt=z.texture.type,Nt=m.has(Mt),bt=Ut.getClearColor(),Pt=Ut.getClearAlpha(),Wt=bt.r,ee=bt.g,Te=bt.b;Nt?(M[0]=Wt,M[1]=ee,M[2]=Te,M[3]=Pt,H.clearBufferuiv(H.COLOR,0,M)):(T[0]=Wt,T[1]=ee,T[2]=Te,T[3]=Pt,H.clearBufferiv(H.COLOR,0,T))}else q|=H.COLOR_BUFFER_BIT}V&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),R!==null&&R.dispose(),Ut.dispose(),yt.dispose(),et.dispose(),ie.dispose(),$t.dispose(),P.dispose(),ot.dispose(),W.dispose(),Tt.dispose(),At.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Rf),ct.removeEventListener("sessionend",If),js.stop()};function fe(E){E.preventDefault(),vd("WebGLRenderer: Context Lost."),U=!0}function kt(){vd("WebGLRenderer: Context Restored."),U=!1;let E=tn.autoReset,V=vt.enabled,Z=vt.autoUpdate,q=vt.needsUpdate,Y=vt.type;te(),tn.autoReset=E,vt.enabled=V,vt.autoUpdate=Z,vt.needsUpdate=q,vt.type=Y}function Et(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let V=E.target;V.removeEventListener("dispose",pe),an(V)}function an(E){di(E),$t.remove(E)}function di(E){let V=$t.get(E).programs;V!==void 0&&(V.forEach(function(Z){it.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Z,q,Y,Mt){V===null&&(V=ve);let Nt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,bt=Pg(E,V,Z,q,Y);gt.setMaterial(q,Nt);let Pt=Z.index,Wt=1;if(q.wireframe===!0){if(Pt=W.getWireframeAttribute(Z),Pt===void 0)return;Wt=2}let ee=Z.drawRange,Te=Z.attributes.position,Bt=ee.start*Wt,ye=(ee.start+ee.count)*Wt;Mt!==null&&(Bt=Math.max(Bt,Mt.start*Wt),ye=Math.min(ye,(Mt.start+Mt.count)*Wt)),Pt!==null?(Bt=Math.max(Bt,0),ye=Math.min(ye,Pt.count)):Te!=null&&(Bt=Math.max(Bt,0),ye=Math.min(ye,Te.count));let en=ye-Bt;if(en<0||en===1/0)return;Tt.setup(Y,q,bt,Z,Pt);let He,ke=K;if(Pt!==null&&(He=w.get(Pt),ke=lt,ke.setIndex(He)),Y.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*Le()),ke.setMode(H.LINES)):ke.setMode(H.TRIANGLES);else if(Y.isLine){let Tn=q.linewidth;Tn===void 0&&(Tn=1),gt.setLineWidth(Tn*Le()),Y.isLineSegments?ke.setMode(H.LINES):Y.isLineLoop?ke.setMode(H.LINE_LOOP):ke.setMode(H.LINE_STRIP)}else Y.isPoints?ke.setMode(H.POINTS):Y.isSprite&&ke.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))ke.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Tn=Y._multiDrawStarts,Ft=Y._multiDrawCounts,Pn=Y._multiDrawCount,De=Pt?w.get(Pt).bytesPerElement:1,tr=$t.get(q).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)tr.setValue(H,"_gl_DrawID",wn),ke.render(Tn[wn]/De,Ft[wn])}else if(Y.isInstancedMesh)ke.renderInstances(Bt,en,Y.count);else if(Z.isInstancedBufferGeometry){let Tn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ft=Math.min(Z.instanceCount,Tn);ke.renderInstances(Bt,en,Ft)}else ke.render(Bt,en)};function Cf(E,V,Z,q){B!==null&&E.isNodeMaterial&&B.setObject(q,E),ut===!0&&nt.setState(E,Z,!1),E.transparent===!0&&E.side===Un&&E.forceSinglePass===!1?(E.side=yn,E.needsUpdate=!0,Ra(E,V,q),E.side=Os,E.needsUpdate=!0,Ra(E,V,q),E.side=Un):Ra(E,V,q)}this.compile=function(E,V,Z=null){Z===null&&(Z=E),B!==null&&B.renderStart(E,V,Z),y=et.get(Z),y.init(V),_.push(y),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(V.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),Dt=this.localClippingEnabled,ut=nt.init(this.clippingPlanes,Dt),ut===!0&&nt.setGlobalState(this.clippingPlanes,V),B!==null&&vt.render(y.state.shadowsArray,Z,V);let q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Mt=Y.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let bt=Mt[Nt];Cf(bt,Z,V,Y),q.add(bt)}else Cf(Mt,Z,V,Y),q.add(Mt)}),y=_.pop(),B!==null&&B.renderEnd(),q},this.compileAsync=function(E,V,Z=null){let q=this.compile(E,V,Z);return new Promise(Y=>{function Mt(){if(q.forEach(function(Nt){let Pt=$t.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&q.delete(Nt)}),q.size===0){Y(E);return}setTimeout(Mt,10)}_e.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let su=null;function Rg(E){su&&su(E)}function Rf(){js.stop()}function If(){js.start()}let js=new G0;js.setAnimationLoop(Rg),typeof self!="undefined"&&js.setContext(self),this.setAnimationLoop=function(E){su=E,ct.setAnimationLoop(E),E===null?js.stop():js.start()},ct.addEventListener("sessionstart",Rf),ct.addEventListener("sessionend",If),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(E,V);let Z=ct.enabled===!0&&ct.isPresenting===!0,q=R!==null&&(z===null||Z)&&R.begin(A,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,V,z),y=et.get(E,_.length),y.init(V),y.state.textureUnits=ie.getTextureUnits(),_.push(y),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?pt.setFromArrayCamera(V):J.setFromProjectionMatrix(_t,ei,V.reversedDepth),Dt=this.localClippingEnabled,ut=nt.init(this.clippingPlanes,Dt),S=yt.get(E,v.length),S.init(),v.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();Nt!==null&&ru(Nt,V,-1/0,A.sortObjects)}ru(E,V,0,A.sortObjects),S.finish(),B!==null&&B.updateLights(y.state.lightsArray),A.sortObjects===!0&&S.sort(St,Pe),Se=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Se&&Ut.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&nt.beginShadows();let Y=y.state.shadowsArray;if(vt.render(Y,E,V),ut===!0&&nt.endShadows(),(q&&R.hasRenderPass())===!1){let Nt=S.opaque,bt=S.transmissive;if(y.setupLights(),V.isArrayCamera){let Pt=V.cameras;if(bt.length>0)for(let Wt=0,ee=Pt.length;Wt<ee;Wt++){let Te=Pt[Wt];Lf(Nt,bt,E,Te)}Se&&Ut.render(E);for(let Wt=0,ee=Pt.length;Wt<ee;Wt++){let Te=Pt[Wt];Pf(S,E,Te,Te.viewport)}}else bt.length>0&&Lf(Nt,bt,E,V),Se&&Ut.render(E),Pf(S,E,V)}z!==null&&N===0&&(ie.updateMultisampleRenderTarget(z),ie.updateRenderTargetMipmap(z)),q&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,V),Tt.resetDefaultState(),k=-1,X=null,_.pop(),_.length>0?(y=_[_.length-1],ie.setTextureUnits(y.state.textureUnits),ut===!0&&nt.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,B!==null&&B.renderEnd()};function ru(E,V,Z,q){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Nt=V.isArrayCamera?pt:J;if(!E.frustumCulled||E.intersectsFrustum(Nt)){q&&Vt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(_t);let bt=ot.update(E),Pt=E.material;Pt.visible&&S.push(E,bt,Pt,Z,Vt.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=V.isArrayCamera?pt:J;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let bt=ot.update(E),Pt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Vt.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Vt.copy(bt.boundingSphere.center)),Vt.applyMatrix4(E.matrixWorld).applyMatrix4(_t)),Array.isArray(Pt)){let Wt=bt.groups;for(let ee=0,Te=Wt.length;ee<Te;ee++){let Bt=Wt[ee],ye=Pt[Bt.materialIndex];ye&&ye.visible&&S.push(E,bt,ye,Z,Vt.z,Bt,V)}}else Pt.visible&&S.push(E,bt,Pt,Z,Vt.z,null,V)}}}let Mt=E.children;for(let Nt=0,bt=Mt.length;Nt<bt;Nt++)ru(Mt[Nt],V,Z,q)}function Pf(E,V,Z,q){let{opaque:Y,transmissive:Mt,transparent:Nt}=E;y.setupLightsView(Z),ut===!0&&nt.setGlobalState(A.clippingPlanes,Z),q&&gt.viewport(tt.copy(q)),Y.length>0&&ll(Y,V,Z),Mt.length>0&&ll(Mt,V,Z),Nt.length>0&&ll(Nt,V,Z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Lf(E,V,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[q.id]===void 0){let Bt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[q.id]=new Yn(1,1,{generateMipmaps:!0,type:Bt?Si:zn,minFilter:Mi,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Mt=y.state.transmissionRenderTarget[q.id],Nt=q.viewport||tt;Mt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),Pt=A.getActiveCubeFace(),Wt=A.getActiveMipmapLevel();A.setRenderTarget(Mt),A.getClearColor($),at=A.getClearAlpha(),at<1&&A.setClearColor(16777215,.5),A.clear(),Se&&Ut.render(Z);let ee=A.toneMapping;A.toneMapping=Hi;let Te=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),y.setupLightsView(q),ut===!0&&nt.setGlobalState(A.clippingPlanes,q),ll(E,Z,q),ie.updateMultisampleRenderTarget(Mt),ie.updateRenderTargetMipmap(Mt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ye=0,en=V.length;ye<en;ye++){let He=V[ye],{object:ke,geometry:Tn,material:Ft,group:Pn}=He;if(Ft.side===Un&&ke.layers.test(q.layers)){let De=Ft.side;Ft.side=yn,Ft.needsUpdate=!0,Df(ke,Z,q,Tn,Ft,Pn),Ft.side=De,Ft.needsUpdate=!0,Bt=!0}}Bt===!0&&(ie.updateMultisampleRenderTarget(Mt),ie.updateRenderTargetMipmap(Mt))}A.setRenderTarget(bt,Pt,Wt),A.setClearColor($,at),Te!==void 0&&(q.viewport=Te),A.toneMapping=ee}function ll(E,V,Z){let q=V.isScene===!0?V.overrideMaterial:null;for(let Y=0,Mt=E.length;Y<Mt;Y++){let Nt=E[Y],{object:bt,geometry:Pt,group:Wt}=Nt,ee=Nt.material;ee.allowOverride===!0&&q!==null&&(ee=q),bt.layers.test(Z.layers)&&Df(bt,V,Z,Pt,ee,Wt)}}function Df(E,V,Z,q,Y,Mt){B!==null&&Y.isNodeMaterial&&B.setObject(E,Y),E.onBeforeRender(A,V,Z,q,Y,Mt),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,V,Z,q,E,Mt),Y.transparent===!0&&Y.side===Un&&Y.forceSinglePass===!1?(Y.side=yn,Y.needsUpdate=!0,A.renderBufferDirect(Z,V,q,Y,E,Mt),Y.side=Os,Y.needsUpdate=!0,A.renderBufferDirect(Z,V,q,Y,E,Mt),Y.side=Un):A.renderBufferDirect(Z,V,q,Y,E,Mt),E.onAfterRender(A,V,Z,q,Y,Mt)}function Uf(E){let V=0;for(let Z of E)Z.texture!==null&&V++;return V}function Ra(E,V,Z){V.isScene!==!0&&(V=ve);let q=$t.get(E),Y=y.state.lights,Mt=y.state.shadowsArray,Nt=Y.state.version,bt=it.getParameters(E,Y.state,Mt,V,Z,y.state.lightProbeGridArray),Pt=it.getProgramCacheKey(bt),Wt=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;let ee=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=P.get(E.envMap||q.environment,ee),q.envMapRotation=q.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",pe),Wt=new Map,q.programs=Wt,q.programVariants=new Map);let Te=Wt.get(Pt);if(Te!==void 0){if(q.currentProgram===Te&&q.lightsStateVersion===Nt)return Ff(E,bt),Te}else bt.uniforms=it.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Z,bt),E.onBeforeCompile(bt,A),Te=it.acquireProgram(bt,Pt),Wt.set(Pt,Te),q.uniforms=bt.uniforms;let Bt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=nt.uniform),Ff(E,bt),q.needsLights=Dg(E),q.lightsStateVersion=Nt,q.needsLights&&(Bt.ambientLightColor.value=Y.state.ambient,Bt.sunLights.value=Y.state.sun,Bt.sunLightShadows.value=Y.state.sunShadow,Bt.directionalLights.value=Y.state.directional,Bt.directionalLightShadows.value=Y.state.directionalShadow,Bt.spotLights.value=Y.state.spot,Bt.spotLightShadows.value=Y.state.spotShadow,Bt.rectAreaLights.value=Y.state.rectArea,Bt.ltc_1.value=Y.state.rectAreaLTC1,Bt.ltc_2.value=Y.state.rectAreaLTC2,Bt.pointLights.value=Y.state.point,Bt.pointLightShadows.value=Y.state.pointShadow,Bt.hemisphereLights.value=Y.state.hemi,Bt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Bt.sunShadowCascade.value=Y.state.sunShadowCascade,Bt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Bt.spotLightMatrix.value=Y.state.spotLightMatrix,Bt.spotLightMap.value=Y.state.spotLightMap,Bt.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Uf(y.state.lightProbeGridArray),q.currentProgram=Te,q.uniformsList=null,Te}function Ig(E,V,Z,q,Y){let Mt=$t.get(E),Nt=Mt.currentProgram.id+","+q+","+Y,bt=Mt.programVariants.get(Nt);return bt===void 0?(bt=Ra(E,V,Z),Mt.programVariants.set(Nt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=q,Mt.toneMapping=Y),bt}function Nf(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=ma.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Ff(E,V){let Z=$t.get(E);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Pg(E,V,Z,q,Y){V.isScene!==!0&&(V=ve),ie.resetTextureUnits();let Mt=V.fog,Nt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,bt=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:we.workingColorSpace,Pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Wt=P.get(q.envMap||Nt,Pt),ee=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Te=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!Z.morphAttributes.position,ye=!!Z.morphAttributes.normal,en=!!Z.morphAttributes.color,He=Hi;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(He=A.toneMapping);let ke=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tn=ke!==void 0?ke.length:0,Ft=$t.get(q),Pn=y.state.lights;if(ut===!0&&(Dt===!0||E!==X)){let qe=E===X&&q.id===k;nt.setState(q,E,qe)}let De=!1,tr=!1;q.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Pn.state.version||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==Wt||q.fog===!0&&Ft.fog!==Mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==nt.numPlanes||Ft.numIntersection!==nt.numIntersection)||Ft.vertexAlphas!==ee||Ft.vertexTangents!==Te||Ft.morphTargets!==Bt||Ft.morphNormals!==ye||Ft.morphColors!==en||Ft.morphTargetsCount!==Tn||Ft.numLightProbeGrids!==Uf(y.state.lightProbeGridArray)?De=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==He)&&(tr=!0):(De=!0,Ft.__version=q.version);let wn=Ft.currentProgram;(De===!0||tr===!0)&&(wn=tr===!0?Ig(q,V,Y,bt,He):Ra(q,V,Y),B&&q.isNodeMaterial&&B.onUpdateProgram(q,wn,Ft));let cl=!1,Ss=!1,er=!1,Ie=wn.getUniforms(),xn=Ft.uniforms;if(gt.useProgram(wn.program)&&(cl=!0,Ss=!0,er=!0),q.id!==k&&(k=q.id,Ss=!0),cl||X!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ie.setValue(H,"projectionMatrix",E.projectionMatrix),Ie.setValue(H,"viewMatrix",E.matrixWorldInverse);let hn=Ie.map.cameraPosition;hn!==void 0&&hn.setValue(H,Kt.setFromMatrixPosition(E.matrixWorld)),ze.logarithmicDepthBuffer&&Ie.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ie.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,Ss=!0,er=!0)}if(Ft.needsLights&&(Pn.state.sunShadowMap.length>0&&Ie.setValue(H,"sunShadowMap",Pn.state.sunShadowMap,ie),Pn.state.directionalShadowMap.length>0&&Ie.setValue(H,"directionalShadowMap",Pn.state.directionalShadowMap,ie),Pn.state.spotShadowMap.length>0&&Ie.setValue(H,"spotShadowMap",Pn.state.spotShadowMap,ie),Pn.state.pointShadowMap.length>0&&Ie.setValue(H,"pointShadowMap",Pn.state.pointShadowMap,ie)),Y.isSkinnedMesh){Ie.setOptional(H,Y,"bindMatrix"),Ie.setOptional(H,Y,"bindMatrixInverse");let qe=Y.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ie.setValue(H,"boneTexture",qe.boneTexture,ie))}Y.isBatchedMesh&&(Ie.setOptional(H,Y,"batchingTexture"),Ie.setValue(H,"batchingTexture",Y._matricesTexture,ie),Ie.setOptional(H,Y,"batchingIdTexture"),Ie.setValue(H,"batchingIdTexture",Y._indirectTexture,ie),Ie.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ie.setValue(H,"batchingColorTexture",Y._colorsTexture,ie));let fi=Z.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&F.update(Y,Z,wn),(Ss||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,Ie.setValue(H,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(xn.envMapIntensity.value=V.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=VM()),Ss){if(Ie.setValue(H,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&Lg(xn,er),Mt&&q.fog===!0&&xt.refreshFogUniforms(xn,Mt),xt.refreshMaterialUniforms(xn,q,ht,mt,y.state.transmissionRenderTarget[E.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let qe=b,hn=0;for(let Li of y.state.lightProbeGridArray)Li.texture!==null&&(qe.textures[hn]=Li.texture,qe.min[hn]=Li.boundingBox.min,qe.max[hn]=Li.boundingBox.max,qe.resolution[hn]=Li.resolution,qe.intensity[hn]=Li.intensity,hn++);for(let Li in qe)qe[Li].length=hn;xn.probesSH.value=qe.textures,xn.probesMin.value=qe.min,xn.probesMax.value=qe.max,xn.probesResolution.value=qe.resolution,xn.probesIntensity.value=qe.intensity}ma.upload(H,Nf(Ft),xn,ie)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ma.upload(H,Nf(Ft),xn,ie),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ie.setValue(H,"center",Y.center),Ie.setValue(H,"modelViewMatrix",Y.modelViewMatrix),Ie.setValue(H,"normalMatrix",Y.normalMatrix),Ie.setValue(H,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let qe=q.uniformsGroups;for(let hn=0,Li=qe.length;hn<Li;hn++){let Bf=qe[hn];At.update(Bf,wn),At.bind(Bf,wn)}}return wn}function Lg(E,V){E.ambientLightColor.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function Dg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,V,Z){let q=$t.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=V,$t.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let Z=$t.get(E);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,Z=0){z=E,D=V,N=Z;let q=null,Y=!1,Mt=!1;if(E){let bt=$t.get(E);if(bt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(H.FRAMEBUFFER,bt.__webglFramebuffer),tt.copy(E.viewport),st.copy(E.scissor),It=E.scissorTest,gt.viewport(tt),gt.scissor(st),gt.setScissorTest(It),k=-1;return}else if(bt.__webglFramebuffer===void 0)ie.setupRenderTarget(E);else if(bt.__hasExternalTextures)ie.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ee=E.depthTexture;if(bt.__boundDepthTexture!==ee){if(ee!==null&&$t.has(ee)&&(E.width!==ee.image.width||E.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);let Wt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?q=Wt[V][Z]:q=Wt[V],Y=!0):E.samples>0&&ie.useMultisampledRTT(E)===!1?q=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?q=Wt[Z]:q=Wt,tt.copy(E.viewport),st.copy(E.scissor),It=E.scissorTest}else tt.copy(Gt).multiplyScalar(ht).round(),st.copy(Jt).multiplyScalar(ht).round(),It=re;if(Z!==0&&(q=L),gt.bindFramebuffer(H.FRAMEBUFFER,q)&&gt.drawBuffers(E,q),gt.viewport(tt),gt.scissor(st),gt.setScissorTest(It),Y){let bt=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,Z)}else if(Mt){let bt=V;for(let Pt=0;Pt<E.textures.length;Pt++){let Wt=$t.get(E.textures[Pt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pt,Wt.__webglTexture,Z,bt)}}else if(E!==null&&Z!==0){let bt=$t.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,Z)}k=-1};function Of(E){let V=$t.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=ze.textureFormatReadable(E.format),V.__typeReadable=ze.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,Z,q,Y,Mt,Nt,bt=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Wt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Pt);try{let ee=E.textures[bt],Te=ee.format,Bt=ee.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let ye=Of(ee);if(ye.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-q&&Z>=0&&Z<=E.height-Y&&H.readPixels(V,Z,q,Y,dt.convert(Te),dt.convert(Bt),Mt)}finally{gt.bindFramebuffer(H.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,V,Z,q,Y,Mt,Nt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(V>=0&&V<=E.width-q&&Z>=0&&Z<=E.height-Y){let Wt=gt.getBoundFramebuffer(H.READ_FRAMEBUFFER);gt.bindFramebuffer(H.READ_FRAMEBUFFER,Pt);let ee=E.textures[bt],Te=ee.format,Bt=ee.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+bt);let ye=Of(ee);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,en),H.bufferData(H.PIXEL_PACK_BUFFER,Mt.byteLength,H.STREAM_READ),H.readPixels(V,Z,q,Y,dt.convert(Te),dt.convert(Bt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(H.READ_FRAMEBUFFER,Wt);let He=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await h0(H,He,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,en),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Mt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(en),H.deleteSync(He),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(E.image.width*q),Mt=Math.floor(E.image.height*q),Nt=V!==null?V.x:0,bt=V!==null?V.y:0;ie.setTexture2D(E,0),gt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Nt,bt,Y,Mt),gt.unbindTexture()},this.copyTextureToTexture=function(E,V,Z=null,q=null,Y=0,Mt=0){let Nt,bt,Pt,Wt,ee,Te,Bt,ye,en,He=E.isCompressedTexture?E.mipmaps[Mt]:E.image;if(Z!==null)Nt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Pt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,ee=Z.min.y,Te=Z.isBox3?Z.min.z:0;else{let Ie=Math.pow(2,-Y);Nt=Math.floor(E.width*Ie),bt=Math.floor(E.height*Ie),E.isDataArrayTexture?Pt=He.depth:E.isData3DTexture?Pt=Math.floor(He.depth*Ie):Pt=1,Wt=0,ee=0,Te=0}q!==null?(Bt=q.x,ye=q.y,en=q.z):(Bt=0,ye=0,en=0);let ke=dt.convert(V.format),Tn=dt.convert(V.type),Ft;V.isData3DTexture?(ie.setTexture3D(V,0),Ft=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ie.setTexture2DArray(V,0),Ft=H.TEXTURE_2D_ARRAY):(ie.setTexture2D(V,0),Ft=H.TEXTURE_2D),gt.activeTexture(H.TEXTURE0),gt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),gt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),gt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=gt.getParameter(H.UNPACK_ROW_LENGTH),De=gt.getParameter(H.UNPACK_IMAGE_HEIGHT),tr=gt.getParameter(H.UNPACK_SKIP_PIXELS),wn=gt.getParameter(H.UNPACK_SKIP_ROWS),cl=gt.getParameter(H.UNPACK_SKIP_IMAGES);gt.pixelStorei(H.UNPACK_ROW_LENGTH,He.width),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,He.height),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),gt.pixelStorei(H.UNPACK_SKIP_ROWS,ee),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,Te);let Ss=E.isDataArrayTexture||E.isData3DTexture,er=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let Ie=$t.get(E),xn=$t.get(V),fi=$t.get(Ie.__renderTarget),qe=$t.get(xn.__renderTarget);gt.bindFramebuffer(H.READ_FRAMEBUFFER,fi.__webglFramebuffer),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let hn=0;hn<Pt;hn++)Ss&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,Y,Te+hn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,Mt,en+hn)),H.blitFramebuffer(Wt,ee,Wt+Nt,ee+bt,Bt,ye,Bt+Nt,ye+bt,H.DEPTH_BUFFER_BIT,H.NEAREST);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||$t.has(E)){let Ie=$t.get(E),xn=$t.get(V);gt.bindFramebuffer(H.READ_FRAMEBUFFER,G),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,I);for(let fi=0;fi<Pt;fi++)Ss?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ie.__webglTexture,Y,Te+fi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ie.__webglTexture,Y),er?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xn.__webglTexture,Mt,en+fi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xn.__webglTexture,Mt),Y!==0?H.blitFramebuffer(Wt,ee,Wt+Nt,ee+bt,Bt,ye,Bt+Nt,ye+bt,H.COLOR_BUFFER_BIT,H.NEAREST):er?H.copyTexSubImage3D(Ft,Mt,Bt,ye,en+fi,Wt,ee,Nt,bt):H.copyTexSubImage2D(Ft,Mt,Bt,ye,Wt,ee,Nt,bt);gt.bindFramebuffer(H.READ_FRAMEBUFFER,null),gt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else er?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ft,Mt,Bt,ye,en,Nt,bt,Pt,ke,Tn,He.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ft,Mt,Bt,ye,en,He.width,He.height,Pt,ke,He.data):H.texSubImage3D(Ft,Mt,Bt,ye,en,Nt,bt,Pt,ke,Tn,He):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Mt,Bt,ye,Nt,bt,ke,Tn,He.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Mt,Bt,ye,He.width,He.height,ke,He.data):H.texSubImage2D(H.TEXTURE_2D,Mt,Bt,ye,Nt,bt,ke,Tn,He);gt.pixelStorei(H.UNPACK_ROW_LENGTH,Pn),gt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De),gt.pixelStorei(H.UNPACK_SKIP_PIXELS,tr),gt.pixelStorei(H.UNPACK_SKIP_ROWS,wn),gt.pixelStorei(H.UNPACK_SKIP_IMAGES,cl),Mt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ft),gt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ie.setTextureCube(E,0):E.isData3DTexture?ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ie.setTexture2DArray(E,0):ie.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){D=0,N=0,z=null,gt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}}});var vr,Q0,Th,No=nn(()=>{vr=i=>{let t=i>>>0||1,e=()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296};return e.i=n=>Math.floor(e()*n),e.r=(n,s)=>n+e()*(s-n),e},Q0={s:[10,8],m:[13,9],l:[16,11]},Th=class{constructor(t,e="m"){for(let n=0;this.seed=t+n*100003,this.size=e,this.build(vr(t*7919+n),e),!(!!this.whole()&&(this.solids(),this.grid(),this.fl=new Map,this.sound()));n++);this.seed=t}build(t,e){let[n,s]=Q0[e]||Q0.m;this.W=n,this.D=s;let r=n*s,a=this.room=new Int16Array(r).fill(-1),o=(y,v)=>v*n+y,c=y=>r-1-y;this.R=t,this.rooms=[];let l=(y,v,_,R)=>{let A=[];for(let B=v;B<v+R;B++)for(let L=y;L<y+_;L++){if(L<0||B<0||L>=n||B>=s)return!1;A.push(o(L,B))}if(A.some(B=>a[B]>=0))return!1;let U=this.rooms.length;return A.forEach(B=>{a[B]=U}),this.rooms.push({x:y,y:v,w:_,h:R,l:A}),!0},h=n%2?3:2,f=s%2?3:2;l(0,t.i(s-2),2,2);{let y=this.rooms[0];l(n-y.x-y.w,s-y.y-y.h,y.w,y.h)}l((n-h)/2,(s-f)/2,h,f);for(let y=0,v=0;y<160&&v<n*s/26;y++){let _=2+t.i(2),R=2+t.i(2),A=t.i(n-_+1),U=t.i(s-R+1),B=n-A-_,L=s-U-R,G=(I,D,N,z)=>{for(let k=D-1;k<=D+z;k++)for(let X=I-1;X<=I+N;X++)if(X>=0&&k>=0&&X<n&&k<s&&a[o(X,k)]>=0)return!0;return!1};Math.abs(A-B)<=_&&Math.abs(U-L)<=R||G(A,U,_,R)||l(A,U,_,R)&&(l(B,L,_,R),v++)}let u=this.ex=Array.from({length:s},()=>new Uint8Array(n+1).fill(1)),p=this.ey=Array.from({length:s+1},()=>new Uint8Array(n).fill(1)),d=[];for(let y=0;y<s;y++)for(let v=0;v<n;v++)v+1<n&&d.push([o(v,y),o(v+1,y)]),y+1<s&&d.push([o(v,y),o(v,y+1)]);let g=(y,v,_)=>{y>v&&([y,v]=[v,y]);let R=y%n,A=y/n|0;v===y+1?u[A][R+1]=_:p[A+1][R]=_},x=(y,v,_)=>{g(y,v,_),g(c(y),c(v),_)},m=Int32Array.from({length:r},(y,v)=>v),M=y=>{for(;m[y]!==y;)y=m[y]=m[m[y]];return y};for(let[y,v]of d)a[y]>=0&&a[y]===a[v]&&(g(y,v,0),m[M(y)]=M(v));for(let y=d.length-1;y>0;y--){let v=t.i(y+1);[d[y],d[v]]=[d[v],d[y]]}let T={},b=(y,v)=>a[y]<0&&a[v]<0?0:2,S=(y,v)=>{for(let _ of[y,v])a[_]>=0&&(T[a[_]]=(T[a[_]]||0)+1)};for(let[y,v]of d)a[y]>=0&&a[y]===a[v]||M(y)!==M(v)&&(x(y,v,b(y,v)),m[M(y)]=M(v),m[M(c(y))]=M(c(v)),S(y,v),S(c(y),c(v)));for(let[y,v]of d){if(a[y]>=0&&a[y]===a[v])continue;let _=b(y,v),R=_===2?Math.max(a[y]>=0?0:9,0)||Math.min(...[y,v].filter(A=>a[A]>=0).map(A=>T[a[A]]||0)):0;(_===2?R<3&&t()<.5:t()<.24)&&(x(y,v,_),_===2&&(S(y,v),S(c(y),c(v))))}}whole(){return this.flood(0).every(e=>e<999)&&this.rooms.length>=5}sound(){if(this.spawns.some(s=>s.length<4))return!1;let t=this.field(...this.spawns[0][0]),e=this.gw,n=0;for(let s=0;s<t.length;s++)this.gf[s]&&t[s]===9999&&n++;if(n>6)return!1;for(let s=0;s<this.W*this.D;s++){let r=s%this.W*6,a=(s/this.W|0)*6,o=!1;for(let c=0;c<6&&!o;c++)for(let l=0;l<6;l++)if(t[(a+c)*e+r+l]<9999){o=!0;break}if(!o)return!1}return!0}gate(t,e){let n=this.W;t>e&&([t,e]=[e,t]);let s=t%n,r=t/n|0;return e===t+1&&s+1<n?this.ex[r][s+1]:e===t+n?this.ey[r+1][s]:1}next(t){let e=this.W,n=t%e,s=t/e|0,r=[];return n>0&&this.ex[s][n]!==1&&r.push(t-1),n+1<e&&this.ex[s][n+1]!==1&&r.push(t+1),s>0&&this.ey[s][n]!==1&&r.push(t-e),s+1<this.D&&this.ey[s+1][n]!==1&&r.push(t+e),r}flood(t){let e=new Int16Array(this.W*this.D).fill(999),n=[t];e[t]=0;for(let s=0;s<n.length;s++)for(let r of this.next(n[s]))e[r]===999&&(e[r]=e[n[s]]+1,n.push(r));return e}cell(t,e){return Math.max(0,Math.min(this.D-1,Math.floor(e/3)))*this.W+Math.max(0,Math.min(this.W-1,Math.floor(t/3)))}mid(t){return[(t%this.W+.5)*3,((t/this.W|0)+.5)*3]}grid(){let t=this.gw=this.W*6,e=this.gh=this.D*6,n=this.gf=new Uint8Array(t*e);for(let s=0;s<e;s++)for(let r=0;r<t;r++)n[s*t+r]=this.free(r/2+.25,s/2+.25,.4)?1:0}node(t,e){let n=this.gw,s=this.gh,r=Math.max(0,Math.min(n-1,Math.floor(t*2))),a=Math.max(0,Math.min(s-1,Math.floor(e*2))),o=a*n+r;if(this.gf[o])return o;let c=1e9,l=o;for(let h=-2;h<=2;h++)for(let f=-2;f<=2;f++){let u=r+f,p=a+h;if(u<0||p<0||u>=n||p>=s||!this.gf[p*n+u])continue;let d=u/2+.25,g=p/2+.25,x=Math.hypot(d-t,g-e)+(this.clear(t,e,d,g)?0:3);x<c&&this.cell(u/2+.25,p/2+.25)===this.cell(t,e)&&(c=x,l=p*n+u)}return l}field(t,e){let n=this.node(t,e),s=this.fl=this.fl||new Map,r=s.get(n);if(r)return r;let a=this.gw,o=this.gh,c=this.gf,l=new Int32Array(a*o);r=new Int16Array(a*o).fill(9999),r[n]=0,l[0]=n;for(let h=0,f=1;h<f;h++){let u=l[h],p=u%a,d=r[u]+1,g=x=>{c[x]&&r[x]===9999&&(r[x]=d,l[f++]=x)};p>0&&g(u-1),p<a-1&&g(u+1),u>=a&&g(u-a),u<a*(o-1)&&g(u+a)}return s.size>40&&s.delete(s.keys().next().value),s.set(n,r),r}clear(t,e,n,s){for(let r=1;r<=4;r++)if(!this.free(t+(n-t)*r/4,e+(s-e)*r/4,.3))return!1;return!0}line(t,e,n,s){let r=Math.hypot(n-t,s-e),a=Math.ceil(r/.2);for(let o=1;o<=a;o++)if(!this.free(t+(n-t)*o/a,e+(s-e)*o/a,.36))return!1;return!0}toward(t,e,n,s){if(Math.hypot(n-t,s-e)<6&&this.line(t,e,n,s))return[n,s];let r=this.field(n,s),a=this.gw,o=this.node(t,e),c=null;for(let l=0;l<14;l++){let h=r[o],f=-1;for(let d of l%2?[a,-a,1,-1]:[1,-1,a,-a])o+d>=0&&o+d<r.length&&r[o+d]<h&&(h=r[o+d],f=o+d);if(f<0)break;o=f;let u=o%a/2+.25,p=(o/a|0)/2+.25;if(!c||this.line(t,e,u,p))c=[u,p];else if(l>3)break}return c||[n,s]}steps(t,e,n,s){return this.field(n,s)[this.node(t,e)]/2}solids(){let t=this.S=[],e=this.W,n=this.D,s=vr(this.seed*31+5);this.B=Array.from({length:e*n},()=>[]);let r=(x,m,M,T,b,S,y,v={})=>{let _={x0:x,y0:m,z0:M,x1:T,y1:b,z1:S,k:y,...v};t.push(_);for(let R=Math.max(0,Math.floor((m-.02)/3));R<=Math.min(n-1,Math.floor((b+.02)/3));R++)for(let A=Math.max(0,Math.floor((x-.02)/3));A<=Math.min(e-1,Math.floor((T+.02)/3));A++)this.B[R*e+A].push(_);return _},a=(x,m,M,T,b)=>{let S=(y,v,_,R,A)=>T?r(M-.1,y,_,M+.1,v,R,A):r(y,M-.1,_,v,M+.1,R,A);if(b===1)S(x-.1,m+.1,0,3,"wall");else if(b===2){let y=(x+m)/2;S(x-.1,y-.75,0,3,"wall"),S(y+.75,m+.1,0,3,"wall"),S(y-.75,y+.75,2.25,3,"lint")}};for(let x=0;x<n;x++)for(let m=0;m<=e;m++)a(x*3,(x+1)*3,m*3,!0,this.ex[x][m]);for(let x=0;x<=n;x++)for(let m=0;m<e;m++)a(m*3,(m+1)*3,x*3,!1,this.ey[x][m]);let o=e*3,c=n*3,l=(x,m,M,T,b,S,y)=>{r(x-M/2,m-T/2,0,x+M/2,m+T/2,b,S,y),Math.abs(x-o/2)+Math.abs(m-c/2)>.5&&r(o-x-M/2,c-m-T/2,0,o-x+M/2,c-m+T/2,b,S,y)};this.rooms.forEach((x,m)=>{if(m!==0&&m!==2&&(m<3||m%2===0))return;let M=(x.x+x.w/2)*3,T=(x.y+x.h/2)*3,b=m===0;if(m===2){l(M,T,.9,.9,3,"pillar"),l(M+2.3,T+1.2,1.1,1.1,1.1,"crate"),l(M-1.4,T+2.6,1.1,1.1,1.1,"crate");return}if(b){l(M+(x.w*3/2-1.2),T+s.r(-.4,.4),1.1,1.1,1.1,"crate");return}let S=1+s.i(3);for(let y=0;y<S;y++){let v=M+s.r(-1,1)*(x.w*3/2-1.9),_=T+s.r(-1,1)*(x.h*3/2-1.9),R=s();t.some(A=>A.k!=="wall"&&A.k!=="lint"&&v+1.4>A.x0&&v-1.4<A.x1&&_+1.4>A.y0&&_-1.4<A.y1)||(R<.55?(l(v,_,1.1,1.1,1.1,"crate"),s()<.35&&l(v+.15,_-.1,.7,.7,1.8,"crate",{z0:1.1})):R<.8?l(v,_,.62,.62,.92,"barrel"):l(v,_,.7,.7,3,"pillar"))}});for(let x of t)x.k==="crate"&&x.z1===1.8&&(x.z0=1.1);this.lamps=[];let h=(x,m,M,T,b)=>{this.lamps.push({x,y:m,z:3-.08,c:M,p:T,n:b})},f=[1,.78,.5],u=[.72,.88,1],p=[.75,1,.8],d=[1,.16,.1];this.rooms.forEach((x,m)=>{let M=m<2?u:[f,u,p,f][(m+this.seed)%4];if(x.w*x.h>5)for(let b of[-1,1])h((x.x+x.w/2)*3+(x.w>=x.h?b*3*.75:0),(x.y+x.h/2)*3+(x.w>=x.h?0:b*3*.75),M,5.2,m);else h((x.x+x.w/2)*3,(x.y+x.h/2)*3,M,7,m)});let g=e*n;for(let x=0;x<g;x++)if(this.room[x]<0){let m=Math.min(x,g-1-x),M=vr(m*977+this.seed)(),T=x%e,b=x/e|0;if((T+b)%2&&M<.8){let[S,y]=this.mid(x);h(S,y,M<.13?d:M<.45?f:u,M<.13?3.2:3.6,-1)}}this.spawns=[0,1].map(x=>{let m=this.rooms[x],M=[];for(let T of m.l){let[b,S]=this.mid(T);for(let y of[-.62,.62])this.free(b+y,S+y*.5,.45)&&M.push([b+y,S+y*.5])}return M})}free(t,e,n){return!this.near(t,e).some(s=>s.k!=="lint"&&t+n>s.x0&&t-n<s.x1&&e+n>s.y0&&e-n<s.y1)}near(t,e){return this.B[this.cell(t,e)]}ray(t,e,n=60){let s=n,r=null,a=null,o=Math.hypot(e[0],e[1])||1e-9;if(e[2]<-1e-6){let m=-t[2]/e[2];m<s&&(s=m,r=[0,0,1],a="floor")}else if(e[2]>1e-6){let m=(3-t[2])/e[2];m<s&&(s=m,r=[0,0,-1],a="ceil")}let c=Math.floor(t[0]/3),l=Math.floor(t[1]/3),h=e[0]>0?1:-1,f=e[1]>0?1:-1,u=e[0]?((c+(h>0?1:0))*3-t[0])/e[0]:1e9,p=e[1]?((l+(f>0?1:0))*3-t[1])/e[1]:1e9,d=e[0]?3/Math.abs(e[0]):1e9,g=e[1]?3/Math.abs(e[1]):1e9,x=0;for(;x<s&&c>=0&&l>=0&&c<this.W&&l<this.D;){for(let m of this.B[l*this.W+c]){let M=0,T=s,b=-1,S=[m.x0,m.y0,m.z0],y=[m.x1,m.y1,m.z1];for(let v=0;v<3;v++){if(Math.abs(e[v])<1e-9){if(t[v]<S[v]||t[v]>y[v]){M=1e9;break}continue}let _=(S[v]-t[v])/e[v],R=(y[v]-t[v])/e[v];if(_>R&&([_,R]=[R,_]),_>M&&(M=_,b=v),R<T&&(T=R),M>T)break}M<=T&&M<s&&b>=0&&(s=M,r=[0,0,0],r[b]=e[b]>0?-1:1,a=m.k)}u<p?(x=u,u+=d,c+=h):(x=p,p+=g,l+=f)}return{t:s,n:r,k:a}}sees(t,e){let n=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=Math.hypot(...n);return s<.01||this.ray(t,n.map(r=>r/s),s).t>=s-.02}move(t,e){let n=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy)*e/.12)),s=e/n;t.hitWall=!1;for(let o=0;o<n;o++){t.x+=t.vx*s,t.y+=t.vy*s;for(let c=0;c<2;c++)for(let l of this.near(t.x,t.y)){if(l.z1<=t.z+.32||l.z0>=t.z+t.h)continue;let h=Math.max(l.x0,Math.min(t.x,l.x1)),f=Math.max(l.y0,Math.min(t.y,l.y1)),u=t.x-h,p=t.y-f,d=Math.hypot(u,p);if(!(d>=t.r))if(t.hitWall=!0,d>1e-5)t.x=h+u/d*t.r,t.y=f+p/d*t.r;else{let g=[t.x-l.x0,l.x1-t.x,t.y-l.y0,l.y1-t.y],x=g.indexOf(Math.min(...g));x===0?t.x=l.x0-t.r:x===1?t.x=l.x1+t.r:x===2?t.y=l.y0-t.r:t.y=l.y1+t.r}}}t.x=Math.max(t.r+.1,Math.min(this.W*3-t.r-.1,t.x)),t.y=Math.max(t.r+.1,Math.min(this.D*3-t.r-.1,t.y)),t.vz-=15*e,t.z+=t.vz*e;let r=0,a=3;for(let o of this.near(t.x,t.y))t.x+t.r*.7>o.x0&&t.x-t.r*.7<o.x1&&t.y+t.r*.7>o.y0&&t.y-t.r*.7<o.y1&&(o.z1<=t.z+.34?r=Math.max(r,o.z1):o.z0>t.z+.5&&(a=Math.min(a,o.z0)));t.z+t.h>a&&(t.z=Math.max(r,a-t.h),t.vz>0&&(t.vz=0)),t.ground=!1,t.z<=r+.001&&(t.fell=t.vz<-5?-t.vz:0,t.z=r,t.vz=0,t.ground=!0)}spot(t,e,n=Math.random){let s=null,r=-1;for(let a=0;a<24;a++){let[o,c]=this.mid(Math.floor(n()*this.W*this.D)),l=o+(n()-.5)*1.2,h=c+(n()-.5)*1.2;if(!this.free(l,h,.5))continue;let f=t.reduce((u,p)=>Math.min(u,Math.hypot(p[0]-l,p[1]-h)),99);if(f>e)return[l,h];f>r&&(r=f,s=[l,h])}return s||this.mid(0)}}});function Ah(i,t,e,n,s,r){let a=i[0]-e.x,o=i[1]-e.y,c=t[0]*t[0]+t[1]*t[1];if(c<1e-9)return null;let l=-(a*t[0]+o*t[1])/c,h=a+t[0]*l,f=o+t[1]*l,u=_n(h,f),p=Math.sqrt(Math.max(0,s*s-u*u)/c);if(u>s||l<0)return null;let d=i[2]+t[2]*l-e.z;if(d<-.02||d>n+.03)return null;let g=Math.max(0,l-p*.7);if(r)return{t:g,z:d>n*.72&&u<.2?0:u<s*.7?1:2};let x=n-.27;return d>x?u<.145?{t:g,z:0}:null:d>n*.48?{t:g,z:u<.19?1:2}:u<.24?{t:g,z:2}:null}function Wd(i,t,e,n){t.t+=e;let s=t.k==="hand",r=Math.max(1,Math.ceil(e*90)),a=e/r;for(let o=0;o<r;o++){t.k!=="rocket"&&(t.v[2]-=9.81*a);let c=_n(...t.v)*a;if(c<1e-5)break;let l=t.v.map(f=>f*a/c),h=i.ray(t.p,l,c+.06);if(!s&&n){let f=n(t.p,l,c);if(f!==null&&f<=Math.min(c,h.t))return t.p=t.p.map((u,p)=>u+l[p]*Math.max(0,f-.1)),!0}if(h.t<c+.05){let f=Math.max(0,h.t-.06);if(t.p=t.p.map((p,d)=>p+l[d]*f),!s)return!0;let u=t.v[0]*h.n[0]+t.v[1]*h.n[1]+t.v[2]*h.n[2];for(let p=0;p<3;p++)t.v[p]=(t.v[p]-h.n[p]*u)*.72-h.n[p]*u*.4;t.bump=Math.abs(u),h.n[2]>.5&&Math.abs(u)<.8&&(t.v[2]=0)}else t.p=t.p.map((f,u)=>f+t.v[u]*a);t.p[2]<.06&&(t.p[2]=.06)}return t.t>(s?2.6:4)}var Fo,mn,Vd,yr,bn,Gs,Hd,_r,_n,ks,sn,Ti,wh,HM,Eh,j0=nn(()=>{No();Fo=1,mn={pistol:{n:"\u041F\u0438\u0441\u0442\u043E\u043B\u0435\u0442",dmg:20,mag:12,res:1/0,delay:170,reload:1500,spread:.012,kick:1,slot:2},rifle:{n:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442",dmg:40,mag:30,res:150,delay:100,reload:2400,spread:.02,kick:.6,slot:3,auto:!0},sniper:{n:"\u0420\u0443\u0436\u044C\u0451",dmg:50,mag:10,res:30,delay:330,reload:2900,spread:.035,kick:1.1,slot:4,zoom:4},rocket:{n:"\u0413\u0440\u0430\u043D\u0430\u0442\u043E\u043C\u0451\u0442",dmg:0,mag:1,res:4,delay:600,reload:3600,spread:0,kick:2.4,slot:5,shell:"rocket"},knife:{n:"\u041D\u043E\u0436",dmg:60,mag:1,res:1/0,delay:520,reload:0,spread:0,kick:0,melee:1.9}},Vd={hand:[90,15,1.2,5.5],gl:[90,15,.9,4.5],rocket:[200,30,1.4,6]},yr={zombie:{hp:100,v:1.25,h:1.8,r:.34,bite:12,t:1.15,reach:1.15,xp:10},monster:{hp:80,v:3.3,h:1.15,r:.42,bite:10,t:.85,reach:1.3,xp:15},brute:{hp:420,v:1.7,h:2.2,r:.46,bite:24,t:1.2,reach:1.5,xp:120}},bn=1.75,Gs=1.12,Hd=i=>i-.13,_r=(i,t,e)=>Math.max(t,Math.min(e,i)),_n=Math.hypot,ks=i=>Math.atan2(Math.sin(i),Math.cos(i)),sn=i=>Math.round(i*100)/100,Ti=(i,t)=>{let e=Math.cos(t);return[Math.sin(i)*e,Math.cos(i)*e,Math.sin(t)]},wh=(i,t)=>{let e=mn[i]?mn[i].dmg:0;return t===0?Math.max(100,e):t===1?e:Math.round(e/2)};HM=["\u041E\u0440\u0451\u043B","\u0413\u0440\u043E\u043C","\u0411\u0430\u0440\u0441","\u041A\u0435\u0434\u0440","\u0421\u043E\u043A\u043E\u043B","\u0412\u0438\u0445\u0440\u044C","\u0413\u0440\u0430\u043D\u0438\u0442","\u0411\u0435\u0440\u043A\u0443\u0442"],Eh=class{constructor(t){Object.assign(this,{mode:"team",time:480,goal:30,level:1,skill:.5,rand:Math.random},t),this.P=new Map,this.M=[],this.N=[],this.T=0,this.score=[0,0],this.ids=100,this.left=this.time,this.on=!1,this.over=null,this.next=14,this.mode==="mon"&&(this.born=0,this.dead=0,this.next=2,this.size())}size(){let t=this.level,e=Math.max(1,this.P?this.P.size:1);this.pace=t<=20?1+(t-1)*3/19:4+(t-20)/10,this.total=Math.round((7+t*.4)*(.7+e*.3)),this.cap=Math.min(16,Math.round((2.5+t/14)*(.8+e*.2)))}start(){this.on=!0,this.mode==="mon"&&this.size()}join(t,e,n,s){let r={id:t,name:e,team:n,bot:!!s,x:0,y:0,z:0,yaw:0,pitch:0,fl:0,gun:"rifle",hp:100,kills:0,deaths:0,dead:0,ping:0};return s&&(r.ai={think:0,see:0,aim:[0,0],strafe:1,st:0,mag:30,rel:0,burst:0,wait:0,body:{x:0,y:0,z:0,vx:0,vy:0,vz:0,h:bn,r:.32}}),this.P.set(t,r),this.place(r),r}bot(t){let e=this.ids++,n=[...this.P.values()].map(r=>r.name),s=HM.find(r=>!n.includes("\u{1F916} "+r))||"\u0411\u043E\u0435\u0446";return this.join(e,"\u{1F916} "+s,t,!0)}leave(t){this.P.delete(t)}place(t){let e=[...this.P.values()].filter(a=>a!==t&&!a.dead&&(this.mode==="team"?a.team!==t.team:!1)).map(a=>[a.x,a.y]).concat(this.M.map(a=>[a.x,a.y])),n=this.maze.spawns[this.mode==="mon"?0:t.team].filter(a=>e.every(o=>_n(o[0]-a[0],o[1]-a[1])>7)&&[...this.P.values()].every(o=>o===t||o.dead||_n(o.x-a[0],o.y-a[1])>.8)),s=n.length?n[Math.floor(this.rand()*n.length)]:this.maze.spot(e,10,this.rand);t.x=s[0],t.y=s[1],t.z=0;let r=[this.maze.W*3/2,this.maze.D*3/2];t.yaw=Math.atan2(r[0]-s[0],r[1]-s[1]),t.pitch=0,t.hp=100,t.dead=0,t.fl=0,t.safe=this.T+2,t.ai&&(Object.assign(t.ai.body,{x:s[0],y:s[1],z:0,vx:0,vy:0,vz:0}),t.ai.mag=30,t.ai.rel=0,t.ai.path=null),this.emit({c:"sp",i:t.id,x:sn(t.x),y:sn(t.y),a:sn(t.yaw)})}state(t,e){let n=this.P.get(t);if(!n||n.dead||n.ai)return;let[s,r,a,o,c,l,h]=e;if(![s,r,a,o,c].every(Number.isFinite))return;let f=_r(this.T-(n.at||0),.05,1.5),u=_n(s-n.x,r-n.y);if(n.at=this.T,(u>1.5+f*11||s<0||r<0||s>this.maze.W*3||r>this.maze.D*3||a<-.1||a>3)&&(n.odd=(n.odd||0)+1,n.odd<12)){this.emit({c:"bk",i:t,x:sn(n.x),y:sn(n.y),z:sn(n.z)});return}n.odd=0,Object.assign(n,{x:s,y:r,z:a,yaw:o,pitch:c,fl:l&127,gun:mn[h]?h:"rifle"})}foe(t,e){return this.mode==="mon"?!1:t.team!==e.team}harm(t,e,n,s,r){if(t.dead||this.over||!this.on||e<=0||t.safe>this.T)return;let a=n&&this.P.get(n);a&&a!==t&&!this.foe(a,t)&&(e=Math.max(1,Math.round(e/2))),t.fl&8&&(e=Math.round(e*.5)),t.hp=Math.max(0,t.hp-Math.round(e));let o=a||this.M.find(c=>c.id===n);this.emit({c:"hu",i:t.id,d:Math.round(e),h:t.hp,b:n||0,z:r,...o?{x:sn(o.x),y:sn(o.y)}:{}}),t.hp<=0&&(t.dead=this.T+(this.mode==="mon"?9:5),t.deaths++,a&&a!==t&&(this.foe(a,t)?(a.kills++,this.score[a.team]++):(a.kills--,this.mode==="team"&&(this.score[a.team]=Math.max(0,this.score[a.team]-1)))),this.emit({c:"kl",i:t.id,b:n||0,g:s||"",z:r}),this.mode==="team"&&a&&this.score[a.team]>=this.goal?this.end(a.team):this.mode==="mon"&&[...this.P.values()].every(c=>c.dead)&&this.end(-1))}hitFoe(t,e,n,s){if(!(t.hp<=0||this.over))if(t.hp-=e,t.by=n,t.hp<=0){t.hp=0,t.s="die",t.t0=this.T,t.dur=t.k==="monster"?.8:1.05;let r=this.P.get(n);r&&r.kills++,this.dead=(this.dead||0)+1,this.emit({c:"mk",i:t.id,b:n,k:t.k,z:s}),this.mode==="mon"&&this.born>=this.total&&this.M.every(a=>a.hp<=0)&&this.end(0)}else t.s!=="bite"&&(e>=40||this.rand()<.3)&&t.k!=="brute"&&this.T-(t.ow||-9)>.8&&(t.ow=this.T,t.s="hurt",t.t0=this.T,t.dur=.35)}hit(t,e){let n=this.P.get(t);if(!n||n.dead||!mn[e.g]||!this.on)return;let s=mn[e.g],r=this.T;if(n.rate=Math.min(6,(n.rate===void 0?6:n.rate)+(r-(n.ra||r))*1e3/s.delay*1.25),n.ra=r,n.rate<.5)return;n.rate--;let a=_r(e.z|0,0,2),o=wh(e.g,a);if(e.m){let c=this.M.find(l=>l.id===e.m);c&&(!s.melee||_n(c.x-n.x,c.y-n.y)<s.melee+1.2)&&this.hitFoe(c,o,t,a)}else{let c=this.P.get(e.p);c&&c!==n&&(!s.melee||_n(c.x-n.x,c.y-n.y)<s.melee+1.2)&&this.harm(c,o,t,e.g,a)}}nade(t,e){let n=this.P.get(t);if(!n||n.dead||!Vd[e.k]||!this.on||![...e.p,...e.v].every(Number.isFinite)||_n(e.p[0]-n.x,e.p[1]-n.y)>3||_n(...e.v)>40||this.N.filter(r=>r.by===t).length>4)return;let s={id:++this.ids,by:t,k:e.k,p:[...e.p],v:[...e.v],t:0};this.N.push(s),this.emit({c:"g",i:t,n:s.id,k:e.k,p:e.p.map(sn),v:e.v.map(sn)})}boom(t){this.emit({c:"x",n:t.id,k:t.k,p:t.p.map(sn)});let[e,n,s,r]=Vd[t.k],a=(o,c,l)=>{let h=[o,c,l],f=_n(o-t.p[0],c-t.p[1],l-t.p[2]);if(f>r)return 0;let u=[t.p[0],t.p[1],Math.max(.15,t.p[2])];return f>.7&&!this.maze.sees(u,h)?0:Math.round(e-(e-n)*_r((f-s)/(r-s),0,1))};for(let o of[...this.P.values()])if(!o.dead){let c=a(o.x,o.y,o.z+.9);c&&this.harm(o,c,t.by,t.k,1)}for(let o of this.M)if(o.hp>0){let c=a(o.x,o.y,.8);c&&this.hitFoe(o,c*1.4,t.by,1)}}trace(t,e,n,s){let a={t:this.maze.ray(t,e,n).t};for(let o of this.P.values())if(o!==s&&!o.dead){let c=Ah(t,e,o,o.fl&9?Gs:bn,.3);c&&c.t<a.t&&(a={...c,p:o})}for(let o of this.M)if(o.hp>0){let c=yr[o.k],l=Ah(t,e,o,c.h,c.r,o.k==="monster");l&&l.t<a.t&&(a={...l,m:o})}return a}end(t){this.over||(this.over={w:t,score:[...this.score]},this.emit({c:"end",w:t,s:this.score}))}step(t){if(this.T+=t,!(!this.on||this.over)){if(this.mode==="team"&&(this.left-=t,this.left<=0))return this.end(this.score[0]===this.score[1]?-2:this.score[0]>this.score[1]?0:1);for(let e of this.P.values()){if(e.dead){this.T>e.dead&&this.place(e);continue}e.ai&&this.think(e,t)}for(let e of this.N)Wd(this.maze,e,t,(n,s,r)=>{let a=this.trace(n,s,r,this.P.get(e.by));return a.p||a.m?a.t:null})&&(e.end=!0,this.boom(e));this.N.some(e=>e.end)&&(this.N=this.N.filter(e=>!e.end)),this.beasts(t)}}spawnFoe(t){let e=[...this.P.values()].filter(o=>!o.dead).map(o=>[o.x,o.y]),n=this.maze.spot(e,9,this.rand),s=yr[t],r=this.mode==="mon"?1+(this.pace-1)*.07:1,a={id:++this.ids,k:t,x:n[0],y:n[1],z:0,vx:0,vy:0,vz:0,h:s.h,r:s.r,yaw:this.rand()*6.28,hp:Math.round(s.hp*(this.mode==="mon"?1+this.level*.006:1)),s:"rise",t0:this.T,dur:1.6,v:s.v*r*(.9+this.rand()*.2)};return a.max=a.hp,this.M.push(a),this.born!==void 0&&this.born++,a}beasts(t){let e=this.M.filter(n=>n.hp>0).length;if(this.T>this.next)if(this.mode==="team")e<5&&(this.spawnFoe(this.rand()<.1?"brute":this.rand()<.5?"zombie":"monster"),this.rand()<.4&&this.spawnFoe("zombie")),this.next=this.T+9+this.rand()*11;else if(this.born<this.total&&e<this.cap){let n=this.level%5===0&&this.born===this.total-1;this.spawnFoe(n?"brute":this.rand()<.45+this.level*.002?"monster":"zombie"),this.next=this.T+5/this.pace}else this.next=this.T+.4;for(let n of this.M){let s=yr[n.k],r=(this.T-n.t0)/n.dur;if(n.s==="die"){r>3.2&&(n.gone=!0);continue}if(n.s==="rise"||n.s==="hurt"){r>=1&&this.go(n,"walk",1);continue}if(!(n.pick>this.T)){n.pick=this.T+.5+this.rand()*.3;let h=null,f=1e9;for(let u of this.P.values()){if(u.dead)continue;let p=_n(u.x-n.x,u.y-n.y);if(p>40)continue;let d=p<2?p:this.maze.steps(n.x,n.y,u.x,u.y);d<f&&(f=d,h=u)}n.tg=h?h.id:0}let a=this.P.get(n.tg);if(!a||a.dead){n.pick=0;continue}let o=_n(a.x-n.x,a.y-n.y);if(n.s==="bite"){n.yaw=Math.atan2(a.x-n.x,a.y-n.y),r>.38&&!n.done&&(n.done=!0,o<s.reach+.45&&Math.abs(a.z-n.z)<1.5&&this.harm(a,s.bite,n.id,n.k,1)),r>=1&&this.go(n,o<s.reach+.1?"bite":"walk",s.t);continue}if(o<s.reach&&this.maze.sees([n.x,n.y,.9],[a.x,a.y,a.z+.9])){this.go(n,"bite",s.t);continue}(!n.way||this.T>n.wt)&&(n.way=this.maze.toward(n.x,n.y,a.x,a.y),n.wt=this.T+.12);let c=Math.atan2(n.way[0]-n.x,n.way[1]-n.y);n.yaw+=ks(c-n.yaw)*Math.min(1,t*7);let l=n.v*Math.max(.2,Math.cos(ks(c-n.yaw)));n.vx=Math.sin(n.yaw)*l,n.vy=Math.cos(n.yaw)*l;for(let h of this.M)if(h!==n&&h.hp>0){let f=_n(n.x-h.x,n.y-h.y);f<n.r+h.r&&f>.01&&(n.vx+=(n.x-h.x)/f*1.2,n.vy+=(n.y-h.y)/f*1.2)}this.maze.move(n,t)}this.M.some(n=>n.gone)&&(this.M=this.M.filter(n=>!n.gone))}go(t,e,n){t.s=e,t.t0=this.T,t.dur=n,t.done=!1}think(t,e){let n=t.ai,s=n.body,r=this.maze,a=[t.x,t.y,t.z+Hd(s.h)],o=this.skill;if(this.T>n.think){n.think=this.T+.14+this.rand()*.08;let m=null,M=1e9,T=(b,S,y,v)=>{let _=_n(b.x-t.x,b.y-t.y);_>26||_>=M||!r.sees(a,[b.x,b.y,b.z+y*.75])||Math.abs(ks(Math.atan2(b.x-t.x,b.y-t.y)-t.yaw))>1.7&&_>4||(M=_,m={id:S,m:v})};for(let b of this.P.values())b!==t&&!b.dead&&this.foe(t,b)&&T(b,b.id,b.fl&9?Gs:bn,!1);for(let b of this.M)b.hp>0&&T(b,b.id,yr[b.k].h,!0);m?((!n.tg||n.tg.id!==m.id)&&(n.see=this.T+.28+(1-o)*.5),n.tg=m,n.lost=this.T+3):n.lost<this.T&&(n.tg=null),n.vis=!!m}let c=n.tg&&(n.tg.m?this.M.find(m=>m.id===n.tg.id&&m.hp>0):this.P.get(n.tg.id));n.tg&&(!c||c.dead)&&(n.tg=null,n.vis=!1);let l=0,h=0,f=null,u=0;if(n.rel&&this.T>n.rel&&(n.rel=0,n.mag=30),c&&n.vis){let m=n.tg.m?yr[c.k].h:c.fl&9?Gs:bn,M=c.x-t.x,T=c.y-t.y,b=_n(M,T);this.T>n.st&&(n.st=this.T+.5+this.rand()*.9,n.strafe=this.rand()<.2?0:-n.strafe||1,n.err=[this.rand()-.5,this.rand()-.5],n.duck=b>6&&this.rand()<.22);let S=.1*(1.15-o)*Math.min(1.6,.4+3/Math.max(1,b)),y=n.err||[0,0];f=Math.atan2(M,T)+y[0]*S,u=Math.atan2(c.z+m*.7-a[2],b)+y[1]*S*.7;let v=n.tg.m?5:4,_=b>11?1:b<v?-1:.15;if(l=Math.sin(f)*_+Math.cos(f)*n.strafe*.8,h=Math.cos(f)*_-Math.sin(f)*n.strafe*.8,!n.rel&&this.T>n.see&&this.T>n.wait&&Math.abs(ks(f-t.yaw))<.09)if(n.mag<=0)n.rel=this.T+2.4;else{n.mag--,n.burst++;let R=mn.rifle,A=R.spread*(2.4-o*1.2),U=G=>(this.rand()+this.rand()-1)*G,B=Ti(t.yaw+U(A),t.pitch+U(A)),L=this.trace(a,B,60,t);this.emit({c:"s",i:t.id,g:"rifle",d:B.map(G=>Math.round(G*1e3)/1e3),l:sn(L.t),e:L.p||L.m?1:0}),L.p?this.harm(L.p,wh("rifle",L.z)*(.45+.35*o),t.id,"rifle",L.z):L.m&&this.hitFoe(L.m,wh("rifle",L.z),t.id,L.z),n.wait=this.T+(n.burst%(3+t.id%4)?.1:.5+this.rand()*.6*(1.4-o))}}else{if(n.duck=!1,!n.goal||this.T>n.gt||_n(n.goal[0]-t.x,n.goal[1]-t.y)<1.4){n.gt=this.T+5+this.rand()*6;let M=[...this.P.values()].filter(b=>!b.dead&&this.foe(t,b)).concat(this.mode==="mon"?this.M.filter(b=>b.hp>0):[]),T=null;if(n.last&&n.lost>this.T-4)T=n.last;else if(M.length&&this.rand()<.75){let b=M[Math.floor(this.rand()*M.length)];T=[b.x+(this.rand()-.5)*6,b.y+(this.rand()-.5)*6],T=[_r(T[0],1,r.W*3-1),_r(T[1],1,r.D*3-1)]}else T=r.spot([[t.x,t.y]],8,this.rand);n.goal=T,n.last=null}(!n.way||this.T>n.wt)&&(n.way=r.toward(t.x,t.y,...n.goal),n.wt=this.T+.15),f=Math.atan2(n.way[0]-t.x,n.way[1]-t.y);let m=Math.max(.1,Math.cos(ks(f-t.yaw)));l=Math.sin(f)*m,h=Math.cos(f)*m,!n.rel&&n.mag<14&&(n.rel=this.T+2.4)}c&&n.vis&&(n.last=[c.x,c.y]),f!==null&&(t.yaw+=_r(ks(f-t.yaw),-e*(4+5*o),e*(4+5*o)),t.pitch+=_r(u-t.pitch,-e*4,e*4));let p=n.duck?1.5:c&&n.vis?2.6:4.2,d=_n(l,h),g=d>1?1/d:1;s.h=n.duck?Gs:bn;let x=Math.min(1,e*9);s.vx+=(l*g*p-s.vx)*x,s.vy+=(h*g*p-s.vy)*x,r.move(s,e),s.hitWall&&!(c&&n.vis)&&_n(s.x-t.x,s.y-t.y)<p*e*.2?(n.stuck=(n.stuck||0)+e,n.stuck>.9&&(n.goal=null,n.stuck=0)):n.stuck=0,t.x=s.x,t.y=s.y,t.z=s.z,t.gun="rifle",t.fl=(n.duck?1:0)|(p>4&&d>.3?4:0)|(t.id%2?16:0)|(n.rel?64:0)}snap(){return{c:"z",T:sn(this.T),l:Math.round(this.left),s:this.score,...this.mode==="mon"?{k:[this.dead,this.total]}:{},p:[...this.P.values()].map(t=>[t.id,sn(t.x),sn(t.y),sn(t.z),sn(ks(t.yaw)),sn(t.pitch),t.fl,t.gun,t.dead?0:t.hp,t.kills,t.deaths]),m:this.M.map(t=>[t.id,t.k,sn(t.x),sn(t.y),sn(ks(t.yaw)),t.s,sn(this.T-t.t0),t.dur,Math.round(t.hp/t.max*100)])}}}});function Yi(i,t,e,n){let s=new Float32Array(i*i),r=1,a=0;for(let o=0;o<e;o++){let c=t<<o,l=vr(n*13+o),h=Float32Array.from({length:c*c},()=>l());for(let f=0;f<i;f++){let u=f/i*c,p=u|0,d=u-p,g=d*d*(3-2*d),x=p%c*c,m=(p+1)%c*c;for(let M=0;M<i;M++){let T=M/i*c,b=T|0,S=T-b,y=S*S*(3-2*S),v=(b+1)%c;s[f*i+M]+=r*ii(ii(h[x+b],h[x+v],y),ii(h[m+b],h[m+v],y),g)}}a+=r,r*=.5}for(let o=0;o<s.length;o++)s[o]/=a;return s}function Oo(i,t,e,n){let s=new Uint8Array(i*i*4),r=new Uint8Array(i*i*4),a=new Float32Array(i*i),o=h=>Mr(h*255,0,255);for(let h=0,f=0;h<i;h++)for(let u=0;u<i;u++,f++){let p=e(f,u/i,h/i);s[f*4]=o(p[0]),s[f*4+1]=o(p[1]),s[f*4+2]=o(p[2]),s[f*4+3]=255,a[f]=p[3],r[f*4+2]=o(p[4]),r[f*4+3]=o(Mr(p[3],0,1))}let c=t*i/256;for(let h=0;h<i;h++)for(let f=0;f<i;f++){let u=h*i+f,p=(a[h*i+(f+1)%i]-a[h*i+(f+i-1)%i])*c,d=(a[(h+1)%i*i+f]-a[(h+i-1)%i*i+f])*c;r[u*4]=o(.5-p*.5),r[u*4+1]=o(.5-d*.5)}let l=(h,f)=>{let u=new ki(h,i,i,kn);return u.wrapS=u.wrapT=hs,u.magFilter=un,u.minFilter=Mi,u.generateMipmaps=!0,u.anisotropy=n,f&&(u.colorSpace=ln),u.needsUpdate=!0,u};return{map:l(s,!0),dat:l(r)}}function qM(i,t){let e=Yi(i,3,4,3),n=Yi(i,12,3,4),s=Yi(i,64,2,5),r=Yi(i,5,4,9),a=Math.max(512,i),o=Yi(a,4,4,31),c=Yi(a,20,3,32),l=Yi(a,128,2,33),h=Yi(a,7,4,34),f={},u=Yi(i,4,4,17);f.floor=Oo(i,2.2,(d,g,x)=>{let m=Math.min(Math.abs(g*2%1-.5),1),M=Math.max(Math.abs(g*2%1-.5),Math.abs(x*2%1-.5))*2,T=Nn(.965,.99,M),b=Nn(.6,.74,e[d]),S=1-Nn(0,.012,Math.abs(u[d]-.5)),y=.4+(n[d]-.5)*.18+(s[d]-.5)*.12-b*.14-T*.2-S*.14;return[y*.99,y*.97,y*.92,.75+(s[d]-.5)*.18+(n[d]-.5)*.12-T*.7-S*.4,.78-b*.5+(s[d]-.5)*.2]},t),f.wall=Oo(a,2.8,(d,g,x)=>{let m=Math.floor(x*36),M=(g*16+m%2*.5)%1,T=x*36%1,b=Math.max(Nn(.4,.47,Math.abs(M-.5)),Nn(.34,.45,Math.abs(T-.5))),S=Nn(.6,.612,h[d]*.75+c[d]*.25),y=Math.sin(m*12.9+Math.floor(g*16+m%2*.5)*78.2)*43758.5,v=(y-Math.floor(y))*.25,_=Nn(.575,.602,h[d]*.75+c[d]*.25)-S,R=.6+(o[d]-.5)*.2+(l[d]-.5)*.07-_*.12-Nn(.62,.72,o[d])*.1,A=[.43+v-b*.05,.22+v*.6+b*.13,.16+v*.4+b*.15];return[ii(R,A[0],S),ii(R*.985,A[1],S),ii(R*.94,A[2],S),ii(.92+(l[d]-.5)*.09,.62-b*.4+(l[d]-.5)*.12,S),ii(.74+(c[d]-.5)*.2,.93,S)]},t),f.ceil=Oo(i,1.6,(d,g,x)=>{let m=Nn(.485,.497,Math.abs(x*4%1-.5)),M=Nn(.62,.78,e[d]),T=.44+(n[d]-.5)*.12+(s[d]-.5)*.1-m*.12-M*.1;return[T,T*.98,T*.94,.8-m*.35+(s[d]-.5)*.2,.92]},t);let p=Yi(i,8,2,23);return f.crate=Oo(i,3,(d,g,x)=>{let m=Math.min(g,x,1-g,1-x),M=m<.11?1:0,T=Math.abs(g-x)<.075&&!M?1:0,b=M?g<.11||g>.89?x:g:T?(g+x)/2:g,S=M?g<.11||g>.89?g:x:T?g-x+.5:x,y=.5+.5*Math.sin(S*95+p[Math.floor(b*.99*i)*i+Math.floor(S*.99*i)]*26),v=M||T?0:Nn(.44,.49,Math.abs(x*5%1-.5)),_=M?Nn(.09,.11,m)+(1-Nn(0,.02,m))*.4:0,R=M||T?.2:Math.sin(Math.floor(x*5)*9.1)*.5+.5,A=.72+R*.25+y*.18-v*.5-_*.4+(n[d]-.5)*.25;return[.47*A,.33*A,.19*A,(M?.95:T?.85:.55)-v*.5-_*.3+y*.05,.8-y*.12]},t),f.metal=Oo(i,1.4,d=>{let g=Nn(.56,.63,r[d]*.6+n[d]*.4),x=.34+(e[d]-.5)*.08+(s[d]-.5)*.04,m=s[d]*.2;return[ii(x*.82,.36+m,g),ii(x*.98,.19+m*.6,g),ii(x*.95,.1+m*.3,g),.8-g*.25+(s[d]-.5)*.1*g,ii(.36,.9,g)]},t),f}var Mr,ii,Nn,XM,YM,Rh,tm=nn(()=>{Mn();No();Mr=(i,t,e)=>Math.max(t,Math.min(e,i)),ii=(i,t,e)=>i+(t-i)*e,Nn=(i,t,e)=>{let n=Mr((e-i)/(t-i),0,1);return n*n*(3-2*n)};XM=`attribute vec3 lit; attribute vec3 ldir; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec3 vL; varying vec3 vD; varying float vZ;
void main(){ vP = position; vN = normal; vU = uv; vL = lit * lit * 2.6; vD = ldir; vec4 e = viewMatrix * vec4(position, 1.0); vZ = -e.z; gl_Position = projectionMatrix * e; }`,YM=`uniform sampler2D map; uniform sampler2D dat; uniform vec3 fogC; uniform float gloss; uniform vec3 tint; uniform float band; uniform float glow0;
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
  c = c * (1.0 + c * 0.16) / (1.0 + c); c = pow(c, vec3(0.4545)); gl_FragColor = vec4(c, 1.0); }`,Rh=class i{constructor(t,e,n){this.z=t,this.g=new Yt,this.g.matrixAutoUpdate=!1,e.add(this.g),this.ql=n,this.U={flP:{value:[0,1,2].map(()=>new O)},flD:{value:[0,1,2].map(()=>new O(0,1,0))},flC:{value:[0,1,2].map(()=>new Ae)},ptP:{value:[0,1,2].map(()=>new O)},ptC:{value:[0,1,2].map(()=>new Ae)},fogC:{value:new Zt(.006,.008,.011)}}}static tex(t,e){return i.T&&i.T.N===t?i.T:i.T=Object.assign(qM(t,e),{N:t})}light(t,e,n){let s=.012,r=.014,a=.018,o=0,c=0,l=0;for(let f of this.z.lamps){let u=f.x-t[0],p=f.y-t[1],d=f.z-.25-t[2],g=u*u+p*p+d*d;if(g>90)continue;let x=Math.sqrt(g)||.01,m=(u*e[0]+p*e[1]+d*e[2])/x,M=f.p/(1.1+g*.55)*(1-Nn(55,90,g));if(M<.01)continue;let T=[t[0]+e[0]*.04,t[1]+e[1]*.04,t[2]+e[2]*.04],b=[u/x,p/x,d/x],S=this.z.ray(T,b,x).t>=x-.3?1:0;if(n&&x>1){let _=this.z.ray(T,[b[0]-b[1]*.12,b[1]+b[0]*.12,b[2]],x).t>=x-.4?1:0,R=this.z.ray(T,[b[0]+b[1]*.12,b[1]-b[0]*.12,b[2]],x).t>=x-.4?1:0;S=(S+_+R)/3}if(!S)continue;let y=M*S*(Math.max(0,m)*.82+.2);s+=f.c[0]*y,r+=f.c[1]*y,a+=f.c[2]*y;let v=M*S*Math.max(.05,m);o+=b[0]*v,c+=b[1]*v,l+=b[2]*v}let h=Math.hypot(o,c,l);return{c:[s,r,a],d:h>1e-4?[o/h,c/h,l/h]:e}}async build(t=()=>{}){let e=this.z,n=this.ql,s=n>=2?512:256,r=i.tex(s,n>=2?8:n?4:1),a=5,o={},c=0;await t(.1);let l=(I,D,N)=>I+"|"+Math.floor(D/3/a)+"|"+Math.floor(N/3/a),h=I=>o[I]=o[I]||{p:[],n:[],u:[],l:[],d:[],i:[]},f=(I,D)=>{let N=9;for(let z of e.near(I,D))z.k!=="lint"&&(N=Math.min(N,Math.hypot(Math.max(z.x0-I,0,I-z.x1),Math.max(z.y0-D,0,D-z.y1))));return 1-.5*Math.exp(-N/.22)},u=(I,D,N,z,k,X,tt,st)=>{let It=Math.hypot(...N),$=Math.hypot(...z),at=Math.max(1,Math.round(It/tt)),wt=Math.max(1,Math.round($/tt)),mt=h(l(I,D[0]+N[0]/2+z[0]/2,D[1]+N[1]/2+z[1]/2)),ht=mt.p.length/3;for(let Jt=0;Jt<=wt;Jt++)for(let re=0;re<=at;re++){let J=re/at,pt=Jt/wt,ut=[0,1,2].map(Kt=>D[Kt]+N[Kt]*J+z[Kt]*pt);mt.p.push(...ut),mt.n.push(...k),mt.u.push(...X(ut,J,pt));let Dt=this.light([ut[0]+k[0]*.03,ut[1]+k[1]*.03,Mr(ut[2]+k[2]*.03,.05,3-.05)],k,n>=2),_t=st?f(ut[0],ut[1]):1;mt.l.push(...Dt.c.map(Kt=>Math.sqrt(Mr(Kt*_t/2.6,0,1)))),mt.d.push(...Dt.d),c++}let St=at+1,Pe=[N[1]*z[2]-N[2]*z[1],N[2]*z[0]-N[0]*z[2],N[0]*z[1]-N[1]*z[0]],Gt=Pe[0]*k[0]+Pe[1]*k[1]+Pe[2]*k[2]>0;for(let Jt=0;Jt<wt;Jt++)for(let re=0;re<at;re++){let J=ht+Jt*St+re;Gt?mt.i.push(J,J+1,J+St,J+1,J+St+1,J+St):mt.i.push(J,J+St,J+1,J+1,J+St,J+St+1)}},p=n?.5:.75,d=I=>[I[0]/2,I[1]/2],g=I=>[I[0]/4+Math.round(I[1]/3)*.3125,I[2]/3],x=I=>[I[1]/4+Math.round(I[0]/3)*.4375,I[2]/3];for(let I=0;I<e.D;I++){for(let D=0;D<e.W;D++)u("floor",[D*3,I*3,0],[3,0,0],[0,3,0],[0,0,1],d,p,1),u("ceil",[D*3,I*3,3],[3,0,0],[0,3,0],[0,0,-1],d,p*1.5,1);I%2&&await t(.15+.35*I/e.D)}let m=(I,D,N)=>e.near(I,D).some(z=>I>z.x0+.001&&I<z.x1-.001&&D>z.y0+.001&&D<z.y1-.001&&N>z.z0&&N<z.z1),M=e.W*3,T=e.D*3,b=(I,D,N,z)=>{let k=D.x1-D.x0,X=D.y1-D.y0,tt=D.z1-D.z0,st=(D.z0+D.z1)/2,It=[[[D.x0,D.y0,D.z0],[k,0,0],[0,0,tt],[0,-1,0]],[[D.x0,D.y1,D.z0],[k,0,0],[0,0,tt],[0,1,0]],[[D.x0,D.y0,D.z0],[0,X,0],[0,0,tt],[-1,0,0]],[[D.x1,D.y0,D.z0],[0,X,0],[0,0,tt],[1,0,0]]];D.z1<3-.01&&It.push([[D.x0,D.y0,D.z1],[k,0,0],[0,X,0],[0,0,1]]),D.z0>.5&&D.k==="lint"&&It.push([[D.x0,D.y0,D.z0],[k,0,0],[0,X,0],[0,0,-1]]);for(let[$,at,wt,mt]of It){let ht=$[0]+at[0]/2+wt[0]/2+mt[0]*.02,St=$[1]+at[1]/2+wt[1]/2+mt[1]*.02;ht<0||St<0||ht>M||St>T||I==="wall"&&Math.hypot(...at)<.3&&m(ht,St,st)||u(I,$,at,wt,mt,z||(Math.abs(mt[2])>.5?d:Math.abs(mt[0])>.5?x:g),N)}},S=0;for(let I of e.S)I.k==="wall"||I.k==="lint"||I.k==="pillar"?b("wall",I,p):I.k==="crate"&&b("crate",I,.55,(D,N,z)=>[N,z]),++S%24===0&&await t(.5+.35*S/e.S.length);let y=(I,D,N,z,k,X,tt)=>{let st=h(l(I,D,N)),It=[[z,k],[z*1.04,k+.05],[z,k+.1],[z,k+.3],[z*1.05,k+.33],[z,k+.36],[z,X-.32],[z*1.05,X-.29],[z,X-.26],[z,X-.05],[z*1.04,X]],$=st.p.length/3;for(let[mt,ht]of It)for(let St=0;St<=tt;St++){let Pe=St/tt*6.2832,Gt=[Math.cos(Pe),Math.sin(Pe),0],Jt=[D+Gt[0]*mt,N+Gt[1]*mt,ht],re=this.light(Jt,Gt);st.p.push(...Jt),st.n.push(...Gt),st.u.push(St/tt*2,ht),st.l.push(...re.c.map(J=>Math.sqrt(Mr(J/2.6,0,1)))),st.d.push(...re.d)}for(let mt=0;mt+1<It.length;mt++)for(let ht=0;ht<tt;ht++){let St=$+mt*(tt+1)+ht;st.i.push(St,St+1,St+tt+1,St+1,St+tt+2,St+tt+1)}let at=st.p.length/3,wt=this.light([D,N,X+.03],[0,0,1]);for(let mt=0;mt<=tt;mt++){let ht=mt/tt*6.2832;st.p.push(mt?D+Math.cos(ht)*z:D,mt?N+Math.sin(ht)*z:N,X-(mt?0:.03)),st.n.push(0,0,1),st.u.push(Math.cos(ht),Math.sin(ht)),st.l.push(...wt.c.map(St=>Math.sqrt(Mr(St/2.6,0,1)))),st.d.push(...wt.d),mt>1&&st.i.push(at,at+mt-1,at+mt)}st.i.push(at,at+tt,at+1)};for(let I of e.S)I.k==="barrel"&&y("metal",(I.x0+I.x1)/2,(I.y0+I.y1)/2,.3,0,.92,n?20:12);let v=(I,D,N,z,k,X)=>{let tt=z-I,st=k-D,It=X-N,$=at=>[(at[0]+at[1])/1.3,at[2]/1.3];u("metal",[I,D,N],[tt,0,0],[0,0,It],[0,-1,0],$,1.2),u("metal",[I,k,N],[tt,0,0],[0,0,It],[0,1,0],$,1.2),u("metal",[I,D,N],[0,st,0],[0,0,It],[-1,0,0],$,1.2),u("metal",[z,D,N],[0,st,0],[0,0,It],[1,0,0],$,1.2),u("metal",[I,D,N],[tt,0,0],[0,st,0],[0,0,-1],$,1.2),u("metal",[I,D,X],[tt,0,0],[0,st,0],[0,0,1],$,1.2)},_=.1+.035;for(let I of e.S)if(I.k==="lint"){let D=I.x1-I.x0<.5,N=D?(I.y0+I.y1)/2:(I.x0+I.x1)/2,z=D?(I.x0+I.x1)/2:(I.y0+I.y1)/2,k=(X,tt,st,It)=>D?v(z-_,X,st,z+_,tt,It):v(X,z-_,st,tt,z+_,It);k(N-.75-.09,N-.75+.02,0,2.25+.09),k(N+.75-.02,N+.75+.09,0,2.25+.09),k(N-.75,N+.75,2.25-.03,2.25+.09)}if(n){let I=(D,N,z,k,X)=>{let[tt,st]=e.mid(D),It=N?tt-3/2:tt+z,$=N?st+z:st-3/2;v(N?It:It-k,N?$-k:$,X-k,N?It+3:It+k,N?$+k:$+3,X+k)};for(let D=0;D<e.W*e.D;D++){if(e.room[D]>=0)continue;let N=e.next(D),z=N.includes(D-1)||N.includes(D+1),k=N.includes(D-e.W)||N.includes(D+e.W);z&&!k?(I(D,1,1.22,.05,2.72),I(D,1,1.05,.035,2.78),I(D,1,-1.2,.07,2.68)):k&&!z&&(I(D,0,1.22,.05,2.72),I(D,0,1.05,.035,2.78),I(D,0,-1.2,.07,2.68))}}await t(.9);let R=this.M={},A={floor:[1,[.92,.94,.95],0],wall:[1,[.95,.94,.9],1],ceil:[1,[.8,.82,.84],0],crate:[1,[1,1,1],0],metal:[.8,[1,1,1],0]};for(let I in A)R[I]=new Dn({vertexShader:XM,fragmentShader:YM,defines:{QL:n,NF:3,NP:3},uniforms:{...this.U,map:{value:r[I].map},dat:{value:r[I].dat},gloss:{value:A[I][0]},tint:{value:new O(...A[I][1])},band:{value:A[I][2]},glow0:{value:0}}});this.tris=0;for(let I in o){let D=o[I],N=new Me;N.setAttribute("position",new ae(D.p,3)),N.setAttribute("normal",new na(D.n.map(k=>Math.round(k*127)),3,!0)),N.setAttribute("uv",new ae(D.u,2)),N.setAttribute("lit",new Za(D.l.map(k=>Math.round(k*255)),3,!0)),N.setAttribute("ldir",new na(D.d.map(k=>Math.round(k*127)),3,!0)),N.setIndex(D.p.length/3>65535?new Rs(D.i,1):new Cs(D.i,1)),N.computeBoundingSphere();let z=new oe(N,R[I.split("|")[0]]);z.matrixAutoUpdate=!1,this.tris+=D.i.length/3,this.g.add(z)}let U=e.lamps,B=new lr(new Vi(1.1,.24,.07),new zi({toneMapped:!1}),U.length),L=new jt,G=new Zt;if(U.forEach((I,D)=>{L.makeRotationZ(I.n<0&&e.next(e.cell(I.x,I.y)).includes(e.cell(I.x,I.y)+e.W)?Math.PI/2:0),L.setPosition(I.x,I.y,3-.035),B.setMatrixAt(D,L),B.setColorAt(D,G.setRGB(...I.c.map(N=>N*.55+.45)))}),B.computeBoundingSphere(),this.g.add(B),n){let I=document.createElement("canvas");I.width=I.height=64;let D=I.getContext("2d"),N=D.createRadialGradient(32,32,0,32,32,32);N.addColorStop(0,"rgba(255,255,255,.9)"),N.addColorStop(.2,"rgba(255,255,255,.35)"),N.addColorStop(.5,"rgba(255,255,255,.09)"),N.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=N,D.fillRect(0,0,64,64);let z=new Gi(I),k=new Float32Array(U.length*3),X=new Float32Array(U.length*3);U.forEach((st,It)=>{k.set([st.x,st.y,3-.14],It*3),X.set(st.c.map($=>$*.42),It*3)});let tt=new Me;tt.setAttribute("position",new de(k,3)),tt.setAttribute("color",new de(X,3)),this.g.add(new ja(tt,new ra({size:2.6,map:z,vertexColors:!0,transparent:!0,blending:gs,depthWrite:!1,toneMapped:!1})))}return this.verts=c,await t(1),this}dispose(){this.g.removeFromParent(),this.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}}});function $M(i){let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s=(g,x)=>{let m=new g(i,n,x);return n+=Math.ceil(m.byteLength/4)*4,m},r=s(Uint16Array,e.nv*3),a=s(Int8Array,e.nv*3),o=s(Uint8Array,e.nv*4),c=s(Uint8Array,e.nv*4),l=s(Uint8Array,e.nv*4),h=s(Uint16Array,e.ni),f=new Float32Array(e.nv*3),u=new Float32Array(e.nv*3),p=new Float32Array(e.nv*2);for(let g=0;g<e.nv;g++){for(let x=0;x<3;x++)f[g*3+x]=r[g*3+x]/65535*e.sz+e.lo[x],u[g*3+x]=(o[g*4+x]/255)**3.5;p[g*2]=o[g*4+3]/255}let d=new Me;return d.setAttribute("position",new de(f,3)),d.setAttribute("normal",new de(a,3,!0)),d.setAttribute("color",new de(u,3)),d.setAttribute("uv",new de(p,2)),d.setAttribute("skinIndex",new de(c,4)),d.setAttribute("skinWeight",new de(l,4,!0)),d.setIndex(new de(h,1)),d.addGroup(0,e.main,0),d.addGroup(e.main,e.ni-e.main,1),d.boundingSphere=new Bn(new O(0,0,1),3),d}var em,nm,im,Ih,qd,sm=nn(()=>{Mn();em=()=>window.FOES,nm={};im=i=>nm[i]=nm[i]||fetch("foe-"+i+".bin").then(t=>t.arrayBuffer()).then($M),Ih=class{constructor(t,e){this.k=t;let n=em().KIND[t],s=n.off.map((h,f)=>{let u=new ia;return u.position.set(...h),u});em().P.forEach((h,f)=>{h>=0&&s[h].add(s[f])});let r=this.mat=new cn({vertexColors:!0,metalness:0,roughness:1}),a=this.tone={value:new Zt(1,1,1)},o=this.hurt={value:0};r.onBeforeCompile=h=>{h.uniforms.tone=a,h.uniforms.hurt=o,h.vertexShader=`varying vec3 vRest; varying float vRough;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vRough = uv.x;`),h.fragmentShader=`uniform vec3 tone; uniform float hurt; varying vec3 vRest; varying float vRough;
float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float gr = h3(vRest * 420.0) * 0.6 + h3(vRest * 170.0) * 0.4; diffuseColor.rgb *= (0.84 + gr * 0.32) * tone; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.35, 0.02, 0.015), hurt);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vRough + (gr - 0.5) * 0.25, 0.05, 1.0);")};let c=new zi({vertexColors:!0,toneMapped:!1}),l=this.o=new Ja(e,[r,c]);l.frustumCulled=!1,l.add(s[0]),l.updateMatrixWorld(!0),l.bind(new Ka(s)),this.b=s,this.root=new Yt,this.root.add(l),this.root.visible=!1}arm(t,e){this.gun!==t&&(this.gun&&this.root.remove(this.gun),this.gun=t,this.grip=e,t&&(t.scale.setScalar(.0105),t.rotation.set(Math.PI/2,0,0),this.root.add(t)))}set(t,e,n,s,r){if(t.q.forEach((a,o)=>this.b[o].quaternion.set(...a)),this.b[0].position.set(...t.root),this.root.position.set(e,n,s),this.root.rotation.set(0,0,r),this.gun){let a=t.pos[11],o=.0105,[c,l,h]=this.grip;this.gun.position.set(a[0]-c*o,a[1]+.03+h*o,a[2]-l*o),this.gun.rotation.x=Math.PI/2+(this.tilt||0)}}},qd={pistol:[0,-6,6],rifle:[0,-7.5,5.8],sniper:[0,-8,6],heavy:[0,-9,7],flint:[0,-6,9],revolver:[0,-6,7],bow:[0,-7,6],rocket:[0,-9,4],ppsh:[0,-6,7],pkm:[0,-7.5,5],ak:[0,-7.5,5.8]}});function rm(i,t){let e=i.attributes.position,n=i.attributes.skinIndex,s=i.attributes.skinWeight,r=i.attributes.uv,a=e.count,o=new Map,c=new Uint32Array(a),l=[];for(let g=0;g<a;g++){let x=e.getZ(g),m=x>1.5?t*.6:t,M=0,T=-1;for(let y=0;y<4;y++)s.getComponent(g,y)>T&&(T=s.getComponent(g,y),M=n.getComponent(g,y));let b=Math.round(e.getX(g)/m)+"|"+Math.round(e.getY(g)/m)+"|"+Math.round(x/m)+"|"+M+"|"+Math.round(r.getX(g)*8),S=o.get(b);S===void 0&&(S=l.length,o.set(b,S),l.push(g)),c[g]=S}let h=new Me;for(let g in i.attributes){let x=i.attributes[g],m=new x.array.constructor(l.length*x.itemSize);l.forEach((M,T)=>{for(let b=0;b<x.itemSize;b++)m[T*x.itemSize+b]=x.array[M*x.itemSize+b]}),h.setAttribute(g,new de(m,x.itemSize,x.normalized))}let f=i.index.array,u=[],p=i.groups[0].count,d=0;for(let g=0;g<f.length;g+=3){g===p&&(d=u.length);let x=c[f[g]],m=c[f[g+1]],M=c[f[g+2]];x!==m&&m!==M&&x!==M&&u.push(x,m,M)}return p>=f.length&&(d=u.length),h.setIndex(u),h.addGroup(0,d,0),h.addGroup(d,u.length-d,1),h.boundingSphere=i.boundingSphere,h}function am(i,t){let e=i.attributes.position,n=i.attributes.uv,s=i.attributes.color,r=new Float32Array(s.array),a=vr(77),o=Array.from({length:90},()=>[a.r(-.45,.45),a.r(-.25,.3),a.r(0,1.85),a.r(.05,.13),a.i(3)]),[c,l,h,f]=ZM[t],u=i.clone();for(let p=0;p<e.count;p++){if(n.getX(p)<.6)continue;let g=e.getX(p),x=e.getY(p),m=e.getZ(p),M=(s.getX(p)+s.getY(p)+s.getZ(p))/3,T=Ph(.55+M*6.5,.6,1.5),b=1,S=0;for(let v of o){let _=1-Yd(g-v[0],(x-v[1])*.8,m-v[2])/(v[3]*(1+.35*Math.sin(g*40+m*31)));_>S&&(S=_,b=v[4])}let y=[c,l,h][b];Math.abs(g)>.27&&Math.abs(g)<.34&&m>1.2&&(y=f),r[p*3]=y[0]*T,r[p*3+1]=y[1]*T,r[p*3+2]=y[2]*T}return u.setAttribute("color",new de(r,3)),u.boundingSphere=i.boundingSphere,u.groups=i.groups,u}async function om(i,t){let e={};for(let a of["soldier","zombie","monster"])e[a]=await im(a);await t(.4);let n=i>=2?null:.014,s=i>=2?.022:.03,r=a=>({near:n?rm(a,n):a,far:rm(a,s)});return ya.t0=r(am(e.soldier,0)),await t(.6),ya.t1=r(am(e.soldier,1)),await t(.75),ya.zombie=r(e.zombie),ya.monster=r(e.monster),await t(1),Object.fromEntries(Object.entries(ya).map(([a,o])=>[a,[o.near.index.count/3,o.far.index.count/3]]))}var Ph,Yd,$d,ZM,ya,Xd,Lh,lm=nn(()=>{Mn();sm();No();Ph=(i,t,e)=>Math.max(t,Math.min(e,i)),Yd=Math.hypot,$d=i=>Math.atan2(Math.sin(i),Math.cos(i));ZM=[[[.012,.012,.014],[.042,.044,.05],[.1,.103,.112],[.75,.03,.02]],[[.034,.06,.02],[.105,.165,.052],[.2,.232,.098],[.35,1,.12]]];ya={};Xd=()=>window.FOES,Lh=class{constructor(t,e,n){this.k=t,this.kind=t[0]==="t"?"soldier":t==="brute"?"zombie":t,this.G=ya[t==="brute"?"zombie":t],this.f=new Ih(this.kind,this.G.far),this.lod=1,this.guns=n,e.add(this.f.root),this.ph=Math.random(),this.t=Math.random()*9,this.mv=[0,0],this.dn=0,this.air=0,this.gun="",this.side=Math.random()<.5?1:-1,this.kick=0,t==="brute"&&this.f.root.scale.setScalar(1.24)}near(t){let e=t?0:1;e!==this.lod&&(this.lod=e,this.f.o.geometry=t?this.G.near:this.G.far)}tone(t,e){this.f.tone.value.setRGB(t[0],t[1],t[2]),this.f.hurt.value=e}man(t,e){let n=this.f,s=Math.cos(t.yaw),r=Math.sin(t.yaw),a=t.vx*s-t.vy*r,o=t.vx*r+t.vy*s,c=1-Math.exp(-e*12);this.t+=e,this.mv[0]+=(a-this.mv[0])*c,this.mv[1]+=(o-this.mv[1])*c;let l=Yd(...this.mv);this.ph+=l*.6/(2*Math.min(.4,.16+l*.055))*e,this.dn+=((t.fl&1?1:0)-this.dn)*c,this.air+=((t.fl&2?1:0)-this.air)*c,this.kick=Math.max(0,this.kick-e*8);let h=t.fl&8;this.rl=h?(this.rl||0)+e/.55:0,this.gun!==t.gun&&t.gun!=="knife"&&(this.gun=t.gun,n.arm(this.guns(t.gun),qd[t.gun]||qd.rifle));let f=t.dead>=0,u=f?Xd().pose("soldier","die",0,{u:Ph(t.dead/1.05,0,1),side:this.side}):Xd().pose("soldier","aim",this.t,{down:h?1.35:this.dn,short:t.gun==="pistol",kick:this.kick,mv:this.mv,ph:this.ph,air:h?.8:this.air,pit:h?0:t.pitch});if(n.tilt=f||h?0:t.pitch,n.set(u,t.x,t.y,t.z,-t.yaw),n.root.rotation.order="ZXY",h){let p=Math.min(1,this.rl)*Math.PI*2,d=Yd(this.mv[0],this.mv[1])||1,g=this.mv[1]/d,x=this.mv[0]/d;n.root.rotation.set(-p*g,p*x,-t.yaw);let m=.5,M=new O(0,0,m).applyEuler(n.root.rotation);n.root.position.set(t.x-M.x,t.y-M.y,t.z+m-M.z)}n.gun&&(n.gun.visible=!f&&t.gun!=="knife"),this.P=u}beast(t,e){let n=this.f,s=this.k==="monster"?1:t.v?t.v/.62*.55:1;this.t+=e*(t.s==="walk"?Ph(s,.7,2.6):1);let r=t.s==="walk"?this.k==="monster"?"run":"walk":t.s==="rise"&&this.k==="monster"?"peek":t.s,a=Ph(t.u/(t.dur||1),0,1),o=Xd().pose(this.kind,r,this.t,{u:a,side:this.side});n.set(o,t.x,t.y,t.s==="die"&&t.u>1.8?-(t.u-1.8)*.5:0,-t.yaw),this.P=o}show(t){this.f.root.visible=t}drop(){this.f.root.removeFromParent(),this.f.mat.dispose()}}});function JM(){let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");((s,r,a,o,c,l)=>{for(let h=0;h<a;h++){let f=Math.random()*6.28,u=Math.random()**.6*o,p=s+64+Math.cos(f)*u,d=r+64+Math.sin(f)*u,g=se(c*.5,c),x=t.createRadialGradient(p,d,0,p,d,g);x.addColorStop(0,`rgba(255,255,255,${l})`),x.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=x,t.fillRect(s,r,128,128)}})(0,0,40,34,30,.16);{let s=t.createRadialGradient(192,64,0,192,64,60);s.addColorStop(0,"#fff"),s.addColorStop(.18,"rgba(255,255,255,.85)"),s.addColorStop(.45,"rgba(255,255,255,.22)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(128,0,128,128)}t.fillStyle="#fff",t.save(),t.translate(64,192),t.beginPath();for(let s=0;s<=80;s++){let r=s/80*6.283,a=34+10*Math.sin(r*3)+14*Math.abs(Math.sin(r*5.5+1))**6;t.lineTo(Math.cos(r)*a,Math.sin(r)*a)}t.fill();for(let s=0;s<16;s++){let r=Math.random()*6.28,a=se(40,58);t.beginPath(),t.arc(Math.cos(r)*a,Math.sin(r)*a,se(1,4),0,7),t.fill()}t.restore();{let s=t.createRadialGradient(192,192,0,192,192,44);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.3,"rgba(255,255,255,.95)"),s.addColorStop(.42,"rgba(255,255,255,.35)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(128,128,128,128)}return new Gi(i)}var se,cm,Dh,hm=nn(()=>{Mn();se=(i,t)=>i+Math.random()*(t-i);cm=(i,t)=>{let e=new vo;e.setAttribute("position",new de(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]);for(let[n,s]of Object.entries(t)){let r=new Is(new Float32Array(i*s),s);r.setUsage(Po),e.setAttribute(n,r)}return e.instanceCount=0,e},Dh=class i{constructor(t,e,n){this.z=e,this.n=[90,170,320,480][n],this.k=[.4,.65,1,1.3][n];let s=i.tx=i.tx||JM();this.P=[];for(let a=0;a<this.n;a++)this.P.push({on:!1,p:[0,0,0],v:[0,0,0],c:[1,1,1]});this.at=0,this.g=cm(this.n,{a:4,b:4,c:4}),this.m=new oe(this.g,new Dn({uniforms:{t:{value:s}},vertexShader:"attribute vec4 a; attribute vec4 b; attribute vec4 c; varying vec2 u; varying vec4 k; varying float ad; void main(){ float s = sin(b.x), q = cos(b.x); vec2 p = mat2(q, s, -s, q) * position.xy * a.w * vec2(1.0, b.w); u = (position.xy + 0.5) * 0.5 + vec2(b.y, 0.5); k = c; ad = b.z; vec4 e = viewMatrix * vec4(a.xyz, 1.0); float r = max(a.w, 0.0) * 0.5; if (ad > 0.0 || r > 0.2) k.a *= smoothstep(r * 0.25, r * 0.9 + 0.15, -e.z); e.xy += p; gl_Position = projectionMatrix * e; vec4 h = projectionMatrix * vec4(e.xy, min(-0.06, e.z + min(r, 0.7)), 1.0); gl_Position.z = h.z / h.w * gl_Position.w; }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec4 k; varying float ad; void main(){ float f = texture2D(t, u).a * k.a; if (f < 0.004) discard; gl_FragColor = vec4(k.rgb * f, f * ad); }",transparent:!0,depthWrite:!1,blending:Rc,blendSrc:Ic,blendDst:yo})),this.m.frustumCulled=!1,this.m.renderOrder=5,t.add(this.m),this.dn=[40,70,140,220][n],this.di=0,this.d=cm(this.dn,{o:3,x:3,y:3,c:4,w:2}),this.dm=new oe(this.d,new Dn({uniforms:{t:{value:s}},vertexShader:"attribute vec3 o; attribute vec3 x; attribute vec3 y; attribute vec4 c; attribute vec2 w; varying vec2 u; varying vec4 k; void main(){ u = (position.xy + 0.5) * 0.5 + w; k = c; gl_Position = projectionMatrix * viewMatrix * vec4(o + x * position.x + y * position.y, 1.0); }",fragmentShader:"uniform sampler2D t; varying vec2 u; varying vec4 k; void main(){ float f = texture2D(t, u).a * k.a; if (f < 0.01) discard; gl_FragColor = vec4(k.rgb, f); }",transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.dm.frustumCulled=!1,this.dm.renderOrder=1,t.add(this.dm),this.ln=24;let r=new Me;this.lp=new Float32Array(this.ln*6),this.lc=new Float32Array(this.ln*6),r.setAttribute("position",new de(this.lp,3).setUsage(Po)),r.setAttribute("color",new de(this.lc,3).setUsage(Po)),this.lm=new Qa(r,new sa({vertexColors:!0,blending:gs,transparent:!0,depthWrite:!1,toneMapped:!1})),this.lm.frustumCulled=!1,t.add(this.lm),this.L=Array.from({length:this.ln},()=>({t:1})),this.li=0,this.pts=[]}put(t,e,n,s,r,a,o,c,l=0,h=0,f=1){let u=this.P[this.at];this.at=(this.at+1)%this.n,u.on=!0,u.t=0,u.l=n;for(let p=0;p<3;p++)u.p[p]=t[p],u.v[p]=e[p],u.c[p]=a[p];u.s0=s,u.s1=r,u.a=o,u.add=c,u.g=l,u.tile=h,u.r=Math.random()*6.28,u.w=se(-1,1),u.st=f}decal(t,e,n,s,r,a){let o=this.d.attributes,c=this.di;this.di=(this.di+1)%this.dn;let l=Math.random()*6.28,h=Math.abs(e[2])>.5?[1,0,0]:[-e[1],e[0],0],f=Math.abs(e[2])>.5?[0,1,0]:[0,0,1],u=Math.cos(l)*n,p=Math.sin(l)*n;o.o.setXYZ(c,t[0]+e[0]*.006,t[1]+e[1]*.006,t[2]+e[2]*.006),o.x.setXYZ(c,h[0]*u+f[0]*p,h[1]*u+f[1]*p,h[2]*u+f[2]*p),o.y.setXYZ(c,f[0]*u-h[0]*p,f[1]*u-h[1]*p,f[2]*u-h[2]*p),o.c.setXYZW(c,...s,r),o.w.setXY(c,a[0],a[1]);for(let d of["o","x","y","c","w"])o[d].needsUpdate=!0;this.d.instanceCount=Math.min(this.dn,Math.max(this.d.instanceCount,c+1))}spark(t,e,n=6){for(let s=0;s<n*this.k;s++)this.put(t,[e[0]*se(.5,3)+se(-1.6,1.6),e[1]*se(.5,3)+se(-1.6,1.6),e[2]*se(.5,3)+se(-.5,2.6)],se(.12,.35),.03,.01,[3,1.9,.8],1,0,-9,.5)}chip(t,e,n){this.decal(t,e,n==="crate"?.07:.11,[.02,.018,.015],.95,[.5,0]),this.spark(t,e,n==="barrel"?9:4);let s=n==="crate"?[.2,.13,.07]:[.32,.3,.27];for(let r=0;r<3*this.k;r++)this.put(t,[e[0]*se(.3,1.3)+se(-.3,.3),e[1]*se(.3,1.3)+se(-.3,.3),e[2]+se(0,.7)],se(.4,.9),.08,se(.35,.6),s,.4,1,-.6)}blood(t,e,n=8,s){let r=s?[.09,.2,.02]:[.2,.006,.006];for(let o=0;o<n*this.k;o++)this.put(t,[e[0]*se(.3,2.6)+se(-.8,.8),e[1]*se(.3,2.6)+se(-.8,.8),se(-.2,1.8)],se(.3,.7),.05,.03,r,1,1,-8,.5,1.5);for(let o=0;o<2;o++)this.put(t,[e[0]*.5,e[1]*.5,.2],.35,.15,.45,r,.5,1);let a=this.z.ray(t,e,2.2);a.n&&this.decal(t.map((o,c)=>o+e[c]*a.t),a.n,se(.25,.55),[r[0]*.55,r[1]*.55,r[2]*.55],.85,[0,0]),this.pool(t,se(.2,.4),s)}pool(t,e,n){this.decal([t[0]+se(-.2,.2),t[1]+se(-.2,.2),0],[0,0,1],e,n?[.04,.09,.01]:[.09,.003,.003],.88,[0,0])}tracer(t,e){let n=this.L[this.li];this.li=(this.li+1)%this.ln,n.t=0,n.a=t,n.b=e}flash(t,e,n,s){this.pts.push({p:t,c:e,r:n,l:s,t:0}),this.pts.length>6&&this.pts.shift()}smoke(t,e=1){this.put(t,[se(-.2,.2),se(-.2,.2),se(.2,.6)],se(.8,1.5),.15*e,.6*e,[.3,.29,.28],.3,1)}boom(t,e){let n=e?1.5:1;this.flash(t,[16*n,9*n,3.6*n],9*n,.5);for(let r=0;r<16*this.k;r++){let a=se(0,6.28),o=se(-.2,1),c=Math.sqrt(Math.max(0,1-o*o)),l=se(1.5,5.5)*n;this.put(t,[Math.cos(a)*c*l,Math.sin(a)*c*l,o*l],se(.25,.55),.35*n,se(1,1.8)*n,[2.6,1.05,.25],.85,.1,1,0,1)}for(let r=0;r<14*this.k;r++){let a=se(0,6.28),o=se(.5,2.6)*n;this.put([t[0],t[1],t[2]+.2],[Math.cos(a)*o,Math.sin(a)*o,se(.2,1.7)],se(1.4,3),.5*n,se(1.6,2.8)*n,[.055,.05,.047],.55,1,.2)}for(let r=0;r<26*this.k;r++)this.put(t,[se(-9,9),se(-9,9),se(0,9)],se(.3,.9),.05,.015,[4,2,.6],1,0,-9,.5);let s=this.z.ray(t,[0,0,-1],1.5);s.n&&this.decal([t[0],t[1],t[2]-s.t],[0,0,1],2*n,[.008,.007,.006],.85,[0,.5])}step(t,e){let n=this.g.attributes,s=0,r=n.a.array,a=n.b.array,o=n.c.array;for(let l of this.P){if(!l.on)continue;l.t+=t;let h=l.t/l.l;if(h>=1){l.on=!1;continue}l.v[2]+=l.g*t;let f=l.g<-3?1:Math.exp(-t*2.6);for(let g=0;g<3;g++)l.v[g]*=f,l.p[g]+=l.v[g]*t;l.p[2]<.02&&(l.p[2]=.02,l.g<-3&&(l.v[2]*=-.3,l.v[0]*=.5,l.v[1]*=.5));let u=l.s0+(l.s1-l.s0)*Math.sqrt(h),p=l.a*Math.min(1,h*12)*(1-h)**(l.add?1.2:.7),d=s*4;r[d]=l.p[0],r[d+1]=l.p[1],r[d+2]=l.p[2],r[d+3]=u,a[d]=l.r+l.w*l.t,a[d+1]=l.tile,a[d+2]=l.add,a[d+3]=l.st,o[d]=l.c[0],o[d+1]=l.c[1],o[d+2]=l.c[2],o[d+3]=p,s++}if(this.g.instanceCount=s,this.m.visible=s>0,s)for(let l of["a","b","c"])n[l].clearUpdateRanges(),n[l].addUpdateRange(0,s*4),n[l].needsUpdate=!0;let c=!1;this.L.forEach((l,h)=>{let f=h*6;if(l.t>=.07){this.lc.fill(0,f,f+6);return}c=!0,l.t+=t;let u=1-l.t/.09,p=Math.min(.8,l.t/.07);for(let d=0;d<3;d++)this.lp[f+d]=l.a[d]+(l.b[d]-l.a[d])*p*.5,this.lp[f+3+d]=l.b[d];this.lc.set([.4*u,.28*u,.12*u,1.1*u,.8*u,.35*u],f)}),(c||this.lon)&&(this.lm.geometry.attributes.position.needsUpdate=this.lm.geometry.attributes.color.needsUpdate=!0),this.lon=c,this.lm.visible=c;for(let l of this.pts)l.t+=t;this.pts=this.pts.filter(l=>l.t<l.l);for(let l=0;l<3;l++){let h=this.pts[this.pts.length-1-l];if(!h){e.ptC.value[l].set(0,0,0,0);continue}let f=(1-h.t/h.l)**2;e.ptP.value[l].set(...h.p),e.ptC.value[l].set(h.c[0]*f,h.c[1]*f,h.c[2]*f,h.r)}}clear(){this.P.forEach(t=>{t.on=!1}),this.d.instanceCount=0,this.di=0,this.pts=[]}}});function Ma(i){return new uo({color:0,emissive:16777215,emissiveIntensity:i})}var Uh,um=nn(()=>{Mn();Uh=class extends us{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Vi;t.deleteAttribute("uv");let e=new cn({side:yn}),n=new cn,s=new ur(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new lr(t,n,6),o=new dn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new oe(t,Ma(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new oe(t,Ma(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new oe(t,Ma(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new oe(t,Ma(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let u=new oe(t,Ma(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new oe(t,Ma(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function fm(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Me;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=dm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][u]);let d=dm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}}return c}function dm(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new de(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let g=h.getComponent(u,d);o.setComponent(u+f,d,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}function pm(i,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let n=i.index?i.toNonIndexed():i,s=n.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let S=0;S<r;S++)a[3*S+0]=s.getX(S),a[3*S+1]=s.getY(S),a[3*S+2]=s.getZ(S)}let o=Math.cos(t),c=(1+1e-10)/e,l=r/3,h=new Float64Array(l*3);for(let S=0;S<l;S++){let y=9*S,v=a[y+0],_=a[y+1],R=a[y+2],A=a[y+3],U=a[y+4],B=a[y+5],L=a[y+6],G=a[y+7],I=a[y+8],D=L-A,N=G-U,z=I-B,k=v-A,X=_-U,tt=R-B,st=N*tt-z*X,It=z*k-D*tt,$=D*X-N*k,at=1/(Math.sqrt(st*st+It*It+$*$)||1);h[3*S+0]=st*at,h[3*S+1]=It*at,h[3*S+2]=$*at}let f=new Int32Array(r),u=new Float64Array(r*3),p=1;for(;p<r*2;)p<<=1;let d=p-1,g=new Int32Array(p),x=0;for(let S=0;S<r;S++){let y=3*S,v=Math.trunc(a[y+0]*c),_=Math.trunc(a[y+1]*c),R=Math.trunc(a[y+2]*c),A=(Math.imul(v,73856093)^Math.imul(_,19349663)^Math.imul(R,83492791))&d;for(;;){let U=g[A];if(U===0){let L=3*x;u[L+0]=v,u[L+1]=_,u[L+2]=R,g[A]=x+1,f[S]=x++;break}let B=3*(U-1);if(u[B+0]===v&&u[B+1]===_&&u[B+2]===R){f[S]=U-1;break}A=A+1&d}}let m=new Int32Array(x+1);for(let S=0;S<r;S++)m[f[S]+1]++;for(let S=0;S<x;S++)m[S+1]+=m[S];let M=new Int32Array(r),T=m.slice(0,x);for(let S=0;S<l;S++){let y=3*S;M[T[f[y+0]]++]=S,M[T[f[y+1]]++]=S,M[T[f[y+2]]++]=S}let b=new Float32Array(r*3);for(let S=0;S<l;S++){let y=3*S,v=h[y+0],_=h[y+1],R=h[y+2];for(let A=0;A<3;A++){let U=y+A,B=f[U],L=0,G=0,I=0;for(let N=m[B],z=m[B+1];N<z;N++){let k=3*M[N],X=h[k+0],tt=h[k+1],st=h[k+2];v*X+_*tt+R*st>o&&(L+=X,G+=tt,I+=st)}let D=1/(Math.sqrt(L*L+G*G+I*I)||1);b[3*U+0]=L*D,b[3*U+1]=G*D,b[3*U+2]=I*D}}return n.setAttribute("normal",new de(b,3,!1)),n}var KM,$T,mm=nn(()=>{Mn();KM=new Float64Array(1),$T=new Int32Array(KM.buffer)});function zt(i,t,e,n,s=.1){let[r,a,o,c]=Array.isArray(s)?s:[s,s,s,s];return[[i+r,e],[t-a,e],[t,e+a],[t,n-o],[t-o,n],[i+c,n],[i,n-c],[i,e+r]]}function ce(i,t=!0){let e=[],n=(o,c,l)=>e.push(...o,...c,...l),s=i.map(([o,c])=>c.map(([l,h])=>[l,h,o])),r=s[0].length;for(let o=0;o+1<s.length;o++)for(let c=0;c<r;c++){let l=(c+1)%r,h=s[o][c],f=s[o][l],u=s[o+1][l],p=s[o+1][c];n(h,f,u),n(h,u,p)}if(t){let o=(c,l)=>{ls.triangulateShape(c.map(f=>new ft(f[0],f[1])),[]).forEach(([f,u,p])=>l?n(c[f],c[p],c[u]):n(c[f],c[u],c[p]))};o(s[0],!0),o(s[s.length-1],!1)}let a=new Me;return a.setAttribute("position",new ae(e,3)),a}function $i(i,t,e,n=.1){let s=QM(e,n);return ce([[i,s],[i+n,e],[t-n,e],[t,s]])}function j(i,t,e=.12,n=[],s=0,r=2){let a=new ps;typeof i=="function"?i(a):a.setFromPoints(i.map(c=>new ft(c[0],c[1]))),n.forEach(c=>{let l=new fs;typeof c=="function"?c(l):l.setFromPoints(c.map(h=>new ft(h[0],h[1]))),a.holes.push(l)});let o=new Ds(a,{depth:Math.max(.01,t-2*e),bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:r,curveSegments:10});return o.translate(0,0,-(t-2*e)/2),o.rotateY(Math.PI/2),o.translate(s,0,0),o}function Re(i,t,e,n,s,r=18){let a=Q([[-s,e*.8],[-s+e*.2,e],[-n-e*.2,e],[-n,e*.8]],r);return a.rotateY(-Math.PI/2),a.translate(0,t,i),a}function jM(i,t){i=i.index?i.toNonIndexed():i;for(let u of Object.keys(i.attributes))u!=="position"&&i.deleteAttribute(u);i=pm(i,t.crease||.55);let e=i.attributes.position,n=e.count,s=new Float32Array(n*2),r=new Float32Array(n*3),a=new O,o=new O,c=new O,l=new O,h=new O,f=new O;for(let u=0;u<n;u+=3){a.fromBufferAttribute(e,u),o.fromBufferAttribute(e,u+1),c.fromBufferAttribute(e,u+2),l.subVectors(o,a),h.subVectors(c,a),f.crossVectors(l,h);let p=f.length(),d=Math.max(l.length(),h.length(),o.distanceTo(c)),g=d>0?p/d:0;f.divideScalar(p||1);let x=Math.abs(f.x),m=Math.abs(f.y),M=Math.abs(f.z),T=t.wear&&g<.17?t.wear:0,b=t.off||0;[a,o,c].forEach((S,y)=>{let v=x>=m&&x>=M?[S.z,S.y]:m>=M?[S.x+3.3,S.z]:[S.x,S.y+5.1];s[(u+y)*2]=v[0]+b,s[(u+y)*2+1]=v[1]+b*.7;let _=Math.sin(S.z*1.7+S.y*2.3)*Math.sin(S.z*.63-S.x*1.9),R=1+T*Math.max(0,.55+_);for(let A=0;A<3;A++)r[(u+y)*3+A]=R})}return i.setAttribute("uv",new de(s,2)),i.setAttribute("color",new de(r,3)),i}function xm(i){return()=>(i=i*1664525+1013904223>>>0,i/4294967296)}function br(i,t,e,n,s=1,r=1){let a=new Float32Array(i*i),o=1,c=0,l=xm(n);for(let h=0;h<e;h++,t*=2,o*=.5){let f=Math.max(1,Math.round(t*s)),u=Math.max(1,Math.round(t*r)),p=new Float32Array(f*u).map(()=>l());c+=o;for(let d=0;d<i;d++){let g=d/i*u,x=g|0,m=g-x,M=m*m*(3-2*m),T=x%u*f,b=(x+1)%u*f;for(let S=0;S<i;S++){let y=S/i*f,v=y|0,_=y-v,R=_*_*(3-2*_),A=v%f,U=(v+1)%f;a[d*i+S]+=o*((p[T+A]*(1-R)+p[T+U]*R)*(1-M)+(p[b+A]*(1-R)+p[b+U]*R)*M)}}}for(let h=0;h<a.length;h++)a[h]/=c;return a}function gm(i,t,e,n,s=0,r=3.2){let a=document.createElement("canvas");a.width=a.height=i;let o=a.getContext("2d",{willReadFrequently:!0}),c=xm(e);o.lineCap="round";for(let f=0;f<t;f++){let u=s+(c()-.5)*r,p=n*(.2+c()),d=c()*i,g=c()*i,x=.5+c()*.9;o.strokeStyle=`rgba(255,255,255,${.12+c()*.6})`,o.lineWidth=x;for(let m of[-i,0,i])for(let M of[-i,0,i])o.beginPath(),o.moveTo(d+m,g+M),o.quadraticCurveTo(d+m+Math.cos(u)*p*.5+(c()-.5)*6,g+M+Math.sin(u)*p*.5,d+m+Math.cos(u)*p,g+M+Math.sin(u)*p),o.stroke()}let l=o.getImageData(0,0,i,i).data,h=new Float32Array(i*i);for(let f=0;f<h.length;f++)h[f]=l[f*4+3]/255;return h}function Zd(i,t,e,n){let s=new Uint8Array(i*i*4);for(let a=0;a<i;a++)for(let o=0;o<i;o++){let c=(a*i+o)*4,l=t(a*i+o,o,a);s[c]=l[0],s[c+1]=l[1],s[c+2]=l[2],s[c+3]=255}let r=new ki(s,i,i);return r.wrapS=r.wrapT=hs,r.repeat.set(1/n,1/n),r.magFilter=un,r.minFilter=Mi,r.generateMipmaps=!0,r.anisotropy=4,e&&(r.colorSpace=ln),r.needsUpdate=!0,r}function wi(i,t,e,n,s,r={}){let a=Array.from({length:i*i},(l,h)=>e(h)),o=Zd(i,l=>[Hs(a[l].c[0]),Hs(a[l].c[1]),Hs(a[l].c[2])],!0,t),c=Zd(i,l=>[255,Hs(a[l].r),Hs(a[l].m)],!1,t);return new cn({map:o,roughnessMap:c,metalnessMap:c,roughness:1,metalness:1,normalMap:t2(i,n,s,t),vertexColors:!0,envMapIntensity:1,...r})}function vm(i=512){let t=br(i,3,5,11),e=br(i,24,3,12),n=br(i,128,2,13),s=gm(i,260,5,i*.16),r=gm(i,46,9,i*.3),a=br(i,200,2,21,.03,1),o=br(i,90,2,31),c=u=>Float32Array.from({length:i*i},(p,d)=>u(d,d%i,d/i|0)),l={};l.steel=wi(i,9,u=>{let p=Math.min(1,Bo(.62,.8,t[u])*Bo(.45,.7,e[u])*.55+r[u]*.55),d=.29+(t[u]-.5)*.09+(n[u]-.5)*.05;return{c:[Jn(d,.56,p),Jn(d*1.02,.555,p),Jn(d*1.08,.55,p)],r:Math.min(.9,.36+(e[u]-.5)*.3+t[u]*.12+s[u]*.1-p*.08),m:.94}},c(u=>n[u]*.35+e[u]*.2-s[u]*.55-r[u]*.7),.9),l.alu=wi(i,7,u=>{let p=r[u]*.4,d=.25+(t[u]-.5)*.07+(o[u]-.5)*.05;return{c:[Jn(d,.5,p),Jn(d*1.01,.5,p),Jn(d*1.04,.51,p)],r:.5+(n[u]-.5)*.24+(t[u]-.5)*.18,m:.82}},c(u=>n[u]*.7-r[u]*.8),.45),l.poly=wi(i,5,u=>{let p=.17+(t[u]-.5)*.03+(n[u]-.5)*.04+s[u]*.05;return{c:[p,p,p*1.03],r:.66+(o[u]-.5)*.25-t[u]*.08,m:0}},c(u=>n[u]*.8+o[u]*.25),1.5),l.grip=wi(i,4,u=>{let p=u%i,d=u/i|0,g=i/16,x=Math.abs((p+d)%g/g-.5)*2,m=Math.abs((p-d+i*4)%g/g-.5)*2,M=1-Math.max(x,m),T=.095+M*.09+(n[u]-.5)*.03;return{c:[T,T,T*1.02],r:.78-M*.12,m:0}},c((u,p,d)=>{let g=i/16,x=Math.abs((p+d)%g/g-.5)*2,m=Math.abs((p-d+i*4)%g/g-.5)*2;return(1-Math.max(x,m))*3+n[u]*.2}),1.6),l.bright=wi(i,6,u=>{let p=.56+(a[u]-.5)*.18+(t[u]-.5)*.1;return{c:[p,p*.985,p*.96],r:.24+a[u]*.2+s[u]*.1,m:1}},c(u=>a[u]+s[u]*.4),.7);let h=br(i,70,3,41,.05,1),f=br(i,190,2,43,.04,1);return l.wood=wi(i,11,u=>{let p=u/i|0,d=.5+.5*Math.sin((p/i*9+t[u]*5)*6.283),g=d*.4+h[u]*.45+(f[u]-.5)*.5;return{c:[.17+g*.24,.085+g*.15,.04+g*.075],r:.36+f[u]*.22+s[u]*.06,m:0}},c(u=>f[u]*.8+h[u]*.4+r[u]*-.2),.8),l.grip2=wi(i,3,u=>{let p=u%i,d=u/i|0,g=i/12,x=Math.abs((p+d)%g/g-.5)*2,m=Math.abs((p-d+i*4)%g/g-.5)*2,M=1-Math.max(x,m);return{c:[.17+M*.2,.075+M*.1,.032+M*.04],r:.6-M*.1,m:0}},c((u,p,d)=>{let g=i/12,x=Math.abs((p+d)%g/g-.5)*2,m=Math.abs((p-d+i*4)%g/g-.5)*2;return(1-Math.max(x,m))*3}),1.4),l.gold=wi(i,6,u=>{let p=Bo(.4,.75,t[u])*.6+e[u]*.25;return{c:[.8-p*.32,.6-p*.3,.27-p*.14],r:.26+p*.35+s[u]*.12,m:1}},c(u=>e[u]*.4-s[u]*.5),.5),l.blue=wi(i,8,u=>{let p=r[u]*.5+Bo(.6,.85,t[u])*.35;return{c:[Jn(.15,.45,p),Jn(.165,.43,p),Jn(.205,.41,p)],r:.3+(e[u]-.5)*.25+s[u]*.1,m:.95}},c(u=>e[u]*.3-s[u]*.4),.5),l.olive=wi(i,7,u=>{let p=Bo(.66,.74,t[u]*.5+e[u]*.5)+r[u]*.4,d=.9+(e[u]-.5)*.3;return{c:[Jn(.17*d,.33,p),Jn(.19*d,.32,p),Jn(.1*d,.3,p)],r:Jn(.62,.42,p)+(n[u]-.5)*.2,m:Math.min(1,p)*.8}},c(u=>n[u]*.9+e[u]*.5-r[u]*.6),1.2),l.lens=new ca({color:1773624,roughness:.05,metalness:.4,envMapIntensity:2,iridescence:1,iridescenceIOR:1.8,side:Un}),l.brass=wi(256,3,u=>{let p=(u/256|0)*2*i+u%256*2,d=t[p%(i*i)];return{c:[.88-d*.12,.68-d*.14,.33-d*.08],r:.34+d*.2,m:1}},new Float32Array(65536),0),l.dark=new cn({color:328965,roughness:.95,metalness:0,vertexColors:!0}),l.glow=new cn({color:731664,emissive:5767018,emissiveIntensity:1.1,roughness:.4,vertexColors:!0}),l.red=new cn({color:7998730,emissive:16722456,emissiveIntensity:.35,roughness:.5,vertexColors:!0}),l.glass=new ca({color:10470655,roughness:.02,metalness:0,transparent:!0,opacity:.1,envMapIntensity:1.6,side:Un,depthWrite:!1}),l}var Ke,QM,rt,Q,Ws,le,Ot,Hs,Jn,Bo,t2,Sr=nn(()=>{Mn();mm();Ke=(i,t=24,e=0,n=0,s=1)=>Array.from({length:t},(r,a)=>{let o=a/t*Math.PI*2;return[e+Math.cos(o)*i,n+Math.sin(o)*i*s]}),QM=(i,t)=>{let e=0,n=0;i.forEach(a=>{e+=a[0]/i.length,n+=a[1]/i.length});let s=Math.max(...i.map(a=>Math.abs(a[0]-e))),r=Math.max(...i.map(a=>Math.abs(a[1]-n)));return i.map(([a,o])=>[e+(a-e)*(1-t/s),n+(o-n)*(1-t/r)])};rt=(i,t,e,n,s,r,a=.06)=>$i(s,r,zt(i,t,e,n,a),Math.min(a,(r-s)/3)),Q=(i,t=32,e=0,n=0,s=!0)=>ce(i.map(([r,a])=>[r,Ke(Math.max(a,.001),t,e,n)]),s);Ws=(i,t,e,n)=>s=>{let r=(n-e)/2,a=(e+n)/2;s.moveTo(i+r,e),s.lineTo(t-r,e),s.absarc(t-r,a,r,-Math.PI/2,Math.PI/2,!1),s.lineTo(i+r,n),s.absarc(i+r,a,r,Math.PI/2,Math.PI*1.5,!1)},le=(i,t=0,e=0,n=0,s=0,r=0,a=0)=>(s&&i.rotateX(s),r&&i.rotateY(r),a&&i.rotateZ(a),i.translate(t,e,n),i);Ot=class{constructor(t){this.m=t,this.l={},this.g=new Yt,this.n=0}add(t,e,n={}){let s={steel:1.5,alu:.6,poly:.3,bright:.4,gold:.5,blue:1.2,olive:1}[t]||0;return(this.l[t]=this.l[t]||[]).push(jM(e,{wear:n.wear===void 0?s:n.wear,crease:n.crease,off:this.n++*1.37})),this}both(t,e,n){this.add(t,e(1),n);let s=e(1);s.scale(-1,1,1);let r=s.index?s.toNonIndexed():s,a=r.attributes.position;for(let o=0;o<a.count;o+=3){let c=a.getX(o+1),l=a.getY(o+1),h=a.getZ(o+1);a.setXYZ(o+1,a.getX(o+2),a.getY(o+2),a.getZ(o+2)),a.setXYZ(o+2,c,l,h)}return this.add(t,r,n)}done(){for(let t of Object.keys(this.l)){let e=new oe(fm(this.l[t]),this.m[t]);e.frustumCulled=!1,this.g.add(e)}return this.l=null,this.g}};Hs=i=>Math.max(0,Math.min(255,i*255)),Jn=(i,t,e)=>i+(t-i)*e,Bo=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},t2=(i,t,e,n)=>(e*=i/512*.8,Zd(i,(s,r,a)=>{let o=(t[a*i+(r+1)%i]-t[a*i+(r+i-1)%i])*e,c=(t[(a+1)%i*i+r]-t[(a+i-1)%i*i+r])*e,l=1/Math.sqrt(o*o+c*c+1);return[Hs(-o*l/2+.5),Hs(-c*l/2+.5),Hs(l/2+.5)]},!1,n))});function Kn(i,t,e,n){let s=new Ot(i);return s.add("brass",Q([[-e/2,t*.86],[-e/2+.03,t*(n?.9:.86)],[e/2-.22,t],[e/2-.2,t*.86],[e/2-.12,t*.86],[e/2-.1,t],[e/2,t]],14),{crease:.9}),n&&s.add("bright",Q([[-e/2-n,.02],[-e/2-n*.8,t*.36],[-e/2-n*.4,t*.7],[-e/2,t*.85]],14),{crease:1.2}),s.done()}function _m(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i);e.add("poly",j(g=>{g.moveTo(-9.4,-.98),g.lineTo(-10.1,-1.25),g.quadraticCurveTo(-10.3,-1.75,-9.2,-1.95),g.quadraticCurveTo(-7.7,-2.35,-7.75,-3.5),g.quadraticCurveTo(-8,-6,-9.4,-8.4),g.quadraticCurveTo(-10.3,-10.2,-10.55,-11.5),g.lineTo(-10.3,-11.9),g.lineTo(-5.3,-12.7),g.quadraticCurveTo(-4.5,-9.6,-3.7,-8.1),g.quadraticCurveTo(-3.55,-7.6,-3.2,-7.2),g.quadraticCurveTo(-2.7,-5.6,-2.45,-4.75),g.lineTo(1.7,-4.75),g.quadraticCurveTo(2.95,-4.7,3.1,-3.5),g.lineTo(3.2,-2.75),g.lineTo(8.7,-2.6),g.lineTo(9,-2.2),g.lineTo(9,-.98)},2.5,.3,[g=>{g.moveTo(-2.2,-2.3),g.quadraticCurveTo(-2.45,-3.4,-2,-4.1),g.lineTo(1.5,-4.15),g.quadraticCurveTo(2.45,-4.05,2.5,-3.2),g.lineTo(2.4,-2.3)}],0,4),{crease:.7}),e.both("grip",()=>j(g=>{g.moveTo(-8,-4.3),g.quadraticCurveTo(-8.4,-6.4,-9.5,-8.5),g.quadraticCurveTo(-10.1,-9.9,-10.25,-11.1),g.lineTo(-5.7,-11.8),g.quadraticCurveTo(-5,-9.4,-4.3,-8.2),g.quadraticCurveTo(-3.6,-6.6,-3.3,-5.4),g.quadraticCurveTo(-4.4,-4.5,-5.4,-4.4)},.3,.13,[],1.2,3));for(let g=0;g<9;g++)e.add("poly",rt(-.95,.95,-.09,.09,-.16,.16,.06).applyMatrix4(new jt().makeRotationX(.32).setPosition(0,-4-g*.82,7.86+Math.max(0,g-1)*.31)),{wear:0});for(let g=0;g<4;g++)e.add("dark",rt(-1.28,1.28,-2.72,-2.45,-8.1+g*1.15,-7.6+g*1.15,.03));e.both("alu",()=>rt(1.2,1.34,-2.05,-1.75,-8.6,-3.4,.05)),e.add("steel",rt(-.75,.75,-1.05,-.7,-8.6,8.6,.05),{wear:0}),e.add("steel",j([[-3.3,-1.25],[-2.8,-1.05],[.9,-1.1],[1.3,-1.35],[1.1,-1.65],[-1.6,-1.6],[-2.4,-1.75],[-3.3,-1.65]],.26,.07,[],-1.34));for(let g=0;g<4;g++)e.add("steel",rt(-1.54,-1.42,-1.62,-1.28,2.5+g*.2,2.6+g*.2,.03));e.add("steel",j([[1.9,-1.35],[3.1,-1.35],[3.1,-1.75],[1.9,-1.75]],2.86,.08)),e.add("steel",Re(-1.3,-1.9,.17,-1.29,1.29)),e.add("steel",Re(6.3,-2.3,.15,-1.29,1.29)),e.add("steel",Re(3.4,-4.35,.42,-1.5,-1.1)),e.add("poly",j(g=>{g.moveTo(-.75,-1.9),g.lineTo(.35,-1.9),g.quadraticCurveTo(.05,-2.9,.65,-3.75),g.lineTo(.35,-3.95),g.quadraticCurveTo(-.55,-3.4,-.75,-1.9)},.75,.13,[],0,3)),e.add("steel",j(g=>{g.moveTo(.1,-2.2),g.lineTo(.36,-2.2),g.quadraticCurveTo(.12,-2.95,.6,-3.6),g.lineTo(.4,-3.6),g.quadraticCurveTo(-.15,-3,.1,-2.2)},.24,.04));let r=Q([[-9.75,.44],[-9.45,.44]],28,0,.1);e.add("bright",ce([[-9.7,Ke(.72,28,0,.1)],[-9.62,Ke(.78,28,0,.1)],[-4.3,Ke(.78,28,0,.1)]]),{wear:0}),e.add("dark",le(r,0,0,-.02)),e.add("bright",rt(-.93,.93,-.75,1.13,-4.3,-.6,.12),{wear:0}),e.add("bright",Q([[-9.5,.3],[-9.45,.36],[-9,.36]],18,0,-1.05),{wear:0});let a=(g,x)=>zt(-g,g,-.95,x,[.06,.06,.5,.5]),o=a(1.27,1.32),c=a(1.2,1.22);n.add("steel",ce([[-9.35,a(1.02,1.04)],[-9.2,a(1.14,1.16)],[-8.2,c],[-7.9,o],[-4.35,o]]),{crease:.4});let l=[[-1.21,-.95],[1.21,-.95],[1.27,-.89],[1.27,-.15],[.98,-.12],[.95,1.05],[.1,1.32],[-.77,1.32],[-1.27,.82],[-1.27,-.89]];n.add("steel",ce([[-4.35,l],[-.6,l]])),n.add("steel",ce([[-.6,o],[9.05,o],[9.2,a(1.14,1.16)]]),{crease:.4}),n.add("bright",rt(.75,1.3,.05,.42,-.62,1.7,.05),{wear:0});for(let g=0;g<8;g++)n.both("steel",()=>j([[-8.7+g*.5,-.8],[-8.48+g*.5,-.8],[-8.18+g*.5,.72],[-8.4+g*.5,.72]],.13,.045,[],1.3,1));for(let g=0;g<5;g++)n.both("steel",()=>j([[5+g*.5,-.7],[5.22+g*.5,-.7],[5.52+g*.5,.65],[5.3+g*.5,.65]],.13,.045,[],1.3,1));for(let g=0;g<26;g++)n.add("steel",rt(-.62,.62,1.29,1.35,.3+g*.24,.42+g*.24,.025),{wear:.6});n.add("poly",$i(9.12,9.3,zt(-.82,.82,-.8,.92,.22),.05)),n.add("dark",Q([[9.3,.3],[9.31,.3]],20,0,-.1)),n.add("steel",Q([[9.28,.2],[9.34,.17]],18,0,-.1)),n.add("steel",j([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],-.78)),n.add("steel",j([[-8.6,1.28],[-6.9,1.28],[-7.25,1.62],[-7.9,2.02],[-8.6,2.02]],.72,.05,[],.78)),n.add("steel",rt(-1.13,1.13,1.26,1.5,6.95,8.58,.05));for(let g of[-.78,.78])n.add("glow",Q([[8.6,.13],[8.63,.12]],14,g,1.76));n.add("steel",j([[8.5,1.2],[6.9,1.28],[7,1.95],[7.5,1.98]],.36,.05)),n.add("glow",Q([[-6.98,.13],[-6.95,.12]],14,0,1.76));let h=new jt().makeRotationX(-.245).setPosition(0,-1.6,5.35),f=g=>g.applyMatrix4(h);s.add("steel",f(j([[-1.65,-10.6],[1.55,-10.6],[1.55,0],[-1.65,0]],1.75,.2))),s.add("poly",f(j([[-2.45,-11.45],[2.2,-11.45],[2.35,-10.75],[-2.35,-10.75]],2.7,.18)));for(let g=0;g<5;g++)s.both("dark",()=>f(Re(1.1,-2-g*1.7,.14,.85,.89)));let u=new Yt;u.add(s.done());let p=Kn(i,.48,1.9,.9);p.position.set(0,-1.35,5.2),u.add(p);let d=n.done();return t.add(e.done(),d,u),t.userData={slide:d,mag:u,magDir:new O(0,-Math.cos(.245),Math.sin(.245)),travel:4.2,muzzle:-10,port:new O(1.2,.7,-2.4),sight:1.98,brass:[.48,1.9]},t}function ym(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i),a=zt(-1.55,1.55,-1.5,1.95,[.15,.15,.75,.75]);e.add("alu",ce([[-12.2,a],[-4.6,a]]));let o=[[-1.4,-1.5],[1.4,-1.5],[1.55,-1.35],[1.55,-.75],[1.05,-.7],[1.05,.75],[1.55,.8],[1.55,1.2],[.8,1.95],[-.8,1.95],[-1.55,1.2],[-1.55,-1.35]];e.add("alu",ce([[-4.6,o],[1.4,o]])),e.add("alu",ce([[1.4,a],[6.85,a],[7,zt(-1.4,1.4,-1.35,1.8,[.15,.15,.7,.7])]])),e.add("dark",rt(.2,1.04,-.7,.75,-4.6,1.4,.01)),e.add("alu",j([[-6.4,1.1],[-1.5,1.1],[-1.9,.6],[-3.6,-.2],[-6,-.2]],.7,.2,[],1.7)),e.add("steel",le(Q([[0,.62],[1.5,.62],[1.62,.52]],20),1.75,-.1,4.4,0,.5)),e.add("steel",j([[-1.4,-1],[4.6,-1],[4.6,-.75],[-1.4,-.75]],.16,.05,[],1.62)),e.add("steel",rt(-2.15,2.15,1.3,1.72,6.2,7.25,.12)),e.add("steel",rt(-.6,.6,1.25,1.7,3,6.4,.08)),e.add("steel",j([[-7.3,1.25],[-5.7,1.25],[-5.4,1.72],[-7.2,1.72]],.45,.1,[],-2.2)),e.add("steel",Q([[6.9,1.5],[7.3,1.62],[7.6,1.62],[7.7,1.5]],32),{wear:0}),e.add("poly",Q([[7.6,1.3],[7.9,1.25],[7.95,1.1]],32)),e.add("dark",Q([[7.9,.45],[7.97,.42]],20)),e.add("steel",j([[-7,-1.4],[-7.35,-1.4],[-7.35,-2.7],[-7,-2.7]],2.2,.08)),e.add("alu",ce([[-35.6,zt(-.8,.8,1.9,2.3,.02)],[6.8,zt(-.8,.8,1.9,2.3,.02)]]));for(let _=0;_<42;_++)e.add("alu",ce([[-35.5+_,zt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])],[-35.45+_,zt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35.05+_,zt(-1.06,1.06,2.28,2.8,[.2,.2,.2,.2])],[-35+_,zt(-.85,.85,2.3,2.72,[.02,.02,.16,.16])]]));let c=23.4,l=(_,R)=>{let A=[];if(R)for(let U=0;U<4;U++)A.push(Ws(1.5+U*5.4,5.7+U*5.4,-.36,.36));return j([[0,-_/2],[c,-_/2],[c,_/2],[0,_/2]],.3,.07,A,1.98,2)};for(let _=0;_<8;_++)_!==2&&e.add("alu",le(l(1.72,!0),0,0,-12.2,0,0,_*Zi/4));e.add("alu",ce([[-12.6,Ke(2.16,8).map(([_,R])=>[_*Math.cos(Zi/8)-R*Math.sin(Zi/8),_*Math.sin(Zi/8)+R*Math.cos(Zi/8)])],[-11.9,Ke(2.16,8).map(([_,R])=>[_*Math.cos(Zi/8)-R*Math.sin(Zi/8),_*Math.sin(Zi/8)+R*Math.cos(Zi/8)])]])),e.add("steel",Q([[-41.5,.78],[-37,.78],[-36.8,.92],[-28,.92],[-27.8,1.1],[-12,1.15]],28),{wear:0}),e.add("steel",rt(-.95,.95,-.95,1.55,-33,-30.8,.15)),e.add("steel",Q([[-31,.24],[-12,.24]],12,0,1.25),{wear:0}),e.add("steel",Q([[-41.9,1.15],[-41.6,1.25],[-41,1.25],[-40.8,1.1]],28),{wear:0});for(let _=0;_<4;_++)e.add("steel",Q([[-46.9+_*1.25,1.02],[-46.8+_*1.25,1.16],[-46.35+_*1.25,1.16],[-46.25+_*1.25,1.02]],28),{wear:0});for(let _ of[0,Zi])e.add("steel",le(rt(-.45,.45,.72,1.08,-46.6,-41.8,.08),0,0,0,0,0,_));e.add("dark",Q([[-46.7,.72],[-41.8,.72]],20)),e.add("dark",Q([[-46.92,.4],[-46.9,.4]],18)),e.add("alu",j(_=>{_.moveTo(11.6,-1.5),_.lineTo(11.6,-2.6),_.lineTo(11,-5.9),_.lineTo(4,-5.2),_.lineTo(3.4,-3.9),_.lineTo(-3.4,-3.3),_.lineTo(-7,-2.6),_.lineTo(-7,-1.5)},2.7,.22,[],0,3)),e.add("alu",j(_=>{_.moveTo(3.9,-4.6),_.lineTo(3.4,-6.1),_.lineTo(-2.2,-6),_.lineTo(-3.2,-5.1),_.lineTo(-3.2,-3.2),_.lineTo(3.9,-3.6)},1.3,.15,[_=>{_.moveTo(3.1,-4),_.lineTo(2.9,-5.6),_.lineTo(-1.9,-5.5),_.lineTo(-2.6,-4.8),_.lineTo(-2.6,-3.4)}])),e.add("steel",j(_=>{_.moveTo(-.2,-3.4),_.lineTo(.8,-3.6),_.quadraticCurveTo(.35,-4.5,1,-5.3),_.lineTo(.7,-5.45),_.quadraticCurveTo(-.3,-4.7,-.2,-3.4)},.6,.1)),e.add("poly",j(_=>{_.moveTo(-2.4,-3.2),_.quadraticCurveTo(-3,-5.6,-4,-8),_.quadraticCurveTo(-4.9,-10.4,-5.3,-12.2),_.lineTo(-8.7,-11.6),_.quadraticCurveTo(-8.2,-8.6,-7.1,-6),_.quadraticCurveTo(-6.6,-4.6,-7.4,-3.1),_.lineTo(-6.6,-2.7)},2.5,.5,[],0,5),{crease:.8}),e.both("grip",()=>j(_=>{_.moveTo(-3.3,-5.2),_.quadraticCurveTo(-4.6,-8.4,-5.5,-11.3),_.lineTo(-8.1,-10.9),_.quadraticCurveTo(-7.6,-8.2,-6.6,-5.6)},.24,.1,[],1.27,3));for(let[_,R]of[[-9.9,-2.1],[5.6,-2.1],[-.4,-2.7],[2,-2.9]])e.add("steel",Re(_,R,.26,-1.42,1.42));e.add("steel",j(_=>{_.moveTo(-3.2,-2.5),_.lineTo(-1.6,-2.3),_.lineTo(-1.5,-2.65),_.lineTo(-3.1,-3)},.3,.08,[],-1.55)),e.add("steel",Re(2.4,-2.7,.42,-1.6,-1.2)),e.add("steel",j([[4.4,-2.2],[6.1,-2.2],[6.2,-3.5],[5.4,-3.6],[5.3,-2.7],[4.4,-2.7]],.3,.08,[],-1.5)),e.add("steel",j([[4.6,-3.2],[5.6,-3.2],[5.6,-3.9],[4.6,-3.9]],.35,.1,[],1.5));let h=-1.5;e.add("alu",rt(-1.35,1.35,2.75,3.35,h-2.6,h+2.6,.15)),e.add("alu",rt(-1.7,1.7,2.2,2.95,h-1.6,h+1.6,.15)),e.add("steel",Re(h,2.55,.36,-2.1,-1.6)),e.add("steel",Re(h,2.55,.36,1.6,2.1));let f=new ps,u=(_,R,A,U,B)=>{_.moveTo(-R+B,A),_.lineTo(R-B,A),_.quadraticCurveTo(R,A,R,A+B),_.lineTo(R,U-B),_.quadraticCurveTo(R,U,R-B,U),_.lineTo(-R+B,U),_.quadraticCurveTo(-R,U,-R,U-B),_.lineTo(-R,A+B),_.quadraticCurveTo(-R,A,-R+B,A)};u(f,1.72,3.2,6.5,.45);let p=new fs;u(p,1.46,3.5,6.24,.35),f.holes.push(p);let d=new Ds(f,{depth:.7,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelOffset:-.06,bevelSegments:2,curveSegments:8});d.translate(0,0,h-2.1),e.add("alu",d);for(let _ of[-1,1])e.add("alu",j([[3.5,3.2],[-1,3.2],[-.8,3.6],[1.4,4],[2.7,5.9],[3.5,6.1]],.24,.06,[],_*1.58));let g=new oe(new ms(2.92,2.74),i.glass);g.position.set(0,4.87,h-1.8),g.rotation.x=-.06,t.add(g),n.add("bright",Q([[-4.4,.86],[-4.2,.98],[2.6,.98],[2.8,.86]],26),{wear:0}),n.add("steel",rt(.7,1.02,-.2,.25,-3.6,-1.6,.05),{wear:0});let x=[],m=_=>{let R=.06+_*.42;return[new O(0,-4.6-Math.sin(R)*36+Math.sin(.06)*36,-7.55-(Math.cos(.06)-Math.cos(R))*36),R]},M=(_,R,A,U)=>{let[B,L]=m(_);return zt(-R,R,-A,A,U).map(([G,I])=>[G,B.y+I*Math.sin(L)*1,B.z+I*Math.cos(L)])},T=_=>{let R=[],A=(...G)=>G.forEach(I=>R.push(...I)),U=_[0].length;for(let G=0;G+1<_.length;G++)for(let I=0;I<U;I++){let D=(I+1)%U;A(_[G][I],_[G][D],_[G+1][D]),A(_[G][I],_[G+1][D],_[G+1][I])}let B=(G,I)=>{for(let D=1;D+1<U;D++)I?A(G[0],G[D+1],G[D]):A(G[0],G[D],G[D+1])};B(_[0],!0),B(_[_.length-1],!1);let L=new Me;return L.setAttribute("position",new ae(R,3)),L};for(let _=0;_<=10;_++)x.push(M(_/10,1.12,3,.3));s.add("poly",T(x),{crease:.4});for(let _=0;_<7;_++)s.add("poly",T([M(.2+_*.1,1.14,3.02,.3),M(.212+_*.1,1.25,3.12,.3),M(.238+_*.1,1.25,3.12,.3),M(.25+_*.1,1.14,3.02,.3)]));s.add("poly",T([M(.955,1.3,3.2,.3),M(.965,1.42,3.35,.35),M(1.03,1.42,3.35,.35),M(1.045,1.3,3.2,.3)])),s.add("steel",j([[4.7,-4.7],[10.4,-4.7],[10.4,-2.2],[4.7,-2.2]],2,.2));let b=new Yt;b.add(s.done());let S=Kn(i,.47,4.2,1.4);S.position.set(.2,-1.95,-6.9),b.add(S),r.add("steel",Q([[6.9,1.45],[7.4,1.5],[17.5,1.5]],28),{wear:0}),r.add("poly",j(_=>{_.moveTo(-11.5,1.75),_.lineTo(-23.6,2),_.lineTo(-24.2,1.6),_.lineTo(-24.2,-9.6),_.lineTo(-23.4,-10.2),_.lineTo(-21.6,-9.9),_.quadraticCurveTo(-18.6,-4.4,-12.4,-3.2),_.lineTo(-11.2,-2.4)},3.3,.45,[_=>{_.moveTo(-17.5,-2.6),_.lineTo(-22.4,-2.4),_.lineTo(-22.4,-7.6),_.quadraticCurveTo(-20.6,-4.2,-17.5,-3.4)}],0,4),{crease:.7}),r.add("grip",rt(-1.6,1.6,-10,1.9,24.1,25,.3));let y=n.done(),v=r.done();return t.add(e.done(),y,b,v),t.userData={slide:y,mag:b,stock:v,magDir:new O(0,-.97,-.12),travel:5.2,muzzle:-47.4,port:new O(1.9,.2,-1.6),sight:4.87,brass:[.47,4.2]},t}var Zi,Tr=nn(()=>{Mn();Sr();Zi=Math.PI});function Mm(i,t,e,n){i.add("alu",ce([[t,zt(-.8,.8,n-.5,n,.03)],[e,zt(-.8,.8,n-.5,n,.03)]]));for(let s=t+.1;s<e-.6;s+=1)i.add("alu",$i(s,s+.52,zt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function bm(i,t,e,n,s,r=1){let a=s-n,o=n+a*.3,c=s-a*.26,l=1.5*r,h=2.5*r,f=2.05*r,u=(n+s)/2;i.add("alu",Q([[n,h-.12],[n+.2,h],[n+a*.17,h],[o,l],[c,l],[s-a*.16,f],[s-.3,f],[s,f-.15]],40,0,e,!1),{crease:.5,wear:.3}),i.add("dark",Q([[n+.5,h-.25],[n+.52,h-.25]],36,0,e)),i.add("dark",Q([[s-.5,f-.2],[s-.48,f-.2]],36,0,e));for(let d=0;d<18;d++){let g=d/18*Sn*2;i.add("poly",le(rt(-.12,.12,f-.03,f+.1,s-a*.12,s-.6,.03),0,0,0,0,0,g).translate(0,e,0))}i.add("alu",rt(-1.45*r,1.45*r,e-1.5*r,e+1.5*r,u-1.7,u+1.7,.35)),i.add("alu",le(Q([[0,1.15*r],[1.5*r,1.15*r],[1.65*r,1*r]],24),0,e+1.4*r,u,-Sn/2).translate(0,0,0)),i.add("alu",le(Q([[0,1.1*r],[1.4*r,1.1*r],[1.55*r,.95*r]],24),1.4*r,e,u,0,Sn/2));for(let d=0;d<16;d++){let g=d/16*Sn*2;i.add("alu",le(rt(-.07,.07,0,1.1*r,1.12*r,1.22*r,.03),0,0,0,0,g,0).translate(0,e+1.65*r,u))}for(let d of[o+.6,c-1.7])i.add("alu",Q([[d,l+.28],[d+.15,l+.36],[d+1.05,l+.36],[d+1.2,l+.28]],32,0,e)),i.add("alu",rt(-1.25,1.25,2.9,e-l+.1,d,d+1.2,.12)),i.add("steel",Re(d+.6,e-l-.35,.28,-1.75,1.75));let p=new Yt;for(let[d,g,x]of[[n+.4,h-.28,-1],[s-.4,f-.24,1]]){let m=new oe(new Ls(g,32),t.lens);m.position.set(0,e,d),x<0&&(m.rotation.y=Sn),p.add(m)}return p}function Sm(i,t,e,n){i.add("steel",rt(-1.7,1.7,e-.8,e,t-1,t+1,.2)),i.both("steel",()=>le(Q([[-n,.5],[-n+.5,.62],[-n+2.6,.62],[-n+2.7,.42],[-n*.45,.42],[-n*.44,.62],[0,.62]],16),1.35,e-.95,t,.03,.02)),i.both("grip",()=>le(Q([[-n-.7,.55],[-n-.5,.75],[-n+.5,.75],[-n+.6,.6]],16),1.35,e-.95,t,.03,.02))}function Tm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i),a=Ke(1.6,36),o=a.map(([d,g])=>d>.35&&g>-.35?[.35+(d-.35)*.25,g>.9?g:g*.6]:[d,g]);e.add("steel",ce([[-14,a],[-7.5,a]])),e.add("steel",ce([[-7.5,o],[.5,o]])),e.add("steel",ce([[.5,a],[7.6,a],[8,Ke(1.35,36)]]));let c=d=>Array.from({length:48},(g,x)=>{let m=x/48*Sn*2,M=Math.max(0,Math.cos(m*6))**2*.2;return[Math.cos(m)*(d-M),Math.sin(m)*(d-M)]});e.add("steel",Q([[-26,1.32],[-14,1.5]],32),{wear:0}),e.add("steel",ce([[-66,c(1.12)],[-27,c(1.3)],[-26,Ke(1.32,48)]]),{wear:.2,crease:.3}),e.add("steel",Q([[-70,1.02],[-66,1.12]],32),{wear:0}),e.add("steel",Q([[-70.6,1.25],[-70.3,1.4],[-69.4,1.4],[-69.2,1.2]],30));for(let d=0;d<3;d++)e.add("steel",rt(-1.75,1.75,-1.15,1.15,-78+d*2.4,-76.6+d*2.4,.3));e.add("steel",rt(-1.7,1.7,.85,1.12,-77.6,-70.4,.1)),e.add("steel",rt(-1.7,1.7,-1.12,-.85,-77.6,-70.4,.1)),e.add("dark",Q([[-77.4,.6],[-70.4,.6]],20)),e.add("dark",Q([[-78.03,.45],[-78.01,.45]],20)),e.add("poly",j(d=>{d.moveTo(48,-.9),d.lineTo(48.6,-1.6),d.lineTo(47,-3.4),d.lineTo(14,-4.3),d.lineTo(12.4,-5.2),d.lineTo(3.2,-4.8),d.lineTo(-3,-4.1),d.lineTo(-8.5,-3.6),d.lineTo(-8.5,-.7)},4.4,.7,[d=>Ws(17,24,-2.9,-1.9)(d),d=>Ws(27,34,-2.8,-1.9)(d),d=>Ws(37,44,-2.7,-1.9)(d)],0,5),{crease:.7}),e.add("poly",j(d=>{d.moveTo(-2.2,-3.6),d.quadraticCurveTo(-3,-6.2,-4.2,-8.6),d.quadraticCurveTo(-5,-10.6,-5.2,-12.6),d.lineTo(-9.2,-12),d.quadraticCurveTo(-8.8,-9,-7.6,-6.4),d.quadraticCurveTo(-7,-4.6,-8,-3)},3,.8,[],0,5),{crease:.8}),e.both("grip",()=>j(d=>{d.moveTo(-3.4,-5.6),d.quadraticCurveTo(-4.8,-8.6,-5.6,-11.6),d.lineTo(-8.6,-11.2),d.quadraticCurveTo(-8,-8.6,-7,-6)},.26,.1,[],1.5,3)),e.add("steel",j(d=>{d.moveTo(3.6,-4.5),d.lineTo(3,-7),d.lineTo(-1.6,-6.9),d.lineTo(-3,-5.6),d.lineTo(-3,-4)},1.1,.12,[d=>{d.moveTo(2.9,-4.7),d.lineTo(2.5,-6.5),d.lineTo(-1.4,-6.4),d.lineTo(-2.4,-5.4),d.lineTo(-2.4,-4.2)}])),e.add("steel",j(d=>{d.moveTo(-.3,-4.4),d.lineTo(.7,-4.5),d.quadraticCurveTo(.2,-5.4,.9,-6.2),d.lineTo(.6,-6.35),d.quadraticCurveTo(-.5,-5.6,-.3,-4.4)},.6,.1));for(let[d,g]of[[-11,-2.6],[-3.5,-3.2],[5.2,-2.6]])e.add("steel",Re(d,g,.34,-2.24,2.24));e.both("dark",()=>e2(-46,-15)),Mm(e,-13.6,7.2,2.35),Sm(e,-44,-3.1,20),n.add("bright",Q([[-7.4,.95],[5.6,.95]],26),{wear:0});for(let d=0;d<6;d++)n.add("bright",le(rt(-.12,.12,.9,1.05,-7,5,.05),0,0,0,0,0,d*Sn/3),{wear:0});n.add("steel",Q([[5.4,1.2],[8.6,1.2],[9.4,.8]],26),{wear:0}),n.add("steel",le(Q([[0,.5],[3.4,.42],[3.6,.42]],16),1.2,-.3,6.6,0,-Sn/2-.1,-.75).translate(0,0,0)),n.add("poly",new la(1,20,14).translate(4.1,-2.9,6.3),{crease:1.2}),s.add("steel",j([[4.2,-4.4],[12.2,-4.4],[12.2,-9.2],[4.4,-8.8]],2.5,.25)),s.add("poly",j([[4,-8.6],[12.5,-9],[12.5,-9.9],[4,-9.4]],2.8,.2)),s.both("dark",()=>j([[5.2,-5.6],[11.4,-5.6],[11.4,-5.9],[5.2,-5.9]],.1,.02,[],1.24));let l=new Yt;l.add(s.done());let h=Kn(i,.6,5.1,2);h.position.set(0,-4.1,-8),l.add(h),r.add("poly",j(d=>{d.moveTo(-8,-.9),d.lineTo(-28,-.7),d.lineTo(-33,-.7),d.lineTo(-33.6,-1.4),d.lineTo(-33.6,-12.6),d.lineTo(-32.6,-13.2),d.lineTo(-30,-12.6),d.quadraticCurveTo(-22,-7.2,-12,-6),d.lineTo(-8,-4.6)},3.6,.7,[d=>{d.moveTo(-17,-3.4),d.lineTo(-29.6,-3.4),d.lineTo(-30,-9.4),d.quadraticCurveTo(-25,-6.4,-17,-5)}],0,5),{crease:.7}),r.add("poly",rt(-1.5,1.5,-.5,1.5,13,26,.6)),r.add("grip",rt(-1.9,1.9,-13.4,-.4,33.6,35,.4)),r.both("steel",()=>Re(16,-.5,.9,1.7,2.3));let f=bm(e,i,5.6,-17,9,1),u=n.done(),p=r.done();return t.add(e.done(),u,l,p,f),t.userData={slide:u,mag:l,stock:p,magDir:ba(0,-.97,-.1),travel:8,muzzle:-78,port:ba(1.9,.4,-4),sight:5.6,brass:[.6,5.1]},t}function wm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i),a=d=>zt(-2.5,2.5,-1.9,d,[.3,.3,1.2,1.2]),o=a(2.7);e.add("steel",ce([[-30.4,zt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])],[-30,o],[-6.5,o]]));let c=o.map(([d,g])=>d>1&&g>-.9&&g<2?[1.35,g]:[d,g]);e.add("steel",ce([[-6.5,c],[4,c]])),e.add("steel",ce([[4,o],[11.8,o],[12.2,zt(-2.2,2.2,-1.6,2.4,[.3,.3,1.1,1.1])]]));for(let d=0;d<5;d++)e.both("dark",()=>j(g=>{let x=9.6+d*4.1;g.moveTo(x,-.9),g.lineTo(x+2.4,-.9),g.lineTo(x+3.1,.9),g.lineTo(x+.7,.9)},.12,.04,[],2.47)),e.both("steel",()=>j(g=>{let x=9.45+d*4.1;g.moveTo(x,-1.1),g.lineTo(x+2.65,-1.1),g.lineTo(x+3.45,1.1),g.lineTo(x+.6,1.1)},.24,.07,[g=>{let x=9.7+d*4.1;g.moveTo(x,-.85),g.lineTo(x+2.25,-.85),g.lineTo(x+2.9,.85),g.lineTo(x+.75,.85)}],2.52));e.add("alu",j(d=>{d.moveTo(30,-1.8),d.lineTo(29,-4.4),d.lineTo(18,-5),d.lineTo(15.5,-6.6),d.lineTo(4,-6.2),d.lineTo(2.4,-5),d.lineTo(-4,-4.5),d.lineTo(-12,-3.8),d.lineTo(-12,-1.8)},4.3,.4,[],0,3));for(let[d,g]of[[-27,-3],[-20,-3.4],[-3,-3.4],[3,-3.2],[10,-2.6]])e.add("steel",Re(d,g,.5,-2.3,2.3)),e.both("dark",()=>Re(d,g,.2,2.28,2.33));e.add("steel",Q([[-84,1.5],[-50,1.75],[-49.8,2],[-30,2.1]],36),{wear:0});for(let d=0;d<12;d++)e.add("steel",Q([[-48.4+d*1.4,2.05],[-48.2+d*1.4,2.45],[-47.7+d*1.4,2.45],[-47.5+d*1.4,2.05]],32),{wear:.4});for(let d=0;d<4;d++)e.add("steel",$i(-97+d*3.7,-95.4+d*3.7,zt(-3.1+d*.25,3.1-d*.25,-1.7,1.7,.5),.15));e.add("steel",rt(-2.6,2.6,1.25,1.68,-96.6,-84.4,.12)),e.add("steel",rt(-2.6,2.6,-1.68,-1.25,-96.6,-84.4,.12)),e.add("dark",Q([[-96.8,.95],[-84.2,.95]],22)),e.add("dark",Q([[-97.04,.75],[-97.02,.75]],24)),e.add("poly",j(d=>{d.moveTo(-3.6,-4.4),d.quadraticCurveTo(-4.4,-7,-5.6,-9.4),d.quadraticCurveTo(-6.4,-11.6,-6.6,-13.8),d.lineTo(-10.8,-13.2),d.quadraticCurveTo(-10.2,-10,-9,-7.2),d.quadraticCurveTo(-8.6,-5.4,-9.4,-4)},3.2,.8,[],0,5),{crease:.8}),e.both("grip",()=>j(d=>{d.moveTo(-4.9,-6.4),d.quadraticCurveTo(-6.2,-9.6,-7,-12.8),d.lineTo(-10.2,-12.3),d.quadraticCurveTo(-9.6,-9.6,-8.5,-6.8)},.26,.1,[],1.6,3)),e.add("steel",j(d=>{d.moveTo(2.8,-5),d.lineTo(2.2,-8.2),d.lineTo(-2.8,-8),d.lineTo(-4.4,-6.4),d.lineTo(-4.4,-4.6)},1.3,.14,[d=>{d.moveTo(2,-5.2),d.lineTo(1.6,-7.6),d.lineTo(-2.6,-7.4),d.lineTo(-3.7,-6.2),d.lineTo(-3.7,-4.8)}])),e.add("steel",j(d=>{d.moveTo(-1.4,-4.9),d.lineTo(-.3,-5),d.quadraticCurveTo(-.8,-6,-.1,-6.9),d.lineTo(-.5,-7.1),d.quadraticCurveTo(-1.6,-6.2,-1.4,-4.9)},.7,.1)),Mm(e,-29.6,11.4,3.1),Sm(e,-28,-4.4,26),n.add("bright",Q([[-6.4,1.5],[3.9,1.5]],30),{wear:0}),n.add("steel",rt(1.2,4,.5,1.3,-1.6,-.4,.2)),n.add("steel",Re(-1,.9,.75,3.4,5)),s.add("steel",j([[5.2,-5.6],[15.6,-6],[15,-15.4],[5,-14.6]],3.3,.3)),s.add("poly",j([[4.6,-14.2],[15.4,-15],[15.4,-16.2],[4.6,-15.4]],3.7,.25));for(let d=0;d<3;d++)s.both("steel",()=>j([[6+d*3,-7.2],[7.2+d*3,-7.2],[7+d*3,-13.6],[5.8+d*3,-13.6]],.2,.08,[],1.68));let l=new Yt;l.add(s.done());let h=Kn(i,1,9.4,4.4);h.position.set(0,-5.4,-9.2),l.add(h),r.add("alu",ce([[12.2,zt(-1.9,1.9,-1.5,1.6,.6)],[32,zt(-1.7,1.7,-1.4,1.5,.6)]])),r.add("poly",rt(-1.7,1.7,1.4,3,16,28,.7)),r.add("alu",j([[-31,2.4],[-33.6,2.4],[-33.6,-11.4],[-31,-10.6]],3.8,.4)),r.add("alu",j([[-14,-1.2],[-17,-1.2],[-31.6,-9.6],[-31.6,-7.4]],1.6,.2)),r.add("grip",rt(-2.1,2.1,-12,2.8,33.6,36,.6));let f=bm(e,i,6.9,-27,7,1.15),u=n.done(),p=r.done();return t.add(e.done(),u,l,p,f),t.userData={slide:u,mag:l,stock:p,magDir:ba(0,-.98,-.05),travel:7.5,muzzle:-97,port:ba(2.8,.6,-1.5),sight:6.9,brass:[1,9.4]},t}function Am(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("wood",j(h=>{h.moveTo(21,-.1),h.quadraticCurveTo(21.8,-.9,20.6,-1.7),h.lineTo(4,-2.5),h.quadraticCurveTo(.5,-2.8,-2,-3.1),h.quadraticCurveTo(-6.4,-3.9,-8.6,-7.2),h.quadraticCurveTo(-10.4,-10.2,-11.2,-13.2),h.quadraticCurveTo(-13.4,-14.4,-15.2,-12.6),h.quadraticCurveTo(-14.8,-8,-12.2,-4),h.quadraticCurveTo(-10.4,-1.1,-7.2,.1),h.quadraticCurveTo(-5.6,.8,-4.2,.85),h.lineTo(-3.6,.1)},2.9,1.05,[],0,7),{crease:1}),e.both("grip2",()=>j(h=>{h.moveTo(-8.4,-4.4),h.quadraticCurveTo(-10.6,-7.4,-11.7,-11),h.lineTo(-13.6,-10.6),h.quadraticCurveTo(-12.9,-7,-10.6,-3.6)},.2,.08,[],1.38,3)),e.add("gold",new la(1,28,18).scale(1.55,1.35,2.3).rotateX(.35).translate(0,-13.4,13.3),{crease:1.4}),e.add("gold",$i(-21.6,-20.2,Ke(1.62,32,0,-.75,.68),.25),{crease:.9});for(let h of[-16.4,-9])e.add("gold",Q([[h-.8,.5],[h-.7,.62],[h+.7,.62],[h+.8,.5]],20,0,-2.45));e.add("gold",j(h=>{h.moveTo(4.6,-2.3),h.quadraticCurveTo(4.6,-5.4,1,-5.7),h.quadraticCurveTo(-3.2,-5.9,-4.6,-3.7),h.lineTo(-7.6,-5.6),h.lineTo(-7.9,-5.1),h.lineTo(-4.4,-2.9),h.lineTo(-3.9,-3.4),h.quadraticCurveTo(-2.8,-5.3,.9,-5.2),h.quadraticCurveTo(4,-4.9,4,-2.3)},.95,.14,[],0,3),{crease:.8}),e.add("steel",j(h=>{h.moveTo(-.8,-2.6),h.lineTo(.2,-2.6),h.quadraticCurveTo(-.6,-3.7,.4,-4.8),h.lineTo(0,-4.9),h.quadraticCurveTo(-1.4,-3.9,-.8,-2.6)},.4,.08));let a=h=>Ke(h,8).map(([f,u])=>[f*Math.cos(Sn/8)-u*Math.sin(Sn/8),f*Math.sin(Sn/8)+u*Math.cos(Sn/8)]);e.add("blue",ce([[-25,a(1.02)],[-24.8,a(1.1)],[-3,a(1.34)],[3.2,a(1.4)],[3.6,a(1.2)]])),e.add("dark",Q([[-25.03,.68],[-25.01,.68]],28)),e.add("bright",Q([[-25.02,.86],[-25.005,.86]],28),{wear:0});for(let h of[-19,-1.6,.4])e.add("gold",ce([[h,a(1.33+(h>-10?.08:-.12))],[h+.35,a(1.33+(h>-10?.08:-.12))]]));e.add("gold",j([[23.4,.95],[22.2,.95],[22.4,1.5],[23,1.6]],.22,.05)),e.add("blue",rt(-.55,.55,1.1,1.75,1.8,2.3,.05)),e.add("blue",rt(-.45,.45,.3,.95,3.2,7.4,.15)),e.add("steel",le(Q([[0,.3],[.12,.26]],14),0,1,6,-Sn/2)),e.add("steel",j(h=>{h.moveTo(4.8,-.5),h.quadraticCurveTo(5.6,-1.2,4.6,-1.9),h.lineTo(-2.4,-2.3),h.quadraticCurveTo(-6,-2.3,-7.4,-1.3),h.quadraticCurveTo(-5.6,-.5,-3,-.3)},.36,.1,[],1.6,3)),e.add("steel",j(h=>{h.moveTo(1.9,.15),h.lineTo(-.5,.15),h.quadraticCurveTo(-.3,-.7,.7,-.7),h.quadraticCurveTo(1.7,-.7,1.9,.15)},1.1,.14,[],2.1)),e.add("steel",j(h=>{h.moveTo(4.5,-.9),h.lineTo(1.6,-.75),h.lineTo(1.6,-.95),h.lineTo(4.1,-1.35)},.3,.06,[],1.95));for(let[h,f]of[[-4.2,-1.2],[5.6,-1.3],[1.6,-1.5]])e.add("bright",Re(h,f,.24,1.74,1.86),{wear:0});r.add("steel",j(h=>{h.moveTo(.35,0),h.lineTo(-1.9,0),h.lineTo(-1.9,.3),h.lineTo(-.7,.4),h.quadraticCurveTo(-.5,1.6,-.1,2.6),h.lineTo(.3,2.5),h.quadraticCurveTo(.1,1.2,.5,.3)},.9,.1));let o=r.done();o.position.set(2.1,.15,-2.1),n.add("steel",j(h=>{h.moveTo(.5,-.4),h.quadraticCurveTo(.9,.6,.1,1.5),h.quadraticCurveTo(-.5,2.4,.4,3),h.lineTo(1.7,3),h.lineTo(1.7,3.4),h.lineTo(.2,3.5),h.quadraticCurveTo(-1.5,2.8,-.9,1.3),h.quadraticCurveTo(-.5,.4,-.7,-.4),h.quadraticCurveTo(-.1,-.8,.5,-.4)},.5,.12,[],0,3),{crease:.8}),n.add("steel",j([[.1,4],[1.7,4],[1.7,4.35],[.1,4.35]],.6,.08)),n.add("steel",le(Q([[0,.2],[1.35,.2],[1.4,.36],[2.1,.36]],14),0,3,-.7,-Sn/2)),n.add("dark",j([[.4,3.42],[2.1,3.55],[2.5,3.7],[2.1,3.9],[.4,4]],.55,.08)),n.add("bright",Re(0,0,.36,.25,.42),{wear:0});let c=n.done();c.position.set(2.05,-.9,2.3),s.add("wood",Q([[-23,.3],[-3,.26]],14,0,0),{crease:1}),s.add("gold",Q([[-24.6,.3],[-24.4,.42],[-23.2,.42],[-22.8,.3]],16));let l=s.done();return l.position.set(0,-2.45,0),t.add(e.done(),o,c,l),t.userData={slide:c,mag:l,friz:o,flint:!0,magDir:ba(0,0,-1),travel:0,muzzle:-26,port:ba(2.1,.6,-1.3),sight:1.72,brass:null},t}function Jd(i){let t=new Ot(i),e=l=>2.95*Math.sqrt(Math.max(.02,1-(l/4.15)**2)),n=[],s=64,r=40;for(let l=0;l<=r;l++){let h=-3.95+l/r*7.7,f=Math.abs((h+4)/1.28%1-.5)*2;n.push([h,Array.from({length:s},(u,p)=>{let d=p/s*Sn*2,g=Math.abs(p/s*8%1-.5)*2,x=Math.max(0,(Math.max(f,g)-.74)/.26),m=e(h)-(Math.abs(h)<3.5?x*.34:0);return[Math.cos(d)*m,Math.sin(d)*m]})])}t.add("olive",ce(n),{crease:.55}),t.add("steel",Q([[3.5,1.35],[3.9,1.35],[4,1.15],[5.4,1.15],[5.6,.95]],24)),t.add("steel",rt(-.62,.62,-.9,1.5,5.3,6.3,.12));let a=t.done();a.children.forEach(l=>l.geometry.rotateX(-Sn/2));let o=new Ot(i);o.add("olive",j(l=>{l.moveTo(-1.5,6.3),l.lineTo(1.4,6.3),l.quadraticCurveTo(2.4,6.1,2.7,4.8),l.lineTo(3.55,1.2),l.quadraticCurveTo(3.75,-.6,3.3,-2.2),l.lineTo(3.05,-2.2),l.quadraticCurveTo(3.45,-.6,3.25,1.1),l.lineTo(2.4,4.6),l.quadraticCurveTo(2.1,5.8,1.3,5.95),l.lineTo(-1.5,5.95)},1.1,.08),{crease:.7}),o.add("steel",Re(.5,5.5,.14,-1.6,1.4)),o.add("bright",new ho(1.25,.13,10,36).rotateY(Sn/2-.5).translate(-2.3,4.6,.6),{crease:1.4,wear:0});let c=new Yt;return c.add(a,o.done()),c}var Sn,ba,e2,Kd=nn(()=>{Mn();Sr();Tr();Sn=Math.PI,ba=(i,t,e)=>new O(i,t,e);e2=(i,t)=>rt(2.14,2.24,-1.3,-1.15,i,t,.02)});function Em(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("blue",Q([[-22,.72],[-21.8,.8],[-1.2,.95],[-.9,1.05]],30,0,.75)),e.add("dark",Q([[-22.04,.5],[-22.02,.5]],22,0,.75)),e.add("blue",Q([[-19.5,.5],[-19.3,.56],[-1,.56]],18,.35,-.62)),e.add("blue",j([[21.4,1.5],[18.6,1.5],[19.2,2.3],[20.6,2.5]],.28,.06)),e.add("steel",j(f=>{f.moveTo(1.4,2.15),f.lineTo(-7.2,2.3),f.lineTo(-8.4,1.3),f.lineTo(-8.2,-1.2),f.lineTo(-6.6,-2.6),f.lineTo(1.4,-2.2)},1.7,.22,[f=>{f.moveTo(.4,1.5),f.lineTo(-5.4,1.5),f.lineTo(-5.4,-1.75),f.lineTo(.4,-1.75)}],0,3)),e.add("steel",rt(-.22,.22,2.2,2.42,0,7.4,.04)),e.add("gold",j(f=>{f.moveTo(.6,-2),f.quadraticCurveTo(.8,-5,-2.4,-5.2),f.quadraticCurveTo(-5.4,-5.2,-5.8,-2.6),f.lineTo(-5.2,-2.6),f.quadraticCurveTo(-5,-4.7,-2.4,-4.7),f.quadraticCurveTo(.2,-4.6,.1,-2)},.8,.1,[],0,3),{crease:.8}),e.add("steel",j(f=>{f.moveTo(-2.4,-2.2),f.lineTo(-1.4,-2.2),f.quadraticCurveTo(-2.1,-3.2,-1.3,-4.2),f.lineTo(-1.7,-4.3),f.quadraticCurveTo(-3,-3.3,-2.4,-2.2)},.45,.08)),e.add("wood",j(f=>{f.moveTo(-6,-2.1),f.quadraticCurveTo(-6.6,-4.6,-8.2,-7),f.quadraticCurveTo(-9.4,-9,-9.6,-11.2),f.quadraticCurveTo(-12.2,-12.2,-14,-10.6),f.quadraticCurveTo(-13,-7,-11,-4.2),f.quadraticCurveTo(-9.4,-2,-9,.2),f.lineTo(-7.6,.6)},2.7,.85,[],0,6),{crease:1}),e.add("gold",j(f=>{f.moveTo(-8.6,.9),f.quadraticCurveTo(-9.6,-1.6,-11.4,-4),f.quadraticCurveTo(-13.4,-7,-14.4,-10.8),f.lineTo(-13.8,-10.8),f.quadraticCurveTo(-12.8,-7,-10.8,-4),f.quadraticCurveTo(-8.8,-1.4,-8,.8)},1.3,.14,[],0,3),{crease:.8}),e.both("gold",()=>Re(9.6,-5.6,.55,1.3,1.48));let a=2.05,o=Array.from({length:72},(f,u)=>{let p=u/72*wr*2,d=Math.max(0,Math.cos(p*6))**6*.42;return[Math.cos(p)*(a-d),Math.sin(p)*(a-d)]});n.add("blue",ce([[-.2,Ke(a-.2,72)],[.1,o],[3.2,o],[3.4,Ke(a,72)],[5.2,Ke(a,72)],[5.3,Ke(a-.15,72)]]),{crease:.4,wear:.5});for(let f=0;f<6;f++){let u=(f+.5)/6*wr*2;n.add("dark",Q([[-.25,.5],[-.22,.5]],16,Math.cos(u)*1.32,Math.sin(u)*1.32)),n.add("brass",Q([[5.25,.56],[5.42,.56]],16,Math.cos(u)*1.32,Math.sin(u)*1.32))}let c=n.done();c.position.y=-.1,s.add("steel",j(f=>{f.moveTo(-.3,-.6),f.lineTo(.5,-.2),f.quadraticCurveTo(.2,1.4,.7,2.2),f.lineTo(.2,2.5),f.quadraticCurveTo(-1.4,2.6,-2.2,3.3),f.lineTo(-2.4,2.8),f.quadraticCurveTo(-1.4,1.8,-.8,1.4),f.quadraticCurveTo(-.7,.3,-.9,-.4)},.6,.12,[],0,3));let l=s.done();l.position.set(0,.9,8.1),r.add("dark",rt(-.01,.01,-.01,.01,0,.02,.001));let h=r.done();return t.add(e.done(),c,l,h),t.userData={slide:l,mag:h,cyl:c,revolver:!0,magDir:qs(0,0,0),travel:0,muzzle:-23,port:qs(1,0,2),sight:2.5,brass:null},t}function Cm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("alu",ce([[-34,zt(-1,1,-1.4,.2,.3)],[6,zt(-1.3,1.3,-1.8,.2,.3)]])),e.both("alu",()=>rt(.25,.75,.1,.55,-33,2,.08)),e.add("poly",j(g=>{g.moveTo(28,-1.2),g.lineTo(26,-4.4),g.lineTo(10,-4.8),g.lineTo(7,-3.4),g.lineTo(-2,-3.6),g.lineTo(-10,-3),g.lineTo(-10,-.4),g.lineTo(0,-.6)},3.4,.6,[g=>{g.moveTo(23,-2.2),g.lineTo(12,-2.4),g.lineTo(12.6,-3.6),g.lineTo(22,-3.5)}],0,4),{crease:.7}),e.add("poly",j(g=>{g.moveTo(-2,-3.2),g.quadraticCurveTo(-3,-6,-4.2,-8.4),g.lineTo(-4.8,-12),g.lineTo(-8.6,-11.4),g.quadraticCurveTo(-8,-8,-7,-5.6),g.lineTo(-7.6,-3)},2.8,.75,[],0,5),{crease:.8}),e.add("steel",j(g=>{g.moveTo(3,-3.6),g.lineTo(2.6,-6.4),g.lineTo(-1.6,-6.4),g.lineTo(-3,-5),g.lineTo(-3,-3.4)},1,.12,[g=>{g.moveTo(2.4,-3.7),g.lineTo(2.1,-5.9),g.lineTo(-1.4,-5.9),g.lineTo(-2.4,-4.8),g.lineTo(-2.4,-3.6)}])),e.add("steel",j(g=>{g.moveTo(0,-3.6),g.lineTo(.8,-3.7),g.quadraticCurveTo(.3,-4.7,1,-5.6),g.lineTo(.7,-5.7),g.quadraticCurveTo(-.4,-4.9,0,-3.6)},.5,.09)),n.add("alu",rt(-3.2,3.2,-1.6,.6,-36.5,-33.2,.4));let a=g=>{let x=[];for(let M=0;M<=10;M++){let T=M/10;x.push([3+T*21,-35+T*T*13])}let m=[];for(let M=0;M<10;M++){let[T,b]=x[M],[S,y]=x[M+1];m.push(le(rt(-Math.hypot(S-T,y-b)/2-.1,Math.hypot(S-T,y-b)/2+.1,g,g+.55-M*.012,-.95+M*.03,.95-M*.03,.12),(T+S)/2,0,(b+y)/2,0,-Math.atan2(y-b,S-T)))}return m};for(let g of[-1.35,-.2])for(let x=0;x<10;x++)n.both("poly",()=>a(g)[x]);n.both("steel",()=>le(Q([[-.8,2.3],[-.7,2.6],[-.35,2.6],[-.2,2.1],[.2,2.1],[.35,2.6],[.7,2.6],[.8,2.3]],34),24,-.4,-21.8,wr/2)),n.both("dark",()=>le(Q([[-.9,.7],[.9,.7]],16),24,-.4,-21.8,wr/2));let o=new Yt,c=new cn({color:1315086,roughness:.7}),l=g=>{let x=new oe(new cr(.11,.11,1,6),c);x.userData.x=g,x.frustumCulled=!1,o.add(x)};l(-1),l(1),s.add("dark",Q([[-32,.28],[-3,.28]],10,0,.62),{crease:1}),s.add("bright",Q([[-36,.02],[-33.4,.42],[-32,.3]],8,0,.62));for(let g=0;g<3;g++)s.add("red",le(rt(-.04,.04,.25,1.35,-7,-3.6,.02),0,0,0,0,0,g*wr*2/3).translate(0,.62,0));let h=s.done();n2(e,-16,4,2.7),e.add("alu",rt(-.6,.6,.1,2.3,-15,-13,.1)),e.add("alu",rt(-.6,.6,.1,2.3,1,3,.1)),r.add("alu",Q([[-12,2],[-11.8,2.2],[-6,2.2],[-5.8,1.7],[-2.5,1.7],[-2.3,1.9],[0,1.9],[.2,1.75]],36,0,5.6,!1)),r.add("alu",rt(-1.3,1.3,2.9,4.2,-8.5,-3.5,.2)),r.add("dark",Q([[-11.4,1.9],[-11.38,1.9]],30,0,5.6));let f=new oe(new Ls(1.6,30),i.lens);f.position.set(0,5.6,-.3);let u=new Ot(i);u.add("poly",j(g=>{g.moveTo(-9,-.6),g.lineTo(-29,-.4),g.lineTo(-30,-1.2),g.lineTo(-30,-11),g.lineTo(-28,-11.4),g.quadraticCurveTo(-20,-5.4,-9,-4.2)},3.2,.7,[],0,4),{crease:.7});let p=u.done(),d=new Yt;return t.add(e.done(),n.done(),r.done(),f,h,o,p,d),t.userData={slide:d,mag:h,stock:p,str:o,bow:!0,magDir:qs(0,.3,1),travel:0,muzzle:-36,port:qs(0,0,0),sight:5.6,brass:null},t}function n2(i,t,e,n){i.add("alu",ce([[t,zt(-.8,.8,n-.5,n,.03)],[e,zt(-.8,.8,n-.5,n,.03)]]));for(let s=t+.1;s<e-.6;s+=1)i.add("alu",$i(s,s+.52,zt(-1.05,1.05,n-.05,n+.45,[.2,.2,.18,.18]),.06))}function Qd(i){let t=new Ot(i);t.add("olive",Q([[-20,.3],[-18.5,1.6],[-14,3.4],[-8,3.7],[-3,3.4],[2,1.9],[3,1.8]],28)),t.add("steel",Q([[3,1.8],[16,1.8],[16.4,1.5]],24)),t.add("gold",Q([[-3.1,3.46],[-2.5,3.4]],28));for(let e=0;e<4;e++)t.add("steel",le(j([[-9,1.6],[-16,1.6],[-17.5,4.6],[-15,4.8]],.2,.04),0,0,0,0,0,e*wr/2+wr/4));return t.add("dark",Q([[16.42,1.2],[16.44,1.2]],18)),t.done()}function Rm(i){let t=new Yt,e=new Ot(i),n=new Ot(i);e.add("olive",Q([[-42,3.3],[-41.6,3.7],[-39,3.7],[-38.6,3.2],[-10,3.2],[22,3.2],[22.4,3.7],[27,4.6],[30,5.4],[30.3,5.2]],44,0,0,!1),{crease:.5}),e.add("dark",Q([[-41,3.05],[-40.9,3.05]],34)),e.add("steel",Q([[-34,3.3],[-33.8,3.45],[-32.6,3.45],[-32.4,3.3]],40)),e.add("wood",Q([[-18,3.3],[-17.6,3.9],[0,3.9],[.4,3.3]],40),{crease:.9}),e.add("gold",Q([[2.2,3.28],[2.9,3.28]],40));for(let[c,l]of[[-14,0],[2,1]])e.add("alu",rt(-1.1,1.1,-4.4,-2.9,c-1.5,c+3.2,.2)),e.add("poly",le(j(h=>{h.moveTo(1.6,0),h.quadraticCurveTo(.6,-3.4,-.3,-6.4),h.lineTo(-.7,-8.6),h.lineTo(-3.9,-8.2),h.quadraticCurveTo(-3.4,-4.4,-2.4,0)},2.7,.7,[],0,5),0,-4.2,c),{crease:.8}),l&&(e.add("steel",le(j(h=>{h.moveTo(6,0),h.lineTo(5.4,-3),h.lineTo(1.6,-3),h.lineTo(1.4,0)},.8,.1,[h=>{h.moveTo(5.4,-.2),h.lineTo(5,-2.5),h.lineTo(2,-2.5),h.lineTo(1.9,-.2)}]),0,-4.3,c)),e.add("steel",le(j([[3.8,0],[3.2,0],[3.4,-1.8],[3.8,-1.9]],.5,.08),0,-4.3,c)));n.add("alu",rt(-4.9,-3,-.4,.8,-9,-4,.15)),n.add("alu",Q([[-11,1.35],[-10.8,1.55],[-7.6,1.55],[-7.4,1.2],[0,1.2],[.2,1.45],[2.4,1.45],[2.6,1.3]],32,-4.6,2.2,!1)),n.add("dark",Q([[-10.6,1.3],[-10.58,1.3]],26,-4.6,2.2)),n.add("alu",rt(-5.2,-3.9,.6,1.4,-8,-3,.15));let s=new oe(new Ls(1.2,26),i.lens);s.position.set(-4.6,2.2,2.2);let r=new Yt,a=Qd(i);a.position.z=-36,r.add(a);let o=new Yt;return t.add(e.done(),n.done(),s,o,r),t.userData={slide:o,mag:r,rocket:!0,magDir:qs(0,0,-1),travel:0,muzzle:-44,port:qs(0,0,0),sight:2.2,brass:null},t}function Im(i){let t=new Yt,e=new Ot(i);e.add("bright",j(r=>{r.moveTo(0,1.55),r.lineTo(9.5,1.6),r.quadraticCurveTo(14.6,1.1,18.4,-.5),r.quadraticCurveTo(14,-1.6,9,-1.7),r.lineTo(0,-1.6)},.44,.2,[],0,2),{wear:.5}),e.add("steel",j([[.4,1.62],[9.6,1.62],[13.4,1.05],[12.4,.7],[.4,.75]],.5,.06)),e.both("dark",()=>j([[1,.4],[10,.4],[10.6,.1],[1,-.05]],.06,.02,[],.23));for(let r=0;r<9;r++)e.add("steel",j([[.8+r*.75,1.5],[1.3+r*.75,2],[1.45+r*.75,1.5]],.36,.04));e.add("steel",$i(0,.75,zt(-.6,.6,-2.8,2.5,.35),.12)),e.add("grip",ce([[.7,Ke(1.25,26,0,0,1.3)],[3,Ke(1.42,26,0,0,1.3)],[6,Ke(1.25,26,0,0,1.28)],[9,Ke(1.4,26,0,0,1.3)],[11.6,Ke(1.3,26,0,0,1.3)]]),{crease:.9}),e.add("steel",Q([[11.6,1.5],[12.6,1.6],[13.2,1.1]],24));let n=new Yt,s=new Yt;return t.add(e.done(),n,s),t.userData={slide:n,mag:s,knife:!0,magDir:qs(0,0,0),travel:0,muzzle:-18,port:qs(0,0,0),sight:0,brass:null},t}function Pm(i){let t=new Ot(i);t.add("alu",Q([[-31,2],[-30.7,2.25],[-14.5,2.25],[-14,2.5],[-9.6,2.5],[-9.2,2.2]],36,0,-4.6,!1)),t.add("dark",Q([[-30,1.85],[-29.9,1.85]],28,0,-4.6)),t.add("gold",Q([[-29.6,.2],[-28,1.4],[-26,1.8]],24,0,-4.6));for(let e=0;e<5;e++)t.add("poly",Q([[-28+e*2.4,2.25],[-27.8+e*2.4,2.55],[-26.4+e*2.4,2.55],[-26.2+e*2.4,2.25]],34,0,-4.6));return t.add("alu",rt(-1.2,1.2,-3,-1.9,-29,-10,.2)),t.add("steel",j(e=>{e.moveTo(11.5,-6.4),e.lineTo(11,-9),e.lineTo(7.6,-8.8),e.lineTo(7.4,-6)},.8,.1,[e=>{e.moveTo(10.9,-6.6),e.lineTo(10.5,-8.5),e.lineTo(8.1,-8.4),e.lineTo(8,-6.3)}])),t.done()}function jd(i){let t=new Ot(i);return t.add("gold",Q([[-4.4,.3],[-3.4,1.5],[-1.2,1.95],[-.8,2]],26)),t.add("steel",Q([[-.8,2],[3.4,2],[3.6,1.7]],26)),t.done()}var wr,qs,tf=nn(()=>{Mn();Sr();Tr();wr=Math.PI,qs=(i,t,e)=>new O(i,t,e)});function Lm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i),a=new Ot(i),o=27.5,c=(g,x)=>j([[0,-g/2],[o,-g/2],[o,g/2],[0,g/2]],.22,.06,x?[0,1,2,3,4].map(m=>Ws(1.6+m*5.1,5.4+m*5.1,-.42,.42)):[],1.86,2);for(let g=0;g<8;g++)e.add("steel",le(c(1.6,g!==6&&g!==2),0,0,-13.5,0,0,g*Ar/4),{wear:1.2});e.add("steel",j([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],1.75)),e.add("steel",j([[41,1.95],[44.2,1.95],[41.6,-1.95],[41,-1.95]],.24,.06,[],-1.75)),e.add("steel",rt(-1.86,1.86,1.72,1.96,-44.2,-41,.05)),e.add("steel",le(rt(-1.86,1.86,-.12,.12,-2.4,2.4,.05),0,0,0,.98).translate(0,0,-42.9)),e.add("steel",rt(-1.86,1.86,-1.96,-1.74,-41.8,-41,.05)),e.add("steel",Q([[-43.4,.72],[-43.2,.8],[-14,.95]],26),zo),e.add("dark",Q([[-43.44,.4],[-43.42,.4]],18));let l=(g,x)=>{let m=[[-g,-1.7],[g,-1.7]];for(let M=0;M<=12;M++){let T=M/12*Ar;m.push([Math.cos(T)*g,x+Math.sin(T)*g])}return m};e.add("steel",ce([[-13.8,l(1.9,.1)],[9.4,l(1.9,.1)],[10.2,l(1.6,0)]]),{wear:1.3}),e.add("dark",rt(-.85,.95,1.9,2.02,-9.4,-3.9,.02));for(let g of[-1,1])e.add("steel",rt(g<0?-1.15:.95,g<0?-.95:1.15,1.8,2.08,-9.7,-3.6,.05));e.add("steel",Re(-13.4,-1.2,.42,-2.25,2.25)),e.add("steel",rt(-1,1,1.2,2.35,8.6,10.4,.25));for(let g=0;g<3;g++)e.add("steel",rt(-1.94,1.94,-1.2,-1.05,.5+g*2.6,1.6+g*2.6,.04));e.add("steel",rt(-1,1,1.9,2.3,-1.6,1.4,.12)),e.add("steel",j([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],-.52)),e.add("steel",j([[.2,2.2],[.5,2.2],[.5,3.5],[.2,3.5]],.55,.05,[],.52)),e.add("steel",rt(-.8,.8,2.2,2.9,-.5,-.2,.05)),e.add("steel",rt(-.7,.7,1.9,2.4,-39.6,-37.6,.1)),e.add("steel",Q([[-38.8,.13],[-38.4,.13]],10,0,3.1)),e.add("steel",rt(-.13,.13,2.3,3.22,-38.8,-38.5,.03));{let g=Q([[-39.3,1],[-38,1]],26,0,3,!1),x=Q([[-39.3,.84],[-38,.84]],26,0,3,!1);x.index||x.scale(1,1,1),e.add("steel",g,zo),e.add("dark",x,zo)}r.add("wood",ce([[-10.6,zt(-1.9,1.9,-4.6,-1.3,.55)],[-9.6,zt(-2.2,2.2,-5,-1.2,.7)],[3,zt(-2.2,2.2,-5,-1.2,.8)],[7,zt(-2,2,-5.4,-1.3,1)]]),{crease:.9}),a.add("wood",j(g=>{g.moveTo(-6,-1.2),g.quadraticCurveTo(-11,-1.5,-13.6,-3.1),g.lineTo(-37.5,-5.4),g.lineTo(-38.4,-17.2),g.quadraticCurveTo(-24,-11.2,-13.6,-8.9),g.quadraticCurveTo(-9.6,-8.2,-6,-5.3)},4,1.2,[],0,6),{crease:1}),a.add("steel",j([[-37.4,-5.2],[-38.5,-5.2],[-39.4,-17.4],[-38.2,-17.4]],3.6,.15)),e.add("steel",j(g=>{g.moveTo(6,-4.8),g.quadraticCurveTo(5.4,-7.9,1.6,-7.9),g.quadraticCurveTo(-3.4,-7.8,-5,-5.2),g.lineTo(-4.2,-4.9),g.quadraticCurveTo(-2.8,-7.3,1.5,-7.4),g.quadraticCurveTo(4.8,-7.4,5.3,-4.8)},1.3,.1)),e.add("steel",j(g=>{g.moveTo(.4,-4.8),g.lineTo(1.3,-4.8),g.quadraticCurveTo(.7,-5.9,1.4,-6.9),g.lineTo(1,-7),g.quadraticCurveTo(0,-5.9,.4,-4.8)},.6,.1)),e.add("steel",j([[9.8,-4.6],[4.4,-4.6],[4.4,-5.3],[9.8,-5.3]],4.2,.15)),n.add("bright",rt(-.8,.9,1.6,1.95,-9.2,-4.2,.08),zo),n.add("steel",Re(-8.6,.1,.36,1.6,3.4)),n.add("steel",Re(-8.6,.1,.62,3.3,4.3),{crease:.8});let h=-9.6;s.add("steel",Q([[-9.9,6.9],[-9.6,7.35],[-4.9,7.35],[-4.6,6.9]],56,0,h),{crease:.4,wear:1.4}),s.add("steel",Q([[-10.35,5.6],[-10.2,5.9],[-9.7,5.9]],48,0,h)),s.add("steel",Q([[-10.9,1.1],[-10.7,1.4],[-10.2,1.4]],28,0,h)),s.add("bright",Q([[-11.1,.5],[-10.8,.6]],20,0,h));for(let g=0;g<6;g++)s.add("steel",le(rt(-.35,.35,1.9,5.3,-10.42,-10.1,.1),0,0,0,0,0,g*Ar/3).translate(0,h,0));s.add("steel",Q([[-4.7,4.4],[-4.35,4.4],[-4.2,4]],44,0,h)),s.add("steel",j([[9,-3.4],[5.4,-3.4],[5.4,-1.2],[9,-1.2]],2.6,.15)),s.add("steel",le(rt(-.5,.5,-.12,.12,-2.6,2.6,.05),0,h-7.4,-7.2));let f=new Yt;f.add(s.done());let u=Kn(i,.49,2.5,.9);u.position.set(0,-.95,-7.2),f.add(u);let p=n.done(),d=a.done();return t.add(e.done(),r.done(),p,f,d),t.userData={slide:p,mag:f,stock:d,magDir:Nh(0,-1,0),travel:5.6,muzzle:-45,port:Nh(.2,2.2,-6.6),sight:3.22,brass:[.49,2.5]},t}function Dm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("steel",Q([[-60,.82],[-34,.95],[-33.6,1.25],[-20,1.4]],30),zo),e.add("steel",Q([[-68.4,1.45],[-68,1.55],[-62,1.15],[-60.6,1.1],[-60.2,1.3],[-59,1.3],[-58.8,.9]],30));for(let l=0;l<5;l++)e.add("dark",le(rt(-.16,.16,1.18,1.48,-67.2,-62.8,.02),0,0,0,0,0,l*Ar*.4));e.add("dark",Q([[-68.45,1],[-68.42,1]],22)),e.add("steel",Q([[-50,.95],[-49.6,1.1],[-21,1.1]],26,0,-2.6)),e.add("steel",j([[51,1.1],[47.6,1.1],[47.2,-3.8],[51,-3.8]],2,.25)),e.add("steel",Q([[-52.4,.55],[-50.6,.75],[-50.2,.75]],20,0,-2.6));for(let l=0;l<7;l++)e.add("dark",rt(-1.13,1.13,-2.75,-2.45,-44+l*3.2,-42.4+l*3.2,.05));for(let l of[-1,1])e.add("steel",le(Q([[0,.5],[2,.62],[17,.45],[17.4,.62],[21.5,.55]],14),l*1.75,-3.6,-45.8,.03,-l*.012)),e.add("steel",le(rt(-.8,.8,-.18,.18,21,23.4,.08),l*1.6,-4.3,-45.8,.03));e.add("steel",rt(-2.2,2.2,-4.2,-2.6,-46.6,-44.8,.25)),e.add("steel",rt(-.75,.75,.6,2.4,-57.6,-55.6,.15)),e.add("steel",rt(-.14,.14,2.3,4.2,-56.8,-56.4,.04));for(let l of[-1,1])e.add("steel",j([[57.4,2.3],[55.8,2.3],[55.9,4.3],[56.6,4.75],[57.3,4.3]],.2,.05,[],l*.72));e.add("steel",rt(-1.1,1.1,2.6,3.2,-9.4,-3.4,.15)),e.add("steel",j([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],-.52)),e.add("steel",j([[4.6,3.1],[4.2,3.1],[4.2,4.5],[4.6,4.5]],.72,.05,[],.52)),e.add("steel",rt(-.88,.88,3.1,3.9,-4.7,-4.3,.05)),e.add("steel",ce([[-21,zt(-2,2,-3.6,1.2,.35)],[8.6,zt(-2,2,-3.6,1.2,.35)],[9.2,zt(-1.8,1.8,-3.3,1,.35)]]),{wear:1.4}),e.add("steel",ce([[-20,zt(-1.9,1.9,1.2,2,[0,0,.5,.5])],[-16.5,zt(-2,2,1.2,2.75,[0,0,.6,.6])],[2.6,zt(-2,2,1.2,2.7,[0,0,.6,.6])],[8.4,zt(-1.8,1.8,1.1,2,[0,0,.6,.6])]]));for(let l of[-1.1,0,1.1])e.add("steel",rt(l-.16,l+.16,2.68,2.9,-15.6,-10.4,.06));e.both("steel",()=>j([[14.8,-1.9],[-5.4,-1.9],[-5.4,-2.5],[14.8,-2.5]],.16,.06,[],2.02));for(let l of[-18.6,-11,-2.4,5.8])for(let h of[-.6,-3])e.add("steel",Re(l,h,.24,-2.1,2.1));e.add("steel",rt(-3.4,3.4,0,1.25,-14.4,-9.4,.2)),e.add("dark",rt(-3.45,3.45,.3,1,-13.9,-9.9,.03)),e.add("steel",le(Q([[-.2,.34],[5.2,.34]],14),-2,1.4,-24.2,-Ar/2,0,.35)),e.add("poly",le(Q([[-6,.7],[-5.6,.95],[5.6,.95],[6,.7]],22),-3.9,6.4,-24.6),{crease:.8}),e.add("steel",Q([[-26,1.5],[-25.6,1.75],[-22.6,1.75],[-22.2,1.5]],30)),e.add("poly",j(l=>{l.moveTo(-2.2,-3.4),l.quadraticCurveTo(-3,-6.6,-4.4,-11.6),l.lineTo(-7.9,-10.9),l.quadraticCurveTo(-6.6,-6.4,-6.8,-3.4)},2.5,.6,[],0,5),{crease:.8}),e.add("steel",j(l=>{l.moveTo(4.2,-3.5),l.lineTo(3.8,-6.4),l.lineTo(-2.4,-6.4),l.lineTo(-2.9,-3.5)},1.2,.12,[l=>{l.moveTo(3.6,-3.7),l.lineTo(3.3,-5.9),l.lineTo(-2,-5.9),l.lineTo(-2.3,-3.7)}])),e.add("steel",j(l=>{l.moveTo(.1,-3.4),l.lineTo(1,-3.4),l.quadraticCurveTo(.5,-4.5,1.1,-5.5),l.lineTo(.7,-5.6),l.quadraticCurveTo(-.3,-4.5,.1,-3.4)},.6,.1)),r.add("wood",j(l=>{l.moveTo(-8.8,.8),l.lineTo(-33,-.2),l.lineTo(-34,-1),l.lineTo(-34.4,-12.6),l.lineTo(-32.6,-13.2),l.quadraticCurveTo(-22,-7.6,-8.8,-3.4)},3.4,.7,[l=>{l.moveTo(-15.6,-1.7),l.lineTo(-28.6,-2.2),l.lineTo(-28.8,-7.8),l.quadraticCurveTo(-22,-5,-15.6,-3.8)}],0,5),{crease:.8}),r.add("steel",j([[-33.8,-.6],[-34.8,-.6],[-35.2,-12.8],[-34.2,-12.8]],3.2,.12)),n.add("steel",rt(1.95,2.5,-1.5,-.7,-9.6,-7.2,.12)),n.add("steel",Re(-8.4,-1.1,.42,2.3,4.6)),n.add("steel",Re(-8.4,-1.1,.62,4.4,5)),s.add("olive",rt(-3.6,3.4,-15.6,-4.4,-18.6,-4.2,.45),{wear:1.4});for(let l of[-15.2,-11.4,-7.6])s.both("olive",()=>j([[-l-1.2,-14.4],[-l+1.2,-14.4],[-l+1.2,-6],[-l-1.2,-6]],.26,.1,[],3.52));for(let l of[-7.4,-10,-12.6])s.add("olive",rt(-2.8,2.6,l-.5,l+.5,-4.35,-4,.12));s.add("olive",rt(-3.8,3.6,-5.1,-4,-18.9,-3.9,.25)),s.add("steel",rt(-.7,.7,-6.4,-4.6,-4.1,-3.7,.1)),s.add("steel",rt(-1.2,1.2,-4.2,-3.4,-17,-6,.1));let a=new Yt;a.add(s.done());for(let l=0;l<9;l++){let h=l/8,f=Kn(i,.62,5.2,1.5);f.position.set(3+1.55*Math.sin(h*Ar*.92),-4.6+h*5.2,-9.3),f.rotation.z=h,a.add(f);let u=new oe(new cr(.7,.7,1.5,14,1,!0),i.steel);u.rotation.x=Ar/2,u.position.copy(f.position),u.position.z-=2.6,a.add(u)}let o=n.done(),c=r.done();return t.add(e.done(),o,a,c),t.userData={slide:o,mag:a,stock:c,magDir:Nh(.12,-1,0),travel:7.5,muzzle:-68.6,port:Nh(-2.2,.2,-11),sight:4.3,brass:[.62,5.2]},t}var Ar,Nh,zo,Um=nn(()=>{Mn();Sr();Tr();Ar=Math.PI,Nh=(i,t,e)=>new O(i,t,e),zo={wear:0}});function nf(i,t,e,n,s=27){let r=c=>{let l=c*e;return[0,-3.4-Math.sin(l)*s,-9.4-(1-Math.cos(l))*s,l]},a=(c,l,h)=>{let[,f,u,p]=r(c);return zt(-l,l,-h,h,.35).map(([d,g])=>[d,f-g*Math.sin(p),u+g*Math.cos(p)])};i.add(t,ef(Array.from({length:13},(c,l)=>a(l/12,n,3.2))),{crease:.4,wear:1.5});let o=Math.round(e*14);for(let c=0;c<o;c++){let l=.16+c*.74/o,h=.5/(e*s);i.add(t,ef([a(l,n+.02,3),a(l+h*.4,n+.16,2.8),a(l+h*1.1,n+.16,2.8),a(l+h*1.5,n+.02,3)]))}i.add(t,ef([a(.955,n+.1,3.3),a(.965,n+.24,3.5),a(1,n+.24,3.5),a(1.004,n+.1,3.3)]))}function Nm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("steel",Q([[-52,.74],[-37,.78],[-36.8,.88],[-13,1.05]],28),ko),e.add("steel",Q([[-55.6,.98],[-55.3,1.08],[-52.2,1.08],[-51.9,.9]],28)),e.add("steel",le(rt(-.9,.9,-.25,.25,-1.2,1.2,.1),0,-.85,-55.2,.42)),e.add("dark",Q([[-55.66,.5],[-55.62,.5]],20)),e.add("steel",Q([[-52.8,.22],[-14,.22]],10,0,-1.5),ko),e.add("steel",rt(-.85,.85,-1.1,1.25,-50.4,-47.2,.18)),e.add("steel",j([[49.9,1.1],[47.7,1.1],[48.1,3.1],[49.5,3.1]],1,.12)),e.add("steel",Q([[-48.95,.13],[-48.55,.13]],10,0,4)),e.add("steel",rt(-.12,.12,3,4.15,-48.9,-48.6,.03));for(let p of[-1,1])e.add("steel",j([[49.4,3],[48.2,3],[48.3,4.4],[48.8,4.75],[49.3,4.4]],.18,.05,[],p*.62));e.add("steel",j([[37.6,2.9],[35.2,3.1],[33.6,-1],[36.6,-1]],1.7,.25)),e.add("steel",Q([[-34.6,.95],[-34.2,1.05],[-31.4,1.05]],24,0,2.15));for(let p=0;p<4;p++)for(let d of[-1,1])e.add("dark",Re(-34+p*.75,2.4,.16,d<0?-1.08:1,d<0?-1:1.08,10));e.add("steel",rt(-1.35,1.35,-1.2,2.9,-13.4,-8.2,.25)),e.add("steel",j([[13,2.7],[6.6,3],[6.6,3.45],[12.6,3.35]],1.5,.08)),e.add("steel",rt(-1,1,3,3.4,-10.6,-9.4,.12));for(let p of[-1,1])e.add("steel",rt(p<0?-.8:.28,p<0?-.28:.8,3.3,4.2,-7,-6.65,.04));s.add("wood",ce([[-31.4,zt(-1.25,1.25,1.35,3,[.2,.2,.7,.7])],[-29,zt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-16,zt(-1.5,1.5,1.2,3.25,[.2,.2,.9,.9])],[-13.6,zt(-1.3,1.3,1.3,3,[.2,.2,.7,.7])]]),{crease:.9}),s.add("wood",ce([[-32.6,zt(-1.5,1.5,-2.2,1,[.7,.7,.2,.2])],[-31,zt(-1.95,1.95,-2.7,1.1,[.9,.9,.25,.25])],[-24,zt(-2.3,2.3,-3,1.1,[1.1,1.1,.3,.3])],[-16,zt(-2.05,2.05,-2.8,1.1,[1,1,.3,.3])],[-13.2,zt(-1.8,1.8,-2.5,1,[.8,.8,.3,.3])]]),{crease:.9}),e.add("steel",rt(-1.75,1.75,-2.5,1.2,-33.5,-32.5,.3)),e.add("steel",ce([[-13.4,zt(-1.65,1.65,-3.3,1.25,.2)],[9.6,zt(-1.65,1.65,-3.3,1.25,.2)],[10.4,zt(-1.5,1.5,-3,1,.2)]]),{wear:1.5});let a=(p,d)=>{let g=[[-p,1],[p,1]];for(let x=0;x<=12;x++){let m=x/12*Er;g.push([Math.cos(m)*p,1.15+Math.sin(m)*d])}return g};e.add("steel",ce([[-8.2,a(1.55,1.45)],[8.2,a(1.55,1.45)],[9.6,a(1.4,.9)]]),{crease:.5,wear:1.3});for(let p=0;p<6;p++)e.add("steel",ce([[-1.4+p*1.6,a(1.56,1.46)],[-1.2+p*1.6,a(1.66,1.58)],[-.9+p*1.6,a(1.66,1.58)],[-.7+p*1.6,a(1.56,1.46)]]),{crease:.5});e.add("dark",j([[7.6,.55],[.6,.55],[.6,1.65],[7.6,1.65]],.12,.04,[],1.6));for(let[p,d]of[[-12,-2.2],[-11,-.6],[8.4,-1.2],[8.6,-2.6],[-3.4,-2.8],[5.4,-2.9]])e.add("steel",Re(p,d,.28,-1.78,1.78));e.both("steel",()=>j([[11.6,-2],[6.6,-2],[6.6,-3],[11.6,-3]],.12,.05,[],1.68)),e.add("steel",j([[7.4,.42],[7.4,-.02],[-2.4,-.55],[-3.8,-.75],[-4.2,.1],[-2.8,.5]],.2,.06,[],1.78)),e.add("steel",Re(3.6,-.1,.55,1.7,2.02)),e.add("steel",rt(1.7,2.5,-.2,.15,-7.6,-6.7,.06)),e.add("steel",j(p=>{p.moveTo(4.6,-3.2),p.lineTo(4.2,-5.9),p.quadraticCurveTo(3.9,-6.5,3.2,-6.5),p.lineTo(-2.2,-6.5),p.lineTo(-2.7,-3.2)},1.25,.1,[p=>{p.moveTo(4.1,-3.4),p.lineTo(3.8,-5.7),p.quadraticCurveTo(3.6,-6.1,3.1,-6.1),p.lineTo(-1.8,-6.1),p.lineTo(-2.2,-3.4)}])),e.add("steel",j(p=>{p.moveTo(.2,-3.2),p.lineTo(1.1,-3.2),p.quadraticCurveTo(.6,-4.4,1.3,-5.5),p.lineTo(.9,-5.6),p.quadraticCurveTo(-.3,-4.4,.2,-3.2)},.6,.1)),e.add("steel",j([[5.6,-3.2],[4.9,-3.2],[4.7,-5.4],[5.2,-5.5]],1.1,.08)),e.add("poly",j(p=>{p.moveTo(-2.4,-3.2),p.quadraticCurveTo(-3.1,-5.8,-4.6,-8.6),p.lineTo(-6,-12.2),p.lineTo(-9,-11.2),p.quadraticCurveTo(-7.6,-8.4,-7,-6.2),p.lineTo(-6.9,-3.2)},2.7,.75,[],0,5),{crease:.8}),r.add("wood",j(p=>{p.moveTo(-9.6,.9),p.lineTo(-14,.4),p.lineTo(-34.4,-1.6),p.lineTo(-35.4,-13),p.lineTo(-33.6,-13.4),p.quadraticCurveTo(-22,-7.4,-13.4,-4),p.lineTo(-9.6,-3.2)},3.4,1,[],0,6),{crease:1}),r.add("steel",j([[-34.2,-1.4],[-35.2,-1.4],[-36.2,-13.2],[-35.2,-13.4]],3.2,.12)),n.add("bright",Q([[-7.4,.95],[-7.2,1.1],[-.8,1.1],[-.6,.95]],24,.35,1),ko),n.add("steel",Re(-6.4,.95,.36,1.4,3.6)),n.add("steel",le(Q([[0,.4],[1.8,.5],[2,.3]],16),3.5,.95,-6.4,0,Er/2+.35),{crease:.8});let o=new Yt,c={},l=(p,d)=>{let g=new Ot(i);d(g),c[p]=g.done(),c[p].visible=p==="30",o.add(c[p])};l("30",p=>nf(p,"steel",.66,1.22)),l("45",p=>nf(p,"steel",.96,1.22)),l("60",p=>{nf(p,"poly",.74,1.95),p.add("poly",j([[12.4,-3.2],[6.4,-3.2],[6.4,-5.6],[12.4,-6.2]],2.6,.2))}),l("75",p=>{p.add("steel",j([[12.4,-3.2],[6.4,-3.2],[6.4,-6],[12.4,-6]],2.5,.2)),p.add("steel",Q([[-13.6,7],[-13.2,7.5],[-6,7.5],[-5.6,7]],56,0,-10.6),{crease:.4,wear:1.4}),p.add("steel",Q([[-14,5.4],[-13.5,5.8]],44,0,-10.6)),p.add("steel",Q([[-14.8,1.3],[-14.6,1.6],[-13.9,1.6]],26,0,-10.6));for(let g=0;g<8;g++)p.add("steel",le(rt(-.35,.35,2,5.2,-14.2,-13.8,.1),0,0,0,0,0,g*Er/4).translate(0,-10.6,0));p.add("bright",le(rt(-.35,.35,-2.2,2.2,-15.1,-14.7,.08),0,0,0,0,0,.6).translate(0,-10.6,0))});let h=Kn(i,.56,3.9,1.4);h.position.set(.2,-2.6,-8.6),o.add(h);let f=n.done(),u=r.done();return t.add(e.done(),s.done(),f,o,u),t.userData={slide:f,mag:o,mags:c,stock:u,magDir:Fh(0,-.95,-.3),travel:5.6,muzzle:-55.7,port:Fh(1.9,1,-4),sight:4.15,brass:[.56,3.9]},t}function Fm(i){let t=new Yt,e=new Ot(i),n=new Ot(i),s=new Ot(i),r=new Ot(i);e.add("steel",Q([[-50,1.15],[-49.6,1.25],[-22,1.25],[-21.6,1.7],[6.4,1.7],[7,1.4]],30),{wear:1.3}),e.add("steel",Q([[-54.4,1.95],[-54.1,2.1],[-52,1.7],[-50.4,1.5],[-49.8,1.2]],30)),e.add("dark",Q([[-54.46,1.5],[-54.42,1.5]],24));for(let f=0;f<10;f++)e.add("steel",le(j([[25,-.42],[48,-.42],[48,.42],[25,.42]],.16,.05,[],2.35),0,0,0,0,0,f*Er/5),{wear:1.4});for(let f of[-48,-40.4,-32.8,-25])e.add("steel",Q([[f-.7,2.35],[f-.6,2.52],[f+.6,2.52],[f+.7,2.35]],34),{wear:1.4});for(let f of[-1,1])e.add("steel",Q([[-53.4,.3],[-20,.3]],12,f*.8,-2.9),ko);e.add("steel",Q([[-56.2,1],[-55.8,1.1],[-53.6,.8],[-52.6,.5]],22,0,-2.9)),e.add("bright",Q([[-56.3,.5],[-55.4,.5]],16,0,-2.9)),e.add("steel",rt(-1.3,1.3,-3.5,-2.2,-46.6,-45.4,.15)),e.add("steel",rt(-1.3,1.3,-3.5,-1.8,-25.6,-24.2,.15)),e.add("olive",ce([[-21,zt(-1.9,1.9,-2.9,1.7,.6)],[-19.6,zt(-2.2,2.2,-3.2,2,.7)],[5.4,zt(-2.2,2.2,-3.2,2,.7)],[7.6,zt(-1.7,1.7,-2.6,1.6,.6)]]),{wear:1.5}),e.add("steel",Q([[-.2,1.75],[0,1.9],[1.3,1.9],[1.5,1.7]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("bright",Q([[1.45,1.55],[1.52,1.5]],28).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5),ko),e.add("dark",le(rt(-.08,.08,-.1,1.2,1.5,1.6,.02),0,0,0,0,0,.7).scale(.62,.62,.62).rotateX(.35).translate(0,3.1,-5)),e.add("steel",Q([[-.8,.5],[.8,.5]],14).rotateX(Er/2).translate(0,2,-5));for(let f=0;f<9;f++){let u=f/9*Er*.95;e.add("dark",Q([[-.7,.62],[-.5,.75],[.5,.75],[.7,.62]],16).rotateX(-u+.2).translate(-2.7,-1-Math.sin(u)*3.2,-6-Math.cos(u)*3))}e.add("steel",rt(-.14,.14,2.4,4.3,-47.8,-47.4,.04));for(let f of[-1,1])e.add("steel",rt(f<0?-.95:.4,f<0?-.4:.95,1.9,4.3,-10.4,-10,.05));e.add("steel",rt(-.95,.95,1.9,3.5,-10.4,-10,.05));let a=f=>j(u=>{u.moveTo(f+2,-3),u.quadraticCurveTo(f+1.2,-6,f+.2,-11.6),u.lineTo(f-3.4,-11),u.quadraticCurveTo(f-2.4,-6.4,f-2.4,-3)},2.8,.7,[],0,5);e.add("poly",a(-4.6),{crease:.8}),e.add("steel",j(f=>{f.moveTo(4.6,-3),f.lineTo(4.2,-6.4),f.lineTo(-2.4,-6.4),f.lineTo(-2.9,-3)},1.2,.12,[f=>{f.moveTo(4,-3.2),f.lineTo(3.7,-5.9),f.lineTo(-2,-5.9),f.lineTo(-2.3,-3.2)}])),e.add("steel",j(f=>{f.moveTo(.1,-3),f.lineTo(1,-3),f.quadraticCurveTo(.5,-4.2,1.1,-5.4),f.lineTo(.7,-5.5),f.quadraticCurveTo(-.3,-4.2,.1,-3)},.6,.1)),e.add("poly",le(a(0),0,.6,-30.5),{crease:.8}),e.add("steel",rt(-1.6,1.6,-3.4,-2,-33.4,-27.6,.3));let o=-8.4;s.add("olive",Q([[-27.6,1.4],[-27.2,2.6],[-26,3.6],[-24.4,4.1],[-9.6,4.1],[-8,3.6],[-6.8,2.6],[-6.4,1.4]],40,0,o),{crease:.7,wear:1.5});for(let f of[-22.6,-11.4])s.add("steel",Q([[f-.7,4.12],[f-.6,4.28],[f+.6,4.28],[f+.7,4.12]],40,0,o));s.add("bright",Q([[-17.8,4.12],[-17.7,4.2],[-16.3,4.2],[-16.2,4.12]],40,0,o)),s.add("steel",Q([[-6.6,1.2],[-5.4,1.2],[-5.2,.8]],20,0,o));for(let f of[-22.6,-11.4])s.add("steel",rt(-.9,.9,-4.8,-3,f-.6,f+.6,.12));n.add("steel",Re(-14,-.6,.4,2,3.6)),n.add("bright",le(Q([[-.25,1.35],[-.15,1.5],[.15,1.5],[.25,1.35]],24),3.8,-.6,-14,0,Er/2)),r.add("steel",Q([[7,1.1],[24,1.1]],20)),r.add("poly",j([[-23.6,2.2],[-25,2.2],[-25.6,-9],[-24,-9]],3.2,.4));let c=new Yt;c.add(s.done());let l=n.done(),h=r.done();return t.add(e.done(),l,c,h),t.userData={slide:l,mag:c,stock:h,magDir:Fh(0,-1,.1),travel:0,muzzle:-54.6,port:Fh(2,0,-8),sight:4},t}var Er,Fh,ko,ef,Om=nn(()=>{Mn();Sr();Tr();Er=Math.PI,Fh=(i,t,e)=>new O(i,t,e),ko={wear:0},ef=i=>{let t=[],e=(...r)=>r.forEach(a=>t.push(...a)),n=i[0].length;for(let r=0;r+1<i.length;r++)for(let a=0;a<n;a++){let o=(a+1)%n;e(i[r][a],i[r][o],i[r+1][o]),e(i[r][a],i[r+1][o],i[r+1][a])}for(let[r,a]of[[i[0],0],[i[i.length-1],1]])for(let o=1;o+1<n;o++)a?e(r[0],r[o],r[o+1]):e(r[0],r[o+1],r[o]);let s=new Me;return s.setAttribute("position",new ae(t,3)),s.computeVertexNormals(),s}});var Bm,sf,zm,rf,km=nn(()=>{Tr();Kd();tf();Um();Om();Bm={pistol:{hip:[6.2,-7,-27.5,.15,.165,.03],aim:[0,0,-29]},rifle:{hip:[8.6,-9.6,-25,.1,.125,.05],aim:[0,0,-19.5]},sniper:{hip:[9.4,-11.6,-27,.1,.11,.05],aim:[0,0,-20]},heavy:{hip:[11.4,-13.6,-31,.1,.11,.05],aim:[0,0,-22]},flint:{hip:[7.4,-7.6,-34,.13,.17,.04],aim:[0,0,-34]},revolver:{hip:[6.6,-7.2,-30,.14,.17,.03],aim:[0,0,-31]},bow:{hip:[8.6,-10.4,-29,.1,.12,.04],aim:[0,0,-18]},ppsh:{hip:[8.8,-9.4,-26,.1,.125,.05],aim:[0,0,-21]},pkm:{hip:[10.4,-11.4,-29,.1,.115,.04],aim:[0,0,-22]},ak:{hip:[8.8,-9.4,-25,.1,.125,.05],aim:[0,0,-20]},flame:{hip:[10.8,-13.2,-36,.1,.12,.04],aim:[0,0,-22]},rocket:{hip:[9.6,-6.4,-34,.05,.11,.02],aim:[4.6,0,-24]},knife:{hip:[8.2,-8.4,-27,.55,.5,-.35],aim:[6,-7,-26]}},sf={pistol:10.8,rifle:7.5,sniper:7,heavy:7.5,revolver:7,flint:3.5,bow:4,ppsh:7,pkm:7.5,rocket:2.2,ak:7.5,flame:7},zm={pistol:[1,85,10,1700],rifle:[.5,55,13,1700],sniper:[1.7,130,20,3e3],heavy:[2.8,190,32,5200],flint:[1.9,170,17,2400],revolver:[1.6,120,15,2300],bow:[.35,90,0,0],ppsh:[.42,40,12,1700],ak:[.7,55,15,2200],flame:[.12,60,0,0],pkm:[.8,60,18,2900],rocket:[1.8,260,24,5200],knife:[0,90,0,0]},rf={pistol:_m,rifle:ym,sniper:Tm,heavy:wm,flint:Am,revolver:Em,bow:Cm,rocket:Rm,knife:Im,ppsh:Lm,pkm:Dm,ak:Nm,flame:Fm}});function i2(){let e=[],n=[],s=[];for(let a=0;a<=34;a++)for(let o=0;o<=30;o++){let c=a/34,l=o/30*Math.PI*2,h=2.3+46*c*c*.7+46*c*.3,f=.22*Math.sin(h*1.15+1.6*Math.sin(l+.6))*Math.min(1,c*5)*(1-c*.4)+.1*Math.sin(l*5+h*.7),u=(a===0?2.55:2.95+3*c+(a<3?.16:0))+f;e.push(Math.cos(l)*u*1.18,Math.sin(l)*u,a===0?3.2:h);let p=a<3?.6:1;n.push(.04*p,.049*p,.03*p,1)}for(let a=0;a<34;a++)for(let o=0;o<30;o++){let c=a*31+o,l=c+30+1;s.push(c,c+1,l+1,c,l+1,l)}let r=new Me;return r.setAttribute("position",new ae(e,3)),r.setAttribute("color",new ae(n,4)),r.setIndex(s),r.computeVertexNormals(),r}var Bh,Gm,Hm,Vm,Oh,af,Go,Wm,qm=nn(()=>{Mn();Bh=null,Gm=null,Hm=()=>Gm=Gm||fetch("hands.bin").then(i=>i.arrayBuffer()).then(i=>{let t=new DataView(i).getUint32(0,!0),e=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),n=4+t,s={},r=[[.07,.054,.034],[.016,.017,.018],[.026,.026,.027],[.04,.031,.02]];for(let a in e){let o=e[a],c=new Me,l=new Int16Array(i,n+o.p,o.n*3),h=new Float32Array(o.n*3),f=new Float32Array(o.n*4),u=new Uint8Array(i,n+o.m,o.n);for(let p=0;p<h.length;p++)h[p]=l[p]/1e3;for(let p=0;p<o.n;p++)f.set([...r[u[p]],u[p]===0||u[p]===3?1:.3],p*4);c.setAttribute("position",new de(h,3)),c.setAttribute("normal",new de(new Int8Array(i,n+o.q,o.n*3),3,!0)),c.setAttribute("color",new de(f.map((p,d)=>d%4===3?1:p),4)),c.setIndex(new de(new Uint16Array(i,n+o.x,o.i),1)),s[a]=c}return Bh=s}),Vm=i=>{let t=new cn({vertexColors:!0,roughness:.86,metalness:0,...i});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vO = position;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO; float hN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(0.0, 57.0, 113.0, 170.0) + dot(i, vec3(1.0, 57.0, 113.0)); vec4 u = fract(sin(a) * 43758.5453), v = fract(sin(a + 1.0) * 43758.5453), w = mix(u, v, f.x); return mix(mix(w.x, w.y, f.y), mix(w.z, w.w, f.y), f.z); }
float hW(vec3 p){ return sin(p.x * 17.0 + p.y * 9.0) * sin(p.z * 17.0 - p.y * 9.0); }`).replace("#include <color_fragment>",`#include <color_fragment>
float cloth = smoothstep(0.027, 0.04, diffuseColor.r); diffuseColor.rgb *= 0.72 + 0.5 * hN(vO * 1.7) + 0.06 * cloth * hW(vO);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(0.42 + 0.2 * hN(vO * 5.0), roughnessFactor, cloth);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{ float a = hW(vO) * cloth * 0.05 + hN(vO * 2.6) * 0.16; vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1); vec3 gr = sign(det) * (dFdx(a) * r1 + dFdy(a) * r2); normal = normalize(abs(det) * normal - gr * 0.45); }`)},t};Oh=null,af=null,Go=class extends Yt{constructor(t=1,e="open"){super(),Oh=Oh||[Vm({}),Vm({side:Un,roughness:.95})],af=af||i2(),this.name="hand",this.pose=e,this.box=new Yt,this.box.scale.x=t,this.mesh=new oe(Bh[e],Oh[0]),this.arm=new oe(af,Oh[1]),this.box.add(this.mesh,this.arm),this.add(this.box),this.side=t}as(t){return t!==this.pose&&Bh[t]&&(this.pose=t,this.mesh.geometry=Bh[t]),this}},Wm=(i,t)=>{let e=new O(...i).normalize().negate(),n=new O(...t).normalize().negate();n.addScaledVector(e,-n.dot(e)).normalize();let s=new O().crossVectors(n,e);return new On().setFromRotationMatrix(new jt().makeBasis(s,n,e))}});var Ht,Ai,s2,r2,Ei,si,Ji,Xs,Cr,zh,a2,o2,l2,c2,h2,kh,Xm=nn(()=>{Mn();qm();Ht=(...i)=>new O(...i),Ai=i=>i<=0?0:i>=1?1:i*i*(3-2*i),s2=Ht(1,1,1),r2={fist:Ht(0,-2.7,-6.9),trig:Ht(0,-2.7,-6.9),mag:Ht(0,-3,-7.6),cup:Ht(0,-3.5,-7.4),pinch:Ht(-3.4,-6,-9.6),ball:Ht(-.6,-5.5,-8.2),open:Ht(0,-2,-8)},Ei=Wm,si=(i,t,e,n)=>({at:Ht(i,t,e),q:Ei([.12,-Math.sin(n),-Math.cos(n)],[-1,0,.1]),pose:"trig"}),Ji=Ei([.82,.28,-.5],[.1,1,.12]),Xs=Ei([.28,.06,-1],[1,.1,.24]),Cr=Ei([.42,.74,-.52],[.78,-.6,-.12]),zh=Ei([.72,.12,-.68],[-.05,1,.1]),a2=Ei([-.45,.1,-.9],[-.55,-.8,-.1]),o2={pistol:{r:si(0,-5.6,6.2,.3),m:{at:Ht(0,-11.6,8.6),q:Xs,pose:"mag"},k:{left:Ht(.2,.6,1.6)}},rifle:{r:si(0,-7.4,6.2,.34),l:{at:Ht(0,-1,-26),q:Ji,pose:"cup"},lgl:{at:Ht(0,-5.4,-21),q:Ji,pose:"cup"},m:{at:Ht(0,-14.5,-10.4),q:Xs,pose:"mag"},k:{left:Ht(.2,.6,-5)}},sniper:{r:si(0,-7.6,6.6,.34),l:{at:Ht(0,-2.2,-27),q:Ji,pose:"cup"},m:{at:Ht(0,-9.2,-8.4),q:zh,pose:"cup"},k:{knob:1}},heavy:{r:si(0,-8.6,7.4,.34),l:{at:Ht(0,-2.6,-29),q:Ji,pose:"cup"},m:{at:Ht(0,-12.6,-11.4),q:Xs,pose:"mag"},k:{knob:1}},flint:{r:si(0,-6.4,9.4,.62)},revolver:{r:si(0,-6.2,8.4,.5)},bow:{r:si(0,-7.2,6.4,.34),l:{at:Ht(0,-2.6,-17),q:Ji,pose:"cup"}},ppsh:{r:si(0,-5.6,9.4,.42),l:{at:Ht(0,-1.6,-20.5),q:Ji,pose:"cup"},m:{at:Ht(0,-14.2,-7.6),q:zh,pose:"cup"},k:{knob:1}},pkm:{r:si(0,-7.6,5.6,.34),l:{at:Ht(0,-2.2,-26),q:Ji,pose:"cup"},m:{at:Ht(.8,-13.4,-11.4),q:zh,pose:"cup"},k:{knob:1}},ak:{r:si(0,-7.6,6.4,.36),l:{at:Ht(0,-1.6,-23.5),q:Ji,pose:"cup"},m:{at:Ht(0,-13.6,-11.4),q:Xs,pose:"mag"},k:{knob:1}},flame:{r:si(0,-7.2,5.4,.3),l:{at:Ht(0,-7,-30.4),q:Xs,pose:"mag"},m:{at:Ht(0,-12.4,-17),q:zh,pose:"cup"},k:{knob:1}},rocket:{r:si(0,-9.4,4.6,.2),l:{at:Ht(0,-4.4,-12),q:Ji,pose:"cup"}},knife:{r:{at:Ht(0,-.2,6.6),q:Ei([-.86,.3,-.42],[.18,.9,-.3]),pose:"fist"}}},l2=Ei([-.05,.4,-.9],[-1,0,.1]),c2={1:Ht(19,-30,6),[-1]:Ht(-21,-46,-12)},h2={at:Ht(-17,-33,-18),q:Ei([.45,.4,-.8],[.7,.6,.1]),pose:"open"},kh=class{constructor(t,e){this.v=t,this.scene=e,this.props={},this.on=!1,Hm().then(()=>{this.R=new Go(1,"trig"),this.L=new Go(-1,"cup");for(let n of[this.R,this.L])n.matrixAutoUpdate=!1,n.visible=!1,e.add(n)}).catch(n=>console.warn("\u0440\u0443\u043A\u0438: "+n))}prop(t,e){let n=this.props[t];return n||(n=this.props[t]=e(),n.visible=!1,this.scene.add(n)),n}spot(t,e,n){let s=t.q.clone(),r=t.at.clone();if(e){r.applyMatrix4(e);let o=new On;e.decompose(Ht(),o,Ht()),s.premultiply(o)}let a=r2[t.pose].clone();return a.x*=n,{p:r.sub(a.applyQuaternion(s)),q:s,pose:t.pose}}put(t,e){t.as(e.pose),t.matrix.compose(e.p,e.q,s2),t.matrixWorldNeedsUpdate=!0,t.visible=!0;let n=c2[t.side].clone().add(t.side>0?Ht(-9,-16,-16).multiplyScalar(this.drop||0):Ht()).sub(e.p).applyQuaternion(e.q.clone().invert());n.x*=t.side,n.normalize();let s=Ht(0,0,1),r=s.angleTo(n);r>.62&&n.lerpVectors(s,n,.62/r).normalize(),t.arm.quaternion.setFromUnitVectors(s,n)}mixed(t,e,n){return n<=0?t:n>=1?e:{p:t.p.clone().lerp(e.p,n),q:t.q.clone().slerp(e.q,n),pose:n<.5?t.pose:e.pose}}knob(t,e){let n=this.knobs=this.knobs||{};if(n[t])return n[t];let s=Ht(),r=Ht(),a=0,o=-1e9;e.updateMatrixWorld(!0);let c=e.matrixWorld.clone().invert(),l=h=>e.traverse(f=>{let u=f.geometry&&f.geometry.attributes.position;if(u)for(let p=0;p<u.count;p++)h(r.fromBufferAttribute(u,p).applyMatrix4(f.matrixWorld).applyMatrix4(c))});return l(h=>{o=Math.max(o,h.x)}),l(h=>{h.x>o-1&&(s.add(h),a++)}),n[t]=s.divideScalar(a||1)}walk(t,e){for(let n=0;n<t.length;n++){let[s,r,a]=t[n];if(e<s){if(!n)return a();let o=t[n-1],c=Ai((e-o[1])/(s-o[1])),l=this.mixed(o[2](),a(),c);return l.seg=c<.5?n-1:n,l}if(e<=r){let o=a();return o.seg=n,o}}return t[t.length-1][2]()}frame(t,e,n,s,r,a,o){if(!this.R)return;let c=o2[t],l=s.scoped;for(let A in this.props)this.props[A].visible=!1;if(!c||l){this.R.visible=this.L.visible=!1,this.now=null;return}let h=window.ARSENAL||{},f=-1,u=e.matrixWorld,p=()=>this.spot(h2,null,f),d=n.mag;d.updateMatrixWorld(!0);let g=t==="pistol"||t==="revolver"||t==="flint"?Ai(this.v.aim):0,x=c.r.pose==="trig"?this.mixed({p:c.r.at,q:c.r.q,pose:"trig"},{p:c.r.at,q:l2,pose:"trig"},g):null,m=this.spot(x?{at:c.r.at,q:x.q,pose:"trig"}:c.r,u,1);this.drop=g;let M=m;if(c.k&&c.k.knob){let A=r>=0?(r-.72)*5e3:a-330,U=n.bolt?Ai((A+230)/200)*(1-Ai((A-800)/190)):r>=0?Ai((r-.755)/.05)*(1-Ai((r-.925)/.05)):0;U>0&&(M=this.mixed(m,this.spot({at:this.knob(t,n.slide),q:a2,pose:"pinch"},n.slide.matrixWorld,1),U))}this.put(this.R,M);let T=t==="rifle"&&s.arms&&s.arms.gl,b=()=>c.l?this.spot(T?c.lgl:c.l,u,f):p(),S=(A,U=u)=>()=>this.spot(A,U,f),y=A=>(A.visible=!0,A),v,_=s.now-(s.nadeAt===void 0?-1e9:s.nadeAt),R=(s.now-(s.glAt===void 0?-1e9:s.glAt))/1e3;if(_>=0&&_<660)v=this.toss(_,p);else if(T&&R>=0&&R<1.45&&r<0){let A=this.prop("shell",()=>this.v.shell()),U=R<.62?0:1-Ai((R-.62)/.36),B=Ht(0,-4.6-U*5,-34-U*13+(R>.98?8:0));v=this.walk([[0,.14,b],[.4,.5,p],[.7,1.02,S({at:Ht(0,0,1.2),q:Xs,pose:"pinch"},new jt().multiplyMatrices(u,new jt().setPosition(B)))],[1.34,1.45,b]],R),R>.5&&R<1&&(y(A),A.position.copy(B).applyMatrix4(u),A.quaternion.setFromRotationMatrix(u),v.seg===1&&A.position.add(v.p).sub(S({at:Ht(0,0,1.2),q:Xs,pose:"pinch"},new jt().multiplyMatrices(u,new jt().setPosition(B)))().p))}else if(r<0)v=b();else if(n.bow){let A=Ai((r-.25)/.45),U=-21+18.4*A;v=this.walk([[0,.05,b],[.2,.7,S({at:Ht(-.6,.6,U),q:Cr,pose:"cup"})],[.745,.75,S({at:Ht(-9,-13,2),q:Cr,pose:"pinch"})],[.79,.965,S({at:Ht(0,.9,-11),q:Cr,pose:"pinch"},d.matrixWorld)],[1,1,b]],r)}else if(n.rocket)v=this.walk([[0,.06,b],[.3,.4,p],[.44,.66,S({at:Ht(0,-.4,-36),q:Ji,pose:"cup"},d.matrixWorld)],[.76,.86,S({at:Ht(-3,1,2),q:Cr,pose:"pinch"})],[1,1,b]],r);else if(n.revolver){let A=(r-.14)/.112,U=Math.floor(A),B=A-U,L=A>=0&&A<6?Math.sin(Math.min(1,B*1.15)*Math.PI):0,G=this.prop("round",()=>this.v.brass44()),I={at:Ht(-1.4-6*(1-L),-.9-9*(1-L),8.4+3*(1-L)),q:Ei([.5,.35,-.8],[.8,.1,.5]),pose:"pinch"};v=this.walk([[0,.02,p],[.13,.83,S(I)],[1,1,p]],r),A>0&&A<6&&B<.5&&(y(G).position.copy(I.at).add(Ht(.4,.3,-1)).applyMatrix4(u),G.quaternion.setFromRotationMatrix(u))}else if(n.flint){let A=this.prop("horn",()=>this.v.horn()),U=Ai((r-.05)/.03)*(1-Ai((r-.27)/.03)),B={at:Ht(-1.6,5.4+1.4*Math.sin(s.now/160),-23.5),q:Cr,pose:"cup"};v=this.walk([[0,.02,p],[.08,.27,S(B)],[.315,.86,S({at:Ht(0,0,-20.5),q:Xs,pose:"pinch"},d.matrixWorld)],[.91,.955,S({at:Ht(1.6,3.4,3.2),q:Cr,pose:"pinch"})],[1,1,p]],r),U>.01&&(y(A).position.copy(B.at).applyMatrix4(u),A.quaternion.setFromRotationMatrix(u),A.rotateX(-.9),A.scale.setScalar(U))}else{let A={at:c.m.at,q:c.m.q,pose:c.m.pose},U=n.slide.position.z,B=[[0,.03,b],[.12,.735,S(A,d.matrixWorld)]];c.k.left&&B.push([.79,.9,S({at:c.k.left.clone().add(Ht(0,0,U)),q:Cr,pose:"cup"})]),B.push([1,1,b]),v=this.walk(B,r)}this.put(this.L,v),this.now=v}toss(t,e){let n=this.prop("nade",()=>this.v.nadeModel()),s=[[0,-17,-28,-26,.5],[110,-13,-8.5,-27,1.35],[180,-10.5,-3.4,-31,1.2],[262,-4.2,1.4,-42,.45],[360,-2.6,-5,-46,0],[660,-12,-38,-36,.1]],r=0;for(;r<s.length-2&&t>s[r+1][0];)r++;let a=s[r],o=s[r+1],c=(t-a[0])/(o[0]-a[0]),l=r===0?Ai(c):r===2?c:r===4?c*c:c,h=d=>a[d]+(o[d]-a[d])*l,f=h(4),u=Ei([.2,Math.sin(f),-Math.cos(f)],[.3,-Math.cos(f),-Math.sin(f)]),p=this.spot({at:Ht(h(1),h(2),h(3)),q:u,pose:t<255?"ball":"open"},null,-1);return t<255&&(n.visible=!0,n.position.set(h(1),h(2),h(3)),n.quaternion.copy(u),n.rotateX(.5),n.scale.setScalar(1)),p}}});var Ci,_s,Gh,Ym=nn(()=>{Mn();um();Sr();km();Tr();Kd();tf();Xm();Ci=i=>i<=0?0:i>=1?1:i*i*(3-2*i),_s=(i,t,e)=>i+(t-i)*e,Gh=class{constructor(t,e){this.r=t;let n=this.s=new us,s=new ga(t);n.environment=s.fromScene(new Uh,.03).texture,s.dispose(),this.sun=new dr(16773856,2),this.sun.position.set(-14,40,18),n.add(this.sun),this.fire=new ur(16757850,0,140,1.4),n.add(this.fire),this.c=new vn(42,2,1,200),this.m=vm(e>=2?512:256),this.g={},this.aim=0,this.lit=1,this.tint=[1,1,1],this.sw=[0,0,0,0],this.shells=[],this.arms=new kh(this,n),this.at=-1e9;let r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d");a.translate(64,64);for(let o=0;o<9;o++){a.rotate(.7);let c=a.createLinearGradient(0,0,60,0);c.addColorStop(0,"rgba(255,240,190,.9)"),c.addColorStop(.5,"rgba(255,170,60,.45)"),c.addColorStop(1,"rgba(255,110,20,0)"),a.fillStyle=c,a.beginPath(),a.moveTo(0,-9),a.quadraticCurveTo(40,-5,62,0),a.quadraticCurveTo(40,5,0,9),a.fill()}this.flash=new oe(new ms(1,1),new zi({map:new Gi(r),transparent:!0,blending:gs,depthWrite:!1,toneMapped:!1,color:16777215})),this.flash.visible=!1,n.add(this.flash)}gun(t){if(this.g[t])return this.g[t];let e=rf[t](this.m),n=e.userData;if(n.stock&&(n.stock.visible=!1),e.rotation.order="YXZ",n.home=n.mag?n.mag.position.clone():null,t==="rifle"&&(n.gl=Pm(this.m),e.add(n.gl)),n.brass)for(let s=0;s<6;s++){let r=Kn(this.m,...n.brass);r.visible=!1,r.userData={k:t,t:9},this.s.add(r),this.shells.push(r)}return e.visible=!1,this.s.add(e),this.g[t]=e}shell(){return jd(this.m)}nadeModel(){return Jd(this.m)}brass44(){return Kn(this.m,.55,3.2)}fly(t){return(t==="hand"?Jd:t==="gl"?jd:Qd)(this.m)}world(t){let e=this.wg=this.wg||{};if(!e[t]){let r=rf[t](this.m),a=[],o=[],c=[],l=new O,h=new ne;r.updateMatrixWorld(!0);let f=d=>{if(d.userData.avg)return d.userData.avg;let g=d.map&&d.map.image&&d.map.image.data,x=d.color.clone();if(g){let m=0,M=0,T=0,b=0;for(let S=0;S<g.length;S+=388)m+=g[S],M+=g[S+1],T+=g[S+2],b++;x.multiply(new Zt().setRGB(m/b/255,M/b/255,T/b/255,ln))}return d.userData.avg=x},u=r.userData.stock;u&&(u.visible=!0),r.traverse(d=>{let g=d.geometry&&d.geometry.attributes,x=d.material;if(!g||!g.position||x.transparent)return;let m=f(x),M=d.geometry.index,T=M?M.count:g.position.count;h.getNormalMatrix(d.matrixWorld);for(let b=0;b<T;b++){let S=M?M.getX(b):b;l.fromBufferAttribute(g.position,S).applyMatrix4(d.matrixWorld),a.push(l.x,l.y,l.z),l.fromBufferAttribute(g.normal,S).applyMatrix3(h).normalize(),o.push(l.x,l.y,l.z),c.push(m.r,m.g,m.b)}});let p=new Me;p.setAttribute("position",new ae(a,3)),p.setAttribute("normal",new ae(o,3)),p.setAttribute("color",new ae(c,3)),e[t]=p}let n=new oe(e[t],new cn({vertexColors:!0,roughness:.48,metalness:.45}));n.frustumCulled=!1;let s=new Yt;return s.add(n),s.userData.mat=n.material,s}size(t,e){this.c.aspect=t/e,this.c.updateProjectionMatrix(),this.asp=t/e}frame(t,e){let n=t.gun,s=this.gun(n),r=s.userData,a=Bm[n],[o,c,l,h]=zm[n];for(let z in this.g)this.g[z].visible=z===n;this.aim=_s(this.aim,t.aim&&t.reload<0&&t.drop<.05?1:0,1-Math.exp(-e*16));let f=Ci(this.aim);t.shotAt!==this.shot&&(this.shot=t.shotAt,this.at=t.now,this.kr=Math.random()-.5,r.brass&&this.eject(n,s),this.flash.rotation.z=Math.random()*6,this.fs=.8+Math.random()*.5);let u=t.now-this.at,p=u<30?u/30:Math.exp(-(u-30)/c),d=t.reload,g=(d<0?0:Ci(d/.14)*(1-Ci((d-.86)/.14)))+(n==="rifle"&&d<0?Ci(((t.now-t.glAt)/1e3-.12)/.3)*(1-Ci(((t.now-t.glAt)/1e3-1.1)/.3))*.8:0);this.wk=(this.wk||0)+t.move*e*1.75;let x=this.sw,m=1-Math.exp(-e*9),M=1-f*.85,T=Math.min(1,t.move/5)*M;x[0]+=(Math.max(-3,Math.min(3,t.yawV*.5))-x[0])*m,x[1]+=(Math.max(-2,Math.min(2,t.pitV*.4))-x[1])*m,x[2]+=(Math.max(-3,Math.min(3,-t.vy*.5))-x[2])*m,x[3]+=((t.run?1:0)-x[3])*m;let b=x[3]*(d<0?1:0)*(1-f),S=t.now/1e3,y=Math.sin(this.wk)*.75*T+Math.sin(S*1.1)*.12*M-x[0]*.5*M,v=-Math.abs(Math.cos(this.wk))*.6*T+Math.sin(S*2.2)*.1*M+x[1]*.4*M+x[2]*.4*M,_=a.hip,R=[a.aim[0],a.aim[1]-r.sight||0,a.aim[2]],A=Math.min(1,this.asp/1.75);s.position.set(_s(_[0]*A,R[0],f)+y-g*2.4+p*this.kr*.4-b*2,_s(_[1],R[1],f)+v+g*(sf[n]===void 0?5:sf[n])-t.drop*24+p*.35*o-b*2.2-(t.roll?10:0),_s(_[2],R[2],f)+p*2.6*o-g*2),s.rotation.set(_s(_[3],0,f)+p*_s(.15,.06,f)*o+g*.34-t.drop*.9-b*.24,_s(_[4],0,f)+p*this.kr*.03+g*.25+b*.5+x[0]*.012,_s(_[5],0,f)+p*this.kr*.06-g*.55+t.drop*.25+Math.sin(this.wk)*.02*T);let U=u<28?u/28:u<95?1-(u-28)/67:0,B=n==="pistol"&&(t.ammo===0||d>=0&&this.dry);if(d<0&&(this.dry=t.ammo===0),B&&u>28&&d<.88&&(U=1),d>=0&&!B&&(U=Math.max(U,d>.76&&d<.92?Math.sin((d-.76)/.16*Math.PI):0)),r.gl&&(r.gl.visible=t.gl),r.knife){let z=(t.now-(t.swing||-1e9))/400,k=z>=0&&z<1,X=k?Ci(z/.2)*(1-Ci((z-.2)/.16)):0,tt=k?Ci((z-.2)/.26)*(1-Ci((z-.6)/.4)):0;s.position.x+=X*3.5-tt*13,s.position.y+=X*5+tt*4.6,s.position.z+=X*1.5-tt*10,s.rotation.x+=X*.35-tt*.62,s.rotation.y+=tt*.5-X*.35,s.rotation.z+=tt*1.15-X*.3}else r.slide&&(r.slide.position.z=U*(r.travel||0));let L=r.mag;if(L&&r.rocket)L.visible=d<0?t.ammo>0:d>.4,L.position.copy(r.home),d>=0&&(L.position.z+=(1-Ci((d-.4)/.22))*-46);else if(L&&!r.knife){let z=0;if(L.visible=!0,L.rotation.set(0,0,0),d>.12&&d<.42){let k=(d-.12)/.3;z=k*k*(n==="pistol"?24:46),L.rotation.set(k*.5,0,k*.4),L.visible=k<.97}else d>=.42&&d<.72&&(z=(1-Ci((d-.42)/.28))*26);L.position.copy(r.home).addScaledVector(r.magDir,z)}s.updateMatrixWorld(!0),this.mz=this.mz||new O;let G=this.mz.set(0,0,r.muzzle-1);s.localToWorld(G);let I=this.flash,D=u<48&&l>0;I.visible=D,this.fire.intensity=D?h*(1-u/60):0,D&&(I.position.copy(G),I.scale.setScalar(l*this.fs*(.7+u/90)*_s(1,.6,f)),I.quaternion.copy(this.c.quaternion),I.rotateZ(this.kr*6),this.fire.position.set(G.x,G.y+2.5,G.z+3));for(let z of this.shells){let k=z.userData;if(k.t>.7){z.visible=!1;continue}k.t+=e,k.v.y-=380*e,z.position.addScaledVector(k.v,e),z.rotation.x+=k.w.x*e,z.rotation.y+=k.w.y*e}let N=1-.5*f;if(this.s.environmentIntensity=this.lit*1.15*N,this.sun.intensity=this.lit*1.7*N,this.sun.color.setRGB(...this.tint),s.visible=!t.scoped,this.arms.frame(n,s,r,{now:t.now,nadeAt:t.nadeAt,glAt:t.glAt,scoped:t.scoped,arms:{gl:t.gl},ammo:t.ammo},d,u,e),t.roll)for(let z of[this.arms.L,this.arms.R])z&&(z.visible=z.visible&&!t.roll)}eject(t,e){let n=this.shells.find(a=>a.userData.k===t&&a.userData.t>.7);if(!n)return;let s=n.userData,r=Math.random;s.t=0,n.visible=!0,n.position.copy(e.localToWorld(e.userData.port.clone())),n.quaternion.copy(e.quaternion),s.v=s.v||new O,s.w=s.w||new O,s.v.set(70+r()*35,62+r()*30,14+r()*22),s.w.set(r()*20,14+r()*22,0)}}});var Rr,u2,d2,Vo,f2,p2,Vh,$m=nn(()=>{Rr=()=>performance.now(),u2=i=>{let t="";for(let e of i)t+=String.fromCharCode(e);return btoa(t)},d2=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Vo=class{constructor(t,e,n,s,r,a){Object.assign(this,{app:t,addr:e,g:n,caller:s,on:r,bin:a}),this.at=Rr(),this.slow=0,this.ok=!1,this.try=0,this.q=[],this.ice=[],s&&this.dial()}tell(t,e){return this.app.send(this.addr,{t:"ar",k:t,g:this.g,...e})}real(t){let e=this.app.ip&&this.app.ip();return e?t.replace(/[0-9a-f-]{20,}\.local/g,e):t}peer(){this.shut();let t=this.pc=new RTCPeerConnection({iceServers:this.app.inet===!1?[]:[{urls:["stun:stun.cloudflare.com:3478","stun:stun.l.google.com:19302"]}]});return t.onicecandidate=e=>{e.candidate&&this.pc===t&&this.tell("c",{c:{candidate:this.real(e.candidate.candidate),sdpMid:e.candidate.sdpMid,sdpMLineIndex:e.candidate.sdpMLineIndex}})},t.onconnectionstatechange=()=>{this.pc===t&&["failed","closed"].includes(t.connectionState)&&(this.ok=!1,this.retry())},t}retry(){!this.caller||this.dead||this.try>6||(this.try++,clearTimeout(this.rt),this.rt=setTimeout(()=>this.dial(),1500*this.try))}async dial(){if(!this.dead)try{let t=this.peer();this.wire(t.createDataChannel("r",{ordered:!0}),"r"),this.wire(t.createDataChannel("u",{ordered:!1,maxRetransmits:0}),"u"),await t.setLocalDescription(await t.createOffer()),this.pc===t&&this.tell("o",{s:this.real(t.localDescription.sdp)}),setTimeout(()=>{this.pc===t&&!this.ok&&this.retry()},9e3)}catch(t){console.warn("\u043A\u0430\u043D\u0430\u043B: "+t),this.retry()}}async signal(t){try{if(t.k==="o"){let e=this.peer();e.ondatachannel=n=>this.wire(n.channel,n.channel.label),await e.setRemoteDescription({type:"offer",sdp:t.s}),await e.setLocalDescription(await e.createAnswer()),this.pc===e&&this.tell("a",{s:this.real(e.localDescription.sdp)}),await this.drain()}else t.k==="a"&&this.pc?(await this.pc.setRemoteDescription({type:"answer",sdp:t.s}),await this.drain()):t.k==="c"?this.pc&&this.pc.remoteDescription?await this.pc.addIceCandidate(t.c):this.ice.push(t.c):t.k==="m"&&(this.at=Rr(),this.got(String(t.d)))}catch(e){console.warn("\u043A\u0430\u043D\u0430\u043B: "+e)}}async drain(){for(let t of this.ice.splice(0))await this.pc.addIceCandidate(t).catch(()=>{})}wire(t,e){t.binaryType="arraybuffer",this[e]=t,t.onopen=()=>{if(this.r&&this.u&&this.r.readyState==="open"&&this.u.readyState==="open"){this.ok=this.was=!0,this.try=0;for(let n of this.q.splice(0))this.send(n)}},t.onclose=()=>{this[e]===t&&(this.ok=!1)},t.onmessage=n=>{this.at=Rr(),typeof n.data=="string"?this.got(n.data):this.bin(new Uint8Array(n.data))}}got(t){let e;try{e=JSON.parse(t)}catch{return}if(e){if(e.c==="v"&&typeof e.d=="string"){this.bin(d2(e.d.slice(0,4e3)));return}if(e.c==="pg"){this.send({c:"po",t:e.t},!0);return}if(e.c==="po"){this.ms=Rr()-e.t;return}this.on(e)}}send(t,e){let n=typeof t=="string"?t:JSON.stringify(t);if(this.ok)try{let r=e?this.u:this.r;if(e&&r.bufferedAmount>6e4)return;r.send(n);return}catch{this.ok=!1}let s=this.app.near&&this.app.near(this.addr);if(e){if(!s||Rr()-this.slow<140)return;this.slow=Rr()}else if(!s){this.q.length<90&&this.q.push(n);return}this.tell("m",{d:n})}voice(t){if(this.ok)try{this.u.bufferedAmount<4e4&&this.u.send(t);return}catch{}this.app.near&&this.app.near(this.addr)&&this.tell("m",{d:JSON.stringify({c:"v",d:u2(t)})})}ping(){this.send({c:"pg",t:Rr()},!0)}shut(){let t=this.pc;if(this.pc=null,this.ok=!1,this.r=this.u=null,t)try{t.close()}catch{}}close(){this.dead=!0,clearTimeout(this.rt),this.shut()}},f2=i=>{i=Math.max(-1,Math.min(1,i));let t=i<0?0:128,e=Math.min(127,Math.round(Math.log(1+255*Math.abs(i))/Math.log(256)*127));return t|e},p2=Float32Array.from({length:256},(i,t)=>(t&128?1:-1)*(256**((t&127)/127)-1)/255),Vh=class{constructor(t,e,n){this.ctx=t,this.send=n,this.on=!1;let s=this.f=t.createBiquadFilter();s.type="bandpass",s.frequency.value=1500,s.Q.value=.6;let r=t.createGain();r.gain.value=1.7,s.connect(r),r.connect(e),this.next={},this.seq=0}async open(){if(this.src||this.wait)return!!this.src;this.wait=!0;try{let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}}),e=this.ctx,n=e.createMediaStreamSource(t),s=e.createBiquadFilter(),r=e.createScriptProcessor(2048,1,1),a=e.createGain();a.gain.value=0,s.type="lowpass",s.frequency.value=3400,n.connect(s),s.connect(r),r.connect(a),a.connect(e.destination);let o=e.sampleRate/8e3,c=0,l=[];r.onaudioprocess=h=>{if(!this.on){l=[];return}let f=h.inputBuffer.getChannelData(0);for(;c<f.length;)l.push(f2(f[c|0]*1.4)),c+=o;for(c-=f.length;l.length>=320;){let u=new Uint8Array(322);u[1]=this.seq=this.seq+1&255,u.set(l.splice(0,320),2),this.send(u)}},this.src=n,this.stream=t,this.node=r}catch(t){this.err=t.name||String(t)}return this.wait=!1,!!this.src}play(t){if(t.length<10||t.length>1e3)return;let e=this.ctx,n=t[0],s=t.length-2,r=e.createBuffer(1,s,8e3),a=r.getChannelData(0);for(let l=0;l<s;l++)a[l]=p2[t[l+2]];let o=e.createBufferSource();o.buffer=r,o.connect(this.f);let c=Math.max(e.currentTime+(this.next[n]>e.currentTime?0:.09),this.next[n]||0);c>e.currentTime+.6||(o.start(c),this.next[n]=c+s/8e3,this.heard={id:n,t:performance.now()})}close(){this.stream&&this.stream.getTracks().forEach(t=>t.stop())}}});var m2,Hh,Zm=nn(()=>{m2=["pistol","rifle","sniper","launch","boom","bigboom","gl","pin","throw","bounce","swing","stab","magout","magin","rack","dry","debris","zombie1","zombie2","zombie3","beast1","beast2","beast3","bite","chomp","man1","man2","roar","torch","win","pick","dig","splat"],Hh=class{constructor(){this.b={},this.vol=.7,this.live=0}start(){if(this.a){this.a.state==="suspended"&&!this.hush&&this.a.resume();return}let t=this.a=new(window.AudioContext||window.webkitAudioContext),e=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=6,this.out=t.createGain(),this.out.gain.value=this.vol,e.connect(this.out),this.out.connect(t.destination),this.bus=e,m2.forEach(async o=>{try{this.b[o]=await t.decodeAudioData(await(await fetch("s-"+o+".ogg")).arrayBuffer())}catch(c){console.warn("\u0437\u0432\u0443\u043A "+o+": "+c)}});let n=t.sampleRate*.16|0,s=this.st=t.createBuffer(1,n,t.sampleRate),r=s.getChannelData(0),a=0;for(let o=0;o<n;o++){let c=o/n;a+=(Math.random()*2-1-a)*.22,r[o]=a*(Math.exp(-c*16)+.45*Math.exp(-((c-.32)**2)*90))*1.6}this.b.step=s}volume(t){this.vol=t,this.out&&(this.out.gain.value=t)}play(t,e=1,n=null,s=1,r){let a=this.a,o=this.b[t];if(!a||!o||a.state!=="running"||this.live>26)return;let c=e,l=0,h=2e4;if(n&&r){let d=n[0]-r.p[0],g=n[1]-r.p[1],x=Math.hypot(d,g,(n[2]||1)-r.p[2]);if(c*=1/(1+x*x*.02+x*.06),c<.012)return;l=x>.3?(d*r.r[0]+g*r.r[1])/Math.max(x,1):0,r.wall(n)?(h=900,c*=.62):h=14e3/(1+x*.05)}let f=a.createBufferSource(),u=a.createGain();f.buffer=o,f.playbackRate.value=s,u.gain.value=c;let p=f;if(h<9e3){let d=a.createBiquadFilter();d.type="lowpass",d.frequency.value=h,p.connect(d),p=d}if(p.connect(u),l&&a.createStereoPanner){let d=a.createStereoPanner();d.pan.value=Math.max(-.9,Math.min(.9,l)),u.connect(d),d.connect(this.bus)}else u.connect(this.bus);this.live++,f.onended=()=>{this.live--},f.start()}}});var k2=Ug(()=>{Mn();No();j0();tm();lm();hm();Ym();$m();Zm();var he=i=>document.getElementById(i),Hn=(i,t,e)=>Math.max(t,Math.min(e,i)),gn=Math.hypot,g2=(i,t,e)=>i+(t-i)*e,ge=()=>performance.now(),ji=i=>Math.round(i*100)/100,Qs=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ri=window.STORM,Be=window.APP||Ri&&{me:()=>JSON.parse(Ri.me()),people:async()=>JSON.parse(Ri.people()),send:(i,t)=>Ri.send(i,JSON.stringify(t)),near:i=>Ri.near(i),ip:()=>Ri.ip(),get inet(){return Ri.inet()},heat:()=>Ri.heat(),vibrate:i=>Ri.vibrate(i),ready:()=>Ri.ready(),exit:()=>Ri.exit()}||{me:()=>({a:"me",n:"\u0418\u0433\u0440\u043E\u043A"}),people:async()=>[],send:()=>!1,exit(){}},Pi=new URLSearchParams(location.search),ui=Pi.has("phone")||!Pi.has("pc")&&matchMedia("(pointer: coarse)").matches,wa=(i,t)=>{try{let e=JSON.parse(localStorage.getItem("st."+i));return e==null?t:e}catch{return t}},el=(i,t)=>{try{localStorage.setItem("st."+i,JSON.stringify(t))}catch{}},ci={sens:wa("sens",1),vol:wa("vol",.7),gfx:wa("gfx","auto")},lg=["\u0427\u0451\u0440\u043D\u044B\u0435","\u0417\u0435\u043B\u0451\u043D\u044B\u0435"],Pr=["pistol","rifle","sniper","rocket"],Xt=new Hh;Xt.vol=ci.vol;var Ye=null,nl=he("gl"),Qe=null,In=null,ys=null,Fn=null,Qn=0,Ii=1,Xo=1,Yo=1,x2=()=>{let i=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||4;if(!ui){try{let e=document.createElement("canvas").getContext("webgl2"),n=e.getExtension("WEBGL_debug_renderer_info"),s=n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):"";if(/SwiftShader|Basic Render|llvmpipe/i.test(s))return 0;if(/Intel/i.test(s))return 2}catch{return 1}return 3}return i<=4||t<=2?0:t<=4||i<=6?1:2},v2=()=>ci.gfx==="auto"?Hn(wa("auto",x2()),0,3):+ci.gfx,_2=()=>Math.min(window.devicePixelRatio||1,[.85,1,1.5,2][Qn]);function xf(){if(!Qe)return;Xo=innerWidth,Yo=innerHeight;let i=Math.round(_2()*Ii*100)/100;Qe.setPixelRatio(i),Qe.setSize(Xo,Yo,!1),Fn.aspect=Xo/Yo,In.size(Xo,Yo)}addEventListener("resize",xf);async function y2(i){let t=Pi.has("ql")?+Pi.get("ql"):v2();if(!(Qe&&t===Qn)){Qe&&(Qe.dispose(),location.reload()),Qn=t,Qe=new Mh({canvas:nl,antialias:Qn>=1,powerPreference:"high-performance",preserveDrawingBuffer:Pi.has("shots")}),Qe.autoClear=!1,Qe.info.autoReset=!1,Pi.has("blank")&&(Qe.render=Qe.compile=()=>{}),Qe.toneMapping=Mo,Fn=new vn(74,2,.05,80),Fn.up.set(0,0,1),Fn.rotation.order="ZXY",await i(.1),In=new Gh(Qe,Qn);for(let e of[...Pr,"knife"])In.gun(e),await i(.1+.05*Pr.indexOf(e)+.05);await om(Qn,e=>i(.35+e*.55)),xf()}}var M2=()=>new Promise(i=>setTimeout(i,0)),Ho=async(i,t)=>{let e=he("load");e.classList.remove("hid"),t&&(e.querySelector("span").textContent=t),e.querySelector("i").style.width=Math.round(i*100)+"%",await M2()},ue=null,Ve=null,$o=null,je=null,We=!1,hi=null,be=1,Ne=!0,Ee=null,$e=new Map,Rt=null,cg=2,Fe="home",Oe=new Map,bs=new Map,Jm=0,jn=null,Zs=wa("lvl",1),Nr=0,al=()=>Nr>ge()?"map":"play",C={x:0,y:0,z:0,vx:0,vy:0,vz:0,h:bn,r:.32,yaw:0,pitch:0,hp:100,dead:0,gun:"rifle",prev:"pistol",ammo:{},reload:0,reT:1,shotAt:-1e9,swing:-1e9,nadeAt:-1e9,glAt:-1e9,swAt:-1e9,nades:3,gl:4,torch:!1,aim:!1,crouch:!1,run:!1,roll:0,rollAt:-9,rd:[0,0],eye:bn-.13,kick:0,step:0,tilt:0,shake:0,odd:0},Lt={f:0,s:0,run:!1,crouch:!1,fire:!1,aim:!1,dx:0,dy:0,talk:!1},Js=()=>(Oe.get(be)||{}).team||0,ns=()=>We&&!C.dead&&al()==="play"&&!jn&&Fe==="",b2=()=>({mode:"team",size:"m",time:8,goal:30,bots:2,skill:1,seed:1+Math.floor(Math.random()*9999),level:Zs,pl:[{id:1,n:Be.me().n,t:0}]}),Ms=()=>{for(let[i,t]of $e)t.send({c:"lb",l:Rt,you:i});Fe==="lobby"&&Wn()};function S2(i){Lr(),Ne=!0,be=1,hi=Math.random().toString(36).slice(2,12),Rt=b2(),Rt.mode=i,cg=2,ts={},li("lobby")}var ts={};async function hg(i,t){ts[i]=ge();let e=await Be.send(i,{t:"ar",k:"i",g:hi,n:Be.me().n,r:Fo});Vn(e===!1?t+": \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438":"\u041F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E: "+t),Wn()}var Vn=i=>{ug=i;let t=he("say");t&&(t.textContent=i)},ug="";window.arenaMsg=(i,t,e)=>{if(!t||t.t!=="ar")return;if(t.k==="i"){if(We&&al()==="play"&&!jn){Be.send(i,{t:"ar",k:"n",g:t.g,e:"busy"});return}if(es={a:i,g:t.g,n:String(e||t.n||"").slice(0,24),r:t.r},es.r!==Fo){es=null,Vn("\u0420\u0430\u0437\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0438\u0433\u0440\u044B: \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 Talk Wi\u2011Fi \u043D\u0430 \u043E\u0431\u043E\u0438\u0445 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430\u0445");return}Pi.get("join")===i&&!Km?(Km=!0,dg()):Wn();return}if(t.k==="y"&&Ne&&t.g===hi&&Rt){if(t.r!==Fo){Be.send(i,{t:"ar",k:"n",g:t.g,e:"old"}),Vn("\u0423 \u0438\u0433\u0440\u043E\u043A\u0430 \u0434\u0440\u0443\u0433\u0430\u044F \u0432\u0435\u0440\u0441\u0438\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u044B");return}if(![...$e.values()].some(c=>c.addr===i)&&Rt.pl.length>=8){Be.send(i,{t:"ar",k:"n",g:t.g,e:"full"});return}for(let[c,l]of $e)l.addr===i&&cf(c,!0);let s=cg++,r=[0,1].map(c=>Rt.pl.filter(l=>l.t===c).length),a=r[0]<=r[1]?0:1,o=new Vo(Be,i,hi,!1,c=>T2(s,c),c=>pg(s,c));$e.set(s,o),Rt.pl.push({id:s,n:String(e||t.n||"\u0418\u0433\u0440\u043E\u043A").slice(0,20),t:a}),Be.send(i,{t:"ar",k:"w",g:hi}),delete ts[i],Vn("\u2705 "+(e||t.n)+" \u0432 \u0438\u0433\u0440\u0435"),Ms(),We&&ue&&(ue.join(s,Rt.pl[Rt.pl.length-1].n,Rt.mode==="mon"?0:a),w2(),o.send(hf(s)));return}if(t.k==="n"){Ne&&ts[i]?(delete ts[i],Vn((e||"\u0418\u0433\u0440\u043E\u043A")+": "+({busy:"\u0441\u0435\u0439\u0447\u0430\u0441 \u0438\u0433\u0440\u0430\u0435\u0442",old:"\u043D\u0443\u0436\u043D\u043E \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0443",full:"\u043C\u0435\u0441\u0442 \u043D\u0435\u0442"}[t.e]||"\u043E\u0442\u043A\u0430\u0437")),Wn()):!Ne&&Ee&&Ee.addr===i&&t.g===Ee.g&&(Lr(),li("home"),Vn(t.e==="full"?"\u0412 \u0438\u0433\u0440\u0435 \u0443\u0436\u0435 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432":"\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0432\u043E\u0439\u0442\u0438 \u0432 \u0438\u0433\u0440\u0443"));return}if(t.k==="x"){if(Ne)for(let[s,r]of $e)r.addr===i&&r.g===t.g&&cf(s);else Ee&&Ee.addr===i&&Ee.g===t.g&&Kh("\u0418\u0433\u0440\u0443 \u0437\u0430\u043A\u0440\u044B\u043B\u0438");return}if(t.k==="w"){!Ne&&Ee&&Ee.addr===i&&Vn("\u0421\u043E\u0435\u0434\u0438\u043D\u044F\u044E\u0441\u044C\u2026");return}let n=Ne?[...$e.values()].find(s=>s.addr===i&&s.g===t.g):Ee&&Ee.addr===i&&Ee.g===t.g?Ee:null;n&&n.signal(t)};var es=null,Km=!1;function dg(){let i=es;if(es=null,!i)return;Lr(),Ne=!1,Rt=null;let t=Ee=new Vo(Be,i.a,i.g,!1,A2,e=>Ye&&Ye.play(e));t.caller=!0,Be.send(i.a,{t:"ar",k:"y",g:i.g,n:Be.me().n,r:Fo}),setTimeout(()=>{Ee===t&&!t.dead&&t.dial()},350),li("wait"),Vn("\u0412\u0445\u043E\u0436\u0443 \u0432 \u0438\u0433\u0440\u0443: "+i.n+"\u2026")}function cf(i,t){let e=$e.get(i),n=Rt&&Rt.pl.find(s=>s.id===i);e&&(e.close(),$e.delete(i)),Rt&&(Rt.pl=Rt.pl.filter(s=>s.id!==i)),ue&&(ue.leave(i),t||mg()),n&&!t&&(Vn(n.n+" \u0432\u044B\u0448\u0435\u043B"),Tg("\u{1F6AA} "+n.n+" \u0432\u044B\u0448\u0435\u043B")),Ms()}function Lr(){for(let i of $e.values())Be.send(i.addr,{t:"ar",k:"x",g:i.g}),i.close();$e.clear(),Ee&&(Be.send(Ee.addr,{t:"ar",k:"x",g:Ee.g}),Ee.close(),Ee=null),Jo(),Rt=null}function Kh(i){Ee&&Ee.close(),Ee=null,Jo(),Rt=null,Ne=!0,li("home"),Vn(i)}var fg=(i,t)=>{let e=JSON.stringify(i);for(let n of $e.values())n.send(e,t)};function T2(i,t){let e=Rt&&Rt.pl.find(n=>n.id===i);if(e)if(t.c==="tm"&&!We&&Rt.pl.filter(n=>n.t===(t.t?1:0)).length<4)e.t=t.t?1:0,Ms();else if(ue){if(t.c==="st"&&Array.isArray(t.s))ue.state(i,t.s);else if(t.c==="s"&&mn[t.g]&&Array.isArray(t.d)){let n={c:"s",i,g:t.g,d:t.d,l:+t.l||20,e:t.e?1:0};ol(n,i)}else if(t.c==="h"&&Array.isArray(t.l))t.l.slice(0,12).forEach(n=>ue.hit(i,n));else if(t.c==="g"&&Array.isArray(t.p)&&Array.isArray(t.v))ue.nade(i,{k:t.k,p:t.p.map(Number),v:t.v.map(Number)});else if(t.c==="rd"){let n=$e.get(i);n.ready=!0}}else return}var ol=(i,t)=>{let e=JSON.stringify(i);for(let[n,s]of $e)n!==t&&s.send(e);t!==be&&yg(i)};function pg(i,t){let e=ue?(ue.P.get(i)||{}).team:(Rt.pl.find(n=>n.id===i)||{}).t;if(!(t.length>1e3)){t[0]=i,Ye&&i!==be&&e===(ue?Js():Rt.pl[0].t)&&Ye.play(t);for(let[n,s]of $e)n!==i&&(ue?(ue.P.get(n)||{}).team:(Rt.pl.find(r=>r.id===n)||{}).t)===e&&s.voice(t)}}var Qm=i=>Rt.pl.filter(t=>t.t===i).length,hf=i=>({c:"go",seed:Rt.seed,size:Rt.size,mode:Rt.mode,goal:Rt.goal,level:Rt.level,you:i,wait:Math.max(0,Nr-ge()),pl:[...ue.P.values()].map(t=>[t.id,t.name,t.team,ji(t.x),ji(t.y),ji(t.yaw)])});function mg(){if(!ue||!Rt.bots)return;let i=Rt.bots;for(let t of Rt.mode==="mon"?[0]:[0,1]){let e=[...ue.P.values()].filter(n=>n.team===t).length;for(let n=e;n<i;n++){let s=ue.bot(t);ol({c:"jn",p:[s.id,s.name,s.team]})}}}function w2(){if(!ue)return;for(let t of[0,1]){let e=[...ue.P.values()].filter(s=>s.team===t),n=e.filter(s=>s.bot);for(let s=0;s<e.length-Math.max(Rt.bots,1)&&s<n.length&&e.length>1;s++)ue.leave(n[s].id)}let i=[...ue.P.values()].map(t=>[t.id,t.name,t.team]);ol({c:"pl",p:i})}async function uf(){if(Rt){if(!document.createElement("canvas").getContext("webgl2")){Vn("\u042D\u0442\u0430 \u0438\u0433\u0440\u0430 \u0442\u0440\u0435\u0431\u0443\u0435\u0442 WebGL 2: \u043E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 Chrome \u0438 Android System WebView");return}Xt.start(),Rt.level=Math.max(1,Rt.level|0),el("lob",{size:Rt.size,bots:Rt.bots,skill:Rt.skill,time:Rt.time,goal:Rt.goal});for(let i of $e.values())i.ready=!1,i.send({c:"ld",seed:Rt.seed,size:Rt.size});await df(Rt.seed,Rt.size),ue=new Eh({maze:Ve,mode:Rt.mode,time:Rt.time*60,goal:Rt.goal,level:Rt.level,skill:[.2,.5,.85][Rt.skill],emit:i=>ol(i)}),We=!0,jn=null;for(let i of Rt.pl)ue.join(i.id,i.n,Rt.mode==="mon"?0:i.t);mg();for(let i=0;i<80&&[...$e.values()].some(t=>!t.ready);i++)await new Promise(t=>setTimeout(t,250));Nr=ge()+(Pi.has("fast")?300:9e3);for(let[i,t]of $e)t.send(hf(i));gg(hf(be))}}async function A2(i){i.c==="lb"?(Rt=i.l,be=i.you,We?Wn():li("lobby")):i.c==="ld"?(li("wait"),Vn("\u0413\u043E\u0442\u043E\u0432\u043B\u044E \u043A\u0430\u0440\u0442\u0443\u2026"),await df(i.seed,i.size),Ee&&Ee.send({c:"rd"})):i.c==="go"?((!Ve||Ve.seed!==i.seed||Ve.size!==i.size)&&await df(i.seed,i.size),be=i.you,We=!0,jn=null,Nr=ge()+i.wait,gg(i)):i.c==="z"?We&&hi&&vg(i):i.c==="by"?Kh("\u0425\u043E\u0437\u044F\u0438\u043D \u0437\u0430\u043A\u0440\u044B\u043B \u0438\u0433\u0440\u0443"):We&&yg(i)}async function df(i,t){We=eu=!1,Ye&&(Ye.on=!1),await Ho(.02,"\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u044E \u0438\u0433\u0440\u0443\u2026"),await y2(n=>Ho(n*.6)),await Ho(.6,"\u0421\u0442\u0440\u043E\u044E \u043B\u0430\u0431\u0438\u0440\u0438\u043D\u0442\u2026"),$o&&$o.dispose(),Oe.forEach(n=>n.b&&n.b.drop()),Oe.clear(),bs.clear(),ys=new us,ys.add(new po(16777215,9080728,1.5));let e=new dr(16774888,2.1);e.position.set(.4,.3,1),ys.add(e),Ve=new Th(i,t),$o=new Rh(Ve,ys,Qn),await $o.build(n=>Ho(.6+n*.35)),E2(),je=new Dh(ys,Ve,Qn),je.smoke([1,1,1]),Qe.compile(ys,Fn),Qe.compile(In.s,In.c),await Ho(1),he("load").classList.add("hid")}var Ys=null;function E2(){let i=Ve.W*3,t=Ve.D*3;Ys={n:i,m:t,a:new Float32Array(i*t*3)};for(let e=0;e<t;e++)for(let n=0;n<i;n++){let s=[n+.5,e+.5,1.2],r=.02,a=.022,o=.028;for(let c of Ve.lamps){let l=c.x-s[0],h=c.y-s[1],f=l*l+h*h+2.6;if(f>80)continue;let u=Math.sqrt(f);if(Ve.ray(s,[l/u,h/u,1.6/u],u).t<u-.4)continue;let p=c.p/(1.1+f*.55)*.85;r+=c.c[0]*p,a+=c.c[1]*p,o+=c.c[2]*p}Ys.a.set([r,a,o],(e*i+n)*3)}}var jm=(i,t)=>{let e=(Hn(t|0,0,Ys.m-1)*Ys.n+Hn(i|0,0,Ys.n-1))*3;return[Ys.a[e],Ys.a[e+1],Ys.a[e+2]]};function gg(i){hi=hi||"g",Oe.forEach(n=>n.b&&n.b.drop()),Oe.clear(),bs.forEach(n=>n.o&&n.o.removeFromParent()),bs.clear(),je.clear();for(let n of i.pl)ff(n);let t=Oe.get(be),e=i.pl.find(n=>n[0]===be);Ge={mode:i.mode,goal:i.goal,level:i.level},xg(e[3],e[4],e[5]),Ur=[0,0],tu=0,Aa=null,he("ui").innerHTML="",Fe="",he("hud").classList.remove("hid"),ui&&he("touch").classList.remove("hid"),N2(),Jh(!0),ui||wf(),Xt.play("rack",.6),Ye&&(Ye.on=!1)}var Ge={mode:"team"},Ur=[0,0],tu=0,Aa=null,ff=([i,t,e,n=0,s=0,r=0])=>{let a={id:i,n:t,team:e,k:"t"+e,x:n,y:s,z:0,tx:n,ty:s,tz:0,vx:0,vy:0,yaw:r,tyaw:r,pitch:0,tp:0,fl:0,gun:"rifle",hp:100,at:ge(),kills:0,deaths:0,hurt:0,dt0:0,seen:0,step:0};return Oe.set(i,a),a},C2=()=>{for(let i in mn)C.ammo[i]=[mn[i].mag,mn[i].res];C.nades=3,C.gl=4};function xg(i,t,e){Object.assign(C,{x:i,y:t,z:0,vx:0,vy:0,vz:0,yaw:e,pitch:0,hp:100,dead:0,reload:0,roll:0,gun:"rifle",prev:"pistol",swAt:ge(),aim:!1,h:bn,eye:bn-.13}),C2()}function Jo(){We=eu=!1,jn=null,ue=null,hi=null,Nr=0,Oe.forEach(i=>i.b&&i.b.drop()),Oe.clear(),bs.forEach(i=>i.o&&i.o.removeFromParent()),bs.clear(),he("hud").classList.add("hid"),he("touch").classList.add("hid"),he("mapv").classList.add("hid"),he("tab").classList.add("hid"),document.pointerLockElement&&document.exitPointerLock(),Ye&&(Ye.on=!1)}function vg(i){let t=ge();Ur=i.s,tu=i.l,Aa=i.k||null;let e=new Set;for(let[n,s,r,a,o,c,l,h,f,u,p]of i.p){e.add(n);let d=Oe.get(n);if(d){if(d.kills=u,d.deaths=p,n===be){f>0&&C.dead===0&&(C.hp=f),d.hp=f;continue}tg(d,s,r,a,o,t),d.tp=c,d.fl=l,d.gun=h,f>0&&d.hp<=0&&(d.x=s,d.y=r),f<=0&&d.hp>0&&(d.dt0=t),d.hp=f}}for(let[n,s,r,a,o,c,l,h,f]of i.m){e.add(n);let u=Oe.get(n);u||(u={id:n,k:s,m:!0,x:r,y:a,z:0,tx:r,ty:a,tz:0,vx:0,vy:0,yaw:o,tyaw:o,at:t,seen:0,voice:t+Math.random()*1500,hurt:0},Oe.set(n,u),l<1&&Xt.play("dig",.8,[r,a,.3],1,oi())),tg(u,r,a,0,o,t),c!==u.s&&c==="bite"&&Xt.play(s==="monster"?"chomp":"bite",1,[r,a,1],s==="brute"?.7:1,oi()),u.s=c,u.ut=t-l*1e3,u.dur=h,u.hp=f,u.v=gn(u.vx,u.vy)}for(let[n,s]of Oe)e.has(n)||(s.b&&s.b.drop(),Oe.delete(n))}var tg=(i,t,e,n,s,r)=>{let a=Math.max(.02,(r-i.at)/1e3);if(a<.6){let o=Math.min(1,a*12);i.vx+=((t-i.tx)/a-i.vx)*o,i.vy+=((e-i.ty)/a-i.vy)*o}else i.vx=i.vy=0;gn(t-i.x,e-i.y)>4&&(i.x=t,i.y=e,i.vx=i.vy=0),i.tx=t,i.ty=e,i.tz=n,i.tyaw=s,i.at=r};function _g(){let i=ge();if(Ur=ue.score,tu=ue.left,Aa=ue.mode==="mon"?[ue.dead,ue.total]:null,i-Jm>50){Jm=i;let t=ue.snap();vg(t),$e.size&&fg(t,!0)}}var Ko=i=>{let t=Oe.get(i);return t?t.n||{zombie:"\u0417\u043E\u043C\u0431\u0438",monster:"\u041C\u043E\u043D\u0441\u0442\u0440",brute:"\u0413\u0440\u043E\u043C\u0438\u043B\u0430"}[t.k]:"\u041C\u043E\u043D\u0441\u0442\u0440"},eg=i=>{let t=Oe.get(i);return!t||t.m?"#ffb86b":t.team?"#9dff6a":"#ff8d7e"};function yg(i){let t=Oe.get(i.i);if(i.c==="s"){if(!t||i.i===be)return;let e=[t.x,t.y,t.z+(t.fl&1?.95:1.42)],n=Math.cos(t.yaw),s=Math.sin(t.yaw),r=[e[0]+s*.55+n*.12,e[1]+n*.55-s*.12,e[2]],a=e.map((l,h)=>l+i.d[h]*i.l);if(i.g==="knife"){Xt.play("swing",.7,e,1,oi());return}if(Xt.play(i.g,1.15,e,.96+Math.random()*.08,oi()),t.b&&(t.b.kick=1),t.show||gn(a[0]-C.x,a[1]-C.y)<14)if(je.tracer(r,a),je.flash(r,[5,3,1.3],5,.06),t.show&&je.put([r[0],r[1],r[2]],[0,0,0],.06,.35,.5,[3,1.9,.8],1,0,0,.5),i.e)je.blood(a,i.d,5);else{let l=Ve.ray(e,i.d,60);l.n&&je.chip(e.map((h,f)=>h+i.d[f]*l.t),l.n,l.k)}let o=Hn((C.x-e[0])*i.d[0]+(C.y-e[1])*i.d[1],0,i.l);gn(e[0]+i.d[0]*o-C.x,e[1]+i.d[1]*o-C.y)<1.2&&o>2&&Xt.play("bounce",.35,null,2.2)}else if(i.c==="hu")i.i===be?(C.hp=i.h,pf=Math.min(1,.35+i.d/60),C.shake=Math.min(1,C.shake+i.d/60),Be.vibrate&&Be.vibrate(Math.min(300,60+i.d*4)),Xt.play(i.d>30?"man2":"man1",.7),i.x!==void 0&&Zo.push({x:i.x,y:i.y,t:ge()})):t&&(t.hurt=ge(),i.b===be&&Qo(!1),Math.random()<.6&&Xt.play("man"+(1+Math.round(Math.random())),.8,[t.x,t.y,1.4],1,oi()));else if(i.c==="kl"){if(Tg(`<span style="color:${eg(i.b)}">${i.b?Qs(Ko(i.b)):"\u0412\u0437\u0440\u044B\u0432"}</span> ${i.z===0?"\u{1F3AF}":{knife:"\u{1F52A}",hand:"\u{1F4A3}",gl:"\u{1F4A5}",rocket:"\u{1F680}",zombie:"\u{1F9DF}",monster:"\u{1F479}",brute:"\u{1F479}"}[i.g]||"\u{1F52B}"} <span style="color:${eg(i.i)}">${Qs(Ko(i.i))}</span>`),i.b===be&&i.i!==be){Qo(!0);let e=t&&Ge.mode==="team"&&t.team===Js();Tf(e?"\u270B \u042D\u0422\u041E \u0421\u0412\u041E\u0419: \u22121":"\u0423\u0411\u0418\u0422: "+Ko(i.i),1400)}i.i===be&&(C.dead=ge()+(Ge.mode==="mon"?9e3:5e3),C.hp=0,C.aim=Lt.fire=!1,C.reload=0,C.kb=i.b),t&&(t.dt0=ge(),t.show&&je.pool([t.x,t.y,0],1.1))}else if(i.c==="mk")i.b===be&&Qo(!0),t&&(t.s="die",Xt.play(t.k==="monster"?"beast3":"zombie3",1,[t.x,t.y,1],t.k==="brute"?.7:1,oi()),t.show&&je.pool([t.x,t.y,0],.9,t.k==="monster"));else if(i.c==="sp")i.i===be?xg(i.x,i.y,i.a):t&&(t.x=t.tx=i.x,t.y=t.ty=i.y,t.vx=t.vy=0,t.hp=100);else if(i.c==="bk")i.i===be&&(C.x=i.x,C.y=i.y,C.z=i.z);else if(i.c==="g")bs.set(i.n,{id:i.n,k:i.k,p:[...i.p],v:[...i.v],t:0,by:i.i}),i.i!==be&&Xt.play({hand:"throw",gl:"gl",rocket:"launch"}[i.k],1,i.p,1,oi());else if(i.c==="x"){let e=bs.get(i.n);e&&(e.o&&e.o.removeFromParent(),bs.delete(i.n)),je.boom(i.p,i.k==="rocket");let n=gn(i.p[0]-C.x,i.p[1]-C.y);Xt.play(i.k==="rocket"?"bigboom":"boom",1.7,i.p,1,oi()),n<9&&(Xt.play("debris",.7,i.p,1,oi()),C.shake=Math.min(1.6,C.shake+1.7/(1+n*.5)),Be.vibrate&&Be.vibrate(Math.round(260/(1+n*.3))))}else if(i.c==="jn")Oe.has(i.p[0])||ff(i.p);else if(i.c==="pl"){let e=new Set(i.p.map(n=>n[0]));for(let n of i.p)Oe.get(n[0])||ff(n);for(let[n,s]of Oe)!s.m&&!e.has(n)&&(s.b&&s.b.drop(),Oe.delete(n))}else i.c==="end"&&(jn={w:i.w,at:ge()},Ur=i.s,Ge.mode==="mon"&&i.w===0&&Ge.level>=Zs&&(Zs=Math.min(100,Ge.level+1),el("lvl",Zs)),Xt.play("win",i.w===(Ge.mode==="mon"?0:Js())?.9:.4,null,i.w===(Ge.mode==="mon"?0:Js())?1:.7),setTimeout(()=>{jn&&z2()},2600))}var oi=()=>({p:[C.x,C.y,C.z+1.6],r:[Math.cos(C.yaw),-Math.sin(C.yaw)],wall:i=>!Ve.sees([C.x,C.y,C.z+1.5],[i[0],i[1],Math.max(.3,i[2]||1)])}),Dr=i=>{if(Ne){if(!ue)return;i.c==="s"?ol(i,be):i.c==="h"?i.l.forEach(t=>ue.hit(be,t)):i.c==="g"&&ue.nade(be,i)}else Ee&&Ee.send(i)},Ea=()=>[C.x,C.y,C.z+C.eye],Ca=()=>ge()-C.swAt<330||ge()-C.nadeAt<620||ge()-C.swing<430||C.roll>0;function $s(i){!ns()||C.gun===i||ge()-C.swAt<250||(C.prev=C.gun,C.gun=i,C.swAt=ge(),C.reload=0,C.aim=!1,Lt.aim=!1,Xt.play("rack",.45,null,1.15))}function il(){let i=mn[C.gun],t=C.ammo[C.gun];if(!ns()||C.reload||Ca()||!i.reload||t[0]>=i.mag||!t[1])return;C.reload=ge()+i.reload,C.reT=i.reload,C.aim=!1,Xt.play("magout",.8);let e=C.gun,n=C.reload;setTimeout(()=>{C.reload===n&&C.gun===e&&Xt.play("magin",.9)},i.reload*.68),setTimeout(()=>{C.reload===n&&C.gun===e&&Xt.play("rack",.8)},i.reload*.82)}function vf(i,t,e){let n=Ve.ray(i,t,e),s={t:n.t,w:n};for(let r of Oe.values()){if(r.id===be||r.hp<=0||r.s==="die")continue;let a=r.m?yr[r.k]:null,o=Ah(i,t,r,a?a.h:r.fl&9?Gs:bn,a?a.r:.3,r.k==="monster");o&&o.t<s.t&&(s={...o,e:r})}return s}function Yh(){let i=C.gun,t=mn[i],e=ge(),n=C.ammo[i];if(!ns()||Ca()||C.reload||e-C.shotAt<t.delay-2)return!1;if(n[0]<=0)return(e-C.dry>300||!C.dry)&&(C.dry=e,Xt.play("dry",.8)),il(),!1;C.shotAt=e,n[0]--;let s=Ea(),r=gn(C.vx,C.vy);if(C.kick=Math.min(1.6,C.kick+t.kick*.5),C.pitch=Hn(C.pitch+t.kick*(C.aim?.006:.011),-1.45,1.45),C.yaw+=(Math.random()-.5)*t.kick*.008,Be.vibrate&&Be.vibrate(i==="rifle"?25:45),t.shell){let u=Ti(C.yaw,C.pitch),p=[s[0]+u[0]*.5+Math.cos(C.yaw)*.12,s[1]+u[1]*.5-Math.sin(C.yaw)*.12,s[2]-.1];return Dr({c:"g",k:"rocket",p:p.map(ji),v:u.map(d=>ji(d*17))}),Xt.play("launch",1),je.smoke(p,2),!0}Xt.play(i,.95,null,.97+Math.random()*.06);let a=t.spread*(C.aim?t.zoom?.04:.3:t.zoom?2:1)*(1+r*.16+(C.ground?0:1.2))*(Lt.crouch?.7:1),o=Math.sqrt(Math.random())*a,c=Math.random()*6.283,l=Ti(C.yaw+Math.cos(c)*o,C.pitch+Math.sin(c)*o),h=vf(s,l,60),f=R2();return je.flash(f,[6,3.6,1.5],6,.06),e-(C.trT||0)>90&&(C.trT=e,je.tracer(f,s.map((u,p)=>u+l[p]*h.t))),h.e?(je.blood(s.map((u,p)=>u+l[p]*h.t),l,8,h.e.k==="monster"),Dr({c:"h",l:[{g:i,z:h.z,...h.e.m?{m:h.e.id}:{p:h.e.id}}]}),h.e.m&&Qo(!1)):h.w.n&&je.chip(s.map((u,p)=>u+l[p]*h.t),h.w.n,h.w.k),Dr({c:"s",i:be,g:i,d:l.map(u=>Math.round(u*1e3)/1e3),l:ji(h.t),e:h.e?1:0}),n[0]||setTimeout(il,260),!0}var R2=()=>{let i=Ti(C.yaw,C.pitch),t=Ea(),e=C.aim?.02:.11;return[t[0]+i[0]*.7+Math.cos(C.yaw)*e,t[1]+i[1]*.7-Math.sin(C.yaw)*e,t[2]+i[2]*.7-.07]};function _f(){let i=ge();!ns()||i-C.swing<560||Ca()||(C.swing=i,C.reload=0,C.aim=!1,Xt.play("swing",.9),Dr({c:"s",i:be,g:"knife",d:[0,1,0],l:1}),setTimeout(()=>{if(C.dead||!We)return;let t=Ea(),e=null;for(let n of[0,-.22,.22,-.4,.4]){let s=vf(t,Ti(C.yaw+n,C.pitch-.08),mn.knife.melee);s.e&&(!e||s.t<e.t)&&(e=s)}e&&(Xt.play("stab",1),Qo(!1),je.blood([e.e.x,e.e.y,e.e.z+1.2],Ti(C.yaw,0),10,e.e.k==="monster"),Dr({c:"h",l:[{g:"knife",z:e.z===0?0:1,...e.e.m?{m:e.e.id}:{p:e.e.id}}]}))},150))}function yf(){let i=ge();!ns()||C.nades<=0||Ca()||i-C.nadeAt<900||(C.nades--,C.nadeAt=i,C.reload=0,C.aim=!1,Xt.play("pin",.8),setTimeout(()=>{if(C.dead||!We)return;Xt.play("throw",.8);let t=Ti(C.yaw,Hn(C.pitch+.16,-1.3,1.3)),e=Ea();Dr({c:"g",k:"hand",p:[e[0]+t[0]*.3,e[1]+t[1]*.3,e[2]].map(ji),v:[t[0]*11.5+C.vx*.5,t[1]*11.5+C.vy*.5,t[2]*11.5+1].map(ji)})},260))}function Mf(){let i=ge();if(!ns())return;if(C.gun!=="rifle"){$s("rifle");return}if(C.gl<=0||Ca()||C.reload||i-C.glAt<1500)return;C.gl--,C.glAt=i,C.kick=1.4;let t=Ti(C.yaw,C.pitch+.035),e=Ea();Xt.play("gl",1),Dr({c:"g",k:"gl",p:[e[0]+t[0]*.5,e[1]+t[1]*.5,e[2]-.12].map(ji),v:t.map(n=>ji(n*22))})}function bf(){!We||C.dead||(C.torch=!C.torch,Xt.play("torch",.9))}function Sf(){if(!ns()||!C.ground||C.roll>0)return;let i=gn(Lt.f,Lt.s);if(i>.35){if(ge()-C.rollAt<900)return;C.rollAt=ge(),C.roll=.55;let t=Lt.f/i,e=Lt.s/i,n=C.yaw;C.rd=[Math.sin(n)*t+Math.cos(n)*e,Math.cos(n)*t-Math.sin(n)*e,t,e],C.reload=0,C.aim=!1,Xt.play("swing",.6,null,.8)}else C.vz=5.3,C.ground=!1}async function sl(i){if(!(!We&&Fe!=="lobby")){if(Ye||(Xt.start(),Ye=new Vh(Xt.a,Xt.out,t=>{t[0]=be,Ne?pg(be,t):Ee&&Ee.voice(t)})),i&&!Ye.src){if(!await Ye.open()){Tf("\u{1F3A4} \u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u043C\u0438\u043A\u0440\u043E\u0444\u043E\u043D\u0443",2500);return}if(!Lt.talk)return}Ye.on!==i&&Xt.play("torch",.4,null,i?1.5:1.2),Ye.on=i}}function I2(i){let t=ge();if(!We)return;if(C.reload&&t>=C.reload){let x=C.ammo[C.gun],m=mn[C.gun],M=Math.min(m.mag-x[0],x[1]);x[0]+=M,x[1]-=M,C.reload=0}let e=ns();e||(Lt.dx=Lt.dy=0);let n=C.aim&&mn[C.gun].zoom?.28:C.aim?.65:1;if(C.dyaw=Lt.dx*n,C.dpit=Lt.dy*n,C.yaw+=C.dyaw,C.pitch=Hn(C.pitch-C.dpit,-1.45,1.45),Lt.dx=Lt.dy=0,Lt.fire&&e){let x=mn[C.gun];if(x.auto){let m=0;if(t-C.shotAt>200)Yh();else for(;t-C.shotAt>=x.delay&&m++<3;){let M=C.shotAt;if(!Yh())break;C.shotAt=Math.max(M+x.delay,t-x.delay)}}else Lt.held||Yh();Lt.held=!0}else Lt.held=!1;C.aim=Lt.aim&&e&&!C.reload&&!Ca()&&!C.run;let s=Lt.crouch||C.roll>0;if(s)C.h=Gs;else if(C.h<bn){let x={...C,h:bn};Ve.near(C.x,C.y).some(m=>m.z0<C.z+bn&&m.z1>C.z+Gs+.05&&C.x+.25>m.x0&&C.x-.25<m.x1&&C.y+.25>m.y0&&C.y-.25<m.y1)||(C.h=bn)}let r=e?Lt.f:0,a=e?Lt.s:0,o=gn(r,a);o>1&&(r/=o,a/=o),C.run=Lt.run&&r>.5&&!s&&!C.aim&&!Lt.fire;let c=C.h<bn?1.8:C.run?5.6:C.aim?2.1:3.7,l=C.yaw,h=(Math.sin(l)*r+Math.cos(l)*a)*c,f=(Math.cos(l)*r-Math.sin(l)*a)*c;if(C.roll>0){C.roll-=i;let x=8.2*(.55+.45*Hn(C.roll/.55,0,1));C.vx=C.rd[0]*x,C.vy=C.rd[1]*x}else{let x=1-Math.exp(-i*(C.ground?13:3));C.vx+=(h-C.vx)*x,C.vy+=(f-C.vy)*x}if(!C.dead){Ve.move(C,i);for(let x of Oe.values())if(x.id!==be&&x.hp>0&&Math.abs(x.z-C.z)<1){let m=C.x-x.x,M=C.y-x.y,T=gn(m,M),b=.55;T<b&&T>.01&&(C.x+=m/T*(b-T)*.5,C.y+=M/T*(b-T)*.5)}}C.fell&&(C.land=Math.min(1,C.fell*.09),Xt.play("step",.8,null,.8),C.fell=0);let u=gn(C.vx,C.vy);C.ground&&u>.8&&C.roll<=0&&(C.step+=u*i,C.step>(C.run?1.65:1.15)&&(C.step=0,Xt.play("step",C.run?.55:Lt.crouch?.08:.3,null,.9+Math.random()*.25))),C.eye+=(Hd(C.h)-(C.roll>0?.35:0)-C.eye)*(1-Math.exp(-i*13)),C.land=(C.land||0)*Math.exp(-i*9),C.kick*=Math.exp(-i*11),C.shake*=Math.exp(-i*5);let p=Oe.get(be),d=(C.h<bn&&C.roll<=0?1:0)|(C.ground?0:2)|(C.run&&u>4?4:0)|(C.roll>0?8:0)|(C.torch?16:0)|(C.aim?32:0)|(C.reload?64:0),g=[C.x,C.y,C.z,$d(C.yaw),C.pitch].map(x=>Math.round(x*1e3)/1e3).concat(d,C.gun);p&&(p.x=C.x,p.y=C.y,p.z=C.z,p.fl=d),C.dead||(Ne&&ue?ue.state(be,g):Ee&&t-(C.sent||0)>45&&(C.sent=t,Ee.send({c:"st",s:g},!0)))}var Wh=ge(),Sa=16.7,ng=0,of=0,lf=0,Qh=0,pf=0,Zo=[],ig=0,Ks={cpu:0,calls:0,tris:0};function P2(i,t){if(t<250&&(Sa+=(t-Sa)*.08),i-ng<600||Pi.has("ql"))return;ng=i;let e=16.7*(jh>=3?2:1),n=jh>=2?.8:1,s=Ii;Sa>e*1.2?(of=0,Ii>.61?s=Math.max(.6,Ii-(Sa>e*1.6?.2:.1)):++lf>8&&ci.gfx==="auto"&&Qn>0&&(lf=0,el("auto",Qn-1)),Sa=e):(lf=0,Ii>n?s=n:Sa<e*1.07&&Ii<n&&++of>6&&(of=0,s=Math.min(n,Ii+.1))),s!==Ii&&(Ii=s,xf())}var jh=0;setInterval(()=>{try{Be.heat&&(jh=+Be.heat()||0)}catch{}},5e3);var sg=ge();function Mg(){let i=ge(),t=Math.min(.5,(i-sg)/1e3);if(sg=i,!(!Ne||!ue||!We))for(!ue.on&&al()==="play"&&!ue.over&&ue.start();t>0;){let e=Math.min(.03333333333333333,t);ue.step(e),t-=e}}setInterval(()=>{document.hidden&&Ne&&ue&&(Mg(),_g())},50);var L2=0;function $h(){requestAnimationFrame($h);let i=ge();if(jh>=3&&++L2%2||i-Wh<5)return;let t=(i-Wh)/1e3,e=i-Wh;if(Wh=i,!We||!eu||document.hidden)return;P2(i,e),Qh+=(1e3/e-Qh)*.05;let n=Math.min(t,.4);t=Math.min(t,.1);try{Mg();for(let s=n;s>.001;s-=.05)I2(Math.min(s,.05));Ne&&ue&&_g(),D2(t,i),F2(i)}catch(s){($h.bad=($h.bad||0)+1)<6&&console.warn("\u043A\u0430\u0434\u0440: "+(s&&s.stack||s))}Ks.cpu+=(ge()-i-Ks.cpu)*.05}var Ir=new O;function D2(i,t){Qe.info.reset();let e=Ea(),n=C.shake,s=mn[C.gun],r=Hn((t-C.swAt)/330,0,1),a=C.dead>0,o=e[0],c=e[1],l=e[2]-C.land*.25;a&&(l=C.z+Math.max(.35,C.eye-(t-C.dead+(Ge.mode==="mon"?9e3:5e3))/450)),Fn.position.set(o,c,l),C.tilt+=((C.roll>0?-C.rd[3]*.32:-Lt.s*.012*(ns()?1:0))-C.tilt)*(1-Math.exp(-i*11)),Fn.rotation.set(Math.PI/2+C.pitch+(C.roll>0?-C.rd[2]*.3*Math.sin(C.roll/.55*Math.PI):0)+Math.sin(t/19)*n*.02,0,-C.yaw+Math.sin(t/23)*n*.015),Fn.rotateZ(C.tilt+(a?.6:0)+Math.sin(t/27)*n*.02);let h=C.aim?s.zoom?20:56:74+(C.run?5:0);C.fov=g2(C.fov||74,h,1-Math.exp(-i*14)),Math.abs(Fn.fov-C.fov)>.05&&(Fn.fov=C.fov),Fn.near=.05,Fn.updateProjectionMatrix(),Fn.updateMatrixWorld();let f=Ti(C.yaw,C.pitch),u=$o.U,p=(m,M,T,b)=>{let S=b?Ve.ray(M,T,18).t:0;u.flC.value[m].set(b,S,.86,.95),u.flP.value[m].set(...M),u.flD.value[m].set(...T)};p(0,[o+Math.cos(C.yaw)*.12,c-Math.sin(C.yaw)*.12,l-.12],f,C.torch&&!a?3.1:0);let d=1;ig++;let g=jm(C.x,C.y),x=0;for(let m of Oe.values()){if(x++,m.id===be)continue;let M=Math.min(.16,(t-m.at)/1e3),T=1-Math.exp(-i*16),b=m.x,S=m.y;m.x+=(m.tx+m.vx*M-m.x)*T,m.y+=(m.ty+m.vy*M-m.y)*T,m.z+=(m.tz-m.z)*T,m.yaw+=$d(m.tyaw-m.yaw)*T,m.pitch+=((m.tp||0)-m.pitch)*T;let y=(m.x-b)/i,v=(m.y-S)/i,_=m.x-o,R=m.y-c,A=gn(_,R),U=_*f[0]+R*f[1];if((ig+x)%(i>.03?2:4)===0||!m.b){let L=A<3;if(!L&&U>-1){let G=[-R/A*.38,_/A*.38];for(let[I,D]of[[0,1.55],[1,1.1],[-1,1.1],[0,.4]])if(Ve.sees([o,c,l],[m.x+G[0]*I,m.y+G[1]*I,m.z+D])){L=!0;break}}L&&(m.seen=t)}let B=t-m.seen<220+i*4e3&&(m.hp>0||m.m||t-m.dt0<4800);if(m.show=B,!B)m.b&&m.b.show(!1);else{m.b||(m.b=new Lh(m.k,ys,z=>In.world(z)));let L=m.b;L.show(!0),L.near(A<(Qn>=2?7:3)),m.m?L.beast({x:m.x,y:m.y,yaw:m.yaw,s:m.s,u:(t-m.ut)/1e3,dur:m.dur,v:m.v},i):L.man({x:m.x,y:m.y,z:m.z,yaw:m.yaw,pitch:m.pitch,fl:m.fl,gun:m.gun,vx:y,vy:v,dead:m.hp<=0?(t-m.dt0)/1e3:-1},i);let G=jm(m.x,m.y),I=L.lc=L.lc||[...G],D=0;if(C.torch){let z=(_*f[0]+R*f[1]+(m.z+1.1-l)*f[2])/Math.max(.3,gn(_,R,m.z+1.1-l));D=Hn((z-.86)/.09,0,1)*1.5/(1+A*A*.03)}for(let z of je.pts){let k=gn(z.p[0]-m.x,z.p[1]-m.y);k<z.r&&(D+=(1-k/z.r)**2*z.c[0]*.12*(1-z.t/z.l))}for(let z=0;z<3;z++)I[z]+=(G[z]-I[z])*T*.5;let N=.85;L.tone([I[0]*N+D+.03,I[1]*N+D*.96+.03,I[2]*N+D*.86+.035],t-m.hurt<120?.25:0),L.f.gun&&L.f.gun.userData.mat&&L.f.gun.userData.mat.color.setRGB(I[0]*.8+D+.03,I[1]*.8+D+.03,I[2]*.8+D+.03)}if(!m.m&&m.hp>0&&m.fl&16&&d<3&&A<22&&Qn){let L=Ti(m.yaw,m.pitch);p(d++,[m.x+L[0]*.5,m.y+L[1]*.5,m.z+1.35],L,2)}if(m.m&&m.hp>0&&t>m.voice&&(m.voice=t+2200+Math.random()*2600,Xt.play((m.k==="monster"?"beast":"zombie")+(1+Math.floor(Math.random()*3)),.9,[m.x,m.y,1.2],m.k==="brute"?.65:1,oi())),!m.m&&m.hp>0){let L=gn(m.vx,m.vy);m.step+=L*i,L>1&&m.step>1.4&&(m.step=0,m.fl&1||Xt.play("step",m.fl&4?1.1:.6,[m.x,m.y,.1],.9+Math.random()*.2,oi()))}}for(;d<3;d++)u.flC.value[d].set(0,0,0,1);for(let m of bs.values()){if(m.o||(m.o=In.fly(m.k),m.o.scale.setScalar(m.k==="hand"?.011:.012),ys.add(m.o)),m.t<5){let M=Wd(Ve,m,i);m.bump>.6&&Xt.play("bounce",Hn(m.bump*.2,.1,.8),m.p,1,oi()),m.bump=0,M&&(m.t=9)}m.o.position.set(...m.p),m.k==="rocket"?(Ir.set(...m.v).normalize(),m.o.quaternion.setFromUnitVectors(new O(0,0,-1),Ir),Math.random()<.8&&je.smoke(m.p,1.3),je.put(m.p,[0,0,0],.05,.4,.3,[3,1.6,.5],1,0,0,.5)):(m.o.rotation.x+=i*9,m.o.rotation.y+=i*5)}if(je.step(i,u),Qe.clear(),Qe.render(ys,Fn),a)C.scoped=!1;else{let m=C.lq=C.lq||[...g],M=C.torch?.28:0;for(let y of je.pts){let v=gn(y.p[0]-o,y.p[1]-c);v<y.r&&(M+=(1-v/y.r)**2*y.c[0]*.05*(1-y.t/y.l))}for(let y=0;y<3;y++)m[y]+=(g[y]-m[y])*(1-Math.exp(-i*6));let T=(m[0]+m[1]+m[2])/3;In.lit=Hn(T*.95+.1+M,.12,1.6),In.tint=m.map(y=>Hn(y/(T+.001),.6,1.5));let b=t-C.swing<430?"knife":r<.5?C.prev:C.gun,S=t-C.swing<430?0:r<1?r<.5?r*2:2-r*2:0;C.scoped=C.aim&&!!s.zoom&&In.aim>.8,In.frame({now:t,gun:b,drop:S,reload:C.reload?1-(C.reload-t)/C.reT:-1,aim:C.aim,ammo:C.ammo[C.gun][0],shotAt:C.shotAt,swing:C.swing,nadeAt:C.nadeAt,glAt:C.glAt,gl:b==="rifle",move:C.ground?gn(C.vx,C.vy):0,run:C.run&&gn(C.vx,C.vy)>4,vy:C.vz,yawV:(C.dyaw||0)/Math.max(i,.004),pitV:(C.dpit||0)/Math.max(i,.004),scoped:C.scoped,roll:C.roll>0},i),Qe.clearDepth(),Qe.render(In.s,In.c)}Ks.calls=Qe.info.render.calls,Ks.tris=Qe.info.render.triangles}requestAnimationFrame($h);var bg=0,Sg=!1,Zh=0,Qo=i=>{bg=ge(),Sg=i,i&&Xt.play("pick",.5)},Tf=(i,t=2e3)=>{let e=he("msg");e&&(e.textContent=i,Zh=ge()+t)},Tg=i=>{let t=he("feed");if(!t)return;let e=document.createElement("div");for(e.innerHTML=i,t.append(e);t.children.length>5;)t.firstChild.remove();setTimeout(()=>e.remove(),6e3)},U2={pistol:2,rifle:3,sniper:4,rocket:5};function N2(){he("hud").innerHTML=`<div id="red"></div><div id="scope" class="hid"></div><div id="cross"><i></i><i></i><i></i><i></i></div><div id="dot"></div><div id="mark"></div><div id="top"><div id="s0"></div><div id="s2"></div><div id="s1"></div></div><canvas id="radar" width="200" height="${Math.round(200*Ve.D/Ve.W)}"></canvas><div id="feed"></div><div id="hp"><b></b><div><i></i></div></div><div id="am"><b></b> <span></span><small></small></div><div id="msg"></div><div id="sub"></div><div id="guns">${Pr.map(i=>`<div data-k="${i}"><u>${ui?"":U2[i]}</u><img src="i-${i}.webp"></div>`).join("")}</div><div id="rad" class="hid"></div>`+'<div class="dir"></div>'.repeat(4)+'<div class="nm"></div>'.repeat(4),ri={},mf=wg(200,1),ui&&O2(),eu=!0}var ri={},mf=null,eu=!1,qh=0,Ki=(i,t)=>{if(ri[i]!==t){ri[i]=t;let e=i[0]==="."?document.querySelector(i):he(i);e&&(e.textContent=t)}},Qi=(i,t,e)=>{i&&i.style[t]!==e&&(i.style[t]=e)};function wg(i,t,e){let n=document.createElement("canvas"),s=i/(Ve.W*3);n.width=i,n.height=Math.round(Ve.D*3*s);let r=n.getContext("2d"),a=o=>n.height-o*s;r.fillStyle="#141b23",r.fillRect(0,0,n.width,n.height),Ve.rooms.forEach((o,c)=>{r.fillStyle=c===0?"#5a231c":c===1?"#24491a":"#26384a",Ge.mode==="mon"&&c<2&&(r.fillStyle=c?"#26384a":"#24491a"),r.fillRect(o.x*3*s,a((o.y+o.h)*3),o.w*3*s,o.h*3*s)});for(let o of Ve.S){o.k==="lint"?r.fillStyle="#e8b64a":r.fillStyle=o.k==="wall"?"#dfe7ee":o.k==="crate"?"#8a6a3c":o.k==="barrel"?"#5f7f78":"#aab4bd";let c=o.k==="wall"?.06*t:0;if(o.k==="lint"){o.x1-o.x0<.5?r.fillRect((o.x0+.05)*s,a(o.y1),Math.max(1,.1*s),(o.y1-o.y0)*s):r.fillRect(o.x0*s,a(o.y1-.05),(o.x1-o.x0)*s,Math.max(1,.1*s));continue}r.fillRect((o.x0-c)*s,a(o.y1+c),(o.x1-o.x0+2*c)*s,(o.y1-o.y0+2*c)*s)}if(e){r.font="800 25px system-ui",r.textAlign="center";let o=(c,l,h)=>{let f=Ve.rooms[c];r.fillStyle=h,r.fillText(l,(f.x+f.w/2)*3*s,a((f.y+f.h/2)*3)+9)};Ge.mode==="team"?(o(0,"\u0427\u0401\u0420\u041D\u042B\u0415","#ff9d8e"),o(1,"\u0417\u0415\u041B\u0401\u041D\u042B\u0415","#a8ff80")):o(0,"\u0412\u042B","#a8ff80")}return n.s=s,n}function rg(i,t,e){let n=t.s,s=o=>t.height-o*n,r=(o,c,l,h,f)=>{i.fillStyle=h,f!==void 0?(i.save(),i.translate(o*n,s(c)),i.rotate(f),i.beginPath(),i.moveTo(0,-l*1.7),i.lineTo(l,l),i.lineTo(-l,l),i.fill(),i.restore()):(i.beginPath(),i.arc(o*n,s(c),l,0,7),i.fill())},a=e?8:4;for(let o of Oe.values()){if(o.id===be||o.hp<=0)continue;!o.m&&(Ge.mode==="mon"||o.team===Js())?r(o.x,o.y,a,"#7dff4a",o.yaw):(e||o.show&&ge()-o.seen<300)&&r(o.x,o.y,a,o.m?"#ffb02e":"#ff4a3a")}r(C.x,C.y,a*1.2,"#fff",C.yaw)}var Ta=!1,jo=null;function Jh(i){if(Ta=i,he("mapv").classList.toggle("hid",!i),i){jo=wg(1100,1.4,!0);let t=he("mapc");t.width=jo.width,t.height=jo.height,he("mapN").textContent="\u0411\u0435\u043B\u043E\u0435 \u2014 \u0441\u0442\u0435\u043D\u044B, \u0436\u0451\u043B\u0442\u043E\u0435 \u2014 \u0434\u0432\u0435\u0440\u0438, \u043A\u043E\u0440\u0438\u0447\u043D\u0435\u0432\u043E\u0435 \u2014 \u044F\u0449\u0438\u043A\u0438. \u041A\u0440\u0430\u0441\u043D\u044B\u0435 \u0442\u043E\u0447\u043A\u0438 \u2014 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A, \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u2014 \u0441\u0432\u043E\u0438, \u0431\u0435\u043B\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u2014 \u0432\u044B"}}function F2(i){let t=mn[C.gun],e=C.ammo[C.gun]||[0,0],n=Math.max(0,Math.ceil(C.hp)),s=al();if(s==="map"){Ta||Jh(!0);let m=Math.ceil((Nr-i)/1e3);Ki("mapT",(Ge.mode==="mon"?"\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+Ge.level+". \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432":"\u0412\u044B \u2014 "+lg[Js()].toLowerCase()+". \u041A\u0440\u0430\u0441\u043D\u044B\u043C \u2014 \u043F\u0440\u043E\u0442\u0438\u0432\u043D\u0438\u043A")+" \xB7 \u0441\u0442\u0430\u0440\u0442 \u0447\u0435\u0440\u0435\u0437 "+m)}else Ta&&!Lt.map?(Jh(!1),Tf("\u0421\u0422\u0410\u0420\u0422!",1200),ri.mapT=""):Lt.map&&!Ta&&(Jh(!0),Ki("mapT","\u041A\u0430\u0440\u0442\u0430"));if(Ta&&i-qh>60){qh=i;let m=he("mapc").getContext("2d");m.drawImage(jo,0,0),rg(m,jo,s==="map")}Ki("#hp","");let r=document.querySelector("#hp b");if(ri.hp!==n){ri.hp=n,r.textContent="\u271A "+n;let m=document.querySelector("#hp i");m.style.width=n+"%",m.style.background=n>50?"#4ade80":n>25?"#ffd54a":"#ff5a4a"}let a=C.gun+e[0]+"/"+e[1]+C.nades+C.gl+(C.reload?1:0);ri.am!==a&&(ri.am=a,document.querySelector("#am b").textContent=C.reload?"\u2026":e[0],document.querySelector("#am span").textContent="/ "+(e[1]===1/0?"\u221E":e[1]),ui&&he("bn")&&(he("bn").textContent=C.nades,he("bg").textContent=C.gl),document.querySelector("#am small").textContent=`${t.n} \xB7 \u{1F4A3} ${C.nades} \xB7 \u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0438\u043A ${C.gl}`,document.querySelectorAll("#guns div").forEach(m=>m.classList.toggle("on",m.dataset.k===C.gun)));let o=Math.max(0,Math.ceil(tu));Ge.mode==="mon"?(Ki("s0","\u{1F479} "+(Aa?Math.max(0,Aa[1]-Aa[0]):"")),Ki("s2","\u0423\u0440\u043E\u0432\u0435\u043D\u044C "+Ge.level),Qi(he("s1"),"display","none")):(Ki("s0",String(Ur[0])),Ki("s1",String(Ur[1])),Ki("s2",Math.floor(o/60)+":"+String(o%60).padStart(2,"0")));let c=he("cross"),l=C.aim?3:7+gn(C.vx,C.vy)*2.2+C.kick*7+(C.ground?0:10),h=Math.round(l);if(Qi(c,"opacity",C.dead||C.scoped||C.aim&&In.aim>.6?"0":".9"),ri.cr!==h){ri.cr=h;let m=c.children,M=8;m[0].style.cssText=`left:${h}px;top:-1px;width:${M}px;height:2px`,m[1].style.cssText=`left:${-h-M}px;top:-1px;width:${M}px;height:2px`,m[2].style.cssText=`top:${h}px;left:-1px;height:${M}px;width:2px`,m[3].style.cssText=`top:${-h-M}px;left:-1px;height:${M}px;width:2px`}he("scope").classList.toggle("hid",!C.scoped),Qi(he("dot"),"opacity",C.aim&&!C.scoped&&!t.zoom&&In.aim>.7&&!C.dead?"1":"0");let f=he("mark"),u=Hn(1-(i-bg)/260,0,1);Qi(f,"opacity",u.toFixed(2)),Qi(f,"filter",Sg?"hue-rotate(0deg) drop-shadow(0 0 0 red) sepia(1) saturate(9) hue-rotate(-50deg)":"none"),pf*=.94,Qi(he("red"),"opacity",(C.dead?.6:Math.max(pf,C.hp<30?.35+.1*Math.sin(i/300):0)).toFixed(2)),Zh&&i>Zh&&(Zh=0,he("msg").textContent=""),Ki("sub",C.dead?`\u0412\u0430\u0441 \u0443\u0431\u0438\u043B: ${C.kb?Ko(C.kb):"\u0432\u0437\u0440\u044B\u0432"}. \u0421\u043D\u043E\u0432\u0430 \u0432 \u0441\u0442\u0440\u043E\u044E \u0447\u0435\u0440\u0435\u0437 ${Math.max(0,Math.ceil((C.dead-i)/1e3))} \u0441`:jn?"":C.reload?"\u041F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430":""),Zo=Zo.filter(m=>i-m.t<1100),document.querySelectorAll(".dir").forEach((m,M)=>{let T=Zo[Zo.length-1-M];if(!T){Qi(m,"opacity","0");return}Qi(m,"opacity",(1-(i-T.t)/1100).toFixed(2)),m.style.transform=`rotate(${Math.atan2(T.x-C.x,T.y-C.y)-C.yaw}rad)`});let p=document.querySelectorAll(".nm"),d=0;for(let m of Oe.values()){if(d>=p.length)break;if(m.m||m.id===be||m.hp<=0||Ge.mode==="team"&&m.team!==Js()||!m.show||(Ir.set(m.x,m.y,m.z+(m.fl&1?1.45:2.02)).project(Fn),Ir.z>1||Math.abs(Ir.x)>1))continue;let M=p[d++];M.textContent!==m.n&&(M.textContent=m.n),M.style.transform=`translate(${((Ir.x+1)/2*Xo).toFixed(0)}px,${((1-Ir.y)/2*Yo).toFixed(0)}px) translate(-50%,-100%)`,Qi(M,"opacity","1")}for(;d<p.length;d++)Qi(p[d],"opacity","0");if(!Ta&&i-qh>90){qh=i;let m=he("radar").getContext("2d");m.drawImage(mf,0,0),rg(m,mf)}let g=he("rad"),x=Ye&&Ye.heard&&i-Ye.heard.t<350?"\u{1F4FB} "+(Ko(Ye.heard.id)||""):Ye&&Ye.on?"\u{1F399} \u0413\u043E\u0432\u043E\u0440\u0438\u0442\u0435: \u0441\u043B\u044B\u0448\u0438\u0442 \u043A\u043E\u043C\u0430\u043D\u0434\u0430":"";g.classList.toggle("hid",!x),x&&Ki("rad",x),Lt.tab?(he("tab").classList.remove("hid"),i-(ri.tb||0)>400&&(ri.tb=i,he("tab").innerHTML=gf())):he("tab").classList.add("hid")}var gf=()=>{let i=[...Oe.values()].filter(e=>!e.m).sort((e,n)=>n.kills-e.kills),t=e=>`<tr><td colspan="4" style="color:${e?"#9dff6a":"#ff8d7e"};font-weight:800">${Ge.mode==="mon"?"\u041A\u043E\u043C\u0430\u043D\u0434\u0430":lg[e]+" \u2014 "+Ur[e]}</td></tr>`+i.filter(n=>Ge.mode==="mon"||n.team===e).map(n=>`<tr${n.id===be?' style="color:#ffd54a"':""}><td>${Qs(n.n)}</td><td>${n.kills}</td><td>${n.deaths}</td><td class="note">${Ne&&$e.get(n.id)?Math.round($e.get(n.id).ms||0)+" \u043C\u0441":""}</td></tr>`).join("");return'<table><tr class="note"><td>\u0418\u0433\u0440\u043E\u043A</td><td>\u0443\u0431\u0438\u043B</td><td>\u043F\u043E\u0433\u0438\u0431</td><td></td></tr>'+(Ge.mode==="mon"?t(0):t(0)+t(1))+`</table><div class="note">${Math.round(Qh)} \u043A\u0430\u0434\u0440\u043E\u0432/\u0441 \xB7 \u043F\u0440\u043E\u0446\u0435\u0441\u0441\u043E\u0440 ${Ks.cpu.toFixed(1)} \u043C\u0441 \xB7 \u0432\u044B\u0437\u043E\u0432\u043E\u0432 ${Ks.calls} \xB7 ${Math.round(Ks.tris/1e3)} \u0442\u044B\u0441. \u0442\u0440\u0435\u0443\u0433\u043E\u043B\u044C\u043D\u0438\u043A\u043E\u0432 \xB7 \u0447\u0451\u0442\u043A\u043E\u0441\u0442\u044C ${Ii.toFixed(1)}</div>`},wf=()=>{if(!ui&&We&&!Fe&&nl.requestPointerLock){let i=nl.requestPointerLock();i&&i.catch&&i.catch(()=>{})}},ai={},Af=()=>{Lt.f=(ai.KeyW||ai.ArrowUp?1:0)-(ai.KeyS||ai.ArrowDown?1:0),Lt.s=(ai.KeyD||ai.ArrowRight?1:0)-(ai.KeyA||ai.ArrowLeft?1:0)};addEventListener("keydown",i=>{if(!We||Fe){i.code==="Escape"&&Fe==="pause"&&Ef();return}if(i.code!=="F11"&&i.code!=="F4"&&i.preventDefault(),i.repeat)return;ai[i.code]=!0,Af();let t=i.code;t==="Digit1"?bf():t==="Digit2"?$s("pistol"):t==="Digit3"?$s("rifle"):t==="Digit4"?$s("sniper"):t==="Digit5"?$s("rocket"):t==="KeyQ"?_f():t==="KeyR"?il():t==="KeyF"?yf():t==="Space"?Sf():t==="ControlLeft"||t==="ControlRight"||t==="KeyC"?Lt.crouch=!0:t==="ShiftLeft"?Lt.run=!0:t==="KeyE"?(Lt.talk=!0,sl(!0)):t==="KeyM"?Lt.map=!Lt.map:t==="Tab"?Lt.tab=!0:t==="Escape"&&iu()});addEventListener("keyup",i=>{ai[i.code]=!1,Af(),i.code==="ControlLeft"||i.code==="ControlRight"||i.code==="KeyC"?Lt.crouch=!1:i.code==="ShiftLeft"?Lt.run=!1:i.code==="KeyE"?(Lt.talk=!1,sl(!1)):i.code==="Tab"&&(Lt.tab=!1)});var nu=()=>{for(let i in ai)ai[i]=!1;Af(),Object.assign(Lt,{fire:!1,aim:!1,run:!1,crouch:!1,tab:!1,talk:!1}),Ye&&(Ye.on=!1)};addEventListener("blur",nu);nl.addEventListener("mousedown",i=>{if(!(ui||!We)){if(Xt.start(),!document.pointerLockElement&&!Pi.has("shots")){wf();return}i.button===0?Lt.fire=!0:i.button===2?Lt.aim=!0:i.button===1&&(i.preventDefault(),Mf())}});addEventListener("mouseup",i=>{i.button===0?Lt.fire=!1:i.button===2&&(Lt.aim=!1)});addEventListener("contextmenu",i=>i.preventDefault());addEventListener("auxclick",i=>i.preventDefault());addEventListener("mousemove",i=>{if(document.pointerLockElement!==nl)return;let t=.0021*ci.sens;Math.abs(i.movementX)>400||Math.abs(i.movementY)>400||(Lt.dx+=i.movementX*t,Lt.dy+=i.movementY*t)});addEventListener("wheel",i=>{if(!ns())return;let t=Pr.indexOf(C.gun);$s(Pr[(t+(i.deltaY>0?1:Pr.length-1))%Pr.length])},{passive:!0});document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&We&&!Fe&&!ui&&!Pi.has("shots")&&iu()});function O2(){let i=he("touch");i.innerHTML='<div id="stick"><i></i></div>';let t=he("stick"),e=t.firstChild,n=new Map,s=(c,l,h,f)=>{let u=document.createElement("div");u.className="b",u.innerHTML=c,u.style.cssText=l,u.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),Xt.start();try{u.setPointerCapture(d.pointerId)}catch{}n.set(d.pointerId,{k:"b",x:d.clientX,y:d.clientY,look:f==="look"}),h(u)}),u.addEventListener("pointermove",d=>{let g=n.get(d.pointerId);g&&g.look&&r(d,g)});let p=d=>{n.delete(d.pointerId)&&f&&f!=="look"&&f(u),f==="look"&&(Lt.fire=!1)};return u.addEventListener("pointerup",p),u.addEventListener("pointercancel",p),i.append(u),u},r=(c,l)=>{let h=.0052*ci.sens;Lt.dx+=(c.clientX-l.x)*h,Lt.dy+=(c.clientY-l.y)*h,l.x=c.clientX,l.y=c.clientY},a="max(14px,env(safe-area-inset-right))";s("\u041E\u0413\u041E\u041D\u042C",`right:calc(${a} + 14px);bottom:66px;width:84px;height:84px;background:#b3261ecc`,()=>{Lt.fire=!0},"look"),s("\u041F\u0420\u0418\u0426\u0415\u041B",`right:calc(${a} + 112px);bottom:58px;width:58px;height:58px`,c=>{Lt.aim=!Lt.aim,c.classList.toggle("on",Lt.aim)}),s("\u2912",`right:calc(${a} + 178px);bottom:14px;width:62px;height:62px;font-size:26px`,()=>Sf()),s("\u0421\u0415\u0421\u0422\u042C",`right:calc(${a} + 112px);bottom:4px;width:50px;height:50px`,c=>{Lt.crouch=!Lt.crouch,c.classList.toggle("on",Lt.crouch)}),s("\u21BB",`right:calc(${a} + 180px);bottom:86px;width:50px;height:50px;font-size:22px`,()=>il()),s('\u{1F4A3}<small id="bn"></small>',`right:calc(${a} + 104px);bottom:126px;width:52px;height:52px;font-size:22px`,()=>yf()),s("\u{1F52A}",`right:calc(${a} + 4px);bottom:160px;width:52px;height:52px;font-size:22px`,()=>_f()),s('\u041F\u041E\u0414<br>\u0421\u0422\u0412\u041E\u041B<small id="bg"></small>',`right:calc(${a} + 62px);bottom:184px;width:48px;height:48px;font-size:9.5px`,()=>Mf()),s("\u{1F4FB}","left:max(14px,env(safe-area-inset-left));bottom:calc(50% - 20px);width:50px;height:50px;font-size:21px",()=>{Lt.talk=!0,sl(!0)},()=>{Lt.talk=!1,sl(!1)}),s("\u{1F526}","left:calc(max(14px,env(safe-area-inset-left)) + 60px);bottom:calc(50% - 20px);width:50px;height:50px;font-size:21px",c=>{bf(),c.classList.toggle("on",C.torch)}),s("\u041A\u0410\u0420\u0422\u0410",`right:calc(${a} + 50px);top:8px;width:44px;height:44px;font-size:9px`,()=>{Lt.map=!Lt.map}),s("\u2161",`right:${a};top:8px;width:44px;height:44px;font-size:17px`,()=>iu()),document.querySelectorAll("#guns div").forEach(c=>{c.style.pointerEvents="auto",c.onpointerdown=l=>{l.preventDefault(),$s(c.dataset.k)}}),he("guns").style.zIndex=8,he("hud").style.zIndex=7,i.onpointerdown=c=>{if(c.preventDefault(),Xt.start(),c.clientX<innerWidth*.42){if([...n.values()].some(l=>l.k==="m"))return;n.set(c.pointerId,{k:"m",x:c.clientX,y:c.clientY}),t.style.display="block",t.style.left=c.clientX-60+"px",t.style.top=c.clientY-60+"px",e.style.transform=""}else n.set(c.pointerId,{k:"l",x:c.clientX,y:c.clientY});try{i.setPointerCapture(c.pointerId)}catch{}},i.onpointermove=c=>{let l=n.get(c.pointerId);if(l)if(l.k==="m"){let h=c.clientX-l.x,f=c.clientY-l.y,u=gn(h,f)||1,p=Math.min(u,54);Lt.s=u<9?0:h/u*Math.min(1,p/42),Lt.f=u<9?0:-f/u*Math.min(1,p/42),Lt.run=u>62&&Lt.f>.6,e.style.transform=`translate(${h/u*p}px,${f/u*p}px)`}else l.k==="l"&&r(c,l)};let o=c=>{let l=n.get(c.pointerId);l&&(n.delete(c.pointerId),l.k==="m"&&(Lt.f=Lt.s=0,Lt.run=!1,t.style.display="none"))};i.onpointerup=o,i.onpointercancel=o}var li=i=>{Fe=i,Wn()};function iu(){!We||Fe||(nu(),Fe="pause",document.pointerLockElement&&document.exitPointerLock(),Wn())}function Ef(){Fe="",he("ui").innerHTML="",wf()}var rl=[],ag=0,Ag=async()=>{try{rl=await Be.people()||[]}catch{rl=[]}if(Fe==="lobby"&&Ne){let i=he("folk");i&&(i.innerHTML=Eg()),Cg()}},Eg=()=>{let i=rl.filter(t=>!Rt.pl.some(e=>e.k===t.k)&&![...$e.values()].some(e=>e.addr===t.k));return i.length?i.map(t=>`<div class="pl"><span>${t.on?"\u{1F7E2}":"\u26AA"} ${Qs(t.n)}</span><button style="margin-left:auto;padding:6px 12px" data-inv="${Qs(t.k)}" ${t.on?"":"disabled"}>${ts[t.k]&&ge()-ts[t.k]<25e3?"\u0416\u0434\u0451\u043C \u043E\u0442\u0432\u0435\u0442\u0430\u2026":"\u041F\u043E\u0437\u0432\u0430\u0442\u044C"}</button></div>`).join(""):'<div class="note">\u041D\u0435\u0442 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u043E\u0432. \u0414\u043E\u0431\u0430\u0432\u044C\u0442\u0435 \u0438\u0445 \u0432 Talk Wi\u2011Fi, \u0438 \u043E\u043D\u0438 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0437\u0434\u0435\u0441\u044C.</div>'},Wo=(i,t,e)=>e.map(([n,s])=>`<button class="${n===t?"on":"g"}" data-set="${i}" data-v="${n}" ${Ne?"":"disabled"}>${s}</button>`).join(""),qo=(i,t="x")=>`<h1><span>${i}</span><button class="x" data-do="${t}" aria-label="\u0417\u0430\u043A\u0440\u044B\u0442\u044C">\u2715</button></h1>`,Xh=()=>es?`<div class="box" style="border:2px solid #ffd54a"><div class="row"><b style="flex:1;font-size:17px;color:#fff">\u{1F3AE} ${Qs(es.n)} \u0437\u043E\u0432\u0451\u0442 \u0432\u0430\u0441 \u0432 \xAB\u0428\u0442\u0443\u0440\u043C\xBB</b><button data-do="yes">\u041F\u0440\u0438\u043D\u044F\u0442\u044C \u0438 \u0438\u0433\u0440\u0430\u0442\u044C</button><button class="r" data-do="no">\u041E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F</button></div></div>`:"",B2=[["W A S D","\u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435"],["\u041C\u044B\u0448\u044C","\u0432\u0437\u0433\u043B\u044F\u0434, \u043B\u0435\u0432\u0430\u044F \u2014 \u043E\u0433\u043E\u043D\u044C, \u043F\u0440\u0430\u0432\u0430\u044F \u2014 \u043F\u0440\u0438\u0446\u0435\u043B"],["Shift","\u0431\u0435\u0436\u0430\u0442\u044C"],["Ctrl","\u043F\u0440\u0438\u0441\u0435\u0441\u0442\u044C"],["\u041F\u0440\u043E\u0431\u0435\u043B","\u043F\u0440\u044B\u0436\u043E\u043A"],["\u041F\u0440\u043E\u0431\u0435\u043B + W A S D","\u043A\u0443\u0432\u044B\u0440\u043E\u043A \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443"],["1","\u0444\u043E\u043D\u0430\u0440\u0438\u043A"],["2 3 4 5","\u043F\u0438\u0441\u0442\u043E\u043B\u0435\u0442, \u0430\u0432\u0442\u043E\u043C\u0430\u0442, \u0440\u0443\u0436\u044C\u0451, \u0433\u0440\u0430\u043D\u0430\u0442\u043E\u043C\u0451\u0442"],["R","\u043F\u0435\u0440\u0435\u0437\u0430\u0440\u044F\u0434\u043A\u0430"],["F","\u0433\u0440\u0430\u043D\u0430\u0442\u0430"],["Q","\u043D\u043E\u0436"],["\u0420\u043E\u043B\u0438\u043A","\u043F\u043E\u0434\u0441\u0442\u0432\u043E\u043B\u044C\u043D\u0430\u044F \u0433\u0440\u0430\u043D\u0430\u0442\u0430"],["E","\u0440\u0430\u0446\u0438\u044F: \u0434\u0435\u0440\u0436\u0438\u0442\u0435 \u0438 \u0433\u043E\u0432\u043E\u0440\u0438\u0442\u0435"],["M","\u043A\u0430\u0440\u0442\u0430"],["Tab","\u0441\u0447\u0451\u0442"],["Esc","\u043F\u0430\u0443\u0437\u0430"]];function Wn(){let i=he("ui");if(!Fe){i.innerHTML="";return}let t="",e=Rt;if(Fe==="home")t=qo("\u2694 \u0428\u0422\u0423\u0420\u041C <small>\u0432\u0438\u0434 \u043E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043B\u0438\u0446\u0430, \u0434\u043E 8 \u0438\u0433\u0440\u043E\u043A\u043E\u0432</small>","exit")+Xh()+`<div class="teams"><button style="min-height:104px;font-size:19px;background:linear-gradient(120deg,#5d1f17,#2a5a1c)" data-do="team">\u2694 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443<br><small style="font-weight:600;font-size:13px">\u0447\u0451\u0440\u043D\u044B\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u0437\u0435\u043B\u0451\u043D\u044B\u0445, 4 \u043D\u0430 4. \u041D\u0435\u0442 \u043B\u044E\u0434\u0435\u0439 \u2014 \u0438\u0433\u0440\u0430\u044E\u0442 \u0431\u043E\u0442\u044B</small></button><button style="min-height:104px;font-size:19px;background:#5a3a96" data-do="mon">\u{1F479} \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432<br><small style="font-weight:600;font-size:13px">\u043E\u0434\u0438\u043D \u0438\u043B\u0438 \u0441 \u0434\u0440\u0443\u0437\u044C\u044F\u043C\u0438, \u0443\u0440\u043E\u0432\u0435\u043D\u044C ${Zs} \u0438\u0437 100</small></button></div><div class="box"><h3>\u0423\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435</h3>${ui?'<div class="note">\u041B\u0435\u0432\u0430\u044F \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0430 \u2014 \u0445\u043E\u0434\u044C\u0431\u0430 (\u0434\u0430\u043B\u044C\u0448\u0435 \u043E\u0442\u0432\u0435\u043B\u0438 \u2014 \u0431\u0435\u0433), \u043F\u0440\u0430\u0432\u0430\u044F \u2014 \u0432\u0437\u0433\u043B\u044F\u0434. \u041A\u043D\u043E\u043F\u043A\u0430 \u2912: \u043D\u0430 \u043C\u0435\u0441\u0442\u0435 \u2014 \u043F\u0440\u044B\u0436\u043E\u043A, \u043D\u0430 \u0445\u043E\u0434\u0443 \u2014 \u043A\u0443\u0432\u044B\u0440\u043E\u043A. \xAB\u041E\u0433\u043E\u043D\u044C\xBB \u043C\u043E\u0436\u043D\u043E \u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0438 \u0432\u0435\u0441\u0442\u0438 \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F.</div>':`<div class="keys">${B2.map(([n,s])=>`<div><b>${n}</b> \u2014 ${s}</div>`).join("")}</div>`}</div><div class="box">${og()}</div>`;else if(Fe==="wait")t=qo("\u2694 \u0428\u0422\u0423\u0420\u041C")+Xh();else if(Fe==="lobby"&&e){let n=a=>`<div class="pl">${Qs(a.n)}${a.id===be?" (\u0432\u044B)":""}<small>${a.id===1?"\u0445\u043E\u0437\u044F\u0438\u043D":""}</small></div>`,s=a=>e.bots?Array.from({length:Math.max(0,e.bots-Qm(a))},()=>'<div class="pl note">\u{1F916} \u0431\u043E\u0442</div>').join(""):"",r=(e.pl.find(a=>a.id===be)||{}).t;t=qo(e.mode==="team"?"\u2694 \u041A\u043E\u043C\u0430\u043D\u0434\u0430 \u043D\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0443":"\u{1F479} \u0412\u0441\u0435 \u043F\u0440\u043E\u0442\u0438\u0432 \u043C\u043E\u043D\u0441\u0442\u0440\u043E\u0432")+Xh()+(e.mode==="team"?`<div class="teams">${[0,1].map(a=>`<div class="team t${a}"><h3><span>${a?"\u{1F7E9} \u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436":"\u2B1B \u0427\u0451\u0440\u043D\u044B\u0439 \u043A\u0430\u043C\u0443\u0444\u043B\u044F\u0436"}</span>${r===a?"":`<button style="padding:6px 12px" data-do="t${a}" ${Qm(a)>=4?"disabled":""}>\u0421\u044E\u0434\u0430</button>`}</h3>${e.pl.filter(o=>o.t===a).map(n).join("")}${s(a)}</div>`).join("")}</div>`:`<div class="team t1" style="width:100%;max-width:980px"><h3><span>\u041A\u043E\u043C\u0430\u043D\u0434\u0430</span></h3>${e.pl.map(n).join("")}${e.bots?Array.from({length:Math.max(0,e.bots-e.pl.length)},()=>'<div class="pl note">\u{1F916} \u0431\u043E\u0442</div>').join(""):""}</div>`)+`<div class="box">${e.mode==="mon"?`<div class="row"><b>\u0423\u0440\u043E\u0432\u0435\u043D\u044C</b><button class="g" data-do="l-" ${Ne?"":"disabled"}>\u2212</button><b style="min-width:70px;text-align:center;font-size:19px;color:#ffd54a">${e.level} / 100</b><button class="g" data-do="l+" ${Ne&&e.level<Zs?"":"disabled"}>+</button><span class="note">\u043E\u0442\u043A\u0440\u044B\u0442\u043E: ${Zs}</span></div>`:`<div class="row"><b>\u0414\u043E \u0441\u0447\u0451\u0442\u0430</b>${Wo("goal",e.goal,[[15,"15"],[30,"30"],[50,"50"]])}<b style="margin-left:14px;min-width:60px">\u0412\u0440\u0435\u043C\u044F</b>${Wo("time",e.time,[[5,"5 \u043C\u0438\u043D"],[8,"8"],[15,"15"]])}</div>`}<div class="row"><b>\u041B\u0430\u0431\u0438\u0440\u0438\u043D\u0442</b>${Wo("size",e.size,[["s","\u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439"],["m","\u0441\u0440\u0435\u0434\u043D\u0438\u0439"],["l","\u0431\u043E\u043B\u044C\u0448\u043E\u0439"]])}<button class="g" data-do="seed" ${Ne?"":"disabled"}>\u{1F3B2} \u2116 ${e.seed}</button></div><div class="row"><b>\u0411\u043E\u0442\u044B</b>${Wo("bots",e.bots,e.mode==="team"?[[0,"\u043D\u0435\u0442"],[2,"\u0434\u043E 2 \u043D\u0430 2"],[3,"\u0434\u043E 3 \u043D\u0430 3"],[4,"\u0434\u043E 4 \u043D\u0430 4"]]:[[0,"\u043D\u0435\u0442"],[2,"\u0434\u043E 2"],[4,"\u0434\u043E 4"],[8,"\u0434\u043E 8"]])}</div>${e.bots?`<div class="row"><b>\u0411\u043E\u0442\u044B \u0438\u0433\u0440\u0430\u044E\u0442</b>${Wo("skill",e.skill,[[0,"\u0441\u043B\u0430\u0431\u043E"],[1,"\u0441\u0440\u0435\u0434\u043D\u0435"],[2,"\u0441\u0438\u043B\u044C\u043D\u043E"]])}</div>`:""}</div>`+(Ne?`<div class="box"><h3>\u041F\u043E\u0437\u0432\u0430\u0442\u044C \u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u2014 \u0441 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u0432 \u0438 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043E\u0432</h3><div id="folk">${Eg()}</div></div><button style="font-size:20px;padding:14px 46px;background:#1f7a4d" data-do="start">\u25B6 \u041D\u0430\u0447\u0430\u0442\u044C</button>`:'<div class="note">\u0418\u0433\u0440\u0443 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D</div>'),Ne&&ge()-ag>2500&&(ag=ge(),Ag())}else if(Fe==="pause")t=qo("\u2161 \u041F\u0430\u0443\u0437\u0430","resume")+Xh()+`<div class="note">\u0411\u043E\u0439 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0435\u0442\u0441\u044F: \u0432\u0430\u0441 \u043C\u043E\u0433\u0443\u0442 \u0443\u0431\u0438\u0442\u044C</div><div class="box">${gf()}</div><button data-do="resume" style="font-size:18px;padding:12px 40px">\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C</button><div class="box">${og()}</div><button class="r" data-do="leave">\u0412\u044B\u0439\u0442\u0438 \u0438\u0437 \u0431\u043E\u044F</button>`;else if(Fe==="end"&&jn){let n=jn.w===(Ge.mode==="mon"?0:Js());t=qo(jn.w===-2?"\u{1F91D} \u041D\u0418\u0427\u042C\u042F":n?"\u{1F3C6} \u041F\u041E\u0411\u0415\u0414\u0410":"\u{1F480} \u041F\u041E\u0420\u0410\u0416\u0415\u041D\u0418\u0415","back")+`<div class="box">${gf()}</div>`+(Ne?`<div class="row"><button data-do="again" style="font-size:18px;padding:13px 34px">${Ge.mode==="mon"&&n&&Ge.level<100?"\u25B6 \u0423\u0440\u043E\u0432\u0435\u043D\u044C "+(Ge.level+1):"\u21BB \u0415\u0449\u0451 \u0440\u0430\u0437"}</button><button class="g" data-do="back">\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0438\u0433\u0440\u044B</button></div>`:'<div class="note">\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0431\u043E\u0439 \u043D\u0430\u0447\u043D\u0451\u0442 \u0445\u043E\u0437\u044F\u0438\u043D</div>')}i.innerHTML=`<div class="scr">${t}<div id="say">${Qs(ug)}</div></div>`,Cg()}var og=()=>`<div class="row"><b>\u0427\u0443\u0432\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C</b><input type="range" min="0.2" max="3" step="0.05" value="${ci.sens}" data-r="sens"><b style="margin-left:14px;min-width:80px">\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C</b><input type="range" min="0" max="1" step="0.05" value="${ci.vol}" data-r="vol"></div><div class="row"><b>\u0413\u0440\u0430\u0444\u0438\u043A\u0430</b>${[["auto","\u0410\u0432\u0442\u043E"],[0,"\u0411\u044B\u0441\u0442\u0440\u0430\u044F"],[1,"\u0421\u0440\u0435\u0434\u043D\u044F\u044F"],[2,"\u041A\u0440\u0430\u0441\u0438\u0432\u0430\u044F"],[3,"\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C"]].map(([i,t])=>`<button class="${String(ci.gfx)===String(i)?"on":"g"}" data-gfx="${i}">${t}</button>`).join("")}<span class="note">\u0441\u043C\u0435\u043D\u0438\u0442\u0441\u044F \u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0431\u043E\u044F</span></div>`;function Cg(){let i=he("ui");i.querySelectorAll("[data-do]").forEach(t=>{t.onclick=()=>{Xt.start(),tl(t.dataset.do)}}),i.querySelectorAll("[data-inv]").forEach(t=>{t.onclick=()=>{let e=rl.find(n=>n.k===t.dataset.inv);e&&hg(e.k,e.n)}}),i.querySelectorAll("[data-set]").forEach(t=>{t.onclick=()=>{let e=t.dataset.v;Rt[t.dataset.set]=t.dataset.set==="size"?e:+e,Ms(),Wn()}}),i.querySelectorAll("[data-r]").forEach(t=>{t.oninput=()=>{ci[t.dataset.r]=+t.value,el(t.dataset.r,+t.value),t.dataset.r==="vol"&&Xt.volume(+t.value)}}),i.querySelectorAll("[data-gfx]").forEach(t=>{t.onclick=()=>{let e=t.dataset.gfx;if(ci.gfx=e==="auto"?e:+e,el("gfx",ci.gfx),e==="auto")try{localStorage.removeItem("st.auto")}catch{}Wn()}})}function tl(i){if(i==="exit")Lr(),Be.exit();else if(i==="x")Lr(),Ne=!0,li("home"),Vn("");else if(i==="team"||i==="mon"){let t=wa("lob",{});S2(i),Object.assign(Rt,t,{mode:i}),i==="team"&&Rt.bots>4&&(Rt.bots=4),Wn()}else if(i==="yes")dg();else if(i==="no")Be.send(es.a,{t:"ar",k:"n",g:es.g,e:"no"}),es=null,Wn();else if(i==="t0"||i==="t1"){let t=+i[1];Ne?(Rt.pl[0].t=t,Ms(),Wn()):Ee.send({c:"tm",t})}else if(i==="l-")Rt.level=Math.max(1,Rt.level-1),Ms();else if(i==="l+")Rt.level=Math.min(Zs,Rt.level+1),Ms();else if(i==="seed")Rt.seed=1+Math.floor(Math.random()*9999),Ms();else if(i==="start")ui&&document.documentElement.requestFullscreen&&!window.APP&&document.documentElement.requestFullscreen().catch(()=>{}),uf();else if(i==="resume")Ef();else if(i==="leave")Ne?(fg({c:"by"}),setTimeout(()=>{Lr(),li("home")},120)):(Lr(),Ne=!0,li("home"));else if(i==="back")if(Ne){Jo();let t=Rt;hi=hi||[...$e.values()].map(e=>e.g)[0]||Math.random().toString(36).slice(2,12),Rt=t,li("lobby"),Ms()}else Jo(),li(Rt?"lobby":"home");else if(i==="again"){let t=[...$e.values()].map(e=>e.g)[0];Ge.mode==="mon"&&jn.w===0&&(Rt.level=Math.min(100,Ge.level+1)),Rt.seed=1+Math.floor(Math.random()*9999),Jo(),hi=t||Math.random().toString(36).slice(2,12),uf()}}function z2(){nu(),document.pointerLockElement&&document.exitPointerLock(),Fe="end",Wn()}setInterval(()=>{let i=ge();Fe==="lobby"&&Ne&&Rt&&Ag();for(let[t,e]of $e)e.ping(),i-e.at>(e.was?14e3:3e4)&&cf(t);for(let t in ts)if(i-ts[t]>25e3){delete ts[t];let e=rl.find(n=>n.k===t);Vn((e?e.n:"\u0418\u0433\u0440\u043E\u043A")+": \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430. \u041D\u0430 \u0442\u043E\u043C \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435 \u043D\u0443\u0436\u043D\u0430 Talk Wi\u2011Fi 0.15.62 \u0438\u043B\u0438 \u043D\u043E\u0432\u0435\u0435"),Fe==="lobby"&&Wn()}Ee&&(Ee.ping(),i-Ee.at>15e3&&(We||Rt)?Kh("\u0421\u0432\u044F\u0437\u044C \u0441 \u0445\u043E\u0437\u044F\u0438\u043D\u043E\u043C \u0438\u0433\u0440\u044B \u043F\u043E\u0442\u0435\u0440\u044F\u043D\u0430"):!Rt&&Fe==="wait"&&i-Ee.at>3e4&&Kh("\u041D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C \u0441\u043E\u0435\u0434\u0438\u043D\u0438\u0442\u044C\u0441\u044F \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E. \u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u043E\u0431\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430 \u043A \u043E\u0434\u043D\u043E\u043C\u0443 Wi\u2011Fi \u0438\u043B\u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0434\u0440\u0443\u0433\u0443\u044E \u0441\u0435\u0442\u044C"))},1500);document.addEventListener("visibilitychange",()=>{Xt.hush=document.hidden,Xt.a&&(document.hidden?Xt.a.suspend():Xt.a.resume()),document.hidden&&nu()});window.onBack=()=>{if(Fe==="home"||Fe===""){if(We&&!Fe)return iu(),!0;if(Fe==="home")return tl("exit"),!0}return Fe==="pause"?(Ef(),!0):Fe==="end"?(tl("back"),!0):(tl("x"),!0)};window.gameHush=i=>{Xt.hush=i,Xt.a&&(i?Xt.a.suspend():Xt.a.resume())};window.ARENA={me:C,inp:Lt,ents:Oe,stat:Ks,get game(){return ue},get maze(){return Ve},get links(){return $e},get link(){return Ee},get lobby(){return Rt},get live(){return We},get screen(){return Fe},get fps(){return Qh},get ql(){return Qn},get scale(){return Ii},get ended(){return jn},get rules(){return Ge},get radio(){return Ye},act:tl,pick:$s,shoot:Yh,reload:il,knife:_f,nade:yf,under:Mf,jump:Sf,torch:bf,talk:sl,start:uf,phase:al,trace:vf,invite:hg,snd:Xt,get fx(){return je},get R(){return Qe},get view(){return In},skip(){Nr=ge()}};document.body.classList.toggle("ph",ui);he("load").classList.add("hid");li("home");Be.onMsg&&Be.onMsg((i,t,e)=>window.arenaMsg(i,t,e));Be.ready&&Be.ready()});k2();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
