(()=>{var zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},y0=0,wu=1,v0=2;var Qa=1,M0=2,Ui=3,fs=0,Qe=1,Oe=2,ls=0,br=1,ds=2,Au=3,Cu=4,b0=5,Is=100,S0=101,E0=102,T0=103,w0=104,A0=200,C0=201,R0=202,P0=203,fl=204,dl=205,I0=206,L0=207,D0=208,N0=209,U0=210,O0=211,F0=212,B0=213,k0=214,pl=0,ml=1,gl=2,wr=3,_l=4,xl=5,yl=6,vl=7,zf=0,H0=1,z0=2,hs=0,V0=1,G0=2,W0=3,X0=4,$0=5,q0=6,Fh=7;var Vf=300,Ar=301,Cr=302,Ml=303,bl=304,tc=306,fo=1e3,Ds=1001,Sl=1002,qn=1003,Z0=1004;var Vo=1005;var gi=1006,Lc=1007;var Ns=1008;var Bi=1009,Gf=1010,Wf=1011,po=1012,Bh=1013,Us=1014,_i=1015,To=1016,kh=1017,Hh=1018,Rr=1020,Xf=35902,$f=1021,qf=1022,ai=1023,Zf=1024,Yf=1025,Sr=1026,Pr=1027,zh=1028,Vh=1029,Jf=1030,Gh=1031;var Wh=1033,ya=33776,va=33777,Ma=33778,ba=33779,El=35840,Tl=35841,wl=35842,Al=35843,Cl=36196,Rl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Ol=37813,Fl=37814,Bl=37815,kl=37816,Hl=37817,zl=37818,Vl=37819,Gl=37820,Wl=37821,Sa=36492,Xl=36494,$l=36495,Kf=36283,ql=36284,Zl=36285,Yl=36286;var Ea=2300,Jl=2301,Dc=2302,Ru=2400,Pu=2401,Iu=2402;var Y0=3200,J0=3201;var jf=0,K0=1,as="",We="srgb",kr="srgb-linear",ec="linear",De="srgb";var er=7680;var Lu=519,j0=512,Q0=513,tp=514,Qf=515,ep=516,np=517,ip=518,sp=519,Kl=35044;var Du="300 es",Oi=2e3,Ta=2001,ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,ao=Math.PI/180,mo=180/Math.PI;function xi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function mn(n,t,e){return Math.max(t,Math.min(e,n))}function Xh(n,t){return(n%t+t)%t}function rp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function op(n,t,e){return n!==t?(e-n)/(t-n):0}function co(n,t,e){return(1-e)*n+e*t}function ap(n,t,e,i){return co(n,t,1-Math.exp(-e*i))}function cp(n,t=1){return t-Math.abs(Xh(n,t*2)-t)}function lp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function up(n,t){return n+Math.floor(Math.random()*(t-n+1))}function fp(n,t){return n+Math.random()*(t-n)}function dp(n){return n*(.5-Math.random())}function pp(n){n!==void 0&&(Nu=n);let t=Nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(n){return n*ao}function gp(n){return n*mo}function _p(n){return(n&n-1)===0&&n!==0}function xp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function yp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function vp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gs={DEG2RAD:ao,RAD2DEG:mo,generateUUID:xi,clamp:mn,euclideanModulo:Xh,mapLinear:rp,inverseLerp:op,lerp:co,damp:ap,pingpong:cp,smoothstep:lp,smootherstep:hp,randInt:up,randFloat:fp,randFloatSpread:dp,seededRandom:pp,degToRad:mp,radToDeg:gp,isPowerOfTwo:_p,ceilPowerOfTwo:xp,floorPowerOfTwo:yp,setQuaternionFromProperEuler:vp,normalize:we,denormalize:oi},nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],g=i[8],_=s[0],m=s[3],d=s[6],v=s[1],y=s[4],x=s[7],A=s[2],E=s[5],w=s[8];return r[0]=o*_+a*v+c*A,r[3]=o*m+a*y+c*E,r[6]=o*d+a*x+c*w,r[1]=l*_+h*v+u*A,r[4]=l*m+h*y+u*E,r[7]=l*d+h*x+u*w,r[2]=f*_+p*v+g*A,r[5]=f*m+p*y+g*E,r[8]=f*d+p*x+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,g=e*u+i*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new ie;function td(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=wa("canvas");return n.style.display="block",n}var Uu={};function ro(n){n in Uu||(Uu[n]=!0,console.warn(n))}function bp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Sp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ep(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ve={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===De&&(n.r=Fi(n.r),n.g=Fi(n.g),n.b=Fi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===De&&(n.r=Er(n.r),n.g=Er(n.g),n.b=Er(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===as?ec:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ou=[.64,.33,.3,.6,.15,.06],Fu=[.2126,.7152,.0722],Bu=[.3127,.329],ku=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve.define({[kr]:{primaries:Ou,whitePoint:Bu,transfer:ec,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:Fu,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Ou,whitePoint:Bu,transfer:De,toXYZ:ku,fromXYZ:Hu,luminanceCoefficients:Fu,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var nr,jl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{nr===void 0&&(nr=wa("canvas")),nr.width=t.width,nr.height=t.height;let i=nr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=nr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Fi(e[i]/255)*255):e[i]=Fi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wp=0,On=class n extends ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=gi,o=Ns,a=ai,c=Bi,l=n.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=xi(),this.name="",this.source=new Aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fo:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fo:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Vf;On.DEFAULT_ANISOTROPY=1;var Ne=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(p+1)/2,A=(d+1)/2,E=(h+f)/4,w=(u+_)/4,C=(g+m)/4;return y>x&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=E/i,r=w/i):x>A?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=E/s,r=C/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new On(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hi=class extends Ql{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ca=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var th=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==p||h!==g){let m=1-a,d=c*f+l*p+h*g+u*_,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let A=Math.sqrt(y),E=Math.atan2(A,d*v);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let x=a*v;if(c=c*m+f*x,l=l*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*f,t[e+1]=c*g+h*f+l*u-a*p,t[e+2]=l*g+h*p+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u+f*p*g;break;case"YZX":this._x=f*h*u+l*p*g,this._y=l*p*u+f*h*g,this._z=l*h*g-f*p*u,this._w=l*h*u-f*p*g;break;case"XZY":this._x=f*h*u-l*p*g,this._y=l*p*u-f*h*g,this._z=l*h*g+f*p*u,this._w=l*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(mn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new L,zu=new ci,zi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),Wo.subVectors(this.max,Yr),ir.subVectors(t.a,Yr),sr.subVectors(t.b,Yr),rr.subVectors(t.c,Yr),es.subVectors(sr,ir),ns.subVectors(rr,sr),Es.subVectors(ir,rr);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Es.z,Es.y,es.z,0,-es.x,ns.z,0,-ns.x,Es.z,0,-Es.x,-es.y,es.x,0,-ns.y,ns.x,0,-Es.y,Es.x,0];return!Fc(e,ir,sr,rr,Wo)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,ir,sr,rr,Wo))?!1:(Xo.crossVectors(es,ns),e=[Xo.x,Xo.y,Xo.z],Fc(e,ir,sr,rr,Wo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Pi=[new L,new L,new L,new L,new L,new L,new L,new L],ii=new L,Go=new zi,ir=new L,sr=new L,rr=new L,es=new L,ns=new L,Es=new L,Yr=new L,Wo=new L,Xo=new L,Ts=new L;function Fc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ts.fromArray(n,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),c=t.dot(Ts),l=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Ap=new zi,Jr=new L,Bc=new L,ps=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ap.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Bc)),this.expandByPoint(Jr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ii=new L,kc=new L,$o=new L,is=new L,Hc=new L,qo=new L,zc=new L,Os=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){kc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),is.copy(this.origin).sub(kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=is.dot(this.direction),c=-is.dot($o),l=is.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kc).addScaledVector($o,f),p}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,i,s,r){Hc.subVectors(e,t),qo.subVectors(i,t),zc.crossVectors(Hc,qo);let o=this.direction.dot(zc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;is.subVectors(this.origin,t);let c=a*this.direction.dot(qo.crossVectors(is,qo));if(c<0)return null;let l=a*this.direction.dot(Hc.cross(is));if(l<0||c+l>o)return null;let h=-a*is.dot(zc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,p,g,_,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Rp)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ss.crossVectors(i,Wn),ss.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ss.crossVectors(i,Wn)),ss.normalize(),Zo.crossVectors(Wn,ss),s[0]=ss.x,s[4]=Zo.x,s[8]=Wn.x,s[1]=ss.y,s[5]=Zo.y,s[9]=Wn.y,s[2]=ss.z,s[6]=Zo.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],g=i[2],_=i[6],m=i[10],d=i[14],v=i[3],y=i[7],x=i[11],A=i[15],E=s[0],w=s[4],C=s[8],b=s[12],M=s[1],I=s[5],B=s[9],U=s[13],O=s[2],$=s[6],G=s[10],Q=s[14],X=s[3],ot=s[7],ft=s[11],St=s[15];return r[0]=o*E+a*M+c*O+l*X,r[4]=o*w+a*I+c*$+l*ot,r[8]=o*C+a*B+c*G+l*ft,r[12]=o*b+a*U+c*Q+l*St,r[1]=h*E+u*M+f*O+p*X,r[5]=h*w+u*I+f*$+p*ot,r[9]=h*C+u*B+f*G+p*ft,r[13]=h*b+u*U+f*Q+p*St,r[2]=g*E+_*M+m*O+d*X,r[6]=g*w+_*I+m*$+d*ot,r[10]=g*C+_*B+m*G+d*ft,r[14]=g*b+_*U+m*Q+d*St,r[3]=v*E+y*M+x*O+A*X,r[7]=v*w+y*I+x*$+A*ot,r[11]=v*C+y*B+x*G+A*ft,r[15]=v*b+y*U+x*Q+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*p-i*c*p)+_*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],v=u*m*l-_*f*l+_*c*p-a*m*p-u*c*d+a*f*d,y=g*f*l-h*m*l-g*c*p+o*m*p+h*c*d-o*f*d,x=h*_*l-g*u*l+g*a*p-o*_*p-h*a*d+o*u*d,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*m-o*u*m,E=e*v+i*y+s*x+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=v*w,t[1]=(_*f*r-u*m*r-_*s*p+i*m*p+u*s*d-i*f*d)*w,t[2]=(a*m*r-_*c*r+_*s*l-i*m*l-a*s*d+i*c*d)*w,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*p-i*c*p)*w,t[4]=y*w,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*d-e*c*d)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*w,t[8]=x*w,t[9]=(g*u*r-h*_*r-g*i*p+e*_*p+h*i*d-e*u*d)*w,t[10]=(o*_*r-g*a*r+g*i*l-e*_*l-o*i*d+e*a*d)*w,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*p-e*a*p)*w,t[12]=A*w,t[13]=(h*_*s-g*u*s+g*i*f-e*_*f-h*i*m+e*u*m)*w,t[14]=(g*a*s-o*_*s-g*i*c+e*_*c+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,g=r*u,_=o*h,m=o*u,d=a*u,v=c*l,y=c*h,x=c*u,A=i.x,E=i.y,w=i.z;return s[0]=(1-(_+d))*A,s[1]=(p+x)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(g+y)*w,s[9]=(m-v)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let l=1/r,h=1/o,u=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Oi){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,g;if(a===Oi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ta)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Oi){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*l,p=(i+s)*h,g,_;if(a===Oi)g=(o+r)*u,_=-2*u;else if(a===Ta)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},or=new L,si=new xe,Cp=new L(0,0,0),Rp=new L(1,1,1),ss=new L,Zo=new L,Wn=new L,Vu=new xe,Gu=new ci,yi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(mn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pp=0,Wu=new L,ar=new ci,Li=new xe,Yo=new L,Kr=new L,Ip=new L,Lp=new ci,Xu=new L(1,0,0),$u=new L(0,1,0),qu=new L(0,0,1),Zu={type:"added"},Dp={type:"removed"},cr={type:"childadded",child:null},Vc={type:"childremoved",child:null},Be=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new yi,i=new ci,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ie}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(Xu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(qu,t)}translateOnAxis(t,e){return Wu.copy(t).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yo.copy(t):Yo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(Kr,Yo,this.up):Li.lookAt(Yo,Kr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Li),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zu),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zu),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,t,Ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Be.DEFAULT_UP=new L(0,1,0);Be.DEFAULT_MATRIX_AUTO_UPDATE=!0;Be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new L,Di=new L,Gc=new L,Ni=new L,lr=new L,hr=new L,Yu=new L,Wc=new L,Xc=new L,$c=new L,qc=new Ne,Zc=new Ne,Yc=new Ne,cs=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Di.subVectors(i,e),Gc.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Di),c=ri.dot(Gc),l=Di.dot(Di),h=Di.dot(Gc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return qc.setScalar(0),Zc.setScalar(0),Yc.setScalar(0),qc.fromBufferAttribute(t,e),Zc.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Zc,r.y),o.addScaledVector(Yc,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Di.subVectors(t,e),ri.cross(Di).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ri.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,i),hr.subVectors(r,i),Wc.subVectors(t,i);let c=lr.dot(Wc),l=hr.dot(Wc);if(c<=0&&l<=0)return e.copy(i);Xc.subVectors(t,s);let h=lr.dot(Xc),u=hr.dot(Xc);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(lr,o);$c.subVectors(t,r);let p=lr.dot($c),g=hr.dot($c);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(hr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Yu.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Yu,a);let d=1/(m+_+f);return o=_*d,a=f*d,e.copy(i).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Jc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Xh(t,1),e=mn(e,0,1),i=mn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return ve.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=ed[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ve.fromWorkingColorSpace(Sn.copy(this),t),Math.round(mn(Sn.r*255,0,255))*65536+Math.round(mn(Sn.g*255,0,255))*256+Math.round(mn(Sn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.fromWorkingColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=We){ve.fromWorkingColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rs),this.setHSL(rs.h+t,rs.s+e,rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rs),t.getHSL(Jo);let i=co(rs.h,Jo.h,e),s=co(rs.s,Jo.s,e),r=co(rs.l,Jo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Yt;Yt.NAMES=ed;var Np=0,Vi=class extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=xi(),this.name="",this.blending=br,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fl&&(i.blendSrc=this.blendSrc),this.blendDst!==dl&&(i.blendDst=this.blendDst),this.blendEquation!==Is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tn=class extends Vi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new L,Ko=new nt,Ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var Ra=class extends Ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pa=class extends Ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends Ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Up=0,jn=new xe,Kc=new Be,ur=new L,Xn=new zi,jr=new zi,pn=new L,He=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?Pa:Ra)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,i){return jn.makeTranslation(t,e,i),this.applyMatrix4(jn),this}scale(t,e,i){return jn.makeScale(t,e,i),this.applyMatrix4(jn),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ge(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Xn.min,jr.min),Xn.expandByPoint(pn),pn.addVectors(Xn.max,jr.max),Xn.expandByPoint(pn)):(Xn.expandByPoint(jr.min),Xn.expandByPoint(jr.max))}Xn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),pn.add(ur)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new L,c[C]=new L;let l=new L,h=new L,u=new L,f=new nt,p=new nt,g=new nt,_=new L,m=new L;function d(C,b,M){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[C].add(_),a[b].add(_),a[M].add(_),c[C].add(m),c[b].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){let M=v[C],I=M.start,B=M.count;for(let U=I,O=I+B;U<O;U+=3)d(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new L,x=new L,A=new L,E=new L;function w(C){A.fromBufferAttribute(s,C),E.copy(A);let b=a[C];y.copy(b),y.sub(A.multiplyScalar(A.dot(b))).normalize(),x.crossVectors(E,b);let I=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,b=v.length;C<b;++C){let M=v[C],I=M.start,B=M.count;for(let U=I,O=I+B;U<O;U+=3)w(t.getX(U+0)),w(t.getX(U+1)),w(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let d=0;d<h;d++)f[g++]=l[p++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ju=new xe,ws=new Os,jo=new ps,Ku=new L,Qo=new L,ta=new L,ea=new L,jc=new L,na=new L,ju=new L,ia=new L,at=class extends Be{constructor(t=new He,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){na.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(jc.fromBufferAttribute(u,t),o?na.addScaledVector(jc,h):na.addScaledVector(jc.sub(e),h))}e.add(na)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(jo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(jo,Ku)===null||ws.origin.distanceToSquared(Ku)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),ws.copy(t.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let E=a.getX(x),w=a.getX(x+1),C=a.getX(x+2);s=sa(this,d,t,i,l,h,u,E,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);s=sa(this,o,t,i,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,A=y;x<A;x+=3){let E=x,w=x+1,C=x+2;s=sa(this,d,t,i,l,h,u,E,w,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){let v=m,y=m+1,x=m+2;s=sa(this,o,t,i,l,h,u,v,y,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Op(n,t,e,i,s,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===fs,a),c===null)return null;ia.copy(a),ia.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:n}}function sa(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Qo),n.getVertexPosition(c,ta),n.getVertexPosition(l,ea);let h=Op(n,t,e,i,Qo,ta,ea,ju);if(h){let u=new L;cs.getBarycoord(ju,Qo,ta,ea,u),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,u,new nt)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,u,new nt)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};cs.getNormal(Qo,ta,ea,f.normal),h.face=f,h.barycoord=u}return h}var Ae=class n extends He{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function g(_,m,d,v,y,x,A,E,w,C,b){let M=x/w,I=A/C,B=x/2,U=A/2,O=E/2,$=w+1,G=C+1,Q=0,X=0,ot=new L;for(let ft=0;ft<G;ft++){let St=ft*I-U;for(let $t=0;$t<$;$t++){let Ut=$t*M-B;ot[_]=Ut*v,ot[m]=St*y,ot[d]=O,l.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[d]=E>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push($t/w),u.push(1-ft/C),Q+=1}}for(let ft=0;ft<C;ft++)for(let St=0;St<w;St++){let $t=f+St+$*ft,Ut=f+St+$*(ft+1),Y=f+(St+1)+$*(ft+1),ht=f+(St+1)+$*ft;c.push($t,Ut,ht),c.push(Ut,Y,ht),X+=6}a.addGroup(p,X,b),p+=X,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Pn(n){let t={};for(let e=0;e<n.length;e++){let i=Ir(n[e]);for(let s in i)t[s]=i[s]}return t}function Fp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}var Bp={clone:Ir,merge:Pn},kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vi=class extends Vi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ia=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Oi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},os=new L,Qu=new nt,tf=new nt,En=class extends Ia{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,tf),e.subVectors(tf,Qu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ao*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,dr=1,eh=class extends Be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new En(fr,dr,t,e);r.layers=this.layers,this.add(r);let o=new En(fr,dr,t,e);o.layers=this.layers,this.add(o);let a=new En(fr,dr,t,e);a.layers=this.layers,this.add(a);let c=new En(fr,dr,t,e);c.layers=this.layers,this.add(c);let l=new En(fr,dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},La=class extends On{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nh=class extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new La(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new vi({name:"CubemapFromEquirect",uniforms:Ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:ls});r.uniforms.tEquirect.value=e;let o=new at(s,r),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=gi),new eh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Qc=new L,zp=new L,Vp=new ie,$n=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qc.subVectors(i,e).cross(zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vp.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},As=new ps,ra=new L,_o=class{constructor(t=new $n,e=new $n,i=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],v=s[13],y=s[14],x=s[15];if(i[0].setComponents(c-r,f-l,m-p,x-d).normalize(),i[1].setComponents(c+r,f+l,m+p,x+d).normalize(),i[2].setComponents(c+o,f+h,m+g,x+v).normalize(),i[3].setComponents(c-o,f-h,m-g,x-v).normalize(),i[4].setComponents(c-a,f-u,m-_,x-y).normalize(),e===Oi)i[5].setComponents(c+a,f+u,m+_,x+y).normalize();else if(e===Ta)i[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Gp(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Tn=class n extends He{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let d=0;d<h;d++){let v=d*f-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-v,0),_.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let v=0;v<a;v++){let y=v+l*d,x=v+l*(d+1),A=v+1+l*(d+1),E=v+1+l*d;p.push(y,x,E),p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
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
#endif`,$p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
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
#endif`,wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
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
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Om=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Fm=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,t1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f1=`#ifdef USE_NORMALMAP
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
#endif`,d1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,A1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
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
#endif`,I1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L1=`#ifdef USE_SKINNING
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
#endif`,D1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B1=`#ifdef USE_TRANSMISSION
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W1=`uniform sampler2D t2D;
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ag=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,lg=`#define NORMAL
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
}`,hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_g=`uniform float size;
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
}`,xg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,vg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:$p,alphamap_pars_fragment:qp,alphatest_fragment:Zp,alphatest_pars_fragment:Yp,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:cm,color_fragment:lm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:_m,emissivemap_fragment:xm,emissivemap_pars_fragment:ym,colorspace_fragment:vm,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Om,envmap_vertex:wm,fog_vertex:Am,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Fm,lights_toon_pars_fragment:Bm,lights_phong_fragment:km,lights_phong_pars_fragment:Hm,lights_physical_fragment:zm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Wm,lights_fragment_end:Xm,logdepthbuf_fragment:$m,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Ym,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:t1,metalnessmap_pars_fragment:e1,morphinstance_vertex:n1,morphcolor_vertex:i1,morphnormal_vertex:s1,morphtarget_pars_vertex:r1,morphtarget_vertex:o1,normal_fragment_begin:a1,normal_fragment_maps:c1,normal_pars_fragment:l1,normal_pars_vertex:h1,normal_vertex:u1,normalmap_pars_fragment:f1,clearcoat_normal_fragment_begin:d1,clearcoat_normal_fragment_maps:p1,clearcoat_pars_fragment:m1,iridescence_pars_fragment:g1,opaque_fragment:_1,packing:x1,premultiplied_alpha_fragment:y1,project_vertex:v1,dithering_fragment:M1,dithering_pars_fragment:b1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:T1,shadowmap_pars_vertex:w1,shadowmap_vertex:A1,shadowmask_pars_fragment:C1,skinbase_vertex:R1,skinning_pars_vertex:P1,skinning_vertex:I1,skinnormal_vertex:L1,specularmap_fragment:D1,specularmap_pars_fragment:N1,tonemapping_fragment:U1,tonemapping_pars_fragment:O1,transmission_fragment:F1,transmission_pars_fragment:B1,uv_pars_fragment:k1,uv_pars_vertex:H1,uv_vertex:z1,worldpos_vertex:V1,background_vert:G1,background_frag:W1,backgroundCube_vert:X1,backgroundCube_frag:$1,cube_vert:q1,cube_frag:Z1,depth_vert:Y1,depth_frag:J1,distanceRGBA_vert:K1,distanceRGBA_frag:j1,equirect_vert:Q1,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:_g,points_frag:xg,shadow_vert:yg,shadow_frag:vg,sprite_vert:Mg,sprite_frag:bg},bt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},mi={basic:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Pn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Pn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Pn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Pn([bt.points,bt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Pn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Pn([bt.common,bt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Pn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Pn([bt.sprite,bt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Pn([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Pn([bt.lights,bt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};mi.physical={uniforms:Pn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var oa={r:0,b:0,g:0},Cs=new yi,Sg=new xe;function Eg(n,t,e,i,s,r,o){let a=new Yt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1,x=g(v);x===null?d(a,c):x&&x.isColor&&(d(x,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let x=g(y);x&&(x.isCubeTexture||x.mapping===tc)?(h===void 0&&(h=new at(new Ae(1,1,1),new vi({name:"BackgroundCubeMaterial",uniforms:Ir(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(y.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(Cs)),h.material.toneMapped=ve.getTransfer(x.colorSpace)!==De,(u!==x||f!==x.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new Tn(2,2),new vi({name:"BackgroundMaterial",uniforms:Ir(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,y){v.getRGB(oa,nd(n)),i.buffers.color.setClear(oa.r,oa.g,oa.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:_,addToRenderList:m}}function Tg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,I,B,U,O){let $=!1,G=u(U,B,I);r!==G&&(r=G,l(r.object)),$=p(M,U,B,O),$&&g(M,U,B,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,x(M,I,B,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,I,B){let U=B.wireframe===!0,O=i[M.id];O===void 0&&(O={},i[M.id]=O);let $=O[I.id];$===void 0&&($={},O[I.id]=$);let G=$[U];return G===void 0&&(G=f(c()),$[U]=G),G}function f(M){let I=[],B=[],U=[];for(let O=0;O<e;O++)I[O]=0,B[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,I,B,U){let O=r.attributes,$=I.attributes,G=0,Q=B.getAttributes();for(let X in Q)if(Q[X].location>=0){let ft=O[X],St=$[X];if(St===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(St=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(St=M.instanceColor)),ft===void 0||ft.attribute!==St||St&&ft.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(M,I,B,U){let O={},$=I.attributes,G=0,Q=B.getAttributes();for(let X in Q)if(Q[X].location>=0){let ft=$[X];ft===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));let St={};St.attribute=ft,ft&&ft.data&&(St.data=ft.data),O[X]=St,G++}r.attributes=O,r.attributesNum=G,r.index=U}function _(){let M=r.newAttributes;for(let I=0,B=M.length;I<B;I++)M[I]=0}function m(M){d(M,0)}function d(M,I){let B=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;B[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),O[M]!==I&&(n.vertexAttribDivisor(M,I),O[M]=I)}function v(){let M=r.newAttributes,I=r.enabledAttributes;for(let B=0,U=I.length;B<U;B++)I[B]!==M[B]&&(n.disableVertexAttribArray(B),I[B]=0)}function y(M,I,B,U,O,$,G){G===!0?n.vertexAttribIPointer(M,I,B,O,$):n.vertexAttribPointer(M,I,B,U,O,$)}function x(M,I,B,U){_();let O=U.attributes,$=B.getAttributes(),G=I.defaultAttributeValues;for(let Q in $){let X=$[Q];if(X.location>=0){let ot=O[Q];if(ot===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let ft=ot.normalized,St=ot.itemSize,$t=t.get(ot);if($t===void 0)continue;let Ut=$t.buffer,Y=$t.type,ht=$t.bytesPerElement,dt=Y===n.INT||Y===n.UNSIGNED_INT||ot.gpuType===Bh;if(ot.isInterleavedBufferAttribute){let ut=ot.data,zt=ut.stride,Kt=ot.offset;if(ut.isInstancedInterleavedBuffer){for(let Wt=0;Wt<X.locationSize;Wt++)d(X.location+Wt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Wt=0;Wt<X.locationSize;Wt++)m(X.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let Wt=0;Wt<X.locationSize;Wt++)y(X.location+Wt,St/X.locationSize,Y,ft,zt*ht,(Kt+St/X.locationSize*Wt)*ht,dt)}else{if(ot.isInstancedBufferAttribute){for(let ut=0;ut<X.locationSize;ut++)d(X.location+ut,ot.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ut=0;ut<X.locationSize;ut++)m(X.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Ut);for(let ut=0;ut<X.locationSize;ut++)y(X.location+ut,St/X.locationSize,Y,ft,St*ht,St/X.locationSize*ut*ht,dt)}}else if(G!==void 0){let ft=G[Q];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(X.location,ft);break;case 3:n.vertexAttrib3fv(X.location,ft);break;case 4:n.vertexAttrib4fv(X.location,ft);break;default:n.vertexAttrib1fv(X.location,ft)}}}}v()}function A(){C();for(let M in i){let I=i[M];for(let B in I){let U=I[B];for(let O in U)h(U[O].object),delete U[O];delete I[B]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let I=i[M.id];for(let B in I){let U=I[B];for(let O in U)h(U[O].object),delete U[O];delete I[B]}delete i[M.id]}function w(M){for(let I in i){let B=i[I];if(B[M.id]===void 0)continue;let U=B[M.id];for(let O in U)h(U[O].object),delete U[O];delete B[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function wg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Ag(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ai&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===To&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Bi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==_i&&!C)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:A,maxSamples:E}}function Cg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new $n,a=new ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,y=v*4,x=d.clippingState||null;c.value=x,x=h(g,f,y,p);for(let A=0;A!==y;++A)x[A]=e[A];d.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let d=p+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,x=p;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Rg(n){let t=new WeakMap;function e(o,a){return a===Ml?o.mapping=Ar:a===bl&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ml||a===bl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new nh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Da=class extends Ia{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vr=4,ef=[.125,.215,.35,.446,.526,.582],Ls=20,tl=new Da,nf=new Yt,el=null,nl=0,il=0,sl=!1,Ps=(1+Math.sqrt(5))/2,pr=1/Ps,sf=[new L(-Ps,pr,0),new L(Ps,pr,0),new L(-pr,0,Ps),new L(pr,0,Ps),new L(0,Ps,-pr),new L(0,Ps,pr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(el,nl,il),this._renderer.xr.enabled=sl,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),el=this._renderer.getRenderTarget(),nl=this._renderer.getActiveCubeFace(),il=this._renderer.getActiveMipmapLevel(),sl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:To,format:ai,colorSpace:kr,depthBuffer:!1},s=rf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Ig(r,t,e)}return s}_compileMaterial(t){let e=new at(this._lodPlanes[0],t);this._renderer.compile(e,tl)}_sceneToCubeUV(t,e,i,s){let a=new En(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(nf),h.toneMapping=hs,h.autoClear=!1;let p=new tn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new at(new Ae,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(nf),_=!0);for(let d=0;d<6;d++){let v=d%3;v===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):v===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let y=this._cubeSize;aa(s,v*y,d>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ar||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new at(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;aa(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,tl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sf[(s-r-1)%sf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new at(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ls-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ls;m>Ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ls}`);let d=[],v=0;for(let w=0;w<Ls;++w){let C=w/_,b=Math.exp(-C*C/2);d.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<d.length;w++)d[w]=d[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let x=this._sizeLods[s],A=3*x*(s>y-vr?s-y+vr:0),E=4*(this._cubeSize-x);aa(e,A,E,3*x,2*x),c.setRenderTarget(e),c.render(u,tl)}};function Pg(n){let t=[],e=[],i=[],s=n,r=n-vr+1+ef.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-vr?c=ef[o-n+vr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,d=1,v=new Float32Array(_*g*p),y=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,C=E>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(b,_*g*E),y.set(f,m*g*E);let M=[E,E,E,E,E,E];x.set(M,d*g*E)}let A=new He;A.setAttribute("position",new Ye(v,_)),A.setAttribute("uv",new Ye(y,m)),A.setAttribute("faceIndex",new Ye(x,d)),t.push(A),s>vr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function rf(n,t,e){let i=new Hi(n,t,e);return i.texture.mapping=tc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function aa(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Ig(n,t,e){let i=new Float32Array(Ls),s=new L(0,1,0);return new vi({name:"SphericalGaussianBlur",defines:{n:Ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function of(){return new vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function af(){return new vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function $h(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lg(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ml||c===bl,h=c===Ar||c===Cr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Lr(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Lr(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Dg(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ro("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ng(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],n.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let v=p.array;_=p.version;for(let y=0,x=v.length;y<x;y+=3){let A=v[y+0],E=v[y+1],w=v[y+2];f.push(A,E,E,w,w,A)}}else if(g!==void 0){let v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let A=y+0,E=y+1,w=y+2;f.push(A,E,E,w,w,A)}}else return;let m=new(td(f)?Pa:Ra)(f,1);m.version=_;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ug(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function l(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,f*o,g),e.update(p,i,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,i,1)}function u(f,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,_,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*_[v];e.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Og(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Fg(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*A*4*u),w=new Ca(E,x,A,u);w.type=_i,w.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let I=m[M],B=d[M],U=v[M],O=x*A*4*M;for(let $=0;$<I.count;$++){let G=$*C;p===!0&&(s.fromBufferAttribute(I,$),E[O+G+0]=s.x,E[O+G+1]=s.y,E[O+G+2]=s.z,E[O+G+3]=0),g===!0&&(s.fromBufferAttribute(B,$),E[O+G+4]=s.x,E[O+G+5]=s.y,E[O+G+6]=s.z,E[O+G+7]=0),_===!0&&(s.fromBufferAttribute(U,$),E[O+G+8]=s.x,E[O+G+9]=s.y,E[O+G+10]=s.z,E[O+G+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new nt(x,A)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Bg(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Na=class extends On{constructor(t,e,i,s,r,o,a,c,l,h=Sr){if(h!==Sr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sr&&(i=Us),i===void 0&&h===Pr&&(i=Rr),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qn,this.minFilter=c!==void 0?c:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new On,cf=new Na(1,1),rd=new Ca,od=new th,ad=new La,lf=[],hf=[],uf=new Float32Array(16),ff=new Float32Array(9),df=new Float32Array(4);function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function on(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function an(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nc(n,t){let e=hf[t];e===void 0&&(e=new Int32Array(t),hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2fv(this.addr,t),an(e,t)}}function zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;n.uniform3fv(this.addr,t),an(e,t)}}function Vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4fv(this.addr,t),an(e,t)}}function Gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;df.set(i),n.uniformMatrix2fv(this.addr,!1,df),an(e,i)}}function Wg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),an(e,i)}}function Xg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(on(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,i))return;uf.set(i),n.uniformMatrix4fv(this.addr,!1,uf),an(e,i)}}function $g(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2iv(this.addr,t),an(e,t)}}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3iv(this.addr,t),an(e,t)}}function Yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4iv(this.addr,t),an(e,t)}}function Jg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;n.uniform2uiv(this.addr,t),an(e,t)}}function jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;n.uniform3uiv(this.addr,t),an(e,t)}}function Qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;n.uniform4uiv(this.addr,t),an(e,t)}}function t2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=Qf,r=cf):r=sd,e.setTexture2D(t||r,s)}function e2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||od,s)}function n2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ad,s)}function i2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||rd,s)}function s2(n){switch(n){case 5126:return kg;case 35664:return Hg;case 35665:return zg;case 35666:return Vg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return $g;case 35667:case 35671:return qg;case 35668:case 35672:return Zg;case 35669:case 35673:return Yg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function r2(n,t){n.uniform1fv(this.addr,t)}function o2(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function a2(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function c2(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function l2(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function h2(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function u2(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function f2(n,t){n.uniform1iv(this.addr,t)}function d2(n,t){n.uniform2iv(this.addr,t)}function p2(n,t){n.uniform3iv(this.addr,t)}function m2(n,t){n.uniform4iv(this.addr,t)}function g2(n,t){n.uniform1uiv(this.addr,t)}function _2(n,t){n.uniform2uiv(this.addr,t)}function x2(n,t){n.uniform3uiv(this.addr,t)}function y2(n,t){n.uniform4uiv(this.addr,t)}function v2(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||sd,r[o])}function M2(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||od,r[o])}function b2(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ad,r[o])}function S2(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||rd,r[o])}function E2(n){switch(n){case 5126:return r2;case 35664:return o2;case 35665:return a2;case 35666:return c2;case 35674:return l2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return d2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return _2;case 36295:return x2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return S2}}var ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=s2(e.type)}},sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E2(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rl=/(\w+)(\])?(\[|\.)?/g;function pf(n,t){n.seq.push(t),n.map[t.id]=t}function T2(n,t,e){let i=n.name,s=i.length;for(rl.lastIndex=0;;){let r=rl.exec(i),o=rl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){pf(e,l===void 0?new ih(a,n,t):new sh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new rh(a),pf(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);T2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function mf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w2=37297,A2=0;function C2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var gf=new ie;function R2(n){ve._getMatrix(gf,ve.workingColorSpace,n);let t=`mat3( ${gf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case ec:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _f(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+C2(n.getShaderSource(t),o)}else return s}function P2(n,t){let e=R2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I2(n,t){let e;switch(t){case V0:e="Linear";break;case G0:e="Reinhard";break;case W0:e="Cineon";break;case X0:e="ACESFilmic";break;case q0:e="AgX";break;case Fh:e="Neutral";break;case $0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ca=new L;function L2(){ve.getLuminanceCoefficients(ca);let n=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function N2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function U2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function oo(n){return n!==""}function xf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(n){return n.replace(O2,B2)}var F2=new Map;function B2(n,t){let e=ae[t];if(e===void 0){let i=F2.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return oh(e)}var k2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vf(n){return n.replace(k2,H2)}function H2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function z2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===M0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function V2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Cr:t="ENVMAP_TYPE_CUBE";break;case tc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function G2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function W2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zf:t="ENVMAP_BLENDING_MULTIPLY";break;case H0:t="ENVMAP_BLENDING_MIX";break;case z0:t="ENVMAP_BLENDING_ADD";break}return t}function X2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=z2(e),l=V2(e),h=G2(e),u=W2(e),f=X2(e),p=D2(e),g=N2(r),_=s.createProgram(),m,d,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oo).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(oo).join(`
`),d.length>0&&(d+=`
`)):(m=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),d=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?ae.tonemapping_pars_fragment:"",e.toneMapping!==hs?I2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,P2("linearToOutputTexel",e.outputColorSpace),L2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oo).join(`
`)),o=oh(o),o=xf(o,e),o=yf(o,e),a=oh(a),a=xf(a,e),a=yf(a,e),o=vf(o),a=vf(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,x=v+d+a,A=mf(s,s.VERTEX_SHADER,y),E=mf(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(E).trim(),$=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,A,E);else{let Q=_f(s,A,"vertex"),X=_f(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+Q+`
`+X)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||O==="")&&(G=!1);G&&(I.diagnostics={runnable:$,programLog:B,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:d}})}s.deleteShader(A),s.deleteShader(E),C=new Tr(s,_),b=U2(s,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,w2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var q2=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=q2++,this.code=t,this.usedTimes=0}};function Z2(n,t,e,i,s,r,o){let a=new go,c=new ah,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,I,B,U){let O=B.fog,$=U.geometry,G=b.isMeshStandardMaterial?B.environment:null,Q=(b.isMeshStandardMaterial?e:t).get(b.envMap||G),X=Q&&Q.mapping===tc?Q.image.height:null,ot=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=ft!==void 0?ft.length:0,$t=0;$.morphAttributes.position!==void 0&&($t=1),$.morphAttributes.normal!==void 0&&($t=2),$.morphAttributes.color!==void 0&&($t=3);let Ut,Y,ht,dt;if(ot){let _e=mi[ot];Ut=_e.vertexShader,Y=_e.fragmentShader}else Ut=b.vertexShader,Y=b.fragmentShader,c.update(b),ht=c.getVertexShaderID(b),dt=c.getFragmentShaderID(b);let ut=n.getRenderTarget(),zt=n.state.buffers.depth.getReversed(),Kt=U.isInstancedMesh===!0,Wt=U.isBatchedMesh===!0,re=!!b.map,j=!!b.matcap,ct=!!Q,D=!!b.aoMap,Ft=!!b.lightMap,lt=!!b.bumpMap,Dt=!!b.normalMap,_t=!!b.displacementMap,qt=!!b.emissiveMap,Ct=!!b.metalnessMap,R=!!b.roughnessMap,S=b.anisotropy>0,W=b.clearcoat>0,K=b.dispersion>0,rt=b.iridescence>0,tt=b.sheen>0,kt=b.transmission>0,xt=S&&!!b.anisotropyMap,Rt=W&&!!b.clearcoatMap,oe=W&&!!b.clearcoatNormalMap,pt=W&&!!b.clearcoatRoughnessMap,Ot=rt&&!!b.iridescenceMap,jt=rt&&!!b.iridescenceThicknessMap,Jt=tt&&!!b.sheenColorMap,Pt=tt&&!!b.sheenRoughnessMap,fe=!!b.specularMap,Xt=!!b.specularColorMap,Se=!!b.specularIntensityMap,k=kt&&!!b.transmissionMap,Et=kt&&!!b.thicknessMap,J=!!b.gradientMap,et=!!b.alphaMap,At=b.alphaTest>0,vt=!!b.alphaHash,Zt=!!b.extensions,Re=hs;b.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Re=n.toneMapping);let un={shaderID:ot,shaderType:b.type,shaderName:b.name,vertexShader:Ut,fragmentShader:Y,defines:b.defines,customVertexShaderID:ht,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Wt,batchingColor:Wt&&U._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&U.instanceColor!==null,instancingMorph:Kt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:kr,alphaToCoverage:!!b.alphaToCoverage,map:re,matcap:j,envMap:ct,envMapMode:ct&&Q.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:Ft,bumpMap:lt,normalMap:Dt,displacementMap:f&&_t,emissiveMap:qt,normalMapObjectSpace:Dt&&b.normalMapType===K0,normalMapTangentSpace:Dt&&b.normalMapType===jf,metalnessMap:Ct,roughnessMap:R,anisotropy:S,anisotropyMap:xt,clearcoat:W,clearcoatMap:Rt,clearcoatNormalMap:oe,clearcoatRoughnessMap:pt,dispersion:K,iridescence:rt,iridescenceMap:Ot,iridescenceThicknessMap:jt,sheen:tt,sheenColorMap:Jt,sheenRoughnessMap:Pt,specularMap:fe,specularColorMap:Xt,specularIntensityMap:Se,transmission:kt,transmissionMap:k,thicknessMap:Et,gradientMap:J,opaque:b.transparent===!1&&b.blending===br&&b.alphaToCoverage===!1,alphaMap:et,alphaTest:At,alphaHash:vt,combine:b.combine,mapUv:re&&_(b.map.channel),aoMapUv:D&&_(b.aoMap.channel),lightMapUv:Ft&&_(b.lightMap.channel),bumpMapUv:lt&&_(b.bumpMap.channel),normalMapUv:Dt&&_(b.normalMap.channel),displacementMapUv:_t&&_(b.displacementMap.channel),emissiveMapUv:qt&&_(b.emissiveMap.channel),metalnessMapUv:Ct&&_(b.metalnessMap.channel),roughnessMapUv:R&&_(b.roughnessMap.channel),anisotropyMapUv:xt&&_(b.anisotropyMap.channel),clearcoatMapUv:Rt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&_(b.sheenRoughnessMap.channel),specularMapUv:fe&&_(b.specularMap.channel),specularColorMapUv:Xt&&_(b.specularColorMap.channel),specularIntensityMapUv:Se&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:Et&&_(b.thicknessMap.channel),alphaMapUv:et&&_(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Dt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!$.attributes.uv&&(re||et),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:U.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:$t,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:re&&b.map.isVideoTexture===!0&&ve.getTransfer(b.map.colorSpace)===De,decodeVideoTextureEmissive:qt&&b.emissiveMap.isVideoTexture===!0&&ve.getTransfer(b.emissiveMap.colorSpace)===De,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===Qe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||Wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return un.vertexUv1s=l.has(1),un.vertexUv2s=l.has(2),un.vertexUv3s=l.has(3),l.clear(),un}function d(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)M.push(I),M.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(v(M,b),y(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function y(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],I;if(M){let B=mi[M];I=Bp.clone(B.uniforms)}else I=b.uniforms;return I}function A(b,M){let I;for(let B=0,U=h.length;B<U;B++){let O=h[B];if(O.cacheKey===M){I=O,++I.usedTimes;break}}return I===void 0&&(I=new $2(n,M,b,r),h.push(I)),I}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:C}}function Y2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function J2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,p,g,_,m){let d=n[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function a(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,g,_,m){let d=o(u,f,p,g,_,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||J2),i.length>1&&i.sort(f||bf),s.length>1&&s.sort(f||bf)}function h(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function K2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Sf,n.set(i,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function j2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Q2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var t_=0;function e_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function n_(n){let t=new j2,e=Q2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new xe,o=new xe;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,v=0,y=0,x=0,A=0,E=0,w=0;l.sort(e_);for(let b=0,M=l.length;b<M;b++){let I=l[b],B=I.color,U=I.intensity,O=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*U,u+=B.g*U,f+=B.b*U;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],U);w++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=I.shadow.matrix,v++}i.directional[p]=G,p++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(B).multiplyScalar(U),G.distance=O,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[_]=G;let Q=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,Q.updateMatrices(I),I.castShadow&&E++),i.spotLightMatrix[_]=Q.matrix,I.castShadow){let X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[_]=X,i.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(B).multiplyScalar(U),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Q=I.shadow,X=e.get(I);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(U),G.groundColor.copy(I.groundColor).multiplyScalar(U),i.hemi[d]=G,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==A||C.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=w,C.directionalLength=p,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=A,C.numLightProbes=w,i.version=t_++)}function c(l,h){let u=0,f=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let d=0,v=l.length;d<v;d++){let y=l[d];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Ef(n){let t=new n_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function i_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ef(n),t.set(s,[a])):r>=o.length?(a=new Ef(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var lh=class extends Vi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hh=class extends Vi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o_(n,t,e){let i=new _o,s=new nt,r=new nt,o=new Ne,a=new lh({depthPacking:J0}),c=new hh,l={},h=e.maxTextureSize,u={[fs]:Qe,[Qe]:fs,[Oe]:Oe},f=new vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new He;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(E,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ls),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=d!==Ui&&this.type===Ui,O=d===Ui&&this.type!==Ui;for(let $=0,G=E.length;$<G;$++){let Q=E[$],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ot=X.getFrameExtents();if(s.multiply(ot),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,X.mapSize.y=r.y)),X.map===null||U===!0||O===!0){let St=this.type!==Ui?{minFilter:qn,magFilter:qn}:{};X.map!==null&&X.map.dispose(),X.map=new Hi(s.x,s.y,St),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let ft=X.getViewportCount();for(let St=0;St<ft;St++){let $t=X.getViewport(St);o.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),B.viewport(o),X.updateMatrices(Q,St),i=X.getFrustum(),x(w,C,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Ui&&v(X,C),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,I)};function v(E,w){let C=t.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(w,null,C,f,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(w,null,C,p,_,null)}function y(E,w,C,b){let M=null,I=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let B=M.uuid,U=w.uuid,O=l[B];O===void 0&&(O={},l[B]=O);let $=O[U];$===void 0&&($=M.clone(),O[U]=$,w.addEventListener("dispose",A)),M=$}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Ui?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:u[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=C}return M}function x(E,w,C,b,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Ui)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let U=t.update(E),O=E.material;if(Array.isArray(O)){let $=U.groups;for(let G=0,Q=$.length;G<Q;G++){let X=$[G],ot=O[X.materialIndex];if(ot&&ot.visible){let ft=y(E,ot,b,M);E.onBeforeShadow(n,E,w,C,U,ft,X),n.renderBufferDirect(C,null,U,ft,E,X),E.onAfterShadow(n,E,w,C,U,ft,X)}}}else if(O.visible){let $=y(E,O,b,M);E.onBeforeShadow(n,E,w,C,U,$,null),n.renderBufferDirect(C,null,U,$,E,null),E.onAfterShadow(n,E,w,C,U,$,null)}}let B=E.children;for(let U=0,O=B.length;U<O;U++)x(B[U],w,C,b,M)}function A(E){E.target.removeEventListener("dispose",A);for(let C in l){let b=l[C],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var a_={[pl]:ml,[gl]:yl,[_l]:vl,[wr]:xl,[ml]:pl,[yl]:gl,[vl]:_l,[xl]:wr};function c_(n,t){function e(){let k=!1,Et=new Ne,J=null,et=new Ne(0,0,0,0);return{setMask:function(At){J!==At&&!k&&(n.colorMask(At,At,At,At),J=At)},setLocked:function(At){k=At},setClear:function(At,vt,Zt,Re,un){un===!0&&(At*=Re,vt*=Re,Zt*=Re),Et.set(At,vt,Zt,Re),et.equals(Et)===!1&&(n.clearColor(At,vt,Zt,Re),et.copy(Et))},reset:function(){k=!1,J=null,et.set(-1,0,0,0)}}}function i(){let k=!1,Et=!1,J=null,et=null,At=null;return{setReversed:function(vt){if(Et!==vt){let Zt=t.get("EXT_clip_control");Et?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let Re=At;At=null,this.setClear(Re)}Et=vt},getReversed:function(){return Et},setTest:function(vt){vt?ut(n.DEPTH_TEST):zt(n.DEPTH_TEST)},setMask:function(vt){J!==vt&&!k&&(n.depthMask(vt),J=vt)},setFunc:function(vt){if(Et&&(vt=a_[vt]),et!==vt){switch(vt){case pl:n.depthFunc(n.NEVER);break;case ml:n.depthFunc(n.ALWAYS);break;case gl:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case _l:n.depthFunc(n.EQUAL);break;case xl:n.depthFunc(n.GEQUAL);break;case yl:n.depthFunc(n.GREATER);break;case vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=vt}},setLocked:function(vt){k=vt},setClear:function(vt){At!==vt&&(Et&&(vt=1-vt),n.clearDepth(vt),At=vt)},reset:function(){k=!1,J=null,et=null,At=null,Et=!1}}}function s(){let k=!1,Et=null,J=null,et=null,At=null,vt=null,Zt=null,Re=null,un=null;return{setTest:function(_e){k||(_e?ut(n.STENCIL_TEST):zt(n.STENCIL_TEST))},setMask:function(_e){Et!==_e&&!k&&(n.stencilMask(_e),Et=_e)},setFunc:function(_e,zn,ei){(J!==_e||et!==zn||At!==ei)&&(n.stencilFunc(_e,zn,ei),J=_e,et=zn,At=ei)},setOp:function(_e,zn,ei){(vt!==_e||Zt!==zn||Re!==ei)&&(n.stencilOp(_e,zn,ei),vt=_e,Zt=zn,Re=ei)},setLocked:function(_e){k=_e},setClear:function(_e){un!==_e&&(n.clearStencil(_e),un=_e)},reset:function(){k=!1,Et=null,J=null,et=null,At=null,vt=null,Zt=null,Re=null,un=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,v=null,y=null,x=null,A=null,E=null,w=new Yt(0,0,0),C=0,b=!1,M=null,I=null,B=null,U=null,O=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=Q>=2);let ot=null,ft={},St=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),Ut=new Ne().fromArray(St),Y=new Ne().fromArray($t);function ht(k,Et,J,et){let At=new Uint8Array(4),vt=n.createTexture();n.bindTexture(k,vt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<J;Zt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,At):n.texImage2D(Et+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,At);return vt}let dt={};dt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(wr),lt(!1),Dt(wu),ut(n.CULL_FACE),D(ls);function ut(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function zt(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Kt(k,Et){return u[k]!==Et?(n.bindFramebuffer(k,Et),u[k]=Et,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Et),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Wt(k,Et){let J=p,et=!1;if(k){J=f.get(Et),J===void 0&&(J=[],f.set(Et,J));let At=k.textures;if(J.length!==At.length||J[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Zt=At.length;vt<Zt;vt++)J[vt]=n.COLOR_ATTACHMENT0+vt;J.length=At.length,et=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,et=!0);et&&n.drawBuffers(J)}function re(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let j={[Is]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};j[T0]=n.MIN,j[w0]=n.MAX;let ct={[A0]:n.ZERO,[C0]:n.ONE,[R0]:n.SRC_COLOR,[fl]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[D0]:n.DST_COLOR,[I0]:n.DST_ALPHA,[P0]:n.ONE_MINUS_SRC_COLOR,[dl]:n.ONE_MINUS_SRC_ALPHA,[N0]:n.ONE_MINUS_DST_COLOR,[L0]:n.ONE_MINUS_DST_ALPHA,[O0]:n.CONSTANT_COLOR,[F0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function D(k,Et,J,et,At,vt,Zt,Re,un,_e){if(k===ls){_===!0&&(zt(n.BLEND),_=!1);return}if(_===!1&&(ut(n.BLEND),_=!0),k!==b0){if(k!==m||_e!==b){if((d!==Is||x!==Is)&&(n.blendEquation(n.FUNC_ADD),d=Is,x=Is),_e)switch(k){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ds:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ds:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,A=null,E=null,w.set(0,0,0),C=0,m=k,b=_e}return}At=At||Et,vt=vt||J,Zt=Zt||et,(Et!==d||At!==x)&&(n.blendEquationSeparate(j[Et],j[At]),d=Et,x=At),(J!==v||et!==y||vt!==A||Zt!==E)&&(n.blendFuncSeparate(ct[J],ct[et],ct[vt],ct[Zt]),v=J,y=et,A=vt,E=Zt),(Re.equals(w)===!1||un!==C)&&(n.blendColor(Re.r,Re.g,Re.b,un),w.copy(Re),C=un),m=k,b=!1}function Ft(k,Et){k.side===Oe?zt(n.CULL_FACE):ut(n.CULL_FACE);let J=k.side===Qe;Et&&(J=!J),lt(J),k.blending===br&&k.transparent===!1?D(ls):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let et=k.stencilWrite;a.setTest(et),et&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),qt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function lt(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function Dt(k){k!==y0?(ut(n.CULL_FACE),k!==I&&(k===wu?n.cullFace(n.BACK):k===v0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):zt(n.CULL_FACE),I=k}function _t(k){k!==B&&(G&&n.lineWidth(k),B=k)}function qt(k,Et,J){k?(ut(n.POLYGON_OFFSET_FILL),(U!==Et||O!==J)&&(n.polygonOffset(Et,J),U=Et,O=J)):zt(n.POLYGON_OFFSET_FILL)}function Ct(k){k?ut(n.SCISSOR_TEST):zt(n.SCISSOR_TEST)}function R(k){k===void 0&&(k=n.TEXTURE0+$-1),ot!==k&&(n.activeTexture(k),ot=k)}function S(k,Et,J){J===void 0&&(ot===null?J=n.TEXTURE0+$-1:J=ot);let et=ft[J];et===void 0&&(et={type:void 0,texture:void 0},ft[J]=et),(et.type!==k||et.texture!==Et)&&(ot!==J&&(n.activeTexture(J),ot=J),n.bindTexture(k,Et||dt[k]),et.type=k,et.texture=Et)}function W(){let k=ft[ot];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function jt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(k){Ut.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Ut.copy(k))}function Pt(k){Y.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function fe(k,Et){let J=l.get(Et);J===void 0&&(J=new WeakMap,l.set(Et,J));let et=J.get(k);et===void 0&&(et=n.getUniformBlockIndex(Et,k.name),J.set(k,et))}function Xt(k,Et){let et=l.get(Et).get(k);c.get(Et)!==et&&(n.uniformBlockBinding(Et,et,k.__bindingPointIndex),c.set(Et,et))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,ft={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,v=null,y=null,x=null,A=null,E=null,w=new Yt(0,0,0),C=0,b=!1,M=null,I=null,B=null,U=null,O=null,Ut.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:zt,bindFramebuffer:Kt,drawBuffers:Wt,useProgram:re,setBlending:D,setMaterial:Ft,setFlipSided:lt,setCullFace:Dt,setLineWidth:_t,setPolygonOffset:qt,setScissorTest:Ct,activeTexture:R,bindTexture:S,unbindTexture:W,compressedTexImage2D:K,compressedTexImage3D:rt,texImage2D:Ot,texImage3D:jt,updateUBOMapping:fe,uniformBlockBinding:Xt,texStorage2D:oe,texStorage3D:pt,texSubImage2D:tt,texSubImage3D:kt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Rt,scissor:Jt,viewport:Pt,reset:Se}}function Tf(n,t,e,i){let s=l_(i);switch(e){case $f:return n*t;case Zf:return n*t;case Yf:return n*t*2;case zh:return n*t/s.components*s.byteLength;case Vh:return n*t/s.components*s.byteLength;case Jf:return n*t*2/s.components*s.byteLength;case Gh:return n*t*2/s.components*s.byteLength;case qf:return n*t*3/s.components*s.byteLength;case ai:return n*t*4/s.components*s.byteLength;case Wh:return n*t*4/s.components*s.byteLength;case ya:case va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:case Al:return Math.max(n,16)*Math.max(t,8)/4;case El:case wl:return Math.max(n,8)*Math.max(t,8)/2;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sa:case Xl:case $l:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Kf:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zl:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l_(n){switch(n){case Bi:case Gf:return{byteLength:1,components:1};case po:case Wf:case To:return{byteLength:2,components:1};case kh:case Hh:return{byteLength:2,components:4};case Us:case Bh:case _i:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function h_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):wa("canvas")}function _(R,S,W){let K=1,rt=Ct(R);if((rt.width>W||rt.height>W)&&(K=W/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let tt=Math.floor(K*rt.width),kt=Math.floor(K*rt.height);u===void 0&&(u=g(tt,kt));let xt=S?g(tt,kt):u;return xt.width=tt,xt.height=kt,xt.getContext("2d").drawImage(R,0,0,tt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+kt+")."),xt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,S,W,K,rt=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let tt=S;if(S===n.RED&&(W===n.FLOAT&&(tt=n.R32F),W===n.HALF_FLOAT&&(tt=n.R16F),W===n.UNSIGNED_BYTE&&(tt=n.R8)),S===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.R8UI),W===n.UNSIGNED_SHORT&&(tt=n.R16UI),W===n.UNSIGNED_INT&&(tt=n.R32UI),W===n.BYTE&&(tt=n.R8I),W===n.SHORT&&(tt=n.R16I),W===n.INT&&(tt=n.R32I)),S===n.RG&&(W===n.FLOAT&&(tt=n.RG32F),W===n.HALF_FLOAT&&(tt=n.RG16F),W===n.UNSIGNED_BYTE&&(tt=n.RG8)),S===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RG8UI),W===n.UNSIGNED_SHORT&&(tt=n.RG16UI),W===n.UNSIGNED_INT&&(tt=n.RG32UI),W===n.BYTE&&(tt=n.RG8I),W===n.SHORT&&(tt=n.RG16I),W===n.INT&&(tt=n.RG32I)),S===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),W===n.UNSIGNED_INT&&(tt=n.RGB32UI),W===n.BYTE&&(tt=n.RGB8I),W===n.SHORT&&(tt=n.RGB16I),W===n.INT&&(tt=n.RGB32I)),S===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),W===n.UNSIGNED_INT&&(tt=n.RGBA32UI),W===n.BYTE&&(tt=n.RGBA8I),W===n.SHORT&&(tt=n.RGBA16I),W===n.INT&&(tt=n.RGBA32I)),S===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),S===n.RGBA){let kt=rt?ec:ve.getTransfer(K);W===n.FLOAT&&(tt=n.RGBA32F),W===n.HALF_FLOAT&&(tt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(tt=kt===De?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,S){let W;return R?S===null||S===Us||S===Rr?W=n.DEPTH24_STENCIL8:S===_i?W=n.DEPTH32F_STENCIL8:S===po&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Us||S===Rr?W=n.DEPTH_COMPONENT24:S===_i?W=n.DEPTH_COMPONENT32F:S===po&&(W=n.DEPTH_COMPONENT16),W}function A(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==qn&&R.minFilter!==gi?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function E(R){let S=R.target;S.removeEventListener("dispose",E),C(S),S.isVideoTexture&&h.delete(S)}function w(R){let S=R.target;S.removeEventListener("dispose",w),M(S)}function C(R){let S=i.get(R);if(S.__webglInit===void 0)return;let W=R.source,K=f.get(W);if(K){let rt=K[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(R),Object.keys(K).length===0&&f.delete(W)}i.remove(R)}function b(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let W=R.source,K=f.get(W);delete K[S.__cacheKey],o.memory.textures--}function M(R){let S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let rt=0;rt<S.__webglFramebuffer[K].length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[K][rt]);else n.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)n.deleteFramebuffer(S.__webglFramebuffer[K]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=R.textures;for(let K=0,rt=W.length;K<rt;K++){let tt=i.get(W[K]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(W[K])}i.remove(R)}let I=0;function B(){I=0}function U(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function O(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function $(R,S){let W=i.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,R,S);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+S)}function G(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Y(W,R,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+S)}function Q(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){Y(W,R,S);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+S)}function X(R,S){let W=i.get(R);if(R.version>0&&W.__version!==R.version){ht(W,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+S)}let ot={[fo]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},ft={[qn]:n.NEAREST,[Z0]:n.NEAREST_MIPMAP_NEAREST,[Vo]:n.NEAREST_MIPMAP_LINEAR,[gi]:n.LINEAR,[Lc]:n.LINEAR_MIPMAP_NEAREST,[Ns]:n.LINEAR_MIPMAP_LINEAR},St={[j0]:n.NEVER,[sp]:n.ALWAYS,[Q0]:n.LESS,[Qf]:n.LEQUAL,[tp]:n.EQUAL,[ip]:n.GEQUAL,[ep]:n.GREATER,[np]:n.NOTEQUAL};function $t(R,S){if(S.type===_i&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gi||S.magFilter===Lc||S.magFilter===Vo||S.magFilter===Ns||S.minFilter===gi||S.minFilter===Lc||S.minFilter===Vo||S.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ot[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ot[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ot[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ft[S.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qn||S.minFilter!==Vo&&S.minFilter!==Ns||S.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ut(R,S){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E));let K=S.source,rt=f.get(K);rt===void 0&&(rt={},f.set(K,rt));let tt=O(S);if(tt!==R.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[tt].usedTimes++;let kt=rt[R.__cacheKey];kt!==void 0&&(rt[R.__cacheKey].usedTimes--,kt.usedTimes===0&&b(S)),R.__cacheKey=tt,R.__webglTexture=rt[tt].texture}return W}function Y(R,S,W){let K=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=n.TEXTURE_3D);let rt=Ut(R,S),tt=S.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+W);let kt=i.get(tt);if(tt.version!==kt.__version||rt===!0){e.activeTexture(n.TEXTURE0+W);let xt=ve.getPrimaries(ve.workingColorSpace),Rt=S.colorSpace===as?null:ve.getPrimaries(S.colorSpace),oe=S.colorSpace===as||xt===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let pt=_(S.image,!1,s.maxTextureSize);pt=qt(S,pt);let Ot=r.convert(S.format,S.colorSpace),jt=r.convert(S.type),Jt=y(S.internalFormat,Ot,jt,S.colorSpace,S.isVideoTexture);$t(K,S);let Pt,fe=S.mipmaps,Xt=S.isVideoTexture!==!0,Se=kt.__version===void 0||rt===!0,k=tt.dataReady,Et=A(S,pt);if(S.isDepthTexture)Jt=x(S.format===Pr,S.type),Se&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,Jt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Jt,pt.width,pt.height,0,Ot,jt,null));else if(S.isDataTexture)if(fe.length>0){Xt&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,Jt,fe[0].width,fe[0].height);for(let J=0,et=fe.length;J<et;J++)Pt=fe[J],Xt?k&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Ot,jt,Pt.data):e.texImage2D(n.TEXTURE_2D,J,Jt,Pt.width,Pt.height,0,Ot,jt,Pt.data);S.generateMipmaps=!1}else Xt?(Se&&e.texStorage2D(n.TEXTURE_2D,Et,Jt,pt.width,pt.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt.width,pt.height,Ot,jt,pt.data)):e.texImage2D(n.TEXTURE_2D,0,Jt,pt.width,pt.height,0,Ot,jt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Jt,fe[0].width,fe[0].height,pt.depth);for(let J=0,et=fe.length;J<et;J++)if(Pt=fe[J],S.format!==ai)if(Ot!==null)if(Xt){if(k)if(S.layerUpdates.size>0){let At=Tf(Pt.width,Pt.height,S.format,S.type);for(let vt of S.layerUpdates){let Zt=Pt.data.subarray(vt*At/Pt.data.BYTES_PER_ELEMENT,(vt+1)*At/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,vt,Pt.width,Pt.height,1,Ot,Zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,pt.depth,Ot,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Jt,Pt.width,Pt.height,pt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Pt.width,Pt.height,pt.depth,Ot,jt,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,Jt,Pt.width,Pt.height,pt.depth,0,Ot,jt,Pt.data)}else{Xt&&Se&&e.texStorage2D(n.TEXTURE_2D,Et,Jt,fe[0].width,fe[0].height);for(let J=0,et=fe.length;J<et;J++)Pt=fe[J],S.format!==ai?Ot!==null?Xt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Ot,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,Jt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?k&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Pt.width,Pt.height,Ot,jt,Pt.data):e.texImage2D(n.TEXTURE_2D,J,Jt,Pt.width,Pt.height,0,Ot,jt,Pt.data)}else if(S.isDataArrayTexture)if(Xt){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Jt,pt.width,pt.height,pt.depth),k)if(S.layerUpdates.size>0){let J=Tf(pt.width,pt.height,S.format,S.type);for(let et of S.layerUpdates){let At=pt.data.subarray(et*J/pt.data.BYTES_PER_ELEMENT,(et+1)*J/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,pt.width,pt.height,1,Ot,jt,At)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ot,jt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Jt,pt.width,pt.height,pt.depth,0,Ot,jt,pt.data);else if(S.isData3DTexture)Xt?(Se&&e.texStorage3D(n.TEXTURE_3D,Et,Jt,pt.width,pt.height,pt.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ot,jt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Jt,pt.width,pt.height,pt.depth,0,Ot,jt,pt.data);else if(S.isFramebufferTexture){if(Se)if(Xt)e.texStorage2D(n.TEXTURE_2D,Et,Jt,pt.width,pt.height);else{let J=pt.width,et=pt.height;for(let At=0;At<Et;At++)e.texImage2D(n.TEXTURE_2D,At,Jt,J,et,0,Ot,jt,null),J>>=1,et>>=1}}else if(fe.length>0){if(Xt&&Se){let J=Ct(fe[0]);e.texStorage2D(n.TEXTURE_2D,Et,Jt,J.width,J.height)}for(let J=0,et=fe.length;J<et;J++)Pt=fe[J],Xt?k&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Ot,jt,Pt):e.texImage2D(n.TEXTURE_2D,J,Jt,Ot,jt,Pt);S.generateMipmaps=!1}else if(Xt){if(Se){let J=Ct(pt);e.texStorage2D(n.TEXTURE_2D,Et,Jt,J.width,J.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ot,jt,pt)}else e.texImage2D(n.TEXTURE_2D,0,Jt,Ot,jt,pt);m(S)&&d(K),kt.__version=tt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ht(R,S,W){if(S.image.length!==6)return;let K=Ut(R,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+W);let tt=i.get(rt);if(rt.version!==tt.__version||K===!0){e.activeTexture(n.TEXTURE0+W);let kt=ve.getPrimaries(ve.workingColorSpace),xt=S.colorSpace===as?null:ve.getPrimaries(S.colorSpace),Rt=S.colorSpace===as||kt===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let oe=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Ot=[];for(let et=0;et<6;et++)!oe&&!pt?Ot[et]=_(S.image[et],!0,s.maxCubemapSize):Ot[et]=pt?S.image[et].image:S.image[et],Ot[et]=qt(S,Ot[et]);let jt=Ot[0],Jt=r.convert(S.format,S.colorSpace),Pt=r.convert(S.type),fe=y(S.internalFormat,Jt,Pt,S.colorSpace),Xt=S.isVideoTexture!==!0,Se=tt.__version===void 0||K===!0,k=rt.dataReady,Et=A(S,jt);$t(n.TEXTURE_CUBE_MAP,S);let J;if(oe){Xt&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,fe,jt.width,jt.height);for(let et=0;et<6;et++){J=Ot[et].mipmaps;for(let At=0;At<J.length;At++){let vt=J[At];S.format!==ai?Jt!==null?Xt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,vt.width,vt.height,Jt,vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,fe,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,vt.width,vt.height,Jt,Pt,vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,fe,vt.width,vt.height,0,Jt,Pt,vt.data)}}}else{if(J=S.mipmaps,Xt&&Se){J.length>0&&Et++;let et=Ct(Ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,fe,et.width,et.height)}for(let et=0;et<6;et++)if(pt){Xt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ot[et].width,Ot[et].height,Jt,Pt,Ot[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,fe,Ot[et].width,Ot[et].height,0,Jt,Pt,Ot[et].data);for(let At=0;At<J.length;At++){let Zt=J[At].image[et].image;Xt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Zt.width,Zt.height,Jt,Pt,Zt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,fe,Zt.width,Zt.height,0,Jt,Pt,Zt.data)}}else{Xt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Jt,Pt,Ot[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,fe,Jt,Pt,Ot[et]);for(let At=0;At<J.length;At++){let vt=J[At];Xt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Jt,Pt,vt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,fe,Jt,Pt,vt.image[et])}}}m(S)&&d(n.TEXTURE_CUBE_MAP),tt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function dt(R,S,W,K,rt,tt){let kt=r.convert(W.format,W.colorSpace),xt=r.convert(W.type),Rt=y(W.internalFormat,kt,xt,W.colorSpace),oe=i.get(S),pt=i.get(W);if(pt.__renderTarget=S,!oe.__hasExternalTextures){let Ot=Math.max(1,S.width>>tt),jt=Math.max(1,S.height>>tt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Rt,Ot,jt,S.depth,0,kt,xt,null):e.texImage2D(rt,tt,Rt,Ot,jt,0,kt,xt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),Dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,rt,pt.__webglTexture,0,lt(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,rt,pt.__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(R,S,W){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let K=S.depthTexture,rt=K&&K.isDepthTexture?K.type:null,tt=x(S.stencilBuffer,rt),kt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=lt(S);Dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,tt,S.width,S.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,R)}else{let K=S.textures;for(let rt=0;rt<K.length;rt++){let tt=K[rt],kt=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),Rt=y(tt.internalFormat,kt,xt,tt.colorSpace),oe=lt(S);W&&Dt(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Rt,S.width,S.height):Dt(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),$(S.depthTexture,0);let rt=K.__webglTexture,tt=lt(S);if(S.depthTexture.format===Sr)Dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Pr)Dt(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Kt(R){let S=i.get(R),W=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=K}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");zt(S.__webglFramebuffer,R)}else if(W){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=n.createRenderbuffer(),ut(S.__webglDepthbuffer[K],R,!1);else{let rt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,tt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ut(S.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(R,S,W){let K=i.get(R);S!==void 0&&dt(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Kt(R)}function re(R){let S=R.texture,W=i.get(R),K=i.get(S);R.addEventListener("dispose",w);let rt=R.textures,tt=R.isWebGLCubeRenderTarget===!0,kt=rt.length>1;if(kt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=S.version,o.memory.textures++),tt){W.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[xt]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)W.__webglFramebuffer[xt][Rt]=n.createFramebuffer()}else W.__webglFramebuffer[xt]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let xt=0;xt<S.mipmaps.length;xt++)W.__webglFramebuffer[xt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(kt)for(let xt=0,Rt=rt.length;xt<Rt;xt++){let oe=i.get(rt[xt]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&Dt(R)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Rt=rt[xt];W.__webglColorRenderbuffer[xt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);let oe=r.convert(Rt.format,Rt.colorSpace),pt=r.convert(Rt.type),Ot=y(Rt.internalFormat,oe,pt,Rt.colorSpace,R.isXRRenderTarget===!0),jt=lt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,jt,Ot,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),$t(n.TEXTURE_CUBE_MAP,S);for(let xt=0;xt<6;xt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)dt(W.__webglFramebuffer[xt][Rt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Rt);else dt(W.__webglFramebuffer[xt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(S)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let xt=0,Rt=rt.length;xt<Rt;xt++){let oe=rt[xt],pt=i.get(oe);e.bindTexture(n.TEXTURE_2D,pt.__webglTexture),$t(n.TEXTURE_2D,oe),dt(W.__webglFramebuffer,R,oe,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,0),m(oe)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let xt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,K.__webglTexture),$t(xt,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)dt(W.__webglFramebuffer[Rt],R,S,n.COLOR_ATTACHMENT0,xt,Rt);else dt(W.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,xt,0);m(S)&&d(xt),e.unbindTexture()}R.depthBuffer&&Kt(R)}function j(R){let S=R.textures;for(let W=0,K=S.length;W<K;W++){let rt=S[W];if(m(rt)){let tt=v(R),kt=i.get(rt).__webglTexture;e.bindTexture(tt,kt),d(tt),e.unbindTexture()}}}let ct=[],D=[];function Ft(R){if(R.samples>0){if(Dt(R)===!1){let S=R.textures,W=R.width,K=R.height,rt=n.COLOR_BUFFER_BIT,tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(R),xt=S.length>1;if(xt)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),xt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);let oe=i.get(S[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,W,K,0,0,W,K,rt,n.NEAREST),c===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ct.push(tt),D.push(tt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),xt)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Rt]);let oe=i.get(S[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,oe,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function Dt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function _t(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function qt(R,S){let W=R.colorSpace,K=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==kr&&W!==as&&(ve.getTransfer(W)===De?(K!==ai||rt!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Ct(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=B,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=Wt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Dt}function u_(n,t){function e(i,s=as){let r,o=ve.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===kh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Bh)return n.INT;if(i===Us)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===To)return n.HALF_FLOAT;if(i===$f)return n.ALPHA;if(i===qf)return n.RGB;if(i===ai)return n.RGBA;if(i===Zf)return n.LUMINANCE;if(i===Yf)return n.LUMINANCE_ALPHA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Pr)return n.DEPTH_STENCIL;if(i===zh)return n.RED;if(i===Vh)return n.RED_INTEGER;if(i===Jf)return n.RG;if(i===Gh)return n.RG_INTEGER;if(i===Wh)return n.RGBA_INTEGER;if(i===ya||i===va||i===Ma||i===ba)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===El||i===Tl||i===wl||i===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Rl||i===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Rl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Ol||i===Fl||i===Bl||i===kl||i===Hl||i===zl||i===Vl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Il)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sa||i===Xl||i===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sa)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===ql||i===Zl||i===Yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var uh=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`,fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new On,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new vi({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new at(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dh=class extends ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,g=null,_=new fh,m=e.getContextAttributes(),d=null,v=null,y=[],x=[],A=new nt,E=null,w=new En;w.viewport=new Ne;let C=new En;C.viewport=new Ne;let b=[w,C],M=new uh,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ht=y[Y];return ht===void 0&&(ht=new lo,y[Y]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Y){let ht=y[Y];return ht===void 0&&(ht=new lo,y[Y]=ht),ht.getGripSpace()},this.getHand=function(Y){let ht=y[Y];return ht===void 0&&(ht=new lo,y[Y]=ht),ht.getHandSpace()};function U(Y){let ht=x.indexOf(Y.inputSource);if(ht===-1)return;let dt=y[ht];dt!==void 0&&(dt.update(Y.inputSource,Y.frame,l||o),dt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<y.length;Y++){let ht=x[Y];ht!==null&&(x[Y]=null,y[Y].disconnect(ht))}I=null,B=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,v=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let ht={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Hi(p.framebufferWidth,p.framebufferHeight,{format:ai,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ht=null,dt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=m.stencil?Pr:Sr,dt=m.stencil?Rr:Us);let zt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Hi(f.textureWidth,f.textureHeight,{format:ai,type:Bi,depthTexture:new Na(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let ht=0;ht<Y.removed.length;ht++){let dt=Y.removed[ht],ut=x.indexOf(dt);ut>=0&&(x[ut]=null,y[ut].disconnect(dt))}for(let ht=0;ht<Y.added.length;ht++){let dt=Y.added[ht],ut=x.indexOf(dt);if(ut===-1){for(let Kt=0;Kt<y.length;Kt++)if(Kt>=x.length){x.push(dt),ut=Kt;break}else if(x[Kt]===null){x[Kt]=dt,ut=Kt;break}if(ut===-1)break}let zt=y[ut];zt&&zt.connect(dt)}}let G=new L,Q=new L;function X(Y,ht,dt){G.setFromMatrixPosition(ht.matrixWorld),Q.setFromMatrixPosition(dt.matrixWorld);let ut=G.distanceTo(Q),zt=ht.projectionMatrix.elements,Kt=dt.projectionMatrix.elements,Wt=zt[14]/(zt[10]-1),re=zt[14]/(zt[10]+1),j=(zt[9]+1)/zt[5],ct=(zt[9]-1)/zt[5],D=(zt[8]-1)/zt[0],Ft=(Kt[8]+1)/Kt[0],lt=Wt*D,Dt=Wt*Ft,_t=ut/(-D+Ft),qt=_t*-D;if(ht.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(qt),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),zt[10]===-1)Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let Ct=Wt+_t,R=re+_t,S=lt-qt,W=Dt+(ut-qt),K=j*re/R*Ct,rt=ct*re/R*Ct;Y.projectionMatrix.makePerspective(S,W,K,rt,Ct,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,ht){ht===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ht.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ht=Y.near,dt=Y.far;_.texture!==null&&(_.depthNear>0&&(ht=_.depthNear),_.depthFar>0&&(dt=_.depthFar)),M.near=C.near=w.near=ht,M.far=C.far=w.far=dt,(I!==M.near||B!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,B=M.far),w.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,M.layers.mask=w.layers.mask|C.layers.mask;let ut=Y.parent,zt=M.cameras;ot(M,ut);for(let Kt=0;Kt<zt.length;Kt++)ot(zt[Kt],ut);zt.length===2?X(M,w,C):M.projectionMatrix.copy(w.projectionMatrix),ft(Y,M,ut)};function ft(Y,ht,dt){dt===null?Y.matrix.copy(ht.matrixWorld):(Y.matrix.copy(dt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ht.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ht.projectionMatrix),Y.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=mo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let St=null;function $t(Y,ht){if(h=ht.getViewerPose(l||o),g=ht,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let ut=!1;dt.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Kt=0;Kt<dt.length;Kt++){let Wt=dt[Kt],re=null;if(p!==null)re=p.getViewport(Wt);else{let ct=u.getViewSubImage(f,Wt);re=ct.viewport,Kt===0&&(t.setRenderTargetTextures(v,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(v))}let j=b[Kt];j===void 0&&(j=new En,j.layers.enable(Kt),j.viewport=new Ne,b[Kt]=j),j.matrix.fromArray(Wt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Wt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(re.x,re.y,re.width,re.height),Kt===0&&(M.matrix.copy(j.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(j)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Kt=u.getDepthInformation(dt[0]);Kt&&Kt.isValid&&Kt.texture&&_.init(t,Kt,s.renderState)}}for(let dt=0;dt<y.length;dt++){let ut=x[dt],zt=y[dt];ut!==null&&zt!==void 0&&zt.update(ut,ht,l||o)}St&&St(Y,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),g=null}let Ut=new id;Ut.setAnimationLoop($t),this.setAnimationLoop=function(Y){St=Y},this.dispose=function(){}}},Rs=new yi,m_=new xe;function g_(n,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,nd(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,v,y,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,v,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Qe&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Qe&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=t.get(d),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Rs.copy(x),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(Rs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Qe&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let v=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function __(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let x=y.program;i.uniformBlockBinding(v,x)}function l(v,y){let x=s[v.id];x===void 0&&(g(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",m));let A=y.program;i.updateUBOMapping(v,A);let E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){let y=u();v.__bindingPointIndex=y;let x=n.createBuffer(),A=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],x=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,w=x.length;E<w;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,M=C.length;b<M;b++){let I=C[b];if(p(I,E,b,A)===!0){let B=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],O=0;for(let $=0;$<U.length;$++){let G=U[$],Q=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,B+O,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,O),O+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(v,y,x,A){let E=v.value,w=y+"_"+x;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let C=A[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return A[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(v){let y=v.uniforms,x=0,A=16;for(let w=0,C=y.length;w<C;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,I=b.length;M<I;M++){let B=b[M],U=Array.isArray(B.value)?B.value:[B.value];for(let O=0,$=U.length;O<$;O++){let G=U[O],Q=_(G),X=x%A,ot=X%Q.boundary,ft=X+ot;x+=ot,ft!==0&&A-ft<Q.storage&&(x+=A-ft),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=Q.storage}}}let E=x%A;return E>0&&(x+=A-E),v.__size=x,v.__cache={},this}function _(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function d(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Ua=class{constructor(t={}){let{canvas:e=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=hs,this.toneMappingExposure=1;let x=this,A=!1,E=0,w=0,C=null,b=-1,M=null,I=new Ne,B=new Ne,U=null,O=new Yt(0),$=0,G=e.width,Q=e.height,X=1,ot=null,ft=null,St=new Ne(0,0,G,Q),$t=new Ne(0,0,G,Q),Ut=!1,Y=new _o,ht=!1,dt=!1,ut=new xe,zt=new xe,Kt=new L,Wt=new Ne,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function ct(){return C===null?X:1}let D=i;function Ft(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",vt,!1),D===null){let H="webgl2";if(D=Ft(H,T),D===null)throw Ft(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let lt,Dt,_t,qt,Ct,R,S,W,K,rt,tt,kt,xt,Rt,oe,pt,Ot,jt,Jt,Pt,fe,Xt,Se,k;function Et(){lt=new Dg(D),lt.init(),Xt=new u_(D,lt),Dt=new Ag(D,lt,t,Xt),_t=new c_(D,lt),Dt.reverseDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),qt=new Og(D),Ct=new Y2,R=new h_(D,lt,_t,Ct,Dt,Xt,qt),S=new Rg(x),W=new Lg(x),K=new Gp(D),Se=new Tg(D,K),rt=new Ng(D,K,qt,Se),tt=new Bg(D,rt,K,qt),Jt=new Fg(D,Dt,R),pt=new Cg(Ct),kt=new Z2(x,S,W,lt,Dt,Se,pt),xt=new g_(x,Ct),Rt=new K2,oe=new i_(lt),jt=new Eg(x,S,W,_t,tt,p,c),Ot=new o_(x,tt,Dt),k=new __(D,qt,Dt,_t),Pt=new wg(D,lt,qt),fe=new Ug(D,lt,qt),qt.programs=kt.programs,x.capabilities=Dt,x.extensions=lt,x.properties=Ct,x.renderLists=Rt,x.shadowMap=Ot,x.state=_t,x.info=qt}Et();let J=new dh(x,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(G,Q,!1))},this.getSize=function(T){return T.set(G,Q)},this.setSize=function(T,H,V=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,Q=H,e.width=Math.floor(T*X),e.height=Math.floor(H*X),V===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(G*X,Q*X).floor()},this.setDrawingBufferSize=function(T,H,V){G=T,Q=H,X=V,e.width=Math.floor(T*V),e.height=Math.floor(H*V),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,H,V,q){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,H,V,q),_t.viewport(I.copy(St).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy($t)},this.setScissor=function(T,H,V,q){T.isVector4?$t.set(T.x,T.y,T.z,T.w):$t.set(T,H,V,q),_t.scissor(B.copy($t).multiplyScalar(X).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){_t.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(T=!0,H=!0,V=!0){let q=0;if(T){let z=!1;if(C!==null){let gt=C.texture.format;z=gt===Wh||gt===Gh||gt===Vh}if(z){let gt=C.texture.type,Mt=gt===Bi||gt===Us||gt===po||gt===Rr||gt===kh||gt===Hh,Vt=jt.getClearColor(),Ht=jt.getClearAlpha(),Qt=Vt.r,te=Vt.g,Bt=Vt.b;Mt?(g[0]=Qt,g[1]=te,g[2]=Bt,g[3]=Ht,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Qt,_[1]=te,_[2]=Bt,_[3]=Ht,D.clearBufferiv(D.COLOR,0,_))}else q|=D.COLOR_BUFFER_BIT}H&&(q|=D.DEPTH_BUFFER_BIT),V&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Rt.dispose(),oe.dispose(),Ct.dispose(),S.dispose(),W.dispose(),tt.dispose(),Se.dispose(),k.dispose(),kt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ms),J.removeEventListener("sessionend",qr),Ri.stop()};function et(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=qt.autoReset,H=Ot.enabled,V=Ot.autoUpdate,q=Ot.needsUpdate,z=Ot.type;Et(),qt.autoReset=T,Ot.enabled=H,Ot.autoUpdate=V,Ot.needsUpdate=q,Ot.type=z}function vt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let H=T.target;H.removeEventListener("dispose",Zt),Re(H)}function Re(T){un(T),Ct.remove(T)}function un(T){let H=Ct.get(T).programs;H!==void 0&&(H.forEach(function(V){kt.releaseProgram(V)}),T.isShaderMaterial&&kt.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,V,q,z,gt){H===null&&(H=re);let Mt=z.isMesh&&z.matrixWorld.determinant()<0,Vt=Ic(T,H,V,q,z);_t.setMaterial(q,Mt);let Ht=V.index,Qt=1;if(q.wireframe===!0){if(Ht=rt.getWireframeAttribute(V),Ht===void 0)return;Qt=2}let te=V.drawRange,Bt=V.attributes.position,pe=te.start*Qt,Pe=(te.start+te.count)*Qt;gt!==null&&(pe=Math.max(pe,gt.start*Qt),Pe=Math.min(Pe,(gt.start+gt.count)*Qt)),Ht!==null?(pe=Math.max(pe,0),Pe=Math.min(Pe,Ht.count)):Bt!=null&&(pe=Math.max(pe,0),Pe=Math.min(Pe,Bt.count));let Ie=Pe-pe;if(Ie<0||Ie===1/0)return;Se.setup(z,q,Vt,V,Ht);let vn,ye=Pt;if(Ht!==null&&(vn=K.get(Ht),ye=fe,ye.setIndex(vn)),z.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*ct()),ye.setMode(D.LINES)):ye.setMode(D.TRIANGLES);else if(z.isLine){let It=q.linewidth;It===void 0&&(It=1),_t.setLineWidth(It*ct()),z.isLineSegments?ye.setMode(D.LINES):z.isLineLoop?ye.setMode(D.LINE_LOOP):ye.setMode(D.LINE_STRIP)}else z.isPoints?ye.setMode(D.POINTS):z.isSprite&&ye.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ye.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ye.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let It=z._multiDrawStarts,Ln=z._multiDrawCounts,he=z._multiDrawCount,Dn=Ht?K.get(Ht).bytesPerElement:1,Ki=Ct.get(q).currentProgram.getUniforms();for(let An=0;An<he;An++)Ki.setValue(D,"_gl_DrawID",An),ye.render(It[An]/Dn,Ln[An])}else if(z.isInstancedMesh)ye.renderInstances(pe,Ie,z.count);else if(V.isInstancedBufferGeometry){let It=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ln=Math.min(V.instanceCount,It);ye.renderInstances(pe,Ie,Ln)}else ye.render(pe,Ie)};function _e(T,H,V){T.transparent===!0&&T.side===Oe&&T.forceSinglePass===!1?(T.side=Qe,T.needsUpdate=!0,js(T,H,V),T.side=fs,T.needsUpdate=!0,js(T,H,V),T.side=Oe):js(T,H,V)}this.compile=function(T,H,V=null){V===null&&(V=T),d=oe.get(V),d.init(H),y.push(d),V.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),T!==V&&T.traverseVisible(function(z){z.isLight&&z.layers.test(H.layers)&&(d.pushLight(z),z.castShadow&&d.pushShadow(z))}),d.setupLights();let q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let gt=z.material;if(gt)if(Array.isArray(gt))for(let Mt=0;Mt<gt.length;Mt++){let Vt=gt[Mt];_e(Vt,V,z),q.add(Vt)}else _e(gt,V,z),q.add(gt)}),y.pop(),d=null,q},this.compileAsync=function(T,H,V=null){let q=this.compile(T,H,V);return new Promise(z=>{function gt(){if(q.forEach(function(Mt){Ct.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){z(T);return}setTimeout(gt,10)}lt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let zn=null;function ei(T){zn&&zn(T)}function Ms(){Ri.stop()}function qr(){Ri.start()}let Ri=new id;Ri.setAnimationLoop(ei),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(T){zn=T,J.setAnimationLoop(T),T===null?Ri.stop():Ri.start()},J.addEventListener("sessionstart",Ms),J.addEventListener("sessionend",qr),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,H,C),d=oe.get(T,y.length),d.init(H),y.push(d),zt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(zt),dt=this.localClippingEnabled,ht=pt.init(this.clippingPlanes,dt),m=Rt.get(T,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){let gt=x.xr.getDepthSensingMesh();gt!==null&&Zr(gt,H,-1/0,x.sortObjects)}Zr(T,H,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ot,ft),j=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,j&&jt.addToRenderList(m,T),this.info.render.frame++,ht===!0&&pt.beginShadows();let V=d.state.shadowsArray;Ot.render(V,T,H),ht===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,z=m.transmissive;if(d.setupLights(),H.isArrayCamera){let gt=H.cameras;if(z.length>0)for(let Mt=0,Vt=gt.length;Mt<Vt;Mt++){let Ht=gt[Mt];Oo(q,z,T,Ht)}j&&jt.render(T);for(let Mt=0,Vt=gt.length;Mt<Vt;Mt++){let Ht=gt[Mt];Ji(m,T,Ht,Ht.viewport)}}else z.length>0&&Oo(q,z,T,H),j&&jt.render(T),Ji(m,T,H);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,H),Se.resetDefaultState(),b=-1,M=null,y.pop(),y.length>0?(d=y[y.length-1],ht===!0&&pt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Zr(T,H,V,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)d.pushLight(T),T.castShadow&&d.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){q&&Wt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let Mt=tt.update(T),Vt=T.material;Vt.visible&&m.push(T,Mt,Vt,V,Wt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let Mt=tt.update(T),Vt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Wt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Wt.copy(Mt.boundingSphere.center)),Wt.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray(Vt)){let Ht=Mt.groups;for(let Qt=0,te=Ht.length;Qt<te;Qt++){let Bt=Ht[Qt],pe=Vt[Bt.materialIndex];pe&&pe.visible&&m.push(T,Mt,pe,V,Wt.z,Bt)}}else Vt.visible&&m.push(T,Mt,Vt,V,Wt.z,null)}}let gt=T.children;for(let Mt=0,Vt=gt.length;Mt<Vt;Mt++)Zr(gt[Mt],H,V,q)}function Ji(T,H,V,q){let z=T.opaque,gt=T.transmissive,Mt=T.transparent;d.setupLightsView(V),ht===!0&&pt.setGlobalState(x.clippingPlanes,V),q&&_t.viewport(I.copy(q)),z.length>0&&Ks(z,H,V),gt.length>0&&Ks(gt,H,V),Mt.length>0&&Ks(Mt,H,V),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Oo(T,H,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Hi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?To:Bi,minFilter:Ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ve.workingColorSpace}));let gt=d.state.transmissionRenderTarget[q.id],Mt=q.viewport||I;gt.setSize(Mt.z,Mt.w);let Vt=x.getRenderTarget();x.setRenderTarget(gt),x.getClearColor(O),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),j&&jt.render(V);let Ht=x.toneMapping;x.toneMapping=hs;let Qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),ht===!0&&pt.setGlobalState(x.clippingPlanes,q),Ks(T,V,q),R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Bt=0,pe=H.length;Bt<pe;Bt++){let Pe=H[Bt],Ie=Pe.object,vn=Pe.geometry,ye=Pe.material,It=Pe.group;if(ye.side===Oe&&Ie.layers.test(q.layers)){let Ln=ye.side;ye.side=Qe,ye.needsUpdate=!0,Fo(Ie,V,q,vn,ye,It),ye.side=Ln,ye.needsUpdate=!0,te=!0}}te===!0&&(R.updateMultisampleRenderTarget(gt),R.updateRenderTargetMipmap(gt))}x.setRenderTarget(Vt),x.setClearColor(O,$),Qt!==void 0&&(q.viewport=Qt),x.toneMapping=Ht}function Ks(T,H,V){let q=H.isScene===!0?H.overrideMaterial:null;for(let z=0,gt=T.length;z<gt;z++){let Mt=T[z],Vt=Mt.object,Ht=Mt.geometry,Qt=q===null?Mt.material:q,te=Mt.group;Vt.layers.test(V.layers)&&Fo(Vt,H,V,Ht,Qt,te)}}function Fo(T,H,V,q,z,gt){T.onBeforeRender(x,H,V,q,z,gt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,H,V,q,T,gt),z.transparent===!0&&z.side===Oe&&z.forceSinglePass===!1?(z.side=Qe,z.needsUpdate=!0,x.renderBufferDirect(V,H,q,z,T,gt),z.side=fs,z.needsUpdate=!0,x.renderBufferDirect(V,H,q,z,T,gt),z.side=Oe):x.renderBufferDirect(V,H,q,z,T,gt),T.onAfterRender(x,H,V,q,z,gt)}function js(T,H,V){H.isScene!==!0&&(H=re);let q=Ct.get(T),z=d.state.lights,gt=d.state.shadowsArray,Mt=z.state.version,Vt=kt.getParameters(T,z.state,gt,H,V),Ht=kt.getProgramCacheKey(Vt),Qt=q.programs;q.environment=T.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(T.isMeshStandardMaterial?W:S).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",Zt),Qt=new Map,q.programs=Qt);let te=Qt.get(Ht);if(te!==void 0){if(q.currentProgram===te&&q.lightsStateVersion===Mt)return ko(T,Vt),te}else Vt.uniforms=kt.getUniforms(T),T.onBeforeCompile(Vt,x),te=kt.acquireProgram(Vt,Ht),Qt.set(Ht,te),q.uniforms=Vt.uniforms;let Bt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=pt.uniform),ko(T,Vt),q.needsLights=Qs(T),q.lightsStateVersion=Mt,q.needsLights&&(Bt.ambientLightColor.value=z.state.ambient,Bt.lightProbe.value=z.state.probe,Bt.directionalLights.value=z.state.directional,Bt.directionalLightShadows.value=z.state.directionalShadow,Bt.spotLights.value=z.state.spot,Bt.spotLightShadows.value=z.state.spotShadow,Bt.rectAreaLights.value=z.state.rectArea,Bt.ltc_1.value=z.state.rectAreaLTC1,Bt.ltc_2.value=z.state.rectAreaLTC2,Bt.pointLights.value=z.state.point,Bt.pointLightShadows.value=z.state.pointShadow,Bt.hemisphereLights.value=z.state.hemi,Bt.directionalShadowMap.value=z.state.directionalShadowMap,Bt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Bt.spotShadowMap.value=z.state.spotShadowMap,Bt.spotLightMatrix.value=z.state.spotLightMatrix,Bt.spotLightMap.value=z.state.spotLightMap,Bt.pointShadowMap.value=z.state.pointShadowMap,Bt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=te,q.uniformsList=null,te}function Bo(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Tr.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function ko(T,H){let V=Ct.get(T);V.outputColorSpace=H.outputColorSpace,V.batching=H.batching,V.batchingColor=H.batchingColor,V.instancing=H.instancing,V.instancingColor=H.instancingColor,V.instancingMorph=H.instancingMorph,V.skinning=H.skinning,V.morphTargets=H.morphTargets,V.morphNormals=H.morphNormals,V.morphColors=H.morphColors,V.morphTargetsCount=H.morphTargetsCount,V.numClippingPlanes=H.numClippingPlanes,V.numIntersection=H.numClipIntersection,V.vertexAlphas=H.vertexAlphas,V.vertexTangents=H.vertexTangents,V.toneMapping=H.toneMapping}function Ic(T,H,V,q,z){H.isScene!==!0&&(H=re),R.resetTextureUnits();let gt=H.fog,Mt=q.isMeshStandardMaterial?H.environment:null,Vt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:kr,Ht=(q.isMeshStandardMaterial?W:S).get(q.envMap||Mt),Qt=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!V.morphAttributes.position,pe=!!V.morphAttributes.normal,Pe=!!V.morphAttributes.color,Ie=hs;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let vn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=vn!==void 0?vn.length:0,It=Ct.get(q),Ln=d.state.lights;if(ht===!0&&(dt===!0||T!==M)){let N=T===M&&q.id===b;pt.setState(q,T,N)}let he=!1;q.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Ln.state.version||It.outputColorSpace!==Vt||z.isBatchedMesh&&It.batching===!1||!z.isBatchedMesh&&It.batching===!0||z.isBatchedMesh&&It.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&It.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&It.instancing===!1||!z.isInstancedMesh&&It.instancing===!0||z.isSkinnedMesh&&It.skinning===!1||!z.isSkinnedMesh&&It.skinning===!0||z.isInstancedMesh&&It.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&It.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&It.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&It.instancingMorph===!1&&z.morphTexture!==null||It.envMap!==Ht||q.fog===!0&&It.fog!==gt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==pt.numPlanes||It.numIntersection!==pt.numIntersection)||It.vertexAlphas!==Qt||It.vertexTangents!==te||It.morphTargets!==Bt||It.morphNormals!==pe||It.morphColors!==Pe||It.toneMapping!==Ie||It.morphTargetsCount!==ye)&&(he=!0):(he=!0,It.__version=q.version);let Dn=It.currentProgram;he===!0&&(Dn=js(q,H,z));let Ki=!1,An=!1,bs=!1,Le=Dn.getUniforms(),Vn=It.uniforms;if(_t.useProgram(Dn.program)&&(Ki=!0,An=!0,bs=!0),q.id!==b&&(b=q.id,An=!0),Ki||M!==T){_t.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),Sp(ut),Ep(ut),Le.setValue(D,"projectionMatrix",ut)):Le.setValue(D,"projectionMatrix",T.projectionMatrix),Le.setValue(D,"viewMatrix",T.matrixWorldInverse);let F=Le.map.cameraPosition;F!==void 0&&F.setValue(D,Kt.setFromMatrixPosition(T.matrixWorld)),Dt.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Le.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,An=!0,bs=!0)}if(z.isSkinnedMesh){Le.setOptional(D,z,"bindMatrix"),Le.setOptional(D,z,"bindMatrixInverse");let N=z.skeleton;N&&(N.boneTexture===null&&N.computeBoneTexture(),Le.setValue(D,"boneTexture",N.boneTexture,R))}z.isBatchedMesh&&(Le.setOptional(D,z,"batchingTexture"),Le.setValue(D,"batchingTexture",z._matricesTexture,R),Le.setOptional(D,z,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",z._indirectTexture,R),Le.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",z._colorsTexture,R));let P=V.morphAttributes;if((P.position!==void 0||P.normal!==void 0||P.color!==void 0)&&Jt.update(z,V,Dn),(An||It.receiveShadow!==z.receiveShadow)&&(It.receiveShadow=z.receiveShadow,Le.setValue(D,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Vn.envMap.value=Ht,Vn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Vn.envMapIntensity.value=H.environmentIntensity),An&&(Le.setValue(D,"toneMappingExposure",x.toneMappingExposure),It.needsLights&&Ho(Vn,bs),gt&&q.fog===!0&&xt.refreshFogUniforms(Vn,gt),xt.refreshMaterialUniforms(Vn,q,X,Q,d.state.transmissionRenderTarget[T.id]),Tr.upload(D,Bo(It),Vn,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Tr.upload(D,Bo(It),Vn,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Le.setValue(D,"center",z.center),Le.setValue(D,"modelViewMatrix",z.modelViewMatrix),Le.setValue(D,"normalMatrix",z.normalMatrix),Le.setValue(D,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let N=q.uniformsGroups;for(let F=0,it=N.length;F<it;F++){let st=N[F];k.update(st,Dn),k.bind(st,Dn)}}return Dn}function Ho(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Qs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,H,V){Ct.get(T.texture).__webglTexture=H,Ct.get(T.depthTexture).__webglTexture=V;let q=Ct.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){let V=Ct.get(T);V.__webglFramebuffer=H,V.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,V=0){C=T,E=H,w=V;let q=!0,z=null,gt=!1,Mt=!1;if(T){let Ht=Ct.get(T);if(Ht.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ht.__hasExternalTextures)R.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Bt=T.depthTexture;if(Ht.__boundDepthTexture!==Bt){if(Bt!==null&&Ct.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Mt=!0);let te=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(te[H])?z=te[H][V]:z=te[H],gt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?z=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray(te)?z=te[V]:z=te,I.copy(T.viewport),B.copy(T.scissor),U=T.scissorTest}else I.copy(St).multiplyScalar(X).floor(),B.copy($t).multiplyScalar(X).floor(),U=Ut;if(_t.bindFramebuffer(D.FRAMEBUFFER,z)&&q&&_t.drawBuffers(T,z),_t.viewport(I),_t.scissor(B),_t.setScissorTest(U),gt){let Ht=Ct.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ht.__webglTexture,V)}else if(Mt){let Ht=Ct.get(T.texture),Qt=H||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,V||0,Qt)}b=-1},this.readRenderTargetPixels=function(T,H,V,q,z,gt,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Vt=Vt[Mt]),Vt){_t.bindFramebuffer(D.FRAMEBUFFER,Vt);try{let Ht=T.texture,Qt=Ht.format,te=Ht.type;if(!Dt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&V>=0&&V<=T.height-z&&D.readPixels(H,V,q,z,Xt.convert(Qt),Xt.convert(te),gt)}finally{let Ht=C!==null?Ct.get(C).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,H,V,q,z,gt,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Vt=Vt[Mt]),Vt){let Ht=T.texture,Qt=Ht.format,te=Ht.type;if(!Dt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-q&&V>=0&&V<=T.height-z){_t.bindFramebuffer(D.FRAMEBUFFER,Vt);let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,gt.byteLength,D.STREAM_READ),D.readPixels(H,V,q,z,Xt.convert(Qt),Xt.convert(te),0);let pe=C!==null?Ct.get(C).__webglFramebuffer:null;_t.bindFramebuffer(D.FRAMEBUFFER,pe);let Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await bp(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,gt),D.deleteBuffer(Bt),D.deleteSync(Pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,V=0){T.isTexture!==!0&&(ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-V),z=Math.floor(T.image.width*q),gt=Math.floor(T.image.height*q),Mt=H!==null?H.x:0,Vt=H!==null?H.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,Mt,Vt,z,gt),_t.unbindTexture()},this.copyTextureToTexture=function(T,H,V=null,q=null,z=0){T.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],H=arguments[2],z=arguments[3]||0,V=null);let gt,Mt,Vt,Ht,Qt,te,Bt,pe,Pe,Ie=T.isCompressedTexture?T.mipmaps[z]:T.image;V!==null?(gt=V.max.x-V.min.x,Mt=V.max.y-V.min.y,Vt=V.isBox3?V.max.z-V.min.z:1,Ht=V.min.x,Qt=V.min.y,te=V.isBox3?V.min.z:0):(gt=Ie.width,Mt=Ie.height,Vt=Ie.depth||1,Ht=0,Qt=0,te=0),q!==null?(Bt=q.x,pe=q.y,Pe=q.z):(Bt=0,pe=0,Pe=0);let vn=Xt.convert(H.format),ye=Xt.convert(H.type),It;H.isData3DTexture?(R.setTexture3D(H,0),It=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(R.setTexture2DArray(H,0),It=D.TEXTURE_2D_ARRAY):(R.setTexture2D(H,0),It=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let Ln=D.getParameter(D.UNPACK_ROW_LENGTH),he=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Dn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ki=D.getParameter(D.UNPACK_SKIP_ROWS),An=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,te);let bs=T.isDataArrayTexture||T.isData3DTexture,Le=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Vn=Ct.get(T),P=Ct.get(H),N=Ct.get(Vn.__renderTarget),F=Ct.get(P.__renderTarget);_t.bindFramebuffer(D.READ_FRAMEBUFFER,N.__webglFramebuffer),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let it=0;it<Vt;it++)bs&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(T).__webglTexture,z,te+it),T.isDepthTexture?(Le&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ct.get(H).__webglTexture,z,Pe+it),D.blitFramebuffer(Ht,Qt,gt,Mt,Bt,pe,gt,Mt,D.DEPTH_BUFFER_BIT,D.NEAREST)):Le?D.copyTexSubImage3D(It,z,Bt,pe,Pe+it,Ht,Qt,gt,Mt):D.copyTexSubImage2D(It,z,Bt,pe,Pe+it,Ht,Qt,gt,Mt);_t.bindFramebuffer(D.READ_FRAMEBUFFER,null),_t.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Le?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(It,z,Bt,pe,Pe,gt,Mt,Vt,vn,ye,Ie.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(It,z,Bt,pe,Pe,gt,Mt,Vt,vn,Ie.data):D.texSubImage3D(It,z,Bt,pe,Pe,gt,Mt,Vt,vn,ye,Ie):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Bt,pe,gt,Mt,vn,ye,Ie.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Bt,pe,Ie.width,Ie.height,vn,Ie.data):D.texSubImage2D(D.TEXTURE_2D,z,Bt,pe,gt,Mt,vn,ye,Ie);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ln),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Dn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ki),D.pixelStorei(D.UNPACK_SKIP_IMAGES,An),z===0&&H.generateMipmaps&&D.generateMipmap(It),_t.unbindTexture()},this.copyTextureToTexture3D=function(T,H,V=null,q=null,z=0){return T.isTexture!==!0&&(ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,q=arguments[1]||null,T=arguments[2],H=arguments[3],z=arguments[4]||0),ro('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,V,q,z)},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,_t.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}};var Oa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Dr=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ph=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new L,Fa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mi=class extends Vi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mr,Qr=new L,gr=new L,_r=new L,xr=new nt,to=new nt,cd=new xe,la=new L,eo=new L,ha=new L,wf=new nt,ol=new nt,Af=new nt,Gi=class extends Be{constructor(t=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new He;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ph(e,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Fa(i,3,0,!1)),mr.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=mr,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-_r.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ua(la.set(-.5,-.5,0),_r,o,gr,s,r),ua(eo.set(.5,-.5,0),_r,o,gr,s,r),ua(ha.set(.5,.5,0),_r,o,gr,s,r),wf.set(0,0),ol.set(1,0),Af.set(1,1);let a=t.ray.intersectTriangle(la,eo,ha,!1,Qr);if(a===null&&(ua(eo.set(-.5,.5,0),_r,o,gr,s,r),ol.set(0,1),a=t.ray.intersectTriangle(la,ha,eo,!1,Qr),a===null))return;let c=t.ray.origin.distanceTo(Qr);c<t.near||c>t.far||e.push({distance:c,point:Qr.clone(),uv:cs.getInterpolation(Qr,la,eo,ha,wf,ol,Af,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ua(n,t,e,i,s,r){xr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(to.x=r*xr.x-s*xr.y,to.y=s*xr.x+r*xr.y):to.copy(xr),n.copy(t),n.x+=to.x,n.y+=to.y,n.applyMatrix4(cd)}var mh=class extends On{constructor(t=null,e=1,i=1,s,r,o,a,c,l=qn,h=qn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ba=class extends Ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},yr=new xe,Cf=new xe,fa=[],Rf=new zi,x_=new xe,no=new at,io=new ps,gn=class extends at{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,x_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),Rf.copy(t.boundingBox).applyMatrix4(yr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,yr),io.copy(t.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Cf.multiplyMatrices(i,yr),no.matrixWorld=Cf,no.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let c=fa[o];c.instanceId=r,c.object=this,e.push(c)}fa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new mh(new Float32Array(s*this.count),s,this.count,zh,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Nr=class extends Vi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pf=new xe,gh=new Os,da=new ps,pa=new L,xo=class extends Be{constructor(t=new He,e=new Nr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Pf.copy(s).invert(),gh.copy(t.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,_=p;g<_;g++){let m=l.getX(g);pa.fromBufferAttribute(u,m),If(pa,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,_=p;g<_;g++)pa.fromBufferAttribute(u,g),If(pa,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function If(n,t,e,i,s,r,o){let a=gh.distanceSqToPoint(n);if(a<e){let c=new L;gh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _n=class extends On{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,c=new xe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mn(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(mn(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},yo=class extends Qn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_h=class extends yo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qh(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ma=new L,al=new qh,cl=new qh,ll=new qh,Fs=class extends Qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ma.subVectors(s[0],s[1]).add(s[0]),l=ma);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ma.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),al.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),cl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),ll.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),cl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ll.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(al.calc(c),cl.calc(c),ll.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function y_(n,t){let e=1-n;return e*e*t}function v_(n,t){return 2*(1-n)*n*t}function M_(n,t){return n*n*t}function ho(n,t,e,i){return y_(n,t)+v_(n,e)+M_(n,i)}function b_(n,t){let e=1-n;return e*e*e*t}function S_(n,t){let e=1-n;return 3*e*e*n*t}function E_(n,t){return 3*(1-n)*n*n*t}function T_(n,t){return n*n*n*t}function uo(n,t,e,i,s){return b_(n,t)+S_(n,e)+E_(n,i)+T_(n,s)}var ka=class extends Qn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xh=class extends Qn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y),uo(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ha=class extends Qn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yh=class extends Qn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Qn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Qn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ga=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Lf(a,c.x,l.x,h.x,u.x),Lf(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Wa=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:Fs,CubicBezierCurve:ka,CubicBezierCurve3:xh,EllipseCurve:yo,LineCurve:Ha,LineCurve3:yh,QuadraticBezierCurve:za,QuadraticBezierCurve3:Va,SplineCurve:Ga}),vh=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Wa[s.type]().fromJSON(s))}return this}},ms=class extends vh{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ha(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new za(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ka(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ga(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new yo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ur=class n extends He{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=i+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Je=class n extends He{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,_=[],m=i/2,d=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(p,2));function v(){let x=new L,A=new L,E=0,w=(e-t)/i;for(let C=0;C<=r;C++){let b=[],M=C/r,I=M*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,O=U*c+a,$=Math.sin(O),G=Math.cos(O);A.x=I*$,A.y=-M*i+m,A.z=I*G,u.push(A.x,A.y,A.z),x.set($,w,G).normalize(),f.push(x.x,x.y,x.z),p.push(U,1-M),b.push(g++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=_[b][C],I=_[b+1][C],B=_[b+1][C+1],U=_[b][C+1];(t>0||b!==0)&&(h.push(M,I,U),E+=3),(e>0||b!==r-1)&&(h.push(I,B,U),E+=3)}l.addGroup(d,E,0),d+=E}function y(x){let A=g,E=new nt,w=new L,C=0,b=x===!0?t:e,M=x===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*M,0),f.push(0,M,0),p.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let O=B/s*c+a,$=Math.cos(O),G=Math.sin(O);w.x=b*G,w.y=m*M,w.z=b*$,u.push(w.x,w.y,w.z),f.push(0,M,0),E.x=$*.5+.5,E.y=G*.5*M+.5,p.push(E.x,E.y),g++}for(let B=0;B<s;B++){let U=A+B,O=I+B;x===!0?h.push(O,O+1,U):h.push(O+1,O,U),C+=3}l.addGroup(d,C,x===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class n extends Je{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mh=class n extends He{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new L,x=new L,A=new L;for(let E=0;E<e.length;E+=3)p(e[E+0],y),p(e[E+1],x),p(e[E+2],A),c(y,x,A,v)}function c(v,y,x,A){let E=A+1,w=[];for(let C=0;C<=E;C++){w[C]=[];let b=v.clone().lerp(x,C/E),M=y.clone().lerp(x,C/E),I=E-C;for(let B=0;B<=I;B++)B===0&&C===E?w[C][B]=b:w[C][B]=b.clone().lerp(M,B/I)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let M=Math.floor(b/2);b%2===0?(f(w[C][M+1]),f(w[C+1][M]),f(w[C][M])):(f(w[C][M+1]),f(w[C+1][M+1]),f(w[C+1][M]))}}function l(v){let y=new L;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=m(v)/2/Math.PI+.5,A=d(v)/Math.PI+.5;o.push(x,1-A)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],x=o[v+2],A=o[v+4],E=Math.max(y,x,A),w=Math.min(y,x,A);E>.9&&w<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,y){let x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){let v=new L,y=new L,x=new L,A=new L,E=new nt,w=new nt,C=new nt;for(let b=0,M=0;b<r.length;b+=9,M+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),A.copy(v).add(y).add(x).divideScalar(3);let I=m(A);_(E,M+0,v,I),_(w,M+2,y,I),_(C,M+4,x,I)}}function _(v,y,x,A){A<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var xn=class extends ms{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ms().fromJSON(s))}return this}},w_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ld(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,p;if(i&&(r=I_(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)u=n[g],f=n[g+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return vo(r,o,e,a,c,p,0),o}};function ld(n,t,e,i,s){let r,o;if(s===V_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Df(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Df(r,n[r],n[r+1],o);return o&&ic(o,o.next)&&(bo(o),o=o.next),o}function Bs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ic(e,e.next)||Xe(e.prev,e,e.next)===0)){if(bo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function vo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&O_(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?C_(n,i,s,r):A_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),bo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=R_(Bs(n),t,e),vo(n,t,e,i,s,r,2)):o===2&&P_(n,t,e,i,s,r):vo(Bs(n),t,e,i,s,r,1);break}}}function A_(n){let t=n.prev,e=n,i=n.next;if(Xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Mr(s,a,r,c,o,l,g.x,g.y)&&Xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function C_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,d=bh(p,g,t,e,i),v=bh(_,m,t,e,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=d&&x&&x.z<=v;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mr(a,h,c,u,l,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Mr(a,h,c,u,l,f,x.x,x.y)&&Xe(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mr(a,h,c,u,l,f,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Mr(a,h,c,u,l,f,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function R_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!ic(s,r)&&hd(s,i,i.next,r)&&Mo(s,r)&&Mo(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),bo(i),bo(i.next),i=n=r),i=i.next}while(i!==n);return Bs(i)}function P_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k_(o,a)){let c=ud(o,a);o=Bs(o,o.next),c=Bs(c,c.next),vo(o,t,e,i,s,r,0),vo(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function I_(n,t,e,i){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ld(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(B_(l));for(s.sort(L_),r=0;r<s.length;r++)e=D_(s[r],e);return e}function L_(n,t){return n.x-t.x}function D_(n,t){let e=N_(n,t);if(!e)return t;let i=ud(e,n);return Bs(i,i.next),Bs(e,e.next)}function N_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Mr(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Mo(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&U_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function U_(n,t){return Xe(n.prev,n,t.prev)<0&&Xe(t.next,n,n.next)<0}function O_(n,t,e,i){let s=n;do s.z===0&&(s.z=bh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,F_(s)}function F_(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function bh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function B_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mr(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function k_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!H_(n,t)&&(Mo(n,t)&&Mo(t,n)&&z_(n,t)&&(Xe(n.prev,n,t.prev)||Xe(n,t.prev,t))||ic(n,t)&&Xe(n.prev,n,n.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ic(n,t){return n.x===t.x&&n.y===t.y}function hd(n,t,e,i){let s=_a(Xe(n,t,e)),r=_a(Xe(n,t,i)),o=_a(Xe(e,i,n)),a=_a(Xe(e,i,t));return!!(s!==r&&o!==a||s===0&&ga(n,e,t)||r===0&&ga(n,i,t)||o===0&&ga(e,n,i)||a===0&&ga(e,t,i))}function ga(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _a(n){return n>0?1:n<0?-1:0}function H_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Mo(n,t){return Xe(n.prev,n,n.next)<0?Xe(n,t,n.next)>=0&&Xe(n,n.prev,t)>=0:Xe(n,t,n.prev)<0||Xe(n,n.next,t)<0}function z_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ud(n,t){let e=new Sh(n.i,n.x,n.y),i=new Sh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Df(n,t,e,i){let s=new Sh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function V_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var us=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nf(t),Uf(i,t);let o=t.length;e.forEach(Nf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Uf(i,e[c]);let a=w_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yn=class n extends He{constructor(t=new xn([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,d=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:G_,y,x=!1,A,E,w,C;d&&(y=d.getSpacedPoints(h),x=!0,f=!1,A=d.computeFrenetFrames(h,!1),E=new L,w=new L,C=new L),f||(m=0,p=0,g=0,_=0);let b=a.extractPoints(l),M=b.shape,I=b.holes;if(!us.isClockWise(M)){M=M.reverse();for(let j=0,ct=I.length;j<ct;j++){let D=I[j];us.isClockWise(D)&&(I[j]=D.reverse())}}let U=us.triangulateShape(M,I),O=M;for(let j=0,ct=I.length;j<ct;j++){let D=I[j];M=M.concat(D)}function $(j,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,D)}let G=M.length,Q=U.length;function X(j,ct,D){let Ft,lt,Dt,_t=j.x-ct.x,qt=j.y-ct.y,Ct=D.x-j.x,R=D.y-j.y,S=_t*_t+qt*qt,W=_t*R-qt*Ct;if(Math.abs(W)>Number.EPSILON){let K=Math.sqrt(S),rt=Math.sqrt(Ct*Ct+R*R),tt=ct.x-qt/K,kt=ct.y+_t/K,xt=D.x-R/rt,Rt=D.y+Ct/rt,oe=((xt-tt)*R-(Rt-kt)*Ct)/(_t*R-qt*Ct);Ft=tt+_t*oe-j.x,lt=kt+qt*oe-j.y;let pt=Ft*Ft+lt*lt;if(pt<=2)return new nt(Ft,lt);Dt=Math.sqrt(pt/2)}else{let K=!1;_t>Number.EPSILON?Ct>Number.EPSILON&&(K=!0):_t<-Number.EPSILON?Ct<-Number.EPSILON&&(K=!0):Math.sign(qt)===Math.sign(R)&&(K=!0),K?(Ft=-qt,lt=_t,Dt=Math.sqrt(S)):(Ft=_t,lt=qt,Dt=Math.sqrt(S/2))}return new nt(Ft/Dt,lt/Dt)}let ot=[];for(let j=0,ct=O.length,D=ct-1,Ft=j+1;j<ct;j++,D++,Ft++)D===ct&&(D=0),Ft===ct&&(Ft=0),ot[j]=X(O[j],O[D],O[Ft]);let ft=[],St,$t=ot.concat();for(let j=0,ct=I.length;j<ct;j++){let D=I[j];St=[];for(let Ft=0,lt=D.length,Dt=lt-1,_t=Ft+1;Ft<lt;Ft++,Dt++,_t++)Dt===lt&&(Dt=0),_t===lt&&(_t=0),St[Ft]=X(D[Ft],D[Dt],D[_t]);ft.push(St),$t=$t.concat(St)}for(let j=0;j<m;j++){let ct=j/m,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+_;for(let lt=0,Dt=O.length;lt<Dt;lt++){let _t=$(O[lt],ot[lt],Ft);ut(_t.x,_t.y,-D)}for(let lt=0,Dt=I.length;lt<Dt;lt++){let _t=I[lt];St=ft[lt];for(let qt=0,Ct=_t.length;qt<Ct;qt++){let R=$(_t[qt],St[qt],Ft);ut(R.x,R.y,-D)}}}let Ut=g+_;for(let j=0;j<G;j++){let ct=f?$(M[j],$t[j],Ut):M[j];x?(w.copy(A.normals[0]).multiplyScalar(ct.x),E.copy(A.binormals[0]).multiplyScalar(ct.y),C.copy(y[0]).add(w).add(E),ut(C.x,C.y,C.z)):ut(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<G;ct++){let D=f?$(M[ct],$t[ct],Ut):M[ct];x?(w.copy(A.normals[j]).multiplyScalar(D.x),E.copy(A.binormals[j]).multiplyScalar(D.y),C.copy(y[j]).add(w).add(E),ut(C.x,C.y,C.z)):ut(D.x,D.y,u/h*j)}for(let j=m-1;j>=0;j--){let ct=j/m,D=p*Math.cos(ct*Math.PI/2),Ft=g*Math.sin(ct*Math.PI/2)+_;for(let lt=0,Dt=O.length;lt<Dt;lt++){let _t=$(O[lt],ot[lt],Ft);ut(_t.x,_t.y,u+D)}for(let lt=0,Dt=I.length;lt<Dt;lt++){let _t=I[lt];St=ft[lt];for(let qt=0,Ct=_t.length;qt<Ct;qt++){let R=$(_t[qt],St[qt],Ft);x?ut(R.x,R.y+y[h-1].y,y[h-1].x+D):ut(R.x,R.y,u+D)}}}Y(),ht();function Y(){let j=s.length/3;if(f){let ct=0,D=G*ct;for(let Ft=0;Ft<Q;Ft++){let lt=U[Ft];zt(lt[2]+D,lt[1]+D,lt[0]+D)}ct=h+m*2,D=G*ct;for(let Ft=0;Ft<Q;Ft++){let lt=U[Ft];zt(lt[0]+D,lt[1]+D,lt[2]+D)}}else{for(let ct=0;ct<Q;ct++){let D=U[ct];zt(D[2],D[1],D[0])}for(let ct=0;ct<Q;ct++){let D=U[ct];zt(D[0]+G*h,D[1]+G*h,D[2]+G*h)}}i.addGroup(j,s.length/3-j,0)}function ht(){let j=s.length/3,ct=0;dt(O,ct),ct+=O.length;for(let D=0,Ft=I.length;D<Ft;D++){let lt=I[D];dt(lt,ct),ct+=lt.length}i.addGroup(j,s.length/3-j,1)}function dt(j,ct){let D=j.length;for(;--D>=0;){let Ft=D,lt=D-1;lt<0&&(lt=j.length-1);for(let Dt=0,_t=h+m*2;Dt<_t;Dt++){let qt=G*Dt,Ct=G*(Dt+1),R=ct+Ft+qt,S=ct+lt+qt,W=ct+lt+Ct,K=ct+Ft+Ct;Kt(R,S,W,K)}}}function ut(j,ct,D){c.push(j),c.push(ct),c.push(D)}function zt(j,ct,D){Wt(j),Wt(ct),Wt(D);let Ft=s.length/3,lt=v.generateTopUV(i,s,Ft-3,Ft-2,Ft-1);re(lt[0]),re(lt[1]),re(lt[2])}function Kt(j,ct,D,Ft){Wt(j),Wt(ct),Wt(Ft),Wt(ct),Wt(D),Wt(Ft);let lt=s.length/3,Dt=v.generateSideWallUV(i,s,lt-6,lt-3,lt-2,lt-1);re(Dt[0]),re(Dt[1]),re(Dt[3]),re(Dt[1]),re(Dt[2]),re(Dt[3])}function Wt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function re(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return W_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wa[s.type]().fromJSON(s)),new n(i,t.options)}},G_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],d=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-u),new nt(f,1-g),new nt(_,1-d)]:[new nt(a,1-c),new nt(h,1-u),new nt(p,1-g),new nt(m,1-d)]}};function W_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var $a=class n extends Mh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qa=class n extends He{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,p=new L,g=new nt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let d=r+m/i*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let m=_*(i+1);for(let d=0;d<i;d++){let v=d+m,y=v,x=v+i+1,A=v+i+2,E=v+1;a.push(y,x,E),a.push(x,A,E)}}this.setIndex(a),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Zn=class n extends He{constructor(t=new xn([new nt(0,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;us.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,d=g.length;m<d;m++){let v=g[m];us.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=us.triangulateShape(p,g);for(let m=0,d=g.length;m<d;m++){let v=g[m];p=p.concat(v)}for(let m=0,d=p.length;m<d;m++){let v=p[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,d=_.length;m<d;m++){let v=_[m],y=v[0]+u,x=v[1]+u,A=v[2]+u;i.push(y,x,A),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return X_(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function X_(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var cn=class n extends He{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,p=[],g=[],_=[],m=[];for(let d=0;d<=i;d++){let v=[],y=d/i,x=0;d===0&&o===0?x=.5/e:d===i&&c===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+x,1-y),v.push(l++)}h.push(v)}for(let d=0;d<i;d++)for(let v=0;v<e;v++){let y=h[d][v+1],x=h[d][v],A=h[d+1][v],E=h[d+1][v+1];(d!==0||o>0)&&p.push(y,x,E),(d!==i-1||c<Math.PI)&&p.push(x,A,E)}this.setIndex(p),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(_,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var bi=class n extends He{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,v=(s+1)*p+g;o.push(_,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Or=class n extends He{constructor(t=new Va(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new nt,h=new L,u=[],f=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(p,2));function _(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),d()}function m(y){h=t.getPointAt(y/e,h);let x=o.normals[y],A=o.binormals[y];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,C=Math.sin(w),b=-Math.cos(w);c.x=b*x.x+C*A.x,c.y=b*x.y+C*A.y,c.z=b*x.z+C*A.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=e;y++)for(let x=1;x<=s;x++){let A=(s+1)*(y-1)+(x-1),E=(s+1)*y+(x-1),w=(s+1)*y+x,C=(s+1)*(y-1)+x;g.push(A,E,C),g.push(E,w,C)}}function v(){for(let y=0;y<=e;y++)for(let x=0;x<=s;x++)l.x=y/e,l.y=x/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var se=class extends Vi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function xa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function $_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,a=2*e-i;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,c=2*i-e;break;case Iu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),_=g*g,m=_*g,d=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*_+.5*g,x=p*m-p*_;for(let A=0;A!==a;++A)r[A]=d*o[h+A]+v*o[l+A]+y*o[c+A]+x*o[u+A];return r}},Th=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},wh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Jl:e=this.InterpolantFactoryMethodLinear;break;case Dc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Dc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&$_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Dc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,p=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[f+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Jl;var ks=class extends li{constructor(t,e,i){super(t,e,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Ea;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends li{};Ah.prototype.ValueTypeName="color";var Ch=class extends li{};Ch.prototype.ValueTypeName="number";var Rh=class extends Fr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},Za=class extends li{InterpolantFactoryMethodLinear(t){return new Rh(this.times,this.values,this.getValueSize(),t)}};Za.prototype.ValueTypeName="quaternion";Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends li{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ea;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ph=class extends li{};Ph.prototype.ValueTypeName="vector";var Ih=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},q_=new Ih,Lh=class{constructor(t){this.manager=t!==void 0?t:q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var So=class extends Be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ya=class extends So{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},hl=new xe,Of=new L,Ff=new L,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Of.setFromMatrixPosition(t.matrixWorld),e.position.copy(Of),Ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ff),e.updateMatrixWorld(),hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Bf=new xe,so=new L,ul=new L,Dh=class extends Ja{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Ne(2,1,1,1),new Ne(0,1,1,1),new Ne(3,1,1,1),new Ne(1,1,1,1),new Ne(3,0,1,1),new Ne(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(t.matrixWorld),i.position.copy(so),ul.copy(i.position),ul.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ul),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Bf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},Br=class extends So{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Nh=class extends Ja{constructor(){super(new Da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ka=class extends So{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new Nh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Zh="\\[\\]\\.:\\/",Z_=new RegExp("["+Zh+"]","g"),Yh="[^"+Zh+"]",Y_="[^"+Zh.replace("\\.","")+"]",J_=/((?:WC+[\/:])*)/.source.replace("WC",Yh),K_=/(WCOD+)?/.source.replace("WCOD",Y_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),Q_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),tx=new RegExp("^"+J_+K_+j_+Q_+"$"),ex=["material","materials","bones","map"],Uh=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z_,"")}static parseTrackName(t){let e=tx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ex.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Uh;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var kf=new xe,Eo=class{constructor(t,e,i=0,s=1/0){this.ray=new Os(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kf),this}intersectObject(t,e=!0,i=[]){return Oh(t,this,i,e),i.sort(Hf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Oh(t[s],this,i,e);return i.sort(Hf),i}};function Hf(n,t){return n.distance-t.distance}function Oh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Oh(r[o],t,e,!0)}}var Wi=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(mn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ja=class extends ki{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var fd={type:"change"},Kh={type:"start"},pd={type:"end"},sc=new Os,dd=new $n,nx=Math.cos(70*gs.DEG2RAD),ln=new L,Fn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=1e-6,rc=class extends ja{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zs.ROTATE,MIDDLE:zs.DOLLY,RIGHT:zs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ci,this._lastTargetPosition=new L,this._quat=new ci().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wi,this._sphericalDelta=new Wi,this._scale=1,this._panOffset=new L,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new L,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=sx.bind(this),this._onPointerDown=ix.bind(this),this._onPointerUp=rx.bind(this),this._onContextMenu=fx.bind(this),this._onMouseWheel=cx.bind(this),this._onKeyDown=lx.bind(this),this._onTouchStart=hx.bind(this),this._onTouchMove=ux.bind(this),this._onMouseDown=ox.bind(this),this._onMouseMove=ax.bind(this),this._interceptControlDown=dx.bind(this),this._interceptControlUp=px.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=Ue.NONE}update(t=null){let e=this.object.position;ln.copy(e).sub(this.target),ln.applyQuaternion(this._quat),this._spherical.setFromVector3(ln),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Fn:i>Math.PI&&(i-=Fn),s<-Math.PI?s+=Fn:s>Math.PI&&(s-=Fn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ln.setFromSpherical(this._spherical),ln.applyQuaternion(this._quatInverse),e.copy(this.target).add(ln),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ln.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=ln.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<nx?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Fn/60*this.autoRotateSpeed*t:Fn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ln.setFromMatrixColumn(e,0),ln.multiplyScalar(-t),this._panOffset.add(ln)}_panUp(t,e){this.screenSpacePanning===!0?ln.setFromMatrixColumn(e,1):(ln.setFromMatrixColumn(e,0),ln.crossVectors(this.object.up,ln)),ln.multiplyScalar(t),this._panOffset.add(ln)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ln.copy(s).sub(this.target);let r=ln.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Fn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Fn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Fn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ix(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function sx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function rx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=Ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ox(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ue.DOLLY;break;case zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}break;case zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Kh)}function ax(n){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function cx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(n.preventDefault(),this.dispatchEvent(Kh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(pd))}function lx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function hx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ue.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ue.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Kh)}function ux(n){switch(this._trackPointer(n),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ue.NONE}}function fx(n){this.enabled!==!1&&n.preventDefault()}function dx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function px(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var oc=class extends Dr{constructor(){super();let t=new Ae;t.deleteAttribute("uv");let e=new se({side:Qe}),i=new se,s=new Br(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new at(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new at(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new at(t,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new at(t,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new at(t,i);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new at(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new at(t,zr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new at(t,zr(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new at(t,zr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new at(t,zr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new at(t,zr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new at(t,zr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function zr(n){let t=new tn;return t.color.setScalar(n),t}var Si=n=>typeof n=="string"&&n.length<=1200&&/^(?:[0-9a-f]{4})+(?:\.(?:[0-9a-f]{4})+)*$/.test(n);function jh(n){return Si(n)?n.split(".").map(t=>t.match(/.{4}/g).map(e=>[parseInt(e.slice(0,2),16),Math.min(99,parseInt(e.slice(2),16))])):[]}function md(n,t,e){if(t(...n[0]),n.length===1){e(n[0][0]+.1,n[0][1],n[0][0]+.6,n[0][1]);return}for(let i=1;i<n.length-1;i++)e(...n[i],(n[i][0]+n[i+1][0])/2,(n[i][1]+n[i+1][1])/2);e(...n.at(-1),...n.at(-1))}function gd(n){let t=n.flat().map(r=>r[0]),e=n.flat().map(r=>r[1]),i=Math.min(...t)-4,s=Math.min(...e)-4;return{x:i,y:s,w:Math.max(...t)+4-i,h:Math.max(...e)+4-s}}function _d(n,t,e,i,s,r,o,a=1){let c=jh(t);if(!c.length)return;let l=gd(c),h=Math.min(s/l.w,r/l.h),u=c.reduce((p,g)=>p+g.length,0),f=Math.ceil(u*a);n.save(),n.translate(e+(s-l.w*h)/2-l.x*h,i+(r-l.h*h)/2-l.y*h),n.scale(h,h),n.strokeStyle=o,n.lineWidth=2.4,n.lineCap=n.lineJoin="round";for(let p of c){if(f<=0)break;let g=p.slice(0,f);f-=p.length,n.beginPath(),md(g,(_,m)=>n.moveTo(_,m),(..._)=>n.quadraticCurveTo(..._)),n.stroke()}n.restore()}function mx(n){return jh(n).map(t=>{let e="";return md(t,(i,s)=>{e+=`M${i} ${s}`},(...i)=>{e+=`Q${i.map(s=>Math.round(s*10)/10).join(" ")}`}),e})}function gx(n){let t=gd(jh(n));return`${t.x} ${t.y} ${t.w} ${t.h}`}function Qh(n,t){let e="http://www.w3.org/2000/svg",i=document.createElementNS(e,"svg");i.setAttribute("viewBox",gx(n)),i.setAttribute("class","hand"),i.setAttribute("role","img"),i.setAttribute("aria-label",t);let s=1.5;for(let r of mx(n)){let o=document.createElementNS(e,"path"),a=Math.min(1.1,.25+r.length/500);o.setAttribute("d",r),o.setAttribute("pathLength","1"),o.style.animationDelay=`${s}s`,o.style.animationDuration=`${a}s`,s+=a*.9,i.append(o)}return i}var ac=(n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]};function en(n,t,e){let i=n.length===4?`#${[...n.slice(1)].map(o=>o+o).join("")}`:n,s=t==="light"?[255,248,232]:[70,30,40];return`rgb(${[1,3,5].map((o,a)=>Math.round(parseInt(i.slice(o,o+2),16)*(1-e)+s[a]*e)).join(",")})`}function cc(n,t,e,i,s,r){if(typeof t!="string"||!/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)||Math.max(s,r)<14)return t;let o=n.createLinearGradient(e,i,e+s*.7,i+r);return o.addColorStop(0,en(t,"light",.28)),o.addColorStop(.5,t),o.addColorStop(1,en(t,"dark",.22)),o}var tu=null;function _x(){if(tu)return tu;let[n,t]=ac(256,256),e=t.createImageData(256,256),i=17;for(let s=0;s<e.data.length;s+=4){i=i*16807%2147483647;let r=i%2?255:60;e.data.set([r,r*.95,r*.86,i%34],s)}return t.putImageData(e,0,0),tu=n}function xd(n,t,e,i){let[s,r]=ac(n.width,n.height);return r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle=i,r.fillRect(0,0,s.width,s.height),r.globalCompositeOperation="destination-out",r.drawImage(n,t,e),s}function yd(n){let t=n.getContext("2d"),{width:e,height:i}=n,s=Math.max(3,Math.round(Math.min(e,i)*.012)),r=xd(n,-s,-s,"rgba(70,25,30,.55)"),o=xd(n,s*.6,s*.6,"rgba(255,246,220,.75)");t.save(),t.setTransform(1,0,0,1,0,0),t.globalCompositeOperation="source-atop",t.filter=`blur(${s*.7}px)`,t.drawImage(r,0,0),t.filter=`blur(${s*.25}px)`,t.drawImage(o,0,0),t.filter="none";let a=29,c=()=>(a=a*16807%2147483647)/2147483647;for(let l=0;l<46;l++){let h=c()*e,u=c()*i,f=(.05+c()*.14)*Math.max(e,i),p=t.createRadialGradient(h,u,0,h,u,f),g=l%2?"255,236,200":"130,60,70";p.addColorStop(0,`rgba(${g},.11)`),p.addColorStop(1,`rgba(${g},0)`),t.fillStyle=p,t.fillRect(h-f,u-f,f*2,f*2)}return t.fillStyle=t.createPattern(_x(),"repeat"),t.fillRect(0,0,e,i),t.restore(),n}function vd(n,t){let[e,i]=ac(n.width,n.height);i.drawImage(n,0,0),i.globalCompositeOperation="source-in",i.fillStyle="#fffaf0",i.fillRect(0,0,e.width,e.height);let[s,r]=ac(n.width,n.height);for(let o=0;o<20;o++)r.drawImage(e,Math.cos(o/20*Math.PI*2)*t,Math.sin(o/20*Math.PI*2)*t);return r.drawImage(n,0,0),s}function hn(n,t){let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}var ue='"Playfair Display", Georgia, serif',_s='"Be Vietnam Pro", system-ui, sans-serif',Ei=7,ce=()=>(Ei=Ei*16807%2147483647)/2147483647;function Tt(n,t,e,i,s,r,o=0){n.fillStyle=cc(n,r,t-i,e-s,i*2,s*2),n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fill()}function Te(n,t,e){let i=t.map(r=>r[0]),s=t.map(r=>r[1]);n.fillStyle=cc(n,e,Math.min(...i),Math.min(...s),Math.max(...i)-Math.min(...i),Math.max(...s)-Math.min(...s)),n.beginPath(),t.forEach(([r,o],a)=>a?n.lineTo(r,o):n.moveTo(r,o)),n.closePath(),n.fill()}function yt(n,t,e,i,s,r,o){n.fillStyle=cc(n,o,t,e,i,s),n.beginPath(),n.roundRect(t,e,i,s,r),n.fill()}function xx(n,t,e){let i=[];for(let s of t.split(`
`)){let r="";for(let o of s.split(/\s+/)){let a=r?`${r} ${o}`:o;r&&n.measureText(a).width>e?(i.push(r),r=o):r=a}i.push(r)}return i}function wn(n,t,e,i,s,r,o,a="700"){do n.font=`${a} ${r}px ${o}`,r-=2;while(n.measureText(t).width>s&&r>12);n.fillText(t,e,i)}function Md(){let[n,t]=hn(1024,1024);Ei=11,t.fillStyle="#dcc2a2",t.fillRect(0,0,1024,1024);for(let e=0;e<520;e++){let i=ce()*1024;t.strokeStyle=`rgba(${120+ce()*60},${70+ce()*40},30,${.03+ce()*.06})`,t.lineWidth=.5+ce()*3,t.beginPath(),t.moveTo(0,i),t.bezierCurveTo(340,i+ce()*30-15,680,i+ce()*30-15,1024,i),t.stroke()}return n}function bd(){let[n,t]=hn(512,512);Ei=19,t.fillStyle="#fbf9f5",t.fillRect(0,0,512,512);for(let e=0;e<512;e+=2)t.fillStyle=`rgba(110,96,80,${.02+ce()*.06})`,t.fillRect(0,e,512,1),t.fillStyle=`rgba(110,96,80,${.02+ce()*.05})`,t.fillRect(e,0,1,512);for(let e=0;e<260;e++)t.fillStyle=`rgba(255,255,255,${ce()*.4})`,t.fillRect(ce()*512,ce()*512,10+ce()*40,1);return n}function Sd(n,t,e,i){n.fillStyle=i,n.fillRect(0,0,t,e),Ei=5;for(let s=0;s<2500;s++)n.fillStyle=`rgba(120,90,50,${ce()*.05})`,n.fillRect(ce()*t,ce()*e,2,2);n.strokeStyle="#d4b26a",n.lineWidth=5,n.strokeRect(26,26,t-52,e-52),n.lineWidth=1.5,n.strokeRect(40,40,t-80,e-80)}function yx(n,t,e){n.save(),n.shadowColor="rgba(80,50,20,.25)",n.shadowBlur=24,n.shadowOffsetY=10,yt(n,890,80,460,520,10,"#fffaf0"),n.restore(),n.strokeStyle="#d4b26a",n.lineWidth=2,n.strokeRect(904,94,432,492),n.textAlign="center",n.fillStyle=e.accent,wn(n,t.title,890+460/2,172,396,48,ue,"italic 700"),n.fillStyle="#d4b26a",n.fillRect(890+460/2-70,198,140,2),n.fillStyle="#4a3a2c";let a=Si(t.ink),c=46,l;do n.font=`400 ${c}px ${_s}`,l=xx(n,t.message,384),c-=1;while(l.length*(c*1.6)>(a?238:300)&&c>15);l.forEach((h,u)=>n.fillText(h,890+460/2,256+u*c*1.65)),n.fillStyle=e.accent,a?_d(n,t.ink,960,482,320,92,e.accent):wn(n,t.signature,890+460/2,560,390,28,ue,"italic 400"),Tt(n,1344,510,34,34,"#a8202c"),Tt(n,1344,510,22,22,"#c63844")}function vx(n,t,e,i,s,r){yt(n,t-14,e-14,i+28,s+28,6,"#a8703e");let o=n.createLinearGradient(0,e,0,e+s);o.addColorStop(0,r[0]),o.addColorStop(1,r[1]),n.fillStyle=o,n.fillRect(t,e,i,s),Ei=23;for(let a=0;a<150;a++){let c=t+ce()*i,l=e+s*.45+ce()*s*.5;Tt(n,c,l,8+ce()*12,6+ce()*9,ce()>.45?"#6c9a52":"#d8463c",ce()*3)}n.fillStyle="#a8703e",n.fillRect(t+i/2-5,e,10,s),n.fillRect(t,e+s/2-5,i,10)}var nn={},Gs={},sn={teacher(n,t,e){vx(n,80,250,230,380,["#bfe3f2","#fbe9c8"]),yt(n,300,250,600,360,10,"#9a6a3c"),yt(n,318,268,564,324,4,"#1f4a39"),n.textAlign="center",n.fillStyle="#f6f1dc",wn(n,t.cover,600,350,520,54,ue,"italic 700"),n.font=`400 25px ${_s}`,n.fillText("“Một chữ cũng là thầy, nửa chữ cũng là thầy”",600,415),n.fillText("Chào mừng ngày Nhà giáo Việt Nam 20-11",600,470),n.fillStyle="#efe3cc",n.fillRect(44,900,1312,8)},lotus(n,t,e){let i=n.createLinearGradient(0,200,0,960);i.addColorStop(0,"#153a4a"),i.addColorStop(1,"#4c8b84"),yt(n,70,70,780,890,390,i),Ei=31;for(let s=0;s<90;s++)Tt(n,120+ce()*680,140+ce()*420,1+ce()*2.5,1+ce()*2.5,"#fff4c8");n.save(),n.shadowColor="#ffe9a0",n.shadowBlur=80,Tt(n,460,230,105,105,"#fdf0bd"),n.restore();for(let[s,r,o]of[[240,780,1],[650,830,1.3],[440,900,.9]])Tt(n,s,r,130*o,34*o,"rgba(40,120,90,.85)");n.textAlign="center",n.fillStyle="#fdf0bd",wn(n,t.cover,460,405,640,62,ue,"italic 700")},rose(n,t,e){let i=n.createLinearGradient(0,100,0,960);i.addColorStop(0,"#fbd9dd"),i.addColorStop(1,"#f3b7c0"),yt(n,70,70,780,890,24,i),Ei=43;for(let s=0;s<260;s++){let r=80+ce()*760,o=ce()>.5?80+ce()*170:700+ce()*250;Tt(n,r,o,22,16,["#7ba35f","#5f8a4c"][s%2],ce()*3),s%3===0&&Ad(n,r,o,14+ce()*20)}n.textAlign="center",n.fillStyle="#a4223c",wn(n,t.cover,460,340,660,72,ue,"italic 700")},birthday(n,t,e){let i=n.createLinearGradient(0,70,0,960);i.addColorStop(0,"#3a2470"),i.addColorStop(1,"#7c4fae"),yt(n,70,70,780,890,24,i);let s=["#ffd166","#ef6f8f","#6fd0c0","#9ec5ff"];for(let r=0;r<13;r++){let o=100+r*60,a=140+Math.sin(r/12*Math.PI)*60;Te(n,[[o,a],[o+46,a+6],[o+22,a+66]],s[r%4])}Ei=51;for(let r=0;r<160;r++)Tt(n,90+ce()*740,250+ce()*690,4,7,s[r%4],ce()*3);n.textAlign="center",n.fillStyle="#ffe9a8",wn(n,t.cover,460,340,680,76,ue,"italic 700")},christmas(n,t,e){let i=n.createLinearGradient(0,70,0,960);i.addColorStop(0,"#0b1e3a"),i.addColorStop(1,"#2d5d7c"),yt(n,70,70,780,890,24,i),Ei=61;for(let s=0;s<220;s++)Tt(n,90+ce()*740,90+ce()*760,1+ce()*4,1+ce()*4,"#fff");Tt(n,700,230,66,66,"#fdf3c4");for(let s=0;s<12;s++){let r=100+s*65,o=110+ce()*130;Te(n,[[r-45,880],[r,880-o],[r+45,880]],"#12402e")}yt(n,70,860,780,100,20,"#e8f3fa"),n.textAlign="center",n.fillStyle="#fff5d6",wn(n,t.cover,460,360,680,72,ue,"italic 700")}};function Mx(n,t,e){let a=Math.max(780/e.width,890/e.height);n.save(),n.beginPath(),n.roundRect(70,70,780,890,24),n.clip(),n.drawImage(e,70+(780-e.width*a)/2,70+(890-e.height*a)/2,e.width*a,e.height*a);let c=n.createLinearGradient(0,70,0,330);c.addColorStop(0,"rgba(0,0,0,.6)"),c.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=c,n.fillRect(70,70,780,260),n.restore(),n.textAlign="center",n.fillStyle="#fff6da",wn(n,t.cover,70+780/2,180,700,66,ue,"italic 700")}function Ed(n,t,e){let[i,s]=hn(1400,1e3);return Sd(s,1400,1e3,t.paper),e?Mx(s,n,e):sn[t.id](s,n,t),yx(s,n,t),i}function Td(n){let[t,e]=hn(1400,1e3);return Sd(e,1400,1e3,n.floor),nn[n.id]?.(e),t}function wd(n,t){let[e,i]=hn(1400,1e3);i.fillStyle=t.coverBg,i.fillRect(0,0,1400,1e3),i.strokeStyle="#d4b26a",i.lineWidth=8,i.strokeRect(50,50,1300,900),i.lineWidth=2,i.strokeRect(72,72,1256,856);for(let s of[170,135])i.beginPath(),i.arc(700,360,s,0,Math.PI*2),i.stroke();return i.textAlign="center",i.font=`150px ${ue}`,i.fillStyle="#e9ca82",i.fillText(t.emblem,700,412),wn(i,n.cover,700,700,1100,100,ue,"italic 700"),i.font=`400 34px ${_s}`,i.fillText("Bấm hoặc kéo mép bìa để mở",700,840),e}function Ad(n,t,e,i){Tt(n,t,e,i,i,"#b8203c");for(let s=0;s<5;s++){let r=s*1.26;Tt(n,t+Math.cos(r)*i*.5,e+Math.sin(r)*i*.5,i*.55,i*.55,s%2?"#d93a56":"#c42a47")}Tt(n,t,e,i*.42,i*.42,"#ee6a7e")}function Ao(n,t,e,i,s){n.strokeStyle="#4f7a3a",n.lineWidth=7,n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(t,(e+s)/2,i,s),n.stroke()}function lc(n,t,e,i){for(let[s,r]of[[-1.15,"#e98bab"],[1.15,"#e98bab"],[-.68,"#f2a6c0"],[.68,"#f2a6c0"],[-.28,"#f8c4d5"],[.28,"#f8c4d5"],[0,"#fcdbe5"]])Tt(n,t+Math.sin(s)*42*i,e-Math.cos(s)*42*i,22*i,54*i,r,s);Tt(n,t,e-4*i,30*i,12*i,"#f4cf4a")}var hi={vase(n){for(let[t,e]of[[90,130],[200,80],[300,150],[150,200],[250,205]])Ao(n,200,380,t,e),lc(n,t,e,.8);n.fillStyle="#f7f3ea",n.beginPath(),n.moveTo(165,350),n.bezierCurveTo(90,400,110,490,160,500),n.lineTo(240,500),n.bezierCurveTo(290,490,310,400,235,350),n.fill(),yt(n,158,335,84,24,8,"#d9c590")},roses(n){let t=[[110,150],[200,90],[290,140],[155,230],[250,225],[90,260],[315,250],[205,175]];for(let[e,i]of t)Ao(n,200,440,e,i),Tt(n,e+18,i+40,26,13,"#5f8a4c",.6);for(let[e,i]of t)Ad(n,e,i,38);Te(n,[[120,340],[280,340],[240,500],[160,500]],"#f4e0c4"),yt(n,150,395,100,24,8,"#c63844")},lotus(n){Tt(n,200,460,190,40,"#2f7a58"),Tt(n,100,440,90,24,"#3d9268"),Ao(n,200,460,200,270),Ao(n,200,460,90,340),Ao(n,200,460,320,330),lc(n,200,270,1.7),lc(n,90,340,.8),lc(n,320,330,.9)},figure(n){n.fillStyle="#2a1c18",n.beginPath(),n.roundRect(142,50,116,175,56),n.fill(),Tt(n,200,108,42,50,"#f3cdb0"),n.fillStyle="#2a1c18",n.beginPath(),n.ellipse(200,80,46,28,0,Math.PI,0),n.fill(),Tt(n,183,108,5,6,"#33231d"),Tt(n,217,108,5,6,"#33231d"),n.strokeStyle="#b5485a",n.lineWidth=4,n.beginPath(),n.arc(200,124,14,.3,Math.PI-.3),n.stroke(),Te(n,[[168,170],[232,170],[252,280],[275,450],[200,462],[125,450],[148,280]],"#fdfaf4"),Te(n,[[168,175],[120,270],[170,305],[185,285],[150,262],[178,225]],"#f1ebdf"),Te(n,[[232,175],[280,260],[235,310],[218,288],[252,258],[222,222]],"#f1ebdf"),yt(n,168,268,70,52,6,"#8a3a3a"),Te(n,[[170,455],[195,455],[192,495],[166,495]],"#fdfaf4"),Te(n,[[205,455],[230,455],[234,495],[208,495]],"#fdfaf4")},books(n){[["#8a2f3b",440],["#2f5d7c",405],["#3f7a4a",370],["#c08a2c",335]].forEach(([t,e],i)=>{yt(n,40+i*10,e,220-i*14,34,5,t),yt(n,52+i*10,e+8,196-i*14,6,3,"#f2e6c4")}),yt(n,292,462,90,16,6,"#8a5a2c"),yt(n,330,420,14,46,4,"#8a5a2c"),Tt(n,337,350,62,62,"#4aa0c8"),Tt(n,315,335,26,18,"#7bb86a",.5),Tt(n,358,372,22,28,"#7bb86a",-.3)},cake(n){[[55,380,290,110],[90,285,220,100],[125,205,150,85]].forEach(([t,e,i,s],r)=>{yt(n,t,e,i,s,14,["#f6c9a8","#f9dcc0","#fcead6"][r]),yt(n,t,e,i,24,12,"#ef6f8f");for(let o=t+14;o<t+i-8;o+=30)Tt(n,o,e+25,12,18,"#ef6f8f");for(let o=t+28;o<t+i-14;o+=44)Tt(n,o,e+s*.65,8,8,["#6fd0c0","#9ec5ff","#ffd166"][r])});for(let t of[160,200,240])yt(n,t-6,135,12,72,4,"#6fa8ff"),Tt(n,t,112,11,24,"#ffb020"),Tt(n,t,118,6,13,"#fff0a0")},balloons(n){[[120,130,"#ef6f8f"],[250,90,"#ffd166"],[300,210,"#6fd0c0"]].forEach(([t,e,i])=>{n.strokeStyle="#a89c92",n.lineWidth=3,n.beginPath(),n.moveTo(t,e+70),n.quadraticCurveTo(t+30,330,200,500),n.stroke(),Tt(n,t,e,62,78,i),Tt(n,t-20,e-28,14,22,"rgba(255,255,255,.55)",.5)})},gift(n){yt(n,90,330,220,165,8,"#c63844"),yt(n,75,290,250,56,8,"#dc4c58"),n.fillStyle="#f4cf6a",n.fillRect(185,290,30,205),Tt(n,158,268,48,24,"#f4cf6a",.4),Tt(n,242,268,48,24,"#f4cf6a",-.4),Tt(n,200,282,18,16,"#dcae3c")},tree(n){yt(n,178,430,44,70,4,"#6b3f28");for(let[t,e]of[[450,340],[350,280],[255,215],[170,150]])Te(n,[[200-e/2,t],[200,t-150],[200+e/2,t]],"#1f6b42"),Te(n,[[200-e/4,t-70],[200,t-150],[200+e/4,t-70]],"#2b8454");for(let[t,e,i]of[[140,420,"#e8404c"],[255,400,"#ffd166"],[190,330,"#6fa8ff"],[160,270,"#ffd166"],[235,255,"#e8404c"],[200,175,"#6fd0c0"]])Tt(n,t,e,13,13,i);n.font="80px serif",n.textAlign="center",n.fillStyle="#ffd94a",n.fillText("★",200,55)},snowman(n){Tt(n,200,400,100,96,"#f4f9ff"),Tt(n,200,270,74,72,"#fbfdff"),Tt(n,200,168,54,52,"#fff"),yt(n,148,112,104,18,6,"#27303f"),yt(n,165,50,70,66,6,"#27303f"),Tt(n,182,160,6,7,"#27303f"),Tt(n,218,160,6,7,"#27303f"),Te(n,[[200,174],[260,188],[200,192]],"#f08a30"),yt(n,150,205,100,26,12,"#c63844"),yt(n,222,218,26,80,10,"#c63844");for(let t of[262,300,370])Tt(n,200,t,9,9,"#27303f")}};function Cd(n){let[t,e]=Gs[n]||[400,500],i=t>1e3?1.5:2,[s,r]=hn(t*i,e*i);return r.scale(i,i),hi[n](r),vd(yd(s),5)}var Xs=99,In=()=>(Xs=Xs*16807%2147483647)/2147483647;function eu(n,t){let e=n.createLinearGradient(0,70,0,960);t.forEach((i,s)=>e.addColorStop(s/(t.length-1),i)),yt(n,70,70,780,890,24,e)}function nu(n,t,e,i=230){n.textAlign="center",n.fillStyle=e,n.save(),n.shadowColor="rgba(0,0,0,.25)",n.shadowBlur=10,wn(n,t,460,i,700,70,ue,"italic 700"),n.restore()}function Rd(n,t,e,i,s="rgba(255,255,255,.9)"){for(let[r,o,a]of[[0,0,40],[42,-18,46],[88,0,36],[44,12,48]])Tt(n,t+r*i,e+o*i,a*i,a*.72*i,s)}function Co(n,t,e,i,s,r,o,a){for(let c=0;c<o;c++){let l=In()*Math.PI*2,h=Math.sqrt(In());Tt(n,t+Math.cos(l)*i*h,e+Math.sin(l)*s*h,a*(.6+In()),a*(.5+In()*.6),r[c%r.length],In()*3)}}function qe(n,t,e,i="#5e3a24"){n.strokeStyle=i,n.lineCap="round",n.lineWidth=e,n.beginPath(),n.moveTo(...t[0]),n.quadraticCurveTo(...t[1],...t[2]),n.stroke()}function Ws(n,t,e,i,s,r,o){n.save(),n.translate(t,e),n.scale(i,i);for(let a of[-1,1])yt(n,a*13-9,-86,18,76,7,r),Tt(n,a*14,-6,14,8,"#4a342c"),qe(n,[[a*30,-180],[a*46,-150],[a*40,-112]],15,s==="#fbfbf8"?"#eeeae2":s),Tt(n,a*40,-108,8,9,"#f6cdb2");yt(n,-34,-198,68,122,24,s),qe(n,[[0,-176],[1,-130],[0,-84]],1.5,"rgba(120,90,80,.35)"),o&&(Te(n,[[-20,-198],[20,-198],[0,-170]],o),Te(n,[[-4,-174],[4,-174],[12,-140],[2,-148]],o),Te(n,[[-4,-174],[4,-174],[-12,-142],[-2,-150]],o)),yt(n,-9,-208,18,16,6,"#eebf9f"),Tt(n,0,-240,41,40,"#2b1a17"),Tt(n,0,-232,35,36,"#f8d3b9");for(let a of[-1,1])Tt(n,a*35,-230,7,9,"#f2c4a6"),Tt(n,a*20,-219,8,5,"rgba(240,120,110,.4)"),Tt(n,a*13,-233,5,6.5,"#33211d"),Tt(n,a*13+2,-236,1.8,2,"#fff"),qe(n,[[a*7,-246],[a*13,-249],[a*20,-246]],2,"#4a2e26");qe(n,[[-8,-216],[0,-208],[8,-216]],2.6,"#b84a50"),n.fillStyle="#2b1a17",n.beginPath(),n.moveTo(-39,-236),n.bezierCurveTo(-40,-296,40,-296,39,-236),n.bezierCurveTo(30,-262,14,-266,4,-264),n.bezierCurveTo(-8,-256,-28,-258,-39,-236),n.fill(),qe(n,[[-22,-270],[-4,-282],[18,-274]],4,"rgba(255,210,180,.28)"),n.restore()}sn.schoolyard=(n,t)=>{eu(n,["#8fcdf0","#d8eff8","#fdf0d0"]),Xs=101;for(let[e,i,s]of[[130,360,1],[560,310,1.2],[330,460,.8]])Rd(n,e,i,s);for(let e=0;e<9;e++)Co(n,110+e*92,800,80,90,["#79a96a","#5f9460","#8fb878"],60,18);yt(n,70,840,780,120,10,"#c9d9a8"),nu(n,t.cover,"#b3261e")};sn.tet=(n,t)=>{eu(n,["#9c1219","#c92a24","#e8663a"]),Tt(n,460,520,250,250,"#f7c65a"),Tt(n,460,520,205,205,"#fbdc8a"),Xs=111;for(let[e,i,s]of[[190,340,"#ffe27a"],[720,380,"#ffb0a0"],[660,180,"#ffe27a"],[200,150,"#fff1c0"]])for(let r=0;r<18;r++){let o=r/18*Math.PI*2,a=50+In()*40;qe(n,[[e+Math.cos(o)*14,i+Math.sin(o)*14],[e+Math.cos(o)*a*.6,i+Math.sin(o)*a*.6],[e+Math.cos(o)*a,i+Math.sin(o)*a]],3,s),Tt(n,e+Math.cos(o)*(a+9),i+Math.sin(o)*(a+9),4,4,s)}for(let e=0;e<6;e++)Tt(n,120+e*140,900,140,90,e%2?"#8a1a1a":"#a52620");nu(n,t.cover,"#fff0bc",262)};sn.beach=(n,t)=>{eu(n,["#4b4f94","#c8688c","#f59a62","#fbd27a"]),n.save(),n.shadowColor="#ffd98a",n.shadowBlur=90,Tt(n,470,590,140,140,"#ffe3a0"),n.restore(),Xs=121;for(let[e,i,s]of[[110,330,1.1],[600,400,1],[380,300,.6]])Rd(n,e,i,s,"rgba(255,196,184,.75)");yt(n,70,640,780,320,8,"#3e6f9c");for(let e=0;e<90;e++){let i=655+In()*280,s=e<40?400+In()*120:90+In()*710;yt(n,s,i,30+In()*40,4,2,e<40?"rgba(255,220,140,.8)":"rgba(190,225,245,.45)")}nu(n,t.cover,"#fff3d6")};nn.schoolyard=n=>{for(let t=60;t<1340;t+=128)for(let e=60;e<940;e+=110)yt(n,t+3,e+3,Math.min(122,1337-t),Math.min(104,937-e),6,(t+e)%256<128?"#d9a184":"#cf9276")};nn.tet=n=>{yt(n,70,70,1260,860,20,"#a6201f"),yt(n,480,70,440,860,0,"#bc2c24"),n.strokeStyle="#f0c050",n.lineWidth=8,n.strokeRect(100,100,1200,800);for(let t=160;t<880;t+=130)for(let e of[180,1220])Tt(n,e,t,26,26,"#f0c050")};nn.beach=n=>{let t=n.createLinearGradient(0,40,0,960);t.addColorStop(0,"#3e6f9c"),t.addColorStop(.42,"#7fb8c8"),t.addColorStop(.5,"#f4ead0"),t.addColorStop(.58,"#ecd09a"),t.addColorStop(1,"#dcb878"),yt(n,50,50,1300,900,16,t),Xs=131;for(let e=0;e<900;e++)Tt(n,60+In()*1280,560+In()*380,2,2,"rgba(140,100,50,.35)")};var ze=(n,t,e,i)=>{Gs[n]=[t,e],hi[n]=s=>{Xs=7+n.length*31,i(s)}};ze("school",1200,620,n=>{for(let t of[40,820])yt(n,t,220,340,400,4,"#f4cf6e"),Te(n,[[t-20,224],[t+40,150],[t+300,150],[t+360,224]],"#b5452f");yt(n,360,150,480,470,4,"#f8da82"),Te(n,[[330,156],[600,20],[870,156]],"#c04e34"),Tt(n,600,100,34,34,"#fdf6e0"),qe(n,[[600,100],[600,90],[600,76]],5,"#333"),qe(n,[[600,100],[610,100],[622,104]],5,"#333");for(let t of[70,175,280,850,955,1060])for(let e of[270,440])yt(n,t,e,74,108,30,"#7a4a30"),yt(n,t+8,e+10,58,90,24,"#9fd0e4");for(let t of[400,520,640,760])yt(n,t,250,50,100,24,"#9fd0e4");yt(n,390,180,420,52,8,"#b3261e"),n.fillStyle="#ffe9a0",n.textAlign="center",n.font=`700 32px ${ue}`,n.fillText("TRƯỜNG MẾN YÊU",600,218),yt(n,525,420,150,200,60,"#6b3f28"),yt(n,596,430,8,190,2,"#4a2a1a")});ze("phoenix",600,700,n=>{qe(n,[[300,700],[280,520],[300,340]],46),qe(n,[[290,480],[200,400],[140,300]],22),qe(n,[[300,430],[400,360],[470,260]],22);for(let[t,e,i,s]of[[300,180,200,150],[130,280,120,100],[470,260,125,105],[300,320,150,90]])Co(n,t,e,i,s,["#4e8a3c","#5f9c46"],130,15),Co(n,t,e-20,i*.9,s*.8,["#e63a26","#f4592c","#cf2a1e"],150,12)});ze("flagpole",400,700,n=>{yt(n,110,660,100,40,6,"#a8a29a"),yt(n,152,40,16,640,6,"#d8d4cc"),Tt(n,160,36,18,18,"#e8c45a"),n.fillStyle="#da251d",n.beginPath(),n.moveTo(168,60),n.bezierCurveTo(240,30,300,96,390,62),n.lineTo(390,212),n.bezierCurveTo(300,246,240,180,168,210),n.fill();let t=[];for(let e=0;e<10;e++){let i=-Math.PI/2+e*Math.PI/5,s=e%2?20:50;t.push([278+Math.cos(i)*s,137+Math.sin(i)*s])}Te(n,t,"#ffde00")});ze("flowerbed",700,220,n=>{yt(n,20,150,660,70,12,"#a8603c"),Co(n,350,130,320,40,["#4e8a3c","#6aa84e"],260,14);for(let t=60;t<660;t+=54){let e=80+In()*55,i=["#f2527a","#ffd23c","#fff","#ff8a3c"][(t/54|0)%4];for(let s=0;s<5;s++)Tt(n,t+Math.cos(s*1.26)*14,e+Math.sin(s*1.26)*14,12,12,i);Tt(n,t,e,9,9,"#e8a020")}});ze("bench",500,260,n=>{for(let t of[70,410])yt(n,t,120,22,140,4,"#333a40");for(let t of[30,80,150])yt(n,30,t,440,34,8,"#a86a38")});ze("bike",600,420,n=>{n.lineWidth=14;for(let t of[130,470])n.strokeStyle="#2c3038",n.beginPath(),n.arc(t,300,108,0,Math.PI*2),n.stroke(),Tt(n,t,300,14,14,"#888");for(let t of[[[130,300],[230,170],[300,300]],[[130,300],[215,300],[300,300]],[[300,300],[370,190],[420,170]],[[230,170],[300,180],[400,180]],[[470,300],[440,230],[405,120]]])qe(n,t,12,"#2f8f8a");yt(n,195,150,80,22,10,"#4a2a1a"),yt(n,415,130,130,80,8,"#c8924c"),Co(n,480,115,70,40,["#f2527a","#fff","#ffd23c","#6aa84e"],60,13)});ze("pupils",600,500,n=>{Ws(n,130,495,1.5,"#fbfbf8","#243a66","#da251d"),Ws(n,310,495,1.65,"#fbfbf8","#243a66","#da251d"),Ws(n,480,495,1.4,"#fbfbf8","#243a66","#da251d")});ze("house",900,700,n=>{yt(n,110,300,680,400,4,"#f6d9a0"),Te(n,[[20,320],[190,130],[710,130],[880,320]],"#a43a28");for(let t=90;t<850;t+=46)Tt(n,t,312,25,22,"#7e2a1e");yt(n,230,100,440,40,18,"#7e2a1e"),Te(n,[[20,320],[0,270],[70,285]],"#7e2a1e"),Te(n,[[880,320],[900,270],[830,285]],"#7e2a1e");for(let t of[140,270,600,730])yt(n,t,330,34,370,6,"#8a2418");yt(n,345,420,210,280,6,"#6b2014"),yt(n,446,430,8,270,2,"#f0c050");for(let t of[425,475])Tt(n,t,575,11,11,"#f0c050");yt(n,300,345,300,62,6,"#c8201c"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 38px ${ue}`,n.fillText("Phúc · Lộc · Thọ",450,389);for(let t of[180,640]){yt(n,t,440,80,130,4,"#8a2418");for(let e=1;e<4;e++)yt(n,t+e*20-3,448,6,114,2,"#f6d9a0")}});function Pd(n,t,e){qe(n,[[260,590],[230,430],[300,320]],34);let i=[[[300,320],[250,200],[120,150]],[[295,340],[380,250],[440,110]],[[270,410],[160,330],[60,330]],[[285,370],[400,380],[480,300]],[[290,320],[290,180],[250,60]]];for(let s of i)qe(n,s,14);for(let[s,r,o]of i)for(let a=0;a<22;a++){let c=.25+a/22*.75,l=(1-c)**2*s[0]+2*(1-c)*c*r[0]+c*c*o[0]+In()*56-28,h=(1-c)**2*s[1]+2*(1-c)*c*r[1]+c*c*o[1]+In()*56-28;for(let u=0;u<5;u++)Tt(n,l+Math.cos(u*1.26)*10,h+Math.sin(u*1.26)*10,9,9,t[a%t.length]);Tt(n,l,h,5,5,e)}Te(n,[[170,590],[350,590],[325,698],[195,698]],"#2a5a8a"),yt(n,160,580,200,28,8,"#3a74a8")}ze("peach",520,700,n=>Pd(n,["#f48fb1","#f8bbd0","#ec6f98"],"#c2185b"));ze("apricot",520,700,n=>Pd(n,["#ffd21f","#ffe45c","#f9b800"],"#c96a00"));ze("lanterns",300,460,n=>{for(let[t,e,i]of[[90,170,1],[215,280,.85]]){yt(n,t-2,0,4,e-60*i,2,"#6a4a2a"),Tt(n,t,e,72*i,62*i,"#d81f1f");for(let s of[50,26])n.strokeStyle="#f0a030",n.lineWidth=3,n.beginPath(),n.ellipse(t,e,s*i,62*i,0,0,Math.PI*2),n.stroke();for(let s of[-70,56])yt(n,t-30*i,e+s*i,60*i,16*i,4,"#f0c050");for(let s=-3;s<=3;s++)yt(n,t+s*7*i,e+72*i,3,60*i,1,"#f0c050")}});ze("banhchung",460,340,n=>{for(let[t,e]of[[40,220],[230,220],[135,105]]){yt(n,t,e,185,115,10,"#3f7a34"),yt(n,t+12,e+10,161,18,6,"#58994a");for(let i of[55,120])yt(n,t+i,e,10,115,2,"#e8d8a0");yt(n,t,e+55,185,10,2,"#e8d8a0")}yt(n,190,60,75,55,8,"#c8201c")});ze("melon",420,300,n=>{yt(n,60,240,300,56,12,"#8a2418"),Tt(n,210,150,150,110,"#1f6b34");for(let t of[110,62,18])n.strokeStyle="#3f9a50",n.lineWidth=12,n.beginPath(),n.ellipse(210,150,t,104,0,0,Math.PI*2),n.stroke();Te(n,[[210,100],[262,150],[210,200],[158,150]],"#c8201c"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 44px ${ue}`,n.fillText("Lộc",210,166)});ze("firecrackers",220,640,n=>{yt(n,106,0,8,520,3,"#6a4a2a");for(let t=70;t<510;t+=36)for(let e of[-1,1])n.save(),n.translate(110,t),n.rotate(e*.7),yt(n,e>0?6:-76,-13,70,26,8,"#d81f1f"),yt(n,e>0?62:-76,-13,14,26,4,"#f0c050"),n.restore();Tt(n,110,565,66,66,"#d81f1f"),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 70px ${ue}`,n.fillText("Tết",110,590)});function Id(n,t){yt(n,20,10,140,580,10,"#c8201c"),n.strokeStyle="#f0c050",n.lineWidth=6,n.strokeRect(32,22,116,556),n.fillStyle="#ffe27a",n.textAlign="center",n.font=`700 54px ${ue}`,t.split(" ").forEach((e,i)=>n.fillText(e,90,100+i*92))}ze("coupletLeft",180,600,n=>Id(n,"Tết đến gia đình sum họp"));ze("coupletRight",180,600,n=>Id(n,"Xuân về con cháu bình an"));ze("tetKids",460,500,n=>{Ws(n,140,495,1.6,"#d81f1f","#fbe3b0","#f0c050"),Ws(n,320,495,1.45,"#f0b020","#b3261e","#d81f1f")});ze("wave",1400,240,n=>{n.fillStyle="#4f93b8",n.beginPath(),n.moveTo(0,240),n.lineTo(0,130);for(let t=0;t<1400;t+=175)n.bezierCurveTo(t+50,40,t+125,40,t+175,130);n.lineTo(1400,240),n.fill();for(let t=0;t<1400;t+=175)qe(n,[[t+40,85],[t+88,40],[t+136,85]],14,"#e8f8ff"),qe(n,[[t+60,175],[t+100,145],[t+150,178]],8,"#8cc4dc")});ze("lighthouse",360,700,n=>{Tt(n,180,690,175,70,"#6a5a58"),Te(n,[[110,650],[140,190],[220,190],[250,650]],"#faf4e8");for(let t of[260,400,540])Te(n,[[135-(t-190)*.065,t],[225+(t-190)*.065,t],[229+(t-190)*.065,t+62],[131-(t-190)*.065,t+62]],"#d23a2e");yt(n,120,172,120,24,6,"#333a48"),yt(n,140,100,80,74,6,"#ffe27a"),yt(n,177,100,6,74,1,"#333a48"),Te(n,[[125,104],[180,40],[235,104]],"#d23a2e")});ze("boat",520,480,n=>{yt(n,252,40,12,340,4,"#6b3f28"),Te(n,[[270,50],[270,350],[480,350]],"#fbf3e2"),Te(n,[[246,90],[246,350],[80,350]],"#f2825a"),Te(n,[[262,34],[330,54],[262,76]],"#d23a2e"),Te(n,[[40,372],[490,372],[420,460],[120,460]],"#8a4a2c"),yt(n,40,372,450,20,6,"#c8844c")});ze("palm",560,700,n=>{qe(n,[[230,700],[330,460],[280,230]],42,"#8a5a34");for(let t=660;t>270;t-=42)qe(n,[[245+(660-t)*.12,t],[270+(660-t)*.08,t+10],[300+(660-t)*.05,t]],5,"#6a4224");for(let[t,e,i,s]of[[150,80,40,260],[160,190,70,400],[240,40,150,70],[360,40,470,90],[440,140,540,290],[390,230,450,420]])n.fillStyle="#2f7a4a",n.beginPath(),n.moveTo(280,225),n.quadraticCurveTo(t,e,i,s),n.quadraticCurveTo(t+20,e+90,280,245),n.fill(),qe(n,[[280,232],[t+10,e+38],[i,s]],5,"#56a066");for(let[t,e]of[[255,258],[305,262],[282,285]])Tt(n,t,e,28,30,"#7a4a28")});ze("umbrella",480,460,n=>{yt(n,232,120,14,340,4,"#8a5a34");let t=["#ef5a5a","#fff4dc"];for(let e=0;e<6;e++)n.fillStyle=t[e%2],n.beginPath(),n.moveTo(240,40),n.lineTo(20+e*73.3,200),n.quadraticCurveTo(57+e*73.3,160,93.3+e*73.3,200),n.fill();yt(n,90,420,300,34,8,"#3fa8a0")});ze("shells",560,200,n=>{let t=[];for(let e=0;e<10;e++){let i=-Math.PI/2+e*Math.PI/5,s=e%2?34:85;t.push([110+Math.cos(i)*s,120+Math.sin(i)*s])}Te(n,t,"#f08a4a");for(let[e,i,s]of[[300,1,"#f8c8c0"],[440,.75,"#fbe8c8"]]){n.fillStyle=s,n.beginPath(),n.arc(e,195,90*i,Math.PI,0),n.fill();for(let r=1;r<6;r++)qe(n,[[e,195],[e,190],[e-Math.cos(r*Math.PI/6)*82*i,195-Math.sin(r*Math.PI/6)*82*i]],4,"#d8988c")}});ze("couple",420,500,n=>{Ws(n,140,495,1.65,"#fbfbf8","#3a5a8a"),Ws(n,280,495,1.5,"#ef6f8f","#ef6f8f")});ze("gulls",500,200,n=>{for(let[t,e,i]of[[100,120,1],[270,60,1.25],[420,130,.8]])qe(n,[[t-60*i,e],[t-28*i,e-40*i],[t,e]],10*i,"#fdfdfd"),qe(n,[[t,e],[t+28*i,e-40*i],[t+60*i,e]],10*i,"#fdfdfd")});var $s=5,Ke=()=>($s=$s*16807%2147483647)/2147483647;function Fe(n,t,e,i){if(Array.isArray(e)){let[s,r,o,a]=i,c=n.createLinearGradient(s,r,o,a);e.forEach((l,h)=>c.addColorStop(h/(e.length-1),l)),n.fillStyle=c}else n.fillStyle=e;n.fill(new Path2D(t))}function Me(n,t,e,i){n.strokeStyle=e,n.lineWidth=i,n.lineCap="round",n.stroke(new Path2D(t))}function ke(n,t,e,i,s,r,o=0){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fill()}function Ro(n,t,e,i,s){let r=n.createRadialGradient(t,e,0,t,e,i);r.addColorStop(0,s),r.addColorStop(1,s.replace(/[\d.]+\)$/,"0)")),n.fillStyle=r,n.fillRect(t-i,e-i,i*2,i*2)}function hc(n,t,e,i,s,r,o,a){n.save(),n.translate(t,e),n.rotate(r);let c=n.createLinearGradient(0,0,0,-i);c.addColorStop(0,o),c.addColorStop(1,a),n.fillStyle=c,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-s,-i*.25,-s*.8,-i*.8,0,-i),n.bezierCurveTo(s*.8,-i*.8,s,-i*.25,0,0),n.fill(),n.strokeStyle="rgba(190,60,100,.28)",n.lineWidth=1;for(let l of[-.35,0,.35])n.beginPath(),n.moveTo(0,-4),n.quadraticCurveTo(l*s,-i*.5,l*s*.35,-i*.86),n.stroke();n.restore()}function iu(n,t,e,i,s,r="#5d8a48"){n.save(),n.translate(t,e),n.rotate(s);let o=n.createLinearGradient(-i*.3,0,i*.3,-i);o.addColorStop(0,en(r,"dark",.3)),o.addColorStop(1,en(r,"light",.3)),n.fillStyle=o,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(-i*.42,-i*.55,0,-i),n.quadraticCurveTo(i*.42,-i*.55,0,0),n.fill(),n.strokeStyle="rgba(240,250,210,.5)",n.lineWidth=1.2,n.beginPath(),n.moveTo(0,-3),n.quadraticCurveTo(i*.05,-i*.5,0,-i*.88),n.stroke(),n.restore()}function uc(n,t,e,i){for(let s of[-1.45,1.45,-1.05,1.05])hc(n,t,e+12*i,78*i,25*i,s,"#fbe3ea","#e0668f");for(let s of[-.72,.72,-.2,.2])hc(n,t,e+8*i,92*i,27*i,s,"#fff0f2","#ea7ba2");ke(n,t,e-20*i,22*i,12*i,"#e9c23c");for(let s=0;s<18;s++)ke(n,t+(Ke()-.5)*46*i,e-26*i+(Ke()-.5)*16*i,2.6*i,2.6*i,"#fff0a0");for(let s of[-.95,.95])hc(n,t+s*8*i,e+14*i,62*i,25*i,s,"#fff6f6","#ee8fb0");hc(n,t,e+18*i,54*i,28*i,0,"#fffaf8","#f2a0bc")}function bx(n,t,e,i){ke(n,t,e,i,i,"#8e1330");for(let s=0;s<4;s++){let r=i*(1-s*.22),o=6-s;for(let a=0;a<o;a++){let c=a/o*Math.PI*2+s*.7,l=t+Math.cos(c)*r*.45,h=e+Math.sin(c)*r*.45,u=n.createRadialGradient(t,e,r*.1,l,h,r*.75);u.addColorStop(0,"#90152f"),u.addColorStop(1,["#d12f4c","#de4560","#ea6178","#f48896"][s]),ke(n,l,h,r*.55,r*.45,u,c+Math.PI/2),n.strokeStyle="rgba(255,210,215,.55)",n.lineWidth=Math.max(1,i*.035),n.beginPath(),n.ellipse(l,h,r*.55,r*.45,c+Math.PI/2,c-2.4,c-.7),n.stroke()}}ke(n,t,e,i*.13,i*.11,"#8e1330")}function Sx(n,t,e,i,s){let r=i-e,o=`M ${t-s*.28} ${e} C ${t-s*.18} ${e+r*.2} ${t-s*.62} ${e+r*.42} ${t-s*.46} ${e+r*.74} C ${t-s*.4} ${e+r*.9} ${t-s*.28} ${i} ${t-s*.24} ${i} L ${t+s*.24} ${i} C ${t+s*.28} ${i} ${t+s*.4} ${e+r*.9} ${t+s*.46} ${e+r*.74} C ${t+s*.62} ${e+r*.42} ${t+s*.18} ${e+r*.2} ${t+s*.28} ${e} Z`;Fe(n,o,["#b9c8cc","#ffffff","#f2efe6","#c3beb2"],[t-s/2,0,t+s/2,0]);for(let a of[.46,.8])Me(n,`M ${t-s*.43} ${e+r*a} Q ${t} ${e+r*(a+.07)} ${t+s*.43} ${e+r*a}`,"#d4af5a",4);for(let a=-2;a<=2;a++)for(let c=0;c<5;c++)ke(n,t+a*s*.14+Math.cos(c*1.26)*6,e+r*.63+Math.sin(c*1.26)*6,4.5,4.5,"#5f89b8");ke(n,t,e,s*.3,8,"#d9c48c"),Me(n,`M ${t-s*.28} ${e+r*.3} Q ${t-s*.38} ${e+r*.55} ${t-s*.28} ${e+r*.82}`,"rgba(255,255,255,.9)",7)}hi.vase=n=>{$s=41;for(let[t,e]of[[80,190],[320,205],[130,105],[275,115],[200,170]])Me(n,`M 200 372 Q ${(t+200)/2} ${e+130} ${t} ${e+12}`,"#5b7d3e",6);for(let[t,e,i,s]of[[165,330,-1.1,110],[235,330,1.1,115],[180,300,-.5,100],[225,295,.55,105],[200,330,.05,150]])iu(n,t,e,s,i);for(let[t,e,i]of[[130,105,.8],[275,115,.85],[80,190,.72],[320,205,.7],[200,170,1.05]])uc(n,t,e,i);Sx(n,200,342,496,190)};hi.lotus=n=>{$s=43;for(let[t,e,i]of[[200,455,190],[90,430,95],[315,440,90]]){let s=n.createRadialGradient(t,e-8,4,t,e,i);s.addColorStop(0,"#7db572"),s.addColorStop(1,"#256048"),ke(n,t,e,i,i*.22,s);for(let r=0;r<11;r++)Me(n,`M ${t} ${e} L ${t+Math.cos(r*.57)*i*.92} ${e+Math.sin(r*.57)*i*.2}`,"rgba(220,245,200,.4)",1.5)}Me(n,"M 200 455 Q 188 370 200 285","#4f7a3a",9),Me(n,"M 190 455 Q 110 420 92 345","#4f7a3a",7),Me(n,"M 212 455 Q 300 420 318 335","#4f7a3a",7),uc(n,200,262,1.7),uc(n,92,335,.82),uc(n,318,325,.95)};hi.roses=n=>{$s=47;let t=[[105,165],[200,92],[297,152],[150,238],[255,232],[82,265],[322,262],[205,172]];for(let[e,i]of t)Me(n,`M 200 372 Q ${(e+200)/2} ${i+80} ${e} ${i}`,"#4f7a3a",6);for(let e=0;e<42;e++)iu(n,200+(Ke()-.5)*250,190+Ke()*160,38+Ke()*22,(Ke()-.5)*3.6);for(let[e,i]of t)bx(n,e,i,40+Ke()*7);for(let e=0;e<40;e++)ke(n,200+(Ke()-.5)*300,90+Ke()*220,4,4,"#fffaf0");Fe(n,"M 115 345 L 285 345 L 232 498 L 168 498 Z",["#e8cfa8","#fff3de","#d8b88c"],[115,0,285,0]),Fe(n,"M 115 345 L 160 345 L 190 498 L 168 498 Z","rgba(160,100,60,.18)"),Fe(n,"M 148 398 L 252 398 L 246 420 L 154 420 Z","#b32a40"),Fe(n,"M 200 409 C 150 375 140 440 200 413 C 260 440 250 375 200 409 Z","#c9354c"),Me(n,"M 195 412 L 176 458 M 205 412 L 226 452","#b32a40",8)};hi.books=n=>{[["#8a2f3b",438,36,262],["#2f5d7c",404,252,244],["#3f7a4a",372,32,232],["#c08a2c",340,56,210]].forEach(([e,i,s,r],o)=>{let a=o===1?48:s,c=o===1?244:r;Fe(n,`M ${a} ${i} h ${c} q 8 17 0 34 h ${-c} q -12 -17 0 -34 Z`,[en(e,"light",.3),e,en(e,"dark",.35)],[0,i,0,i+34]),Fe(n,`M ${a+20} ${i+6} h ${c-24} v 22 h ${-(c-24)} Z`,["#fff8e6","#e8d9b0"],[0,i,0,i+30]);for(let l=i+10;l<i+28;l+=4)Me(n,`M ${a+22} ${l} h ${c-30}`,"rgba(150,120,70,.35)",1);Me(n,`M ${a+8} ${i+4} v 26 M ${a+15} ${i+4} v 26`,"#e8c45a",3)}),Fe(n,"M 290 496 q 0 -18 47 -18 q 47 0 47 18 Z",["#c89048","#6a4220"],[290,0,384,0]),Fe(n,"M 330 480 h 14 v -42 h -14 Z","#8a5a2c");let t=n.createRadialGradient(312,325,8,337,355,74);t.addColorStop(0,"#b9e6f4"),t.addColorStop(.55,"#3f9cc8"),t.addColorStop(1,"#14486e"),ke(n,337,355,62,62,t),Fe(n,"M 296 322 q 22 -26 46 -14 q 4 18 -16 22 q 12 14 -6 24 q -26 2 -24 -32 Z","#7cb264"),Fe(n,"M 348 354 q 26 -10 38 8 q -6 30 -26 40 q -18 -14 -12 -48 Z","#8cbc66"),Me(n,"M 275 355 Q 337 380 399 355 M 337 293 Q 305 355 337 417","rgba(255,255,255,.4)",1.5),Me(n,"M 382 308 A 66 66 0 0 1 337 421","#c99c40",7),ke(n,312,328,15,9,"rgba(255,255,255,.6)",-.7),ke(n,150,318,24,22,"#c8303c"),ke(n,142,310,8,6,"rgba(255,220,210,.8)",-.6),Me(n,"M 150 298 q 4 -14 14 -18","#5a3a20",4),iu(n,156,294,24,1.2)};Gs.figure=[400,700];hi.figure=n=>{let t=["#4a2c24","#2a1714","#1c0f10"],e=["#ffe3cf","#f6cbb0"],i=["#ffffff","#fdf8f2","#e4dbe6"];Fe(n,"M 205 42 C 142 38 126 100 132 158 C 136 220 108 270 130 320 C 150 342 176 318 182 296 L 250 250 C 282 214 272 160 272 130 C 272 76 250 44 205 42 Z",t,[130,40,280,320]),Fe(n,"M 168 470 C 150 540 134 600 128 650 L 196 658 L 204 520 L 222 656 L 286 646 C 272 590 258 520 240 468 Z",["#ffffff","#d9d2e0"],[128,0,290,0]);for(let s of[160,248])Fe(n,`M ${s-18} 654 q 20 -8 36 2 q 8 18 -4 22 h -30 q -12 -8 -2 -24 Z`,["#fbf0dc","#c9a878"],[s-20,650,s+20,680]);Fe(n,"M 188 188 L 218 188 L 220 214 L 238 224 C 258 232 262 262 252 292 C 242 318 236 330 238 352 C 244 400 272 470 296 598 C 244 624 160 626 106 600 C 132 478 164 404 168 352 C 168 328 158 316 152 290 C 144 258 150 232 170 224 L 188 214 Z",i,[110,200,300,610]),Me(n,"M 204 224 Q 232 244 242 272","#e7c978",3),Me(n,"M 188 214 Q 204 222 218 214","#d9c48c",5);for(let s of["M 178 346 Q 172 440 134 590","M 224 348 Q 240 450 270 588","M 204 410 Q 196 470 192 520","M 170 340 Q 204 356 238 342"])Me(n,s,"rgba(150,130,175,.3)",5);for(let[s,r]of[[145,570],[165,548],[132,596],[258,576],[275,592],[246,550]]){for(let o=0;o<5;o++)ke(n,s+Math.cos(o*1.26)*7,r+Math.sin(o*1.26)*7,5,5,"rgba(236,140,170,.75)");ke(n,s,r,3.5,3.5,"#e8b84a")}Me(n,"M 62 78 L 124 242","#9a6a34",7),Me(n,"M 62 78 L 70 99","#f3ead4",8),Fe(n,"M 170 228 C 142 240 126 268 108 250 L 108 228 C 118 220 134 226 142 232 C 152 218 164 216 176 220 Z",i,[108,220,176,260]),Me(n,"M 168 234 Q 140 262 112 246","rgba(150,130,175,.35)",4),ke(n,112,236,12,14,e[1],-.4),Fe(n,"M 236 226 C 262 244 276 288 272 322 C 268 342 240 338 212 330 L 214 308 C 232 308 246 310 248 304 C 246 280 238 262 226 250 Z",i,[212,230,276,340]),Fe(n,"M 160 282 L 236 268 L 248 326 L 172 342 Z",["#a8455a","#6e2238"],[160,270,248,340]),Fe(n,"M 168 288 L 230 277 L 239 319 L 177 331 Z","rgba(255,230,200,.18)"),Me(n,"M 172 342 L 248 326","#f6ecd2",6),ke(n,214,322,17,11,e[0],-.2);for(let s=0;s<3;s++)Me(n,`M ${200+s*6} ${316+s*5} h -14`,e[1],5);Fe(n,"M 190 172 h 28 v 34 q -14 10 -28 0 Z",e[1]),Fe(n,"M 204 66 C 170 66 160 94 162 124 C 164 158 186 188 205 190 C 226 188 248 160 248 124 C 248 90 238 66 204 66 Z",e,[170,70,250,190]),Ro(n,180,146,17,"rgba(240,110,110,.45)"),Ro(n,230,146,17,"rgba(240,110,110,.45)");for(let s of[186,224])ke(n,s,128,9,6.5,"#fff"),ke(n,s,129,5.5,6,"#4a2a20"),ke(n,s+2,126,2,2,"#fff"),Me(n,`M ${s-11} 124 Q ${s} 116 ${s+11} 123`,"#2a1410",3),Me(n,`M ${s-11} 111 Q ${s} 105 ${s+11} 110`,"#5a3428",2.5);Me(n,"M 204 134 q -4 14 3 17","rgba(180,110,90,.7)",2.5),Fe(n,"M 190 163 q 8 -6 15 -1 q 7 -5 15 1 q -6 13 -15 13 q -9 0 -15 -13 Z",["#e2606c","#b83a50"],[0,160,0,176]),Me(n,"M 192 163 q 13 5 26 0","#8e2438",1.5),Fe(n,"M 204 52 C 164 54 150 94 156 150 C 162 124 170 108 178 100 C 200 98 222 86 232 68 C 236 90 246 104 254 118 C 262 160 258 196 272 226 C 280 160 276 56 204 52 Z",t,[160,50,272,200]),Fe(n,"M 160 120 C 146 170 158 220 140 276 C 168 262 176 226 172 196 C 164 170 162 150 166 128 Z",t,[140,120,180,270]),Me(n,"M 190 64 Q 164 84 164 120 M 214 60 Q 244 74 250 108","rgba(255,205,170,.28)",4);for(let s=0;s<5;s++)ke(n,246+Math.cos(s*1.26)*10,84+Math.sin(s*1.26)*10,8,8,"#fff4f6");ke(n,246,84,6,6,"#f0b83c")};function Xi(n,t,e,i,s,r,o){let a=n.createLinearGradient(t,e,t,e+s);a.addColorStop(0,r),a.addColorStop(1,o),n.fillStyle=a,n.fillRect(t,e,i,s);for(let c=0;c<i*s/900;c++)n.fillStyle=Ke()>.5?"rgba(70,35,10,.16)":"rgba(255,225,180,.14)",n.fillRect(t+Ke()*Math.max(1,i-40),e+Ke()*s,Math.min(i,20+Ke()*40),1.5)}sn.teacher=(n,t)=>{$s=53;let e=n.createLinearGradient(0,70,0,960);e.addColorStop(0,"#fdf6e8"),e.addColorStop(1,"#f1e0c2"),n.fillStyle=e,n.fillRect(70,70,790,890),Xi(n,70,720,790,240,"#d8ac78","#b88450");for(let r=150;r<860;r+=90)Me(n,`M ${r} 728 v 230`,"rgba(110,70,30,.35)",3);Xi(n,70,708,790,22,"#a8703e","#7c4c26"),Xi(n,84,226,220,440,"#c08a52","#8a5a30");let i=n.createLinearGradient(0,240,0,650);i.addColorStop(0,"#9fd4ee"),i.addColorStop(1,"#fdeccb"),n.fillStyle=i,n.fillRect(100,242,188,408),n.save(),n.beginPath(),n.rect(100,242,188,408),n.clip(),Ro(n,240,300,150,"rgba(255,240,190,.9)"),Me(n,"M 288 640 Q 230 520 190 380 M 238 500 Q 170 460 124 470","#7a4a2c",9);for(let r=0;r<520;r++){let o=[[190,380],[124,470],[250,470],[170,580],[260,590],[130,620]][r%6],a=o[0]+(Ke()-.5)*100,c=o[1]+(Ke()-.5)*80;ke(n,a,c,4+Ke()*6,3+Ke()*4,["#e23a2c","#f2643a","#6f9c4e","#c9281e","#8cb860"][r%5],Ke()*3)}Fe(n,"M 100 242 L 188 242 L 100 420 Z","rgba(255,255,255,.22)"),n.restore(),Xi(n,189,242,10,408,"#c08a52","#8a5a30"),Xi(n,100,440,188,10,"#c08a52","#8a5a30"),Xi(n,72,656,244,24,"#d09a60","#8a5a30"),Fe(n,"M 72 214 C 150 220 130 330 88 380 C 120 470 96 560 78 650 L 72 650 Z",["#e8869a","#f7b8c4"],[72,0,130,0]),n.save(),n.shadowColor="rgba(80,45,20,.4)",n.shadowBlur=22,n.shadowOffsetY=12,Xi(n,322,246,540,372,"#c8925a","#86542a"),n.restore();let s=n.createLinearGradient(342,266,842,598);s.addColorStop(0,"#2f6650"),s.addColorStop(.5,"#1f4c3c"),s.addColorStop(1,"#163a2e"),n.fillStyle=s,n.fillRect(342,266,500,332);for(let r=0;r<26;r++)Ro(n,360+Ke()*460,290+Ke()*290,20+Ke()*50,"rgba(255,255,255,.05)");n.textAlign="center",n.fillStyle="#fdf6dc",wn(n,t.cover,592,352,460,52,ue,"italic 700"),Me(n,"M 470 374 Q 592 392 714 372","#f4d675",3),n.font=`italic 400 22px ${ue}`,n.fillStyle="#e9f2e4",n.fillText("“Một chữ cũng là thầy, nửa chữ cũng là thầy”",592,428),n.font=`500 20px ${_s}`,n.fillText("Chào mừng ngày Nhà giáo Việt Nam 20-11",592,474);for(let[r,o,a]of[[390,545,1],[795,540,.8]])for(let c=0;c<5;c++)ke(n,r+Math.cos(c*1.26)*17*a,o+Math.sin(c*1.26)*17*a,14*a,9*a,"rgba(255,190,200,.55)",c*1.26);Xi(n,330,614,524,16,"#d8a468","#8a5a30");for(let[r,o]of[[380,"#fff"],[430,"#ffd84a"],[470,"#ff9aa8"]])n.fillStyle=o,n.fillRect(r,606,32,8);ke(n,200,150,52,52,"#9a6636"),ke(n,200,150,42,42,"#fffaf0"),Me(n,"M 200 150 v -28 M 200 150 l 20 10","#4a2a1a",5),Fe(n,"M 690 238 l 34 -26 l 6 18 l 30 -30 l -10 34 l 26 4 Z",["#f6d67a","#c8982c"],[690,200,780,240]),Ro(n,120,120,420,"rgba(255,236,180,.35)")};nn.teacher=n=>{$s=57,Xi(n,60,60,1280,880,"#f0d8b0","#e2c08c");for(let t=60;t<=940;t+=80){Me(n,`M 60 ${t} H 1340`,"rgba(130,90,45,.35)",2.5);for(let e=60+t/80%3*140;e<1340;e+=420)Me(n,`M ${e} ${t} v ${Math.min(80,940-t)}`,"rgba(130,90,45,.35)",2)}n.strokeStyle="#d4b26a",n.lineWidth=6,n.strokeRect(78,78,1244,844)};var xs=3,ee=()=>(xs=xs*16807%2147483647)/2147483647,be=(n,t,e,i)=>{Gs[n]=[t,e],hi[n]=s=>{xs=13+n.length*91,s.lineJoin=s.lineCap="round",i(s,t,e),/^(dl|ho)[A-Z]/.test(n)&&Ex(s,t,e)}};function Ex(n,t,e){let i=new Path2D;i.rect(40,0,t-80,e);for(let s=e-20,r=0;s>-40;s-=46,r++){let o=r===0?26:r===1?8:0;i.ellipse(42+o,s,38,32,0,0,Math.PI*2),i.closePath(),i.ellipse(t-42-o,s,38,32,0,0,Math.PI*2),i.closePath()}n.globalCompositeOperation="destination-in",n.fillStyle="#000",n.fill(i,"nonzero"),n.globalCompositeOperation="source-over"}var Tx="rgba(52,34,40,.75)";function Z(n,t,e,i=1.6,s=Tx){let r=typeof t=="string"?new Path2D(t):t;e&&(n.fillStyle=e,n.fill(r)),i&&(n.strokeStyle=s,n.lineWidth=i,n.stroke(r))}function Lt(n,t,e,...i){let s=n.createLinearGradient(0,t,0,e);return i.forEach((r,o)=>s.addColorStop(o/(i.length-1),r)),s}function Nt(n,t,e,i,s,r,o=0){n.fillStyle=r,n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fill()}function Vr(n,t,e,i,s=0){let r=[["#2f6b45","#163f2e"],["#3f7d4a","#1d4a33"],["#55904e","#28583a"]][s%3];n.fillStyle="#5a3a24",n.fillRect(t-i*.03,e-i*.12,i*.06,i*.12);for(let o=0;o<6;o++){let a=e-i*(.08+o*.145),c=i*(.24-o*.034),l=new Path2D;l.moveTo(t,a-i*.24);for(let u=1;u<=4;u++)l.lineTo(t+c*(u/4)+(u%2?2:-2),a-i*.24+i*.24*(u/4));for(let u=6;u>=0;u--)l.lineTo(t-c+c*2*u/6,a+(u%2?-i*.025:i*.02));l.closePath();let h=n.createLinearGradient(t-c,0,t+c,0);h.addColorStop(0,en(r[0],"light",.25)),h.addColorStop(.5,r[0]),h.addColorStop(1,r[1]),Z(n,l,h,.9)}}function Ze(n,t,e,i,s,r,o,a){for(let c=0;c<o;c++){let l=ee()*6.28,h=Math.sqrt(ee()),u=t+Math.cos(l)*i*h,f=e+Math.sin(l)*s*h,p=a*(.6+ee()*.7),g=r[c%r.length];for(let _=0;_<5;_++)Nt(n,u+Math.cos(_*1.256)*p*.55,f+Math.sin(_*1.256)*p*.55,p*.5,p*.5,_>2?en(g,"dark",.12):g);Nt(n,u,f,p*.26,p*.26,"#ffe27a")}}function fc(n,t,e,i,s){Nt(n,t,e,i,i*.92,en(s,"dark",.4));for(let r=0;r<26;r++){let o=ee()*6.28,a=Math.sqrt(ee())*i*.86,c=t+Math.cos(o)*a,l=e+Math.sin(o)*a*.92,h=i*.2,u=en(s,a<i*.5&&l<e?"light":"dark",ee()*.35);for(let f=0;f<4;f++)Nt(n,c+Math.cos(f*1.57)*h*.6,l+Math.sin(f*1.57)*h*.6,h*.55,h*.55,u);Nt(n,c,l,h*.2,h*.2,"#fff6d0")}}function Bn(n,t,e,i,s,r,o=13){for(let a=0;a<r;a++){let c=ee()*6.28,l=Math.sqrt(ee());Nt(n,t+Math.cos(c)*i*l,e+Math.sin(c)*s*l,o*(.6+ee()*.6),o*.36,["#3c7a3e","#57994a","#79b45a","#2c6038"][a%4],ee()*6.28)}}function dc(n,t,e,i,s){let r=new Path2D;r.moveTo(6,t);let o=6,a=e(0);r.lineTo(o,a);for(let c=1;c<=i;c++){let l=6+(n-12)*c/i,h=e(c/i);r.bezierCurveTo(o+(l-o)*.05,Math.min(a,h)-s,l-(l-o)*.05,Math.min(a,h)-s,l,h),o=l,a=h}return r.lineTo(n-6,t),r.closePath(),r}be("dlSky",1400,680,(n,t,e)=>{let i=dc(t,e,s=>250-Math.sin(s*Math.PI)*175,15,46);n.save(),n.clip(i),n.fillStyle=Lt(n,0,e,"#4f9fe0","#a8d8f4","#fdf0d0","#f6d8b0"),n.fillRect(0,0,t,e);for(let[s,r,o]of[[180,190,1.2],[420,90,1],[760,70,1.3],[1080,130,1.1],[1260,230,1],[620,180,.8]]){for(let[a,c,l]of[[0,0,42],[46,-20,50],[96,-4,42],[48,14,46]])Nt(n,s+a*o,r+c*o,l*o,l*.62*o,"rgba(255,255,255,.92)");Nt(n,s+46*o,r+24*o,70*o,14*o,"rgba(150,180,215,.35)")}Z(n,"M0 400 C120 330 220 300 320 340 C440 220 540 160 640 250 C700 300 730 250 800 190 C900 110 1000 250 1080 290 C1200 260 1320 330 1400 350 L1400 680 L0 680Z",Lt(n,130,520,"#6a88b8","#7fa8a0","#8ab87a"),1.5),Z(n,"M0 450 C200 380 360 420 520 390 C700 330 900 360 1060 400 C1200 380 1300 400 1400 430 L1400 680 L0 680Z",Lt(n,360,600,"#8fbf6a","#4f8f4e"),1.5);for(let s=0;s<150;s++)Vr(n,ee()*1400,440+ee()*110,34+ee()*34,s);n.font=`900 66px ${ue}`,n.textAlign="center",n.lineWidth=9,n.strokeStyle="#35603c",n.strokeText("LANGBIANG",1e3,300),n.fillStyle="#fffdf4",n.fillText("LANGBIANG",1e3,300),n.restore()});be("dlHills",1400,520,(n,t,e)=>{let i=dc(t,e,r=>250-Math.abs(r-.5)*330,13,26);n.save(),n.clip(i),n.fillStyle=Lt(n,60,e,"#a9cf6c","#6ba651","#3c7a42"),n.fillRect(0,0,t,e);for(let r=0;r<16;r++)n.strokeStyle=r%2?"rgba(40,96,52,.55)":"rgba(205,232,130,.6)",n.lineWidth=7,n.beginPath(),n.moveTo(-20,300+r*20),n.bezierCurveTo(350,180+r*22,900,380+r*14,1420,220+r*20),n.stroke();for(let r=0;r<46;r++){let o=r%2;Vr(n,o?ee()*420:1e3+ee()*400,330+ee()*180,90+ee()*80,r)}n.restore();let s=Lt(n,210,400,"#ffe37a","#f2a420","#c86c14");for(let r=-4;r<=4;r++)n.save(),n.translate(650,400),n.rotate(r*.2),Z(n,"M-34 0 C-60 -70 -40 -140 0 -186 C40 -140 60 -70 34 0Z",s,2),Z(n,"M0 0 L0 -176",null,1.4,"rgba(140,70,10,.6)"),n.restore();Z(n,"M520 400 H780 L764 440 H536Z","#fff3da",2);for(let r=552;r<760;r+=34)Z(n,`M${r} 408 h18 v28 h-18Z`,"#6f98b4",1);Z(n,"M900 430 C840 360 860 250 930 206 C1000 250 1020 360 960 430Z",Lt(n,206,430,"#e6fbe0","#86cf9a","#3f8f72"),2);for(let r of["M930 206 C900 290 900 370 915 430","M930 206 C960 290 960 370 945 430","M872 330 Q930 350 990 330","M884 278 Q930 296 978 278","M872 386 Q930 404 990 386"])Z(n,r,null,1.5,"rgba(255,255,255,.75)")});be("dlChurch",1400,620,(n,t,e)=>{let i=new Path2D("M6 620 L6 200 C60 150 120 190 150 230 C230 260 300 330 420 400 C560 470 800 480 960 430 C1100 380 1180 300 1240 250 C1290 200 1340 190 1394 220 L1394 620Z");n.save(),n.clip(i),n.fillStyle=Lt(n,180,e,"#7fb05c","#4b8a4a","#2a5f3c"),n.fillRect(0,0,t,e),n.restore();for(let r=0;r<26;r++)Vr(n,30+ee()*330,400+ee()*190,170+ee()*130,r);for(let r=0;r<22;r++)Vr(n,1080+ee()*300,410+ee()*190,150+ee()*140,r+1);let s=Lt(n,180,600,"#f8b896","#e88a6c","#c9664e");Z(n,"M390 600 V380 L440 340 L490 380 V600Z",s,2),Z(n,"M560 600 V380 L610 340 L660 380 V600Z",s,2),Z(n,"M470 600 V240 H580 V600Z",Lt(n,240,600,"#fcc6a6","#ee9878","#d4725a"),2),Z(n,"M458 244 L525 40 L592 244Z",Lt(n,40,244,"#b65a4a","#8a3a34"),2),Z(n,"M525 40 V6 M512 18 H538",null,5,"#5a3a30");for(let[r,o,a,c]of[[506,280,38,70],[506,480,38,120],[420,430,34,70],[596,430,34,70]])Z(n,`M${r} ${o+c} V${o+a/2} A${a/2} ${a/2} 0 0 1 ${r+a} ${o+a/2} V${o+c}Z`,Lt(n,o,o+c,"#8fc7e8","#3f6a9c"),2,"#fff2e0");Nt(n,525,402,26,26,"#fff4e0"),Nt(n,525,402,20,20,"#5f8fc0"),Z(n,"M525 384 V420 M507 402 H543",null,2.4,"#fff4e0"),Z(n,"M150 600 V440 H400 V600Z",Lt(n,440,600,"#ffe6a0","#f2bf5c"),2),Z(n,"M130 446 L190 380 H370 L420 446Z",Lt(n,380,446,"#d8583c","#a63a2c"),2);for(let r=166;r<380;r+=54)Z(n,`M${r} 590 V530 A20 20 0 0 1 ${r+40} 530 V590Z`,"#8a5a3c",1.6),Z(n,`M${r+6} 462 h28 v34 h-28Z`,"#a8d4ea",1.6);Ze(n,60,420,70,60,["#f7a8c0","#f48fb1","#fbd0dc"],80,13),Ze(n,1330,360,70,80,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),Ze(n,1210,520,90,50,["#f29cb6","#fbd0dc"],80,12)});be("dlTown",1400,420,(n,t)=>{Z(n,"M6 420 V250 C80 210 160 260 240 300 C420 330 960 330 1120 300 C1220 250 1320 220 1394 250 V420Z",Lt(n,220,420,"#86b860","#3f7c42"),0);for(let i=0;i<10;i++)Vr(n,20+ee()*180,400,130+ee()*110,i),Vr(n,1210+ee()*170,400,130+ee()*110,i);let e=Lt(n,90,240,"#f2604a","#d83a30","#a82420");Z(n,"M300 400 V226 H1100 V400Z",Lt(n,226,400,"#fff2cc","#f6cf80"),2),Z(n,"M270 232 L320 168 H1080 L1130 232Z",e,2);for(let i of[430,700,970]){Z(n,`M${i-116} 240 L${i} 70 L${i+116} 240Z`,e,2.4),Z(n,`M${i-84} 236 L${i} 112 L${i+84} 236Z`,Lt(n,112,236,"#fff6dc","#f8d890"),1.8);for(let[s,r]of[[-38,"#e8584a"],[-14,"#f4c24a"],[10,"#5aa86a"]])Z(n,`M${i+s} 232 V${190-(s===-14?18:0)} h26 V232Z`,r,1.6);Z(n,`M${i-44} 400 V310 A44 44 0 0 1 ${i+44} 310 V400Z`,Lt(n,270,400,"#7a4a30","#4a2a1c"),2),Z(n,`M${i} 72 V40`,null,3,"#8a3a30")}Nt(n,700,206,21,21,"#fffaf0"),Z(n,"M700 206 V192 M700 206 L710 210",null,2.6,"#3a2420");for(let i of[330,540,585,815,860,1050])Z(n,`M${i-14} 350 V290 h28 V350Z`,"#8cc4e0",2);n.strokeStyle="rgba(120,24,20,.5)",n.lineWidth=1.4;for(let i=300;i<1110;i+=12)n.beginPath(),n.moveTo(i,176),n.lineTo(i,230),n.stroke();Bn(n,700,404,420,14,160),Ze(n,700,404,420,12,["#f2527a","#fff","#ffd23c","#b07ae0"],110,9),Ze(n,90,280,90,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13),Ze(n,1310,280,80,60,["#f7a8c0","#f48fb1","#fbd0dc"],100,13)});be("dlLake",1300,240,(n,t,e)=>{let i=new Path2D("M6 240 V120 C90 60 170 40 260 62 C420 90 860 92 1040 60 C1140 40 1220 70 1294 120 V240Z");n.save(),n.clip(i),n.fillStyle=Lt(n,40,e,"#cfe9ee","#6fb0c8","#2f6f94"),n.fillRect(0,0,t,e);for(let s of[430,650,870])n.globalAlpha=.35,Z(n,`M${s-80} 74 L${s} 190 L${s+80} 74Z`,"#d84a3c",0),n.globalAlpha=1;for(let s=0;s<90;s++)n.fillStyle=`rgba(255,255,255,${.2+ee()*.45})`,n.fillRect(ee()*t,80+ee()*150,20+ee()*60,2.4);n.restore();for(let[s,r]of[[520,1],[760,.85]])n.save(),n.translate(s,150),n.scale(r,r),Z(n,"M-50 6 C-40 34 40 34 52 2 C40 -4 30 -14 14 -10 C0 -30 -30 -24 -50 6Z","#fff",1.8),Z(n,"M38 4 C60 -8 52 -40 40 -46 C28 -52 22 -38 34 -34",null,8,"#fff"),Z(n,"M30 -40 l-14 5 14 3Z","#f08a30",1),n.restore();for(let s of[70,150,1150,1230])Bn(n,s,130,80,40,90),Ze(n,s,118,70,32,["#f48fb1","#ffd23c","#fff"],46,10)});be("dlFlowers",1400,380,n=>{let t=new Path2D("M6 380 V150 C70 90 150 130 220 220 C330 300 430 318 560 326 H840 C980 318 1080 300 1180 220 C1250 130 1330 90 1394 150 V380Z");Z(n,t,Lt(n,120,380,"#5f9c4c","#2c6038"),0);for(let i=0;i<16;i++)Bn(n,60+i*86,320+Math.sin(i)*14-(Math.abs(i-7.5)>5?90:0),80,56,60,17);for(let[i,s]of[[120,190],[1280,190]])Ze(n,i,s,120,100,["#f7a8c0","#f48fb1","#fbd0dc","#ee7fa4"],170,16);let e=["#7a8be8","#b07ae0","#f08ab4","#8ac4f0","#e86a9a","#c4a0f0"];for(let i=0;i<30;i++){let s=40+i*45.5,r=Math.abs(s-700)/700;r<.36||fc(n,s,350-r*70-ee()*46,30+ee()*16,e[i%6])}for(let i=0;i<10;i++){let s=470+i*51;fc(n,s,358,20+ee()*6,e[(i+2)%6])}Z(n,"M1060 380 V180 h14 V380Z","#7a4a28",2);for(let[i,s,r]of[[190,1,"Hồ Xuân Hương"],[234,-1,"Vườn Hoa"],[278,1,"Đồi Chè"]])n.save(),n.translate(1067,i),Z(n,s>0?"M-66 0 H74 L92 17 L74 34 H-66Z":"M66 0 H-74 L-92 17 L-74 34 H66Z",Lt(n,0,34,"#e0b070","#a86c38"),2),n.fillStyle="#4a2814",n.font=`700 18px ${ue}`,n.textAlign="center",n.fillText(r,0,24),n.restore();n.font=`900 118px ${ue}`,n.textAlign="center",n.lineWidth=24,n.strokeStyle="#fffaf0",n.strokeText("ĐÀ LẠT",700,340),n.lineWidth=9,n.strokeStyle="#7a1420",n.strokeText("ĐÀ LẠT",700,340),n.fillStyle=Lt(n,240,345,"#ff8a6a","#e02c34","#b0182a"),n.fillText("ĐÀ LẠT",700,340)});function pc(n,t,e,i,s){let r=en(e,"dark",.14),o="#6a4a44";if(t==="bunny")for(let a of[-1,1])n.save(),n.translate(200+a*52,120),n.rotate(a*.16),Z(n,"M-34 40 C-46 -30 -30 -108 0 -108 C30 -108 46 -30 34 40Z",e,5,o),Z(n,"M-15 30 C-20 -20 -14 -76 0 -76 C14 -76 20 -20 15 30Z",i,0),n.restore();else for(let a of[-1,1])Z(n,`M${200+a*92} 62 a44 44 0 1 0 .1 0Z`,e,5,o),Nt(n,200+a*92,106,23,23,i);Z(n,"M200 300 C130 300 104 360 108 420 C112 480 160 492 200 492 C240 492 288 480 292 420 C296 360 270 300 200 300Z",e,5,o);for(let a of[-1,1])Z(n,`M${200+a*58} 458 a36 25 0 1 0 .1 0Z`,e,4.5,o);Z(n,"M200 100 C110 100 62 160 62 222 C62 294 120 326 200 326 C280 326 338 294 338 222 C338 160 290 100 200 100Z",n.createRadialGradient?(()=>{let a=n.createRadialGradient(165,165,20,200,215,160);return a.addColorStop(0,"#fff"),a.addColorStop(.6,e),a.addColorStop(1,r),a})():e,5,o);for(let a of[-1,1])Nt(n,200+a*58,222,13,16,"#3a2724"),Nt(n,200+a*58+4,215,5,6,"#fff"),Nt(n,200+a*96,256,25,15,i);Z(n,"M188 244 q12 -10 24 0 q-3 13 -12 13 q-9 0 -12 -13Z","#e87a8a",2.5,o),Z(n,"M200 257 q-3 18 -22 15 M200 257 q3 18 22 15",null,4,o),s(n);for(let a of[-1,1])Z(n,`M${200+a*78} 344 c${a*34} 4 ${a*40} 46 ${a*10} 52 c${-a*24} 0 ${-a*30} -44 ${-a*10} -52Z`,e,4.5,o)}var Ld=(n,t)=>e=>{Z(e,"M138 366 H262 V470 H138Z",n,4,"#6a4a44"),Z(e,"M188 366 h24 v104 h-24Z M138 404 h124 v20 h-124Z",t,0),Z(e,"M200 364 C160 320 130 352 200 366 C270 352 240 320 200 364Z",t,4,"#6a4a44")},wx=n=>t=>{Z(t,"M296 372 Q330 260 344 170",null,3.5,"#8a6a60"),Z(t,"M344 60 C300 60 290 106 304 140 C314 160 330 172 344 174 C358 172 374 160 384 140 C398 106 388 60 344 60Z",n,4.5,"#6a4a44"),Nt(t,326,92,9,16,"rgba(255,255,255,.75)",.5)},Ax=(n,t)=>e=>{Z(e,"M126 400 H274 V462 H126Z","#fff4e2",4,"#6a4a44"),Z(e,"M126 400 H274 V420 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 22 -25 0 q-12 20 -25 0 q-12 18 -24 0Z",n,3.5,"#6a4a44"),Z(e,"M194 400 v-34 h12 v34Z",t,3,"#6a4a44"),Nt(e,200,352,7,13,"#ffb428")};be("bunnyGift",420,500,n=>pc(n,"bunny","#fff3f2","#f9a9b8",Ld("#f48fa8","#fff0d8")));be("bunnyCake",420,500,n=>pc(n,"bunny","#fffaf2","#f9b4a8",Ax("#f48fa8","#f4c24a")));be("bearBalloon",420,500,n=>pc(n,"bear","#f2f8ff","#a8cdf4",wx("#6aaee8")));be("bearGift",420,500,n=>pc(n,"bear","#fffdf8","#f7c0c8",Ld("#6aaee8","#fff0b8")));function Dd(n,t,e){Z(n,"M60 150 H340 V380 H60Z",Lt(n,150,380,en(t,"light",.3),t),6,"#6a4a44"),Z(n,"M40 110 H360 V170 H40Z",t,6,"#6a4a44"),Z(n,"M176 110 h48 v270 h-48Z",e,4,"#6a4a44"),Z(n,"M200 108 C110 10 50 70 200 112 C350 70 290 10 200 108Z",e,6,"#6a4a44");for(let[i,s]of[[110,230],[290,230],[110,320],[290,320]])Z(n,`M${i} ${s+16} c-34 -24 -20 -46 0 -28 c20 -18 34 4 0 28Z`,"#fff",0)}be("giftRose",400,400,n=>Dd(n,"#f07a98","#fff0d0"));be("giftSky",400,400,n=>Dd(n,"#6aa8e4","#ffe9a0"));be("tagTo",420,300,n=>{Z(n,"M30 60 H390 V270 H30Z",Lt(n,60,270,"#ffe2e8","#f9b8c8"),6,"#b8486a");for(let t=60;t<390;t+=36)Z(n,`M${t} 36 v44`,null,6,"#b8486a");n.fillStyle="#a02c50",n.textAlign="center",n.font=`italic 700 58px ${ue}`,n.fillText("Happy",210,160),n.fillText("Birthday",210,230)});be("sakuraSprig",500,300,n=>{Z(n,"M10 290 C150 240 260 180 470 60 M210 210 C260 130 300 100 340 40 M330 140 C400 150 440 160 480 150",null,9,"#7a5238");for(let[t,e]of[[470,60],[340,40],[480,150],[270,130],[380,110],[200,214],[120,250],[420,90]])Ze(n,t,e,34,26,["#f7b7c8","#f29cb4","#ffe0e8"],14,22)});be("lanternStone",260,420,n=>{let t=Lt(n,40,410,"#d8d2c8","#a8a298","#7f7a74");for(let e of["M60 410 h140 l-16 -40 h-108Z","M104 370 h52 v-120 h-52Z","M60 250 h140 l-12 -30 h-116Z","M78 220 h104 v-92 h-104Z","M30 130 C70 96 100 84 130 50 C160 84 190 96 230 130Z"])Z(n,e,t,3);Z(n,"M104 206 v-54 h52 v54Z",Lt(n,150,206,"#fff0b0","#f8b84a"),3),Nt(n,130,44,13,13,"#a8a298")});be("deer",420,420,n=>{let t=Lt(n,90,410,"#e8b87c","#c98a4c");for(let e of[120,160,250,285])Z(n,`M${e} 290 l6 120 h18 l8 -120Z`,"#c08448",3);Z(n,"M100 230 C120 180 230 190 290 200 C330 220 330 300 290 320 C220 340 130 330 108 300 C92 280 92 250 100 230Z",t,3.5),Z(n,"M270 220 C280 170 290 140 300 120 L350 130 C340 170 340 220 320 250Z",t,3.5),Z(n,"M290 90 C320 70 360 84 384 120 C390 140 370 150 350 148 C320 150 292 140 290 90Z",t,3.5),Z(n,"M306 88 C286 60 292 30 280 8 M292 52 l-24 -8 M322 82 C330 50 352 40 356 10 M342 48 l26 -2",null,8,"#8a5a34"),Z(n,"M292 96 C262 86 252 98 258 112 C272 122 288 116 292 110Z","#d8a468",3),Nt(n,342,110,6,7,"#2a1a14"),Nt(n,384,130,8,6,"#3a2420");for(let[e,i]of[[140,230],[175,215],[210,232],[245,220],[160,262],[200,268],[238,262]])Nt(n,e,i,9,8,"#fff0d8");Z(n,"M100 240 q-26 -10 -24 -34 q22 2 34 20Z","#fff4e0",3)});sn.dalat=(n,t)=>{n.fillStyle=Lt(n,0,1e3,"#dcebf0","#f6f0e0","#e2ecd8"),n.fillRect(44,44,1312,912),xs=201;for(let e=0;e<70;e++){let i=60+ee()*1280,s=60+ee()*880,r=20+ee()*70;Nt(n,i,s,r,r*.8,`rgba(${[["120,170,110"],["255,255,255"],["150,190,150"],["200,180,120"]][e%4]},.2)`)}Bn(n,110,90,66,46,60,16),Bn(n,800,84,66,34,44,14),Ze(n,110,90,50,34,["#f7a8c0","#fff","#f4c24a"],16,13),n.textAlign="center",n.fillStyle="#1f5a3c",wn(n,t.cover,460,190,640,72,ue,"italic 700")};nn.dalat=n=>{n.fillStyle=Lt(n,0,1e3,"#e4ede4","#f4eedc","#dfe9e8"),n.fillRect(44,44,1312,912),xs=211;for(let t=0;t<90;t++){let e=16+ee()*60;Nt(n,50+ee()*1300,50+ee()*900,e,e,`rgba(${t%2?"255,255,255":"110,165,100"},.22)`)}for(let[t,e]of[[120,880],[1270,860],[1200,120],[160,140]])Bn(n,t,e,120,70,70,20),Ze(n,t,e,90,50,["#f4c24a","#fff3c0"],26,14)};function su(n,t,e){n.fillStyle=t,n.fillRect(0,0,1400,1e3);for(let i=28,s=0;i<1e3;i+=40,s++)for(let r=s%2?20:40;r<1400;r+=40)Nt(n,r,i,5,5,e)}function Nd(n,t,e,i,s,r){su(n,e,i),n.fillStyle=s,n.beginPath(),n.roundRect(90,90,740,820,60),n.fill(),n.setLineDash([16,12]),n.strokeStyle=r,n.lineWidth=4,n.beginPath(),n.roundRect(112,112,696,776,46),n.stroke(),n.setLineDash([]),xs=231;for(let o=0;o<9;o++){let a=150+o*78,c=280+Math.sin(o*.8)*26;n.fillStyle=[r,i,"#ffd45e"][o%3],n.beginPath(),n.moveTo(a,c),n.lineTo(a+58,c),n.lineTo(a+29,c+58),n.fill()}n.textAlign="center",n.fillStyle=r,wn(n,t.cover,460,218,620,70,ue,"italic 700")}sn.cakePink=(n,t)=>Nd(n,t,"#f9c6d2","#ffe6ec","#fff3f3","#b8365c");sn.cakeBlue=(n,t)=>Nd(n,t,"#bcdcf6","#e6f4ff","#f6fbff","#2a62a4");nn.cakePink=n=>{su(n,"#fbd4dd","#fff0f3"),n.strokeStyle="#fff",n.lineWidth=10,n.strokeRect(50,50,1300,900)};nn.cakeBlue=n=>{su(n,"#cfe6fa","#f2f9ff"),n.strokeStyle="#fff",n.lineWidth=10,n.strokeRect(50,50,1300,900)};function ru(n,t,e){xs=251;for(let i=0;i<e;i+=3.2){let s=i/e,r=s<.42?["#f3b6bf","#eda3b0","#f8c8cc"]:s<.5?["#f2cdb4","#f0c0b0","#f4d8bc"]:["#f2e0b0","#e8d29c","#f6e8c2"];n.fillStyle=r[Math.floor(ee()*3)],n.fillRect(0,i,t,3.4),n.fillStyle="rgba(120,70,50,.2)",n.fillRect(0,i+2.6,t,.8)}}sn.sakura=(n,t)=>{ru(n,1400,1e3);for(let e of[70,850])n.strokeStyle="#b89a6a",n.lineWidth=7,n.setLineDash([26,5]),n.beginPath(),n.moveTo(e,0),n.lineTo(e,1e3),n.stroke(),n.setLineDash([]);n.textAlign="center",n.lineWidth=10,n.lineJoin="round",n.strokeStyle="rgba(255,246,236,.85)",n.fillStyle="#8e2a4c",n.font=`italic 700 66px ${ue}`,n.measureText(t.cover).width>680&&(n.font=`italic 700 44px ${ue}`),n.strokeText(t.cover,460,120,720),n.fillText(t.cover,460,120,720)};nn.sakura=n=>{n.fillStyle=Lt(n,0,1e3,"#f4e2dc","#f8ece4"),n.fillRect(0,0,1400,1e3),xs=261;for(let t=0;t<70;t++){let e=60+ee()*1280,i=120+ee()*840,s=9+ee()*14,r=ee()*6;for(let[o,a]of[[-2,"rgba(90,30,40,.35)"],[0,["#c25a6c","#d97a8a","#e89aa8"][t%3]]])for(let c=0;c<(t%4?5:1);c++){let l=r+c*1.256;Tt(n,e+Math.cos(l)*s*.7,i+Math.sin(l)*s*.7+o,s*.62,s*.4,a,l)}}};var ui=7,de=()=>(ui=ui*16807%2147483647)/2147483647,Ce="#6a4a44";function Ud(n,t,e,i){let s=en(t,"dark",.15);for(let r of["M128 262 C120 300 96 320 92 352 l26 6 c10 -28 34 -48 42 -84Z","M270 262 C290 296 286 322 300 350 l26 -6 c-8 -30 -2 -58 -22 -96Z"])Z(n,r,s,4,Ce);Z(n,"M96 168 C70 176 46 210 52 262 C60 250 72 248 80 254 C76 226 84 206 104 200Z",e,4,Ce),Z(n,"M100 180 C150 150 230 160 276 168 C296 130 306 96 336 74 L346 46 L364 70 C392 84 408 108 414 132 C410 150 392 152 376 144 C366 140 356 142 350 152 C340 190 340 232 312 262 C260 290 160 290 118 264 C94 246 88 206 100 180Z",Lt(n,60,290,"#ffffff",t,s),4.5,Ce);for(let r of["M140 262 C150 300 176 306 190 340 l24 -12 c-10 -30 -20 -44 -22 -70Z","M248 264 C236 296 214 304 206 336 l24 10 c14 -24 40 -40 54 -78Z"])Z(n,r,t,4,Ce);Z(n,"M336 74 C316 80 300 110 290 140 C276 160 268 172 262 190 C284 186 300 172 308 156 C314 168 322 160 326 140 C334 146 338 128 340 112 C352 112 352 92 336 74Z",e,4,Ce),Z(n,"M168 168 C178 206 228 210 244 170 C232 156 184 152 168 168Z",i,4,Ce),Z(n,"M186 196 C190 240 218 244 226 198",null,7,i);for(let r=0;r<7;r++)Nt(n,172+r*12,196+Math.sin(r)*4,5,5,"#ffd45e");Z(n,"M352 104 C366 128 378 138 398 140 M350 106 L340 152",null,5,i),Nt(n,372,100,6.5,8,"#3a2420"),Nt(n,374,97,2.4,3,"#fff"),Nt(n,386,124,10,6,"rgba(240,120,130,.5)");for(let r=0;r<5;r++)Nt(n,300+Math.cos(r*1.256)*12,226+Math.sin(r*1.256)*12,8,8,i);Nt(n,300,226,7,7,"#ffd45e")}be("horsePink",460,380,n=>Ud(n,"#fff4f0","#f3a3b8","#e0607e"));be("horseBlue",460,380,n=>Ud(n,"#f6fbff","#9fc9e8","#4f8fc8"));be("weddingPair",460,500,n=>{let t=(e,i)=>{Nt(n,e,106,49,44,"#2b1a17"),Z(n,`M${e-42} 124 C${e-42} 70 ${e+42} 70 ${e+42} 124 C${e+42} 170 ${e-42} 170 ${e-42} 124Z`,Lt(n,80,170,"#ffe6d4","#f6cbb0"),3,Ce);for(let s of[-1,1])Nt(n,e+s*17,126,5.5,7,"#3a2420"),Nt(n,e+s*17+2,123,2,2.4,"#fff"),Nt(n,e+s*27,142,10,6,"rgba(240,120,120,.45)");Z(n,`M${e-10} 146 q10 9 20 0`,null,3,"#b8484e"),Z(n,i,"#2b1a17",2,"#1a0f0d")};for(let e of[128,176])Z(n,`M${e-20} 360 h40 v128 h-40Z`,"#2c3a56",3,Ce);Z(n,"M96 190 C110 172 190 172 206 190 L216 372 H86Z",Lt(n,180,372,"#3d4f74","#26334f"),3.5,Ce),Z(n,"M130 182 L152 262 L174 182Z","#fff",2.5,Ce),Z(n,"M138 194 l14 8 14 -8 v22 l-14 -8 -14 8Z","#d8405c",2.5,Ce),Z(n,"M100 200 C76 230 72 290 84 320 L108 316 C104 280 108 250 116 226Z","#33435f",3,Ce),t(152,"M104 122 C96 66 150 54 180 70 C206 80 206 110 198 124 C192 100 168 96 148 100 C128 98 112 104 104 122Z"),Z(n,"M300 74 C230 90 218 250 206 470 C250 484 290 486 300 486 C340 486 420 480 440 462 C420 260 390 90 300 74Z","rgba(255,255,255,.72)",2.5,"#d8c8d0"),Z(n,"M268 196 C280 184 324 184 336 196 L344 262 C378 330 408 420 416 478 C360 498 250 498 196 478 C206 420 232 330 262 262Z",Lt(n,190,490,"#ffffff","#fdf2f4","#ead8e2"),3.5,Ce);for(let e of["M280 290 Q262 390 236 474","M304 300 V486","M326 290 Q346 390 374 474"])Z(n,e,null,3,"rgba(190,150,170,.45)");for(let e=206;e<412;e+=22)Nt(n,e,472+Math.sin(e)*4,8,6,"#f7c6d2");t(302,"M252 126 C244 60 300 52 330 66 C356 76 360 110 350 128 C346 104 322 92 304 92 C284 92 262 104 252 126Z"),Ze(n,302,66,46,10,["#f7a8bc","#fff"],14,13),Ze(n,232,300,40,30,["#f48fa8","#fff","#f7c6d2","#e8607c"],34,15),Bn(n,232,320,36,20,16,12)});be("moonRabbit",420,480,n=>{for(let t of[-1,1])n.save(),n.translate(200+t*34,120),n.rotate(t*.2),Z(n,"M-24 34 C-34 -40 -20 -104 0 -104 C20 -104 34 -40 24 34Z","#fffdf8",4.5,Ce),Z(n,"M-10 24 C-14 -20 -8 -72 0 -72 C8 -72 14 -20 10 24Z","#f9b4c0",0),n.restore();Z(n,"M200 262 C120 270 92 340 100 420 C110 462 160 470 200 470 C240 470 290 462 300 420 C308 340 280 270 200 262Z",Lt(n,262,470,"#ffffff","#f2e8ec"),4.5,Ce),Z(n,"M130 320 C160 296 240 296 270 320 L262 372 C230 388 170 388 138 372Z",Lt(n,300,388,"#f27a8c","#c83a54"),3.5,Ce);for(let t=0;t<6;t++)Nt(n,150+t*20,344+Math.sin(t*2)*8,5,5,"#ffd45e");Z(n,"M200 110 C124 110 88 160 92 208 C96 262 148 282 200 282 C252 282 304 262 308 208 C312 160 276 110 200 110Z",Lt(n,110,282,"#ffffff","#f6ecee"),4.5,Ce);for(let t of[-1,1])Nt(n,200+t*46,202,11,14,"#4a2430"),Nt(n,203+t*46,196,4,5,"#fff"),Nt(n,200+t*74,230,20,12,"#f9b4c0");Z(n,"M191 222 q9 -8 18 0 q-2 10 -9 10 q-7 0 -9 -10Z M200 232 q-2 14 -16 12 M200 232 q2 14 16 12","#e87a8a",3,Ce),Z(n,"M120 400 a82 34 0 0 0 160 0Z",Lt(n,400,440,"#d8a050","#a06a28"),4,Ce);for(let t of[156,200,244])Nt(n,t,394,26,17,"#e8a850"),Nt(n,t,390,20,11,"#f6c878")});be("cloudPaper",520,240,n=>{for(let[t,e,i]of[[110,160,72],[200,110,86],[310,104,90],[410,158,74],[260,170,92]])Nt(n,t,e,i,i*.8,Lt(n,20,240,"#ffffff","#e4eefa"))});be("popcorn",320,420,n=>{Z(n,"M50 160 H270 L240 400 H80Z","#fff8ec",4,Ce);for(let t=0;t<4;t++)Z(n,`M${66+t*56} 162 h28 l${-6+t*2} 236 h-18Z`,"#e8505e",0);Z(n,"M50 160 H270 L240 400 H80Z",null,4,Ce);for(let[t,e]of[[80,140],[130,120],[180,116],[236,138],[104,92],[160,72],[214,92],[156,130]])for(let i=0;i<4;i++)Nt(n,t+Math.cos(i*1.57)*15,e+Math.sin(i*1.57)*15,19,18,i%2?"#fff6d8":"#ffe9a8")});be("tulips",400,480,n=>{for(let[t,e,i]of[[110,150,"#f48fa8"],[200,100,"#e0506c"],[292,148,"#ffb86a"],[155,200,"#c98ae0"],[248,204,"#f8c0d0"]])Z(n,`M200 440 Q${(t+200)/2} ${e+160} ${t} ${e+40}`,null,8,"#5c9450"),Z(n,`M${t-36} ${e-34} C${t-50} ${e+30} ${t-20} ${e+56} ${t} ${e+56} C${t+20} ${e+56} ${t+50} ${e+30} ${t+36} ${e-34} L${t+16} ${e-4} L${t} ${e-44} L${t-16} ${e-4}Z`,Lt(n,e-44,e+56,en(i,"light",.35),i),3,Ce);for(let[t,e]of[[110,300],[300,310],[150,340],[262,350]])Z(n,`M200 446 C${t} 420 ${t-10} ${e} ${t} ${e-40} C${t+30} ${e+20} 200 400 200 446Z`,"#6aa85a",2.5,Ce);Z(n,"M130 400 H270 L252 474 H148Z",Lt(n,400,474,"#fff6ea","#e8c8b0"),3.5,Ce)});be("loveLetter",420,300,n=>{Z(n,"M30 60 H390 V280 H30Z",Lt(n,60,280,"#fffaf2","#f6e2d6"),4,Ce),Z(n,"M30 60 L210 190 L390 60",null,4,Ce),Z(n,"M210 216 C150 170 150 120 188 126 C204 128 210 146 210 146 C210 146 216 128 232 126 C270 120 270 170 210 216Z","#d8405c",3,Ce)});be("mooncakes",460,260,n=>{Z(n,"M30 190 C30 230 430 230 430 190 L410 214 C360 250 100 250 50 214Z",Lt(n,180,250,"#f4e4d0","#c8a890"),3.5,Ce);for(let[t,e]of[[130,170],[330,170],[230,110]]){for(let i=0;i<12;i++)Nt(n,t+Math.cos(i*.5236)*66,e+Math.sin(i*.5236)*40,18,14,Lt(n,e-50,e+50,"#e8b060","#a8662c"));Nt(n,t,e,66,40,Lt(n,e-40,e+40,"#f4c878","#c8843c"));for(let i=0;i<6;i++)Z(n,`M${t} ${e} L${t+Math.cos(i*1.047)*46} ${e+Math.sin(i*1.047)*27}`,null,4,"#9a5a24");Nt(n,t,e,16,10,"#e8a850")}});be("lotusLamp",360,260,n=>{for(let e of[-1.3,1.3,-.85,.85,-.4,.4,0])n.save(),n.translate(180,220),n.rotate(e),Z(n,"M0 0 C-44 -50 -34 -120 0 -150 C34 -120 44 -50 0 0Z",Lt(n,-150,0,"#f27a9c","#ffe0e8"),2.5,"#b8486a"),n.restore();let t=n.createRadialGradient(180,150,4,180,150,60);t.addColorStop(0,"rgba(255,250,200,1)"),t.addColorStop(1,"rgba(255,200,90,0)"),Nt(n,180,150,60,60,t),Nt(n,180,150,10,20,"#ffb428"),Z(n,"M40 220 C80 250 280 250 320 220 C280 206 80 206 40 220Z","#4f9a5c",2.5,Ce)});be("hoSky",1400,680,(n,t,e)=>{n.save(),n.clip(dc(t,e,s=>250-Math.sin(s*Math.PI)*175,15,46)),n.fillStyle=Lt(n,0,e,"#27346e","#6a4a8c","#d8708a","#f8b878","#fde0a8"),n.fillRect(0,0,t,e),ui=31;for(let s=0;s<110;s++)Nt(n,de()*t,de()*300,1+de()*2.2,1+de()*2.2,"#fff6d0");let i=n.createRadialGradient(980,200,30,980,200,190);i.addColorStop(0,"rgba(255,240,190,.9)"),i.addColorStop(1,"rgba(255,220,150,0)"),Nt(n,980,200,190,190,i),Nt(n,980,200,76,76,"#fff3c4");for(let[s,r,o]of[[220,260,1.1],[560,180,.9],[1200,320,1]])for(let[a,c,l]of[[0,0,40],[50,-18,48],[102,0,40],[52,14,44]])Nt(n,s+a*o,r+c*o,l*o,l*.5*o,"rgba(255,200,180,.55)");Z(n,"M0 470 C160 400 300 430 460 400 C640 360 820 420 980 400 C1140 380 1280 420 1400 400 V680 H0Z",Lt(n,360,600,"#5a4a86","#8a5a86"),0),n.restore()});function Cx(n,t,e,i,s,r,o){Z(n,`M${t} ${e+s} V${e} H${t+i} V${e+s}Z`,Lt(n,e,e+s,en(r,"light",.3),r,en(r,"dark",.16)),2.4);let a=Lt(n,e-60,e+8,"#a85a44","#7a3a30","#5c2a26");Z(n,`M${t-22} ${e+8} C${t+i*.1} ${e-4} ${t+i*.2} ${e-62} ${t+i*.24} ${e-62} H${t+i*.76} C${t+i*.8} ${e-62} ${t+i*.9} ${e-4} ${t+i+22} ${e+8}Z`,a,2.4);for(let c=t-14;c<t+i+14;c+=13)Nt(n,c,e+6,6.5,5,"#8a4438");for(let c=0;c<2;c++){let l=t+i*(.14+c*.48),h=i*.24;Z(n,`M${l} ${e+34} h${h} v${s*.26} h${-h}Z`,"#fff0b8",2);for(let u of[l-h*.34,l+h])Z(n,`M${u} ${e+30} h${h*.34} v${s*.3} h${-h*.34}Z`,o,2)}Z(n,`M${t-8} ${e+s*.5} h${i+16} l10 22 h${-i-36}Z`,a,2),Z(n,`M${t+i*.3} ${e+s} V${e+s*.62} H${t+i*.7} V${e+s}Z`,Lt(n,e+s*.6,e+s,"#ffe09a","#f2a84a"),2);for(let c of[.3,.6])Z(n,`M${t+i*c} ${e+s} V${e+s*.62} h${i*.1} V${e+s}Z`,o,2)}function Gr(n,t,e,i,s){Z(n,`M${t} ${e-i*1.7} V${e-i}`,null,2,"#5a3a24");let r=n.createRadialGradient(t,e,i*.1,t,e,i*1.9);r.addColorStop(0,"rgba(255,230,140,.75)"),r.addColorStop(1,"rgba(255,200,90,0)"),Nt(n,t,e,i*1.9,i*1.9,r),Z(n,`M${t} ${e-i} C${t+i*1.3} ${e-i*.8} ${t+i*1.1} ${e+i*.7} ${t} ${e+i} C${t-i*1.1} ${e+i*.7} ${t-i*1.3} ${e-i*.8} ${t} ${e-i}Z`,Lt(n,e-i,e+i,en(s,"light",.45),s),1.8),Z(n,`M${t} ${e-i} V${e+i} M${t} ${e-i} C${t+i*.6} ${e} ${t+i*.5} ${e} ${t} ${e+i} M${t} ${e-i} C${t-i*.6} ${e} ${t-i*.5} ${e} ${t} ${e+i}`,null,1,"rgba(90,30,20,.5)"),n.fillStyle="#f2c14a",n.fillRect(t-i*.35,e-i-4,i*.7,6),n.fillRect(t-i*.35,e+i-2,i*.7,6),Z(n,`M${t} ${e+i+4} v${i*.8}`,null,3,"#f2c14a")}var mc=["#e8404a","#f2a42c","#4aa86a","#4a7ad0","#d8589a","#f2c84a"];be("hoHouses",1400,520,n=>{Z(n,"M6 520 V330 C200 300 1200 300 1394 330 V520Z","#7a5a5c",0),[[20,190,200,330,"#f4c45a","#3f6a58"],[215,140,190,380,"#f2b04a","#7a4a30"],[400,200,210,320,"#f8d47a","#2f5a6a"],[605,120,200,400,"#f0b452","#3f6a58"],[800,190,200,330,"#f6cc68","#8a3a34"],[995,150,190,370,"#f2b450","#2f5a6a"],[1180,200,200,320,"#f8d27a","#7a4a30"]].forEach(t=>Cx(n,...t));for(let t=0;t<26;t++)Gr(n,40+t*53,330+Math.sin(t*1.3)*30,17,mc[t%6]);for(let t of[60,420,1e3,1330])Ze(n,t,190,60,46,["#e83a8a","#f2589c","#f78ab8"],60,12)});be("hoBridge",1400,460,n=>{Z(n,"M6 460 V300 C120 250 220 280 320 320 H1080 C1180 280 1280 250 1394 300 V460Z",Lt(n,260,460,"#8a9a58","#5a6a44"),0),Z(n,"M330 400 C330 330 420 300 480 300 H920 C980 300 1070 330 1070 400 V440 H930 C930 384 830 372 810 440 H590 C570 372 470 384 470 440 H330Z",Lt(n,300,440,"#e8a08c","#b0604e"),2.4);for(let e=320;e<430;e+=18)Z(n,`M350 ${e} H1050`,null,1,"rgba(110,50,40,.35)");Z(n,"M440 300 V196 H960 V300Z",Lt(n,196,300,"#b8503e","#7a2e28"),2.4);for(let e=462;e<950;e+=58)Z(n,`M${e} 290 V214 h40 V290Z`,"#ffe09a",2),Z(n,`M${e+20} 290 V214 M${e} 252 h40`,null,2,"#6a2a24");let t=Lt(n,90,206,"#8a7a6a","#5c4a44","#3f3230");Z(n,"M396 206 C450 190 480 150 520 132 H880 C920 150 950 190 1004 206 C960 200 440 200 396 206Z",t,2.4),Z(n,"M560 136 C610 126 640 96 660 78 H740 C760 96 790 126 840 136Z",t,2.4),Z(n,"M396 206 C380 196 372 180 360 176 M1004 206 C1020 196 1028 180 1040 176 M640 80 C630 66 640 58 650 60 M760 80 C770 66 760 58 750 60",null,7,"#5c4a44");for(let e=420;e<990;e+=14)Nt(n,e,203,7,5,"#7a6a5c");for(let e of[470,590,700,810,930])Gr(n,e,248,20,mc[e/10%6|0]);for(let[e,i]of[[120,300],[1280,300]])Bn(n,e,i,110,70,120,18),Ze(n,e,i-20,100,60,["#e83a8a","#f2589c","#f78ab8"],110,14)});be("hoRiver",1300,260,(n,t,e)=>{n.save(),n.clip(new Path2D("M6 260 V130 C90 70 170 50 260 70 C420 96 860 98 1040 68 C1140 48 1220 80 1294 130 V260Z")),n.fillStyle=Lt(n,50,e,"#f2b878","#8a6a9a","#34487e"),n.fillRect(0,0,t,e),ui=41;for(let i=0;i<120;i++)n.fillStyle=`rgba(255,${200+de()*50},140,${.2+de()*.5})`,n.fillRect(de()*t,84+de()*170,16+de()*50,2.4);n.restore();for(let[i,s,r]of[[470,150,1],[860,176,1.1]])n.save(),n.translate(i,s),n.scale(r,r),Z(n,"M-110 0 C-70 40 70 40 112 -4 C70 10 -70 14 -110 0Z",Lt(n,0,36,"#a86a38","#6a3c20"),2.4),Z(n,"M-46 6 V-34 H46 V6",null,4,"#7a4a28"),Z(n,"M-60 -30 C-40 -56 40 -56 60 -30Z","#c8904c",2.4),Gr(n,92,-26,13,"#e8404a"),Nt(n,-82,-16,11,12,"#f2c8a8"),Z(n,"M-104 -20 L-82 -42 L-60 -20Z","#e8cf90",2),Z(n,"M-92 -4 h22 v14 h-22Z","#7a4a68",2),n.restore();for(let i=0;i<22;i++){let s=190+de()*900,r=120+de()*110,o=mc[i%6],a=n.createRadialGradient(s,r,1,s,r,26);a.addColorStop(0,"rgba(255,240,170,.9)"),a.addColorStop(1,"rgba(255,200,90,0)"),Nt(n,s,r,26,18,a),Z(n,`M${s-13} ${r} l5 -13 h16 l5 13Z`,o,1.2),Nt(n,s,r-8,3,5,"#fff3b8")}});be("hoFront",1400,400,n=>{Z(n,"M6 400 V160 C70 100 150 140 220 236 C330 316 430 332 560 340 H840 C980 332 1080 316 1180 236 C1250 140 1330 100 1394 160 V400Z",Lt(n,120,400,"#6a5a44","#3c4a34"),0);for(let t=0;t<16;t++)Bn(n,60+t*86,340+Math.sin(t)*12-(Math.abs(t-7.5)>5?90:0),80,50,56,17);for(let t of[120,1280])Ze(n,t,190,130,110,["#e83a8a","#f2589c","#f78ab8","#d82a7a"],210,15);for(let t=0;t<12;t++){let e=t%2;Gr(n,e?60+de()*260:1080+de()*260,190+de()*120,24+de()*9,mc[t%6])}for(let t=0;t<26;t++){let e=240+t*37;fc(n,e,372+Math.sin(t*2)*6,17,["#f2a42c","#e8404a","#f2c84a","#d8589a"][t%4])}n.font=`900 112px ${ue}`,n.textAlign="center",n.lineWidth=24,n.strokeStyle="#fff6dc",n.strokeText("HỘI AN",700,352),n.lineWidth=9,n.strokeStyle="#6a1a1c",n.strokeText("HỘI AN",700,352),n.fillStyle=Lt(n,256,356,"#ffd45e","#f28a2c","#d8402c"),n.fillText("HỘI AN",700,352)});function qs(n,t,{sky:e,text:i,motif:s,halo:r}){n.fillStyle=Lt(n,0,1e3,...e),n.fillRect(44,44,1312,912),s?.(),n.textAlign="center",n.lineJoin="round",r&&(n.strokeStyle=r,n.lineWidth=12);let o=74;do n.font=`italic 700 ${o}px ${ue}`,o-=2;while(n.measureText(t.cover).width>680&&o>30);r&&n.strokeText(t.cover,450,180),n.fillStyle=i,n.fillText(t.cover,450,180)}var ou=(n,t,e=900)=>i=>{ui=301;for(let s=0;s<n;s++){let r=1.5+de()*4;Nt(i,60+de()*1280,60+de()*e,r,r,t)}};sn.carousel=(n,t)=>qs(n,t,{sky:["#fde2ea","#fff4e4","#dff2ee"],text:"#a8325a",motif:()=>{for(let e=0;e<16;e++){n.fillStyle=e%2?"rgba(243,163,184,.2)":"rgba(255,255,255,.35)",n.beginPath(),n.moveTo(450,980);let i=-Math.PI+e/16*Math.PI;n.lineTo(450+Math.cos(i)*1100,980+Math.sin(i)*1100),n.lineTo(450+Math.cos(i+.2)*1100,980+Math.sin(i+.2)*1100),n.fill()}for(let e=0;e<13;e++){let i=90+e*62,s=250+Math.sin(e*.9)*22;n.fillStyle=["#f3a3b8","#9fd8cc","#ffd28a"][e%3],n.beginPath(),n.moveTo(i,s),n.lineTo(i+50,s),n.lineTo(i+25,s+52),n.fill()}}});nn.carousel=n=>{for(let t=0;t<24;t++)n.fillStyle=t%2?"#fdeef0":"#f6d8dc",n.beginPath(),n.moveTo(540,500),n.arc(540,500,1200,t/24*6.2832,(t+1)/24*6.2832),n.fill();n.strokeStyle="#d4b26a",n.lineWidth=8,n.strokeRect(40,40,1320,920)};sn.airBalloon=(n,t)=>qs(n,t,{sky:["#7cc0ee","#bfe4f8","#fdf3dc"],text:"#1f4a78",halo:"rgba(255,255,255,.7)",motif:()=>{for(let[e,i,s]of[[120,330,1.2],[560,420,1.5],[300,640,1.2],[700,700,1]])for(let[r,o,a]of[[0,0,46],[54,-22,56],[112,0,46],[56,14,50]])Nt(n,e+r*s,i+o*s,a*s,a*.62*s,"rgba(255,255,255,.9)")}});nn.airBalloon=n=>{n.fillStyle=Lt(n,0,1e3,"#cdeafa","#e8f6e0","#bfe0a0"),n.fillRect(0,0,1400,1e3),Bn(n,200,880,170,70,150,20),Bn(n,1180,860,190,80,160,20),Ze(n,200,870,150,60,["#f48fa8","#fff","#ffd23c"],60,15),Ze(n,1180,850,160,70,["#f48fa8","#fff","#b07ae0"],70,15)};sn.bouquet=(n,t)=>qs(n,t,{sky:["#fff3f0","#fbdfe2","#f6c8d0"],text:"#9a2040",motif:()=>{ui=311;for(let e=0;e<26;e++)Ze(n,80+de()*1240,260+de()*660,16,16,["rgba(240,150,170,.5)"].map(()=>["#f7c6d2","#fbe0e4","#f3b0c0"][e%3]),3,20);n.strokeStyle="#d4b26a",n.lineWidth=3,n.beginPath(),n.ellipse(450,560,330,350,0,0,7),n.stroke()}});nn.bouquet=n=>{n.fillStyle=Lt(n,0,1e3,"#fce8e6","#fff4ee"),n.fillRect(0,0,1400,1e3),ui=313;for(let t=0;t<60;t++)Nt(n,60+de()*1280,80+de()*860,18,11,["#f3a0b4","#e87a94","#f9c6d0"][t%3],de()*6)};sn.castle=(n,t)=>qs(n,t,{sky:["#c9b4ec","#f3cfe2","#ffeadb"],text:"#5a2a78",halo:"rgba(255,255,255,.6)",motif:()=>{ou(90,"rgba(255,255,255,.85)",560)(n);for(let[e,i]of[[440,"rgba(242,130,130,.4)"],[410,"rgba(255,200,120,.4)"],[380,"rgba(160,220,160,.4)"],[350,"rgba(130,180,240,.4)"],[320,"rgba(190,150,230,.4)"]])n.strokeStyle=i,n.lineWidth=30,n.beginPath(),n.arc(440,900,e,Math.PI,0),n.stroke()}});nn.castle=n=>{n.fillStyle=Lt(n,0,1e3,"#e8dcf4","#f6ecec","#e4f0dc"),n.fillRect(0,0,1400,1e3);for(let[t,e]of[[140,800],[1230,780],[1200,250],[160,300]])Bn(n,t,e,110,60,90,18),Ze(n,t,e,100,52,["#f7a8bc","#fff","#c9a0dc"],50,15)};sn.trainTree=(n,t)=>qs(n,t,{sky:["#16294e","#2f5280","#8fb4cc"],text:"#fff3cc",motif:()=>{ou(240,"rgba(255,255,255,.9)")(n);for(let e=0;e<14;e++){let i=70+e*100,s=120+e*53%130;Z(n,`M${i-60} 960 L${i} ${960-s} L${i+60} 960Z`,"#1c4a44",0),Z(n,`M${i-22} ${960-s*.62} L${i} ${960-s} L${i+22} ${960-s*.62}Z`,"#e8f2fa",0)}}});nn.trainTree=n=>{n.fillStyle=Lt(n,0,1e3,"#dceaf6","#f8fcff","#e4eef8"),n.fillRect(0,0,1400,1e3),ui=321;for(let t=0;t<200;t++)Nt(n,de()*1400,de()*1e3,2+de()*5,2+de()*4,t%2?"#fff":"rgba(150,185,220,.35)")};sn.midAutumn=(n,t)=>qs(n,t,{sky:["#14204e","#2c3f86","#5a5aa0"],text:"#ffe6a0",motif:()=>ou(220,"rgba(255,240,190,.9)")(n)});nn.midAutumn=n=>{n.fillStyle=Lt(n,0,1e3,"#2c4a8a","#3f6aa8","#34548f"),n.fillRect(0,0,1400,1e3),ui=331;for(let t=0;t<70;t++){n.strokeStyle=`rgba(200,220,255,${.12+de()*.25})`,n.lineWidth=3,n.beginPath();let e=de()*1400,i=de()*1e3;n.arc(e,i,14+de()*40,Math.PI,0),n.stroke()}for(let[t,e]of[[200,760],[1150,820],[1220,300],[640,900]])Nt(n,t,e,110,62,"#3f8a6a")};sn.hoian=(n,t)=>qs(n,t,{sky:["#fbe6c0","#f6d2a0","#f2bf90"],text:"#8a2a20",motif:()=>{ui=341;for(let e=0;e<60;e++){let i=16+de()*56;Nt(n,60+de()*1280,60+de()*880,i,i,`rgba(${e%2?"255,255,240":"232,120,60"},.16)`)}Gr(n,120,130,34,"#e8404a"),Gr(n,790,130,34,"#f2a42c")}});nn.hoian=n=>{n.fillStyle=Lt(n,0,1e3,"#f4dcb4","#f8e8cc"),n.fillRect(0,0,1400,1e3),ui=343;for(let t=0;t<80;t++){let e=14+de()*50;Nt(n,de()*1400,de()*1e3,e,e,`rgba(${t%2?"255,255,255":"230,140,70"},.2)`)}for(let[t,e]of[[130,890],[1270,880]])Bn(n,t,e,120,60,80,18),Ze(n,t,e,100,50,["#e83a8a","#f78ab8"],50,14)};var wt=(n,t=.8)=>new se({color:n,roughness:t});function Bd(n){let t=new WeakMap;return(e,i=!1)=>{if(t.has(e))return t.get(e);let s=new _n(e);return s.colorSpace=We,s.anisotropy=n,i&&(s.userData.keep=!0,t.set(e,s)),s}}var Od=.075,au=6;function lu(n,t,e,i=0,s=!1){let r=e*(n.width/n.height),o=new Tn(r,e,i?48:1,1).translate(0,e/2,0);if(i){let f=o.attributes.position;for(let p=0;p<f.count;p++)f.setZ(p,i*f.getX(p)**2);o.computeVertexNormals()}let a=new at(o,new se({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82}));a.position.z=Od,a.receiveShadow=!0;let c=new se({map:t,alphaTest:.5,side:Oe,roughness:1});c.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb = vec3(0.9, 0.84, 0.74);`)};let l=new gn(o,c,au),h=new xe;for(let f=0;f<au;f++)l.setMatrixAt(f,h.makeTranslation(0,0,Od*f/au));l.castShadow=!0,l.receiveShadow=!0;let u=new ne;if(u.add(a,l),s){let f=new at(o,new se({map:t,alphaTest:.5,alphaToCoverage:!0,roughness:.82,side:Qe}));f.position.z=-.004,u.add(f)}return u.userData={front:a,width:r,height:e,source:n},u}var[Fd,cu]=hn(1,1);function hu(n,t){return cu.clearRect(0,0,1,1),cu.drawImage(n,Math.floor(t.x*(n.width-1)),Math.floor((1-t.y)*(n.height-1)),1,1,0,0,Fd.width,Fd.height),cu.getImageData(0,0,1,1).data[3]>100}var gc=null;function _c(n){if(!gc){let[e,i]=hn(128,128),s=i.createRadialGradient(64,64,4,64,64,64);s.addColorStop(0,"rgba(50,25,15,.55)"),s.addColorStop(1,"rgba(50,25,15,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),gc=new _n(e),gc.userData.keep=!0}let t=new at(new Tn(1,1),new tn({map:gc,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.scale.set(n*.95,.75,1),t}function kd(n,t,e){let i=c=>{let l=e(Md());return l.repeat.set(.5,.5),new se({map:l,color:c,roughness:.5})},s=i("#c4743c"),r=i("#8a4a26"),o=new ne,a=(c,l,h,u,f,p,g)=>{let _=new at(new Ae(c,l,h),u);return _.position.set(f,p,g),_.castShadow=_.receiveShadow=!0,o.add(_),_};a(n,.12,.95,s,0,t,0),a(n*.9,t*.72,.08,r,0,t*.6,.3),a(n*.72,t*.4,.03,s,0,t*.6,.35);for(let c of[-1,1])a(.1,t,.8,r,c*(n/2-.12),t/2,0);return a(.55,.025,.4,wt("#fffaf0"),n*.18,t+.075,.1).rotation.y=.2,o}function Hd(n){let t=new ne,e=new se({color:"#d8ae55",metalness:.75,roughness:.3});for(let h of[3.9,3.62]){let u=new at(new bi(h,.055,12,96,Math.PI),e);u.castShadow=!0,t.add(u)}let i=new Zn(new xn([new nt(-.17,0),new nt(.17,0),new nt(0,-.4)]));for(let h=1;h<16;h++){let u=h/16*Math.PI,f=new at(i,new se({color:n[h%n.length],side:Oe,roughness:.9}));f.position.set(Math.cos(u)*3.55,Math.sin(u)*3.55,.02),f.castShadow=!0,t.add(f)}let s=new gn(new cn(.075,12,10),new se({color:"#fff6e4",metalness:.1,roughness:.15}),41),r=new xe;for(let h=0;h<=40;h++)s.setMatrixAt(h,r.makeTranslation(Math.cos(h/40*Math.PI)*3.76,Math.sin(h/40*Math.PI)*3.76,0));t.add(s);let o=new cn(.16,10,8).scale(1,1,.55),a=new cn(.06,8,6),c=wt("#ffd45a"),l=n.map(h=>wt(h,.7));for(let h=0;h<30;h++){let u=h/30*.6,f=h%2?u:Math.PI-u,p=3.76+Math.sin(h*2.4)*.2,g=new ne;for(let m=0;m<5;m++){let d=new at(o,l[h%l.length]);d.position.set(Math.cos(m*1.256)*.13,Math.sin(m*1.256)*.13,0),d.castShadow=!0,g.add(d)}let _=new at(a,c);_.position.z=.1,g.add(_),g.position.set(Math.cos(f)*p,Math.sin(f)*p+.1,.1+h%3*.05),g.scale.setScalar(.6+h%4*.12),t.add(g)}return t}function zd(){let[n,t]=hn(64,128),e=t.createRadialGradient(32,84,2,32,74,46);e.addColorStop(0,"#fffbe0"),e.addColorStop(.35,"rgba(255,190,80,.95)"),e.addColorStop(1,"rgba(255,120,20,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(32,4),t.bezierCurveTo(70,70,56,120,32,122),t.bezierCurveTo(8,120,-6,70,32,4),t.fill();let i=new Mi({map:new _n(n),blending:ds,depthWrite:!1}),s=new se({color:"#fff3dc",roughness:.5,emissive:"#ff9a40",emissiveIntensity:.22}),r=new se({color:"#c89a48",metalness:.8,roughness:.3}),o=new ne;o.userData.flames=[],o.userData.wax=s;let a=[];for(let[h,u,f]of[[-6.4,4.6,1.5],[-7.2,5.6,1],[6.4,4,1.7],[7.1,5.2,1.1]]){let p=new at(new Je(.3,.32,f,24),s);p.position.set(h,f/2,u),p.castShadow=!0;let g=new at(new Je(.6,.5,.1,28),r);g.position.set(h,.05,u);let _=new Gi(i);_.position.set(h,f+.36,u),_.scale.set(.42,.84,1),o.add(p,g,_),o.userData.flames.push(_),a.push([p,g,_])}let c=[[-6.4,4.6],[-7.2,5.6],[6.4,4],[7.1,5.2]],l=[[-3.5,8.3],[-2.1,8.9],[3.4,8.2],[2.2,8.9]];return o.userData.arrange=h=>(h?l:c).forEach(([u,f],p)=>{for(let g of a[p])g.position.x=u,g.position.z=f}),o}function Vd(n){let[t,e]=hn(n.width,n.height);e.drawImage(n,0,0);let i=e.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r+=4){let o=s[r]>150&&s[r+1]>120&&s[r]-s[r+2]>45&&s[r]-s[r+1]<70;s[r]=0,s[r+1]=o?82:190,s[r+2]=o?215:0}return e.putImageData(i,0,0),t}function Ai(n){let t=n;return()=>(t=t*16807%2147483647)/2147483647}var le=n=>(n.castShadow=n.receiveShadow=!0,n);function $i(n){return new xn(n.map(([t,e])=>new nt(t,e)))}function Ti(n,t,e){let i=[],s=t*10;for(let r=0;r<s;r++){let o=r/s*Math.PI*2,a=n+e*Math.abs(Math.sin(o*t/2));i.push([Math.cos(o)*a,Math.sin(o)*a])}return $i(i)}function wi(n,t,e,i){let s=le(new at(new yn(n,{depth:t,bevelEnabled:!1,curveSegments:8}),e));return s.rotation.x=-Math.PI/2,s.position.y=i,s}function xc(n){let t=new xn;return t.moveTo(0,-n),t.bezierCurveTo(-n*1.7,n*.1,-n*.9,n*1.15,0,n*.45),t.bezierCurveTo(n*.9,n*1.15,n*1.7,n*.1,0,-n),t}function Xr(n,t=5){let e=[];for(let i=0;i<t*2;i++){let s=Math.PI/2+i*Math.PI/t,r=i%2?n*.46:n;e.push([Math.cos(s)*r,Math.sin(s)*r])}return $i(e)}function Rx(n){let[t,e]=hn(2048,160),i=Ai(9);e.fillStyle=n,e.beginPath(),e.moveTo(0,0),e.lineTo(0,60);for(let r=0;r<2048;r+=64){let o=78+i()*66;e.bezierCurveTo(r+6,o+8,r+12,o+14,r+24,o+14),e.bezierCurveTo(r+44,o+14,r+40,52,r+64,60)}e.lineTo(2048,0),e.fill(),e.globalCompositeOperation="source-atop",e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=5;for(let r=14;r<2048;r+=64)e.beginPath(),e.moveTo(r,24),e.lineTo(r,62),e.stroke();let s=new _n(t);return s.colorSpace=We,s}function Gd(n){let t=new ne,e=wt("#fffaf4",.95),i=wt(n.main,.9),s=wt(n.deep,.9),r=wt(n.cream,.9);t.add(wi(Ti(2.62,26,.2),.03,e,.02)),t.add(wi(Ti(2.34,22,.1),.03,wt(n.pale,.95),.05));let o=new gn(new Ur(.06,14).rotateX(-Math.PI/2),i,26),a=new gn(new Zn(xc(.12)).rotateX(-Math.PI/2),s,22),c=new Be;for(let A=0;A<26;A++){let E=(A+.5)/26*Math.PI*2;c.position.set(Math.cos(E)*2.64,.056,Math.sin(E)*2.64),c.rotation.set(0,0,0),c.updateMatrix(),o.setMatrixAt(A,c.matrix)}for(let A=0;A<22;A++){let E=(A+.5)/22*Math.PI*2;c.position.set(Math.cos(E)*2.2,.085,Math.sin(E)*2.2),c.rotation.set(0,-E+Math.PI/2,0),c.updateMatrix(),a.setMatrixAt(A,c.matrix)}t.add(o,a);function l(A,E,w,C){let b=new at(new Je(E-.2,E-.2,w,48),wt(n.core,1));b.position.y=A+w/2,b.receiveShadow=!0,t.add(b);let M=le(new gn(new Ae(.26,w,.036),wt("#ffffff",.95),C)),I=new Yt;for(let O=0;O<C;O++){let $=O/C*Math.PI*2;c.position.set(Math.cos($)*(E-.1),A+w/2,Math.sin($)*(E-.1)),c.rotation.set(0,-$,0),c.updateMatrix(),M.setMatrixAt(O,c.matrix),M.setColorAt(O,I.set(O%2?"#fffaf4":n.pale))}t.add(M),t.add(wi(Ti(E+.07,Math.round(E*15),.05),.07,i,A+w)),t.add(wi(Ti(E-.2,Math.round(E*13),.06),.03,r,A+w+.07));let B=le(new at(new Je(E+.09,E+.09,.46,72,1,!0),new se({map:Rx(n.main),alphaTest:.5,side:Oe,roughness:.75})));B.position.y=A+w-.17,t.add(B);let U=le(new gn(new cn(.07,12,9),wt("#fffdf8",.35),Math.round(E*24)));for(let O=0;O<U.count;O++){let $=O/U.count*Math.PI*2;c.position.set(Math.cos($)*(E+.06),A+.06,Math.sin($)*(E+.06)),c.rotation.set(0,0,0),c.updateMatrix(),U.setMatrixAt(O,c.matrix)}t.add(U)}l(.08,1.95,1.15,92),l(1.33,1.36,.95,66),l(2.38,.74,.62,40);let h=le(new gn(new cn(.15,16,12).scale(1,1.15,1),wt(n.berry,.35),18)),u=new gn(new Zn(Xr(.13,6)).rotateX(-Math.PI/2),wt(n.leaf,.9),18),f=0;for(let[A,E,w]of[[1.64,1.46,11],[1.05,2.5,7]])for(let C=0;C<w;C++,f++){let b=C/w*Math.PI*2+.3;c.rotation.set(0,C,0),c.position.set(Math.cos(b)*A,E,Math.sin(b)*A),c.updateMatrix(),h.setMatrixAt(f,c.matrix),c.position.y+=.165,c.updateMatrix(),u.setMatrixAt(f,c.matrix)}t.add(h,u);let p=le(new at(new Je(2.03,2.03,.22,72,1,!0),new se({color:n.ribbon,side:Oe,roughness:.5})));p.position.y=.46,t.add(p);let g=new se({color:n.ribbon,side:Oe,roughness:.5}),_=new xn;_.moveTo(0,0),_.bezierCurveTo(.2,.42,.75,.46,.78,.06),_.bezierCurveTo(.75,-.36,.2,-.32,0,0);let m=$i([[0,0],[.34,-.66],[.5,-.5],[.66,-.6],[.14,0]]),d=new ne;for(let A of[1,-1])for(let[E,w]of[[m,0],[_,.05]]){let C=le(new at(new yn(E,{depth:.04,bevelEnabled:!1}),g));C.scale.x=A,C.position.z=w,d.add(C)}let v=le(new at(new cn(.15,18,14),g));v.position.z=.1,d.add(v),d.position.set(0,.5,2.06),t.add(d);for(let[A,E]of[[-.32,.12],[.32,.12]]){let w=le(new at(new Je(.05,.05,.5,12),wt(n.deep,.6)));w.position.set(A,3.34,E);let C=new at(new cn(.075,10,10).scale(1,1.9,1),new tn({color:"#ffc24a"}));C.position.set(A,3.72,E),t.add(w,C)}let y=le(new at(new yn(Xr(.36),{depth:.08,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}),wt("#ffd45e",.4)));y.position.set(0,3.62,-.04);let x=new at(new Je(.025,.025,.4,8),wt("#fff6e0"));return x.position.set(0,3.2,0),t.add(y,x),t}var Wr=.075;function uu(n,t,e){let i=le(new at(new yn($i(n),{depth:Wr*.82,bevelEnabled:!1}),wt(e,1)));return i.position.z=t,i}function Px(n,t){let e=Ai(31+t*17),i=s=>{let r=[];for(let o=0;o<=1.75;o+=.125){let a=.52+.95*Math.exp(-o*3.1)+.1*Math.sin(o*5+s),c=a*a-n*n,l=o<.4?.2*Math.sin(n*8+s*2)*(.4-o)*2.5:0;r.push([s*Math.max(.05,Math.sqrt(Math.max(0,c))+l+(e()-.5)*.07),o])}return r};return[...i(-1),...i(1).reverse()]}function Ix(){let n=new ne,t=["#c9a36a","#b98f58","#d4b27c","#a97f4c"];for(let d=0,v=-1.05;v<1.1;v+=Wr,d++)n.add(uu(Px(v,d),v,t[d%4]));for(let d=0;d<7;d++){let v=-.2+d*Wr,y=.16-Math.abs(d-3)*.025;n.add(uu([[.3,1.25],[.8,1.42+y],[1.5,1.36+y],[2.15,1.7+y],[2.2,1.6],[1.6,1.2-y],[.8,1.15-y],[.3,.95]],v,t[(d+1)%4]))}for(let[d,v]of[[1.5,.02],[1.78,.02]]){let y=new at(new Je(.014,.014,.72,6),wt("#7a5a38"));y.position.set(d,.98,v),n.add(y)}let e=le(new at(new Ae(.46,.05,.22),wt("#a86a3c")));e.position.set(1.64,.62,.02),n.add(e);let i=["#e6cf9c","#dcc08a","#efdcb0"];for(let d=0;d<24;d++){let v=-.75+d*Wr;n.add(uu([[-1.05,1.62],[1.05,1.62],[1.12,1.76],[-1.12,1.76]],v,i[d%3]))}for(let d=0;d<18;d++){let v=-.62+d*Wr,y=d===17,x=$i([[-.72,1.76],[.72,1.76],[.72,2.6],[0,3.1],[-.72,2.6]]);if(y){let E=w=>x.holes.push(new ms(w.map(([C,b])=>new nt(C,b))));E([[-.52,1.8],[-.12,1.8],[-.12,2.42],[-.52,2.42]]),E([[.16,2.08],[.52,2.08],[.52,2.44],[.16,2.44]])}let A=le(new at(new yn(x,{depth:Wr*.82,bevelEnabled:!1}),wt(i[d%3],1)));A.position.z=v,n.add(A)}let s=new at(new Tn(1.3,.8),new se({color:"#ffd98a",emissive:"#ffb648",emissiveIntensity:.55}));s.position.set(0,2.14,.652),n.add(s);for(let[d,v,y,x]of[[.34,2.26,.04,.36],[.34,2.26,.36,.04]]){let A=new at(new Ae(y,x,.03),wt("#7a4f30"));A.position.set(d,v,.7),n.add(A)}let r=["#3f6f94","#4c80a6","#34607f"];for(let d of[-1,1])for(let v=0;v<9;v++){let y=v/8,x=le(new at(new Ae(.2,.055,1.72),wt(r[v%3],.9)));x.position.set(d*(.06+y*.92),3.16-y*.64,.05),x.rotation.z=-d*.3,n.add(x)}let o=le(new at(new Ae(.2,.46,.22),wt("#b86a54")));o.position.set(.5,3.12,-.3),n.add(o);for(let d=0;d<11;d++){let v=le(new at(new Ae(.05,.32,.05),wt("#c79d62")));v.position.set(-1+d*.2,1.92,1),!(d===2||d===3)&&n.add(v)}for(let[d,v]of[[.32,1.4],[-.9,.3]]){let y=le(new at(new Ae(v,.05,.06),wt("#b88a50")));y.position.set(d,2.08,1),n.add(y)}for(let d of[-.62,-.28]){let v=le(new at(new Ae(.05,1.85,.06),wt("#b88a50")));v.position.set(d,.88,1.28),v.rotation.x=-.24,n.add(v)}for(let d=0;d<8;d++){let v=new at(new Ae(.36,.045,.06),wt("#d2ab70"));v.position.set(-.45,.14+d*.21,1.46-d*.05),n.add(v)}let a=new xn;for(let d=0;d<5;d++){let v=d/5*Math.PI*2+Math.PI/2,y=(x,A)=>[Math.cos(v+A)*x,Math.sin(v+A)*x];d||a.moveTo(...y(.045,-.62)),a.lineTo(...y(.12,-.42)),a.lineTo(...y(.155,-.14)),a.lineTo(...y(.125,0)),a.lineTo(...y(.155,.14)),a.lineTo(...y(.12,.42)),a.lineTo(...y(.045,.62))}let c=new Zn(a),l=[[0,4.35,-.35,1.5,.85,.9],[-1.25,3.65,-.2,1.15,.72,.85],[1.3,3.7,-.25,1.2,.72,.85],[-1.95,2.85,0,.85,.6,.7],[1.95,2.75,.1,.85,.62,.7],[0,3.75,-.75,1.7,.8,.5],[-.95,4.1,.25,.8,.5,.5],[.95,4.1,.2,.8,.5,.5],[2.1,2.1,.15,.5,.4,.45]],h=Ai(77),u=[];for(;u.length<1500;){let[d,v,y,x,A,E]=l[Math.floor(h()*l.length)],w=h()*Math.PI*2,C=h()*2-1,b=.62+.38*h(),M=Math.sqrt(1-C*C),I=d+Math.cos(w)*M*x*b,B=v+Math.sin(w)*M*A*b,U=Math.round((y+C*E*b)/.09)*.09;Math.abs(I)<.95&&B<3.05&&U>-.5||u.push([I,B,U])}let f=le(new gn(c,new se({color:"#ffffff",roughness:.95,side:Oe}),u.length)),p=["#f7b7c8","#f29cb4","#fbd2dc","#ea86a4","#ffe6ea"],g=new Be,_=new Yt;u.forEach(([d,v,y],x)=>{g.position.set(d,v,y),g.rotation.set((h()-.5)*.5,(h()-.5)*.7,h()*6),g.scale.setScalar(.9+h()*.75),g.updateMatrix(),f.setMatrixAt(x,g.matrix),f.setColorAt(x,_.set(p[Math.floor(h()*5)]))}),n.add(f);let m=wt("#a97f4c",1);for(let[d,v,y,x,A]of[[-.6,1.7,-1.5,3.4,-.4],[.6,1.7,1.5,3.4,-.4],[0,1.8,0,4.1,-.72],[-1.2,2.8,-1.95,2.9,-.2],[1.2,2.8,1.95,2.8,-.2]]){let E=Math.hypot(y-d,x-v),w=le(new at(new Je(.06,.15,E,8),m));w.position.set((d+y)/2,(v+x)/2,A),w.rotation.z=Math.atan2(x-v,y-d)-Math.PI/2,n.add(w)}return n}function fu(){let n=new ne,t=new se({color:"#ffffff",roughness:.6,transparent:!0,opacity:.82});for(let[e,i,s,r]of[[1.62,1.04,.02,17],[1.5,.94,.06,15]]){let o=wi(Ti(2.7,r,.22),.03,t,s);o.scale.set(e,i,1),n.add(o)}return n}var yc={cakePink:{make:()=>Gd({main:"#f48fa8",deep:"#dc5878",pale:"#ffd9e2",cream:"#fff1f0",core:"#f7b4c4",berry:"#d8283e",leaf:"#5f9c50",ribbon:"#b83252"}),x:-1.3,z:3.1,height:4},cakeBlue:{make:()=>Gd({main:"#7db8ea",deep:"#3f7fc4",pale:"#d6eafc",cream:"#f4faff",core:"#a8d0f2",berry:"#4a68c8",leaf:"#6aa889",ribbon:"#58a8e4"}),x:-1.3,z:3.1,height:4},sakura:{make:Ix,x:-1.5,z:3.3,height:5},dalat:{make:fu,x:0,z:3.4,height:.2}};var fi=(n,t,e,i,s,r,o)=>{let a=le(new at(new Ae(n,t,e),i));return a.position.set(s,r,o),a},di=(n,t,e,i,s,r,o,a=24)=>{let c=le(new at(new Je(n,t,e,a),i));return c.position.set(s,r,o),c},vc=n=>new tn({color:n}),ys=()=>new se({color:"#f0c468",metalness:.35,roughness:.35});function Mn(n,t,e){let i=le(new gn(n,t,e.length)),s=new Be,r=new Yt;return e.forEach(([o,a,c,l=0,h=0,u=0,f=1,p],g)=>{s.position.set(o,a,c),s.rotation.set(l,h,u,"YXZ"),s.scale.setScalar(f),s.updateMatrix(),i.setMatrixAt(g,s.matrix),p&&i.setColorAt(g,r.set(p))}),i}var qi=(n,t,e,i)=>Array.from({length:n},(s,r)=>{let o=r/n*Math.PI*2;return i(Math.cos(o)*t,e,Math.sin(o)*t,o,r)});function du(n,t,e,i=.035){let s=[...n,...n.slice().reverse().map(([o,a])=>[-o,a])],r=new yn($i(s),{depth:i,bevelEnabled:!1}).translate(0,0,-i/2);return Mn(r,wt("#ffffff",.9),Array.from({length:t},(o,a)=>[0,0,0,0,a/t*Math.PI,0,1,e[a%e.length]]))}function Lx({piece:n}){let t=new ne,e=wt("#f3a3b8"),i=wt("#fff6e6"),s=wt("#9fd8cc"),r=ys();t.add(wi(Ti(2.35,24,.14),.1,i,.02),wi(Ti(2.15,20,.06),.12,e,.12),wi(Ti(1.98,8,0),.06,wt("#fbe3d0"),.24)),t.add(Mn(new cn(.055,10,8),r,qi(40,2.2,.28,(u,f,p)=>[u,f,p])));let o=new ne,a=new ne;a.position.y=.45,o.add(di(.34,.4,3,i,0,1.75,0,12));for(let[u,,f,p]of qi(12,.4,0,(g,_,m,d)=>[g,_,m,d])){let g=fi(.17,2.7,.03,u>0?e:s,u,1.72,f);g.rotation.y=-p+Math.PI/2,o.add(g)}for(let[u,f]of[[e,0],[i,1]]){let p=[];for(let m=0;m<16;m++){if(m%2!==f)continue;let d=m/16*Math.PI*2,v=(m+1)/16*Math.PI*2;for(let[y,x,A,E]of[[2.25,2.78,1.1,3.35],[1.1,3.35,.06,4.25]]){let w=(C,b,M)=>[Math.cos(M)*C,b,Math.sin(M)*C];p.push(...w(y,x,d),...w(A,E,d),...w(A,E,v),...w(y,x,d),...w(A,E,v),...w(y,x,v))}}let g=new He().setAttribute("position",new Ye(new Float32Array(p),3));g.computeVertexNormals();let _=u.clone();_.side=Oe,a.add(le(new at(g,_)))}let c=new xn;c.moveTo(-.21,.14),c.lineTo(.21,.14),c.lineTo(.21,-.1),c.quadraticCurveTo(0,-.36,-.21,-.1),a.add(Mn(new yn(c,{depth:.04,bevelEnabled:!1}),wt("#ffffff"),qi(34,2.24,2.72,(u,f,p,g,_)=>[u,f,p,0,-g+Math.PI/2,0,1,["#f3a3b8","#fff6e6","#9fd8cc"][_%3]]))),a.add(Mn(new cn(.06,10,8),vc("#ffe08a"),[...qi(34,2.3,2.84,(u,f,p)=>[u,f,p]),...qi(18,1.15,3.4,(u,f,p)=>[u,f,p])]));let l=le(new at(new yn(Xr(.3),{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),r));l.position.set(0,4.55,-.03),a.add(l,di(.02,.02,.4,r,0,4.3,0,8)),o.add(a);let h=qi(6,1.55,0,(u,f,p,g,_)=>{let m=n(["horsePink","horseBlue"][_%2],1.5,!0),d=new ne;return d.position.set(u,.75,p),d.rotation.y=-g,m.position.y=-.2,d.add(m,di(.028,.028,2.9,r,0,.92,.03,8)),o.add(d),{h:m,phase:_*1.6}});return t.add(o),t.userData.animate=u=>{o.rotation.y=u*.32;for(let{h:f,phase:p}of h)f.position.y=-.2+Math.sin(u*1.7+p)*.17},t}function Wd(n,t,e){let i=new ne,s=[];for(let o=0;o<=26;o++){let a=o/26,c=-1.25+a*2.3,l=c>0?Math.sqrt(Math.max(0,1-(c/1.05)**2)):1-.72*(c/-1.25)**1.7;s.push([Math.max(.01,l)*n,c*n])}i.add(du(s,e,t));let r=le(new at(new bi(n*.3,n*.035,8,30),ys()));return r.rotation.x=Math.PI/2,r.position.y=-1.24*n,i.add(r),i}function Dx({piece:n}){let t=new ne,e=new ne,i=Wd(1.75,["#f58a8a","#ffd28a","#fff3d6","#8fd0d8","#f7a8c4"],20);i.position.y=3.55,e.add(i);let s=["#c98f52","#b57d42","#d8a468"];for(let c=0;c<8;c++){let l=le(new at(new bi(.5-.012*(7-c),.055,6,28).rotateX(Math.PI/2),wt(s[c%3])));l.position.y=.18+c*.085,e.add(l)}e.add(di(.5,.42,.66,wt("#a87038"),0,.5,0));for(let[c,,l]of qi(8,.5,0,(h,u,f)=>[h,u,f])){let h=new at(new Je(.013,.013,.66,5),wt("#8a5a34"));h.position.set(c,1.12,l),e.add(h)}for(let[c,l]of[[-.26,.14],[.26,.14]]){let h=n(c<0?"bunnyCake":"bearGift",.86);h.position.set(c,.46,l),e.add(h)}e.add(Mn(new Zn(xc(.13)),new se({color:"#e05a78",side:Oe}),qi(7,.57,.48,(c,l,h,u)=>[c,l,h,0,-u+Math.PI/2,0]))),e.position.y=.55,t.add(e);let r=[[-2.6,3,-1.3,.5,["#9fc6f2","#ffffff"]],[2.7,2.55,-1.4,.55,["#f9c0d0","#fff0c8","#c8e6c0"]]].map(([c,l,h,u,f],p)=>{let g=Wd(u,f,12);g.position.set(c,l,h);let _=fi(u*.5,u*.36,u*.5,wt("#b57d42"),0,-1.72*u,0);return g.add(_),t.add(g),{b:g,y:l,i:p}}),o=[],a=Ai(21);for(let c=0;c<46;c++){let l=a()*6.28,h=.9+a()*1.6;o.push([Math.cos(l)*h,.12+a()*.22+(h<1.4?.12:0),Math.sin(l)*h,0,0,0,.7+a()*.9])}return t.add(Mn(new cn(.34,18,12).scale(1.25,.72,1),wt("#ffffff",1),o)),t.add(di(.03,.03,.9,ys(),0,.4,0,8)),t.userData.animate=c=>{e.position.y=.6+Math.sin(c*.8)*.12,i.rotation.y=c*.18;for(let{b:l,y:h,i:u}of r)l.position.y=h+Math.sin(c*.9+u*2)*.16,l.rotation.y=-c*.25},t}function Nx(){let n=new ne,t=(A,E,w,C,b)=>{let B=[],U=[];for(let $=0;$<=6;$++)for(let G=0;G<=8;G++){let Q=$/6,X=G/8*2-1,ot=1-.16*X*X*Q,ft=A+E*Q**1.6+b*Math.max(0,Q-.75)*4*.25,St=w*Q*ot-b*Math.max(0,Q-.78)*1.6;B.push(Math.sin(X*C)*ft,St,Math.cos(X*C)*ft)}for(let $=0;$<6;$++)for(let G=0;G<8;G++){let Q=$*9+G;U.push(Q,Q+1,Q+8+1,Q+1,Q+8+2,Q+8+1)}let O=new He().setAttribute("position",new Ye(new Float32Array(B),3));return O.setIndex(U),O.computeVertexNormals(),O},e=[[t(.03,.03,.4,1.5,0),3],[t(.07,.07,.4,1.05,.06),4],[t(.1,.16,.36,.85,.14),5],[t(.12,.28,.3,.72,.2),6],[t(.13,.4,.2,.62,.24),7]],i=Ai(45),s=[],r=[],o=[["#c8213c","#dc3c54","#ee5a70"],["#f48fa8","#f8aebf","#fcccd6"],["#fff0e4","#ffe0d0","#fff8f0"],["#e86a7c","#f28a98","#f9aab2"]],a=[[0,.62,0]];for(let A=0;A<6;A++){let E=A/6*6.283;a.push([Math.cos(E)*.62,.42,Math.sin(E)*.62])}for(let A=0;A<11;A++){let E=A/11*6.283+.2;a.push([Math.cos(E)*1.18,.1,Math.sin(E)*1.18])}a.forEach(([A,E,w],C)=>r.push([A*1.02,2.7+E,w*1.02,o[C%4]]));let c=new xe,l=new Be,h=new Be,u=e.map(()=>[]);for(let[A,E,w,C]of r)h.position.set(A,E-.1,w),h.rotation.set(w*.46,i()*6,-A*.46),h.scale.set(.7+i()*.1,1.15,.7+i()*.1),h.updateMatrix(),e.forEach(([,b],M)=>{for(let I=0;I<b;I++)l.position.set(0,0,0),l.rotation.set(0,I/b*6.283+M*.8,0),l.updateMatrix(),u[M].push([c.multiplyMatrices(h.matrix,l.matrix).clone(),C[[0,0,1,1,2][M]]])});let f=new Yt;e.forEach(([A],E)=>{let w=le(new gn(A,new se({side:Oe,roughness:.85}),u[E].length));u[E].forEach(([C,b],M)=>{w.setMatrixAt(M,C),w.setColorAt(M,f.set(b))}),n.add(w)});let p=new xn;p.moveTo(0,0),p.quadraticCurveTo(-.3,.42,0,.95),p.quadraticCurveTo(.3,.42,0,0);for(let A=0;A<22;A++){let E=A/22*6.283,w=1+i()*.28;s.push([Math.cos(E)*w,2.15+i()*.2,Math.sin(E)*w,.75+i()*.4,-E+Math.PI/2,0,.9+i()*.5,["#4f8a4a","#6aa85a","#3c7040"][A%3]])}n.add(Mn(new Zn(p),new se({side:Oe,roughness:.9}),s));let g=[];for(let A=0;A<90;A++){let E=i()*6.283,w=.35+i()*1.35;g.push([Math.cos(E)*w,3.25-w*.42+i()*.3,Math.sin(E)*w,0,0,0,.6+i()*.7])}n.add(Mn(new cn(.055,8,6),wt("#fffdf6"),g));let _=(A,E,w,C,b,M)=>{let I=[],B=[],U=M*4;for(let $=0;$<=U;$++){let G=$/U*Math.PI*2,Q=1+C*Math.cos(G*M);for(let X=0;X<=5;X++){let ot=X/5,ft=(E+(A-E)*ot**.85)*(1+(Q-1)*ot);I.push(Math.cos(G)*ft,.1+(w+(X===5?.16*Math.cos(G*M):0))*ot,Math.sin(G)*ft)}}for(let $=0;$<U;$++)for(let G=0;G<5;G++){let Q=$*6+G;B.push(Q,Q+1,Q+6,Q+1,Q+7,Q+6)}let O=new He().setAttribute("position",new Ye(new Float32Array(I),3));return O.setIndex(B),O.computeVertexNormals(),le(new at(O,new se({color:b,side:Oe,roughness:.9})))};n.add(_(1.62,.4,2.45,.1,"#fff4ea",14),_(1.78,.46,2.05,.12,"#f3b8c6",11));let m=di(.8,.72,.2,wt("#b3203e",.5),0,.82,0,40);n.add(m);let d=new se({color:"#b3203e",side:Oe,roughness:.5}),v=new xn;v.moveTo(0,0),v.bezierCurveTo(.2,.45,.8,.5,.85,.06),v.bezierCurveTo(.8,-.36,.2,-.32,0,0);let y=$i([[0,0],[.4,-.78],[.56,-.6],[.74,-.7],[.14,0]]);for(let A of[1,-1])for(let[E,w]of[[y,0],[v,.05]]){let C=le(new at(new yn(E,{depth:.04,bevelEnabled:!1}),d));C.scale.x=A,C.position.set(0,.84,.9+w),n.add(C)}let x=le(new at(new cn(.17,16,12),d));return x.position.set(0,.84,1),n.add(x,wi(Ti(1.5,18,.14),.03,wt("#fff8f2"),.02)),n}function Ux({piece:n}){let t=new ne,e=["#fff8f2","#f7ece8","#fdf2ee"],i=["#c9a0dc","#b88ad0","#d8b4e8"],s=[],r=(d,v,y,x)=>{for(let A=.05,E=0;A<x;A+=.085,E++)s.push([d,A,v,0,0,0,y*(E%2?1:.965),e[E%3]])},o=[],a=(d,v,y,x,A)=>{for(let E=0;E<18;E++){let w=E/18;o.push([d,x+w*A,v,0,0,0,y*1.28*(1-w)**1.1+.015,i[E%3]])}};for(let[d,v,y,x,A]of[[-1.75,.5,.44,2,1.1],[1.75,.5,.44,2,1.1],[-1,-.45,.42,2.9,1.25],[1,-.45,.42,2.9,1.25],[0,-.75,.62,3.5,1.6]])r(d,v,y,x),a(d,v,y,x,A);t.add(Mn(new Je(1,1,.075,36),wt("#ffffff",.95),s),Mn(new Je(.92,1,.08,32),wt("#ffffff",.85),o));let c=$i([[-1.5,0],[1.5,0],[1.5,1.45],[-1.5,1.45]]),l=new ms;l.moveTo(-.42,0),l.lineTo(-.42,.62),l.absarc(0,.62,.42,Math.PI,0,!0),l.lineTo(.42,0),c.holes.push(l);for(let[d,v]of[[.5,"#fff4ee"],[.62,"#f6e6e6"]]){let y=le(new at(new yn(c,{depth:.09,bevelEnabled:!1,curveSegments:20}),wt(v,.95)));y.position.set(0,.05,d),t.add(y)}let h=[];for(let d=0;d<12;d++)h.push([-1.4+d*.255,1.6,.6]);t.add(Mn(new Ae(.15,.2,.2),wt("#fff8f2"),h)),t.add(fi(.9,1.1,.03,vc("#ffd98a"),0,.6,.44));let u=new xn;u.moveTo(-.1,-.18),u.lineTo(-.1,.08),u.absarc(0,.08,.1,Math.PI,0,!0),u.lineTo(.1,-.18);let f=[];for(let[d,v,y,x]of[[-1.75,.5,.45,[.9,1.5]],[1.75,.5,.45,[.9,1.5]],[-1,-.45,.43,[2.1,2.55]],[1,-.45,.43,[2.1,2.55]],[0,-.75,.64,[2.1,2.6,3.1]]])for(let A of x)f.push([d,A,v+y+.005]);for(let d of[-1,1])f.push([d*.95,.85,.72]);t.add(Mn(new Zn(u),vc("#ffd070"),f));let p=ys();for(let[d,v,y]of[[-1.75,.5,3.1],[1.75,.5,3.1],[-1,-.45,4.15],[1,-.45,4.15],[0,-.75,5.1]]){let x=le(new at(new yn(xc(.12),{depth:.03,bevelEnabled:!1}),wt("#e2607c",.5)));x.position.set(d,y+.34,v),t.add(di(.016,.016,.4,p,d,y+.1,v,6),x)}for(let d=0;d<4;d++)t.add(fi(1.5-d*.14,.07,.24,wt(["#f6dfe4","#fff4f2"][d%2]),0,.2-d*.05,.82+d*.22));t.add(fi(.7,.02,1.7,wt("#e8a0b4"),0,.035,2.2));let g=n("weddingPair",1.5);g.position.set(0,.06,2),t.add(g);let _=Ai(61),m=[];for(let d=0;d<150;d++){let v=d/150*Math.PI*2,y=16*Math.sin(v)**3,x=13*Math.cos(v)-5*Math.cos(2*v)-2*Math.cos(3*v)-Math.cos(4*v);m.push([y*.068+(_()-.5)*.12,1.28+x*.068+(_()-.5)*.12,1.62+(_()-.5)*.14,_(),_(),_()*6,.7+_()*.7,["#f7a8bc","#fff4f0","#f3c6d4","#e8809c","#cfe4c4"][d%5]])}return t.add(Mn(new $a(.1,0),wt("#ffffff",.9),m)),t}function Ox(){let n=new ne,t=[[.02,4.25]];for(let[p,g,_]of[[.5,3.5,.24],[.85,2.75,.45],[1.18,2,.66],[1.5,1.2,.86],[1.78,.45,.2]])t.push([p,g],[p*.93,g-.06],[_,g+.02]);t.push([.2,.06]),n.add(du(t,14,["#2f7a4c","#3f9460","#256440","#4ea86e"],.04));let e=t.map(([p,g])=>[p*1.015+.015,g+.03]),i=du(e,14,["#ffffff","#eef6ff"],.018);i.rotation.y=Math.PI/28,i.scale.setScalar(.96),n.add(i);let s=Ai(83),r=[],o=[];for(let p=0;p<70;p++){let g=.5+s()*3.2,_=[[3.5,.5],[2.75,.85],[2,1.18],[1.2,1.5],[.45,1.78]].find(([v])=>g>=v)||[.45,1.78],m=_[1]*(1-Math.min(.85,(g-_[0])*.9)),d=s()*6.283;r.push([Math.cos(d)*m,g,Math.sin(d)*m,0,0,0,.7+s()*.7,["#d8283c","#f2c14a","#4a8ad8","#ffffff","#e86a9a"][p%5]])}for(let p=0;p<120;p++){let g=p/120,_=g*34,m=1.82*(1-g)+.1;o.push([Math.cos(_)*m,.5+g*3.4,Math.sin(_)*m])}n.add(Mn(new cn(.1,16,12),new se({roughness:.22,metalness:.25}),r));let a=Mn(new cn(.035,8,6),vc("#ffe9a0"),o);a.castShadow=!1,n.add(a,di(.2,.26,.4,wt("#7a4a2c"),0,.2,0,14));let c=le(new at(new yn(Xr(.38),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03}).translate(0,0,-.05),ys()));c.position.y=4.55,n.add(c);let l=2.35,h=ys();for(let p of[l-.12,l+.12]){let g=new at(new bi(p,.022,6,90).rotateX(Math.PI/2),h);g.position.y=.09,n.add(g)}n.add(Mn(new Ae(.4,.04,.09),wt("#8a5a38"),qi(56,l,.05,(p,g,_,m)=>[p,g,_,0,-m,0])));let u=[],f=p=>{let g=new ne;p(g);for(let[_,m]of[[-.16,.17],[-.16,-.17],[.16,.17],[.16,-.17]]){let d=di(.085,.085,.05,wt("#3a2c2c"),_,.1,m,14);d.rotation.x=Math.PI/2,g.add(d)}n.add(g),u.push(g)};f(p=>{let g=di(.16,.16,.42,wt("#c82a38",.45),.1,.33,0);g.rotation.z=Math.PI/2,p.add(g,fi(.62,.1,.32,wt("#2f5a44"),0,.17,0),fi(.22,.34,.32,wt("#d83a44"),-.2,.38,0),fi(.3,.05,.4,wt("#f2c14a"),-.2,.57,0),di(.07,.045,.18,wt("#3a2c2c"),.22,.56,0,12))});for(let[p,g]of[["#2f7a4c","#e8b84a"],["#3a6ab0","#e86a8a"],["#e0a03a","#c8303c"]])f(_=>{_.add(fi(.52,.2,.32,wt(p),0,.25,0),fi(.22,.2,.22,wt(g),-.1,.44,0),fi(.16,.14,.18,wt("#fff4dc"),.13,.42,.02))});return n.userData.animate=p=>{u.forEach((g,_)=>{let m=-p*.42+_*.275;g.position.set(Math.cos(m)*l,.06,Math.sin(m)*l),g.rotation.y=-m+Math.PI/2}),c.rotation.y=p*.9,a.material.color.setHSL(.12,1,.74+Math.sin(p*3)*.1)},n.userData.animate(0),n}function Fx(){let[n,t]=hn(512,512),e=t.createRadialGradient(200,190,40,256,256,270);e.addColorStop(0,"#fffbe4"),e.addColorStop(.7,"#ffe79a"),e.addColorStop(1,"#f6c65a"),t.fillStyle=e,t.fillRect(0,0,512,512);let i=Ai(17);for(let r=0;r<26;r++){let o=10+i()*38;t.fillStyle=`rgba(214,160,60,${.06+i()*.12})`,t.beginPath(),t.arc(i()*512,i()*512,o,0,7),t.fill()}let s=new _n(n);return s.colorSpace=We,s}function Bx(n,t,e,i){let s=new xn;s.moveTo(-n/2,0);let r=6;for(let o=0;o<r;o++){let a=-n/2+n*o/r,c=a+n/r,l=t*(.5+.5*Math.sin((o+.5)/r*Math.PI));s.bezierCurveTo(a-n*.02,l,c+n*.02,l,c,o===r-1?0:l*.55)}return s.lineTo(-n/2,0),le(new at(new yn(s,{depth:e,bevelEnabled:!1}),wt(i,.95)))}function kx(n){let t=new ne,e=new se({color:"#e8303c",emissive:"#ff4a20",emissiveIntensity:.35,roughness:.6});t.add(le(new at(new yn(Xr(n),{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.05}).translate(0,0,-.05),e)));let i=le(new at(new bi(n*1.02,.03,8,48),ys()));t.add(i);for(let s=0;s<5;s++){let r=Math.PI/2+s/5*6.283,o=new at(new Xa(.05,.2,8),wt("#ffd45e"));o.position.set(Math.cos(r)*n*1.08,Math.sin(r)*n*1.08-.08,0),t.add(o)}return t}function Hx({piece:n}){let t=new ne,e=Fx(),i=le(new at(new Je(1.85,1.85,.16,72).rotateX(Math.PI/2),[wt("#e8b44a"),new se({map:e,emissive:"#ffd070",emissiveMap:e,emissiveIntensity:.4,roughness:.9}),wt("#e8b44a")]));i.position.set(0,2.75,-1.2),t.add(i);let s=new at(new bi(2.02,.05,8,80),ys());s.position.copy(i.position),t.add(s);for(let[f,p,g,_,m,d]of[[-1.5,.9,-.75,3,1,"#5a78b8"],[1.5,.7,-.6,3.2,1.1,"#4a68a8"],[.1,.35,-.3,4.6,1,"#7c98d0"],[-1.7,.1,.2,2.8,.8,"#a4bce8"],[1.8,.05,.35,2.8,.75,"#b8ccf0"],[1.9,3.8,-.95,1.7,.5,"#c8d8f6"],[-1.95,3.2,-.95,1.6,.5,"#d8e4fa"]]){let v=Bx(_,m,.08,d);v.position.set(f,p,g),t.add(v)}let r=wt("#6a4630"),o=new Fs([[-2.9,1,-.9],[-2.5,2.4,-.85],[-1.6,3.6,-.8],[-.3,4.25,-.8],[.9,4.3,-.8]].map(f=>new L(...f)));t.add(le(new at(new Or(o,50,.09,8),r)));let a=Ai(29),c=[];for(let f=0;f<150;f++){let p=o.getPoint(.35+a()*.65);c.push([p.x+(a()-.5)*.9,p.y+(a()-.4)*.5,p.z+(a()-.5)*.3,a(),a()*6,a()*6,.7+a()*.7,["#f0a030","#e8c04a","#d87a2c","#f4d070"][f%4]])}let l=new xn;l.moveTo(0,0),l.quadraticCurveTo(-.1,.12,0,.3),l.quadraticCurveTo(.1,.12,0,0),t.add(Mn(new Zn(l),new se({side:Oe,roughness:.9}),c));let h=n("moonRabbit",1.5);h.position.set(.25,1.28,-.2),t.add(h);let u=[[-1.3,3.1,.3,.42],[1.45,2.9,.4,.36],[.35,3.6,.1,.3]].map(([f,p,g,_],m)=>{let d=new ne;d.position.set(f,4.2,g*.4-.5);let v=4.2-p,y=new at(new Je(.01,.01,v,5),wt("#e8d8a0"));y.position.y=-v/2;let x=kx(_);return x.position.y=-v-_,d.add(y,x),t.add(d),{holder:d,i:m}});return t.userData.animate=f=>{for(let{holder:p,i:g}of u)p.rotation.z=Math.sin(f*1.2+g*2)*.09,p.rotation.y=Math.sin(f*.7+g)*.4;h.position.y=1.28+Math.abs(Math.sin(f*1.6))*.09},t}Object.assign(yc,{carousel:{make:Lx,x:-1.2,z:3.4,height:4.8},airBalloon:{make:Dx,x:-1,z:3.6,height:5},bouquet:{make:Nx,x:-1.5,z:3.5,height:4},castle:{make:Ux,x:-.9,z:2.7,height:5},trainTree:{make:Ox,x:-1.3,z:3.4,height:4.8},midAutumn:{make:Hx,x:-1,z:3,height:4.6},hoian:{make:fu,x:0,z:3.4,height:.2}});var Zs=4.3,bc=24,Xd=3,Mc=3.6;function zx(n,t){let e=document.createElement("canvas");e.width=700,e.height=840;let i=e.getContext("2d");i.fillStyle="#fffcf4",i.fillRect(0,0,700,840);let[s,r,o,a]=[38,38,624,640],c=Math.max(o/n.width,a/n.height),l=o/c,h=a/c;if(i.drawImage(n,(n.width-l)/2,(n.height-h)*.35,l,h,s,r,o,a),i.strokeStyle="rgba(60, 40, 20, .18)",i.lineWidth=2,i.strokeRect(s,r,o,a),t){i.fillStyle="#4a3322",i.textAlign="center",i.textBaseline="middle";let f=50;do i.font=`italic 700 ${f}px ${ue}`,f-=2;while(i.measureText(t).width>620&&f>22);i.fillText(t,350,758)}let u=new _n(e);return u.colorSpace=We,u.anisotropy=8,u}function Vx(){let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255, 246, 214, 1)"),e.addColorStop(.25,"rgba(255, 214, 140, .55)"),e.addColorStop(1,"rgba(255, 190, 100, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new _n(n)}var pu=n=>bc+.16*Math.cos(n/Zs*Math.PI*2)+.12;function $d(n){let t=new ne,e=[],i=A=>(e.push(A),A),s=-Zs*1.5,r=(n.length+.5)*Zs,o=new Fs(Array.from({length:60},(A,E)=>{let w=s+(r-s)*E/59;return new L(w,pu(w),-.14)}));t.add(new at(i(new Or(o,160,.025,6)),i(new tn({color:"#c9a56a",fog:!1}))));let a=document.createElement("canvas");a.width=256,a.height=256;let c=a.getContext("2d"),l=c.createRadialGradient(128,118,8,128,118,150);l.addColorStop(0,"#6b3d2c"),l.addColorStop(.5,"#3d211b"),l.addColorStop(1,"#1d0f10"),c.fillStyle=l,c.fillRect(0,0,256,256),c.globalCompositeOperation="destination-out";let h=c.createLinearGradient(0,190,0,256);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"#000"),c.fillStyle=h,c.fillRect(0,190,256,66);let u=i(new _n(a));u.colorSpace=We;let f=new at(i(new Tn(r-s+60,46)),i(new tn({map:u,transparent:!0,fog:!1,depthWrite:!1})));f.position.set((s+r)/2,bc-2,-13),f.renderOrder=-1,t.add(f);let p=i(Vx()),g=(A,E,w,C,b,M)=>{let I=new Gi(i(new Mi({map:p,color:M,transparent:!0,opacity:b,depthWrite:!1,fog:!1,blending:ds})));return I.position.set(A,E,w),I.scale.setScalar(C),t.add(I),{s:I,opacity:b,phase:Math.random()*6}},_=[];for(let A=s;A<r;A+=Zs/4)_.push(g(A+.4,pu(A+.4)-.08,-.1,.5,.95,"#ffe2a6"));for(let A=0;A<34;A++)_.push(g(s+Math.random()*(r-s),bc-6+Math.random()*9,-3-Math.random()*7,.5+Math.random()*1.6,.1+Math.random()*.16,A%3?"#ffc27a":"#ff9d8a"));let m=i(new Tn(Xd,Mc)),d=i(new tn({color:"#e9dfcc",side:Qe,fog:!1})),v=i(new Ae(.13,.46,.12)),y=i(new tn({color:"#b98b52",fog:!1})),x=n.map(({img:A,caption:E},w)=>{let C=new ne;C.position.set(w*Zs,pu(w*Zs),.06);let b=i(zx(A,E)),M=new at(m,i(new tn({map:b,fog:!1})));M.position.y=-Mc/2+.06;let I=new at(m,d);I.position.copy(M.position);let B=new at(v,y);return B.position.set(0,0,.06),C.add(M,I,B),t.add(C),{hang:C,front:M,tilt:(w%2?1:-1)*.025}});return{group:t,count:n.length,spot(A,E){let w=Math.tan(gs.degToRad(E.fov/2)),C=Math.max(5.6,Mc/.6/(2*w),Xd/.8/(2*w*E.aspect)),b=new L(A*Zs,bc-Mc/2-(E.aspect<.85?.3:.25),0);return{target:b,pos:b.clone().add(new L(C*.07,C*.12,C))}},update(A,E){x.forEach(({hang:w,front:C,tilt:b},M)=>{w.rotation.z=b+Math.sin(A/1500+M*1.9)*.018,w.rotation.y=Math.sin(A/2300+M)*.05;let I=M===E?1:.42,B=C.material.color.r+(I-C.material.color.r)*.05;C.material.color.setScalar(B)});for(let w of _)w.s.material.opacity=w.opacity*(.82+Math.sin(A/700+w.phase)*.18)},dispose(){t.removeFromParent();for(let A of e)A.dispose()}}}var mu="thiep-chuyen-dong",qd=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Po=null;try{Po=localStorage.getItem(mu)}catch{}var Yn=()=>Po!=="full"&&qd(),Zd=()=>{document.documentElement.dataset.motion=Yn()?"calm":"full"};Zd();function Yd(){let n=document.createElement("button");n.type="button",n.className="motion",n.hidden=!qd();let t=()=>{n.textContent=Yn()?"Máy đang giảm chuyển động. Bật hiệu ứng đầy đủ":"Đang xem hiệu ứng đầy đủ. Giảm chuyển động"};return t(),n.addEventListener("click",()=>{Po=Yn()?"full":null;try{Po?localStorage.setItem(mu,Po):localStorage.removeItem(mu)}catch{}Zd(),t()}),n}function gu(n,t,e=80){let i=(t||"").split(/(\s+)/),s=Math.min(e,3600/Math.max(1,i.length/2)),r=0;return n.replaceChildren(...i.filter(Boolean).map(o=>{if(/^\s+$/.test(o))return o;let a=document.createElement("span");return a.className="ink",a.textContent=o,a.style.animationDelay=`${Math.round(350+r++*s)}ms`,a})),n}var kn={carousel:{id:"carousel",name:"Đu Quay Cổ Tích",emblem:"✦",accent:"#a8325a",paper:"#fff4f0",floor:"#fdeef0",coverBg:"#7c2a50",structure:"carousel",props:[["popcorn",2.2,4.8,1.2],["balloons",3.8,2.6,3.4,0,"sway"],["bunnyGift",3.2,5.6,1.4],["giftRose",-4.2,5.8,.9],["tulips",1.5,6.1,1],["giftSky",4.1,6.2,.8]],petals:["#f3a3b8","#9fd8cc","#ffd28a"],defaults:{cover:"Tuổi Thơ Diệu Kỳ",title:"Gửi Bạn Nhỏ",message:"Chúc bạn mỗi ngày đều rộn ràng như vòng đu quay, đầy ắp tiếng cười và những giấc mơ đẹp.",signature:"Thương bạn nhiều"}},airBalloon:{id:"airBalloon",name:"Khinh Khí Cầu",emblem:"☼",accent:"#1f5a96",paper:"#f2f8fc",floor:"#e4f2e0",coverBg:"#1f4a78",structure:"airBalloon",props:[["cloudPaper",3.6,1.2,1,.9,"float"],["tulips",-4,5.4,1.4],["cloudPaper",-4,1.6,1.1,3,"float"],["tulips",3.4,5.2,1.3],["bearBalloon",2,5.6,1.4],["loveLetter",4,6.2,.7]],petals:["#f58a8a","#ffd28a","#8fd0d8"],defaults:{cover:"Bay Đến Ước Mơ",title:"Gửi Người Bạn Đường",message:"Chúc bạn cất cánh thật cao, đi thật xa và luôn có một nơi ấm áp để quay về.",signature:"Đồng hành cùng bạn"}},bouquet:{id:"bouquet",name:"Bó Hồng Giấy",emblem:"❀",accent:"#9a2040",paper:"#fff4f0",floor:"#fce8e6",coverBg:"#7a1a34",structure:"bouquet",props:[["loveLetter",2.4,4.6,1.2],["giftRose",3.6,3.4,1.3],["tulips",3.9,5.4,1.5],["giftRose",-4.1,5.8,.9],["loveLetter",-4,4.4,.8],["bunnyGift",1.4,6,1.2]],petals:["#c8213c","#f48fa8","#fff0e4"],defaults:{cover:"Đoá Hồng Trao Gửi",title:"Gửi Người Thương",message:"Cảm ơn vì luôn dịu dàng và mạnh mẽ. Chúc người thương rạng rỡ như những đoá hồng hôm nay.",signature:"Thương thật nhiều"}},castle:{id:"castle",name:"Lâu Đài Cưới",emblem:"♥",accent:"#6a3a8a",paper:"#fbf4fb",floor:"#f2e8f4",coverBg:"#4a2a68",structure:"castle",props:[["tulips",-3.9,5.2,1.3],["tulips",3.4,5,1.3],["loveLetter",2.6,6,.9],["giftRose",-3,6.2,.8],["cloudPaper",3.5,1.4,.95,1.3,"float"],["giftRose",4.1,3.4,1]],petals:["#f7a8bc","#ffffff","#c9a0dc"],defaults:{cover:"Trăm Năm Hạnh Phúc",title:"Mừng Ngày Chung Đôi",message:"Chúc hai bạn mãi nắm tay nhau, yêu thương và đồng hành qua mọi mùa của cuộc đời.",signature:"Chúc mừng hạnh phúc"}},trainTree:{id:"trainTree",name:"Cây Thông & Đoàn Tàu",emblem:"❄",accent:"#1f5a48",paper:"#f4f8fc",floor:"#eef4fa",coverBg:"#16324e",structure:"trainTree",props:[["snowman",2.7,4.2,1.9],["gift",1.8,5.8,1],["tree",4,2,2.8],["gift",3.4,5.8,1.2],["tree",2.7,1.4,2.1],["bearGift",-4.1,6.1,1.2],["tree",-4.2,1.4,2.4]],petals:["#ffffff","#dcefff","#ffe9a0"],defaults:{cover:"Giáng Sinh Ấm Áp",title:"Merry Christmas",message:"Chúc bạn một mùa Giáng Sinh rộn ràng như tiếng còi tàu, ấm áp như ánh đèn trên cây thông.",signature:"Thân thương"}},midAutumn:{id:"midAutumn",name:"Đêm Trung Thu",emblem:"☾",accent:"#2a3f86",paper:"#f6f2e4",floor:"#3f6aa8",coverBg:"#1c2858",structure:"midAutumn",props:[["mooncakes",1.9,5.2,.9],["lotusLamp",-3.8,5,.9],["lotusLamp",-2.2,5.9,.7],["lotusLamp",3.7,4.4,.8],["tetKids",-.4,5.5,1.5,0,"figure"],["lotusLamp",3.2,6.2,.6],["lanterns",4,2.4,1.7,2.2,"float"]],petals:["#ffd45e","#f0a030","#fff0c8"],defaults:{cover:"Trăng Rằm Tháng Tám",title:"Vui Tết Đoàn Viên",message:"Chúc cả nhà một mùa trăng tròn đầy, quây quần bên mâm bánh và rộn rã tiếng cười trẻ thơ.",signature:"Gia đình mình"}},hoian:{id:"hoian",name:"Phố Cổ Hội An",emblem:"❖",accent:"#8a2a20",paper:"#fbf0dc",floor:"#f6e2c0",coverBg:"#6a2418",structure:"hoian",props:[["hoSky",-.3,.75,3.95,.02,void 0,.055],["hoHouses",0,1.7,3,.04,void 0,.05],["hoBridge",0,2.9,2.5,.06,void 0,.04],["hoRiver",0,4.2,1.35,.06],["hoFront",0,5.5,2,.06,void 0,-.05],["lanterns",-3.6,3.4,1.6,2.6,"float"],["lanterns",3.5,3.6,1.5,2.5,"float"]],petals:["#e8404a","#f2a42c","#e83a8a"],defaults:{cover:"Hội An Mùa Đèn",title:"Gửi Một Người Xa",message:"Gửi bạn một góc phố cổ lung linh đèn lồng, nơi thời gian trôi chậm và kỷ niệm ở lại.",signature:"Hẹn ngày gặp lại"}},dalat:{id:"dalat",name:"Đà Lạt Mộng Mơ",emblem:"❀",accent:"#1f5a3c",paper:"#f4f1e4",floor:"#eaf0e4",coverBg:"#1f4d3a",structure:"dalat",props:[["dlSky",-.3,.75,3.95,.02,void 0,.055],["dlHills",0,1.65,2.75,.04,void 0,.05],["dlChurch",-.1,2.55,3.3,.06,void 0,.045],["dlTown",0,3.45,2.05,.06,void 0,.03],["dlLake",0,4.35,1.15,.06],["dlFlowers",0,5.6,1.95,.06,void 0,-.05]],petals:["#f7a8c0","#b07ae0","#ffd23c"],defaults:{cover:"Đà Lạt Và Chúng Mình",title:"Gửi Người Thương",message:"Gửi bạn một Đà Lạt thu nhỏ, có thông reo, hoa nở và những ngày mình đã đi cùng nhau.",signature:"Hẹn ngày trở lại"}},cakePink:{id:"cakePink",name:"Bánh Thỏ Hồng",emblem:"♥",accent:"#a8325a",paper:"#fff0f2",floor:"#fbd4dd",coverBg:"#8a2a4a",structure:"cakePink",props:[["bunnyCake",-3.9,4.6,1.9],["bunnyGift",1.6,3.9,2.1],["tagTo",3.5,4.9,1.2],["giftRose",2.4,5.6,1],["giftRose",-3.8,6.1,.8],["balloons",3.7,1.8,3.6,0,"sway"],["bunnyGift",.3,6.2,1.1]],petals:["#f48fa8","#ffd9e2","#ffd45e"],defaults:{cover:"Sinh Nhật Ngọt Ngào",title:"Chúc Mừng Bạn",message:"Chúc bạn tuổi mới ngọt như bánh kem, vui như bầy thỏ nhỏ và luôn được yêu thương thật nhiều!",signature:"Thương mến"}},cakeBlue:{id:"cakeBlue",name:"Bánh Gấu Xanh",emblem:"✦",accent:"#2a5a96",paper:"#f2f8ff",floor:"#cfe6fa",coverBg:"#24466e",structure:"cakeBlue",props:[["bearGift",-3.9,4.6,1.9],["bearBalloon",1.7,3.9,2.2],["giftSky",3.4,5,1.2],["giftSky",-3.8,6.1,.8],["bearGift",.3,6.2,1.1],["balloons",3.7,1.8,3.6,0,"sway"],["giftSky",2.3,5.8,.8]],petals:["#7db8ea","#d6eafc","#ffd45e"],defaults:{cover:"Mừng Tuổi Mới",title:"Chúc Mừng Bạn",message:"Chúc bạn một tuổi mới trong xanh, nhiều niềm vui bất ngờ và những cái ôm ấm áp như gấu bông!",signature:"Bạn thân"}},sakura:{id:"sakura",name:"Nhà Trên Cây Anh Đào",emblem:"✿",accent:"#a03a5c",paper:"#f8e8e2",floor:"#f8ece4",coverBg:"#2b2224",structure:"sakura",pad:!0,props:[["deer",1.5,4.3,1.5],["lanternStone",-4,5,1.5],["lanternStone",3.9,3.2,1.3],["sakuraSprig",3.3,5.6,.9],["deer",2.7,5.2,1],["sakuraSprig",-3.4,6.2,.7]],petals:["#f7b7c8","#f29cb4","#ffe6ea"],defaults:{cover:"Dưới Tán Anh Đào",title:"Gửi Một Người",message:"Mong bạn luôn có một góc nhỏ bình yên, nơi gió nhẹ, hoa rơi và lòng mình thật dịu dàng.",signature:"Người nhớ bạn"}},teacher:{id:"teacher",name:"Lớp Học 20/11",emblem:"✿",accent:"#1f4a39",paper:"#fbf5e8",floor:"#f6eedc",coverBg:"#17483a",arch:!0,desks:!0,props:[["books",-1.6,2.1,1.7,1.13],["vase",-4,4.8,2.5],["figure",2,3.2,4.5,0,"figure"],["vase",-.3,2.2,1.35,1.13],["vase",4.1,5.4,1.6]],petals:["#e8607c","#f2a6c0","#f4cf6a"],defaults:{cover:"Tri Ân Người Lái Đò",title:"Kính Tặng Cô",message:"Cảm ơn cô đã luôn tận tụy dìu dắt và thắp sáng ước mơ cho chúng em. Chúc cô mãi trẻ trung, bình an và hạnh phúc!",signature:"Tập thể lớp thân yêu"}},lotus:{id:"lotus",name:"Sen Ngọc & Trăng",emblem:"❀",accent:"#17606a",paper:"#f4f6ee",floor:"#d5e8e0",coverBg:"#153f4c",arch:!0,props:[["lotus",-3.2,1.6,2.8],["lotus",2.4,2.2,2.2],["lotus",-1.2,4.2,1.7],["lotus",3.8,5,1.6],["vase",-3.9,5.4,2],["boat",-.4,1.5,1.9,0,"bob"],["lotus",1,3.6,1.3],["lotus",-3.5,3.5,1.5],["lanterns",3.9,2.6,1.8,2.5,"float"],["lotus",.8,5.9,.9],["flowerbed",3,6.3,.5]],petals:["#f8c4d5","#e98bab","#fcdbe5"],defaults:{cover:"An Yên Như Sen",title:"Gửi Người Thương",message:"Chúc bạn tâm an như mặt hồ, ngày vui như trăng rằm và lòng thơm ngát như đoá sen đầu mùa.",signature:"Với tất cả yêu thương"}},rose:{id:"rose",name:"Vườn Hồng & Quà",emblem:"♥",accent:"#a4223c",paper:"#fff4f0",floor:"#fbe4e2",coverBg:"#7c1730",arch:!0,props:[["roses",-3.4,1.8,3],["roses",3.4,3.6,2.2],["gift",-2,4.4,1.7],["gift",-.8,5.2,1.1],["balloons",.6,1.4,3.3,0,"sway"],["roses",-4,5.6,1.7]],petals:["#d93a56","#ee6a7e","#f7a8b4"],defaults:{cover:"Gửi Trọn Yêu Thương",title:"Gửi Người Thương",message:"Cảm ơn vì đã đến và làm cho mỗi ngày bình thường trở nên đáng nhớ. Mong nụ cười ấy luôn thật tươi!",signature:"Thương thật nhiều"}},schoolyard:{id:"schoolyard",name:"Sân Trường Phượng",emblem:"✿",accent:"#b3261e",paper:"#fbf5e8",floor:"#e8c4a8",coverBg:"#a8241c",tiers:[[0,1.15,8.6,.35,1.7,"#d8b890"]],props:[["school",0,1.1,3.2,.35],["phoenix",-4,2.3,4.4,0,"sway"],["phoenix",4.1,1.8,3.8,0,"sway"],["flagpole",2.1,2.7,3.9],["flowerbed",-2.3,3.2,.8],["flowerbed",2.5,3.6,.75],["bench",-3.4,4.7,1.1],["bike",3.4,4.9,1.7],["pupils",-.4,4.8,2.2,0,"figure"],["flowerbed",0,6.3,.55]],petals:["#e63a26","#f4592c","#ffd23c"],defaults:{cover:"Mùa Phượng Nhớ",title:"Gửi Thời Áo Trắng",message:"Cảm ơn mái trường, thầy cô và bè bạn đã cho chúng ta một quãng đời trong trẻo. Hẹn ngày gặp lại!",signature:"Lớp mình mãi nhớ"}},tet:{id:"tet",name:"Tết Sum Vầy",emblem:"福",accent:"#b3201c",paper:"#fdf3dc",floor:"#a6201f",coverBg:"#a3161a",tiers:[[0,1.2,6.4,.55,1.9,"#c8844c"],[0,2.35,4.4,.27,.45,"#b8703c"]],props:[["house",0,1.2,3.5,.55],["coupletLeft",-2.75,1.9,2.2,.55],["coupletRight",2.75,1.9,2.2,.55],["peach",-3.9,3,4.2,0,"sway"],["apricot",3.9,3.2,3.8,0,"sway"],["lanterns",-2.1,3.3,1.9,2.3,"float"],["lanterns",2.2,3.1,1.7,2.6,"float"],["firecrackers",-4.4,5,2.6],["banhchung",-2.4,4.9,1.2],["melon",2.4,5.1,1.1],["tetKids",.1,4.7,2.3,0,"figure"]],petals:["#f48fb1","#ffd21f","#d81f1f"],defaults:{cover:"Chúc Mừng Năm Mới",title:"Xuân Như Ý",message:"Kính chúc cả nhà năm mới an khang thịnh vượng, vạn sự như ý, sức khỏe dồi dào và tiếng cười đầy ắp.",signature:"Con cháu kính chúc"}},beach:{id:"beach",name:"Biển Hoàng Hôn",emblem:"☼",accent:"#2a5a8a",paper:"#fdf6ea",floor:"#ecd09a",coverBg:"#2f4a78",props:[["wave",0,1,1.5,.35,"bob"],["wave",.3,2,1.35,.1,"bobBack"],["wave",-.2,3,1.1,0,"bob"],["lighthouse",-3.7,1.5,4],["boat",1.5,1.6,2.4,.8,"float"],["gulls",-.9,1.8,.9,4.1,"float"],["palm",4.1,3.2,4.6,0,"sway"],["palm",-4.1,4.4,4,0,"sway"],["umbrella",2.7,4.8,2.1],["couple",-.4,4.8,2.3,0,"figure"],["shells",-2.4,5.9,.6],["shells",2,6.4,.45]],petals:["#ffd98a","#f59a62","#ffffff"],defaults:{cover:"Nắng Vàng Biển Xanh",title:"Gửi Bạn Thân",message:"Mong những ngày của bạn luôn rực rỡ như hoàng hôn trên biển và nhẹ nhàng như con sóng vỗ bờ.",signature:"Từ một người bạn"}},birthday:{id:"birthday",name:"Sinh Nhật",emblem:"✦",accent:"#6a3ca8",paper:"#fdf7ee",floor:"#f2e6f6",coverBg:"#3a2470",arch:!0,tiers:[[-.7,2.9,3.4,.5,1.5,"#c9a0dc"],[-.7,3,2.6,.75,1,"#e6c8f0"]],props:[["balloons",-3.6,1.6,4.4],["balloons",2.4,1.2,2.6,0,"sway"],["cake",-.7,3.1,2.4,.75],["gift",-3.3,4.4,1.6],["gift",2.9,4.8,1.2],["gift",1.6,5.5,.9],["pupils",1.9,3.6,2.1,0,"figure"],["flowerbed",-2.6,6.2,.6],["flowerbed",2.6,6.4,.55],["balloons",4.2,3,2.9,0,"sway"],["gift",-4,5.4,1]],petals:["#ffd166","#ef6f8f","#6fd0c0","#9ec5ff"],defaults:{cover:"Chúc Mừng Sinh Nhật",title:"Mừng Tuổi Mới",message:"Chúc bạn tuổi mới thật nhiều niềm vui, sức khỏe dồi dào và mọi điều ước đều thành hiện thực!",signature:"Bạn của bạn"}},christmas:{id:"christmas",name:"Giáng Sinh",emblem:"❄",accent:"#1f6b42",paper:"#f6f8fb",floor:"#edf5fc",coverBg:"#123a2c",props:[["tree",-2.7,1.8,4.6],["tree",-4.2,3.8,2.6],["snowman",.3,3.4,2.5],["tree",3.9,4.4,2.2],["gift",-1.5,4.8,1.2],["gift",2,5.4,.9],["tree",2.5,1.2,3.6],["tree",-.6,.9,2.8],["tree",1,1,2.1],["tree",4.3,2.1,2.9],["lanterns",2,3,1.5,2.4,"float"],["lanterns",-1,2.4,1.4,2.8,"float"],["tetKids",1.9,4.2,1.9,0,"figure"],["bench",-3,5.6,.9],["gift",-.6,5.7,.7],["gift",3.2,5.9,.6]],petals:["#ffffff","#dcefff","#ffe9a8"],defaults:{cover:"Giáng Sinh An Lành",title:"Merry Christmas",message:"Chúc bạn và gia đình một mùa Giáng Sinh ấm áp, an lành và năm mới tràn đầy may mắn.",signature:"Thân mến"}}},Zi={sun:{name:"Nắng sáng",bg:"#efe4d2",table:"#f2e8da",mix:.12,sky:"#ffffff",ground:"#e6dccf",hemi:1.5,sunColor:"#fff4e0",sun:1.95,pos:[7,13,11],candle:0,env:.28,exposure:.95},sunset:{name:"Hoàng hôn",bg:"#e9c09a",table:"#f0d2b0",mix:.26,sky:"#fff6ec",ground:"#d9b8a0",hemi:1.45,sunColor:"#ffc98f",sun:2.6,pos:[11,9,10],candle:0,env:.28,exposure:1},candle:{name:"Ánh nến",bg:"#1d1210",table:"#5a3c30",mix:.9,sky:"#7a6a80",ground:"#2a1810",hemi:.5,sunColor:"#8a98cc",sun:.4,pos:[-6,11,7],candle:44,env:.06,exposure:1.1}};function _u(n){let[t,e,i]=[1,3,5].map(l=>parseInt(n.accent.slice(l,l+2),16)/255),s=Math.max(t,e,i),r=Math.min(t,e,i),o=s-r,a=o?s===t?((e-i)/o+6)%6:s===e?(i-t)/o+2:(t-e)/o+4:0,c=(l,h)=>{let u=f=>{let p=(f+a*2)%12,g=l*Math.min(h,1-h);return Math.round(255*(h-g*Math.max(-1,Math.min(p-3,9-p,1)))).toString(16).padStart(2,"0")};return`#${u(0)}${u(8)}${u(4)}`};return{page:c(.42,.945),table:c(.34,.83),back:c(.4,.91),soft:c(.4,.9),line:c(.25,.78),deep:n.coverBg}}function Jd(n,t=document.documentElement){for(let[e,i]of Object.entries(_u(n)))t.style.setProperty(`--c-${e}`,i)}var ti=10,rn=7,Gx={wide:{pos:[0,10.5,21],target:[0,2.9,1.8]},full:{pos:[0,9.2,18.6],target:[0,2.6,1.8]},close:{pos:[4.5,4.8,11.5],target:[.4,2,2.4]},read:{pos:[3,6.3,6.2],target:[3,4.5,-1.1]},note:{pos:[2,8.2,11.5],target:[2,3.9,-.6]},top:{pos:[0,20,8],target:[0,0,2.4]},thumb:{pos:[2.6,8.6,15.6],target:[-.1,2.5,2.2]}},Wx={wide:{pos:[0,17,15.5],target:[0,2,2.2]},full:{pos:[0,15,13.6],target:[0,2,2.2]}},Xx={wide:{pos:[0,11.4,19.2],target:[0,2.3,2]},full:{pos:[0,10,17],target:[0,2.3,2]}},xu=n=>n*n*n*(n*(n*6-15)+10),yu=n=>1+2.1*(n-1)**3+1.1*(n-1)**2,Hn=gs.clamp;function $x(n){return new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(new Error("Không tải được ảnh")),i.src=n})}var Sc=n=>$x(n).catch(()=>null);function Kd(){let n=document.createElement("canvas").getContext("webgl2");return n?.getExtension("WEBGL_lose_context")?.loseContext(),!!n}function jd(n,{onAngle:t=()=>{},onSelect:e=()=>{},onMove:i=()=>{},onPoke:s=()=>{},onFrame:r=null,editable:o=!1,embed:a=!1,film:c=!1}={}){let l=()=>!c&&Yn(),h=new Ua({antialias:!0});h.setPixelRatio(c?1:Math.min(devicePixelRatio,2)),h.shadowMap.enabled=!0,h.shadowMap.type=Qa,h.toneMapping=Fh,n.appendChild(h.domElement);let u=h.domElement,f=new Dr;function p(){let P=new Lr(h);f.environment=P.fromScene(new oc,.04).texture,P.dispose()}p();let g=null;u.addEventListener("webglcontextrestored",()=>setTimeout(()=>{p(),g&&Ft(g)},0));let _=new En(36,1,.5,120),m=new rc(_,u);m.enableDamping=!0,m.enablePan=!1,a&&(m.enableZoom=!1,u.style.touchAction="pan-y"),m.minDistance=5,m.maxDistance=60,m.maxPolarAngle=Math.PI*.47;let d=new Ya,v=new Ka;v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.bias=-6e-4,v.shadow.normalBias=.04,v.shadow.radius=5,Object.assign(v.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:40}),v.target.position.set(0,1,3);let y=new Br("#ffa850",0,26,1.5);y.position.set(0,4.5,6.5),y.userData.base=0;let x=zd();x.visible=!1,f.add(d,v,v.target,y,x);let A=Bd(h.capabilities.getMaxAnisotropy()),E=new at(new Tn(130,130),new se({map:A(bd(),!0),roughness:.95}));E.material.map.wrapS=E.material.map.wrapT=fo,E.material.map.repeat.set(26,26),E.rotation.x=-Math.PI/2,E.position.set(0,-.1,3),E.receiveShadow=!0,f.add(E);let w=new at(new qa(.9,1,56),new tn({color:"#ffc93c",transparent:!0,opacity:.9,depthTest:!1}));w.rotation.x=-Math.PI/2,w.visible=!1,w.renderOrder=5,f.add(w);let C=new ne,b=new ne,M=null,I=null,B=null,U=[],O=[],$=[],G=null,Q=[],X=0,ot=null,ft=null,St=104,$t=0,Ut=kn.teacher,Y=null,ht=null,dt=new Map,ut=new Map;f.add(C);function zt(P){P.traverse(N=>{N.geometry?.dispose();for(let F of[N.material].flat())if(F){for(let it of[F.map,F.metalnessMap])it&&!it.userData.keep&&it.dispose();F.dispose()}N.isInstancedMesh&&N.dispose()}),P.removeFromParent()}function Kt(P){return ut.has(P)?ut.get(P):(dt.has(P)||dt.set(P,Cd(P)),dt.get(P))}function Wt(P,N,F,it="fold",st=null){let Gt=N+F<=rn||N+F-rn<F-N;C.add(P),st&&C.add(st);let me={object:P,shadow:st,mode:it,dir:Gt?1:-1,delay:Hn(N/rn,0,1)};return U.push(me),me}function re(P,N,F,it){let{x:st,z:Gt,h:me,lift:Ee=0,role:Nn,bend:Ss=0}=F,Gn=lu(N,A(N,it),me,Ss),fn=new ne;fn.add(Gn),fn.position.set(st,Ee+.03,Gt);let ni=Ee>.6||Nn==="float"?null:_c(Gn.userData.width);ni?.position.set(st,Ee+.025,Gt+.05);let ji=Wt(fn,Gt,me,"fold",ni),Ge={key:P,pivot:fn,card:Gn,popup:ji,lift:Ee,baseHeight:me};Gn.userData.front.userData.item=Ge,O.push(Ge),Nn&&Nn!=="figure"&&$.push({card:Gn,type:Nn,phase:$.length*1.7})}function j(P){let N=Math.round(Math.max(P.width,P.height)*.05),[F,it]=hn(P.width+N*2,P.height+N*3);return it.fillStyle="#fffaf0",it.fillRect(0,0,F.width,F.height),it.drawImage(P,N,N),it.strokeStyle="#d4b26a",it.lineWidth=N/4,it.strokeRect(N/2,N/2,F.width-N,F.height-N),F}function ct(P){M.map?.dispose(),M.map=A(Ed(P,Ut,B||ut.get(`backdrop-${Ut.id}`)));let N=wd(P,Ut);I.map?.dispose(),I.metalnessMap?.dispose(),I.map=A(N),I.metalnessMap=I.roughnessMap=new _n(Vd(N)),M.needsUpdate=I.needsUpdate=!0}async function D(P){let N=await Promise.all(Object.entries(P).map(async([F,it])=>[F,await Sc(it)]));ut=new Map(N.filter(([,F])=>F))}async function Ft(P){g=P;let N=++$t,[F,it]=await Promise.all([Promise.all(P.layers.map(Ge=>Sc(Ge.src))),P.backdrop?Sc(P.backdrop):null]);if(N!==$t)return;B=it,Ut=kn[P.theme]||kn.teacher,St=P.angle,rt();let st=Y?.key;if(zt(C),ht!==Ut.id){for(let Ge of dt.values())A(Ge,!0).dispose();dt=new Map,ht=Ut.id}C=new ne,f.add(C),U=[],O=[],$=[],G=null;let Gt=wt("#efe3cc",1),me=new se({map:A(Td(Ut)),roughness:.92}),Ee=new at(new Ae(ti,.1,rn),[Gt,Gt,me,Gt,Gt,Gt]);Ee.position.set(0,-.04,rn/2),Ee.receiveShadow=Ee.castShadow=!0,C.add(Ee),M=new se({roughness:.92}),I=new se({roughness:1,metalness:1,envMapIntensity:1.6}),ct(P);let Nn=Ut.pad?.6:.08,Ss=Gt;if(Ut.pad){let[Ge,dn]=hn(512,256);ru(dn,512,256);let Un=new se({map:A(Ge),roughness:1}),Cn=wt("#2b2224",.7);Ss=[Un,Un,Cn,Un,Cn,Cn]}let Gn=new at(new Ae(ti,Nn,rn),Ss);Gn.position.set(0,.04+Nn/2,rn/2),Gn.castShadow=Gn.receiveShadow=!0;let fn=new at(new Tn(ti,rn),M);fn.rotation.x=Math.PI/2,fn.position.set(0,.037,rn/2),fn.receiveShadow=!0;let ni=new at(new Tn(ti,rn),I);if(ni.rotation.x=-Math.PI/2,ni.position.set(0,.043+Nn,rn/2),ni.receiveShadow=!0,b=new ne,b.add(Gn,fn,ni),C.add(b),Q=[fn,ni,Gn],Ut.arch){let Ge=Hd(Ut.petals);Ge.position.set(-.4,.02,1.2),Wt(Ge,1.2,3.9)}if(Ut.desks)for(let[Ge,dn,Un,Cn]of[[-1.1,2.1,3,1.1],[-1.9,4.2,1.8,.75],[.6,4.6,1.8,.75]]){let pi=kd(Un,Cn,A);pi.position.set(Ge,0,dn);let Kn=_c(Un*1.15);Kn.scale.y=1.6,Kn.position.set(Ge,.02,dn),Wt(pi,dn,Cn,"grow",Kn)}for(let[Ge,dn,Un,Cn,pi,Kn]of Ut.tiers||[]){let Qi=new at(new Ae(Un,Cn,pi),wt(Kn));Qi.position.y=Cn/2,Qi.castShadow=Qi.receiveShadow=!0;let ts=new ne;ts.add(Qi),ts.position.set(Ge,0,dn),Wt(ts,dn,Cn,"grow")}if(Ut.structure){let{make:Ge,x:dn,z:Un,height:Cn}=yc[Ut.structure],pi=Ge({piece:(Qi,ts,tr)=>{let zo=Kt(Qi);return lu(zo,A(zo,!0),ts,0,tr)}});G=pi.userData.animate||null,pi.position.set(dn,.02,Un),Wt(pi,Un,Cn,"grow",Cn>1?_c(4.6):null);let{shadow:Kn}=U.at(-1);Kn&&(Kn.position.set(dn,.024,Un),Kn.scale.y=3.6)}let ji=P.tweaks||{};Ut.props.forEach(([Ge,dn,Un,Cn,pi=0,Kn,Qi],ts)=>{let tr=ji[ts]||{};tr.off||Kn==="figure"&&(P.hideFigure||P.layers.some(zo=>zo.kind==="person"))||re(`prop:${ts}`,Kt(Ge),{x:tr.x??dn,z:tr.z??Un,h:tr.h??Cn,lift:pi,role:Kn,bend:Qi},!0)}),P.layers.forEach((Ge,dn)=>{F[dn]&&re(`layer:${dn}`,Ge.kind==="frame"?j(F[dn]):F[dn],Ge,!1)}),Y=null,lt(st||null),_t(X)}function lt(P){let N=O.find(F=>F.key===P)||null;N?.key===Y?.key&&N===Y||(Y?.card.userData.front.material.emissive.set("#000"),Y=N,Y?.card.userData.front.material.emissive.set("#3a2600"),e(Y?.key||null))}function Dt(P,{x:N,z:F,h:it}){let st=O.find(me=>me.key===P);if(!st)return;st.pivot.position.x=N,st.pivot.position.z=F,st.card.scale.setScalar(it/st.baseHeight),st.popup.delay=Hn(F/rn,0,1),st.popup.dir=F+it<=rn||F+it-rn<it-F?1:-1;let Gt=st.popup.shadow;Gt&&(Gt.position.x=N,Gt.position.z=F+.05,Gt.scale.x=st.card.userData.width*(it/st.baseHeight)*.95),_t(X)}function _t(P){X=P,b.rotation.x=-gs.degToRad(P);for(let{object:N,shadow:F,mode:it,dir:st,delay:Gt}of U){let me=Hn((P-20-Gt*30)/48,0,1);N.visible=me>.01;let Ee=yu(me);it==="grow"?N.scale.y=Math.max(.01,Ee):N.rotation.x=st*(1-Ee)*(Math.PI/2),F&&(F.visible=me>.3,F.material.opacity=me)}t(Math.round(P))}function qt(P,N=0){if(!N){ot=null,_t(P);return}ot={from:X,to:P,start:performance.now(),duration:N}}let Ct="sunset";f.background=new Yt,f.fog=new Oa("#efe4d2",30,58);let R=P=>{let N=_u(Ut);return{back:new Yt(N.back).lerp(new Yt(P.bg),P.mix),table:new Yt(N.table).lerp(new Yt(P.table),P.mix),sky:new Yt(P.sky),ground:new Yt(P.ground),hemi:P.hemi,sunColor:new Yt(P.sunColor),sun:P.sun,pos:new L(...P.pos),env:P.env,exposure:P.exposure,candle:P.candle}};function S(P){f.background.copy(P.back),f.fog.color.copy(P.back),E.material.color.copy(P.table),d.color.copy(P.sky),d.groundColor.copy(P.ground),d.intensity=P.hemi,v.color.copy(P.sunColor),v.intensity=P.sun,v.position.copy(P.pos),f.environmentIntensity=P.env,h.toneMappingExposure=P.exposure,y.userData.base=P.candle,x.visible=P.candle>.5,W=P}let W=null,K=null;function rt(){K=null,S(R(Zi[Ct]||Zi.sunset))}function tt(P,N=0){if(Ct=P,xt=1,!N||!W)return rt();K={from:W,to:R(Zi[P]||Zi.sunset),start:performance.now(),duration:N}}function kt(P,N,F){let it={};for(let st of Object.keys(P))it[st]=typeof P[st]=="number"?P[st]+(N[st]-P[st])*F:P[st].clone().lerp(N[st],F);return it}let xt=1,Rt=Object.assign(document.createElement("canvas"),{width:64,height:64});{let P=Rt.getContext("2d"),N=P.createRadialGradient(32,32,0,32,32,32);N.addColorStop(0,"rgba(255,255,255,.55)"),N.addColorStop(1,"rgba(255,255,255,0)"),P.fillStyle=N,P.fillRect(0,0,64,64)}let oe=[];function pt(P){if(P===0&&xt>0&&!l())for(let N of x.userData.flames)for(let F=0;F<5;F++){let it=new Gi(new Mi({map:new _n(Rt),color:"#d8d2cc",transparent:!0,opacity:0,depthWrite:!1}));N.getWorldPosition(it.position),it.userData={age:-F*.16,sway:Math.random()*6,x:it.position.x},it.scale.setScalar(.2),f.add(it),oe.push(it)}xt=P}function Ot(P){oe=oe.filter(N=>{let F=N.userData;return F.age+=P,F.age<0||(N.position.y+=P*.75,N.position.x=F.x+Math.sin(F.age*2.4+F.sway)*.16*F.age,N.scale.setScalar(.2+F.age*.32),N.material.opacity=Math.max(0,.5*Math.min(1,F.age*4)*(1-F.age/2.4)),F.age<2.4)?!0:(N.material.map.dispose(),N.material.dispose(),N.removeFromParent(),!1)})}function jt(P){let N=g?.layers?.length?Xx:Wx,F=_.aspect<.85&&N[P]||Gx[P],it=new L(...F.target),st=Math.max(1,(_.aspect<.85?1.12:1.3)/_.aspect*Math.tan(Math.PI/10)/Math.tan(gs.degToRad(_.fov/2)));return{pos:new L(...F.pos).sub(it).multiplyScalar(st).add(it),target:it}}let Jt="wide";function Pt(P,N=1500){Jt=P;let F=jt(P);if(!N){ft=null,_.position.copy(F.pos),m.target.copy(F.target);return}fe(F,N)}function fe(P,N){let F=new Wi().setFromVector3(_.position.clone().sub(m.target)),it=new Wi().setFromVector3(P.pos.clone().sub(P.target)),st=Math.atan2(Math.sin(it.theta-F.theta),Math.cos(it.theta-F.theta));ft={from:F,end:it,turn:st,fromTarget:m.target.clone(),to:P,start:performance.now(),duration:l()?Math.min(N,500):N}}let Xt=null,Se=0;function k(P,N=2400){Xt&&(Se=Hn(P,0,Xt.count-1),Jt=null,fe(Xt.spot(Se,_),Math.max(1,N)))}async function Et(P){let N=(await Promise.all(P.map(async F=>({img:await Sc(F.src),caption:F.caption})))).filter(F=>F.img);return N.length?(Xt?.dispose(),Xt=$d(N),f.add(Xt.group),m.enabled=!1,k(0,4200),N.map(F=>F.caption||"")):[]}function J(){let P=Xt;if(!P)return;Xt=null,m.enabled=!0,Pt("full",3600);let N=setInterval(()=>{ft||(clearInterval(N),P.dispose())},200)}m.addEventListener("start",()=>{ft=null,Jt=null});let et=600,At=new se({side:Oe,roughness:.55}),vt=new gn(new Ur(.13,8).scale(1,.65,1),At,et);vt.frustumCulled=!1,vt.count=0,f.add(vt);let Zt=[],Re=new Be,un=new Yt;function _e(){for(let P=0;P<220;P++){let N=P%2===0;Zt.push({x:(Math.random()-.5)*12,y:6+Math.random()*7,z:Math.random()*8-1,size:N?.34:.8+Math.random()*.5,color:N?"#ffd66b":Ut.petals[P%Ut.petals.length],speed:.9+Math.random()*1.4,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0})}Zt=Zt.slice(-et)}function zn({x:P,y:N,z:F},it){for(let st=0;st<16;st++)Zt.push({x:P+(Math.random()-.5)*1.1,y:N+it*.75+Math.random()*.8,z:F+(Math.random()-.5)*.9,size:.3+Math.random()*.3,color:st%2?"#ffd66b":Ut.petals[st%Ut.petals.length],speed:.7+Math.random()*.7,spin:Math.random()*5-2.5,phase:Math.random()*6,rx:0,ry:0});Zt=Zt.slice(-et)}function ei(P,N){!Zt.length&&!vt.count||(Zt=Zt.filter(F=>F.y>.05),Zt.forEach((F,it)=>{F.y-=F.speed*N,F.x+=Math.sin(P/600+F.phase)*N*.6,F.rx+=F.spin*N,F.ry+=F.spin*N*.7,Re.position.set(F.x,F.y,F.z),Re.rotation.set(F.rx,F.ry,0),Re.scale.setScalar(F.size),Re.updateMatrix(),vt.setMatrixAt(it,Re.matrix),vt.setColorAt(it,un.set(F.color))}),vt.count=Zt.length,vt.instanceMatrix.needsUpdate=!0,vt.instanceColor&&(vt.instanceColor.needsUpdate=!0))}let Ms=[],qr=130,Ri=Array.from({length:qr},()=>new L().randomDirection().multiplyScalar(.55+Math.random()*.45));function Zr(){let P=new Float32Array(qr*3),N=new xo(new He().setAttribute("position",new Ye(P,3)),new Nr({color:Ut.petals[Math.floor(Math.random()*Ut.petals.length)],size:.17,transparent:!0,blending:ds,depthWrite:!1,fog:!1,toneMapped:!1}));N.frustumCulled=!1;let F=new L((Math.random()-.5)*15,6.5+Math.random()*3.5,-3-Math.random()*4);f.add(N),Ms.push({points:N,pos:P,at:F,age:0,power:2.6+Math.random()*1.6})}let Ji=[];function Oo(P){let[N,F]=hn(256,320),it=F.createRadialGradient(128,230,10,128,170,170);it.addColorStop(0,"#fff3b8"),it.addColorStop(.45,"#ffb84d"),it.addColorStop(1,"#d9541e"),F.fillStyle=it,F.beginPath(),F.moveTo(56,40),F.quadraticCurveTo(128,2,200,40),F.quadraticCurveTo(246,170,196,292),F.quadraticCurveTo(128,312,60,292),F.quadraticCurveTo(10,170,56,40),F.fill(),F.strokeStyle="rgba(140, 50, 10, .35)",F.lineWidth=3;for(let Ee of[92,164])F.beginPath(),F.moveTo(Ee,22),F.quadraticCurveTo(Ee+(Ee-128)*.5,170,Ee,302),F.stroke();F.fillStyle="#6b1d08",F.textAlign="center",F.textBaseline="middle";let st=P.length>11&&P.includes(" ")?[P.slice(0,P.lastIndexOf(" ",Math.ceil(P.length*.6))),P.slice(P.lastIndexOf(" ",Math.ceil(P.length*.6))+1)].filter(Boolean):[P],Gt=46;do F.font=`italic 700 ${Gt}px "Playfair Display", Georgia, serif`,Gt-=2;while(Math.max(...st.map(Ee=>F.measureText(Ee).width))>178&&Gt>14);st.forEach((Ee,Nn)=>F.fillText(Ee,128,172+(Nn-(st.length-1)/2)*(Gt+8)));let me=new _n(N);return me.colorSpace=We,me}function Ks(P){let N=Math.min(24,P.length);for(let F=0;F<N;F++){let it=new Gi(new Mi({map:Oo(P[F]),transparent:!0,opacity:0,depthWrite:!1,fog:!1,toneMapped:!1})),st=(_.aspect<.85?2.5:1.8)*(.9+Math.random()*.2);it.scale.set(st*.8,st,1);let me=((N>1?(F*.618+.13)%1:.5)-.5)*Math.min(9,3+N);it.position.set(me,1,2.6-Math.random()*2),f.add(it),Ji.push({sprite:it,x:me,age:-F*Math.min(.7,7/N),speed:.62+Math.random()*.22,phase:Math.random()*6})}}function Fo(P){for(let N=Ji.length-1;N>=0;N--){let F=Ji[N];if(F.age+=P,F.age<0)continue;let{sprite:it}=F;it.position.y=1+F.age*F.speed,it.position.x=F.x+Math.sin(F.age*.7+F.phase)*.35,it.material.rotation=Math.sin(F.age*.9+F.phase)*.06,it.material.opacity=Math.min(1,F.age/1.2)*Math.min(1,Math.max(0,(17-F.age)/3)),F.age>17&&js(N)}}function js(P){let[{sprite:N}]=Ji.splice(P,1);f.remove(N),N.material.map.dispose(),N.material.dispose()}function Bo(P){Fo(P);for(let N=Ms.length-1;N>=0;N--){let F=Ms[N];F.age+=P;let it=F.power*(1-Math.exp(-2.4*F.age));Ri.forEach((st,Gt)=>{F.pos[Gt*3]=F.at.x+st.x*it,F.pos[Gt*3+1]=F.at.y+st.y*it-.55*F.age*F.age,F.pos[Gt*3+2]=F.at.z+st.z*it}),F.points.geometry.attributes.position.needsUpdate=!0,F.points.material.opacity=Math.max(0,1-F.age/2.4),F.age>2.4&&(F.points.geometry.dispose(),F.points.material.dispose(),f.remove(F.points),Ms.splice(N,1))}}let ko=new Float32Array(330).map((P,N)=>N%3===1?Math.random()*8:(Math.random()-.5)*18),Ic=new He().setAttribute("position",new Ye(ko,3)),Ho=new xo(Ic,new Nr({color:"#fff3cc",size:.06,transparent:!0,opacity:.7,depthWrite:!1}));f.add(Ho);let Qs=new Eo,T=new nt,H=new $n(new L(0,1,0),0),V=null;function q(P){let N=u.getBoundingClientRect();T.set((P.clientX-N.left)/N.width*2-1,-((P.clientY-N.top)/N.height)*2+1),Qs.setFromCamera(T,_)}function z(P){return H.constant=-P,Qs.ray.intersectPlane(H,new L)}function gt(){if(X<60)return null;let P=Qs.intersectObjects(O.map(N=>N.card.userData.front)).find(N=>hu(N.object.userData.item.card.userData.source,N.uv));return P?P.object.userData.item:null}n.addEventListener("pointerdown",P=>{if(P.button||Xt)return;q(P);let N=gt();if(N){let Gt=o&&N===Y,me=z(N.lift);V={type:"item",item:N,moving:Gt,moved:!1,sx:P.clientX,sy:P.clientY,offset:me?N.pivot.position.clone().sub(me):null},Gt&&(m.enabled=!1);return}let F=Qs.intersectObjects(Q)[0],it=X<5,st=F&&b.worldToLocal(F.point.clone()).z>rn*.78;if(F&&(it||st)){m.enabled=!1,V={type:"lid",y:P.clientY,from:X,moved:!1,closed:it},ot=null;return}V={type:"empty",moved:!1,sx:P.clientX,sy:P.clientY}},!0),window.addEventListener("pointermove",P=>{if(V){if(V.type==="lid"){let N=V.y-P.clientY;Math.abs(N)>4&&(V.moved=!0),V.moved&&_t(Hn(V.from+N*.45,0,125));return}if(Math.hypot(P.clientX-V.sx,P.clientY-V.sy)>5&&(V.moved=!0),V.type==="item"&&V.moving&&V.moved&&V.offset){q(P);let N=z(V.item.lift);if(!N)return;let F=Math.round(Hn(N.x+V.offset.x,-4.5,4.5)*20)/20,it=Math.round(Hn(N.z+V.offset.z,.5,6.5)*20)/20;i(V.item.key,{x:F,z:it},!1)}}});let Mt=new Set;function Vt(P){l()||(P.hop=performance.now(),zn(P.pivot.position,P.baseHeight*P.card.scale.y)),Mt.add(P.key);let N=Mt.size===O.length;s(Mt.size,O.length),N&&(Mt.clear(),_e())}let Ht=()=>{if(!V)return;let P=V;V=null,m.enabled=!Xt,P.type==="lid"&&!P.moved&&P.closed&&(qt(St,2400),_e()),P.type==="empty"&&!P.moved&&o&&lt(null),P.type==="item"&&(!P.moved&&!o?Vt(P.item):P.moved?P.moving&&i(P.item.key,{},!0):lt(P.item.key))};window.addEventListener("pointerup",Ht),window.addEventListener("pointercancel",Ht),n.addEventListener("pointermove",P=>{if(V||P.pointerType!=="mouse")return;q(P);let N=gt();u.style.cursor=N?o&&N===Y?"move":"pointer":""});function Qt(){if(!u.isConnected)return;let{clientWidth:P,clientHeight:N}=n;!P||!N||(h.setSize(P,N),_.aspect=P/N,_.fov=_.aspect<.85?52:36,_.updateProjectionMatrix(),x.userData.arrange(_.aspect<.85),Xt?k(Se,1):Jt&&Pt(Jt,0))}new ResizeObserver(Qt).observe(n),Qt();let te=Math.min(devicePixelRatio,2),Bt=0,pe=0;function Pe(P){c||(pe++,P>1/32&&Bt++,!(pe<90)&&(Bt>55&&te>1&&(te=Math.max(1,te-.35),h.setPixelRatio(te)),pe=Bt=0))}let Ie=new Wi,vn=new L,ye=new L,It={x:0,y:0,tx:0,ty:0},Ln=0;o||n.addEventListener("pointermove",P=>{P.pointerType==="mouse"&&(It.tx=(P.clientX/innerWidth-.5)*2,It.ty=(P.clientY/innerHeight-.5)*2)});let he=null;function Dn(P){if(P.beta===null||P.gamma===null||Yn())return;let N=screen.orientation?.angle||0,[F,it]=N===90?[P.beta,-P.gamma]:N===270?[-P.beta,P.gamma]:[P.gamma,P.beta];Math.abs(F)>80||(he??={x:F,y:it},he.x+=(F-he.x)*.006,he.y+=(it-he.y)*.006,It.tx=Hn((F-he.x)/16,-1.4,1.4),It.ty=Hn((it-he.y)/16,-1.4,1.4))}function Ki(){o||c||!window.DeviceOrientationEvent||DeviceOrientationEvent.requestPermission||window.addEventListener("deviceorientation",Dn)}function An(P,N){let F=1-Math.exp(-N*2.6);It.x+=(It.tx-It.x)*F,It.y+=(It.ty-It.y)*F;let it=_.position.distanceTo(m.target)/18;vn.set((Math.sin(P/3900)*.14+It.x*.55)*it,(Math.sin(P/5100)*.09-It.y*.3)*it,0).applyQuaternion(_.quaternion),_.position.add(vn),_.lookAt(m.target)}function bs(P){let N=(P-Ln)/1e3,F=N>2.4||X<60;for(let{object:it,mode:st,dir:Gt,delay:me}of U){let Ee=F?0:Math.sin(N*8.5-me*2)*Math.exp(-N*2.3)*Math.min(1,N*5),Nn=Hn((X-20-me*30)/48,0,1);st==="grow"?it.scale.y=Math.max(.01,yu(Nn)+Ee*.018):it.rotation.x=Gt*(1-yu(Nn))*(Math.PI/2)+Ee*.055}F&&(Ln=0)}let Le=!1,Vn=performance.now();return h.setAnimationLoop(P=>{let N=Math.min(.05,(P-Vn)/1e3);if(Vn=P,Le||document.hidden)return;if(ot){let st=Hn((P-ot.start)/ot.duration,0,1);_t(ot.from+(ot.to-ot.from)*xu(st)),st===1&&(ot.to>60&&ot.from<60&&!l()&&(Ln=P),ot=null)}if(ft){let st=xu(Hn((P-ft.start)/ft.duration,0,1));m.target.lerpVectors(ft.fromTarget,ft.to.target,st);let{from:Gt,end:me,turn:Ee}=ft;Ie.set(Gt.radius+(me.radius-Gt.radius)*st,Gt.phi+(me.phi-Gt.phi)*st,Gt.theta+Ee*st),_.position.setFromSpherical(Ie).add(m.target),st===1&&(ft=null)}let F=_.position.distanceTo(m.target);if(f.fog.near=Math.max(30,F+11),f.fog.far=f.fog.near+28,K){let st=Hn((P-K.start)/K.duration,0,1);S(kt(K.from,K.to,xu(st))),st===1&&(K=null)}Xt?.update(P,Se),Ln&&bs(P),Ot(N),ei(P,N),Bo(N),Pe(N),Ho.rotation.y=P/6e4,G?.(P/1e3);for(let st of $){let Gt=Math.sin(P/900+st.phase);st.type==="sway"&&(st.card.rotation.z=Gt*.016),st.type==="float"&&(st.card.position.y=Gt*.14),st.type==="bob"&&(st.card.position.x=Gt*.28),st.type==="bobBack"&&(st.card.position.x=-Gt*.28)}for(let st of O){if(!st.hop)continue;let Gt=Hn((P-st.hop)/760,0,1);st.pivot.position.y=st.lift+.03+Math.sin(Gt*Math.PI)*.42*(1-Gt*.35);let me=$.some(Ee=>Ee.card===st.card&&Ee.type==="sway");st.card.rotation.z=(me?st.card.rotation.z:0)+Math.sin(Gt*Math.PI*3)*.13*(1-Gt),Gt===1&&(st.hop=0)}if(x.visible?(y.intensity=y.userData.base*xt*(1+Math.sin(P/90)*.05+Math.sin(P/37)*.04),x.userData.wax.emissiveIntensity=.04+.18*xt,x.userData.flames.forEach((st,Gt)=>{let me=(1-xt)*.22;st.visible=xt>.02,st.scale.y=(.84+Math.sin(P/80+Gt*2)*.07+Math.sin(P/29+Gt)*me)*(.25+.75*xt)})):y.intensity=0,w.visible=!!Y&&X>60,w.visible){let st=Y.pivot.position;w.position.set(st.x,st.y+.02,st.z),w.scale.setScalar(Math.max(.5,Y.card.userData.width*Y.card.scale.x/2))}m.update();let it=!o&&!l()&&!ft&&!V;it&&(ye.copy(_.position),An(P,N)),h.render(f,_),r?.(u,P),it&&(_.position.copy(ye),_.lookAt(m.target))}),{build:Ft,setCustomArt:D,refreshText:ct,followTilt:Ki,updateItem:Dt,select:lt,setAngle:qt,setLight:tt,enterMemories:Et,showMemory:k,leaveMemories:J,setFlame:pt,setView:Pt,burst:_e,hopping:()=>O.filter(P=>P.hop).length,itemSpots(){return _.updateMatrixWorld(),O.map(P=>{let N=P.card.localToWorld(new L(0,P.baseHeight*.45,0)).project(_);return{x:(N.x+1)/2*n.clientWidth,y:(1-N.y)/2*n.clientHeight}})},lanterns:Ks,get lanternCount(){return Ji.length},fireworks(P=12){for(let N=0;N<P;N++)setTimeout(Zr,N*420)},noteVisibility(){f.updateMatrixWorld(!0);let P=new Eo,N=[];C.traverse(st=>{st.isMesh&&!Q.includes(st)&&st.visible&&N.push(st)});let F=0,it=0;for(let st=0;st<=12;st++)for(let Gt=0;Gt<=12;Gt++){let me=905+430*st/12,Ee=100+480*Gt/12,Ss=b.localToWorld(new L(me/1400*ti-ti/2,.02,rn-Ee/1e3*rn)).clone().sub(_.position);P.set(_.position,Ss.clone().normalize()),P.far=Ss.length()-.05;let Gn=P.intersectObjects(N,!1).find(fn=>{for(let ji=fn.object;ji;ji=ji.parent)if(!ji.visible)return!1;if(fn.object.material?.map===void 0||!fn.object.material.alphaTest||!fn.uv)return!fn.object.material.transparent;let ni=fn.object.parent?.userData.source;return ni?hu(ni,fn.uv):!0});it++,Gn||F++}return F/it},cardOnScreen(){_.updateMatrixWorld(),f.updateMatrixWorld(!0);let P=[[-ti/2,0,rn],[ti/2,0,rn],[-ti/2,0,0],[ti/2,0,0]].map(it=>new L(...it));for(let it of[-ti/2,ti/2])P.push(b.localToWorld(new L(it,0,rn)));let N=P.map(it=>it.project(_)),F=it=>(Math.max(...N.map(st=>st[it]))-Math.min(...N.map(st=>st[it])))/2;return{width:+F("x").toFixed(2),height:+F("y").toFixed(2)}},stats:()=>({calls:h.info.render.calls,triangles:h.info.render.triangles,textures:h.info.memory.textures,geometries:h.info.memory.geometries,ratio:te,clear:_.position.distanceTo(m.target)+8<f.fog.near}),getAngle:()=>X,setPaused:P=>{Le=P},setOpenAngle:P=>{St=P},cinematic(){qt(0),Pt("top",0),Pt("full",5600),setTimeout(()=>qt(St,4e3),900),setTimeout(_e,3700)},snapshot(){m.update();let P=w.visible;w.visible=!1,Y?.card.userData.front.material.emissive.set("#000"),h.render(f,_);let N=u.toDataURL("image/png");return w.visible=P,Y?.card.userData.front.material.emissive.set("#3a2600"),N},destroy(){Xt?.dispose(),h.setAnimationLoop(null),zt(f);for(let P of dt.values())A(P,!0).dispose();f.environment?.dispose(),window.removeEventListener("deviceorientation",Dn),h.dispose(),h.forceContextLoss(),u.remove()},stream:P=>u.captureStream(P)}}async function vu(n,t=2e4){let e=Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0)),i=new Blob([e]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader(),s=[],r=0;for(;;){let{done:c,value:l}=await i.read();if(c)break;if(r+=l.length,r>t)throw i.cancel().catch(()=>{}),new Error("Dữ liệu quá lớn");s.push(l)}let o=new Uint8Array(r),a=0;for(let c of s)o.set(c,a),a+=c.length;return JSON.parse(new TextDecoder().decode(o))}var Zx=20,Yx=400,Qd={name:40,text:160},t0=(n,t)=>typeof n=="string"?n.replace(/[\u0000-\u001f\u007f\u200e\u200f\u202a-\u202e\u2066-\u2069]+/g," ").trim().slice(0,t):"";function Jx(n){let t={name:t0(n?.name,Qd.name),text:t0(n?.text,Qd.text),ink:Si(n?.ink)&&n.ink.length<=Yx?n.ink:""};return t.name&&(t.text||t.ink)?t:null}var e0=n=>Array.isArray(n)?n.slice(0,Zx).map(Jx).filter(Boolean):[];function n0(n){let t=(n.friends||"").split(`
`).map(e=>/^\s*([^:]{1,40}):/.exec(e)?.[1].trim()).filter(Boolean);return[...new Set([...(n.guests||[]).map(e=>e.name),...t])].slice(0,24)}var Kx={to:60,cover:60,title:60,message:400,signature:60,secret:200,friends:800,gift:120,openAt:10,music:20};var Ec=(n,t,e,i)=>Number.isFinite(n)?Math.min(e,Math.max(t,n)):i;async function i0(n){let t;try{if(t=await vu(n),!t||typeof t!="object")throw new Error}catch{throw new Error("Liên kết thiệp không đầy đủ. Hãy nhờ người gửi sao chép lại")}return Mu(t)}function Mu(n){let e={theme:Object.hasOwn(kn,n.theme)?n.theme:"teacher",light:Object.hasOwn(Zi,n.light)?n.light:"sunset",angle:Ec(n.angle,60,125,104),hideFigure:n.hideFigure===!0,tweaks:{},layers:[],backdrop:"",voice:"",giftImage:"",memories:[]};for(let[i,s]of Object.entries(Kx))e[i]=typeof n[i]=="string"?n[i].slice(0,s):"";e.ink=Si(n.ink)?n.ink:"",e.guests=e0(n.guests),/^\d{4}-\d{2}-\d{2}$/.test(e.openAt)||(e.openAt="");for(let[i,s]of Object.entries(n.tweaks&&typeof n.tweaks=="object"?n.tweaks:{}).slice(0,40))!/^\d{1,2}$/.test(i)||!s||typeof s!="object"||(e.tweaks[i]=s.off?{off:!0}:{x:Ec(s.x,-4.5,4.5,0),z:Ec(s.z,.5,6.5,3),h:Ec(s.h,.3,6,2)});return e}function mt(n,t={},...e){let i=Object.assign(document.createElement(n),t);return i.append(...e),i}function s0(){let n="Thiệp Việt ơ ư đ ạ ế ổ";return Promise.all([`700 40px ${ue}`,`italic 700 40px ${ue}`,`italic 400 40px ${ue}`,`400 30px ${_s}`,`500 30px ${_s}`].map(t=>document.fonts.load(t,n))).catch(()=>{})}var bu="thiep-bat-dau",r0={put(n){try{sessionStorage.setItem(bu,JSON.stringify(n))}catch{}},peek(){try{return JSON.parse(sessionStorage.getItem(bu))}catch{return null}},clear(){try{sessionStorage.removeItem(bu)}catch{}}},Tc=()=>fetch("/brand.json").then(n=>n.ok?n.json():{}).catch(()=>({}));async function wc(){let n=i=>fetch(i).then(s=>s.ok?s.json():null).catch(()=>null),t=document.querySelector('meta[name="app-mode"]'),e=await n(t?"/art/index.json":"/api/art")||[];return Object.fromEntries(e.map(i=>[i,`/art/${i}.png`]))}var Ac=n=>!!(n.gift?.trim()||n.giftImage);function jx(n){return[{id:"letter",ask:n.to?`Có lời viết riêng cho ${n.to}`:"Có lời viết riêng cho bạn",act:"Đọc lời chúc"},...n.voice?[{id:"voice",ask:"Có một giọng nói quen",act:"Nghe lời nhắn"}]:[],...n.memories?.length?[{id:"memories",ask:"Vài khoảnh khắc được giữ lại",act:"Xem ký ức"}]:[],...Ac(n)?[{id:"gift",ask:"Còn một món quà đang giấu",act:"Mở quà"}]:[],{id:"wish",ask:"Nhắm mắt lại và nghĩ về một điều",act:"Ước một điều"},{id:"reply",ask:"Người gửi đang chờ bạn",act:"Nhắn lại"}]}function o0(n,t,e){let i=jx(n),s=new Set,r=mt("span",{className:"dots",ariaHidden:"true"},...i.map(()=>mt("i"))),o=mt("span",{className:"ask"}),a=mt("button",{type:"button",className:"next"}),c=mt("button",{type:"button",className:"skip",textContent:"×"});c.setAttribute("aria-label","Tự khám phá, không cần dẫn");let l=mt("div",{className:"journey",hidden:!0},mt("div",{className:"say"},r,o),a,...e?[e]:[],c);l.setAttribute("role","group"),l.setAttribute("aria-label","Bước tiếp theo"),o.setAttribute("aria-live","polite");let h=!1,u=!1,f=!1,p=()=>i.find(_=>!s.has(_.id));function g(){let _=p();i.forEach((m,d)=>{r.children[d].className=s.has(m.id)?"done":m===_?"now":""}),o.textContent=_?_.ask:`Tấm thiệp này là của ${n.to?.trim()||"bạn"}. Chạm thử từng vật nhé`,a.textContent=_?_.act:"Xem lại từ đầu",e&&(e.hidden=!!_),l.hidden=!h||u||f}return a.addEventListener("click",()=>{let _=p();if(_)return t[_.id]();s.clear(),h=!1,g(),t.replay()}),c.addEventListener("click",()=>{f=!0,g()}),g(),{box:l,show(){h=!0,g()},begin(){u=!0,g()},finish(_){u=!1,s.add(_),g()}}}var Ys=40,Qx=.45,c0=.075;function ty(n=2){let t=Math.round(Ys/n),e=new Uint8Array(Ys*t),i=0;return{mark(s,r,o=c0){let a=s*Ys,c=r*Ys,l=o*Ys;for(let h=Math.max(0,Math.floor(c-l));h<=Math.min(t-1,c+l);h++)for(let u=Math.max(0,Math.floor(a-l));u<=Math.min(Ys-1,a+l);u++){let f=h*Ys+u;!e[f]&&(u+.5-a)**2+(h+.5-c)**2<=l*l&&(e[f]=1,i++)}return i/e.length}}}function ey(n,t){let{width:e,height:i}=n,s=n.getContext("2d"),o=getComputedStyle(document.documentElement).getPropertyValue("--c-deep").trim()||"#7a2436",a=s.createLinearGradient(0,0,e,i);for(let[l,h]of[[0,"#b98a35"],[.28,"#f3dc97"],[.5,"#c89a45"],[.74,"#f7e6ae"],[1,"#a87a2c"]])a.addColorStop(l,h);s.fillStyle=a,s.fillRect(0,0,e,i),s.textAlign="center",s.textBaseline="middle",s.fillStyle="rgba(120, 78, 20, .22)",s.font=`${e*.06}px serif`;let c=Math.round(i/e*12);for(let l=0;l<c;l++)for(let h=0;h<10;h++)s.fillText(t,(h+(l%2?.5:0))/9.5*e,(l+.5)/c*i);s.fillStyle=o,s.font=`italic 700 ${e*.075}px "Playfair Display", Georgia, serif`,s.fillText("Cào để xem quà",e/2,i/2)}function l0({to:n="",text:t,image:e,emblem:i,onReveal:s,onClose:r}){let o=mt("canvas",{width:800,height:e?800:400,ariaHidden:"true"}),a=mt("div",{className:"prize"},...e?[mt("img",{src:e,alt:t?"":"Ảnh quà tặng"})]:[],...t?[mt("span",{textContent:t})]:[]);a.setAttribute("aria-hidden","true");let c=mt("div",{className:"scratch"},a,o);e&&c.classList.add("tall");let l=mt("a",{className:"plain",href:e||"",download:"qua-tang.jpg",textContent:"Lưu ảnh quà",hidden:!0}),h=mt("p",{className:"sr",role:"status"}),u=mt("button",{type:"button",className:"plain",textContent:"Mở luôn, không cần cào"}),f=mt("button",{type:"button",className:"primary",textContent:"Cất quà",hidden:!0}),p=mt("dialog",{className:"letter gift"},mt("h2",{textContent:`Có quà cho ${n||"bạn"}`}),c,h,u,l,f),g=ty(e?1:2),_=!1,m=null,d=!1;p.present=()=>{d||ey(o,i),d=!0,p.showModal()};function v(){_||(_=!0,c.classList.add("open"),a.removeAttribute("aria-hidden"),p.querySelector("h2").textContent=`Quà của ${n||"bạn"} đây`,h.textContent=t||"Một tấm ảnh quà tặng",u.hidden=!0,l.hidden=!e,f.hidden=!1,f.focus(),s())}function y(x){let A=o.getBoundingClientRect(),E={x:(x.clientX-A.left)/A.width,y:(x.clientY-A.top)/A.width},w=m||E,C=o.getContext("2d");C.globalCompositeOperation="destination-out",C.lineCap="round",C.lineWidth=c0*2*o.width,C.beginPath(),C.moveTo(w.x*o.width,w.y*o.width),C.lineTo(E.x*o.width,E.y*o.width),C.stroke();let b=Math.max(1,Math.ceil(Math.hypot(E.x-w.x,E.y-w.y)/.03)),M=0;for(let I=1;I<=b;I++)M=g.mark(w.x+(E.x-w.x)*I/b,w.y+(E.y-w.y)*I/b);m=E,M>=Qx&&v()}o.addEventListener("pointerdown",x=>{if(!_){try{o.setPointerCapture(x.pointerId)}catch{}m=null,y(x)}}),o.addEventListener("pointermove",x=>{m&&!_&&y(x)});for(let x of["pointerup","pointercancel"])o.addEventListener(x,()=>{m=null});return u.addEventListener("click",v),f.addEventListener("click",()=>p.close()),p.addEventListener("close",r),p}var a0=["Cảm ơn nhiều lắm, bất ngờ quá!","Đẹp quá, xem đi xem lại mãi","Nhận được thiệp mà cười cả ngày","Thương lắm, hẹn gặp sớm nhé"];function h0(){let n=mt("textarea",{rows:3,maxLength:300,value:a0[0]});n.setAttribute("aria-label","Lời trả lời");let t=mt("small",{role:"status"}),e=mt("div",{className:"choices"},...a0.map(o=>{let a=mt("button",{type:"button",textContent:o});return a.addEventListener("click",()=>{n.value=o,t.textContent=""}),a})),i=mt("button",{type:"button",className:"primary",textContent:"Gửi lời cảm ơn"}),s=mt("button",{type:"button",className:"plain",textContent:"Để sau"}),r=mt("dialog",{className:"letter reply"},mt("h2",{textContent:"Nhắn lại người gửi"}),e,n,t,i,s);return i.addEventListener("click",async()=>{let o=n.value.trim();if(!o){t.textContent="Hãy viết vài chữ trước nhé";return}if(navigator.share)try{await navigator.share({text:o}),t.textContent="Đã chuyển sang ứng dụng bạn chọn";return}catch(a){if(a.name==="AbortError")return}try{await navigator.clipboard.writeText(o),t.textContent="Đã sao chép. Dán vào Zalo hoặc Messenger để gửi"}catch{n.select(),t.textContent="Hãy sao chép phần chữ đang chọn rồi gửi"}}),s.addEventListener("click",()=>r.close()),r}var ny=8e7,Io=n=>typeof n=="string"&&n.length<15e6&&/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(n)?n:"",iy=n=>typeof n=="string"&&n.length<8e6&&/^data:audio\/(?:mp4|webm|ogg|mpeg|aac|wav)(?:;codecs=[\w.-]+)?;base64,[A-Za-z0-9+/=]+$/.test(n)?n:"",Su=(n,t,e,i)=>Number.isFinite(n)?Math.min(e,Math.max(t,n)):i;function sy(n){let t=()=>new Error("Đây không phải tệp thiệp 3D, hoặc tệp tải chưa xong"),e='<script>document.getElementById("fallback").remove();window.THIEP=',i=n.indexOf(e),s=i<0?-1:n.indexOf("<\/script>",i);if(s<0)throw t();let r;try{r=JSON.parse(n.slice(i+e.length,s))}catch{throw t()}let o=r?.card;if(!o||typeof o!="object")throw t();let a=Mu(o),c=(h,u)=>Array.isArray(h)?h.slice(0,u):[];a.backdrop=Io(o.backdrop),a.giftImage=Io(o.giftImage),a.voice=iy(o.voice),a.memories=c(o.memories,8).map(h=>({src:Io(h?.src),caption:typeof h?.caption=="string"?h.caption.slice(0,60):""})).filter(h=>h.src),a.layers=c(o.layers,20).map(h=>({kind:["frame","object"].includes(h?.kind)?h.kind:"person",src:Io(h?.src),x:Su(h?.x,-4.5,4.5,0),z:Su(h?.z,.5,6.5,3),h:Su(h?.h,.4,6,3.5)})).filter(h=>h.src);let l={};for(let[h,u]of Object.entries(r.art&&typeof r.art=="object"?r.art:{}).slice(0,60))/^[A-Za-z0-9-]{1,40}$/.test(h)&&Io(u)&&(l[h]=u);return{card:a,art:l}}function u0(n,t){return new Promise(e=>{let i=t("input",{type:"file",accept:".html,text/html",hidden:!0}),s=t("p",{className:"open-state"});s.setAttribute("role","alert");let r=t("button",{type:"button",className:"primary",textContent:"Chọn tệp thiệp",onclick:()=>i.click()}),o=t("div",{className:"locked open-file"},t("h1",{textContent:"Mở tệp thiệp"}),t("p",{textContent:"Bạn nhận được một tệp thiệp (.html)? Lưu tệp vào máy rồi chọn tại đây để xem đủ ảnh, giọng nói và hiệu ứng."}),r,i,s,t("p",{className:"fine",textContent:"Trên iPhone: giữ vào tệp trong tin nhắn, chọn Lưu vào Tệp. Tệp được đọc ngay trên máy bạn, không tải lên đâu."})),a=async h=>{if(h){s.textContent="Đang mở...",r.disabled=!0;try{if(h.size>ny)throw new Error("Tệp quá lớn");let u=sy(await h.text());o.remove();for(let f of["dragover","drop"])window.removeEventListener(f,f==="drop"?l:c);e(u)}catch(u){s.textContent=u.message,r.disabled=!1}}},c=h=>h.preventDefault(),l=h=>{h.preventDefault(),a(h.dataTransfer?.files[0])};i.addEventListener("change",()=>{a(i.files[0]),i.value=""}),window.addEventListener("dragover",c),window.addEventListener("drop",l),n.append(o)})}var f0=()=>!!(navigator.mediaDevices?.getUserMedia&&(window.AudioContext||window.webkitAudioContext));function ry(n,t){let e=0,i=0,s=Math.max(4,Math.floor(n.length*.06)),r=Math.floor(n.length*.5);for(let o=1;o<s;o++)e+=n[o];for(let o=s;o<r;o++)i+=n[o];return e/=s-1,i/=r-s,{level:e,on:e>Math.max(120,t+45)&&e>i*1.15}}async function d0(n){let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!1,autoGainControl:!1}}),e=new(window.AudioContext||window.webkitAudioContext);await e.resume().catch(()=>{});let i=e.createAnalyser();i.fftSize=1024,i.smoothingTimeConstant=.4,e.createMediaStreamSource(t).connect(i);let s=new Uint8Array(i.frequencyBinCount),r=0,o=0,a=0,c=!1,l=setInterval(()=>{i.getByteFrequencyData(s);let h=ry(s,r);if(o++<10){r=Math.max(r,Math.min(110,h.level));return}a=h.on?a+1:Math.max(0,a-1);let u=a>=2;u!==c&&(c=u,n(c)),a=Math.min(a,4)},50);return function(){clearInterval(l);for(let u of t.getTracks())u.stop();e.close().catch(()=>{})}}var Eu={box:{name:"Hộp nhạc",step:.27,beat:4,melody:[72,0,76,79,83,0,81,79,76,0,74,72,74,0,0,0,74,0,77,81,84,0,83,81,79,0,76,74,72,0,0,0],bass:[48,55,52,55,53,57,50,55]},waltz:{name:"Điệu van",step:.24,beat:3,melody:[76,0,79,81,0,79,76,0,72,74,0,0,74,0,77,79,0,77,74,0,71,72,0,0,81,0,84,83,0,81,79,0,76,77,0,0,79,0,77,76,0,74,72,0,0,0,0,0],bass:[48,52,53,50,55,47,48,48,53,57,52,53,55,50,48,48]},spring:{name:"Ngày xuân",step:.19,beat:4,melody:[74,76,79,0,81,79,76,0,74,0,76,79,81,0,0,0,84,81,79,0,81,84,86,0,81,0,79,76,74,0,0,0,79,81,84,0,86,84,81,0,79,76,74,0,72,0,74,0],bass:[50,57,50,55,53,57,50,57,55,59,48,50]},lullaby:{name:"Êm dịu",step:.36,beat:4,melody:[79,0,76,0,77,0,74,0,76,0,72,0,74,0,0,0,72,0,76,0,79,0,84,0,83,0,79,0,81,0,0,0,77,0,81,0,79,0,76,0,74,0,71,0,72,0,0,0],bass:[48,53,52,55,48,52,57,53,53,48,55,48]},none:{name:"Không nhạc"}},Ci=Eu.box,$e=null,vs=null,Pc=null,Rc=null,Do=0,$r=0;function No(n,t,e,i,s,r=vs){let o=$e.createOscillator(),a=$e.createGain();o.type=s,o.frequency.value=440*2**((n-69)/12),a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(i,t+.012),a.gain.exponentialRampToValueAtTime(1e-4,t+e),o.connect(a).connect(r),o.start(t),o.stop(t+e+.05)}function p0(){for(;$r<$e.currentTime+.4;){let n=Ci.melody[Do%Ci.melody.length];n&&(No(n,$r,1.5,.13,"sine"),No(n+12,$r,.7,.03,"triangle")),Do%Ci.beat===0&&No(Ci.bass[Do/Ci.beat%Ci.bass.length],$r,1.6,.07,"sine"),Do++,$r+=Ci.step}}function oy(){if($e)return;$e=new AudioContext,vs=$e.createGain(),Pc=$e.createGain(),Pc.connect($e.destination);let n=$e.createDelay(),t=$e.createGain();n.delayTime.value=.29,t.gain.value=.28,vs.connect($e.destination),vs.connect(n).connect(t).connect(n),t.connect($e.destination)}var Yi=()=>!!Rc;function Js(n){if(n!==Yi()){if(!n){clearInterval(Rc),Rc=null,Tu(0,.5);return}Ci.melody&&(oy(),$e.resume(),Tu(1,1.4),Do=0,$r=$e.currentTime+.06,p0(),Rc=setInterval(p0,120))}}function g0(n){let t=Eu[n]||Eu.box;if(t===Ci)return;let e=Yi();Js(!1),Ci=t,e&&Js(!0)}function Tu(n,t){let e=$e.currentTime;vs.gain.cancelScheduledValues(e),vs.gain.setValueAtTime(vs.gain.value,e),vs.gain.setTargetAtTime(n,e,t/4)}function Uo(n,t=1.2){Yi()&&Tu(n,t)}var Cc=null;function Lo(n,t,e,i,s){if(!Cc){Cc=$e.createBuffer(1,$e.sampleRate*2,$e.sampleRate);let c=Cc.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1}let r=$e.createBufferSource(),o=$e.createBiquadFilter(),a=$e.createGain();r.buffer=Cc,r.loop=!0,o.type="bandpass",o.Q.value=.8,o.frequency.setValueAtTime(e,n),o.frequency.exponentialRampToValueAtTime(i,n+t),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(s,n+t*.3),a.gain.exponentialRampToValueAtTime(1e-4,n+t),r.connect(o).connect(a).connect(Pc),r.start(n,Math.random()),r.stop(n+t+.05)}var ay={seal:n=>{Lo(n,.09,1800,700,.3),Lo(n+.06,.12,3200,1500,.12)},paper:n=>{for(let t=0;t<4;t++)Lo(n+t*.13+Math.random()*.05,.22,1600+t*500,3800+Math.random()*1500,.05)},rise:n=>{for(let t=0;t<7;t++)Lo(n+t*.3+Math.random()*.12,.3,1200+t*250,3e3+t*250,.035)},blow:n=>Lo(n,.9,500,1400,.16),glow:n=>{[72,76,79,84].forEach((t,e)=>No(t,n+e*.11,2.2,.06,"sine",Pc))}};function Jn(n,t=0){Yi()&&ay[n]($e.currentTime+.02+t)}var m0=[72,74,76,79,81,84,86,88];function _0(n){Yi()&&No(m0[n%m0.length],$e.currentTime+.01,.9,.16,"triangle")}async function cy(){if(window.THIEP)return window.THIEP;if("link"in document.body.dataset)return{card:await i0(location.hash.slice(1)),art:await wc(),brand:await Tc()};if("open"in document.body.dataset)return{...await u0(document.getElementById("viewer"),mt),brand:await Tc()};if("demo"in document.body.dataset){let e=new URLSearchParams(location.search).get("mau"),i=Object.hasOwn(kn,e)?e:"carousel",s=r0.peek()||{},r=kn[i].defaults;return{card:{theme:i,light:"sun",angle:104,...r,to:s.to||"",title:s.to?`Gửi ${s.to}`:r.title,message:s.message||r.message,secret:"Điều bạn viết sẽ hiện ra ở đây",gift:"Một bữa tối do chính tay con nấu",memories:[["dalat","Chuyến đi đầu tiên"],["schoolyard","Sân trường năm ấy"],["beach","Mùa hè của chúng mình"]].map(([o,a])=>({src:`/thumbs/${o}.jpg`,caption:a}))},art:await wc(),brand:{},demo:i}}let n=/^\/c\/([a-f0-9]{16})$/.exec(location.pathname)?.[1],t=await fetch(`/api/cards/${n}`);if(!t.ok)throw new Error("Thiệp không tồn tại hoặc đã bị xoá");return{card:await t.json(),art:await wc(),brand:await Tc()}}var ly={book:"M12 6c-2-2-5-2-8-1v14c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1Zm0 0v14",mail:"M3 6h18v12H3ZM3 7l9 7 9-7",frame:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",mic:"M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM6 11a6 6 0 0 0 12 0M12 17v4",star:"m12 3 2.6 5.6 6 .7-4.4 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.4 9.3l6-.7Z",gift:"M4 11h16v9H4ZM3 7h18v4H3ZM12 7v13M12 7c-5 0-6-4-3.500-4.500S12 5 12 7c0-2 1-5 3.500-4.500S17 7 12 7Z",photos:"M3 5c6 3 12 3 18 0M6 6.500v9h5v-8.500M14 7v10h5V6",flower:"M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM12 9c-3-3-2-6 0-6s3 3 0 6ZM15 12c3-3 6-2 6 0s-3 3-6 0ZM12 15c3 3 2 6 0 6s-3-3 0-6ZM9 12c-3 3-6 2-6 0s3-3 6 0Z",note:"M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};function x0(n,t,e){let i=document.createElementNS("http://www.w3.org/2000/svg","svg");i.setAttribute("viewBox","0 0 24 24"),i.setAttribute("aria-hidden","true");let s=document.createElementNS("http://www.w3.org/2000/svg","path");s.setAttribute("d",ly[n]),i.append(s);let r=mt("button",{type:"button"},i,mt("span",{textContent:t}));return r.setAttribute("aria-label",e),r}function hy(n,t=[]){let e=mt("ul",{className:"friends"});for(let i of t)e.append(mt("li",{},...i.text?[mt("span",{textContent:i.text})]:[],...Si(i.ink)?[Qh(i.ink,`Chữ ký của ${i.name}`)]:[],mt("b",{textContent:i.name})));for(let i of(n||"").split(`
`).map(s=>s.trim()).filter(Boolean).slice(0,20)){let s=i.indexOf(":"),r=s>0&&s<=40;e.append(mt("li",{},mt("span",{textContent:r?i.slice(s+1).trim():i}),...r?[mt("b",{textContent:i.slice(0,s).trim()})]:[]))}return e}function uy(n){let t=["ngày","giờ","phút","giây"].map(r=>({n:mt("b"),unit:r})),e=mt("div",{className:"countdown",ariaHidden:"true"},...t.map(r=>mt("span",{},r.n,mt("small",{textContent:r.unit})))),i=()=>{let r=Math.max(0,Math.ceil((n-Date.now())/1e3));[Math.floor(r/86400),Math.floor(r/3600)%24,Math.floor(r/60)%60,r%60].forEach((o,a)=>{t[a].n.textContent=String(o).padStart(2,"0")}),!(r>0)&&(clearInterval(s),location.reload())},s=setInterval(i,1e3);return i(),e}async function fy(){let n=document.getElementById("viewer"),t;try{t=await cy()}catch(B){n.append(mt("p",{className:"missing",textContent:B.message}));return}let e={tweaks:{},layers:[],memories:[],...t.card};kn[e.theme]||(e.theme="teacher"),Zi[e.light]||(e.light="sunset"),Jd(kn[e.theme]),g0(e.music),document.title=e.cover||"Thiệp 3D";let i=e.openAt?new Date(`${e.openAt}T00:00:00`):null;if(i>new Date){let B=Math.ceil((i-new Date)/864e5);n.append(mt("div",{className:"locked"},mt("span",{className:"lock-seal",textContent:kn[e.theme].emblem}),mt("h1",{textContent:e.to?`${e.to} ơi, chờ một chút nhé`:"Chờ một chút nhé"}),mt("p",{textContent:`Thiệp sẽ mở vào ngày ${i.toLocaleDateString("vi-VN")}, còn ${B} ngày nữa.`}),uy(i)));return}if(!Kd()){n.append(mt("div",{className:"locked"},mt("h1",{textContent:e.title}),mt("p",{textContent:e.message}),mt("p",{textContent:e.signature})));return}t.demo&&n.append(mt("nav",{className:"demo-nav",ariaLabel:"Điều hướng"},mt("a",{href:"./",textContent:"Trang chủ"}),mt("a",{href:`/studio.html?mau=${t.demo}`,className:"use",textContent:"Dùng mẫu này"})));let s=mt("main",{id:"stage"});n.append(s);let r=x0("book","Mở","Mở thiệp");r.classList.add("primary");let o=jd(s,{onPoke:_0,onAngle:B=>{r.setAttribute("aria-label",B>5?"Gập thiệp":"Mở thiệp"),r.lastChild.textContent=B>5?"Gập":"Mở"}});o.setLight(e.light),o.setOpenAngle(e.angle),o.setPaused(!0);let a=new Promise(B=>requestAnimationFrame(()=>setTimeout(B,30))).then(async()=>{await s0(),await o.setCustomArt(t.art||{}),await o.build(e),o.setView("full",0),o.setPaused(!1)}),c=(B,U,O,$)=>{let G=x0(B,U,O);return G.addEventListener("click",$),G},l=c("note","Nhạc","Nhạc",()=>{Js(!Yi()),l.setAttribute("aria-pressed",String(Yi()))});r.addEventListener("click",()=>{let B=o.getAngle()<=5;o.setAngle(B?e.angle:0,2200),B&&o.burst()});let h=mt("dialog",{className:"letter"},mt("h2",{textContent:e.title}),gu(mt("p"),e.message),...Si(e.ink)?[Qh(e.ink,`Chữ ký tay${e.signature?` của ${e.signature}`:""}`)]:[],mt("p",{className:"sign",textContent:e.signature}),hy(e.friends,e.guests),mt("button",{type:"button",className:"plain answer",textContent:"Nhắn lại người gửi"}),mt("button",{type:"button",className:"primary",textContent:"Đóng"})),u=h0();h.querySelector(".answer").addEventListener("click",()=>{h.close(),u.showModal()}),h.lastChild.addEventListener("click",()=>h.close()),h.addEventListener("click",B=>{B.target===h&&h.close()}),h.addEventListener("close",()=>{o.setView("full"),b.finish("letter")}),u.addEventListener("close",()=>b.finish("reply")),n.append(h,u);function f(){b.begin(),Jn("paper"),o.setView("read",1700),h.showModal()}let p=null,g=!1,_=c("mic","Nghe","Nghe lời nhắn",()=>{if(!p){p=new Audio(e.voice);let B=()=>{_.setAttribute("aria-pressed","false"),g&&Js(!0),g=!1,b.finish("voice")};p.addEventListener("pause",B),p.addEventListener("ended",B)}if(!p.paused){p.pause();return}b.begin(),g=Yi(),Js(!1),_.setAttribute("aria-pressed","true"),p.play().catch(()=>{_.lastChild.textContent="Lỗi",_.setAttribute("aria-label","Không phát được lời nhắn"),_.disabled=!0,b.finish("voice")})}),m=c("photos","Ký ức","Xem cuộn ký ức",async()=>{if(m.disabled)return;m.disabled=!0,b.begin();let B=await o.enterMemories(e.memories),U=B.length;if(!U){m.disabled=!1,b.finish("memories");return}n.classList.add("remember"),Jn("paper"),Uo(.75,2),o.setLight("candle",3200);let O=0,$=null,G=mt("p",{className:"sr"});G.setAttribute("aria-live","polite");let Q=mt("span",{className:"dots",ariaHidden:"true"},...Array.from({length:U},()=>mt("i"))),X=(j,ct,D)=>{let Ft=mt("button",{type:"button",textContent:ct,onclick:D});return Ft.setAttribute("aria-label",j),Ft},ot=X("Ảnh trước","‹",()=>{ht(),Y(O-1)}),ft=X("Ảnh tiếp theo","›",()=>{ht(),O===U-1?re():Y(O+1)}),St=mt("button",{type:"button",className:"done",textContent:"Về thiệp",onclick:re}),$t=mt("div",{className:"memory"},G,ot,Q,ft,St);$t.setAttribute("role","group"),$t.setAttribute("aria-label","Cuộn ký ức");function Ut(){[...Q.children].forEach((j,ct)=>{j.className=ct===O?"now":ct<O?"done":""}),ot.disabled=O===0,G.textContent=`Ảnh ${O+1} trên ${U}. ${B[O]}`}function Y(j){O=Math.min(U-1,Math.max(0,j)),Ut(),o.showMemory(O),Jn("paper")}function ht(){clearTimeout($),$=null}function dt(j){Yn()||($=setTimeout(()=>{O<U-1&&(Y(O+1),dt(6200))},j))}let ut=j=>{j.key==="ArrowRight"&&ft.click(),j.key==="ArrowLeft"&&!ot.disabled&&ot.click(),j.key==="Escape"&&re()},zt=null,Kt=j=>{zt=j.clientX},Wt=j=>{let ct=zt===null?0:j.clientX-zt;zt=null,!(Math.abs(ct)<40)&&(ht(),ct<0&&O<U-1&&Y(O+1),ct>0&&Y(O-1))};s.addEventListener("pointerdown",Kt),window.addEventListener("pointerup",Wt),window.addEventListener("keydown",ut);function re(){ht(),s.removeEventListener("pointerdown",Kt),window.removeEventListener("pointerup",Wt),window.removeEventListener("keydown",ut),$t.remove(),n.classList.remove("remember"),Uo(1,2),o.setLight(e.light,3e3),o.leaveMemories(),m.disabled=!1,setTimeout(()=>b.finish("memories"),Yn()?0:2600)}Ut(),n.append($t),dt(8600)}),d=n0(e),v=c("star","Ước","Ước một điều",()=>{v.disabled=!0,b.begin(),n.classList.add("wishing"),Uo(.3,1.8),o.setLight("candle",1900),o.setView("wide",2600);let B=mt("span",{className:"ring",ariaHidden:"true"}),U=mt("button",{type:"button",className:"blow"},B,mt("b",{textContent:"Nhấn giữ để thổi nến"}),mt("small",{textContent:"Hãy nghĩ về điều ước trước nhé"})),O=0,$=!1,G=!1,Q=0,X=()=>{U.style.setProperty("--p",O),o.setFlame(1-O*.85)},ot=dt=>{if(G)return;let ut=Math.min(.05,(dt-Q)/1e3);if(Q=dt,O=Math.min(1,Math.max(0,O+($?ut/1.5:-ut/.8))),X(),O===1)return Y();($||O>0)&&requestAnimationFrame(ot)},ft=()=>{if(G||$)return;let dt=O===0;$=!0,Jn("blow"),dt&&(Q=performance.now(),requestAnimationFrame(ot))},St=()=>{$=!1},$t=()=>{},Ut=mt("button",{type:"button",className:"mic",textContent:"Thổi thật vào micro"});Ut.addEventListener("click",async()=>{Ut.disabled=!0,Ut.textContent="Đang chờ micro...";try{let dt=await d0(ut=>{ut?ft():St()});if(G){dt();return}$t=dt,Ut.textContent="Thổi vào micro đi nào"}catch{Ut.textContent="Chưa dùng được micro, hãy nhấn giữ ngọn nến"}}),U.addEventListener("pointerdown",dt=>{dt.button||ft()});for(let dt of["pointerup","pointercancel","pointerleave","blur"])U.addEventListener(dt,St);U.addEventListener("contextmenu",dt=>dt.preventDefault()),U.addEventListener("click",dt=>{!dt.detail&&!G&&Y()});function Y(){G=!0,$t(),Ut.remove(),Jn("blow"),o.setFlame(0),U.classList.add("out"),setTimeout(()=>U.remove(),700),setTimeout(()=>{Uo(1,2.5),Jn("glow"),o.fireworks(d.length?8:14),d.length&&o.lanterns(d),ht()},Yn()?300:1300)}function ht(){let dt=mt("button",{type:"button",className:"secret"},gu(mt("span"),e.secret||"Chúc điều ước thành hiện thực",170),mt("small",{textContent:"Chạm để đóng"}));n.append(dt),requestAnimationFrame(()=>dt.classList.add("show")),dt.focus({preventScroll:!0}),dt.addEventListener("click",()=>{dt.classList.remove("show"),setTimeout(()=>dt.remove(),Yn()?0:700),n.classList.remove("wishing"),o.setLight(e.light,2200),o.setView("full",2400),v.disabled=!1,b.finish("wish")},{once:!0})}setTimeout(()=>{n.append(U),f0()&&n.append(Ut),requestAnimationFrame(()=>U.classList.add("show")),U.focus({preventScroll:!0})},Yn()?200:1700)}),y=c("gift","Quà","Mở quà",()=>x());y.className="present";let x=()=>{},A=mt("div",{className:"bar",hidden:!0},r,c("mail","Lời chúc",e.friends?.trim()||e.guests?.length?"Đọc mọi lời chúc":"Đọc lời chúc",f),c("frame","Cảnh","Toàn cảnh",()=>o.setView("full")),...e.voice?[_]:[],...Ac(e)?[y]:[],v,e.memories.length?m:c("flower","Hoa","Thả hoa",()=>o.burst()),l);if(n.append(A),Ac(e)){let B=l0({to:e.to?.trim(),text:e.gift?.trim()||"",image:e.giftImage,emblem:kn[e.theme].emblem,onReveal:()=>{Jn("glow"),o.burst(),o.fireworks(5)},onClose:()=>{o.setView("full"),b.finish("gift")}});x=()=>{B.open||(b.begin(),Jn("paper"),B.present())},n.append(B)}let E=t.demo?`/studio.html?mau=${t.demo}`:t.brand?.showCredit?"link"in document.body.dataset||"open"in document.body.dataset?"./":/^https:\/\//.test(t.brand.siteUrl||"")?t.brand.siteUrl:"":"",w=E?mt("a",{className:"next make",href:E,textContent:"Làm tấm của bạn"}):null,C=()=>{o.cinematic(),Jn("rise",1.6),setTimeout(()=>b.show(),7e3)},b=o0(e,{letter:f,voice:()=>_.click(),memories:()=>m.click(),gift:()=>x(),wish:()=>v.click(),reply:()=>{b.begin(),u.showModal()},replay:C},w);n.append(b.box);let M=mt("button",{type:"button",className:"envelope",ariaLabel:"Mở phong bì"},mt("span",{className:"env-back"}),mt("span",{className:"env-letter"}),mt("span",{className:"env-front"},mt("span",{className:"env-to",textContent:e.to?`Gửi ${e.to}`:"Gửi bạn"})),mt("span",{className:"env-flap"}),mt("span",{className:"env-light"}),...["left","right"].map(B=>mt("span",{className:`env-seal ${B}`,textContent:kn[e.theme].emblem}))),I=mt("div",{className:"intro"},M,mt("p",{textContent:"Chạm vào phong bì để mở"}),Yd());n.append(I),t.brand?.showCredit&&t.brand.credit&&n.append(mt("p",{className:"credit",textContent:t.brand.credit})),M.addEventListener("click",async()=>{M.disabled=!0,o.followTilt(),Js(!0),await a,l.setAttribute("aria-pressed","true");let B=Yn(),U=(O,$)=>setTimeout($,B?O*.35:O);I.classList.add("opening"),Jn("seal"),Jn("paper",.35),Jn("glow",1.2),U(1750,()=>I.classList.add("flood")),U(2550,()=>{C(),I.classList.add("gone")}),U(3e3,()=>{A.hidden=!1}),U(4200,()=>I.remove())})}fy();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
